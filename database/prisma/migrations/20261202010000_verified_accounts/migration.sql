CREATE TABLE "AuthProfile" (
  "userId" TEXT NOT NULL,
  "emailVerifiedAt" TIMESTAMP(3),
  "termsAcceptedAt" TIMESTAMP(3),
  "pendingPassword" TEXT,
  "onboardingCompletedAt" TIMESTAMP(3),
  "preferences" JSONB,
  "googleSubject" TEXT,
  CONSTRAINT "AuthProfile_pkey" PRIMARY KEY ("userId")
);
CREATE TABLE "VerificationChallenge" (
  "userId" TEXT NOT NULL,
  "purpose" TEXT NOT NULL,
  "digest" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "sentAt" TIMESTAMP(3) NOT NULL,
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "consumedAt" TIMESTAMP(3),
  CONSTRAINT "VerificationChallenge_pkey" PRIMARY KEY ("userId","purpose")
);
CREATE TABLE "ContactInquiry" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "organization" TEXT,
  "type" TEXT NOT NULL,
  "message" TEXT NOT NULL,
  "consentAt" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ContactInquiry_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "AuthProfile_googleSubject_key" ON "AuthProfile"("googleSubject");
CREATE INDEX "VerificationChallenge_expiresAt_idx" ON "VerificationChallenge"("expiresAt");
ALTER TABLE "AuthProfile" ADD CONSTRAINT "AuthProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "VerificationChallenge" ADD CONSTRAINT "VerificationChallenge_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

