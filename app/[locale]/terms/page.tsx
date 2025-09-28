import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: PageProps): Promise<Metadata> {
  const isEnglish = locale === 'en';
  
  return {
    title: isEnglish ? 'Terms of Service - dragonguard solutions' : '服务条款 - dragonguard solutions',
    description: isEnglish 
      ? 'Terms of service for dragonguard solutions.'
      : 'dragonguard solutions 服务条款。',
  };
}

export default function TermsPage({ params: { locale } }: PageProps) {
  const isEnglish = locale === 'en';

  return (
    <div className="container mx-auto px-4 py-20">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">
            {isEnglish ? 'Terms of Service' : '服务条款'}
          </CardTitle>
          <p className="text-muted-foreground">
            {isEnglish ? 'Last updated: December 2024' : '最后更新：2024年12月'}
          </p>
        </CardHeader>
        <CardContent className="prose prose-slate max-w-none">
          {isEnglish ? (
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold mb-3">Service Agreement</h2>
                <p>By engaging with dragonguard solutions, you agree to these terms of service for our IT consulting and development services.</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Service Scope</h2>
                <p>We provide IT consulting, system integration, AI solutions, and subscription optimization services as outlined in our project agreements.</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Payment Terms</h2>
                <p>Payment terms will be specified in individual project agreements. We typically work on fixed-price packages or hourly billing as agreed.</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Limitation of Liability</h2>
                <p>Our liability is limited to the value of services provided. We provide services in good faith and with professional care.</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Contact</h2>
                <p>For questions about these terms, contact us at tremedous.shawn.wang@outlook.com</p>
              </section>
            </div>
          ) : (
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold mb-3">服务协议</h2>
                <p>通过与 dragonguard solutions 合作，您同意我们 IT 咨询和开发服务的服务条款。</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">服务范围</h2>
                <p>我们提供 IT 咨询、系统整合、AI 解决方案和订阅优化服务，具体内容在项目协议中说明。</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">付款条款</h2>
                <p>付款条款将在个别项目协议中指定。我们通常采用固定价格包或按小时计费的方式。</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">责任限制</h2>
                <p>我们的责任仅限于所提供服务的价值。我们以善意和专业态度提供服务。</p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">联系方式</h2>
                <p>关于这些条款的问题，请通过 tremedous.shawn.wang@outlook.com 联系我们。</p>
              </section>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}