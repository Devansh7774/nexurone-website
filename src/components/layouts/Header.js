"use client";

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import SmoothCollapse from '@/components/ui/SmoothCollapse';
import FillHoverLink from '@/components/ui/FillHoverLink';
import {
  Monitor, ChevronDown, ChevronRight,
  BookOpen, Briefcase, Users,
  Stethoscope, Library, Home, Activity, Store,
  Film, CarFront, Umbrella, WalletCards, PenTool, Boxes,
  Medal, Luggage, Scissors,
} from 'lucide-react';
import { getIndustryNavItems } from '@/lib/industries';

const SERVICE_ICONS_BASE = 'https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/services/icons';
const HIRE_ICONS_BASE = 'https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/hire-developer/icons';
const AI_ICONS_BASE = '/icons/ai';

const serviceIcon = (slug) => `${SERVICE_ICONS_BASE}/${slug}.svg`;
const hireIcon = (slug) => `${HIRE_ICONS_BASE}/${slug}.svg`;
/** Use hire-developer icon when the same asset is not on services/icons yet */
const serviceOrHireIcon = (slug) => hireIcon(slug);
const aiIcon = (slug) => `${AI_ICONS_BASE}/${slug}.svg`;

function ServiceMenuIcon({ icon: Icon, iconUrl, name, size = 'md' }) {
  const imgClass = size === 'sm' ? 'w-4 h-4' : 'w-[22px] h-[22px]';
  const iconClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  if (iconUrl) {
    return (
      <Image
        src={iconUrl}
        alt=""
        width={size === 'sm' ? 16 : 22}
        height={size === 'sm' ? 16 : 22}
        className={`${imgClass} object-contain flex-shrink-0`}
        aria-hidden
      />
    );
  }

  if (Icon) {
    return (
      <Icon
        className={`${iconClass} text-gray-800 group-hover/item:text-blue-600 transition-colors duration-200`}
        strokeWidth={1.5}
      />
    );
  }

  return null;
}

const servicesMenu = [
  {
    id: 'web',
    title: 'Web Development',
    iconUrl: serviceOrHireIcon('javascript'),
    items: [
      { name: 'MEAN/MERN', href: '/services/mean-mern', iconUrl: serviceOrHireIcon('javascript'), description: 'SaaS products, APIs, dashboards, and custom web apps.' },
      { name: '.Net Development', href: '/services/dot-net', iconUrl: serviceIcon('dot-net'), description: 'Enterprise software, cloud apps, and APIs on .NET.' },
      { name: 'Laravel Development', href: '/services/laravel', iconUrl: serviceOrHireIcon('laravel'), description: 'Scalable SaaS platforms, REST APIs, and custom web apps.' },
      { name: 'PHP Development', href: '/services/php', iconUrl: serviceOrHireIcon('php'), description: 'Business apps, enterprise portals, and custom CMS platforms.' },
      { name: 'WordPress Development', href: '/services/wordpress', iconUrl: serviceOrHireIcon('wordpress'), description: 'Custom themes, plugins, and WooCommerce sites.' },
      { name: 'Frontend Development', href: '/services/frontend', iconUrl: serviceIcon('frontend'), description: 'Responsive interfaces with React, Angular, and Vue.' },
    ],
  },
  {
    id: 'apps',
    title: 'App Development',
    iconUrl: serviceIcon('flutter'),
    items: [
      { name: 'Flutter Development', href: '/services/flutter', iconUrl: serviceIcon('flutter'), description: 'AI mobile apps for iOS and Android from one codebase.' },
      { name: 'React Native Development', href: '/services/react-native', iconUrl: serviceOrHireIcon('react-native'), description: 'Cross platform apps with AI features for iOS and Android.' },
      { name: 'Android Development', href: '/services/android', iconUrl: serviceIcon('android'), description: 'Secure Kotlin and Java apps for phones and tablets.' },
      { name: 'IOS Development', href: '/services/ios', iconUrl: serviceIcon('ios'), description: 'Custom iPhone and iPad apps with Swift and SwiftUI.' },
    ],
  },
  {
    id: 'emerging',
    title: 'Emerging Technology',
    iconUrl: serviceIcon('iot'),
    items: [
      { name: 'IOT Development', href: '/services/iot', iconUrl: serviceIcon('iot'), description: 'Smart devices, connected platforms, and remote monitoring.' },
      { name: 'DevOps', href: '/services/devops', iconUrl: serviceIcon('devops'), description: 'CI/CD, cloud setup, containers, and reliable releases.' },
      { name: 'AI/ML', href: '/services/ai-ml', iconUrl: aiIcon('ai-ml'), description: 'Machine learning, LLM features, and production AI software.' },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    icon: Monitor,
    items: [
      { name: 'UI/UX Development', href: '/services/ui-ux', icon: Monitor, description: 'Research, prototypes, dashboards, and product interfaces.' },
      { name: 'Graphic Design', href: '/services/graphic', iconUrl: serviceIcon('graphic'), description: 'Branding, marketing assets, and campaign visuals.' },
      { name: '3D Design', href: '/services/3d', iconUrl: serviceIcon('3d'), description: 'Product renders, visualization, and 3D modeling.' },
    ],
  },
];

const aiSolutionGroups = [
  {
    id: 'ai-development',
    title: 'AI Development',
    iconUrl: aiIcon('agent'),
    items: [
      { name: 'AI Agent Development', href: '/services/ai-agent', iconUrl: aiIcon('agent'), description: 'Agents that book, update CRM, and run workflows.' },
      { name: 'Generative AI App Development', href: '/services/generative-ai', iconUrl: aiIcon('generative'), description: 'AI SaaS for content, documents, and review loops.' },
      { name: 'AI Chatbot Development', href: '/services/ai-chatbot', iconUrl: aiIcon('chatbot'), description: 'Support and lead chatbots trained on your business.' },
      { name: 'RAG & Custom Knowledge Bots', href: '/services/rag-knowledge-bots', iconUrl: aiIcon('rag'), description: 'Answers grounded in your documents, with citations.' },
      { name: 'AI Workflow Automation', href: '/services/ai-workflow-automation', iconUrl: aiIcon('workflow'), description: 'n8n, Make, and Zapier flows across CRM and ops.' },
      { name: 'AI Voice Assistants', href: '/services/ai-voice-assistants', iconUrl: aiIcon('voice'), description: 'Call handling, booking, and lead qualification.' },
    ],
  },
  {
    id: 'ai-enablement',
    title: 'AI Enablement',
    iconUrl: aiIcon('consulting'),
    items: [
      { name: 'AI Services Hub', href: '/services/ai', iconUrl: aiIcon('ai-ml'), description: 'Overview of AI agents, SaaS, mobile, and delivery.' },
      { name: 'AI-Assisted Delivery', href: '/services/ai-assisted-delivery', iconUrl: aiIcon('generative'), description: 'Senior engineers ship faster with AI tooling.' },
      { name: 'Fix AI-Built Apps', href: '/services/fix-ai-built-apps', iconUrl: aiIcon('consulting'), description: 'Harden AI-built apps for security and production.' },
      { name: 'LLM Integration', href: '/services/llm-integration', iconUrl: aiIcon('llm'), description: 'Add OpenAI, Claude, and Gemini to existing apps.' },
      { name: 'AI Consulting & Integration', href: '/services/ai-consulting', iconUrl: aiIcon('consulting'), description: 'Use cases, roadmaps, and hands-on integration.' },
    ],
  },
];

const aiSolutionMenu = aiSolutionGroups.flatMap((group) => group.items);

const aiSolutionHrefs = [
  ...aiSolutionMenu.map((item) => item.href),
  '/services/ai-ml',
];

/** Per-industry icon, accent, and short nav blurb for the Industry dropdown. */
const INDUSTRY_MENU_META = {
  '/industry/healthcare': {
    icon: Stethoscope,
    iconClass: 'text-rose-600',
    wellClass: 'bg-rose-50',
    blurb: 'Clinical, pharmacy & patient systems',
  },
  '/industry/education': {
    icon: Library,
    iconClass: 'text-indigo-600',
    wellClass: 'bg-indigo-50',
    blurb: 'Learning platforms & campus tools',
  },
  '/industry/real-estate': {
    icon: Home,
    iconClass: 'text-amber-600',
    wellClass: 'bg-amber-50',
    blurb: 'Listings, brokerage & property ops',
  },
  '/industry/fitness': {
    icon: Activity,
    iconClass: 'text-emerald-600',
    wellClass: 'bg-emerald-50',
    blurb: 'Gyms, coaching & member apps',
  },
  '/industry/retail-ecommerce': {
    icon: Store,
    iconClass: 'text-orange-600',
    wellClass: 'bg-orange-50',
    blurb: 'Storefronts & retail operations',
  },
  '/industry/media-entertainment': {
    icon: Film,
    iconClass: 'text-violet-600',
    wellClass: 'bg-violet-50',
    blurb: 'Content, streaming & audiences',
  },
  '/industry/automotive': {
    icon: CarFront,
    iconClass: 'text-slate-600',
    wellClass: 'bg-slate-100',
    blurb: 'Dealer, service & ownership',
  },
  '/industry/insurance': {
    icon: Umbrella,
    iconClass: 'text-sky-600',
    wellClass: 'bg-sky-50',
    blurb: 'Policy, claims & partner portals',
  },
  '/industry/banking-finance': {
    icon: WalletCards,
    iconClass: 'text-blue-600',
    wellClass: 'bg-blue-50',
    blurb: 'Fintech, banking & payments',
  },
  '/industry/design-architecture': {
    icon: PenTool,
    iconClass: 'text-fuchsia-600',
    wellClass: 'bg-fuchsia-50',
    blurb: 'Studio, portfolio & project tools',
  },
  '/industry/logistics': {
    icon: Boxes,
    iconClass: 'text-cyan-600',
    wellClass: 'bg-cyan-50',
    blurb: 'Fleet, warehouse & visibility',
  },
  '/industry/sports': {
    icon: Medal,
    iconClass: 'text-lime-700',
    wellClass: 'bg-lime-50',
    blurb: 'Fan apps, clubs & events',
  },
  '/industry/travel-hospitality': {
    icon: Luggage,
    iconClass: 'text-teal-600',
    wellClass: 'bg-teal-50',
    blurb: 'Booking, operators & guests',
  },
  '/industry/apparel-fashion': {
    icon: Scissors,
    iconClass: 'text-pink-600',
    wellClass: 'bg-pink-50',
    blurb: 'Brand commerce & retail',
  },
};

const INDUSTRY_MENU_FALLBACK = {
  icon: Briefcase,
  iconClass: 'text-blue-600',
  wellClass: 'bg-blue-50',
  blurb: 'Industry solutions',
};

const industryMenu = getIndustryNavItems().map((item) => ({
  ...item,
  ...(INDUSTRY_MENU_META[item.href] ?? INDUSTRY_MENU_FALLBACK),
}));

const industryMenuColumns = [
  industryMenu.slice(0, Math.ceil(industryMenu.length / 2)),
  industryMenu.slice(Math.ceil(industryMenu.length / 2)),
];

function IndustryNavItem({ industry, active, onNavigate, compact = false }) {
  const Icon = industry.icon;

  return (
    <Link
      href={industry.href}
      onClick={onNavigate}
      className={`group/item flex items-start gap-3 rounded-xl transition-all duration-200 ease-out ${
        compact ? 'px-2 py-2' : 'px-3 py-2.5'
      } ${
        active
          ? 'bg-blue-50 shadow-[inset_0_0_0_1px_rgba(37,99,235,0.12)]'
          : 'hover:bg-gray-50 hover:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.04)]'
      }`}
    >
      <span
        className={`inline-flex flex-shrink-0 items-center justify-center rounded-lg ring-1 ring-black/[0.04] transition-transform duration-200 ease-out group-hover/item:scale-[1.04] ${
          compact ? 'h-8 w-8' : 'h-9 w-9'
        } ${industry.wellClass}`}
      >
        <Icon
          className={`${compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} ${industry.iconClass}`}
          strokeWidth={1.75}
          aria-hidden
        />
      </span>
      <span className="min-w-0 flex-1 pt-0.5">
        <span
          className={`flex items-center gap-1.5 text-[13.5px] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-200 ${
            active
              ? 'text-blue-700'
              : 'text-gray-900 group-hover/item:text-blue-700'
          }`}
        >
          <span className="truncate">{industry.name}</span>
          {!compact ? (
            <ChevronRight
              className={`h-3.5 w-3.5 flex-shrink-0 transition-all duration-200 ${
                active
                  ? 'translate-x-0 text-blue-600 opacity-100'
                  : 'translate-x-[-2px] text-gray-300 opacity-0 group-hover/item:translate-x-0 group-hover/item:text-blue-500 group-hover/item:opacity-100'
              }`}
              strokeWidth={2}
              aria-hidden
            />
          ) : null}
        </span>
        {!compact && industry.blurb ? (
          <span className="mt-0.5 block text-[11.5px] leading-snug text-gray-500 line-clamp-1">
            {industry.blurb}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

const hireMenu = [
  [
    {
      title: 'FRONTEND',
      items: [
        { name: 'Javascript Development Experts', href: '/hire/javascript-developer', iconUrl: hireIcon('javascript') },
        { name: 'Angular Development Experts', href: '/hire/angular-developer', iconUrl: hireIcon('angular') },
        { name: 'React Development Experts', href: '/hire/react-developer', iconUrl: hireIcon('react') },
        { name: 'Vue.js Development Experts', href: '/hire/vuejs-developer', iconUrl: hireIcon('vuejs') },
      ],
    },
    {
      title: 'CMS & E COMMERCE',
      items: [
        { name: 'WordPress Development Experts', href: '/hire/wordpress-developer', iconUrl: hireIcon('wordpress') },
        { name: 'WooCommerce Development Experts', href: '/hire/woocommerce-developer', iconUrl: hireIcon('woocommerce') },
        { name: 'Wix Development Experts', href: '/hire/wix-developer', iconUrl: hireIcon('wix') },
        { name: 'Shopify Development Experts', href: '/hire/shopify-developer', iconUrl: hireIcon('shopify') },
      ],
    },
  ],
  [
    {
      title: 'BACK END',
      items: [
        { name: '.NET Development Experts', href: '/hire/dotnet-developer', iconUrl: hireIcon('dot-net') },
        { name: 'Laravel Development Experts', href: '/hire/laravel-developer', iconUrl: hireIcon('laravel') },
        { name: 'Node Development Experts', href: '/hire/nodejs-developer', iconUrl: hireIcon('nodejs') },
        { name: 'PHP Development Experts', href: '/hire/php-developer', iconUrl: hireIcon('php') },
        { name: 'Python Development Experts', href: '/hire/python-developer', iconUrl: hireIcon('python') },
      ],
    },
    {
      title: 'DEVOPS & CLOUD',
      items: [
        { name: 'DevOps Experts', href: '/hire/devops-developer', iconUrl: hireIcon('devops') },
      ],
    },
  ],
  [
    {
      title: 'AI/ML & AUTOMATION',
      items: [
        { name: 'AI Development Experts', href: '/hire/ai-developer', iconUrl: aiIcon('ai-ml') },
        { name: 'n8n Development Experts', href: '/hire/n8n-developer', iconUrl: hireIcon('n8n') },
        { name: 'Zapier Development Expert', href: '/hire/zapier-developer', iconUrl: hireIcon('zapier') },
        { name: 'Python Development Experts', href: '/hire/python-aiml-developer', iconUrl: hireIcon('python') },
      ],
    },
    {
      title: 'MOBILE',
      items: [
        { name: 'Flutter Development Experts', href: '/hire/flutter-developer', iconUrl: hireIcon('flutter') },
        { name: 'React Native Development Experts', href: '/hire/react-native-developer', iconUrl: hireIcon('react-native') },
      ],
    },
  ],
];

const resourcesMenu = [
  { name: 'Case Study', href: '/case-study', icon: Briefcase, description: 'Portfolio & project stories' },
  { name: 'Insights', href: '/insights', icon: BookOpen, description: 'Articles & updates' },
  { name: 'Career', href: '/career', icon: Users, description: 'Open roles & join the team' },
];

const HOVER_CLOSE_DELAY = 120;
const MOBILE_NAV_ID = 'mobile-primary-navigation';

function Chevron({ open, className = '' }) {
  return (
    <ChevronDown
      className={`w-4 h-4 transition-transform duration-300 ease-out ${open ? 'rotate-180' : 'rotate-0'} ${className}`}
      aria-hidden
    />
  );
}

function ServicesShowcase({ active, onNavigate }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!active || reduceMotion) {
      video.pause();
      if (!active) video.currentTime = 0;
      return undefined;
    }

    video.muted = true;
    const playPromise = video.play();
    if (playPromise) playPromise.catch(() => {});

    return () => {
      video.pause();
    };
  }, [active]);

  return (
    <Link
      href="/services"
      className="services-showcase"
      aria-label="Watch the smartphone product film and view all services"
      onClick={onNavigate}
    >
      <span className="services-showcase-frame">
        <video
          ref={videoRef}
          poster="/videos/services-product-film-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        >
          <source src="/videos/services-product-film.mp4" type="video/mp4" />
        </video>
      </span>
      <span className="services-showcase-caption">
        <span className="services-showcase-kicker">Product film</span>
        <span className="services-showcase-copy">View all services</span>
      </span>
    </Link>
  );
}

function DynamicMegaMenu({
  menuId,
  railLabel,
  groups,
  viewAllHref,
  viewAllLabel,
  active,
  onNavigate,
  showcase,
  panelClassName = '',
}) {
  const [activeGroupId, setActiveGroupId] = useState(groups[0].id);

  useEffect(() => {
    if (!active) setActiveGroupId(groups[0].id);
  }, [active, groups]);

  const activeGroup = groups.find((group) => group.id === activeGroupId) || groups[0];

  return (
    <div className={`mega-panel${panelClassName ? ` ${panelClassName}` : ''}`}>
      <div className="mega-rail" role="tablist" aria-label={railLabel}>
        <p className="mega-rail-label">{railLabel}</p>
        {groups.map((group) => {
          const selected = group.id === activeGroup.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              id={`${menuId}-tab-${group.id}`}
              aria-selected={selected}
              aria-controls={`${menuId}-panel`}
              className={`mega-rail-item group/item${selected ? ' is-active' : ''}`}
              onMouseEnter={() => setActiveGroupId(group.id)}
              onFocus={() => setActiveGroupId(group.id)}
              onClick={() => setActiveGroupId(group.id)}
            >
              <ServiceMenuIcon icon={group.icon} iconUrl={group.iconUrl} name={group.title} size="sm" />
              <span>{group.title}</span>
            </button>
          );
        })}
      </div>

      <div
        className="mega-panel-main"
        role="tabpanel"
        id={`${menuId}-panel`}
        aria-labelledby={`${menuId}-tab-${activeGroup.id}`}
      >
        <h3 className="mega-panel-heading">{activeGroup.title}</h3>
        <div className="mega-panel-grid">
          {activeGroup.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="mega-panel-link group/item"
            >
              <ServiceMenuIcon icon={item.icon} iconUrl={item.iconUrl} name={item.name} size="sm" />
              <span className="mega-panel-link-copy">
                <span className="mega-panel-link-name">{item.name}</span>
                <span className="mega-panel-link-desc">{item.description}</span>
              </span>
            </Link>
          ))}
        </div>
        <Link href={viewAllHref} onClick={onNavigate} className="mega-panel-viewall">
          {viewAllLabel}
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="mega-panel-media">{showcase}</div>
    </div>
  );
}

function AiSolutionsShowcase({ active, onNavigate }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!active || reduceMotion) {
      video.pause();
      if (!active) video.currentTime = 0;
      return undefined;
    }

    video.muted = true;
    const playPromise = video.play();
    if (playPromise) playPromise.catch(() => {});

    return () => {
      video.pause();
    };
  }, [active]);

  return (
    <Link
      href="/services/ai"
      className="ai-showcase"
      aria-label="Watch the AI smartphone film and view AI solutions"
      onClick={onNavigate}
    >
      <span className="ai-showcase-frame">
        <video
          ref={videoRef}
          poster="/videos/ai-solutions-film-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        >
          <source src="/videos/ai-solutions-film.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </span>
      <span className="ai-showcase-caption">
        <span className="ai-showcase-kicker">AI product film</span>
        <span className="ai-showcase-copy">Explore AI solutions</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  return <HeaderInner key={pathname} />;
}

function HeaderInner() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileOpenSection, setMobileOpenSection] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);
  const [industryPanelAlign, setIndustryPanelAlign] = useState('left');
  const closeTimerRef = useRef(null);
  const scrolledRef = useRef(false);
  const resizeTimerRef = useRef(null);
  const industryTriggerRef = useRef(null);

  const SCROLL_SHRINK = 32;
  const SCROLL_EXPAND = 12;

  const openDropdown = useCallback((menu) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(menu);
  }, []);

  const scheduleCloseDropdown = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, HOVER_CLOSE_DELAY);
  }, []);

  const closeDropdown = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenMenu(null);
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateScrolled = () => {
      const y = window.scrollY;
      const next =
        !scrolledRef.current && y > SCROLL_SHRINK
          ? true
          : scrolledRef.current && y < SCROLL_EXPAND
            ? false
            : scrolledRef.current;

      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrolled();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsResizing(true);
      if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
      resizeTimerRef.current = setTimeout(() => setIsResizing(false), 200);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
    };
  }, []);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  // Prefer left-aligned under the trigger (like AI Solution); flip to right only if it would overflow.
  useLayoutEffect(() => {
    if (openMenu !== 'industry') {
      setIndustryPanelAlign('left');
      return undefined;
    }

    const updateAlign = () => {
      const trigger = industryTriggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const gutter = 16;
      const panelWidth = Math.min(640, window.innerWidth - gutter * 2);
      const fitsLeft = rect.left + panelWidth <= window.innerWidth - gutter;
      setIndustryPanelAlign(fitsLeft ? 'left' : 'right');
    };

    updateAlign();
    window.addEventListener('resize', updateAlign, { passive: true });
    return () => window.removeEventListener('resize', updateAlign);
  }, [openMenu]);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { name: 'Services', href: '/services', menu: 'services' },
    { name: 'AI Solutions', href: '/services/ai', menu: 'ai-solution' },
    { name: 'Industries', href: '/industry/healthcare', menu: 'industry' },
    { name: 'Hire Developers', href: '/hire', menu: 'hire' },
    { name: 'Resources', href: '/case-study', menu: 'resources' },
    { name: 'Company', href: '/about-us' },
  ];

  const isNavItemActive = (item) =>
    pathname === item.href ||
    (item.menu === 'services' &&
      pathname.startsWith('/services') &&
      !aiSolutionHrefs.some((href) => pathname === href || pathname.startsWith(`${href}/`))) ||
    (item.menu === 'ai-solution' &&
      (pathname === '/services/ai' ||
        aiSolutionHrefs.some((href) => pathname === href || pathname.startsWith(`${href}/`)))) ||
    (item.menu === 'hire' && pathname.startsWith('/hire')) ||
    (item.menu === 'industry' && pathname.startsWith('/industry')) ||
    (item.menu === 'resources' &&
      (pathname.startsWith('/case-study') ||
        pathname.startsWith('/insights') ||
        pathname.startsWith('/career'))) ||
    (item.name === 'Company' && pathname.startsWith('/about-us'));

  const linkColor = (active) =>
    active ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600';

  const chevronColor = (active, open) => {
    if (open || active) return 'text-blue-600';
    return 'text-slate-500';
  };

  function toggleMobileSection(section) {
    setMobileOpenSection((prev) => (prev === section ? null : section));
  }

  const motionClass = isResizing
    ? ''
    : 'transition-[box-shadow,background-color,border-color] duration-300 ease-out';

  const pillSurface = scrolled
    ? 'bg-white/95 border-black/[0.08] shadow-[0_12px_44px_rgba(15,23,42,0.12)]'
    : 'bg-white/95 border-black/[0.06] shadow-[0_10px_40px_rgba(15,23,42,0.10)]';

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent">
      <div className="relative mx-auto w-full max-w-[1680px] px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8 xl:px-10 2xl:px-12">
        <div
          className={`relative flex h-14 w-full items-center justify-between rounded-[20px] border backdrop-blur-xl pl-4 pr-1.5 sm:h-16 sm:rounded-[24px] sm:pl-5 sm:pr-2 lg:h-[72px] lg:rounded-[28px] lg:pl-6 lg:pr-2.5 xl:h-[76px] xl:rounded-[30px] xl:pl-7 2xl:h-20 2xl:rounded-[32px] ${motionClass} ${pillSurface}`}
        >
          <div className="relative z-20 flex flex-shrink-0 items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo-dark-t-e1756917561911.png"
                alt="Nexuron Logo"
                width={180}
                height={48}
                className={`h-8 w-auto object-contain origin-left sm:h-9 lg:h-10 xl:h-11 2xl:h-12 ${
                  isResizing ? '' : 'transition-transform duration-300 ease-out'
                } ${scrolled ? 'scale-[0.96]' : 'scale-100'}`}
                priority
              />
            </Link>
          </div>

          <nav
            className="hidden h-full flex-1 items-center justify-center gap-4 lg:flex lg:gap-5 xl:gap-6 2xl:gap-7"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              const isActive = isNavItemActive(item);
              const hasMenu = Boolean(item.menu);
              const isOpen = openMenu === item.menu;

              if (hasMenu) {
                // Compact panels sit under their trigger; mega menus use the shared strip below.
                const isNestedPanel =
                  item.menu === 'resources' ||
                  item.menu === 'industry';

                return (
                  <div
                    key={item.name}
                    ref={item.menu === 'industry' ? industryTriggerRef : undefined}
                    className={`flex h-full items-center ${isNestedPanel ? 'relative' : ''}`}
                    onMouseEnter={() => openDropdown(item.menu)}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <button
                      type="button"
                      onClick={() => (isOpen ? closeDropdown() : openDropdown(item.menu))}
                      className={`flex h-full items-center gap-1 text-[13px] font-medium lg:text-[14px] xl:text-[15px] 2xl:text-[16px] ${linkColor(isActive)}`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                    >
                      {item.name}
                      <Chevron
                        open={isOpen}
                        className={`h-3.5 w-3.5 xl:h-4 xl:w-4 ${chevronColor(isActive, isOpen)}`}
                      />
                    </button>

                    {item.menu === 'resources' ? (
                      <div
                        className="nav-dropdown-panel absolute left-0 top-full z-50"
                        data-open={openMenu === 'resources'}
                      >
                        <div className="pt-3">
                          <div className="min-w-[280px] rounded-2xl border border-gray-100/90 bg-white py-2 shadow-[0_16px_48px_rgba(15,23,42,0.12)]">
                            {resourcesMenu.map((resource) => {
                              const Icon = resource.icon;
                              const isResourceActive =
                                pathname === resource.href ||
                                pathname.startsWith(`${resource.href}/`);
                              return (
                                <Link
                                  key={resource.href}
                                  href={resource.href}
                                  onClick={closeDropdown}
                                  className={`group/item flex items-start gap-3 px-4 py-3 transition-colors duration-200 ${
                                    isResourceActive ? 'bg-blue-50' : 'hover:bg-gray-50'
                                  }`}
                                >
                                  <Icon
                                    className={`mt-0.5 h-5 w-5 flex-shrink-0 transition-colors duration-200 ${
                                      isResourceActive
                                        ? 'text-blue-600'
                                        : 'text-gray-700 group-hover/item:text-blue-600'
                                    }`}
                                    strokeWidth={1.5}
                                  />
                                  <div>
                                    <span
                                      className={`block text-[15px] font-medium ${
                                        isResourceActive
                                          ? 'text-blue-600'
                                          : 'text-gray-800 group-hover/item:text-blue-600'
                                      }`}
                                    >
                                      {resource.name}
                                    </span>
                                    <span className="mt-0.5 block text-[12px] text-gray-500">
                                      {resource.description}
                                    </span>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {item.menu === 'industry' ? (
                      <div
                        className={`nav-dropdown-panel absolute top-full z-50 ${
                          industryPanelAlign === 'right' ? 'right-0' : 'left-0'
                        }`}
                        data-open={openMenu === 'industry'}
                      >
                        <div className="pt-3">
                          <div className="w-[min(640px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-gray-100/90 bg-white shadow-[0_16px_48px_rgba(15,23,42,0.12)]">
                            <div className="border-b border-gray-100 bg-gradient-to-r from-slate-50/90 to-white px-4 py-2.5">
                              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-gray-500">
                                Industries we serve
                              </p>
                            </div>
                            <div className="flex gap-1 p-2.5">
                              {industryMenuColumns.map((column, columnIndex) => (
                                <div
                                  key={columnIndex === 0 ? 'industry-col-left' : 'industry-col-right'}
                                  className={`flex min-w-0 flex-1 flex-col gap-0.5 ${
                                    columnIndex === 1
                                      ? 'border-l border-gray-100 pl-1.5'
                                      : 'pr-1.5'
                                  }`}
                                >
                                  {column.map((industry) => {
                                    const isIndustryActive =
                                      pathname === industry.href ||
                                      pathname.startsWith(`${industry.href}/`);
                                    return (
                                      <IndustryNavItem
                                        key={industry.href}
                                        industry={industry}
                                        active={isIndustryActive}
                                        onNavigate={closeDropdown}
                                      />
                                    );
                                  })}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex h-full items-center text-[13px] font-medium lg:text-[14px] xl:text-[15px] 2xl:text-[16px] ${linkColor(isActive)}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="relative z-20 flex flex-shrink-0 items-center gap-1">
            <FillHoverLink
              href="/contact"
              label="Let's Talk"
              className="hidden items-center justify-center rounded-[12px] px-4 py-2 text-[13px] font-medium shadow-sm sm:rounded-[14px] sm:px-5 sm:py-2.5 lg:inline-flex lg:rounded-[16px] lg:px-6 lg:py-3 lg:text-[14px] xl:px-7 xl:text-[15px]"
              iconClassName="h-4 w-4 xl:h-[18px] xl:w-[18px]"
            />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_NAV_ID}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-700 transition-colors duration-200 hover:text-blue-600 lg:hidden"
            >
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Desktop mega menus (Services, AI Solutions, Hire): span pill width */}
          <div
            className="absolute left-0 right-0 top-full z-50 hidden lg:block"
            onMouseEnter={() => openMenu && openDropdown(openMenu)}
            onMouseLeave={scheduleCloseDropdown}
          >
            {/* Invisible bridge so the cursor can reach the panel without closing the menu */}
            <div className="h-3" aria-hidden="true" />

            {/* Services mega menu */}
            <div
              className="nav-dropdown-panel absolute left-0 right-0 top-0"
              data-open={openMenu === 'services'}
            >
              <div className="pt-3">
                <div className="rounded-2xl border border-gray-100/90 bg-white shadow-[0_16px_48px_rgba(15,23,42,0.12)]">
                  <DynamicMegaMenu
                    menuId="services"
                    railLabel="Services"
                    groups={servicesMenu}
                    viewAllHref="/services"
                    viewAllLabel="View all services"
                    active={openMenu === 'services'}
                    onNavigate={closeDropdown}
                    showcase={<ServicesShowcase active={openMenu === 'services'} onNavigate={closeDropdown} />}
                  />
                </div>
              </div>
            </div>

            {/* AI Solutions mega menu */}
            <div
              className="nav-dropdown-panel absolute left-0 right-0 top-0"
              data-open={openMenu === 'ai-solution'}
            >
              <div className="pt-3">
                <div className="rounded-2xl border border-gray-100/90 bg-white shadow-[0_16px_48px_rgba(15,23,42,0.12)]">
                  <DynamicMegaMenu
                    menuId="ai-solution"
                    railLabel="AI"
                    groups={aiSolutionGroups}
                    viewAllHref="/services/ai"
                    viewAllLabel="View all AI solutions"
                    active={openMenu === 'ai-solution'}
                    onNavigate={closeDropdown}
                    showcase={<AiSolutionsShowcase active={openMenu === 'ai-solution'} onNavigate={closeDropdown} />}
                    panelClassName="mega-panel-ai"
                  />
                </div>
              </div>
            </div>

            {/* Hire mega menu */}
            <div
              className="nav-dropdown-panel absolute left-0 right-0 top-0"
              data-open={openMenu === 'hire'}
            >
              <div className="pt-3">
                <div className="rounded-2xl border border-gray-100/90 bg-white shadow-[0_16px_48px_rgba(15,23,42,0.12)]">
                  <div className="grid grid-cols-3 gap-x-16 p-10 xl:p-12">
                    {hireMenu.map((column, colIdx) => (
                      <div key={colIdx} className="flex min-w-0 flex-col gap-10">
                        {column.map((section) => (
                          <div key={section.title}>
                            <h3 className="mb-5 text-[15px] font-bold uppercase tracking-wide leading-snug text-gray-900">
                              {section.title}
                            </h3>
                            <ul className="space-y-3.5">
                              {section.items.map((hireItem) => (
                                <li key={`${section.title}-${hireItem.href}-${hireItem.name}`}>
                                  <Link
                                    href={hireItem.href}
                                    onClick={closeDropdown}
                                    className="group/item flex items-center gap-2 text-gray-600 transition-colors duration-200 hover:text-blue-600"
                                  >
                                    <ServiceMenuIcon
                                      icon={hireItem.icon}
                                      iconUrl={hireItem.iconUrl}
                                      name={hireItem.name}
                                      size="sm"
                                    />
                                    <span className="text-[14px] font-medium leading-snug">{hireItem.name}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu: rounded card below the pill */}
        <SmoothCollapse
          open={isMobileMenuOpen}
          className="mt-2 overflow-hidden rounded-2xl border border-white/70 bg-white/95 shadow-[0_16px_48px_rgba(15,23,42,0.12)] backdrop-blur-xl lg:hidden"
        >
          <nav
            id={MOBILE_NAV_ID}
            aria-label="Mobile"
            className="max-h-[min(80vh,32rem)] overflow-y-auto px-4 py-3 sm:px-5"
          >
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = isNavItemActive(item);

                if (item.menu === 'services') {
                  const open = mobileOpenSection === 'services';
                  return (
                    <li key={item.name} className="border-b border-gray-100/80 pb-1">
                      <button
                        type="button"
                        onClick={() => toggleMobileSection('services')}
                        className={`flex min-h-[44px] w-full items-center justify-between py-3 text-left text-[15px] font-medium transition-colors duration-200 ${
                          isActive ? 'text-blue-600' : 'text-slate-800 hover:text-blue-600'
                        }`}
                        aria-expanded={open}
                      >
                        <span>{item.name}</span>
                        <Chevron open={open} className={open ? 'text-blue-600' : 'text-slate-500'} />
                      </button>
                      <SmoothCollapse open={open}>
                        <ul className="pb-2 pl-2">
                          {servicesMenu.flatMap((column) => column.items).map((service) => (
                            <li key={service.href}>
                              <Link
                                href={service.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`flex items-center gap-2.5 py-2 text-[14px] transition-colors duration-200 ${
                                  pathname === service.href ? 'font-medium text-blue-600' : 'text-gray-600 hover:text-blue-600'
                                }`}
                              >
                                <ServiceMenuIcon icon={service.icon} iconUrl={service.iconUrl} name={service.name} />
                                {service.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </SmoothCollapse>
                    </li>
                  );
                }

                if (item.menu === 'ai-solution') {
                  const open = mobileOpenSection === 'ai-solution';
                  return (
                    <li key={item.name} className="border-b border-gray-100/80 pb-1">
                      <button
                        type="button"
                        onClick={() => toggleMobileSection('ai-solution')}
                        className={`flex min-h-[44px] w-full items-center justify-between py-3 text-left text-[15px] font-medium transition-colors duration-200 ${
                          isActive ? 'text-blue-600' : 'text-slate-800 hover:text-blue-600'
                        }`}
                        aria-expanded={open}
                      >
                        <span>{item.name}</span>
                        <Chevron open={open} className={open ? 'text-blue-600' : 'text-slate-500'} />
                      </button>
                      <SmoothCollapse open={open}>
                        <ul className="pb-2 pl-2">
                          {aiSolutionMenu.map((service) => (
                            <li key={service.href}>
                              <Link
                                href={service.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`flex items-center gap-2.5 py-2 text-[14px] transition-colors duration-200 ${
                                  pathname === service.href ? 'font-medium text-blue-600' : 'text-gray-600 hover:text-blue-600'
                                }`}
                              >
                                <ServiceMenuIcon icon={service.icon} iconUrl={service.iconUrl} name={service.name} />
                                {service.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </SmoothCollapse>
                    </li>
                  );
                }

                if (item.menu === 'hire') {
                  const open = mobileOpenSection === 'hire';
                  return (
                    <li key={item.name} className="border-b border-gray-100/80 pb-1">
                      <button
                        type="button"
                        onClick={() => toggleMobileSection('hire')}
                        className={`flex min-h-[44px] w-full items-center justify-between py-3 text-left text-[15px] font-medium transition-colors duration-200 ${
                          isActive ? 'text-blue-600' : 'text-slate-800 hover:text-blue-600'
                        }`}
                        aria-expanded={open}
                      >
                        <span>{item.name}</span>
                        <Chevron open={open} className={open ? 'text-blue-600' : 'text-slate-500'} />
                      </button>
                      <SmoothCollapse open={open}>
                        <div className="space-y-4 pb-2 pl-2">
                          {hireMenu.flatMap((column) => column).map((section) => (
                            <div key={section.title}>
                              <h4 className="mb-2 text-[13px] font-bold uppercase tracking-wider text-gray-900">
                                {section.title}
                              </h4>
                              <ul className="space-y-1">
                                {section.items.map((hireItem) => (
                                  <li key={`${section.title}-${hireItem.href}-${hireItem.name}`}>
                                    <Link
                                      href={hireItem.href}
                                      onClick={() => setIsMobileMenuOpen(false)}
                                      className={`flex items-center gap-2 py-2 text-[14px] transition-colors duration-200 ${
                                        pathname === hireItem.href ? 'font-medium text-blue-600' : 'text-gray-600 hover:text-blue-600'
                                      }`}
                                    >
                                      <ServiceMenuIcon
                                        icon={hireItem.icon}
                                        iconUrl={hireItem.iconUrl}
                                        name={hireItem.name}
                                        size="sm"
                                      />
                                      {hireItem.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </SmoothCollapse>
                    </li>
                  );
                }

                if (item.menu === 'industry') {
                  const open = mobileOpenSection === 'industry';
                  return (
                    <li key={item.name} className="border-b border-gray-100/80 pb-1">
                      <button
                        type="button"
                        onClick={() => toggleMobileSection('industry')}
                        className={`flex min-h-[44px] w-full items-center justify-between py-3 text-left text-[15px] font-medium transition-colors duration-200 ${
                          isActive ? 'text-blue-600' : 'text-slate-800 hover:text-blue-600'
                        }`}
                        aria-expanded={open}
                      >
                        <span>{item.name}</span>
                        <Chevron open={open} className={open ? 'text-blue-600' : 'text-slate-500'} />
                      </button>
                      <SmoothCollapse open={open}>
                        <ul className="space-y-0.5 pb-2 pl-0.5">
                          {industryMenu.map((industry) => {
                            const isIndustryActive =
                              pathname === industry.href ||
                              pathname.startsWith(`${industry.href}/`);
                            return (
                              <li key={industry.href}>
                                <IndustryNavItem
                                  industry={industry}
                                  active={isIndustryActive}
                                  onNavigate={() => setIsMobileMenuOpen(false)}
                                  compact
                                />
                              </li>
                            );
                          })}
                        </ul>
                      </SmoothCollapse>
                    </li>
                  );
                }

                if (item.menu === 'resources') {
                  const open = mobileOpenSection === 'resources';
                  return (
                    <li key={item.name} className="border-b border-gray-100/80 pb-1">
                      <button
                        type="button"
                        onClick={() => toggleMobileSection('resources')}
                        className={`flex min-h-[44px] w-full items-center justify-between py-3 text-left text-[15px] font-medium transition-colors duration-200 ${
                          isActive ? 'text-blue-600' : 'text-slate-800 hover:text-blue-600'
                        }`}
                        aria-expanded={open}
                      >
                        <span>{item.name}</span>
                        <Chevron open={open} className={open ? 'text-blue-600' : 'text-slate-500'} />
                      </button>
                      <SmoothCollapse open={open}>
                        <ul className="pb-2 pl-2">
                          {resourcesMenu.map((resource) => (
                            <li key={resource.href}>
                              <Link
                                href={resource.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`block py-2 text-[14px] transition-colors duration-200 ${
                                  pathname === resource.href || pathname.startsWith(`${resource.href}/`)
                                    ? 'font-medium text-blue-600'
                                    : 'text-gray-600 hover:text-blue-600'
                                }`}
                              >
                                {resource.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </SmoothCollapse>
                    </li>
                  );
                }

                return (
                  <li key={item.name} className="border-b border-gray-100/80">
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block min-h-[44px] py-3 text-[15px] font-medium transition-colors duration-200 ${
                        isActive ? 'text-blue-600' : 'text-slate-800 hover:text-blue-600'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="pb-2 pt-4">
              <FillHoverLink
                href="/contact"
                label="Let's Talk"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-[12px] px-4 py-2 text-[13px] font-medium shadow-sm sm:rounded-[14px] sm:px-5 sm:py-2.5 lg:rounded-[16px] lg:px-6 lg:py-3 lg:text-[14px] xl:px-7 xl:text-[15px]"
                iconClassName="h-4 w-4 xl:h-[18px] xl:w-[18px]"
              />
            </div>
          </nav>
        </SmoothCollapse>
      </div>
    </header>
  );
}
