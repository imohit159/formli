ALTER TABLE "credentials" ADD COLUMN "password_reset_token" text;--> statement-breakpoint
ALTER TABLE "credentials" ADD COLUMN "password_reset_token_expires_at" timestamp;--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "password_reset_token";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "password_reset_token_expires_at";