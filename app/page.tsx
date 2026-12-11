import * as React from 'react';
import { EditorialLanding } from '@/components/landing/EditorialLanding';
import { getWebEnv } from '@/lib/env';

export default function LandingPage(): React.JSX.Element {
  const env = getWebEnv();
  return <EditorialLanding socConsoleUrl={env.NEXT_PUBLIC_SOC_CONSOLE_URL} />;
}
