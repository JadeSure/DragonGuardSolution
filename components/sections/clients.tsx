'use client';

import { useTranslations } from 'next-intl';
import { Card } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const clients = [
  {
    name: 'EHL Tax',
    translationKey: 'ehltax',
    url: 'https://www.ehltax.com.au/',
    description: '专业会计事务所',
    logo: '/logos/ehltax-logo.svg',
  },
  {
    name: 'Lumos Clean',
    translationKey: 'lumosclean',
    url: 'https://www.lumosclean.services/',
    description: '本地清洁服务',
    logo: '/logos/lumos-logo.svg',
  },
  {
    name: 'Jacky Style',
    translationKey: 'jackystyle',
    url: 'https://jackystyle.vercel.app/',
    description: '创意设计工作室',
    logo: '/logos/jacky-logo.svg',
  },
];

export function Clients() {
  const t = useTranslations('clients');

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
    <section id="clients" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-12"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            {t('title')}
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-muted-foreground text-lg"
          >
            {t('subtitle')}
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {clients.map((client) => (
            <motion.div
              key={client.name}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow group cursor-pointer">
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    {/* Logo Placeholder */}
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-primary/20 via-brand-tertiary/20 to-brand-accent/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl font-bold text-brand-primary">
                        {client.name.charAt(0)}
                      </span>
                    </div>
                    
                    {/* Client Name */}
                    <div>
                      <h3 className="font-semibold text-lg group-hover:text-brand-accent transition-colors">
                        {t(client.translationKey)}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {client.description}
                      </p>
                    </div>

                    {/* External Link Icon */}
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-brand-accent transition-colors" />
                  </div>
                </a>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Trust Signal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            持续服务中，更多客户加入中
          </div>
        </motion.div>
      </div>
    </section>
  );
}