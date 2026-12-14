
import type { AppProps } from "next/app";
import Script from "next/script";
import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();

export default function MyApp({ Component, pageProps }: AppProps) {
  const client = publicRuntimeConfig.NEXT_PUBLIC_GAdsense_Client;
  const gaId = publicRuntimeConfig.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <>
      <Script
        id="google-adsense"
        async
        strategy="afterInteractive"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
        crossOrigin="anonymous"
      />

      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />

      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>

      <Component {...pageProps} />
    </>
  );
}
