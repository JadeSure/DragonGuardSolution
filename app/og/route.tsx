import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get('title') || 'dragonguard solutions';
    const locale = searchParams.get('locale') || 'zh';
    
    const isEnglish = locale === 'en';
    const subtitle = isEnglish 
      ? 'AI + AWS Integration Experts for Australian SMBs'
      : '澳洲中小企业 AI + AWS 轻量整合专家';
    
    const description = isEnglish
      ? 'Faster, cost-effective IT solutions'
      : '更快、更省的 IT 解决方案';

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0B1220',
            backgroundImage: 'radial-gradient(circle at 25px 25px, #1e293b 2px, transparent 0), radial-gradient(circle at 75px 75px, #334155 2px, transparent 0)',
            backgroundSize: '100px 100px',
            fontFamily: '"Inter", sans-serif',
            color: 'white',
            position: 'relative',
            padding: '60px',
          }}
        >
          {/* Background Gradient Overlay */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(14, 165, 233, 0.1) 100%)',
            }}
          />
          
          {/* Logo/Brand */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '40px',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
                borderRadius: '12px',
              }}
            />
            <span
              style={{
                fontSize: '36px',
                fontWeight: 'bold',
                color: '#f8fafc',
              }}
            >
              dragonguard
            </span>
          </div>

          {/* Main Title */}
          <h1
            style={{
              fontSize: title.length > 50 ? '48px' : '60px',
              fontWeight: 'bold',
              textAlign: 'center',
              lineHeight: 1.2,
              marginBottom: '24px',
              background: 'linear-gradient(135deg, #f8fafc, #06B6D4)',
              backgroundClip: 'text',
              color: 'transparent',
              maxWidth: '90%',
            }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: '24px',
              textAlign: 'center',
              color: '#94a3b8',
              marginBottom: '40px',
              fontWeight: '500',
              maxWidth: '80%',
            }}
          >
            {subtitle}
          </p>

          {/* Description */}
          <p
            style={{
              fontSize: '18px',
              textAlign: 'center',
              color: '#64748b',
              fontWeight: '400',
              maxWidth: '70%',
            }}
          >
            {description}
          </p>

          {/* Bottom Accent */}
          <div
            style={{
              position: 'absolute',
              bottom: '0',
              left: '0',
              right: '0',
              height: '6px',
              background: 'linear-gradient(90deg, #06B6D4, #0891B2, #0e7490)',
            }}
          />

          {/* Floating Elements */}
          <div
            style={{
              position: 'absolute',
              top: '10%',
              right: '10%',
              width: '24px',
              height: '24px',
              background: '#06B6D4',
              borderRadius: '50%',
              opacity: 0.6,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '70%',
              left: '15%',
              width: '16px',
              height: '16px',
              background: '#0891B2',
              borderRadius: '50%',
              opacity: 0.4,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '30%',
              left: '5%',
              width: '20px',
              height: '20px',
              background: '#0e7490',
              borderRadius: '50%',
              opacity: 0.3,
            }}
          />
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (error) {
    console.error('OG Image generation error:', error);
    return new Response('Failed to generate image', { status: 500 });
  }
}