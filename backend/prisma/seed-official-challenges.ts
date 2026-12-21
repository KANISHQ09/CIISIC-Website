import { PrismaClient } from "@prisma/client";
import * as dotenv from "dotenv";
import { OFFICIAL_CHALLENGES } from "./official-challenges";

dotenv.config({ path: ".env.local" });
dotenv.config();

const prisma = new PrismaClient();

/**
 * Idempotently upsert the 6 official CII MP Student Innovation Challenge 2026
 * problem statements into the database.
 *
 * Does NOT delete or modify existing challenges, users, passwords, or proposals.
 * Optional env var: OFFICIAL_CHALLENGE_DEADLINE (ISO date string, defaults to 90 days from now).
 */
async function main() {
  const deadlineInput = process.env.OFFICIAL_CHALLENGE_DEADLINE?.trim();
  const deadline = deadlineInput
    ? new Date(deadlineInput)
    : new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);

  if (Number.isNaN(deadline.getTime())) {
    throw new Error(`Invalid OFFICIAL_CHALLENGE_DEADLINE: ${deadlineInput}`);
  }

  const reviewer = await prisma.user.findFirst({
    where: { role: { in: ["CII_ADMIN", "SUPER_ADMIN"] } },
    orderBy: { createdAt: "asc" },
    select: { id: true, email: true },
  });

  if (reviewer) {
    console.log(`Using reviewer ${reviewer.email} for approval metadata.`);
  } else {
    console.log("No admin user found — challenges will be published without reviewerId.");
  }

  const now = new Date();
  for (const ch of OFFICIAL_CHALLENGES) {
    const data = {
      title: ch.title,
      description: ch.description,
      problemStatement: ch.problemStatement,
      domain: ch.domain,
      status: "OPEN" as const,
      deadline,
      tags: ch.tags,
      organizationName: ch.organizationName,
      orgSector: ch.orgSector,
      orgCity: ch.orgCity,
      orgState: ch.orgState,
      referenceCode: ch.referenceCode,
      submissionSource: "PORTAL",
      isNewOrganisation: false,
      additionalNotes: `Official CII MP Student Innovation Challenge 2026 problem statement (${ch.industrySector} | ${ch.orgCity}, ${ch.orgState}).`,
      publishedAt: now,
      reviewedAt: now,
      reviewerId: reviewer?.id ?? null,
      reviewRemarks: "Published from official CII MP Student Innovation Challenge 2026 problem statements document.",
    };

    await prisma.challenge.upsert({
      where: { id: ch.id },
      update: data,
      create: {
        id: ch.id,
        ...data,
      },
    });
    console.log(`✅ ${ch.referenceCode}: ${ch.title}`);
  }

  console.log(`\nDone! Upserted ${OFFICIAL_CHALLENGES.length} official problem statements.`);
  console.log(`Deadline set to: ${deadline.toISOString()}`);
}

main()
  .catch((e) => {
    console.error("❌ Failed to seed official problem statements:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
