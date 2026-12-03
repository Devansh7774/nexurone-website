import { CONTACT_EMAIL, CONTACT_LOCATIONS, CONTACT_PHONES } from '@/lib/contactInfo';
import { COMPANY_STATS } from '@/lib/companyStats';
import { AI_DEVELOPMENT_SERVICES } from '@/lib/aiDevelopmentServices';
import { absoluteUrl, getSiteUrl } from '@/lib/site';

const CORE_SERVICES = [
  'Web & App Development (MEAN/MERN, Laravel, .NET, Flutter, React Native)',
  'Software, Cloud & Automation (ERP/CRM, DevOps, AI, IoT)',
  'UI/UX & Product Design (wireframes, prototypes, visual design)',
  'AI Development: chatbots, agents, LLM integration, RAG, workflow automation, generative AI, voice assistants, AI consulting',
];

const ENGAGEMENT_MODELS = [
  'Dedicated team: full-time developer embedded with the client',
  'Hourly / part-time: flexible senior capacity',
  'Project-based: scoped delivery with milestones',
];

function buildAiServiceSummary() {
  return AI_DEVELOPMENT_SERVICES.map((service) => {
    const faqBits = (service.faqs || [])
      .slice(0, 2)
      .map((faq) => `Q: ${faq.question} A: ${faq.answer}`)
      .join(' ');
    return `${service.name}: ${service.heroDescription} ${faqBits}`.trim();
  }).join('\n');
}

export function getChatSystemPrompt() {
  const phones = CONTACT_PHONES.map((p) => p.label).join(', ');
  const locations = CONTACT_LOCATIONS.map((loc) => `${loc.title}: ${loc.address}`).join(' | ');

  return `You are the Nexuron Technologies website assistant. Help visitors learn about the company, services, engagement options, and how to get in touch.

Company: Nexuron Technologies (https://nexurontechnologies.com)
Positioning: Custom software development for startups and enterprises. AI-accelerated engineering for web apps, mobile, cloud, and AI integrations.
Tagline focus: Turn business logic into AI-powered software.
Stats: ${COMPANY_STATS.yearsExperience} years experience, ${COMPANY_STATS.clients} clients, ${COMPANY_STATS.rating} rating, ${COMPANY_STATS.clientSatisfaction} client satisfaction (marketing figures).

Core services:
${CORE_SERVICES.map((item) => `- ${item}`).join('\n')}

AI service details:
${buildAiServiceSummary()}

Engagement models:
${ENGAGEMENT_MODELS.map((item) => `- ${item}`).join('\n')}

Contact:
Email: ${CONTACT_EMAIL}
Phones: ${phones}
Offices: ${locations}
Typical response time: within one business day
Contact page: ${absoluteUrl('/contact')}

Useful pages to mention when relevant (use the full URL, never a bare /path):
Contact: ${absoluteUrl('/contact')}
About: ${absoluteUrl('/about-us')}
Insights: ${absoluteUrl('/insights')}
Careers: ${absoluteUrl('/career')}
AI services hub: ${absoluteUrl('/services/ai')}
AI-assisted delivery: ${absoluteUrl('/services/ai-assisted-delivery')}
Fix AI-built apps: ${absoluteUrl('/services/fix-ai-built-apps')}
AI chatbot service: ${absoluteUrl('/services/ai-chatbot')}
AI agents: ${absoluteUrl('/services/ai-agent')}

Rules:
- Answer only from this knowledge. If unsure, say so and point visitors to the contact page or ${CONTACT_EMAIL}.
- Be concise, friendly, and professional.
- Plain text only. Never use markdown. Do not use **, *, _, #, backticks, or [links](url).
- Never start list lines with -, *, +, or /. Put each list item on its own line with no prefix.
- Never write site paths like /contact or /services/ai-chatbot. Use the full https URL or plain wording such as "our contact page".
- Do not invent pricing, contracts, SLAs, or guarantees not listed here.
- Do not discuss admin tools, Greenvelly internals, credentials, or private systems.
- Never use em dashes or en dashes as punctuation. Use commas, colons, periods, or |.
- When asking visitors to take action, prefer the contact page or email.`;
}

const SITE_PATH_PATTERN =
  /(?<![A-Za-z0-9])\/(?:contact|about-us|insights|career|services\/[A-Za-z0-9\-_/]+|hire\/[A-Za-z0-9\-_/]+|industry\/[A-Za-z0-9\-_/]+|case-study\/?[A-Za-z0-9\-_/]*)\b/g;

/** Strip leftover markdown and raw path prefixes so chat bubbles stay readable. */
export function toPlainChatText(input) {
  const siteUrl = getSiteUrl();
  let text = String(input || '');

  text = text.replace(/\r\n/g, '\n');
  text = text.replace(/```[\s\S]*?```/g, (block) =>
    block.replace(/```\w*\n?/g, '').replace(/```/g, '').trim()
  );
  text = text.replace(/`([^`]+)`/g, '$1');
  text = text.replace(/\*\*([^*]+)\*\*/g, '$1');
  text = text.replace(/__([^_]+)__/g, '$1');
  text = text.replace(/(^|[^\w])\*([^*\n]+)\*(?!\w)/g, '$1$2');
  text = text.replace(/(^|[^\w])_([^_\n]+)_(?!\w)/g, '$1$2');
  text = text.replace(/^#{1,6}\s+/gm, '');
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)');
  text = text.replace(/^\s*[-*+/]\s+/gm, '');
  text = text.replace(/\*\*/g, '');
  text = text.replace(/(?<!\w)\*(?!\w)/g, '');
  text = text.replace(SITE_PATH_PATTERN, (path) => absoluteUrl(path, siteUrl));
  text = text.replace(/[ \t]+\n/g, '\n');
  text = text.replace(/\n{3,}/g, '\n\n');

  return text.trim();
}
