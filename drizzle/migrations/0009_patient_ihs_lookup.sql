ALTER TABLE "patients" ADD COLUMN "ihs_lookup_status" varchar(20);
--> statement-breakpoint
ALTER TABLE "patients" ADD COLUMN "ihs_checked_at" timestamp;
