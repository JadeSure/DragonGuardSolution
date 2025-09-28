import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: PageProps): Promise<Metadata> {
  const isEnglish = locale === 'en';
  
  return {
    title: isEnglish ? 'Privacy Policy - dragonguard solutions' : '隐私政策 - dragonguard solutions',
    description: isEnglish 
      ? 'Privacy policy for dragonguard solutions services.'
      : 'dragonguard solutions 隐私政策。',
  };
}

export default function PrivacyPage({ params: { locale } }: PageProps) {
  const isEnglish = locale === 'en';

  return (
    <div className="container mx-auto px-4 py-20">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">
            {isEnglish ? 'Privacy Policy' : '隐私政策'}
          </CardTitle>
          <p className="text-muted-foreground">
            {isEnglish ? 'Last updated: December 2024' : '最后更新：2024年12月'}
          </p>
        </CardHeader>
        <CardContent className="prose prose-slate max-w-none">
          {isEnglish ? (
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold mb-3">Information We Collect</h2>
                <p>We collect information you provide directly to us through our contact forms, including your name, email address, company name, and project requirements.</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">How We Use Your Information</h2>
                <p>We use the information we collect to respond to your inquiries, provide our services, and communicate with you about your projects.</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Data Protection</h2>
                <p>We implement appropriate security measures to protect your personal information and comply with Australian Privacy Principles.</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
                <p>If you have any questions about this privacy policy, please contact us at tremedous.shawn.wang@outlook.com</p>
              </section>
            </div>
          ) : (
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold mb-3">我们收集的信息</h2>
                <p>我们通过联系表单收集您直接提供的信息，包括姓名、邮箱地址、公司名称和项目需求。</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">信息使用方式</h2>
                <p>我们使用收集的信息来回复您的咨询、提供服务并就您的项目与您沟通。</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">数据保护</h2>
                <p>我们实施适当的安全措施来保护您的个人信息，并遵守澳大利亚隐私原则。</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">联系我们</h2>
                <p>如果您对此隐私政策有任何疑问，请通过 tremedous.shawn.wang@outlook.com 联系我们。</p>
              </section>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}