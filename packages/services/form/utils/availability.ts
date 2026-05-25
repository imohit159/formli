import type { SelectForm } from "@repo/database/schema";

export type FormAvailabilityReason = "draft" | "archived" | "not_started" | "expired" | "full";

export function getFormAvailability(
  form: Pick<SelectForm, "status" | "startsAt" | "endsAt" | "maxResponses">,
  currentResponseCount?: number,
): { available: boolean; reason?: FormAvailabilityReason } {
  if (form.status === "draft") {
    return { available: false, reason: "draft" };
  }
  if (form.status === "archived") {
    return { available: false, reason: "archived" };
  }

  const now = new Date();
  if (form.startsAt && now < form.startsAt) {
    return { available: false, reason: "not_started" };
  }
  if (form.endsAt && now > form.endsAt) {
    return { available: false, reason: "expired" };
  }

  if (
    form.maxResponses != null &&
    currentResponseCount != null &&
    currentResponseCount >= form.maxResponses
  ) {
    return { available: false, reason: "full" };
  }

  return { available: true };
}
