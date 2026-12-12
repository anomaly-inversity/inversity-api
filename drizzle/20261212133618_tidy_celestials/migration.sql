CREATE TYPE "jobStatusEnum" AS ENUM('pending', 'inProgress', 'failed', 'success');--> statement-breakpoint
CREATE TABLE "jobs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"progress" double precision DEFAULT 0 NOT NULL,
	"event" varchar NOT NULL,
	"relatedEntity" varchar NOT NULL,
	"relatedId" varchar NOT NULL,
	"status" "jobStatusEnum" DEFAULT 'pending'::"jobStatusEnum" NOT NULL,
	"events" jsonb,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
