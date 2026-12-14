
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

    const initializeAd = () => {
      if (initialized) return;

      // Wait until the ad container has a measurable width.
      const width = adElement.getBoundingClientRect().width;

      if (width <= 0) return;

      // Avoid initializing the same ad element more than once.
      if (adElement.dataset.adsbygoogleInitialized === 'true') {
        initialized = true;
        return;
      }

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});

        adElement.dataset.adsbygoogleInitialized = 'true';
        initialized = true;

        console.log('AdSense initialized. Container width:', width);
      } catch (error) {
        console.error('AdSense initialization failed:', error);
      }
    };

    // Watch for the container becoming visible or changing size.
    const observer = new ResizeObserver(() => {
      initializeAd();
    });

    observer.observe(adElement);

    // Try immediately in case the container is already visible.
    initializeAd();

    return () => {
      observer.disconnect();
    };
  }, [currentPath]);

  return (
    <div
      className="bodyAdvertisement"
      style={{
        width: '100%',
        minWidth: 0,
        display: 'block',
      }}
    >
      <ins
        ref={adRef}
        className="adsbygoogle horizonalAds"
        style={{
          display: 'block',
          width: '100%',
          minWidth: 0,
        }}
        data-ad-client={publicRuntimeConfig.NEXT_PUBLIC_GAdsense_Client}
        data-ad-slot="1481777941"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
