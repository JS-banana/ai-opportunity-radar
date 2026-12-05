import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Opportunity Radar",
  description: "Curated AI events, programming challenges, hackathons, credits, benefits, and submission opportunities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            if (window.location.hostname === 'airadar.laifuyou.com') {
              const measurementId = 'G-DJDQY3QMNZ';
              window.dataLayer = window.dataLayer || [];
              window.gtag = function () { window.dataLayer.push(arguments); };
              window.gtag('js', new Date());
              window.gtag('config', measurementId, {
                allow_google_signals: false,
                allow_ad_personalization_signals: false,
              });

              const tag = document.createElement('script');
              tag.async = true;
              tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
              document.head.append(tag);
            }
          `}
        </Script>
      </body>
    </html>
  );
}
