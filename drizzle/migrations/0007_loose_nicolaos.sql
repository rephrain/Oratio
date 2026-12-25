CREATE TABLE "locations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(50) NOT NULL,
	"name" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "locations_code_unique" UNIQUE("code")
);
--> statement-breakpoint
ALTER TABLE "encounter_referrals" ADD COLUMN "satusehat_id" uuid;--> statement-breakpoint
ALTER TABLE "encounters" ADD COLUMN "satusehat_status" varchar(20);--> statement-breakpoint
ALTER TABLE "encounters" ADD COLUMN "location_id" uuid;--> statement-breakpoint
ALTER TABLE "encounters" ADD COLUMN "satusehat_sent_at" timestamp;--> statement-breakpoint
ALTER TABLE "odontogram_diagnoses" ADD COLUMN "satusehat_id" uuid;--> statement-breakpoint
ALTER TABLE "odontogram_diagnoses" ADD COLUMN "diagnosis_role" varchar(20);--> statement-breakpoint
ALTER TABLE "encounters" ADD CONSTRAINT "encounters_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE no action ON UPDATE no action;