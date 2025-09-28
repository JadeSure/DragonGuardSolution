'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded bg-gradient-to-br from-brand-primary via-brand-tertiary to-brand-accent" />
              <span className="font-bold text-xl">{t('company')}</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              {t('tagline')}
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.linkedin.com/in/tremendous-shawn-wang/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="h-5 w-5" />
                <span>{t('contact.linkedin')}</span>
              </a>
              <a
                href="mailto:tremedous.shawn.wang@outlook.com"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email contact"
              >
                <Mail className="h-5 w-5" />
                <span className="text-sm">{t('contact.email')}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">{t('quickLinks')}</h3>
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                {t('navigation.services')}
              </button>
              <button
                onClick={() => document.querySelector('#cases')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                {t('navigation.cases')}
              </button>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                {t('navigation.contact')}
              </button>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold mb-4">{t('legal')}</h3>
            <div className="flex flex-col space-y-2">
              <Link
                href="/privacy"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {t('links.privacy')}
              </Link>
              <Link
                href="/terms"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {t('links.terms')}
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p>{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}