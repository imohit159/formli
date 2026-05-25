ALTER TABLE "fields" ALTER COLUMN "order_index" SET DATA TYPE numeric(10, 2) USING "order_index"::numeric(10, 2);--> statement-breakpoint
ALTER TABLE "fields" ALTER COLUMN "order_index" SET DEFAULT '0';--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "custom_theme" jsonb;--> statement-breakpoint
UPDATE "forms"
SET "custom_theme" = "theme_overrides"
WHERE "theme_overrides" IS NOT NULL AND "theme_id" IS NULL;--> statement-breakpoint
ALTER TABLE "forms" DROP COLUMN "theme_overrides";
