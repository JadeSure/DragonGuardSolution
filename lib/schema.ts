import type { Locale } from './i18n';

export function generateOrganizationSchema(locale: Locale = 'zh') {
  const isEnglish = locale === 'en';
  
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "dragonguard solutions",
    "alternateName": "DGS",
    "url": process.env.NEXT_PUBLIC_SITE_URL || "https://dragonguard.solutions",
    "logo": `${process.env.NEXT_PUBLIC_SITE_URL || "https://dragonguard.solutions"}/logo.png`,
    "description": isEnglish 
      ? "Faster, cost-effective IT solutions for Australian SMBs. Specializing in website upgrades, system integration, AI assistants, subscription optimization."
      : "为澳洲中小企业提供更快、更省的 IT 解决方案。专注网站改造、系统整合、AI 助手、订阅优化。",
    "areaServed": {
      "@type": "Country",
      "name": "Australia"
    },
    "serviceType": ["IT Consulting", "Web Development", "System Integration", "AI Solutions"],
    "sameAs": [
      "https://www.linkedin.com/in/tremendous-shawn-wang/"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "tremedous.shawn.wang@outlook.com",
      "contactType": "customer service",
      "areaServed": "Australia",
      "availableLanguage": ["English", "Chinese"]
    }
  };
}

export function generateProfessionalServiceSchema(locale: Locale = 'zh') {
  const isEnglish = locale === 'en';
  
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "dragonguard solutions",
    "image": `${process.env.NEXT_PUBLIC_SITE_URL || "https://dragonguard.solutions"}/logo.png`,
    "description": isEnglish 
      ? "AI + AWS integration experts providing faster, cost-effective IT solutions for Australian small and medium businesses."
      : "AI + AWS 轻量整合专家，为澳洲中小企业提供更快、更省的 IT 解决方案。",
    "areaServed": {
      "@type": "Country",
      "name": "Australia"
    },
    "serviceType": [
      isEnglish ? "Lightweight Feature Development" : "轻量功能开发",
      isEnglish ? "System & API Integration" : "系统与API整合", 
      isEnglish ? "Cost-Friendly AI Solutions" : "成本友好AI",
      isEnglish ? "Subscription & Stack Optimization" : "订阅与堆栈优化"
    ],
    "provider": {
      "@type": "Organization",
      "name": "dragonguard solutions"
    }
  };
}

export function generateFAQSchema(faqs: Array<{question: string; answer: string}>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function generateBreadcrumbSchema(items: Array<{name: string; url: string}>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export function generateWebSiteSchema(locale: Locale = 'zh') {
  const isEnglish = locale === 'en';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dragonguard.solutions";
  
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "dragonguard solutions",
    "alternateName": "DGS",
    "url": baseUrl,
    "description": isEnglish 
      ? "AI + AWS integration experts for Australian SMBs"
      : "澳洲中小企业 AI + AWS 轻量整合专家",
    "inLanguage": isEnglish ? "en-AU" : "zh-CN",
    "publisher": {
      "@type": "Organization",
      "name": "dragonguard solutions"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${baseUrl}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}