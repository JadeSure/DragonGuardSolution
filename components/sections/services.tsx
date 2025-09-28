'use client';

import { useTranslations } from 'next-intl';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code2, Layers, Bot, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    key: 'development',
    icon: Code2,
    color: 'text-brand-primary',
    bgColor: 'bg-brand-primary/10',
  },
  {
    key: 'integration',
    icon: Layers,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
  {
    key: 'ai',
    icon: Bot,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
  },
  {
    key: 'optimization',
    icon: Settings,
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
  },
];

export function Services() {
  const t = useTranslations('services');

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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="services" className="py-20 bg-muted/30">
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

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
        >
          <Tabs defaultValue="development" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <TabsTrigger 
                    key={service.key} 
                    value={service.key}
                    className="flex items-center gap-2 text-sm"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{t(`${service.key}.title`)}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {services.map((service) => {
              const Icon = service.icon;
              return (
                <TabsContent key={service.key} value={service.key}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden">
                      <CardHeader className="bg-gradient-to-r from-background to-muted/50">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-lg ${service.bgColor} flex items-center justify-center`}>
                            <Icon className={`w-6 h-6 ${service.color}`} />
                          </div>
                          <div>
                            <CardTitle className="text-2xl mb-2">
                              {t(`${service.key}.title`)}
                            </CardTitle>
                            <p className="text-muted-foreground">
                              {t(`${service.key}.description`)}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="grid md:grid-cols-3 gap-6">
                          <div>
                            <h4 className="font-semibold text-green-600 mb-2">交付物</h4>
                            <p className="text-sm text-muted-foreground">
                              {t(`${service.key}.deliverables`)}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-brand-secondary mb-2">周期</h4>
                            <p className="text-sm text-muted-foreground">
                              {t(`${service.key}.timeline`)}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-purple-600 mb-2">成功度量</h4>
                            <p className="text-sm text-muted-foreground">
                              {t(`${service.key}.metrics`)}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 pt-6 border-t">
                          <div className="flex justify-between items-center">
                            <div className="flex flex-wrap gap-2">
                              {service.key === 'development' && (
                                <>
                                  <Badge variant="secondary">Next.js</Badge>
                                  <Badge variant="secondary">React</Badge>
                                  <Badge variant="secondary">Node.js</Badge>
                                </>
                              )}
                              {service.key === 'integration' && (
                                <>
                                  <Badge variant="secondary">API</Badge>
                                  <Badge variant="secondary">Webhook</Badge>
                                  <Badge variant="secondary">Database</Badge>
                                </>
                              )}
                              {service.key === 'ai' && (
                                <>
                                  <Badge variant="secondary">OpenAI</Badge>
                                  <Badge variant="secondary">RAG</Badge>
                                  <Badge variant="secondary">NLP</Badge>
                                </>
                              )}
                              {service.key === 'optimization' && (
                                <>
                                  <Badge variant="secondary">成本分析</Badge>
                                  <Badge variant="secondary">流程优化</Badge>
                                  <Badge variant="secondary">TCO</Badge>
                                </>
                              )}
                            </div>
                            <button
                              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                              className="text-brand-accent hover:text-brand-accent/80 font-medium text-sm transition-colors"
                            >
                              了解详情 →
                            </button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              );
            })}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}