/** Canonical SEO metadata from Nexuron_Website_Audit.pdf */
import { absoluteUrl } from '@/lib/site';
import { getHireHeroImage, getServiceHeroImage } from '@/lib/serviceHeroImages';

const HOME_OG_IMAGE =
  'https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/ChatGPT%20Image%20Jun%2024%2C%202026%2C%2012_33_13%20PM.png';

const ABOUT_OG_IMAGE =
  'https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/team/imagebg.webp';

const CASE_STUDY_OG_IMAGE =
  'https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/ChatGPT%20Image%20Jun%2024%2C%202026%2C%2006_59_22%20PM.png';

/** @typedef {{ title: string, description: string, openGraphTitle?: string, openGraphDescription?: string, twitterTitle?: string, twitterDescription?: string, image?: string, imageAlt: string }} AuditEntry */

/** @type {Record<string, AuditEntry>} */
export const AUDIT_PAGES = {
  '/': {
    title: 'AI-Assisted Custom Software Development Company | Nexuron',
    description:
      'Nexuron is an AI-assisted custom software development company. We build AI agents, AI-powered SaaS products, and AI mobile apps for startups and enterprises across the USA and Canada.',
    openGraphDescription:
      'AI-assisted software, AI agents, SaaS products, and AI mobile app development by Nexuron Technologies.',
    twitterDescription:
      'Hire Nexuron for AI-assisted software, AI agents, SaaS products, and AI mobile apps.',
    image: HOME_OG_IMAGE,
    imageAlt: 'AI-Assisted Custom Software Development by Nexuron Technologies',
  },
  '/services': {
    title: 'Software Development Services USA | Web, Mobile, AI | Nexuron',
    description:
      'Explore Nexuron software development services: AI development, SaaS and custom software, mobile apps, cloud, DevOps, and product design for startups and enterprises.',
    openGraphDescription:
      'AI, web, mobile, cloud, and design services from Nexuron Technologies.',
    twitterDescription:
      'Browse Nexuron services for AI, SaaS, mobile apps, and custom software.',
    image: '/heroes/ai-services-hub.png',
    imageAlt: 'Nexuron software development services',
  },
  '/services/mean-mern': {
    title: 'SaaS & Custom Software Development Company USA | Nexuron',
    description:
      'Nexuron Technologies builds AI-ready SaaS products and custom software with MEAN/MERN: scalable web apps, APIs, dashboards, and multi-tenant platforms for USA businesses.',
    openGraphDescription:
      'SaaS product development and custom software engineering with MEAN/MERN by Nexuron Technologies.',
    twitterDescription: 'Build AI-ready SaaS and custom software with Nexuron Technologies.',
    imageAlt: 'MEAN and MERN Stack Development by Nexuron Technologies',
  },
  '/services/frontend': {
    title: 'Frontend Development Company USA | React, Angular & Vue | Nexuron Technologies',
    description:
      'Nexuron Technologies delivers frontend development services using React, Angular, and Vue to build responsive, fast, and user-friendly web applications for businesses across the USA.',
    openGraphTitle: 'Frontend Development Company USA | Nexuron Technologies',
    openGraphDescription:
      'Custom frontend development with React, Angular, and Vue by Nexuron Technologies.',
    twitterDescription:
      'Build modern frontend applications using React, Angular, and Vue with Nexuron Technologies.',
    imageAlt: 'Frontend Development Services by Nexuron Technologies',
  },
  '/services/wordpress': {
    title: 'WordPress Development Company USA | Nexuron Technologies',
    description:
      'Nexuron Technologies offers custom WordPress development services, theme development, plugin development, WooCommerce solutions, and website optimization for businesses across the USA.',
    openGraphDescription:
      'Custom WordPress development, WooCommerce solutions, and plugin development by Nexuron Technologies.',
    twitterDescription: 'Build SEO-friendly WordPress websites with Nexuron Technologies.',
    imageAlt: 'WordPress Development Services by Nexuron Technologies',
  },
  '/services/php': {
    title: 'PHP Development Company USA | Nexuron Technologies',
    description:
      'Nexuron Technologies provides PHP development services to build secure business applications, enterprise portals, custom CMS solutions, and scalable web platforms.',
    openGraphDescription: 'Custom PHP web development services by Nexuron Technologies.',
    twitterDescription: 'Build secure PHP web applications with Nexuron Technologies.',
    imageAlt: 'PHP Development Services by Nexuron Technologies',
  },
  '/services/laravel': {
    title: 'Laravel Development Company USA | Nexuron Technologies',
    description:
      'Nexuron Technologies offers Laravel development services to build scalable SaaS platforms, enterprise applications, REST APIs, and custom web solutions across the USA.',
    openGraphDescription: 'Professional Laravel development services by Nexuron Technologies.',
    twitterDescription: 'Develop secure Laravel applications with Nexuron Technologies.',
    imageAlt: 'Laravel Development Services by Nexuron Technologies',
  },
  '/services/dot-net': {
    title: '.NET Development Company USA | ASP.NET Development | Nexuron Technologies',
    description:
      'Nexuron Technologies provides .NET development services, ASP.NET Core development, enterprise software solutions, cloud applications, and API development across the USA.',
    openGraphTitle: '.NET Development Company USA | Nexuron Technologies',
    openGraphDescription: 'Enterprise .NET development services by Nexuron Technologies.',
    twitterDescription: 'Build enterprise .NET applications with Nexuron Technologies.',
    imageAlt: '.NET Development Services by Nexuron Technologies',
  },
  '/services/ios': {
    title: 'iOS App Development Company USA | Nexuron Technologies',
    description:
      'Nexuron Technologies develops custom iOS applications using Swift and SwiftUI for startups, enterprises, healthcare, fintech, and eCommerce businesses.',
    openGraphDescription:
      'Custom iPhone and iPad application development by Nexuron Technologies.',
    twitterDescription: 'Build premium iOS applications with Nexuron Technologies.',
    imageAlt: 'iOS App Development Services by Nexuron Technologies',
  },
  '/services/android': {
    title: 'Android App Development Company USA | Nexuron Technologies',
    description:
      'Nexuron Technologies offers Android app development services using Kotlin and Java to build secure, scalable, and high-performance mobile applications.',
    openGraphDescription: 'Android application development services for businesses across the USA.',
    twitterDescription: 'Build Android apps with Nexuron Technologies.',
    imageAlt: 'Android App Development Services by Nexuron Technologies',
  },
  '/services/react-native': {
    title: 'AI Mobile App Development USA | React Native | Nexuron',
    description:
      'Nexuron builds AI-powered React Native mobile apps for iOS and Android: chat, agents, personalization, and scalable cross-platform products for USA startups and enterprises.',
    openGraphDescription:
      'Cross-platform React Native app development services by Nexuron Technologies.',
    twitterDescription:
      'Build cross-platform mobile apps with React Native and Nexuron Technologies.',
    imageAlt: 'React Native App Development by Nexuron Technologies',
  },
  '/services/flutter': {
    title: 'AI Mobile App Development Company USA | Flutter | Nexuron',
    description:
      'Nexuron builds Flutter AI mobile apps for iOS and Android: intelligent features, offline-ready UX, and fast cross-platform delivery for startups and enterprises.',
    openGraphDescription:
      'AI-powered Flutter mobile app development for iOS and Android by Nexuron Technologies.',
    twitterDescription: 'Build AI mobile apps with Flutter and Nexuron Technologies.',
    imageAlt: 'AI Mobile App Development with Flutter by Nexuron Technologies',
  },
  '/services/ai': {
    title: 'AI Development Services USA | Agents, SaaS & Mobile | Nexuron',
    description:
      'Nexuron AI development services: AI agents, chatbots, LLM integration, AI-assisted software delivery, and productionizing AI-built apps for USA and Canada businesses.',
    openGraphDescription:
      'Full AI development services: agents, SaaS, mobile, AI-assisted delivery, and AI code hardening.',
    twitterDescription:
      'Explore Nexuron AI services for agents, SaaS, mobile apps, and AI-assisted delivery.',
    imageAlt: 'AI Development Services by Nexuron Technologies',
  },
  '/services/ai-ml': {
    title: 'AI Development Company USA | Machine Learning & LLM Solutions',
    description:
      'Nexuron is an AI development company for businesses that need ML models, LLM features, AI automation, computer vision, and production-ready AI software across the USA.',
    openGraphDescription:
      'Custom AI development, machine learning, and LLM solutions by Nexuron Technologies.',
    twitterDescription:
      'Partner with Nexuron for AI development, ML systems, and intelligent automation.',
    imageAlt: 'AI and Machine Learning Development by Nexuron Technologies',
  },
  '/services/ai-assisted-delivery': {
    title: 'AI-Assisted Software Development USA | Vibe Coding Teams | Nexuron',
    description:
      'Ship custom software faster with AI-assisted delivery. Nexuron pairs senior engineers with modern AI tooling for MVPs, SaaS features, and production releases.',
    openGraphDescription:
      'AI-assisted software development and vibe coding delivery with senior engineering oversight.',
    twitterDescription:
      'Build faster with AI-assisted delivery and production-ready engineering from Nexuron.',
    imageAlt: 'AI-Assisted Software Development by Nexuron Technologies',
  },
  '/services/fix-ai-built-apps': {
    title: 'Fix AI-Built Apps USA | Productionize Vibe-Coded Software | Nexuron',
    description:
      'Nexuron hardens AI-built and vibe-coded apps for production: security, architecture, tests, performance, and clean handoff so demos become reliable software.',
    openGraphDescription:
      'Fix and productionize AI-built apps with security, architecture, and reliability upgrades.',
    twitterDescription:
      'Turn AI-generated prototypes into production-ready software with Nexuron.',
    imageAlt: 'Fix AI-Built Apps and Productionize Vibe-Coded Software',
  },
  '/services/ai-chatbot': {
    title: 'AI Chatbot Development Company USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds AI chatbots for websites, WhatsApp, and customer support. Trained on your business knowledge to qualify leads and resolve tickets 24/7.',
    openGraphDescription:
      'Website, WhatsApp, and customer support AI chatbots by Nexuron Technologies.',
    twitterDescription: 'Build AI chatbots for web, WhatsApp, and support with Nexuron Technologies.',
    imageAlt: 'AI Chatbot Development by Nexuron Technologies',
  },
  '/services/ai-agent': {
    title: 'AI Agent Development Company USA | Custom AI Agents | Nexuron',
    description:
      'Hire Nexuron for AI agent development: agents that book appointments, update CRM, handle orders, and run multi-step workflows with approvals and audit logs.',
    openGraphDescription: 'Custom AI agent development for sales, support, and operations workflows.',
    twitterDescription: 'Build production AI agents that take real business actions with Nexuron.',
    imageAlt: 'AI Agent Development by Nexuron Technologies',
  },
  '/services/llm-integration': {
    title: 'LLM Integration Services USA | Nexuron Technologies',
    description:
      'Nexuron Technologies integrates OpenAI, Claude, and Gemini into existing apps: copilots, summarization, smart search, and secure LLM APIs for businesses across the USA.',
    openGraphDescription: 'Add OpenAI, Claude, and Gemini features to your existing applications.',
    twitterDescription: 'LLM integration for existing apps by Nexuron Technologies.',
    imageAlt: 'LLM Integration Services by Nexuron Technologies',
  },
  '/services/rag-knowledge-bots': {
    title: 'RAG & Custom Knowledge Bots USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds RAG chatbots trained on your company documents (policies, manuals, and wikis) with citations and access control.',
    openGraphDescription: 'Custom knowledge bots grounded in your company documents.',
    twitterDescription: 'RAG and custom knowledge bots by Nexuron Technologies.',
    imageAlt: 'RAG and Custom Knowledge Bots by Nexuron Technologies',
  },
  '/services/ai-workflow-automation': {
    title: 'AI Workflow Automation USA | n8n, Make, Zapier | Nexuron Technologies',
    description:
      'Nexuron Technologies designs AI-powered workflow automation with n8n, Make, and Zapier, connecting CRM, support, and ops tools to remove repetitive work.',
    openGraphDescription: 'AI workflow automation with n8n, Make, and Zapier.',
    twitterDescription: 'Automate business workflows with AI and Nexuron Technologies.',
    imageAlt: 'AI Workflow Automation by Nexuron Technologies',
  },
  '/services/generative-ai': {
    title: 'AI SaaS Product Development USA | Generative AI Apps | Nexuron',
    description:
      'Nexuron builds generative AI SaaS products and apps for content, documents, and image workflows with brand controls, review loops, and multi-tenant architecture.',
    openGraphDescription: 'AI SaaS product development and generative AI apps by Nexuron Technologies.',
    twitterDescription: 'Launch AI-powered SaaS products with Nexuron Technologies.',
    imageAlt: 'AI SaaS and Generative AI App Development by Nexuron Technologies',
  },
  '/services/ai-voice-assistants': {
    title: 'AI Voice Assistants & Call Handling USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds AI voice assistants for call handling, appointment booking, lead qualification, and live agent handoff.',
    openGraphDescription: 'AI voice bots for calls, booking, and customer qualification.',
    twitterDescription: 'AI voice assistants and call handling by Nexuron Technologies.',
    imageAlt: 'AI Voice Assistants by Nexuron Technologies',
  },
  '/services/ai-consulting': {
    title: 'AI Consulting & Integration USA | Nexuron Technologies',
    description:
      'Nexuron Technologies helps businesses start with AI: use-case discovery, roadmaps, vendor choices, and hands-on integration into your existing stack.',
    openGraphDescription: 'AI consulting and integration for businesses ready to start.',
    twitterDescription: 'Practical AI consulting and integration by Nexuron Technologies.',
    imageAlt: 'AI Consulting and Integration by Nexuron Technologies',
  },
  '/industry/healthcare': {
    title: 'Healthcare Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds secure healthcare software for clinics, pharmacies, and health-tech teams: patient engagement, compliance workflows, and integrations.',
    openGraphDescription: 'Healthcare software and digital solutions by Nexuron Technologies.',
    twitterDescription: 'Healthcare technology solutions by Nexuron Technologies.',
    imageAlt: 'Healthcare Software Development by Nexuron Technologies',
  },
  '/industry/legal-tech': {
    title: 'Legal Tech Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies develops legal tech platforms for contract and clause management, practice tools, and secure document workflows.',
    openGraphDescription: 'Legal tech software for contracts, clauses, and practice operations.',
    twitterDescription: 'Legal technology solutions by Nexuron Technologies.',
    imageAlt: 'Legal Tech Software by Nexuron Technologies',
  },
  '/industry/travel-hospitality': {
    title: 'Travel & Tourism Software USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds travel and tourism platforms: booking flows, operator tools, and traveler engagement apps.',
    openGraphDescription: 'Travel and tourism technology by Nexuron Technologies.',
    twitterDescription: 'Travel and tourism software by Nexuron Technologies.',
    imageAlt: 'Travel and Tourism Software by Nexuron Technologies',
  },
  '/industry/construction': {
    title: 'Construction Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies modernizes construction operations with resource tracking, time reporting, supplier workflows, and cloud applications.',
    openGraphDescription: 'Construction software and legacy modernization by Nexuron Technologies.',
    twitterDescription: 'Construction technology solutions by Nexuron Technologies.',
    imageAlt: 'Construction Software by Nexuron Technologies',
  },
  '/industry/martech': {
    title: 'MarTech Platform Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds marketing technology platforms, automation, and growth tooling for modern marketing teams.',
    openGraphDescription: 'MarTech and growth platform development by Nexuron Technologies.',
    twitterDescription: 'Marketing technology solutions by Nexuron Technologies.',
    imageAlt: 'MarTech Platform Development by Nexuron Technologies',
  },
  '/industry/retail-ecommerce': {
    title: 'Ecommerce Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds ecommerce solutions: storefronts, checkout, inventory ops, and AI-powered shopping experiences.',
    openGraphDescription: 'Ecommerce software by Nexuron Technologies.',
    twitterDescription: 'Ecommerce development by Nexuron Technologies.',
    imageAlt: 'Ecommerce Development by Nexuron Technologies',
  },
  '/industry/education': {
    title: 'Education Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds education software for schools, universities, and edtech teams: learning platforms, campus systems, and student engagement.',
    openGraphDescription: 'Education technology solutions by Nexuron Technologies.',
    twitterDescription: 'Education software by Nexuron Technologies.',
    imageAlt: 'Education Software Development by Nexuron Technologies',
  },
  '/industry/real-estate': {
    title: 'Real Estate Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds real estate software for listings, brokerage tools, and property operations platforms.',
    openGraphDescription: 'Real estate technology by Nexuron Technologies.',
    twitterDescription: 'Real estate software by Nexuron Technologies.',
    imageAlt: 'Real Estate Software by Nexuron Technologies',
  },
  '/industry/fitness': {
    title: 'Fitness Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds fitness and wellness software: member apps, booking systems, and gym operator tools.',
    openGraphDescription: 'Fitness technology solutions by Nexuron Technologies.',
    twitterDescription: 'Fitness software by Nexuron Technologies.',
    imageAlt: 'Fitness Software by Nexuron Technologies',
  },
  '/industry/media-entertainment': {
    title: 'Media & Entertainment Software USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds media and entertainment platforms for content, streaming, and audience engagement.',
    openGraphDescription: 'Media and entertainment technology by Nexuron Technologies.',
    twitterDescription: 'Media and entertainment software by Nexuron Technologies.',
    imageAlt: 'Media and Entertainment Software by Nexuron Technologies',
  },
  '/industry/automotive': {
    title: 'Automotive Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds automotive software for dealer platforms, service workflows, and customer experiences.',
    openGraphDescription: 'Automotive technology solutions by Nexuron Technologies.',
    twitterDescription: 'Automotive software by Nexuron Technologies.',
    imageAlt: 'Automotive Software by Nexuron Technologies',
  },
  '/industry/insurance': {
    title: 'Insurance Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds insurance software for policy, claims, and broker workflows.',
    openGraphDescription: 'Insurance technology solutions by Nexuron Technologies.',
    twitterDescription: 'Insurance software by Nexuron Technologies.',
    imageAlt: 'Insurance Software by Nexuron Technologies',
  },
  '/industry/banking-finance': {
    title: 'Banking & Finance Software USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds banking and finance software: onboarding, payments, and secure customer platforms.',
    openGraphDescription: 'Banking and finance technology by Nexuron Technologies.',
    twitterDescription: 'Banking and finance software by Nexuron Technologies.',
    imageAlt: 'Banking and Finance Software by Nexuron Technologies',
  },
  '/industry/design-architecture': {
    title: 'Design & Architecture Software USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds software for design and architecture firms: project delivery, client portals, and portfolios.',
    openGraphDescription: 'Design and architecture technology by Nexuron Technologies.',
    twitterDescription: 'Design and architecture software by Nexuron Technologies.',
    imageAlt: 'Design and Architecture Software by Nexuron Technologies',
  },
  '/industry/logistics': {
    title: 'Logistics Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds logistics software for fleet, warehouse, and shipment visibility platforms.',
    openGraphDescription: 'Logistics technology solutions by Nexuron Technologies.',
    twitterDescription: 'Logistics software by Nexuron Technologies.',
    imageAlt: 'Logistics Software by Nexuron Technologies',
  },
  '/industry/sports': {
    title: 'Sports Software Development USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds sports technology for fan apps, club platforms, and event operations.',
    openGraphDescription: 'Sports technology solutions by Nexuron Technologies.',
    twitterDescription: 'Sports software by Nexuron Technologies.',
    imageAlt: 'Sports Software by Nexuron Technologies',
  },
  '/industry/apparel-fashion': {
    title: 'Apparel & Fashion Software USA | Nexuron Technologies',
    description:
      'Nexuron Technologies builds apparel and fashion technology: brand storefronts, commerce, and retail experience platforms.',
    openGraphDescription: 'Apparel and fashion technology by Nexuron Technologies.',
    twitterDescription: 'Apparel and fashion software by Nexuron Technologies.',
    imageAlt: 'Apparel and Fashion Software by Nexuron Technologies',
  },
  '/services/devops': {
    title: 'DevOps Consulting & Cloud Services USA | Nexuron Technologies',
    description:
      'Nexuron Technologies offers DevOps consulting, CI/CD implementation, Kubernetes, Docker, AWS, Azure, cloud migration, and infrastructure automation services across the USA.',
    openGraphDescription:
      'Streamline software delivery with DevOps consulting and cloud automation by Nexuron Technologies.',
    twitterDescription:
      'Accelerate deployment with DevOps, CI/CD, Docker, Kubernetes, AWS, and Azure solutions.',
    imageAlt: 'DevOps Services by Nexuron Technologies',
  },
  '/services/iot': {
    title: 'IoT Development Company USA | Nexuron Technologies',
    description:
      'Nexuron Technologies develops custom IoT solutions including smart devices, industrial IoT platforms, cloud-connected systems, remote monitoring, and IoT application development.',
    openGraphDescription:
      'Build secure IoT platforms and connected device solutions with Nexuron Technologies.',
    twitterDescription:
      'Custom IoT application development and smart device solutions by Nexuron Technologies.',
    imageAlt: 'IoT Development Services by Nexuron Technologies',
  },
  '/services/3d': {
    title: '3D Design & Product Visualization Services USA | Nexuron Technologies',
    description:
      'Nexuron Technologies provides 3D design services including product rendering, architectural visualization, animation, AR/VR assets, and industrial 3D modeling for businesses.',
    openGraphDescription:
      'Professional 3D product visualization and rendering services by Nexuron Technologies.',
    twitterDescription: 'Transform concepts into realistic 3D designs with Nexuron Technologies.',
    imageAlt: '3D Design Services by Nexuron Technologies',
  },
  '/services/graphic': {
    title: 'Graphic Design Company USA | Branding & Creative Design | Nexuron Technologies',
    description:
      'Nexuron Technologies provides graphic design services including logo design, branding, marketing materials, social media creatives, brochures, and corporate identity design.',
    openGraphTitle: 'Graphic Design Company USA | Nexuron Technologies',
    openGraphDescription: 'Creative branding and graphic design services for businesses across the USA.',
    twitterDescription: 'Professional branding and creative graphic design services.',
    imageAlt: 'Graphic Design Services by Nexuron Technologies',
  },
  '/services/ui-ux': {
    title: 'UI/UX Design Company USA | Nexuron Technologies',
    description:
      'Nexuron Technologies provides UI/UX design services including user research, wireframing, prototyping, mobile app design, SaaS dashboards, and web application design.',
    openGraphDescription:
      'User-centered UI and UX design services for websites and mobile applications.',
    twitterDescription: 'Modern UI/UX design services to improve user experience and conversions.',
    imageAlt: 'UI UX Design Services by Nexuron Technologies',
  },
  '/hire/shopify-developer': {
    title: 'Hire Shopify Developers USA | Nexuron Technologies',
    description:
      'Hire dedicated Shopify developers from Nexuron Technologies for custom store development, Shopify Plus solutions, theme customization, app development, and ongoing support.',
    openGraphDescription: 'Hire experienced Shopify developers for scalable eCommerce solutions.',
    twitterDescription: 'Hire expert Shopify developers for your eCommerce business.',
    imageAlt: 'Hire Shopify Developers from Nexuron Technologies',
  },
  '/hire/wix-developer': {
    title: 'Hire Wix Developers USA | Nexuron Technologies',
    description:
      'Hire dedicated Wix developers from Nexuron Technologies for custom Wix websites, Velo development, eCommerce stores, redesigns, and website maintenance.',
    openGraphDescription: 'Hire experienced Wix developers for custom website development.',
    twitterDescription: 'Hire professional Wix developers for your next website project.',
    imageAlt: 'Hire Wix Developers from Nexuron Technologies',
  },
  '/hire/woocommerce-developer': {
    title: 'Hire WooCommerce Developer | Dedicated Experts USA',
    description:
      'Hire a dedicated WooCommerce developer from Nexuron for custom stores, plugins, payments, migrations, and conversion-focused WooCommerce optimization.',
    openGraphDescription: 'Hire skilled WooCommerce developers for scalable eCommerce solutions.',
    twitterDescription: 'Hire dedicated WooCommerce developers for your online business.',
    imageAlt: 'Hire WooCommerce Developers from Nexuron Technologies',
  },
  '/hire/wordpress-developer': {
    title: 'Hire WordPress Developers USA | Nexuron Technologies',
    description:
      'Hire dedicated WordPress developers from Nexuron Technologies for custom themes, plugin development, WooCommerce stores, website optimization, and ongoing maintenance.',
    openGraphDescription:
      'Hire experienced WordPress developers for custom websites, plugins, and WooCommerce solutions.',
    twitterDescription: 'Hire expert WordPress developers for scalable and SEO-friendly websites.',
    imageAlt: 'Hire WordPress Developers from Nexuron Technologies',
  },
  '/hire/vuejs-developer': {
    title: 'Hire Vue.js Developer | Dedicated Experts USA',
    description:
      'Hire a dedicated Vue.js developer from Nexuron for modern SPAs, dashboards, PWAs, and scalable frontend products. Interview first, start in 48–72 hours.',
    openGraphDescription: 'Hire experienced Vue.js developers for modern frontend development.',
    twitterDescription: 'Hire dedicated Vue.js developers for scalable web applications.',
    imageAlt: 'Hire Vue.js Developers from Nexuron Technologies',
  },
  '/hire/react-developer': {
    title: 'Hire React Developers USA | Nexuron Technologies',
    description:
      'Hire dedicated React developers from Nexuron Technologies for ReactJS development, SaaS products, enterprise dashboards, web applications, and frontend modernization.',
    openGraphDescription:
      'Hire experienced React developers to build fast and scalable web applications.',
    twitterDescription: 'Hire dedicated React developers for your next web development project.',
    imageAlt: 'Hire React Developers from Nexuron Technologies',
  },
  '/hire/angular-developer': {
    title: 'Hire Angular Developer | Dedicated Experts USA',
    description:
      'Hire a dedicated Angular developer from Nexuron for enterprise apps, dashboards, and SaaS products. Vetted TypeScript talent you can interview before you hire.',
    openGraphDescription: 'Hire skilled Angular developers for enterprise-grade web applications.',
    twitterDescription: 'Hire dedicated Angular developers for scalable business applications.',
    imageAlt: 'Hire Angular Developers from Nexuron Technologies',
  },
  '/hire/javascript-developer': {
    title: 'Hire JavaScript Developer | Dedicated Experts USA',
    description:
      'Hire a dedicated JavaScript developer from Nexuron for frontend, backend, and full-stack builds. Pre-vetted talent with flexible timezone overlap.',
    openGraphDescription: 'Hire JavaScript developers for custom web and software development.',
    twitterDescription: 'Hire expert JavaScript developers for scalable web applications.',
    imageAlt: 'Hire JavaScript Developers from Nexuron Technologies',
  },
  '/hire/devops-developer': {
    title: 'Hire DevOps Engineers USA | Nexuron Technologies',
    description:
      'Hire dedicated DevOps engineers from Nexuron Technologies for AWS, Azure, Kubernetes, Docker, CI/CD implementation, cloud migration, and infrastructure automation.',
    openGraphDescription: 'Hire certified DevOps engineers for cloud infrastructure and automation.',
    twitterDescription: 'Hire DevOps experts for CI/CD, Kubernetes, Docker, AWS, and Azure projects.',
    imageAlt: 'Hire DevOps Engineers from Nexuron Technologies',
  },
  '/hire/python-developer': {
    title: 'Hire Python Developers USA | Nexuron Technologies',
    description:
      'Hire dedicated Python developers from Nexuron Technologies for backend development, APIs, automation, AI applications, data processing, and enterprise software.',
    openGraphDescription: 'Hire experienced Python developers for scalable software solutions.',
    twitterDescription: 'Hire expert Python developers for backend and AI development.',
    imageAlt: 'Hire Python Developers from Nexuron Technologies',
  },
  '/hire/php-developer': {
    title: 'Hire PHP Developer | Dedicated Experts USA',
    description:
      'Hire a dedicated PHP developer from Nexuron for custom web apps, CMS work, APIs, and legacy modernization. Flexible timezone overlap and clear delivery.',
    openGraphDescription: 'Hire experienced PHP developers for secure and scalable web development.',
    twitterDescription: 'Hire dedicated PHP developers for your custom software projects.',
    imageAlt: 'Hire PHP Developers from Nexuron Technologies',
  },
  '/hire/nodejs-developer': {
    title: 'Hire Node.js Developer | Dedicated Experts USA',
    description:
      'Hire a dedicated Node.js developer from Nexuron for APIs, real-time apps, microservices, and scalable backends. Interview candidates before onboarding.',
    openGraphDescription: 'Hire expert Node.js developers for backend development and APIs.',
    twitterDescription: 'Hire dedicated Node.js developers for scalable backend solutions.',
    imageAlt: 'Hire Node.js Developers from Nexuron Technologies',
  },
  '/hire/laravel-developer': {
    title: 'Hire Laravel Developers USA | Nexuron Technologies',
    description:
      'Hire dedicated Laravel developers from Nexuron Technologies for SaaS applications, REST APIs, CRM systems, enterprise software, and custom Laravel development.',
    openGraphDescription:
      'Hire experienced Laravel developers for scalable web application development.',
    twitterDescription: 'Hire Laravel experts for enterprise web applications and SaaS platforms.',
    imageAlt: 'Hire Laravel Developers from Nexuron Technologies',
  },
  '/hire/dotnet-developer': {
    title: 'Hire .NET Developers USA | Nexuron Technologies',
    description:
      'Hire dedicated .NET developers from Nexuron Technologies for ASP.NET Core development, enterprise software, cloud applications, API development, and legacy system modernization.',
    openGraphDescription:
      'Hire experienced .NET developers to build secure, scalable enterprise software and cloud applications.',
    twitterDescription:
      'Hire expert .NET developers for enterprise applications, APIs, and cloud solutions.',
    imageAlt: 'Hire .NET Developers from Nexuron Technologies',
  },
  '/hire/react-native-developer': {
    title: 'Hire React Native Developers USA | Nexuron Technologies',
    description:
      'Hire dedicated React Native developers from Nexuron Technologies to build cross-platform mobile applications for iOS and Android with faster development and lower costs.',
    openGraphDescription:
      'Hire React Native developers to build high-performance cross-platform mobile applications.',
    twitterDescription:
      'Hire expert React Native developers for cross-platform mobile app development.',
    imageAlt: 'Hire React Native Developers from Nexuron Technologies',
  },
  '/hire/flutter-developer': {
    title: 'Hire Flutter Developers USA | Nexuron Technologies',
    description:
      'Hire Flutter developers from Nexuron Technologies for custom cross-platform mobile applications, Flutter web development, UI implementation, and ongoing application support.',
    openGraphDescription:
      'Hire experienced Flutter developers for scalable cross-platform application development.',
    twitterDescription: 'Hire dedicated Flutter developers to build high-performance mobile applications.',
    imageAlt: 'Hire Flutter Developers from Nexuron Technologies',
  },
  '/hire/python-aiml-developer': {
    title: 'Hire Python AI/ML Developers USA | Nexuron Technologies',
    description:
      'Hire Python AI and Machine Learning developers from Nexuron Technologies for Generative AI, LLM integration, automation, predictive analytics, and intelligent software solutions.',
    openGraphDescription:
      'Hire AI engineers for machine learning, LLM development, and intelligent automation solutions.',
    twitterDescription: 'Hire AI and ML developers to build intelligent business applications.',
    imageAlt: 'Hire Python AI Developers from Nexuron Technologies',
  },
  '/hire/zapier-developer': {
    title: 'Hire Zapier Developers USA | Workflow Automation | Nexuron Technologies',
    description:
      'Hire Zapier developers from Nexuron Technologies to automate business workflows, integrate cloud applications, eliminate repetitive tasks, and improve productivity.',
    openGraphTitle: 'Hire Zapier Developers USA | Nexuron Technologies',
    openGraphDescription: 'Hire automation experts to build powerful Zapier workflows for your business.',
    twitterDescription:
      'Automate your business with experienced Zapier developers from Nexuron Technologies.',
    imageAlt: 'Hire Zapier Developers from Nexuron Technologies',
  },
  '/hire/n8n-developer': {
    title: 'Hire n8n Developers USA | Workflow Automation | Nexuron Technologies',
    description:
      'Hire dedicated n8n developers from Nexuron Technologies to build custom workflow automation, API integrations, AI-powered automations, and business process automation.',
    openGraphTitle: 'Hire n8n Developers USA | Nexuron Technologies',
    openGraphDescription:
      'Hire n8n automation experts to streamline workflows and connect your business applications.',
    twitterDescription: 'Build custom workflow automation with experienced n8n developers.',
    imageAlt: 'Hire n8n Developers from Nexuron Technologies',
  },
  '/hire/ai-developer': {
    title: 'Hire AI Developers USA | Nexuron Technologies',
    description:
      'Hire AI developers from Nexuron Technologies for Generative AI, ChatGPT integration, AI chatbots, LLM development, computer vision, recommendation systems, and intelligent automation.',
    openGraphDescription:
      'Hire experienced AI developers to build intelligent software and AI-powered business solutions.',
    twitterDescription:
      'Hire AI experts for Generative AI, LLMs, ChatGPT integration, and intelligent automation.',
    imageAlt: 'Hire AI Developers from Nexuron Technologies',
  },
  '/about-us': {
    title: 'About Nexuron Technologies | Software Development Company USA',
    description:
      'Learn about Nexuron Technologies, a trusted software development company delivering web development, mobile apps, AI solutions, cloud applications, UI/UX design, and digital transformation services across the USA.',
    openGraphDescription:
      'Discover Nexuron Technologies, your trusted technology partner for custom software and AI solutions.',
    twitterDescription:
      'Learn more about Nexuron Technologies and our mission to build innovative software solutions.',
    image: ABOUT_OG_IMAGE,
    imageAlt: 'Nexuron Technologies Team',
  },
  '/case-study': {
    title: 'Software Development Case Studies | Nexuron Technologies',
    description:
      "Explore Nexuron Technologies' software development case studies showcasing successful web applications, mobile apps, AI solutions, enterprise software, and digital transformation projects.",
    openGraphDescription:
      'Discover how Nexuron Technologies helps businesses solve complex challenges through custom software development.',
    twitterDescription:
      'Explore real-world software development success stories from Nexuron Technologies.',
    image: CASE_STUDY_OG_IMAGE,
    imageAlt: 'Nexuron Technologies Case Studies',
  },
};

function resolveImage(path, entry) {
  if (entry.image) return entry.image;
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    return getServiceHeroImage(slug);
  }
  if (path.startsWith('/hire/')) {
    const slug = path.replace('/hire/', '');
    return getHireHeroImage(slug);
  }
  if (path.startsWith('/industry/')) {
    return getServiceHeroImage('ai-ml');
  }
  return null;
}

/** Build Next.js metadata object from audit entry. */
export function auditPageMetadata(path) {
  const entry = AUDIT_PAGES[path];
  if (!entry) {
    throw new Error(`Missing audit metadata for path: ${path}`);
  }

  const ogTitle = entry.openGraphTitle ?? entry.title;
  const ogDescription = entry.openGraphDescription ?? entry.description;
  const twitterTitle = entry.twitterTitle ?? ogTitle;
  const twitterDescription = entry.twitterDescription ?? entry.description;
  const image = resolveImage(path, entry);

  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: 'website',
      siteName: 'Nexuron Technologies',
      locale: 'en_US',
      url: absoluteUrl(path),
      ...(image && {
        images: [
          {
            url: image,
            width: 1200,
            height: 630,
            alt: entry.imageAlt,
          },
        ],
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: twitterTitle,
      description: twitterDescription,
      ...(image && { images: [image] }),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function serviceAuditMetadata(serviceSlug) {
  return auditPageMetadata(`/services/${serviceSlug}`);
}

export function hireAuditMetadata(hireSlug) {
  return auditPageMetadata(`/hire/${hireSlug}`);
}
