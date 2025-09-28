'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { contactSchema, contactSchemaEn, type ContactFormData } from '@/lib/validations';
import { useToast } from '@/hooks/use-toast';
import { events } from '@/lib/analytics';

export function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const schema = locale === 'en' ? contactSchemaEn : contactSchema;
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: ContactFormData) => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...data, locale }),
      });

      const result = await response.json();

      if (result.ok) {
        setIsSuccess(true);
        reset();
        events.submitContact();
        
        toast({
          title: "✅ " + t('form.success'),
          description: locale === 'en' 
            ? "We'll get back to you within 24 hours."
            : "我们会在24小时内回复您。",
          variant: "default",
        });
      } else {
        throw new Error(result.error || 'Unknown error');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast({
        title: "❌ " + t('form.error'),
        description: locale === 'en'
          ? "Please try again or contact us directly."
          : "请稍后重试或直接联系我们。",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
            <h3 className="text-2xl font-bold text-green-700">
              {locale === 'en' ? 'Message Sent!' : '消息已发送！'}
            </h3>
            <p className="text-muted-foreground">
              {locale === 'en' 
                ? "Thank you for your inquiry. We'll be in touch within 24 hours."
                : "感谢您的咨询。我们会在24小时内与您联系。"
              }
            </p>
            <Button
              onClick={() => setIsSuccess(false)}
              variant="outline"
            >
              {locale === 'en' ? 'Send Another Message' : '发送新消息'}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl text-center">
          {t('title')}
        </CardTitle>
        <p className="text-center text-muted-foreground">
          {t('subtitle')}
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name Field */}
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              {t('form.name')} <span className="text-red-500">*</span>
            </label>
            <Input
              id="name"
              {...register('name')}
              placeholder={t('form.namePlaceholder')}
              className={errors.name ? 'border-red-500' : ''}
              disabled={isSubmitting}
            />
            {errors.name && (
              <div className="flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                {errors.name.message}
              </div>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              {t('form.email')} <span className="text-red-500">*</span>
            </label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              placeholder={t('form.emailPlaceholder')}
              className={errors.email ? 'border-red-500' : ''}
              disabled={isSubmitting}
            />
            {errors.email && (
              <div className="flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                {errors.email.message}
              </div>
            )}
          </div>

          {/* Company Field */}
          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-medium">
              {t('form.company')}
            </label>
            <Input
              id="company"
              {...register('company')}
              placeholder={t('form.companyPlaceholder')}
              className={errors.company ? 'border-red-500' : ''}
              disabled={isSubmitting}
            />
            {errors.company && (
              <div className="flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                {errors.company.message}
              </div>
            )}
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">
              {t('form.message')} <span className="text-red-500">*</span>
            </label>
            <Textarea
              id="message"
              {...register('message')}
              placeholder={t('form.messagePlaceholder')}
              className={`min-h-[120px] ${errors.message ? 'border-red-500' : ''}`}
              disabled={isSubmitting}
            />
            {errors.message && (
              <div className="flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                {errors.message.message}
              </div>
            )}
          </div>

          {/* Honeypot Field (Hidden) */}
          <input
            {...register('company_website')}
            type="text"
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full py-6 text-lg font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <div className="mr-3 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                {t('form.submitting')}
              </>
            ) : (
              <>
                <Send className="mr-2 w-5 h-5" />
                {t('form.submit')}
              </>
            )}
          </Button>

          {/* Privacy Notice */}
          <p className="text-xs text-muted-foreground text-center">
            {locale === 'en' 
              ? "By submitting this form, you agree to our privacy policy. We'll only use your information to respond to your inquiry."
              : "提交此表单即表示您同意我们的隐私政策。我们仅使用您的信息来回复您的咨询。"
            }
          </p>
        </form>
      </CardContent>
    </Card>
  );
}