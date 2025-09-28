import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import type { ContactFormData } from './validations';

// Export runtime for API routes
export const runtime = 'nodejs';

const resend = new Resend(process.env.RESEND_API_KEY || 'dummy-key');

// Nodemailer transporter for SMTP fallback
const createSMTPTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

interface EmailData {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

function createEmailTemplate(data: ContactFormData): { subject: string; html: string } {
  const subject = `新的联系表单提交 - ${data.name}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #06B6D4, #0891B2); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f8f9fa; padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { margin-top: 5px; padding: 10px; background: white; border-radius: 4px; border-left: 4px solid #06B6D4; }
        .footer { background: #e9ecef; padding: 15px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>dragonguard solutions</h1>
          <p>新的客户咨询</p>
        </div>
        
        <div class="content">
          <div class="field">
            <div class="label">姓名</div>
            <div class="value">${data.name}</div>
          </div>
          
          <div class="field">
            <div class="label">邮箱</div>
            <div class="value">${data.email}</div>
          </div>
          
          ${data.company ? `
          <div class="field">
            <div class="label">公司/网站</div>
            <div class="value">${data.company}</div>
          </div>
          ` : ''}
          
          <div class="field">
            <div class="label">需求简述</div>
            <div class="value">${data.message.replace(/\n/g, '<br>')}</div>
          </div>
        </div>
        
        <div class="footer">
          <p>此邮件由 dragonguard.solutions 联系表单自动发送</p>
          <p>提交时间: ${new Date().toLocaleString('zh-CN', { timeZone: 'Australia/Sydney' })} (AEDT)</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return { subject, html };
}

async function sendWithResend(emailData: EmailData): Promise<{ success: boolean; error?: string }> {
  try {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY not configured');
    }

    await resend.emails.send({
      from: 'dragonguard solutions <noreply@resend.dev>',
      to: [emailData.to],
      subject: emailData.subject,
      html: emailData.html,
    });

    console.info('Email sent successfully via Resend');
    return { success: true };
  } catch (error) {
    console.error('Resend error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown Resend error' 
    };
  }
}

async function sendWithSMTP(emailData: EmailData): Promise<{ success: boolean; error?: string }> {
  try {
    const requiredVars = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'];
    const missingVars = requiredVars.filter(varName => !process.env[varName]);
    
    if (missingVars.length > 0) {
      throw new Error(`SMTP not configured: missing ${missingVars.join(', ')}`);
    }

    const transporter = createSMTPTransporter();
    
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: emailData.to,
      subject: emailData.subject,
      html: emailData.html,
    });

    console.info('Email sent successfully via SMTP');
    return { success: true };
  } catch (error) {
    console.error('SMTP error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown SMTP error' 
    };
  }
}

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  const { subject, html } = createEmailTemplate(data);
  const to = process.env.EMAIL_TO || 'tremedous.shawn.wang@outlook.com';
  
  const emailData: EmailData = {
    to,
    subject,
    html,
  };

  // Log sanitized version (no sensitive data)
  console.info('Contact form submission:', {
    name: data.name,
    email: data.email.replace(/(.{2}).*(@.*)/, '$1***$2'),
    company: data.company || 'N/A',
    messageLength: data.message.length,
    timestamp: new Date().toISOString(),
  });

  // Try Resend first, fallback to SMTP
  const resendResult = await sendWithResend(emailData);
  if (resendResult.success) {
    return resendResult;
  }

  console.warn('Resend failed, trying SMTP fallback:', resendResult.error);
  return await sendWithSMTP(emailData);
}