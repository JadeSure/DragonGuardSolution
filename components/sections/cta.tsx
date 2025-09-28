'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { events } from '@/lib/analytics';

export function CTA() {
  const t = useTranslations('cta');
  
  const handleBookConsult = () => {
    events.bookConsult('cta-section');
    document.querySelector('#contact')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-brand-primary/5 via-background to-brand-accent/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/20 via-brand-tertiary/20 to-brand-accent/20 rounded-3xl blur-3xl scale-110" />
            
            <div className="relative bg-background/80 backdrop-blur-sm border rounded-3xl p-12 shadow-2xl">
              {/* Icon */}
              <motion.div
                initial={{ rotate: -10, scale: 0 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-20 h-20 bg-gradient-to-br from-brand-primary via-brand-tertiary to-brand-accent rounded-2xl flex items-center justify-center mx-auto mb-8"
              >
                <Calendar className="w-10 h-10 text-white" />
              </motion.div>

              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-brand-accent bg-clip-text text-transparent"
              >
                {t('title')}
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
              >
                {t('subtitle')}
              </motion.p>

              {/* Main CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mb-8"
              >
                <Button
                  size="lg"
                  onClick={handleBookConsult}
                  className="px-12 py-6 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    {t('button')}
                    <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-tertiary to-brand-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              </motion.div>

              {/* Alternative contact */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>{t('contact')}</span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href="mailto:tremedous.shawn.wang@outlook.com"
                    className="hover:text-brand-accent transition-colors underline underline-offset-4"
                  >
                    tremedous.shawn.wang@outlook.com
                  </a>
                  <span className="text-muted-foreground/50">|</span>
                  <a
                    href="https://www.linkedin.com/in/tremendous-shawn-wang/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-accent transition-colors underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                </div>
              </motion.div>

              {/* Trust signals */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="mt-8 pt-8 border-t border-muted/50"
              >
                <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span>免费咨询</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse" />
                    <span>24小时内回复</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                    <span>无任何义务</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}