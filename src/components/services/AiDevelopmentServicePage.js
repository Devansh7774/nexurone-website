import {
  Bot,
  MessageSquare,
  Sparkles,
  Database,
  Workflow,
  Wand2,
  Mic,
  Lightbulb,
  Layers3,
  ShieldCheck,
  Handshake,
  ClipboardList,
  Code2,
  Rocket,
  Building2,
  ShoppingBag,
  Factory,
  Headphones,
  Wrench,
} from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import ServiceInquirySection from '@/components/services/ServiceInquirySection';
import ServiceOverview from '@/components/services/ServiceOverview';
import ServiceSolutionsGrid from '@/components/services/ServiceSolutionsGrid';
import ServiceProcessSection from '@/components/services/ServiceProcessSection';
import ServiceDifferentiators from '@/components/services/ServiceDifferentiators';
import Link from 'next/link';
import AiDevelopmentFaqSection from '@/components/services/AiDevelopmentFaqSection';
import { AI_DEVELOPMENT_SERVICES, getAiDevelopmentService } from '@/lib/aiDevelopmentServices';
import { getServiceHeroImage, getServiceOverviewImage } from '@/lib/serviceHeroImages';
import { buildServiceJsonLd } from '@/lib/seoJsonLd';

const SLUG_ICONS = {
  'ai-chatbot': MessageSquare,
  'ai-agent': Bot,
  'llm-integration': Sparkles,
  'rag-knowledge-bots': Database,
  'ai-workflow-automation': Workflow,
  'generative-ai': Wand2,
  'ai-voice-assistants': Mic,
  'ai-assisted-delivery': Code2,
  'fix-ai-built-apps': Wrench,
  'ai-consulting': Lightbulb,
};

const SOLUTION_ICONS = [ShoppingBag, Building2, Headphones, Factory];

const PROCESS_STEPS = [
  {
    icon: ClipboardList,
    title: 'Discover and scope',
    description:
      'We clarify goals, data sources, integrations, and success metrics before implementation begins.',
    deliverables: [
      'Use-case definition',
      'Integration map',
      'Success metrics',
      'Delivery plan',
    ],
  },
  {
    icon: Code2,
    title: 'Build and validate',
    description:
      'We implement the solution, connect supported systems, and validate quality with real scenarios.',
    deliverables: [
      'Working MVP',
      'Prompt / retrieval tuning',
      'Staging review',
      'Appropriate safeguards',
    ],
  },
  {
    icon: Rocket,
    title: 'Launch and improve',
    description:
      'We launch, monitor usage and quality, and improve based on real outcomes and feedback.',
    deliverables: [
      'Production launch',
      'Monitoring setup',
      'Iteration backlog',
      'Handoff documentation',
    ],
  },
];

const DIFFERENTIATORS = [
  {
    icon: Layers3,
    title: 'Practical delivery',
    description:
      'Focused on real business needs: chat, CRM, calls, and automations your team can operate.',
  },
  {
    icon: ShieldCheck,
    title: 'Appropriate safeguards',
    description:
      'Permissions, escalation paths, and evaluation designed for the workflow, reducing risk without overclaiming certainty.',
  },
  {
    icon: Handshake,
    title: 'Ongoing improvement',
    description:
      'After launch we can support monitoring, refinements, and new use cases as your needs evolve.',
  },
];
export default function AiDevelopmentServicePage({ slug }) {
  const service = getAiDevelopmentService(slug);
  if (!service) return null;

  const PrimaryIcon = SLUG_ICONS[slug] ?? Sparkles;
  const customHero =
    slug === 'ai-assisted-delivery'
      ? { image: '/heroes/ai-assisted-delivery.png', imagePosition: 'ai-delivery-hero-art', wash: 'lavender' }
      : slug === 'ai-agent'
        ? { image: '/heroes/ai-agent.png', imagePosition: 'ai-agent-hero-art', wash: 'lavender' }
        : slug === 'ai-chatbot'
          ? { image: '/heroes/ai-chatbot.png', imagePosition: 'ai-chatbot-hero-art', wash: 'white' }
          : slug === 'fix-ai-built-apps'
            ? { image: '/heroes/fix-ai-built-apps.png', imagePosition: 'fix-ai-hero-art', wash: 'white' }
            : slug === 'llm-integration'
              ? { image: '/heroes/llm-integration.png', imagePosition: 'llm-hero-art', wash: 'lavender' }
              : slug === 'rag-knowledge-bots'
                ? { image: '/heroes/rag-knowledge-bots.png', imagePosition: 'rag-hero-art', wash: 'white' }
                : slug === 'ai-workflow-automation'
                  ? { image: '/heroes/ai-workflow-automation.png', imagePosition: 'workflow-hero-art', wash: 'white' }
                  : slug === 'generative-ai'
                    ? { image: '/heroes/generative-ai.png', imagePosition: 'generative-hero-art', wash: 'lavender' }
                    : slug === 'ai-voice-assistants'
                      ? { image: '/heroes/ai-voice-assistants.png', imagePosition: 'voice-hero-art', wash: 'white' }
                      : slug === 'ai-consulting'
                        ? { image: '/heroes/ai-consulting.png', imagePosition: 'consulting-hero-art', wash: 'white' }
                        : null;
  const heroImage = customHero?.image ?? getServiceHeroImage(slug) ?? getServiceHeroImage('ai-ml');
  const overviewImage = getServiceOverviewImage(slug) ?? getServiceOverviewImage('ai-ml');

  const overviewItems = service.overviewItems.map((item, index) => ({
    ...item,
    icon: index === 0 ? PrimaryIcon : [Sparkles, Bot, Workflow, Database, Wand2, Mic][index % 6],
  }));

  const solutions = service.solutions.map((item, index) => ({
    ...item,
    icon: SOLUTION_ICONS[index % SOLUTION_ICONS.length],
  }));

  const serviceSchema = buildServiceJsonLd({
    name: service.serviceName,
    description: service.heroDescription,
    path: service.href,
    serviceType: service.shortName,
  });

  const relatedServices = AI_DEVELOPMENT_SERVICES.filter((item) => item.slug !== slug).slice(0, 6);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <PageHero
        image={heroImage}
        imageAlt={`${service.heroTitle} illustration`}
        imagePosition={customHero?.imagePosition ?? 'object-right'}
        title={service.heroTitle}
        description={service.heroDescription}
        hireForm
        align="left"
        {...(customHero
          ? {
              bleedUnderHeader: true,
              tone: 'light',
              wash: customHero.wash,
              textWidth: 'wide',
            }
          : {})}
      />

      <ServiceOverview
        bg="white"
        eyebrow="What we do"
        title={service.overviewTitle}
        titleHighlight={service.overviewHighlight}
        description={service.overviewDescription}
        imageSrc={overviewImage}
        imageAlt={`Team working on ${service.shortName}`}
        items={overviewItems}
      />

      <ServiceSolutionsGrid
        bg="muted"
        eyebrow="Where it fits"
        title={`Where ${service.shortName} creates value`}
        description="Common industries and teams we help with this capability."
        solutions={solutions}
      />

      <ServiceProcessSection
        bg="white"
        eyebrow="Delivery process"
        title="How we deliver AI projects"
        description="Discover and scope, build and validate, then launch and improve."
        steps={PROCESS_STEPS}
      />

      <ServiceDifferentiators
        bg="muted"
        eyebrow="Why Nexuron"
        title={`Why teams work with us on ${service.shortName}`}
        description="Practical delivery focused on real business needs, appropriate safeguards, and ongoing improvement after launch."
        items={DIFFERENTIATORS}
      />

      {relatedServices.length > 0 && (
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#2667ff]">
              Related AI services
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[#111827] md:text-3xl">
              Explore more AI development capabilities
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-gray-600">
              Pair {service.shortName.toLowerCase()} with chatbots, LLM integration, automation, and generative AI apps for a full product stack.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="block rounded-[10px] border border-gray-200 bg-[#f8faff] px-4 py-4 text-[15px] font-semibold text-[#111827] transition-colors hover:border-[#2667ff] hover:text-[#2667ff]"
                  >
                    {item.shortName}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] text-gray-600">
              Looking for mobile or SaaS delivery too? See{' '}
              <Link href="/services/flutter" className="font-semibold text-[#2667ff] hover:underline">
                Flutter app development
              </Link>
              ,{' '}
              <Link href="/services/react-native" className="font-semibold text-[#2667ff] hover:underline">
                React Native
              </Link>
              , and{' '}
              <Link href="/services/mean-mern" className="font-semibold text-[#2667ff] hover:underline">
                SaaS and custom software
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      <ServiceInquirySection
        bg="white"
        serviceName={service.serviceName}
        hireSubject={service.hireSubject}
      />

      <AiDevelopmentFaqSection
        serviceName={service.shortName}
        faqs={service.faqs}
      />
    </main>
  );
}
