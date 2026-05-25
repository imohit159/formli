CREATE TABLE "form_fields" (
	"id" uuid PRIMARY KEY NOT NULL,
	"form_id" uuid NOT NULL,
	"type" varchar(30) NOT NULL,
	"label" varchar(255) NOT NULL,
	"placeholder" text,
	"description" text,
	"required" boolean DEFAULT false NOT NULL,
	"order" integer NOT NULL,
	"options" jsonb,
	"validation" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "form_fields" ADD CONSTRAINT "form_fields_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "form_fields_form_id_idx" ON "form_fields" USING btree ("form_id");--> statement-breakpoint
CREATE UNIQUE INDEX "form_fields_form_id_order_unique" ON "form_fields" USING btree ("form_id","order");--> statement-breakpoint
INSERT INTO "form_fields" (
	"id",
	"form_id",
	"type",
	"label",
	"placeholder",
	"description",
	"required",
	"order",
	"options",
	"validation",
	"created_at"
)
SELECT
	(elem->>'id')::uuid,
	f.id,
	elem->>'type',
	elem->>'label',
	NULLIF(elem->>'placeholder', ''),
	NULLIF(elem->>'description', ''),
	COALESCE((elem->>'required')::boolean, false),
	COALESCE((elem->>'order')::integer, 0),
	CASE
		WHEN elem ? 'options' AND jsonb_typeof(elem->'options') = 'array' THEN elem->'options'
		ELSE NULL
	END,
	CASE
		WHEN elem ? 'validation' AND jsonb_typeof(elem->'validation') = 'object' THEN elem->'validation'
		ELSE NULL
	END,
	f.created_at
FROM "forms" f
CROSS JOIN LATERAL jsonb_array_elements(f.fields) AS elem
WHERE jsonb_array_length(f.fields) > 0;--> statement-breakpoint
ALTER TABLE "forms" DROP COLUMN "fields";