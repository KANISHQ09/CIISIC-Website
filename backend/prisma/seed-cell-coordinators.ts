import { CellTheme, PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const prisma = new PrismaClient();

interface CoordinatorEntry {
  cellLabel: string;
  email: string;
  name: string;
  institutionName: string;
  city: string;
  cellTheme: CellTheme;
  websiteUrl?: string;
  designation: string;
  department: string;
}

/**
 * Official CII MP Excellence Cell Coordinators from:
 * Cell Coordinators Mail ID.xlsx
 *
 * Schema notes:
 * - User.email and InstitutionProfile.institutionId are both @unique, so each
 *   coordinator email links to one Institution record.
 * - RNTU appears for two cells with two different coordinators, so Startup Cell
 *   uses a distinct Institution record ("RNTU, Bhopal (Startup Cell)").
 * - anuj.garg@lnct.ac.in is listed for both Research & Innovation Cell (LNCT University)
 *   and Talent Readiness & Employability Cell (LNCT Group of Colleges). Because
 *   email is unique, this script links it to LNCT University, Bhopal. Provide a
 *   second email if LNCT Group of Colleges needs a separate login.
 */
const CELL_COORDINATORS: CoordinatorEntry[] = [
  {
    cellLabel: "Entrepreneurship & Family Business Cell – Jagran Lakecity University",
    email: "pranjal.shukla.india@gmail.com",
    name: "Pranjal Shukla",
    institutionName: "Jagran Lakecity University, Bhopal",
    city: "Bhopal",
    cellTheme: "FAMILY_BUSINESS",
    websiteUrl: "https://jlu.edu.in",
    designation: "Cell Coordinator – Entrepreneurship & Family Business Cell",
    department: "CII Excellence Cell",
  },
  {
    cellLabel: "Research & Innovation Cell – LNCT University",
    email: "anuj.garg@lnct.ac.in",
    name: "Anuj Garg",
    institutionName: "LNCT University, Bhopal",
    city: "Bhopal",
    cellTheme: "RESEARCH_INNOVATION",
    websiteUrl: "https://lnctu.ac.in",
    designation: "Cell Coordinator – Research & Innovation Cell",
    department: "CII Excellence Cell",
  },
  {
    cellLabel: "AI in Business Cell – Oriental Group of Institutes",
    email: "manishsawale@oriental.ac.in",
    name: "Manish Sawale",
    institutionName: "Oriental Group of Institutes, Bhopal",
    city: "Bhopal",
    cellTheme: "AI_IN_BUSINESS",
    websiteUrl: "https://oriental.ac.in",
    designation: "Cell Coordinator – AI in Business Cell",
    department: "CII Excellence Cell",
  },
  {
    cellLabel: "Skill Development Cell – Scope Global Skills University",
    email: "uddeepan_chatterjee@aisect.org",
    name: "Uddeepan Chatterjee",
    institutionName: "Scope Global Skills University, Bhopal",
    city: "Bhopal",
    cellTheme: "SKILL_DEVELOPMENT",
    websiteUrl: "https://scopeglobal.ac.in",
    designation: "Cell Coordinator – Skill Development Cell",
    department: "CII Excellence Cell",
  },
  {
    cellLabel: "AgriTech Cell – RNTU",
    email: "h.dverma@rntu.ac.in",
    name: "H. D. Verma",
    institutionName: "RNTU, Bhopal",
    city: "Bhopal",
    cellTheme: "AGRITECH",
    websiteUrl: "https://rntu.ac.in",
    designation: "Cell Coordinator – AgriTech Cell",
    department: "CII Excellence Cell",
  },
  {
    cellLabel: "Startup Cell – RNTU",
    email: "ronald@rntu.ac.in",
    name: "Ronald",
    institutionName: "RNTU, Bhopal (Startup Cell)",
    city: "Bhopal",
    cellTheme: "STARTUP",
    websiteUrl: "https://rntu.ac.in",
    designation: "Cell Coordinator – Startup Cell",
    department: "CII Excellence Cell",
  },
];

/** Random password matching platform rules (upper-case letter + digit, 8+ chars). */
function generatePassword() {
  return `Ciisic-${randomBytes(9).toString("base64url")}-9A`;
}

async function main() {
  console.log("Seeding official CII MP Cell Coordinator accounts...\n");

  const createdLogins: Array<{ cell: string; email: string; password: string }> = [];

  for (const entry of CELL_COORDINATORS) {
    const email = entry.email.trim().toLowerCase();

    // Ensure the institution exists
    const institution = await prisma.institution.upsert({
      where: { name: entry.institutionName },
      update: {
        city: entry.city,
        cellTheme: entry.cellTheme,
        ...(entry.websiteUrl ? { websiteUrl: entry.websiteUrl } : {}),
      },
      create: {
        name: entry.institutionName,
        city: entry.city,
        state: "Madhya Pradesh",
        cellTheme: entry.cellTheme,
        websiteUrl: entry.websiteUrl,
      },
    });

    // Never overwrite passwords for existing users
    let user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      console.log(`↺ ${email} already exists — password left unchanged`);
    } else {
      const password = generatePassword();
      const passwordHash = await bcrypt.hash(password, 12);
      user = await prisma.user.create({
        data: {
          email,
          name: entry.name,
          role: "INSTITUTION_SPOC",
          passwordHash,
          emailVerified: true,
          isActive: true,
          approvalStatus: "APPROVED",
        },
      });
      createdLogins.push({ cell: entry.cellLabel, email, password });
      console.log(`✅ Created login: ${email} (${entry.cellLabel})`);
    }

    // Check if this institution already has a different SPOC linked
    const existingProfileForInst = await prisma.institutionProfile.findUnique({
      where: { institutionId: institution.id },
      include: { user: { select: { email: true } } },
    });

    if (existingProfileForInst && existingProfileForInst.userId !== user.id) {
      console.log(
        `⚠️  ${entry.institutionName} is already linked to ${existingProfileForInst.user.email} — skipped profile re-link for ${email}`
      );
      continue;
    }

    const existingProfileForUser = await prisma.institutionProfile.findUnique({
      where: { userId: user.id },
    });

    if (!existingProfileForUser) {
      await prisma.institutionProfile.create({
        data: {
          userId: user.id,
          institutionId: institution.id,
          designation: entry.designation,
          department: entry.department,
        },
      });
    }
  }

  console.log("\nDone!");
  if (createdLogins.length === 0) {
    console.log("No new accounts were created; existing passwords were left unchanged.");
  } else {
    console.log("\n─── New coordinator credentials (shown once — save safely) ───");
    for (const login of createdLogins) {
      console.log(`Cell:     ${login.cell}`);
      console.log(`Email:    ${login.email}`);
      console.log(`Password: ${login.password}\n`);
    }
    console.log("──────────────────────────────────────────────────────────────");
    console.log("Advise coordinators to change their password after first login.");
  }

  console.log(
    "\nNote: anuj.garg@lnct.ac.in is listed for both LNCT University (Research & Innovation Cell)"
  );
  console.log(
    "and LNCT Group of Colleges (Talent Readiness & Employability Cell). Because each account"
  );
  console.log(
    "email links to one institution, it is linked to LNCT University, Bhopal."
  );
}

main()
  .catch((e) => {
    console.error("❌ Failed to seed cell coordinators:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
