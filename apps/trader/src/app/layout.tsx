import type { Metadata, Viewport } from 'next';
import { Golos_Text, Be_Vietnam_Pro, Inter_Tight, Noto_Serif_Display } from 'next/font/google';
import localFont from 'next/font/local';
import { draftMode } from 'next/headers';
import './globals.css';
import './site.css';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import GoogleTranslate from '@/components/chrome/GoogleTranslate';
import CampaignForwarder from '@/components/util/CampaignForwarder';
import { BrandSprite } from '@/components/brand/Logo';
import { ContentProvider } from '@/components/site/ContentContext';
import { PreviewBadge } from '@/components/chrome/PreviewBadge';
import { SmoothScroll } from '@/components/site/Motion';
import { PSHOTS } from '@/components/site/platforms/shots';
import { SHOTS } from '@/content/heroes';
import { FOOTER_COPY, NAV_COPY } from '@/content/site';
import { THEME_BOOT, THEME_COLOR } from '@/lib/theme';
import { BRAND_NAME, SITE_URL } from '@/lib/brand';
import { getContent, mergeFooter, mergeNav, mergeShot, shotOverrides, type PageContent, type SiteImage } from '@/lib/content';

/* Type: Inter Tight for everything (OFL, self-hosted by next/font; only Latin is preloaded, Latin Extended and
   Cyrillic load when those glyphs appear on a translated page). JetBrains Mono for prices. Be Vietnam Pro covers
   Vietnamese text, Golos Text is a last Cyrillic fallback; other scripts use the system's fonts. */
const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', display: 'swap' });
const interTightExt = Inter_Tight({ subsets: ['latin-ext', 'cyrillic'], variable: '--font-inter-tight-ext', display: 'swap', preload: false, adjustFontFallback: false });
/* JetBrains Mono, instanced to wght 500–700 (30 KB); other scripts use the system monospace. */
const jbmono = localFont({ src: './fonts/jbmono-k2-latin.woff2', weight: '500 700', variable: '--font-jbmono', display: 'swap', preload: false });
/* Noto Serif Display (OFL) for the home headline only: a high-contrast display serif, its italic and, on the wdth axis,
   the tall condensed cut (founder 2026-11-02, an editorial poster reference). Latin only. */
const serif = Noto_Serif_Display({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['wdth'], variable: '--font-serif', display: 'swap' });
const golos = Golos_Text({ subsets: ['cyrillic'], variable: '--font-golos', display: 'swap', preload: false });
const beVietnam = Be_Vietnam_Pro({
  subsets: ['vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bevietnam',
  display: 'swap',
  preload: false,
});

const TITLE = `${BRAND_NAME}: options on forex, CFDs and prop trading`;
const DESCRIPTION =
  'Calls and puts on forex, gold, silver and oil, where buying an option means the premium is the most you can lose. Plus CFDs on 261 live markets, prop challenges, copy trading and PAMM. Start with $10, fund with USDT.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${BRAND_NAME}` },
  description: DESCRIPTION,
  applicationName: BRAND_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: BRAND_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR.dark },
  ],
  colorScheme: 'light dark',
};

/* Facebook Pixel (Meta, founder 2026-12-08): the base code in <head>, the no-JavaScript image after the footer. */
const FB_PIXEL_ID = '2490617645005556';
const FB_PIXEL = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${FB_PIXEL_ID}');fbq('track','PageView');`;

const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/kalks-mark.svg`,
};

/** screenshots the content service replaced, merged over SHOTS / PSHOTS: key → image (for the client Shot) */
function shotsFrom(global: PageContent | undefined): Record<string, SiteImage> {
  const overrides = shotOverrides(global);
  const out: Record<string, SiteImage> = {};
  for (const [key, d] of [...Object.entries(SHOTS), ...Object.entries(PSHOTS)]) {
    const s = mergeShot(overrides, key, d);
    if (s !== d) out[key] = s;
  }
  return out;
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // nav, footer and screenshots (page "global"); the defaults when the content service is unreachable
  const content = await getContent(['global']);
  const global = content.pages.global;
  const previewing = (await draftMode()).isEnabled;
  // html[data-theme] is set by THEME_BOOT before first paint (none in the markup: the CSS default is dark)
  return (
    <html lang="en" className={`${interTight.variable} ${interTightExt.variable} ${jbmono.variable} ${golos.variable} ${beVietnam.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* suppressHydrationWarning: some browser extensions rewrite <head> scripts before React loads (e.g. a blob: src
            on the JSON-LD); the markup the server sent is still what search engines and the page use */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} suppressHydrationWarning />
        <link rel="preconnect" href="https://api.kalkstrade.com" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} suppressHydrationWarning />
        {/* Facebook Pixel Code */}
        <script dangerouslySetInnerHTML={{ __html: FB_PIXEL }} suppressHydrationWarning />
      </head>
      <body suppressHydrationWarning>
        <BrandSprite />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav copy={mergeNav(global, NAV_COPY)} />
        <ContentProvider shots={shotsFrom(global)}>
          <main id="main" className="relative">
            {children}
          </main>
        </ContentProvider>
        <Footer copy={mergeFooter(global, FOOTER_COPY)} />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`} />
        </noscript>
        <SmoothScroll />
        <CampaignForwarder />
        <GoogleTranslate />
        {previewing && <PreviewBadge state={content.preview ? 'drafts' : content.previewExpired ? 'expired' : 'published'} />}
      </body>
    </html>
  );
}
