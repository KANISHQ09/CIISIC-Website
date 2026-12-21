import { CellTheme } from "@prisma/client";

export interface OfficialChallengeSeed {
  id: string;
  referenceCode: string;
  organizationName: string;
  orgSector: string;
  orgCity: string;
  orgState: string;
  title: string;
  domain: CellTheme;
  problemStatement: string;
  description: string;
  tags: string[];
  industrySector: string;
}

/**
 * Official problem statements from:
 * CII_MP_Student_Innovation_Challenge_Website_Problem_Statements.docx
 *
 * `orgSector` carries the exact Category label from the official document so
 * the portal displays and filters it accurately. `industrySector` records the
 * parent company sector (Information Technology / Engineering).
 */
export const OFFICIAL_CHALLENGES: OfficialChallengeSeed[] = [
  {
    id: "official-cii-2026-netlink-01",
    referenceCode: "CII-2026-NET-01",
    organizationName: "Netlink Software Group America Inc.",
    orgSector: "Pharma & Healthcare",
    industrySector: "Information Technology",
    orgCity: "Bhopal",
    orgState: "Madhya Pradesh",
    title: "Improving Access to Affordable Medicines Through Smarter Distribution",
    domain: "RESEARCH_INNOVATION",
    problemStatement:
      "How can technology-enabled solutions improve the distribution and accessibility of essential medicines for underserved communities by addressing supply-chain inefficiencies, reducing distribution costs and improving availability at affordable prices?",
    description:
      "<p><strong>Organisation:</strong> Netlink Software Group America Inc.</p>\n" +
      "<p><strong>Sector / Location:</strong> Information Technology | Bhopal</p>\n" +
      "<p><strong>Category:</strong> Pharma &amp; Healthcare</p>\n" +
      "<p>How can technology-enabled solutions improve the distribution and accessibility of essential medicines for underserved communities by addressing supply-chain inefficiencies, reducing distribution costs and improving availability at affordable prices?</p>",
    tags: ["Pharma & Healthcare", "Supply Chain", "Information Technology"],
  },
  {
    id: "official-cii-2026-netlink-02",
    referenceCode: "CII-2026-NET-02",
    organizationName: "Netlink Software Group America Inc.",
    orgSector: "AI in Action",
    industrySector: "Information Technology",
    orgCity: "Bhopal",
    orgState: "Madhya Pradesh",
    title: "Making Artificial Intelligence Accessible and Affordable for Everyone",
    domain: "AI_IN_BUSINESS",
    problemStatement:
      "How can we make AI tools and capabilities affordable, accessible and easy to use for the general public, including non-technical users, so that AI can support everyday tasks, improve productivity and make routine work more efficient?",
    description:
      "<p><strong>Organisation:</strong> Netlink Software Group America Inc.</p>\n" +
      "<p><strong>Sector / Location:</strong> Information Technology | Bhopal</p>\n" +
      "<p><strong>Category:</strong> AI in Action</p>\n" +
      "<p>How can we make AI tools and capabilities affordable, accessible and easy to use for the general public, including non-technical users, so that AI can support everyday tasks, improve productivity and make routine work more efficient?</p>",
    tags: ["AI in Action", "Artificial Intelligence", "Information Technology"],
  },
  {
    id: "official-cii-2026-netlink-03",
    referenceCode: "CII-2026-NET-03",
    organizationName: "Netlink Software Group America Inc.",
    orgSector: "People & Finance",
    industrySector: "Information Technology",
    orgCity: "Bhopal",
    orgState: "Madhya Pradesh",
    title: "Technology-Enabled Investment Ideas and Financial Decision Support",
    domain: "STARTUP",
    problemStatement:
      "How can technology be used to develop innovative investment ideas for consideration by global venture capital investors, while also helping citizens understand financial choices and evaluate investment scenarios through accessible decision-support tools?",
    description:
      "<p><strong>Organisation:</strong> Netlink Software Group America Inc.</p>\n" +
      "<p><strong>Sector / Location:</strong> Information Technology | Bhopal</p>\n" +
      "<p><strong>Category:</strong> People &amp; Finance</p>\n" +
      "<p>How can technology be used to develop innovative investment ideas for consideration by global venture capital investors, while also helping citizens understand financial choices and evaluate investment scenarios through accessible decision-support tools?</p>",
    tags: ["People & Finance", "FinTech", "Information Technology"],
  },
  {
    id: "official-cii-2026-vardhman-01",
    referenceCode: "CII-2026-VAR-01",
    organizationName: "Vardhman – Anant Spinning Mills",
    orgSector: "Engineering – Manufacturing Innovation",
    industrySector: "Engineering",
    orgCity: "Mandideep",
    orgState: "Madhya Pradesh",
    title: "Identifying Opportunities for Energy Savings in Manufacturing",
    domain: "RESEARCH_INNOVATION",
    problemStatement:
      "How can energy consumption in manufacturing operations be assessed and optimised to identify practical opportunities for energy savings, improve efficiency and reduce operating costs?",
    description:
      "<p><strong>Organisation:</strong> Vardhman – Anant Spinning Mills</p>\n" +
      "<p><strong>Sector / Location:</strong> Engineering | Mandideep, Madhya Pradesh</p>\n" +
      "<p><strong>Category:</strong> Engineering – Manufacturing Innovation</p>\n" +
      "<p>How can energy consumption in manufacturing operations be assessed and optimised to identify practical opportunities for energy savings, improve efficiency and reduce operating costs?</p>",
    tags: ["Manufacturing Innovation", "Energy Savings", "Engineering"],
  },
  {
    id: "official-cii-2026-vardhman-02",
    referenceCode: "CII-2026-VAR-02",
    organizationName: "Vardhman – Anant Spinning Mills",
    orgSector: "AI in Action",
    industrySector: "Engineering",
    orgCity: "Mandideep",
    orgState: "Madhya Pradesh",
    title: "AI-Enabled Smart Budgeting for Faster and More Efficient Planning",
    domain: "AI_IN_BUSINESS",
    problemStatement:
      "How can AI tools support an advanced and intelligent budgeting system that reduces the time and effort involved in budgeting, improves planning efficiency and supports better-informed operational decisions?",
    description:
      "<p><strong>Organisation:</strong> Vardhman – Anant Spinning Mills</p>\n" +
      "<p><strong>Sector / Location:</strong> Engineering | Mandideep, Madhya Pradesh</p>\n" +
      "<p><strong>Category:</strong> AI in Action</p>\n" +
      "<p>How can AI tools support an advanced and intelligent budgeting system that reduces the time and effort involved in budgeting, improves planning efficiency and supports better-informed operational decisions?</p>",
    tags: ["AI in Action", "Smart Budgeting", "Engineering"],
  },
  {
    id: "official-cii-2026-vardhman-03",
    referenceCode: "CII-2026-VAR-03",
    organizationName: "Vardhman – Anant Spinning Mills",
    orgSector: "Engineering – Manufacturing Innovation",
    industrySector: "Engineering",
    orgCity: "Mandideep",
    orgState: "Madhya Pradesh",
    title: "Reducing Manufacturing Costs in Yarn Production",
    domain: "RESEARCH_INNOVATION",
    problemStatement:
      "How can the cost of yarn manufacturing be reduced through process improvements, efficient resource utilisation, waste reduction and suitable technology interventions, while maintaining product quality?",
    description:
      "<p><strong>Organisation:</strong> Vardhman – Anant Spinning Mills</p>\n" +
      "<p><strong>Sector / Location:</strong> Engineering | Mandideep, Madhya Pradesh</p>\n" +
      "<p><strong>Category:</strong> Engineering – Manufacturing Innovation</p>\n" +
      "<p>How can the cost of yarn manufacturing be reduced through process improvements, efficient resource utilisation, waste reduction and suitable technology interventions, while maintaining product quality?</p>",
    tags: ["Manufacturing Innovation", "Cost Reduction", "Engineering"],
  },
];
