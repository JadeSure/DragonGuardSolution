'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, DollarSign, Target, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const valueProps = [
  {
    key: 'faster',
    icon: Zap,
    color: 'text-brand-primary',
    bgColor: 'bg-brand-primary/10',
  },
  {
    key: 'cheaper',
    icon: DollarSign,
    color: 'text-brand-accent',
    bgColor: 'bg-brand-accent/10',
  },
  {
    key: 'focused',
    icon: Target,
    color: 'text-brand-secondary',
    bgColor: 'bg-brand-secondary/10',
  },
  {
    key: 'maintainable',
    icon: Shield,
    color: 'text-brand-tertiary',
    bgColor: 'bg-brand-tertiary/10',
  },
];

export function ValueProps() {
  const t = useTranslations('valueProps');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    },
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            {t('title')}
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            {t('subtitle')}
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {valueProps.map((prop) => {
            const Icon = prop.icon;
            return (
              <motion.div
                key={prop.key}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="group"
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 shadow-md group-hover:shadow-xl">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 mx-auto rounded-xl ${prop.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-8 h-8 ${prop.color}`} />
                    </div>
                    <CardTitle className="text-xl group-hover:text-brand-accent transition-colors">
                      {t(`${prop.key}.title`)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground leading-relaxed">
                      {t(`${prop.key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            准备体验不一样的 IT 服务？
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-brand-accent hover:text-brand-accent/80 font-medium underline underline-offset-4 transition-colors"
          >
            立即了解我们如何帮助您 →
          </button>
        </motion.div>
      </div>
    </section>
  );
}