import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import ServiceInquirySection from '@/components/services/ServiceInquirySection';
import ServiceSectionHeader from '@/components/services/ServiceSectionHeader';
import { SERVICE_SECTION, SERVICE_SHELL } from '@/components/services/servicePageLayout';
import { buildServiceJsonLd } from '@/lib/seoJsonLd';

const SERVICE_GROUPS = [
  {
    title: 'AI development',
    items: [
      { name: 'AI development services', href: '/services/ai', description: 'Agents, SaaS, mobile AI, and production delivery.' },
      { name: 'AI-assisted delivery', href: '/services/ai-assisted-delivery', description: 'Senior engineers ship faster with AI tooling and review.' },
      { name: 'Fix AI-built apps', href: '/services/fix-ai-built-apps', description: 'Harden vibe-coded apps for security and production.' },
      { name: 'AI agent development', href: '/services/ai-agent', description: 'Agents that book, update CRM, and run workflows.' },
      { name: 'AI chatbot development', href: '/services/ai-chatbot', description: 'Support and lead chatbots trained on your business.' },
      { name: 'AI voice assistants', href: '/services/ai-voice-assistants', description: 'Call handling, booking, and lead qualification.' },
      { name: 'AI and machine learning', href: '/services/ai-ml', description: 'Predictive models, NLP, computer vision, and automation.' },
      { name: 'LLM integration', href: '/services/llm-integration', description: 'Connect models to your product, data, and workflows.' },
      { name: 'RAG knowledge bots', href: '/services/rag-knowledge-bots', description: 'Answers grounded in your documents and knowledge base.' },
      { name: 'AI workflow automation', href: '/services/ai-workflow-automation', description: 'Automate intake, routing, and repetitive operations.' },
      { name: 'Generative AI', href: '/services/generative-ai', description: 'Content, assistants, and generative product features.' },
      { name: 'AI consulting', href: '/services/ai-consulting', description: 'Roadmaps, architecture, and production planning.' },
    ],
  },
  {
    title: 'Web and software',
    items: [
      { name: 'MEAN/MERN development', href: '/services/mean-mern', description: 'SaaS products, APIs, dashboards, and custom web apps.' },
      { name: '.NET development', href: '/services/dot-net', description: 'Enterprise software, cloud apps, and APIs on .NET.' },
      { name: 'Laravel development', href: '/services/laravel', description: 'SaaS platforms, REST APIs, and custom web apps.' },
      { name: 'PHP development', href: '/services/php', description: 'Business apps, portals, and custom CMS platforms.' },
      { name: 'WordPress development', href: '/services/wordpress', description: 'Custom themes, plugins, and WooCommerce sites.' },
      { name: 'Frontend development', href: '/services/frontend', description: 'Responsive interfaces with React, Angular, and Vue.' },
    ],
  },
  {
    title: 'Mobile and cloud',
    items: [
      { name: 'Flutter development', href: '/services/flutter', description: 'AI mobile apps for iOS and Android from one codebase.' },
      { name: 'React Native development', href: '/services/react-native', description: 'Cross platform apps with AI features.' },
      { name: 'Android development', href: '/services/android', description: 'Kotlin and Java apps for phones and tablets.' },
      { name: 'iOS development', href: '/services/ios', description: 'Custom iPhone and iPad apps with Swift.' },
      { name: 'IoT development', href: '/services/iot', description: 'Connected devices, platforms, and remote monitoring.' },
      { name: 'DevOps', href: '/services/devops', description: 'CI/CD, cloud setup, containers, and reliable releases.' },
    ],
  },
  {
    title: 'Design',
    items: [
      { name: 'UI/UX development', href: '/services/ui-ux', description: 'Research, prototypes, dashboards, and product interfaces.' },
      { name: 'Graphic design', href: '/services/graphic', description: 'Branding, marketing assets, and campaign visuals.' },
      { name: '3D design', href: '/services/3d', description: 'Product renders, visualization, and 3D modeling.' },
    ],
  },
];

export default function ServicesHubPage() {
  const serviceSchema = buildServiceJsonLd({
    name: 'Software Development Services',
    description:
      'Software development services covering AI, SaaS, custom web apps, mobile products, cloud, DevOps, and design.',
    path: '/services',
    serviceType: 'Software Development',
  });

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <PageHero
        image="/heroes/ai-services-hub.png"
        imageAlt="Nexuron software development services for web, mobile, AI, and design"
        imagePosition="ai-hub-hero-art"
        title="Software Development Services"
        description="AI development, SaaS and custom software, mobile apps, cloud delivery, and product design for startups and enterprises."
        hireForm
        align="left"
        bleedUnderHeader
        tone="light"
        wash="white"
        textWidth="wide"
      />

      {SERVICE_GROUPS.map((group) => (
        <section key={group.title} className={`${SERVICE_SECTION} bg-white`}>
          <div className={SERVICE_SHELL}>
            <ServiceSectionHeader
              eyebrow="Services"
              title={group.title}
              description="Open a service page for scope, process, and how we deliver production software."
            />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block h-full rounded-[10px] border border-slate-200 bg-[#f8faff] px-4 py-4 transition-colors hover:border-[#2667ff]"
                  >
                    <span className="text-[15px] font-semibold text-[#111827]">{item.name}</span>
                    <span className="mt-2 block text-[14px] leading-relaxed text-slate-600">
                      {item.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <ServiceInquirySection serviceName="Software Development" />
    </main>
  );
}
