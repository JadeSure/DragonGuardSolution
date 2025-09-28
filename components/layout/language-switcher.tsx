'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { events } from '@/lib/analytics';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLanguage = () => {
    const newLocale = locale === 'zh' ? 'en' : 'zh';
    const newPath = pathname.replace(/^\/[a-z]{2}/, '') || '/';
    const targetPath = newLocale === 'zh' ? newPath : `/${newLocale}${newPath}`;
    
    events.languageSwitch(locale, newLocale);
    router.push(targetPath);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={switchLanguage}
      className="flex items-center gap-2"
      aria-label={locale === 'zh' ? 'Switch to English' : 'Switch to Chinese'}
    >
      <Globe className="h-4 w-4" />
      <span className="text-sm font-medium">
        {locale === 'zh' ? 'EN' : '中文'}
      </span>
    </Button>
  );
}