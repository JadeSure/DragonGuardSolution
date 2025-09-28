import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Hero } from '@/components/sections/hero';
import { Clients } from '@/components/sections/clients';
import { ValueProps } from '@/components/sections/value-props';
import { Services } from '@/components/sections/services';
import { Cases } from '@/components/sections/cases';
import { Process } from '@/components/sections/process';
import { FAQ } from '@/components/sections/faq';
import { CTA } from '@/components/sections/cta';
import { Contact } from '@/components/sections/contact';
import { generateMetadata as generateSEOMetadata, defaultSEO } from '@/lib/seo';
import { 
  generateOrganizationSchema, 
  generateProfessionalServiceSchema, 
  generateFAQSchema, 
  generateBreadcrumbSchema,
  generateWebSiteSchema 
} from '@/lib/schema';

interface PageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: PageProps): Promise<Metadata> {
  const isEnglish = locale === 'en';
  const seoConfig = isEnglish ? defaultSEO.en : defaultSEO.zh;
  
  return generateSEOMetadata(seoConfig, locale);
}

export default async function HomePage({ params: { locale } }: PageProps) {
  const t = await getTranslations('faq');
  const isEnglish = locale === 'en';
  
  // Generate FAQ data for structured data
  const faqItems = [
    { question: t('q1.question'), answer: t('q1.answer') },
    { question: t('q2.question'), answer: t('q2.answer') },
    { question: t('q3.question'), answer: t('q3.answer') },
    { question: t('q4.question'), answer: t('q4.answer') },
    { question: t('q5.question'), answer: t('q5.answer') },
    { question: t('q6.question'), answer: t('q6.answer') },
  ];

  // Generate breadcrumb data
  const breadcrumbItems = [
    { 
      name: isEnglish ? 'Home' : '首页', 
      url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dragonguard.solutions'}${isEnglish ? '/en' : '/'}` 
    },
  ];

  const organizationSchema = generateOrganizationSchema(locale as 'zh' | 'en');
  const professionalServiceSchema = generateProfessionalServiceSchema(locale as 'zh' | 'en');
  const faqSchema = generateFAQSchema(faqItems);
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);
  const websiteSchema = generateWebSiteSchema(locale as 'zh' | 'en');

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema)
        }}
      />

      {/* Page Content */}
      <Hero />
      <Clients />
      <ValueProps />
      <Services />
      <Cases />
      <Process />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}