import type { Metadata } from 'next';
import { getAlternateLinks } from './i18n';

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    image?: string;
    type?: string;
  };
  twitter?: {
    title?: string;
    description?: string;
    image?: string;
  };
}

export function generateMetadata(config: SEOConfig, locale: string = 'zh'): Metadata {
  const isEnglish = locale === 'en';
  const canonicalUrl = config.canonical || (isEnglish ? '/en' : '/');
  const alternateLinks = getAlternateLinks(canonicalUrl);

  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    openGraph: {
      title: config.openGraph?.title || config.title,
      description: config.openGraph?.description || config.description,
      url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dragonguard.solutions'}${canonicalUrl}`,
      siteName: 'dragonguard solutions',
      locale: isEnglish ? 'en_AU' : 'zh_CN',
      type: (config.openGraph?.type as 'website' | 'article') || 'website',
      images: [
        {
          url: config.openGraph?.image || `/og?title=${encodeURIComponent(config.title)}&locale=${locale}`,
          width: 1200,
          height: 630,
          alt: config.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: config.twitter?.title || config.title,
      description: config.twitter?.description || config.description,
      images: [config.twitter?.image || `/og?title=${encodeURIComponent(config.title)}&locale=${locale}`],
      creator: '@dragonguard_au',
      site: '@dragonguard_au',
    },
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dragonguard.solutions'}${canonicalUrl}`,
      languages: Object.fromEntries(
        alternateLinks.map(link => [
          link.hrefLang,
          `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dragonguard.solutions'}${link.href}`
        ])
      ),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export const defaultSEO = {
  zh: {
    title: 'dragonguard solutions - 澳洲中小企业 AI + AWS 轻量整合专家',
    description: '为澳洲中小企业提供更快、更省的 IT 解决方案。专注网站改造、系统整合、AI 助手、订阅优化。两周交付，成本优化，避免供应商锁定。',
    keywords: '中小企业IT外包,AI客服,系统整合,低成本网站开发,订阅优化,澳大利亚IT咨询',
  },
  en: {
    title: 'dragonguard solutions - AI + AWS Integration Experts for Australian SMBs',
    description: 'Faster, cost-effective IT solutions for Australian SMBs. Specializing in website upgrades, system integration, AI assistants, subscription optimization. 2-week delivery, cost optimization, no vendor lock-in.',
    keywords: 'SMB IT consulting Australia,AI assistant,system integration,low-cost website upgrade,subscription cost optimization',
  },
};