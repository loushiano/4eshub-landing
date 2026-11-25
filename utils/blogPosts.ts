export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  published: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-iso-still-needs-an-expert",
    title: "AI helps you implement ISO. You still need an expert’s opinion.",
    excerpt:
      "AI is a strong first pass for ISO 9001, 14001, and 45001. An expert still has to check context, clause fit, and evidence. See how 4ES Hub keeps drafts and human approval in one QMS.",
    category: "ISO & AI",
    readTime: "9 min read",
    published: "2026-09-10",
  },
  {
    slug: "ai-native-qms-software",
    title:
      "AI-native QMS software: one app for ISO implementation, documents, training, risk, and audit",
    excerpt:
      "Most eQMS tools store what you already wrote. An AI-native QMS helps you implement ISO and run document control, competency training, risk, and audits in one app. 4ES Hub is open source and free, and you keep your own data.",
    category: "eQMS & AI",
    readTime: "9 min read",
    published: "2026-08-30",
  },
  {
    slug: "why-iso-9001-implementation-is-hard",
    title:
      "Why ISO 9001 implementation is so hard—and how to make it easier",
    excerpt:
      "ISO 9001 is hard when you treat it as a writing project. See what stalls teams and how 4ES Hub’s AI-native QMS makes implementation, documents, training, and risk operational.",
    category: "ISO 9001 Implementation",
    readTime: "9 min read",
    published: "2026-08-30",
  },
  {
    slug: "ai-iso-implementation-and-audit",
    title:
      "AI that knows ISO: implement and audit your requirements without a specialist on retainer",
    excerpt:
      "Generic chatbots can explain a clause. 4ES Hub’s ISO-trained AI drafts implementation records and helps you see audit gaps inside the QMS—not a chat window.",
    category: "ISO & AI",
    readTime: "9 min read",
    published: "2026-08-30",
  },
  {
    slug: "iso-document-control-software",
    title:
      "ISO document control software: stop hunting versions before the audit",
    excerpt:
      "Clause 7.5 requires controlled documented information. Shared drives fail at version, approval, and retrieval. 4ES Hub keeps document control inside an AI-native QMS.",
    category: "Document Control",
    readTime: "8 min read",
    published: "2026-08-30",
  },
  {
    slug: "competency-based-training-iso",
    title:
      "Competency-based training tracking for ISO: attendance is not competence",
    excerpt:
      "ISO 9001 Clause 7.2 is about competence, not sign-in sheets. Track roles, competency levels, and evidence in 4ES Hub—next to the documents auditors will sample.",
    category: "Training & competence",
    readTime: "8 min read",
    published: "2026-08-30",
  },
  {
    slug: "ai-risk-management-iso",
    title:
      "ISO risk management with AI: from risk-based thinking to a live register",
    excerpt:
      "Clause 6.1 needs a live register, not a yearly spreadsheet. 4ES Hub’s AI helps identify risks and keeps them linked to processes, documents, and audits.",
    category: "Risk Management",
    readTime: "8 min read",
    published: "2026-08-30",
  },
  {
    slug: "iso-internal-audit-ai",
    title:
      "ISO internal audit software: run Clause 9.2 without the evidence scramble",
    excerpt:
      "Internal audit fails when evidence is scattered. 4ES Hub keeps documents, competency training, and risks in one app so Clause 9.2 is sampling—not archaeology.",
    category: "Audit Management",
    readTime: "8 min read",
    published: "2026-08-30",
  },
  {
    slug: "implement-iso-with-ai",
    title: "Implement ISO with AI: how to get certified without a $15k consultant",
    excerpt:
      "AI can draft your ISO 9001, 14001, or 45001 system in days instead of months. See what AI should (and should not) do. 4ES Hub is open source and free, and you keep your own data.",
    category: "ISO & AI",
    readTime: "9 min read",
    published: "2026-08-19",
  },
  {
    slug: "how-much-does-iso-9001-certification-cost",
    title: "How much does ISO 9001 certification cost in 2026?",
    excerpt:
      "ISO 9001 first-year cost for a small business is usually $8,000–$35,000 if you hire a consultant. See the real breakdown—audit fees vs implementation—and the cheaper AI software path.",
    category: "ISO 9001 Cost",
    readTime: "10 min read",
    published: "2026-08-19",
  },
  {
    slug: "how-long-does-iso-certification-take",
    title: "How long does ISO certification take? Realistic 2026 timelines",
    excerpt:
      "Most organizations take 4–8 months to get ISO 9001 certified. Learn what actually drives the timeline, why Stage 2 cannot be rushed, and how AI implementation software shortens the busywork.",
    category: "ISO Certification",
    readTime: "8 min read",
    published: "2026-08-19",
  },
  {
    slug: "iso-9001-certification-process",
    title: "ISO 9001 certification process: Stage 1, Stage 2, and what happens after",
    excerpt:
      "The ISO 9001 certification process is gap analysis, implementation, internal audit, management review, then Stage 1 and Stage 2. Here is each step in plain language for Canada and US teams.",
    category: "ISO 9001 Certification",
    readTime: "9 min read",
    published: "2026-08-19",
  },
  {
    slug: "iso-9001-mandatory-documents",
    title: "ISO 9001 mandatory documents: what you actually need in 2026",
    excerpt:
      "ISO 9001:2015 does not require six named procedures. It requires documented information that proves your QMS works. See the must-haves, common extras, and how AI drafts them without template bloat.",
    category: "ISO 9001",
    readTime: "9 min read",
    published: "2026-08-19",
  },
  {
    slug: "iso-9001-for-small-business",
    title: "ISO 9001 for small business: can a 10-person company get certified?",
    excerpt:
      "Yes. ISO 9001 scales to small businesses. Learn what a 5–50 person company actually needs, what to skip, typical cost, and how AI software replaces a full-time quality manager.",
    category: "ISO 9001",
    readTime: "8 min read",
    published: "2026-08-19",
  },
  {
    slug: "iso-9001-without-a-consultant",
    title: "Can you get ISO 9001 without a consultant? A practical DIY guide",
    excerpt:
      "ISO 9001 does not require a consultant. See when DIY works, where teams get stuck, and how AI-powered QMS software lets small teams implement without a $15,000 engagement.",
    category: "ISO 9001 Help",
    readTime: "8 min read",
    published: "2026-08-19",
  },
  {
    slug: "iso-gap-analysis",
    title: "ISO gap analysis: how to find what is missing before the auditor does",
    excerpt:
      "An ISO gap analysis compares your current practices to ISO 9001, 14001, or 45001 clause by clause. Learn how to run one, what to score, and how 4ES Hub AI turns gaps into an implementation plan.",
    category: "QMS Implementation",
    readTime: "8 min read",
    published: "2026-08-19",
  },
  {
    slug: "iso-9001-internal-external-issues",
    title:
      "ISO 9001 internal and external issues: how to satisfy Clause 4.1 before the auditor asks",
    excerpt:
      "Clause 4.1 is one of the most common ISO 9001 audit gaps. Learn what internal and external issues mean, see practical examples, and how 4ES Hub AI drafts that analysis so you can link it to risks and stay audit-ready.",
    category: "ISO 9001",
    readTime: "12 min read",
    published: "2026-08-17",
  },
  {
    slug: "iso-9001-certification-companies",
    title: "ISO 9001 certification companies: how to choose a certification body",
    excerpt:
      "Looking for ISO 9001 certification companies? Learn how certification bodies differ from consultants, then leave your email so 4ES Hub can introduce you to our partner SMG.",
    category: "ISO 9001 Certification",
    readTime: "8 min read",
    published: "2026-08-12",
  },
  {
    slug: "eqms-software-ai-compliance",
    title: "#1 eQMS Software | Ensure Compliance With AI",
    excerpt:
      "4ES Hub is eQMS software that ensures ISO compliance with AI—connected documents, audits, training, CAPA, and management review in one audit-ready platform.",
    category: "eQMS & AI",
    readTime: "9 min read",
    published: "2026-08-12",
  },
  {
    slug: "what-is-eqms",
    title: "What is an eQMS? Electronic quality management systems explained",
    excerpt:
      "An eQMS is software that centralizes quality processes, audit trails, and ISO evidence. Get a clear definition, how it differs from a paper QMS, and how 4ES Hub implements it.",
    category: "eQMS",
    readTime: "8 min read",
    published: "2026-08-12",
  },
  {
    slug: "why-eqms-software",
    title: "Why eQMS software beats paper, SharePoint, and spreadsheets",
    excerpt:
      "Paper, email, and shared drives cannot keep a QMS audit-ready. Learn why eQMS software wins on version control, training, CAPA, and retrieval—and how 4ES Hub replaces the patchwork.",
    category: "eQMS",
    readTime: "8 min read",
    published: "2026-08-12",
  },
  {
    slug: "how-to-choose-eqms-software",
    title: "How to choose eQMS software in 2026",
    excerpt:
      "A practical checklist for choosing eQMS software: linked ISO workflows, adoption, go-live speed, honest pricing, and responsible AI—plus how 4ES Hub fits.",
    category: "eQMS",
    readTime: "9 min read",
    published: "2026-08-12",
  },
  {
    slug: "qms-implementation-challenges",
    title:
      "3 QMS implementation challenges that stall ISO 9001—and how to get past them",
    excerpt:
      "Weak leadership, employee resistance, and unused documentation stall most QMS rollouts. Learn practical fixes—including how to run management review when leaders disengage—and how 4ES Hub keeps the system audit-ready.",
    category: "QMS Implementation",
    readTime: "9 min read",
    published: "2026-08-10",
  },
  {
    slug: "what-is-iso-9001",
    title: "What is ISO 9001? Definition, QMS requirements & certification",
    excerpt:
      "ISO 9001 is the international standard for quality management systems (QMS). Get a clear definition, how certification works, and how 4ES Hub handles implementation.",
    category: "ISO 9001",
    readTime: "7 min read",
    published: "2026-07-27",
  },
  {
    slug: "why-iso-9001",
    title: "Why ISO 9001? 5 business benefits of quality certification",
    excerpt:
      "Why get ISO 9001? Contract access, fewer defects, stronger customer trust, and clearer processes—plus how 4ES Hub handles QMS implementation.",
    category: "ISO 9001",
    readTime: "7 min read",
    published: "2026-07-27",
  },
  {
    slug: "should-i-get-iso-9001",
    title: "Should I get ISO 9001 certification? Yes/no decision guide",
    excerpt:
      "Should you get ISO 9001? Use this honest yes/no checklist for SMEs and growing companies—and see how 4ES Hub handles implementation when you proceed.",
    category: "ISO 9001",
    readTime: "8 min read",
    published: "2026-07-27",
  },
  {
    slug: "what-is-iso-14001",
    title: "What is ISO 14001? EMS definition, aspects & certification",
    excerpt:
      "ISO 14001 is the international EMS standard. Learn the definition, aspects and impacts, certification basics, and how 4ES Hub handles implementation.",
    category: "ISO 14001",
    readTime: "7 min read",
    published: "2026-07-27",
  },
  {
    slug: "why-iso-14001",
    title: "Why ISO 14001? 5 key benefits of EMS certification",
    excerpt:
      "Why get ISO 14001? Regulatory readiness, cost savings, risk reduction, tender access, and ESG credibility—plus how 4ES Hub handles EMS implementation.",
    category: "ISO 14001",
    readTime: "7 min read",
    published: "2026-07-27",
  },
  {
    slug: "should-i-get-iso-14001",
    title: "Should I get ISO 14001 certification? Decision checklist",
    excerpt:
      "Should you get ISO 14001? Use decision questions for market access, risk, and resources—then let 4ES Hub handle EMS implementation if you proceed.",
    category: "ISO 14001",
    readTime: "8 min read",
    published: "2026-07-27",
  },
  {
    slug: "what-is-iso-45001",
    title: "What is ISO 45001? OH&S management system explained",
    excerpt:
      "ISO 45001 is the international OH&S management system standard. Clear definition, how it differs from local safety law, and how 4ES Hub handles implementation.",
    category: "ISO 45001",
    readTime: "7 min read",
    published: "2026-07-27",
  },
  {
    slug: "why-iso-45001",
    title: "Why ISO 45001? 5 benefits of OH&S certification",
    excerpt:
      "Why get ISO 45001? Fewer incidents, compliance support, lower insurance risk, and tender access—plus how 4ES Hub handles OH&S implementation.",
    category: "ISO 45001",
    readTime: "7 min read",
    published: "2026-07-27",
  },
  {
    slug: "should-i-get-iso-45001",
    title: "Should I get ISO 45001 certification? Who needs it",
    excerpt:
      "Should you get ISO 45001? Learn who needs it, who can wait, readiness signs, and how 4ES Hub handles OH&S management system implementation.",
    category: "ISO 45001",
    readTime: "8 min read",
    published: "2026-07-27",
  },
  {
    slug: "iso-9001-14001-still-matter-age-of-ai",
    title:
      "Why ISO 9001 and ISO 14001 still matter in the age of AI",
    excerpt:
      "AI is transforming how organizations work, but ISO 9001 and ISO 14001 remain essential for quality, sustainability, and responsible governance—especially as ISO 42001 enters the picture.",
    category: "ISO & AI",
    readTime: "8 min read",
    published: "2026-07-20",
  },
  {
    slug: "iso-9001-certification-help-consultant-qms-software",
    title:
      "ISO 9001 certification help: consultants, certification bodies, QMS implementation, and software",
    excerpt:
      "A practical guide for people searching ISO 9001 certification help, ISO 9001 consultant, certification body, QMS implementation, or ISO 9001 software—and how 4ES Hub brings expert support and QMS workflows together.",
    category: "ISO 9001 Help",
    readTime: "7 min read",
    published: "2026-06-17",
  },
  {
    slug: "iso-9001-certification-from-zero-to-certified",
    title:
      "From zero to ISO 9001 certification: expert guidance, a working QMS, and 4ES Hub in one path",
    excerpt:
      "Starting ISO 9001 from scratch can feel overwhelming. Learn how 4ES Hub helps connect organizations with certification and consulting partners while implementing the QMS directly in software, from gap assessment to audit-ready evidence.",
    category: "ISO 9001 Certification",
    readTime: "8 min read",
    published: "2026-06-17",
  },
  {
    slug: "enterprise-risk-management-software",
    title:
      "Why enterprise risk management software matters—and how 4ES Hub turns ISO risk requirements into everyday practice",
    excerpt:
      "Spreadsheets cannot keep up with modern risk landscapes. Learn why ERM software is essential for ISO 9001, 14001, and 45001 teams, what to look for in a platform, and how 4ES Hub connects risk assessments, RPN scoring, and operational controls to your QMS.",
    category: "Risk Management",
    readTime: "12 min read",
    published: "2026-06-17",
  },
  {
    slug: "single-platform-quality-management",
    title:
      "One platform for quality: how managing every ISO standard in one place saves thousands of hours a year",
    excerpt:
      "Scattered spreadsheets and tools cost the average quality team ~3,200 hours a year. Learn why a single source of truth across ISO 9001, 14001, 45001 and 27001 cuts admin time 30–50%, and how 4ES Hub unifies every standard in one audit-ready platform.",
    category: "Unified QMS & efficiency",
    readTime: "12 min read",
    published: "2026-05-29",
  },
  {
    slug: "customer-feedback-quality-management",
    title:
      "Customer feedback in quality management: Voice of the Customer, ISO 9.1.2, and structured surveys in 4ES Hub",
    excerpt:
      "ISO 9001 expects you to monitor customer perceptions—not just collect NPS scores. Learn how VoC governance, review cadence, and closed-loop action fit a QMS, and how the 4ES Hub Survey module turns feedback into audit-ready evidence.",
    category: "Customer feedback & VoC",
    readTime: "11 min read",
    published: "2026-05-26",
  },
  {
    slug: "importance-of-iso-training",
    title:
      "Why ISO training matters for compliance—and how 4ES Hub makes competence part of everyday operations",
    excerpt:
      "ISO training turns standards into behavior. Learn why competence programs reduce audit risk, what types of training organizations need, and how 4ES Hub connects training to documents, audits, and corrective actions.",
    category: "Training & competence",
    readTime: "11 min read",
    published: "2026-05-20",
  },
  {
    slug: "mastering-non-conformity-iso-9001",
    title:
      "Mastering non-conformity: how 4ES Hub empowers your ISO 9001:2015 journey",
    excerpt:
      "ISO 9001:2015 expects containment, root cause analysis, and documented corrective action—not quick fixes. Learn how a structured non-conformity workflow drives continual improvement and how 4ES Hub keeps evidence audit-ready.",
    category: "Non-conformities & corrective action",
    readTime: "8 min read",
    published: "2026-05-15",
  },
  {
    slug: "training-records-qms",
    title:
      "Why training records are the backbone of competence—and audit-ready QMS operations",
    excerpt:
      "ISO frameworks expect competence and proof. Without governed training records, audits get painful and operational risk rises. Here is how to structure enterprise-grade competence management and how 4ES Hub connects training to documents and oversight.",
    category: "Training & competence",
    readTime: "12 min read",
    published: "2026-05-10",
  },
  {
    slug: "documentation-audit-readiness",
    title:
      "Why managing organizational documentation gets so painful before an audit",
    excerpt:
      "Policies live in shared drives, evidence hides in email threads, and every audit request becomes a scramble. Here is why documentation feels so annoying to manage, and how to turn it into a system that is ready before auditors arrive.",
    category: "Document Control",
    readTime: "6 min read",
    published: "2026-05-05",
  },
  {
    slug: "iso-audit-tracking-value",
    title:
      "Why tracking audits in one platform matters for ISO-certified teams",
    excerpt:
      "Certification is a milestone; the audit trail is the job. Here is how a structured audit program reduces surveillance stress, helps first-time certification, and how 4ES Hub connects programs, scheduling, findings, and reporting.",
    category: "Audit Management",
    readTime: "10 min read",
    published: "2026-04-28",
  },
];

export function getRecentBlogPosts(limit = 3): BlogPost[] {
  return [...blogPosts]
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, limit);
}

export function formatBlogDate(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
