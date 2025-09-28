import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

export const locales = ['zh', 'en'] as const;
export type Locale = typeof locales[number];

export const defaultLocale: Locale = 'zh';

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;
  if (!locale || !locales.includes(locale as (typeof locales)[number])) notFound();

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});

export function getLocalizedPath(path: string, locale: Locale) {
  if (locale === defaultLocale) {
    return path;
  }
  return `/${locale}${path}`;
}

export function getAlternateLinks(pathname: string) {
  return locales.map((locale) => ({
    hrefLang: locale === 'zh' ? 'zh-CN' : 'en-AU',
    href: locale === defaultLocale ? pathname : `/${locale}${pathname}`,
  }));
}