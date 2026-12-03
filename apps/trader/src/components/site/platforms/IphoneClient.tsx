'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, Compass, Share } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

/* The client-side bits of /platforms/iphone: the hint for visitors already on an iPhone, and the QR code for desktop visitors. */

type Where = 'safari' | 'other' | 'standalone' | null;

/** iPhone or iPad (iPadOS reports itself as a Mac with touch), and whether this is Safari itself */
function detect(): Where {
  const nav = window.navigator as Navigator & { standalone?: boolean };
  const ua = nav.userAgent;
  const ios = /iPhone|iPod|iPad/.test(ua) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
  if (!ios) return null;
  if (nav.standalone === true || window.matchMedia?.('(display-mode: standalone)').matches) return 'standalone';
  // Chrome, Firefox, Edge, Opera, the Google app and in-app browsers (Facebook, Instagram, LINE, X, WeChat)
  const other = /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA\/|FBAN|FBAV|Instagram|Line\/|Twitter|MicroMessenger/.test(ua);
  return !other && /Safari\//.test(ua) ? 'safari' : 'other';
}

/**
 * Shown only on an iPhone: in Safari, where the Share button is; in another browser, to switch to Safari. Renders
 * nothing elsewhere (and on the server), so desktop and Android visitors never see it.
 */
export function SafariHint() {
  const [where, setWhere] = useState<Where>(null);
  useEffect(() => setWhere(detect()), []);
  if (!where || where === 'standalone') return null;
  const safari = where === 'safari';
  return (
    <div role="note" className="s-card mb-8 flex items-start gap-4 !border-[rgba(255,122,46,0.45)] p-5 sm:p-6">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--s-orange)] text-white">{safari ? <Share size={18} aria-hidden /> : <Compass size={18} aria-hidden />}</span>
      <div className="min-w-0">
        <div className="text-[15.5px] font-semibold text-white">{safari ? 'You are in Safari on your iPhone' : 'Open this page in Safari'}</div>
        <p className="mt-1 text-[14px] leading-relaxed text-[var(--s-tx2)]">
          {safari ? (
            <>
              Tap <b className="text-white">Open Kalks in Safari</b> below, then the <b className="text-white">Share</b> button in the toolbar at the bottom of your screen
              <ArrowDown size={14} aria-hidden className="mx-1 inline-block align-[-2px] text-[var(--s-orange2)]" />
              (on iOS 26, tap <b className="text-white">•••</b> first), and choose <b className="text-white">Add to Home Screen</b>.
            </>
          ) : (
            <>Add to Home Screen and the one-tap install work from Safari. Copy this page’s address, paste it into Safari and carry on from there.</>
          )}
        </p>
      </div>
    </div>
  );
}

/** A QR code to this page, for visitors on a computer: point the iPhone camera at it. */
export function PageQr({ url, size = 168 }: { url: string; size?: number }) {
  return (
    <div className="inline-grid rounded-2xl bg-white p-3.5 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)]">
      <QRCodeSVG value={url} size={size} level="M" bgColor="#ffffff" fgColor="#1a1410" title={`QR code: ${url}`} />
    </div>
  );
}
