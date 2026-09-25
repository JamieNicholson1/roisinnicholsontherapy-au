"use client"

import Script from "next/script"
import { siteConfig } from "@/lib/constants"

/**
 * Meta (Facebook) Pixel — base code + PageView.
 * The pixel ID is the Events Manager dataset ID; it is public by nature
 * (visible in page source on any site running the pixel).
 * The Lead event fires from the waitlist form on successful signup, with an
 * eventID shared with the server-side Conversions API call for deduplication.
 */
export function MetaPixel() {
  if (!siteConfig.metaPixelId) return null

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${siteConfig.metaPixelId}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${siteConfig.metaPixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  )
}
