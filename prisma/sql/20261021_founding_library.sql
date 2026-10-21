-- Founding launch tables. Additive. Safe to run once on an existing Postgres database.
-- Matches prisma/schema.prisma: LibraryBook, ReadingProgress, AuthorSubscription,
-- FoundingSeat, HalloweenOptIn, ReaderClaim.

CREATE TABLE IF NOT EXISTS "LibraryBook" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "authorName" TEXT NOT NULL,
  "source" TEXT NOT NULL,
  "gutenbergId" INTEGER,
  "language" TEXT NOT NULL DEFAULT 'en',
  "summary" TEXT,
  "body" TEXT,
  "licenseNote" TEXT,
  "status" TEXT NOT NULL DEFAULT 'available',
  "tagline" TEXT,
  "publicDomain" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "LibraryBook_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "LibraryBook_slug_key" ON "LibraryBook"("slug");
CREATE UNIQUE INDEX IF NOT EXISTS "LibraryBook_gutenbergId_key" ON "LibraryBook"("gutenbergId");

CREATE TABLE IF NOT EXISTS "ReadingProgress" (
  "id" TEXT NOT NULL,
  "readerId" TEXT NOT NULL,
  "bookSlug" TEXT NOT NULL,
  "position" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ReadingProgress_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ReadingProgress_readerId_bookSlug_key" ON "ReadingProgress"("readerId", "bookSlug");
DO $$ BEGIN
  ALTER TABLE "ReadingProgress" ADD CONSTRAINT "ReadingProgress_readerId_fkey"
    FOREIGN KEY ("readerId") REFERENCES "ShopReader"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "AuthorSubscription" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "tier" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'pending',
  "provider" TEXT NOT NULL DEFAULT 'razorpay',
  "currency" TEXT NOT NULL,
  "amountMinor" INTEGER NOT NULL,
  "providerRef" TEXT,
  "websiteIncluded" BOOLEAN NOT NULL DEFAULT true,
  "domainIncluded" BOOLEAN NOT NULL DEFAULT true,
  "authorId" TEXT,
  "readerId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AuthorSubscription_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "AuthorSubscription_email_status_idx" ON "AuthorSubscription"("email", "status");
DO $$ BEGIN
  ALTER TABLE "AuthorSubscription" ADD CONSTRAINT "AuthorSubscription_authorId_fkey"
    FOREIGN KEY ("authorId") REFERENCES "NzAuthor"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  ALTER TABLE "AuthorSubscription" ADD CONSTRAINT "AuthorSubscription_readerId_fkey"
    FOREIGN KEY ("readerId") REFERENCES "ShopReader"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "FoundingSeat" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "tier" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'paid',
  "source" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "FoundingSeat_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "FoundingSeat_email_key" ON "FoundingSeat"("email");

CREATE TABLE IF NOT EXISTS "HalloweenOptIn" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "tierInterest" TEXT,
  "status" TEXT NOT NULL DEFAULT 'held',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HalloweenOptIn_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "HalloweenOptIn_email_key" ON "HalloweenOptIn"("email");

CREATE TABLE IF NOT EXISTS "ReaderClaim" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "bookSlug" TEXT NOT NULL,
  "newsletterOptIn" BOOLEAN NOT NULL DEFAULT false,
  "bookStatus" TEXT NOT NULL DEFAULT 'held',
  "newsletterStatus" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ReaderClaim_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ReaderClaim_email_bookSlug_key" ON "ReaderClaim"("email", "bookSlug");
