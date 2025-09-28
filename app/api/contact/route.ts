import { NextRequest, NextResponse } from 'next/server';
import { contactSchema, contactSchemaEn } from '@/lib/validations';
import { sendContactEmail } from '@/lib/mail';
import { rateLimit, getRealIP } from '@/lib/rate-limit';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = getRealIP(request);
    const { success: rateLimitOk, remaining } = rateLimit(ip, 10, 10 * 60 * 1000); // 10 requests per 10 minutes
    
    if (!rateLimitOk) {
      console.warn(`Rate limit exceeded for IP: ${ip}`);
      return NextResponse.json(
        { 
          ok: false, 
          error: 'Too many requests. Please try again later.',
          remaining: 0
        },
        { status: 429 }
      );
    }

    // Parse request body
    const body = await request.json();
    
    // Honeypot check
    if (body.company_website && body.company_website.trim() !== '') {
      console.warn(`Honeypot triggered for IP: ${ip}`);
      return NextResponse.json(
        { ok: false, error: 'Invalid submission' },
        { status: 400 }
      );
    }

    // Detect language from Accept-Language header or locale in body
    const acceptLanguage = request.headers.get('accept-language') || '';
    const isEnglish = acceptLanguage.includes('en') || body.locale === 'en';
    
    // Validate data with appropriate schema
    const schema = isEnglish ? contactSchemaEn : contactSchema;
    const validationResult = schema.safeParse(body);
    
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message,
      }));
      
      console.warn('Validation failed:', errors);
      return NextResponse.json(
        { 
          ok: false, 
          error: 'Validation failed',
          errors 
        },
        { status: 400 }
      );
    }

    // Send email
    const emailResult = await sendContactEmail(validationResult.data);
    
    if (!emailResult.success) {
      console.error('Email sending failed:', emailResult.error);
      return NextResponse.json(
        { 
          ok: false, 
          error: 'Failed to send message. Please try again or contact us directly.' 
        },
        { status: 500 }
      );
    }

    // Success response
    return NextResponse.json({ 
      ok: true,
      message: 'Message sent successfully',
      remaining: remaining - 1
    });

  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { 
        ok: false, 
        error: 'Internal server error. Please try again later.' 
      },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}