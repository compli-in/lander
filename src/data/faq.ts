/** Questions shown on the home page. The same list feeds the structured data, so the two never drift apart. */
export const faqs: { question: string; answer: string }[] = [
  {
    question: "What do the AI agents do?",
    answer:
      "Five AI agents work on a knowledge graph of your company. They start scans, classify data stores, draft fixes, turn policy sentences into checks and chase evidence. Each proposal comes with its reasoning, and a named person approves it.",
  },
  {
    question: "What do your specialists do?",
    answer:
      "A specialist helps you read a finding, decide what it means for your business and improve the policy behind it. Your own team makes any change to your systems, and the fix and its reviewer are recorded.",
  },
  {
    question: "Can an agent change something without my approval?",
    answer:
      "No. The only thing an agent does by itself is start a read-only scan. Everything else is a proposal that waits for a named person, in the app or in Slack, and every decision is written to a tamper-evident log.",
  },
  {
    question: "Can I use Compli from Claude, Cursor or another AI assistant?",
    answer:
      "Yes. Compli is an MCP server, so any assistant that speaks the Model Context Protocol can ask the graph why a requirement is not met, what an asset affects or what rests on a person. It sees only what the signed-in person is allowed to see, and it cannot approve anything on their behalf.",
  },
  {
    question: "Does Compli cover the DPDP Act?",
    answer:
      "Yes. Compli is DPDP-first: the Act and the 2025 Rules are modelled section by section and rule by rule, alongside the CERT-In directions. Most duties of a Data Fiduciary apply from 13 May 2027, and each requirement says when it comes into force.",
  },
  {
    question: "Does Compli support SOC 2 and ISO 27001?",
    answer:
      "Yes. Both are supported alongside the DPDP Act, CERT-In, RBI's directions for banks and NBFCs, SEBI CSCRF, PCI DSS, GDPR and HIPAA: ten frameworks and 870 requirements in all. One shared set of 190 controls sits under all of them, so work done for one framework counts toward the others where they overlap.",
  },
  {
    question: "Where is data stored?",
    answer: "Data resides in AWS ap-south-1 (Mumbai, India) by default.",
  },
  {
    question: "What does the AI model see?",
    answer:
      "Account ids, resource names and people are replaced with placeholders before anything is sent to a model. You can use a hosted model or one you run yourself.",
  },
  {
    question: "Do you work with Indian auditors?",
    answer: "Yes. Compli is partnered with CERT-In listed auditors for Indian engagements.",
  },
];
