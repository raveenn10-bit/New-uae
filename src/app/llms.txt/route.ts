import { companyConfig } from '@/config/company';
import { confirmedServices } from '@/config/services';
import { confirmedIndustries } from '@/config/industries';
import { confirmedManpowerCategories } from '@/config/manpower';
import { faqData } from '@/config/faq';

export const dynamic = 'force-static';

/** /llms.txt — concise, citation-friendly summary for AI answer engines (GEO). */
export function GET() {
  const c = companyConfig;
  const url = c.siteUrl;
  const lines = [
    `# ${c.legalName}`,
    '',
    `> Abu Dhabi, UAE based oil & gas manpower supply and technical services company. Provides skilled engineers, technicians, welders, riggers, HSE officers and site crews for oil & gas, petrochemical, power and heavy industrial projects across the United Arab Emirates.`,
    '',
    '## Contact',
    c.contact.address.verified ? `- Office: ${c.contact.address.fullText}` : '',
    c.contact.whatsapp.verified ? `- Phone / WhatsApp: ${c.contact.whatsapp.display}` : '',
    c.contact.email.verified ? `- Email: ${c.contact.email.general}` : '',
    `- Website: ${url}`,
    '',
    '## Services',
    ...confirmedServices.map((s) => `- [${s.title}](${url}/services#${s.slug}): ${s.shortDescription}`),
    '',
    '## Industries served',
    ...confirmedIndustries.map((i) => `- ${i.title}: ${i.tagline}`),
    '',
    '## Manpower categories',
    confirmedManpowerCategories.map((m) => m.title).join(', '),
    '',
    '## Key pages',
    `- [About](${url}/about)`,
    `- [Services](${url}/services)`,
    `- [Industries](${url}/industries)`,
    `- [Clients](${url}/clients)`,
    `- [Careers](${url}/careers)`,
    `- [Contact / Request Manpower](${url}/contact)`,
    '',
    '## FAQ',
    ...faqData.flatMap((f) => [`### ${f.question}`, f.answer, '']),
  ].filter((l, i, arr) => !(l === '' && arr[i - 1] === ''));

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
