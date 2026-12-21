import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import * as dotenv from "dotenv";
import { OFFICIAL_CHALLENGES } from "./official-challenges";

dotenv.config({ path: ".env.local" });
dotenv.config();

const prisma = new PrismaClient();



async function hash(password: string) {
  return bcrypt.hash(password, 12);
}

/** Random password that satisfies the platform's rules (upper-case letter + digit, 8+ chars). */
function generatePassword() {
  return `Ciisic-${randomBytes(9).toString("base64url")}-9A`;
}

/** Passwords for accounts created in this run, printed once at the end. */
const createdLogins: Array<{ label: string; email: string; password: string }> = [];

/**
 * Create a seed account only if it does not exist yet.
 * Existing accounts are never modified — in particular their passwords are never reset.
 */
async function ensureUser(opts: {
  label: string;
  email: string;
  name: string;
  role: Role;
  password: string;
}) {
  const existing = await prisma.user.findUnique({ where: { email: opts.email } });
  if (existing) {
    console.log(`↺ ${opts.label} already exists (${opts.email}) — left unchanged`);
    return existing;
  }
  const user = await prisma.user.create({
    data: {
      email: opts.email,
      name: opts.name,
      role: opts.role,
      passwordHash: await hash(opts.password),
      emailVerified: true,
      isActive: true,
    },
  });
  createdLogins.push({ label: opts.label, email: opts.email, password: opts.password });
  console.log(`✅ ${opts.label}: ${opts.email}`);
  return user;
}

/**
 * Admin passwords come from the environment; if unset, a random one is generated
 * (and printed once). Nothing secret is stored in this file.
 */
function adminPassword(envVar: string) {
  const fromEnv = process.env[envVar]?.trim();
  if (fromEnv) {
    if (fromEnv.length < 12) {
      throw new Error(`${envVar} must be at least 12 characters long`);
    }
    return fromEnv;
  }
  return generatePassword();
}

async function main() {
  console.log("🌱 Seeding database...");

  // ─── Institutions ─────────────────────────────────────────────────────────
  const institutions = await Promise.all([
    prisma.institution.upsert({
      where: { name: "Jagran Lakecity University, Bhopal" },
      update: {},
      create: {
        name: "Jagran Lakecity University, Bhopal",
        city: "Bhopal",
        state: "Madhya Pradesh",
        cellTheme: "FAMILY_BUSINESS",
        websiteUrl: "https://jlu.edu.in",
      },
    }),
    prisma.institution.upsert({
      where: { name: "Lakshmi Narain College of Technology, Bhopal" },
      update: {},
      create: {
        name: "Lakshmi Narain College of Technology, Bhopal",
        city: "Bhopal",
        state: "Madhya Pradesh",
        cellTheme: "TALENT_READINESS",
        websiteUrl: "https://lnct.ac.in",
      },
    }),
    prisma.institution.upsert({
      where: { name: "LNCT University, Bhopal" },
      update: {},
      create: {
        name: "LNCT University, Bhopal",
        city: "Bhopal",
        state: "Madhya Pradesh",
        cellTheme: "RESEARCH_INNOVATION",
        websiteUrl: "https://lnctu.ac.in",
      },
    }),
    prisma.institution.upsert({
      where: { name: "Oriental Group of Institutes, Bhopal" },
      update: {},
      create: {
        name: "Oriental Group of Institutes, Bhopal",
        city: "Bhopal",
        state: "Madhya Pradesh",
        cellTheme: "AI_IN_BUSINESS",
        websiteUrl: "https://oriental.ac.in",
      },
    }),
    prisma.institution.upsert({
      where: { name: "RNTU, Bhopal" },
      update: {},
      create: {
        name: "RNTU, Bhopal",
        city: "Bhopal",
        state: "Madhya Pradesh",
        cellTheme: "AGRITECH",
        websiteUrl: "https://rntu.ac.in",
      },
    }),
    prisma.institution.upsert({
      where: { name: "Scope Global Skills University, Bhopal" },
      update: {},
      create: {
        name: "Scope Global Skills University, Bhopal",
        city: "Bhopal",
        state: "Madhya Pradesh",
        cellTheme: "SKILL_DEVELOPMENT",
        websiteUrl: "https://scopeglobal.ac.in",
      },
    }),
  ]);

  console.log(`✅ ${institutions.length} institutions created`);

  // ─── Super Admin ──────────────────────────────────────────────────────────
  const superAdmin = await ensureUser({
    label: "Super Admin",
    email: process.env.SEED_SUPER_ADMIN_EMAIL?.trim() || "superadmin@ciisic.in",
    name: "Super Admin",
    role: "SUPER_ADMIN",
    password: adminPassword("SEED_SUPER_ADMIN_PASSWORD"),
  });

  // ─── CII Admin ────────────────────────────────────────────────────────────
  const ciiAdmin = await ensureUser({
    label: "CII Admin",
    email: process.env.SEED_CII_ADMIN_EMAIL?.trim() || "admin@ciisic.in",
    name: "CII Admin",
    role: "CII_ADMIN",
    password: adminPassword("SEED_CII_ADMIN_PASSWORD"),
  });

  // ─── Industry SPOC ────────────────────────────────────────────────────────
  // Demo partner account (demo password only applies when the account is first created)
  const industryUser = await ensureUser({
    label: "Industry SPOC (demo)",
    email: "hr@techcorp.com",
    name: "Rahul Mehta",
    role: "INDUSTRY_SPOC",
    password: "Industry@1234",
  });

  await prisma.industryProfile.upsert({
    where: { userId: industryUser.id },
    update: {},
    create: {
      userId: industryUser.id,
      companyName: "TechCorp Solutions Pvt Ltd",
      industry: "Information Technology",
      websiteUrl: "https://techcorp.example.com",
      isCIIMember: true,
      memberSince: new Date("2023-01-01"),
    },
  });

  // ─── Official CII MP 2026 Problem Statements ──────────────────────────────
  // Published with CII approval (by the seeded CII admin).
  const now = new Date();
  const defaultDeadline = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
  const sampleApproval = {
    reviewerId: ciiAdmin.id,
    reviewedAt: now,
    reviewRemarks: "Published from official CII MP Student Innovation Challenge 2026 problem statements document.",
  };

  const seededChallenges = [];
  for (const ch of OFFICIAL_CHALLENGES) {
    const data = {
      title: ch.title,
      description: ch.description,
      problemStatement: ch.problemStatement,
      domain: ch.domain,
      status: "OPEN" as const,
      deadline: defaultDeadline,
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
      ...sampleApproval,
    };
    const record = await prisma.challenge.upsert({
      where: { id: ch.id },
      update: data,
      create: {
        id: ch.id,
        ...data,
      },
    });
    seededChallenges.push(record);
  }
  console.log(`✅ ${seededChallenges.length} official problem statements seeded`);

  // ─── Audit log seeds ──────────────────────────────────────────────────────
  await prisma.auditLog.create({
    data: {
      userId: superAdmin.id,
      action: "USER_REGISTERED",
      entityType: "User",
      entityId: superAdmin.id,
      newValue: { note: "Initial seed" },
    },
  });

  console.log("\n✅ Seed complete!\n");
  if (createdLogins.length === 0) {
    console.log("No new accounts were created; existing passwords were left unchanged.");
  } else {
    console.log("─── New accounts (shown once — store these somewhere safe) ───");
    for (const login of createdLogins) {
      console.log(`${login.label.padEnd(26)} ${login.email.padEnd(26)} / ${login.password}`);
    }
    console.log("──────────────────────────────────────────────────────────────");
    console.log("Change these passwords after the first login (Change Password in each dashboard).");
  }
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
