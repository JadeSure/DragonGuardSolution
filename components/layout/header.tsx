'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LanguageSwitcher } from './language-switcher';
import { events } from '@/lib/analytics';

const navigationItems = [
  { key: 'services', href: '#services' },
  { key: 'cases', href: '#cases' },
  { key: 'process', href: '#process' },
  { key: 'faq', href: '#faq' },
  { key: 'contact', href: '#contact' },
];

export function Header() {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }
  };

  const handleBookConsult = () => {
    events.bookConsult('header');
    document.querySelector('#contact')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center space-x-2"
          aria-label="dragonguard solutions homepage"
        >
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-brand-primary via-brand-tertiary to-brand-accent" />
            <span className="font-bold text-xl">dragonguard</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navigationItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t(item.key)}
            </button>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <LanguageSwitcher />
          
          {/* Desktop CTA */}
          <Button 
            onClick={handleBookConsult}
            className="hidden md:inline-flex"
          >
            {tCommon('bookConsult')}
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
                {navigationItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleNavClick(item.href)}
                    className="text-left text-lg font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {t(item.key)}
                  </button>
                ))}
                <div className="pt-4 border-t">
                  <Button 
                    onClick={handleBookConsult}
                    className="w-full"
                  >
                    {tCommon('bookConsult')}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}