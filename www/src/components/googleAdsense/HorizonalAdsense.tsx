import { useEffect } from 'react';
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
  useEffect(() => {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }, [currentPath]);

  return (
    <div key={currentPath}>
      <ins
        className="adsbygoogle horizonalAds"
        style={{ display: 'block' }}
        data-ad-client={publicRuntimeConfig.NEXT_PUBLIC_GAdsense_Client}
        data-ad-slot="1481777941"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
