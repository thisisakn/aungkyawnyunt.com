
import { useEffect, useRef } from 'react';
import getConfig from 'next/config';

type Props = {
  currentPath?: string;
};

type RuntimeConfig = {
  publicRuntimeConfig: {
    NEXT_PUBLIC_GAdsense_Client?: string;
  };
};

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

const { publicRuntimeConfig } = getConfig() as RuntimeConfig;

export default function HorizonalAdsense({ currentPath }: Props) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    const adElement = adRef.current;
    if (!adElement) return;

    let initialized = false;
    let observer: ResizeObserver;

    const initializeAd = () => {
      if (initialized) return;

      const width = adElement.getBoundingClientRect().width;

      // Wait until the ad container has a usable width.
      if (width <= 0) return;

      // Prevent duplicate initialization.
      if (adElement.dataset.adsbygoogleInitialized === 'true') {
        initialized = true;
        return;
      }

      try {
        initialized = true;

        (window.adsbygoogle = window.adsbygoogle || []).push({});

        adElement.dataset.adsbygoogleInitialized = 'true';

        console.log('AdSense initialized. Container width:', width);
      } catch (error) {
        initialized = false;
        console.error('AdSense initialization failed:', error);
      }
    };

    observer = new ResizeObserver(() => {
      initializeAd();
    });

    observer.observe(adElement);

    // Try immediately if the container already has a width.
    initializeAd();

    return () => {
      observer.disconnect();
    };
  }, [currentPath]);

  return (
    <div className="bodyAdvertisement">
      <ins
        ref={adRef}
        className="adsbygoogle horizonalAds"
        style={{
          display: 'block',
          width: '100%',
        }}
        data-ad-client={publicRuntimeConfig.NEXT_PUBLIC_GAdsense_Client}
        data-ad-slot="1481777941"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
