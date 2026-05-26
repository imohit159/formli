import { and, db, eq } from "@repo/database";
import {
  formAnalyticsEventsTable,
  formAnalyticsSummaryTable,
  formsTable,
} from "@repo/database/schema";
import { getFormAvailability } from "../form/utils/availability";
import type { RecordFormAnalyticsEventInputType } from "./model";
import FormService from "../form";

type DbExecutor = Pick<typeof db, "select" | "insert" | "update">;

/**
 * Form analytics service class to handle form view and submission analytics
 */
class FormAnalyticsService {
  constructor(private readonly formService: FormService) {
  }

  /**
   * Get a published form by its ID
   */
  private async getPublishedFormById(formId: string) {
    const result = await db.select().from(formsTable).where(eq(formsTable.id, formId)).limit(1);
    const existingForm = result[0];
    if (!existingForm) {
      throw new Error("Form not found");
    }
    if (existingForm.status !== "published") {
      throw new Error("Analytics are only recorded for published forms");
    }
    const formAvailability = getFormAvailability(existingForm);
    if (!formAvailability.available) {
      throw new Error("This form is not accepting responses");
    }
    return existingForm;
  }

  /**
   * Ensure an analytics summary row exists for a form
   */
  private async ensureAnalyticsSummaryRowForForm(formId: string, executor: DbExecutor = db) {
    const existingSummary = await executor
      .select({ id: formAnalyticsSummaryTable.id })
      .from(formAnalyticsSummaryTable)
      .where(eq(formAnalyticsSummaryTable.formId, formId))
      .limit(1);

    if (existingSummary.length > 0) {
      return;
    }

    await executor.insert(formAnalyticsSummaryTable).values({ formId });
  }

  /**
   * Check if a visitor has viewed a form before
   */
  private async hasVisitorViewedFormBefore(
    formId: string,
    ipAddress: string,
    sessionId: string,
    executor: DbExecutor = db,
  ) {
    const priorViewEvents = await executor
      .select({ id: formAnalyticsEventsTable.id })
      .from(formAnalyticsEventsTable)
      .where(
        and(
          eq(formAnalyticsEventsTable.formId, formId),
          eq(formAnalyticsEventsTable.ipAddress, ipAddress),
          eq(formAnalyticsEventsTable.sessionId, sessionId),
          eq(formAnalyticsEventsTable.eventType, "view"),
        ),
      )
      .limit(1);

    return priorViewEvents.length > 0;
  }

  /**
   * Get the start time for a form session
   */
  private async getSessionStartTimeForForm(
    formId: string,
    sessionId: string,
    executor: DbExecutor = db,
  ) {
    const startEventRows = await executor
      .select({ createdAt: formAnalyticsEventsTable.createdAt })
      .from(formAnalyticsEventsTable)
      .where(
        and(
          eq(formAnalyticsEventsTable.formId, formId),
          eq(formAnalyticsEventsTable.sessionId, sessionId),
          eq(formAnalyticsEventsTable.eventType, "start"),
        ),
      )
      .limit(1);

    return startEventRows[0]?.createdAt ?? null;
  }

  /**
   * Record a form analytics event (view, start, submit, drop-off)
   */
  public async recordFormAnalyticsEvent(
    payload: RecordFormAnalyticsEventInputType,
    context: { ipAddress: string },
  ) {
    const { formId, eventType, sessionId, fieldId, metadata } = payload;
    const ipAddress = context.ipAddress;
    await this.getPublishedFormById(formId);

    if (eventType === "drop_off" && !fieldId) {
      throw new Error("fieldId is required for drop_off events");
    }

    let isUniqueView = false;

    await db.transaction(async (tx) => {
      await this.ensureAnalyticsSummaryRowForForm(formId, tx);

      if (eventType === "view") {
        const hasViewedBefore = await this.hasVisitorViewedFormBefore(
          formId,
          ipAddress,
          sessionId,
          tx,
        );
        isUniqueView = !hasViewedBefore;
      }

      await tx.insert(formAnalyticsEventsTable).values({
        formId,
        eventType,
        fieldId: fieldId ?? null,
        sessionId,
        ipAddress,
        metadata: metadata ?? null,
      });

      const [analyticsSummary] = await tx
        .select()
        .from(formAnalyticsSummaryTable)
        .where(eq(formAnalyticsSummaryTable.formId, formId))
        .limit(1);

      if (!analyticsSummary) {
        throw new Error("Failed to load analytics summary");
      }

      const summaryUpdates: Partial<typeof formAnalyticsSummaryTable.$inferInsert> = {};

      if (eventType === "view") {
        summaryUpdates.totalViews = analyticsSummary.totalViews + 1;
        if (isUniqueView) {
          summaryUpdates.uniqueViews = analyticsSummary.uniqueViews + 1;
        }
      } else if (eventType === "start") {
        summaryUpdates.totalStarts = analyticsSummary.totalStarts + 1;
      } else if (eventType === "submit") {
        const sessionStartTime = await this.getSessionStartTimeForForm(formId, sessionId, tx);
        const now = new Date();
        let durationSeconds = 0;

        if (sessionStartTime) {
          durationSeconds = Math.max(
            0,
            Math.round((now.getTime() - sessionStartTime.getTime()) / 1000),
          );
        }

        const priorSubmissions = analyticsSummary.totalSubmissions;
        const updatedAverageDuration =
          priorSubmissions === 0
            ? durationSeconds
            : Math.round(
                (analyticsSummary.avgDurationSeconds * priorSubmissions + durationSeconds) /
                  (priorSubmissions + 1),
              );

        summaryUpdates.totalSubmissions = priorSubmissions + 1;
        summaryUpdates.avgDurationSeconds = updatedAverageDuration;
      }

      if (Object.keys(summaryUpdates).length > 0) {
        await tx
          .update(formAnalyticsSummaryTable)
          .set(summaryUpdates)
          .where(eq(formAnalyticsSummaryTable.formId, formId));
      }
    });

    return {
      recorded: true as const,
      ...(eventType === "view" ? { isUniqueView } : {}),
    };
  }

  /**
   * Get analytics summary for a form owned by the user
   */
  public async getFormAnalyticsSummaryByUserId(userId: string, formId: string) {
    const ownedForm = await db
      .select({ userId: formsTable.userId })
      .from(formsTable)
      .where(eq(formsTable.id, formId))
      .limit(1);

    if (!ownedForm[0] || ownedForm[0].userId !== userId) {
      throw new Error("Form not found");
    }

    const [analyticsSummary] = await db
      .select()
      .from(formAnalyticsSummaryTable)
      .where(eq(formAnalyticsSummaryTable.formId, formId))
      .limit(1);

    if (!analyticsSummary) {
      return {
        formId,
        totalViews: 0,
        uniqueViews: 0,
        totalStarts: 0,
        totalSubmissions: 0,
        avgDurationSeconds: 0,
        updatedAt: null,
      };
    }

    return {
      formId: analyticsSummary.formId,
      totalViews: analyticsSummary.totalViews,
      uniqueViews: analyticsSummary.uniqueViews,
      totalStarts: analyticsSummary.totalStarts,
      totalSubmissions: analyticsSummary.totalSubmissions,
      avgDurationSeconds: analyticsSummary.avgDurationSeconds,
      updatedAt: analyticsSummary.updatedAt,
    };
  }
}

export default FormAnalyticsService;
