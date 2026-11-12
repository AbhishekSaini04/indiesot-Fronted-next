import Script from 'next/script';

import { SITE } from '@/lib/site';

/** Google Analytics 4, only when NEXT_PUBLIC_GA_ID is set. Loads after the page is interactive. */
export function Analytics() {
  const id: string = SITE.gaId;
  if (!id) return null;
  return (
    <>
      <Script src={`${SITE.gaScriptBase}${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
