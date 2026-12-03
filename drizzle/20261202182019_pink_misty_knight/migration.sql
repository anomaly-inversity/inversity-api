CREATE TYPE "documentStatusEnum" AS ENUM('pending', 'inProgress', 'failed', 'success');--> statement-breakpoint
CREATE TABLE "documentReviews" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "documentReviews_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"documentId" uuid NOT NULL,
	"sentence" text NOT NULL,
	"aiScore" double precision DEFAULT 0 NOT NULL,
	"page" integer DEFAULT 1 NOT NULL,
	"paragraph" integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"userId" uuid NOT NULL,
	"title" varchar NOT NULL,
	"filePath" varchar NOT NULL,
	"aiSummary" text,
	"aiScore" double precision,
	"status" "documentStatusEnum" DEFAULT 'pending'::"documentStatusEnum" NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"email" varchar NOT NULL,
	"name" varchar NOT NULL UNIQUE,
	"password" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "documentReviews" ADD CONSTRAINT "documentReviews_documentId_documents_id_fkey" FOREIGN KEY ("documentId") REFERENCES "documents"("id");--> statement-breakpoint
ALTER TABLE "documents" ADD CONSTRAINT "documents_userId_users_id_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id");