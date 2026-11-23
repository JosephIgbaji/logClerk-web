import { z } from 'zod';

const WebEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_SOC_CONSOLE_URL: z
    .string()
    .url()
    .default('http://localhost:3001'),
  NEXT_PUBLIC_API_BASE_URL: z
    .string()
    .url()
    .default('http://localhost:4000/v1'),
});

export type WebEnv = z.infer<typeof WebEnvSchema>;

export function getWebEnv(
  raw: Record<string, string | undefined> = process.env,
): WebEnv {
  return WebEnvSchema.parse({
    NEXT_PUBLIC_SITE_URL: raw.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SOC_CONSOLE_URL: raw.NEXT_PUBLIC_SOC_CONSOLE_URL,
    NEXT_PUBLIC_API_BASE_URL: raw.NEXT_PUBLIC_API_BASE_URL,
  });
}
