ALTER TABLE "forms" ADD COLUMN "one_response_per_ip" boolean DEFAULT false NOT NULL;--> statement-breakpoint
UPDATE "forms"
SET "one_response_per_ip" = COALESCE((settings->>'one_response_per_ip')::boolean, false)
WHERE settings IS NOT NULL AND settings ? 'one_response_per_ip';--> statement-breakpoint
UPDATE "forms"
SET "settings" = "settings" - 'one_response_per_ip'
WHERE settings IS NOT NULL AND settings ? 'one_response_per_ip';
