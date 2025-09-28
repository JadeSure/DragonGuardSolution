'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const cases = [
  {
    key: 'case1',
    icon: '🏢',
    metrics: [
      { label: '线索到达率', value: '+28%', color: 'text-green-600' },
      { label: '交付周期', value: '2周', color: 'text-brand-secondary' },
    ]
  },
  {
    key: 'case2',
    icon: '🧽',
    metrics: [
      { label: 'SaaS费用', value: '-30%', color: 'text-green-600' },
      { label: '对账时间', value: '-60%', color: 'text-purple-600' },
    ]
  },
  {
    key: 'case3',
    icon: '🤖',
    metrics: [
      { label: '首响时间', value: '-40%', color: 'text-orange-600' },
      { label: '满意度', value: '+15%', color: 'text-green-600' },
    ]
  },
];

export function Cases() {
  const t = useTranslations('cases');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section id="cases" className="py-20 bg-background">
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cases.map((caseItem) => (
            <motion.div
              key={caseItem.key}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 group border-0 shadow-md">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{caseItem.icon}</div>
                    <TrendingUp className="w-5 h-5 text-green-500 group-hover:scale-110 transition-transform" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-brand-accent transition-colors">
                    {t(`${caseItem.key}.title`)}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {t(`${caseItem.key}.description`)}
                  </p>
                </CardHeader>
                <CardContent>
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {caseItem.metrics.map((metric, idx) => (
                      <div key={idx} className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className={`text-2xl font-bold ${metric.color}`}>
                          {metric.value}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Result */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-brand-accent" />
                      <span className="font-medium text-sm">项目成果</span>
                    </div>
                    <p className="text-sm text-muted-foreground bg-green-50 dark:bg-green-950/20 p-3 rounded-lg border-l-4 border-green-500">
                      {t(`${caseItem.key}.result`)}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {t.raw(`${caseItem.key}.tags`).map((tag: string, idx: number) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full group/btn"
                  >
                    了解类似项目
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-brand-accent/10 to-cyan-600/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">
              想了解我们如何帮助您的业务？
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              每个项目都是独特的，我们提供免费咨询来了解您的具体需求并制定最合适的解决方案。
            </p>
            <Button
              size="lg"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8"
            >
              预约免费咨询 <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}