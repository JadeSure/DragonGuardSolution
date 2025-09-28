import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .min(1, '姓名不能为空')
    .min(2, '姓名至少需要2个字符')
    .max(50, '姓名不能超过50个字符'),
  
  email: z
    .string()
    .min(1, '邮箱不能为空')
    .email('请输入有效的邮箱地址')
    .max(100, '邮箱地址过长'),
  
  company: z
    .string()
    .max(100, '公司名称不能超过100个字符')
    .optional(),
  
  message: z
    .string()
    .min(1, '需求简述不能为空')
    .min(10, '请详细描述您的需求，至少10个字符')
    .max(1000, '需求描述不能超过1000个字符'),
  
  // Honeypot field to catch bots
  company_website: z
    .string()
    .max(0, 'Bot detected') // This field should always be empty
    .optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const contactSchemaEn = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters'),
  
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(100, 'Email address is too long'),
  
  company: z
    .string()
    .max(100, 'Company name cannot exceed 100 characters')
    .optional(),
  
  message: z
    .string()
    .min(1, 'Message is required')
    .min(10, 'Please provide more details, at least 10 characters')
    .max(1000, 'Message cannot exceed 1000 characters'),
  
  // Honeypot field to catch bots
  company_website: z
    .string()
    .max(0, 'Bot detected') // This field should always be empty
    .optional(),
});