import { GoogleAnalytics } from '@next/third-parties/google';
import { siteConfig } from '@/config/site';

/** GA4 подключается, только если задан NEXT_PUBLIC_GA_ID */
export function Analytics() {
  return siteConfig.gaId ? <GoogleAnalytics gaId={siteConfig.gaId} /> : null;
}
