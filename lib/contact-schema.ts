import { z } from 'zod';

export const ContactEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters.')
    .max(100, 'Full name cannot exceed 100 characters.'),
  workEmail: z
    .string()
    .trim()
    .email('Please enter a valid work email address.')
    .max(150),
  organizationName: z
    .string()
    .trim()
    .min(2, 'Organization name must be at least 2 characters.')
    .max(120),
  enquiryType: z.enum([
    'SECURITY_ASSESSMENT',
    'GENERAL_SALES',
    'MSP_PARTNER',
    'DEDICATED_ENTERPRISE',
    'MANAGED_SOC',
    'TECHNICAL_SUPPORT',
  ]),
  estimatedEndpoints: z.enum(['1_15', '16_50', '51_150', '150_PLUS']),
  message: z
    .string()
    .trim()
    .min(20, 'Please provide at least 20 characters describing your inquiry.')
    .max(2000, 'Message cannot exceed 2000 characters.'),
  websiteHoneypot: z.string().max(0, 'Bot submission rejected.').optional(),
});

export type ContactEnquiryInput = z.infer<typeof ContactEnquirySchema>;
