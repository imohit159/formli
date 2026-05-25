CREATE TYPE "public"."form_analytics_event_type" AS ENUM('view', 'start', 'submit', 'drop_off');--> statement-breakpoint
CREATE TABLE "form_analytics_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"form_id" uuid NOT NULL,
	"event_type" "form_analytics_event_type" NOT NULL,
	"field_id" uuid,
	"session_id" text NOT NULL,
	"ip_address" text NOT NULL,
	"metadata" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "form_analytics_summary" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"form_id" uuid NOT NULL,
	"total_views" integer DEFAULT 0 NOT NULL,
	"unique_views" integer DEFAULT 0 NOT NULL,
	"total_starts" integer DEFAULT 0 NOT NULL,
	"total_submissions" integer DEFAULT 0 NOT NULL,
	"avg_duration_seconds" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
ALTER TABLE "form_analytics_events" ADD CONSTRAINT "form_analytics_events_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "form_analytics_events" ADD CONSTRAINT "form_analytics_events_field_id_fields_id_fk" FOREIGN KEY ("field_id") REFERENCES "public"."fields"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "form_analytics_summary" ADD CONSTRAINT "form_analytics_summary_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "form_analytics_events_form_id_idx" ON "form_analytics_events" USING btree ("form_id");--> statement-breakpoint
CREATE INDEX "form_analytics_events_form_session_idx" ON "form_analytics_events" USING btree ("form_id","session_id");--> statement-breakpoint
CREATE INDEX "form_analytics_events_form_visitor_idx" ON "form_analytics_events" USING btree ("form_id","ip_address","session_id");--> statement-breakpoint
CREATE INDEX "form_analytics_events_form_type_created_idx" ON "form_analytics_events" USING btree ("form_id","event_type","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "form_analytics_summary_form_id_unique" ON "form_analytics_summary" USING btree ("form_id");
