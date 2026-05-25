CREATE TYPE "public"."theme_type" AS ENUM('preset', 'custom');--> statement-breakpoint
ALTER TABLE "themes" ADD COLUMN "user_id" uuid;--> statement-breakpoint
ALTER TABLE "themes" ADD COLUMN "type" "theme_type";--> statement-breakpoint
UPDATE "themes" SET "type" = 'preset' WHERE "type" IS NULL;--> statement-breakpoint
ALTER TABLE "themes" ALTER COLUMN "type" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "themes" ALTER COLUMN "type" SET DEFAULT 'preset';--> statement-breakpoint
DO $$
DECLARE
  r RECORD;
  new_theme_id uuid;
  ct jsonb;
BEGIN
  FOR r IN
    SELECT f.id AS form_id, f.user_id, f.custom_theme, f.theme_id AS old_theme_id
    FROM "forms" f
    WHERE f.custom_theme IS NOT NULL
  LOOP
    ct := r.custom_theme;
    INSERT INTO "themes" (
      "user_id",
      "type",
      "name",
      "category",
      "is_public",
      "bg_color",
      "primary_color",
      "text_color",
      "border_color",
      "font_family",
      "input_bg_color",
      "input_text_color",
      "border_radius",
      "pattern",
      "cover_image_url"
    ) VALUES (
      r.user_id,
      'custom',
      COALESCE(ct->>'name', 'Custom'),
      COALESCE(ct->>'category', 'minimal')::"theme_category",
      false,
      ct->>'bgColor',
      ct->>'primaryColor',
      ct->>'textColor',
      ct->>'borderColor',
      COALESCE(ct->>'fontFamily', 'Inter'),
      ct->>'inputBgColor',
      ct->>'inputTextColor',
      COALESCE(ct->>'borderRadius', '8px'),
      COALESCE(ct->>'pattern', 'none')::"theme_pattern",
      ct->>'coverImageUrl'
    )
    RETURNING id INTO new_theme_id;

    UPDATE "forms" SET "theme_id" = new_theme_id WHERE id = r.form_id;
  END LOOP;
END $$;--> statement-breakpoint
ALTER TABLE "forms" DROP COLUMN IF EXISTS "custom_theme";--> statement-breakpoint
ALTER TABLE "themes" ADD CONSTRAINT "themes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
