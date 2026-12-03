import Link from 'next/link';
import {
  Bot,
  Code2,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wand2,
  Workflow,
} from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import ServiceInquirySection from '@/components/services/ServiceInquirySection';
import ServiceSectionHeader from '@/components/services/ServiceSectionHeader';
import { SERVICE_SECTION, SERVICE_SHELL } from '@/components/services/servicePageLayout';
import { AI_DEVELOPMENT_SERVICES } from '@/lib/aiDevelopmentServices';
import { getServiceHeroImage } from '@/lib/serviceHeroImages';
import { buildServiceJsonLd } from '@/lib/seoJsonLd';
import AiDevelopmentFaqSection from '@/components/services/AiDevelopmentFaqSection';

const PILLARS = [
  {
    icon: Code2,
    title: 'AI-Assisted Software Delivery',
    description:
      'Senior engineers ship custom software and SaaS features faster with modern AI tooling, reviews, and production standards.',
    href: '/services/ai-assisted-delivery',
    cta: 'Explore AI-assisted delivery',
  },
  {
    icon: Bot,
    title: 'AI Agents & Automation',
    description:
      'Agents, chatbots, RAG knowledge bots, and workflow automation that take real actions across sales, support, and operations.',
    href: '/services/ai-agent',
    cta: 'Explore AI agents',
  },
  {
    icon: Wand2,
    title: 'AI SaaS & Generative Products',
    description:
      'Multi-tenant AI products for content, documents, and intelligent workflows with brand controls and review loops.',
    href: '/services/generative-ai',
    cta: 'Explore AI SaaS',
  },
  {
    icon: ShieldCheck,
    title: 'Fix AI-Built Apps',
    description:
      'Harden vibe-coded prototypes for production: security, architecture, tests, performance, and clean handoff.',
    href: '/services/fix-ai-built-apps',
    cta: 'Fix AI-built software',
  },
];

const HUB_FAQS = [
  {
    question: 'What AI services does Nexuron offer?',
    answer:
      'We cover AI-assisted software delivery, AI agents, chatbots, LLM integration, RAG knowledge bots, workflow automation, generative AI SaaS products, voice assistants, AI consulting, and productionizing AI-built apps.',
  },
  {
    question: 'Do you only build AI features, or full products?',
    answer:
      'Both. We add AI into existing products and also build full custom software, SaaS platforms, and mobile apps with AI capabilities.',
  },
  {
    question: 'How fast can we start with an AI PoC?',
    answer:
      'A focused discovery call can usually define a pilot quickly. Many scoped PoCs and MVPs land in a few weeks once goals, data access, and success metrics are clear.',
  },
  {
    question: 'Do you use vibe coding and AI coding tools?',
    answer:
      'Yes, as accelerators under senior engineering ownership. AI tooling speeds delivery; humans own architecture, reviews, security, and production readiness.',
  },
];

export default function AiServicesHubPage() {
  const heroImage = getServiceHeroImage('ai-ml');
  const serviceSchema = buildServiceJsonLd({
    name: 'AI Development Services',
    description:
      'AI development services for businesses: AI-assisted software delivery, AI agents, SaaS products, mobile AI features, and productionizing AI-built apps.',
    path: '/services/ai',
    serviceType: 'AI Development',
  });
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <PageHero
        image={heroImage}
        imageAlt="Nexuron AI development services for agents, SaaS, and software delivery"
        imagePosition="object-right"
        title="AI Development Services"
        description="One hub for AI-assisted software, AI agents, generative SaaS products, AI mobile capabilities, and fixing AI-built apps. Built for startups and enterprises that need production outcomes, not demos."
        hireForm
        align="left"
      />

      <section className={`${SERVICE_SECTION} bg-white`}>
        <div className={SERVICE_SHELL}>
          <ServiceSectionHeader
            eyebrow="Where to start"
            title="Four AI paths buyers ask for most"
            description="Pick the path that matches your goal. Every engagement still includes senior engineering oversight and a clear path to production."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.href}
                  className="rounded-[12px] border border-slate-200 bg-[#f8faff] p-6 transition-colors hover:border-[#2667ff]"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#2667ff] shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="text-xl font-semibold text-[#111827]">{pillar.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                  <Link
                    href={pillar.href}
                    className="mt-5 inline-flex text-sm font-semibold text-[#2667ff] hover:underline"
                  >
                    {pillar.cta}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${SERVICE_SECTION} bg-[#f4f7fb]`}>
        <div className={SERVICE_SHELL}>
          <ServiceSectionHeader
            eyebrow="All AI capabilities"
            title="Browse the full AI development catalog"
            description="Deep pages for chatbots, agents, LLM integration, RAG, automation, generative apps, voice, consulting, and more."
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AI_DEVELOPMENT_SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={service.href}
                  className="block h-full rounded-[10px] border border-slate-200 bg-white px-4 py-4 transition-colors hover:border-[#2667ff]"
                >
                  <span className="text-[15px] font-semibold text-[#111827]">
                    {service.shortName}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-600">
                    {service.heroDescription}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-slate-600">
            Building mobile or full-stack SaaS alongside AI? See{' '}
            <Link href="/services/flutter" className="font-semibold text-[#2667ff] hover:underline">
              AI mobile app development
            </Link>
            ,{' '}
            <Link href="/services/mean-mern" className="font-semibold text-[#2667ff] hover:underline">
              SaaS and custom software
            </Link>
            , and{' '}
            <Link href="/services/ai-ml" className="font-semibold text-[#2667ff] hover:underline">
              AI and machine learning
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={`${SERVICE_SECTION} bg-white`}>
        <div className={SERVICE_SHELL}>
          <ServiceSectionHeader
            eyebrow="How we work"
            title="AI speed with production discipline"
            description="Discovery, build, safeguards, and iteration focused on shipping outcomes your team can run."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: 'Discover the right bet',
                text: 'Clarify the use case, data, integrations, and success metrics before writing production code.',
              },
              {
                icon: Workflow,
                title: 'Build with AI in the loop',
                text: 'Use AI tooling and agent workflows to move faster, then validate with real scenarios and reviews.',
              },
              {
                icon: Rocket,
                title: 'Launch and improve',
                text: 'Ship with monitoring, iteration backlog, and a handoff your team can operate.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-[12px] border border-slate-200 p-6">
                  <Icon className="mb-4 h-6 w-6 text-[#2667ff]" aria-hidden />
                  <h3 className="text-lg font-semibold text-[#111827]">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{item.text}</p>
                </article>
              );
            })}
          </div>
          <p className="mt-8 flex items-start gap-2 text-[15px] text-slate-600">
            <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#2667ff]" aria-hidden />
            Prefer a short path? Book a discovery call and we will recommend the right AI service page for your stack and timeline.
          </p>
        </div>
      </section>

      <ServiceInquirySection
        bg="muted"
        serviceName="AI Development Services"
        hireSubject="AI Developer"
      />

      <AiDevelopmentFaqSection serviceName="AI Development Services" faqs={HUB_FAQS} />
    </main>
  );
}
