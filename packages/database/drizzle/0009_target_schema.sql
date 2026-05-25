CREATE TYPE "public"."form_status" AS ENUM('draft', 'published', 'archived');--> statement-breakpoint
CREATE TYPE "public"."form_visibility" AS ENUM('public', 'unlisted');--> statement-breakpoint
CREATE TYPE "public"."field_type" AS ENUM(
  'short_text',
  'long_text',
  'email',
  'number',
  'single_select',
  'multi_select',
  'checkbox',
  'rating',
  'date',
  'yes_no',
  'select',
  'multiple_choice',
  'ranking'
);--> statement-breakpoint
CREATE TYPE "public"."theme_pattern" AS ENUM('none', 'grid', 'dots', 'noise', 'waves', 'stripes');--> statement-breakpoint
CREATE TYPE "public"."theme_category" AS ENUM(
  'minimal',
  'anime',
  'gaming',
  'movies',
  'startup',
  'os',
  'community',
  'dark',
  'nature'
);--> statement-breakpoint
CREATE TABLE "themes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"category" "theme_category" NOT NULL,
	"is_public" boolean DEFAULT true NOT NULL,
	"bg_color" text NOT NULL,
	"primary_color" text NOT NULL,
	"text_color" text NOT NULL,
	"border_color" text NOT NULL,
	"font_family" text DEFAULT 'Inter' NOT NULL,
	"input_bg_color" text NOT NULL,
	"input_text_color" text NOT NULL,
	"border_radius" text DEFAULT '8px' NOT NULL,
	"pattern" "theme_pattern" DEFAULT 'none' NOT NULL,
	"cover_image_url" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "theme_id" uuid;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "theme_overrides" jsonb;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "is_multi_page" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "password_hash" text;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "starts_at" timestamp;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "ends_at" timestamp;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "max_responses" integer;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "settings" jsonb;--> statement-breakpoint
UPDATE "forms" SET "status" = lower("status"), "visibility" = lower("visibility");--> statement-breakpoint
CREATE TABLE "fields" (
	"id" uuid PRIMARY KEY NOT NULL,
	"form_id" uuid NOT NULL,
	"type" "field_type" NOT NULL,
	"label" text NOT NULL,
	"placeholder" text,
	"required" boolean DEFAULT false NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"page_number" integer DEFAULT 1 NOT NULL,
	"options" jsonb,
	"validation" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);--> statement-breakpoint
INSERT INTO "fields" (
	"id",
	"form_id",
	"type",
	"label",
	"placeholder",
	"required",
	"order_index",
	"page_number",
	"options",
	"validation",
	"created_at",
	"updated_at"
)
SELECT
	ff.id,
	ff.form_id,
	lower(ff.type)::"field_type",
	ff.label,
	ff.placeholder,
	ff.required,
	ff."order",
	1,
	CASE
		WHEN ff.options IS NOT NULL AND jsonb_typeof(ff.options) = 'array' AND jsonb_array_length(ff.options) > 0 THEN (
			SELECT jsonb_agg(
				jsonb_build_object(
					'label',
					elem,
					'value',
					lower(regexp_replace(trim(both '"' from elem::text), '[^a-zA-Z0-9]+', '-', 'g'))
				)
			)
			FROM jsonb_array_elements_text(ff.options) AS elem
		)
		ELSE NULL
	END,
	ff.validation,
	ff.created_at,
	ff.updated_at
FROM "form_fields" ff;--> statement-breakpoint
ALTER TABLE "fields" ADD CONSTRAINT "fields_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "fields_form_id_idx" ON "fields" USING btree ("form_id");--> statement-breakpoint
CREATE UNIQUE INDEX "fields_form_id_page_order_unique" ON "fields" USING btree ("form_id","page_number","order_index");--> statement-breakpoint
DROP TABLE "form_fields";--> statement-breakpoint
ALTER TABLE "forms" DROP COLUMN "archived_at";--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "title" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "slug" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "description" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "description" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "description" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "status" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "status" SET DATA TYPE "form_status" USING (
	CASE lower("status"::text)
		WHEN 'draft' THEN 'draft'::"form_status"
		WHEN 'published' THEN 'published'::"form_status"
		WHEN 'archived' THEN 'archived'::"form_status"
		ELSE 'draft'::"form_status"
	END
);--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "status" SET DEFAULT 'draft'::"form_status";--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "visibility" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "visibility" SET DATA TYPE "form_visibility" USING (
	CASE lower("visibility"::text)
		WHEN 'public' THEN 'public'::"form_visibility"
		WHEN 'unlisted' THEN 'unlisted'::"form_visibility"
		ELSE 'unlisted'::"form_visibility"
	END
);--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "visibility" SET DEFAULT 'unlisted'::"form_visibility";--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "updated_at" SET DEFAULT now();--> statement-breakpoint
UPDATE "forms" SET "updated_at" = "created_at" WHERE "updated_at" IS NULL;--> statement-breakpoint
ALTER TABLE "forms" ALTER COLUMN "updated_at" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "forms" ADD CONSTRAINT "forms_theme_id_themes_id_fk" FOREIGN KEY ("theme_id") REFERENCES "public"."themes"("id") ON DELETE set null ON UPDATE no action;
