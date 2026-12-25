import { getAllPosts } from '@/lib/blog';

export const dynamic = 'force-static';

/**
 * Serves /llms.txt: a plain-text summary of the site for AI assistants, in the
 * format proposed at llmstxt.org. It lists the pages worth reading first and
 * every published blog post, so an assistant can find the right source quickly.
 *
 * @returns The text file.
 */
export function GET(): Response {
  const posts = getAllPosts();
  const body = `# Compli

> Compli is a security compliance platform built in India. Read-only connectors build a knowledge graph of a company's systems, people and vendors; a rule engine decides each requirement from that evidence; AI agents draft fixes that a named person approves. It covers the DPDP Act and DPDP Rules 2025, the CERT-In Directions, RBI and SEBI CSCRF cyber security rules, ISO 27001, SOC 2, PCI DSS, GDPR and HIPAA.

Key facts:
- 10 frameworks, 870 requirements and 190 shared controls, so evidence for one framework counts towards others where they genuinely overlap
- 45 connectors, including AWS, Azure, Google Cloud, Kubernetes, GitHub, Microsoft Entra, Intune, Jira, Keka, Zoho and Snyk
- Agents never change anything on their own: every fix is a proposal a named person approves
- Status: early access. Contact hello@compli.in

## Overview pages
- [Compli home](https://compli.in/): what the product does and how it works
- [DPDP Act compliance](https://compli.in/dpdp-compliance): duties, the 13 May 2027 deadline, penalties, and how Compli tracks them
- [CERT-In compliance](https://compli.in/cert-in-compliance): 6-hour incident reporting, 180-day logs, clock sync, and a checklist

## Blog
${posts.map((p) => `- [${p.title}](https://compli.in/blog/${p.slug})${p.description ? `: ${p.description}` : ''}`).join('\n')}

## Optional
- [Privacy policy](https://compli.in/privacy)
- [Terms of use](https://compli.in/terms)
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
