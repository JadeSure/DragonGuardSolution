'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Lightbulb, Rocket, RefreshCw, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const processSteps = [
  {
    key: 'discover',
    icon: Search,
    color: 'text-brand-primary',
    bgColor: 'bg-brand-primary/10',
    step: '01',
  },
  {
    key: 'solution',
    icon: Lightbulb,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
    step: '02',
  },
  {
    key: 'poc',
    icon: Rocket,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    step: '03',
  },
  {
    key: 'delivery',
    icon: RefreshCw,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    step: '04',
  },
  {
    key: 'support',
    icon: Shield,
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    step: '05',
  },
];

export function Process() {
  const t = useTranslations('process');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    },
  };

  return (
    <section id="process" className="py-20 bg-muted/30">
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
            className="text-muted-foreground text-lg max-w-3xl mx-auto"
          >
            {t('subtitle')}
          </motion.p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Timeline Line */}
            <div className="absolute left-8 top-16 bottom-16 w-0.5 bg-gradient-to-b from-brand-accent via-brand-accent/50 to-brand-accent hidden md:block" />

            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.key}
                  variants={itemVariants}
                  className="relative mb-8 last:mb-0"
                >
                  <Card className="ml-0 md:ml-20 hover:shadow-lg transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        {/* Step Icon (Desktop) */}
                        <div className="hidden md:block absolute -left-20 top-6">
                          <div className={`w-16 h-16 rounded-full ${step.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-4 border-background shadow-lg`}>
                            <Icon className={`w-8 h-8 ${step.color}`} />
                          </div>
                        </div>

                        {/* Step Icon (Mobile) */}
                        <div className="md:hidden">
                          <div className={`w-12 h-12 rounded-lg ${step.bgColor} flex items-center justify-center flex-shrink-0`}>
                            <Icon className={`w-6 h-6 ${step.color}`} />
                          </div>
                        </div>

                        <div className="flex-1">
                          {/* Step Number */}
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-sm font-mono text-brand-accent bg-brand-accent/10 px-2 py-1 rounded">
                              {step.step}
                            </span>
                            <h3 className="text-xl font-bold group-hover:text-brand-accent transition-colors">
                              {t(`${step.key}.title`)}
                            </h3>
                          </div>

                          {/* Description */}
                          <p className="text-muted-foreground mb-4 leading-relaxed">
                            {t(`${step.key}.description`)}
                          </p>

                          {/* Duration */}
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-sm font-medium text-green-600">
                              {t(`${step.key}.duration`)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Process Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-background to-muted/50 rounded-2xl p-8 border">
            <h3 className="text-2xl font-bold text-center mb-6">为什么选择我们的流程？</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-brand-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🎯</span>
                </div>
                <h4 className="font-semibold mb-2">风险可控</h4>
                <p className="text-sm text-muted-foreground">PoC 验证降低项目风险，确保方案可行</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">⚡</span>
                </div>
                <h4 className="font-semibold mb-2">快速迭代</h4>
                <p className="text-sm text-muted-foreground">敏捷开发，定期交付，持续改进</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔄</span>
                </div>
                <h4 className="font-semibold mb-2">透明沟通</h4>
                <p className="text-sm text-muted-foreground">全程透明，定期汇报，随时沟通</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}