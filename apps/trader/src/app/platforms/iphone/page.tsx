import type { Metadata } from 'next';
import { Download, ShieldCheck } from 'lucide-react';
import { HeroGlass, PageHero } from '@/components/site/Heroes';
import { Btn, Checks, Cta, Head } from '@/components/site/ui';
import { Rise } from '@/components/site/Rise';
import { FaqSection, Related } from '@/components/site/platforms/bits';
import { DrawAddDialog, DrawAllow, DrawInstall, DrawSafari, DrawSettings, DrawShareSheet, IllustratedSteps } from '@/components/site/platforms/iphone';
import { PageQr, SafariHint } from '@/components/site/platforms/IphoneClient';
import { DEMO, LANGUAGES } from '@/content/facts';
import { faqGroup, getPage } from '@/content/pages';
import { SITE_URL } from '@/lib/brand';
import { CRM_URL, IOS_PROFILE_CLIENT, IOS_PROFILE_TRADER, REGISTER_HREF, TRADER_URL } from '@/lib/crm';
import { cn } from '@/lib/cn';

export const metadata: Metadata = {
  title: 'Kalks on iPhone',
  description:
    'Use Kalks on iPhone today: add the Client Area and Kalks Trader to your Home Screen from Safari and they open full screen, like apps, with no App Store needed. Or install both icons in one tap.',
  alternates: { canonical: '/platforms/iphone' },
};

const PAGE_URL = `${SITE_URL}/platforms/iphone`;
const FAQ = [...faqGroup('iphone'), ...faqGroup('platform').filter((i) => i.id === 'languages')];

/**
 * A plain link to a one-tap install profile, styled as the site button. Not `download` (Safari would save the file
 * instead of offering to install it) and not next/link; same tab, so Safari's Allow prompt comes up on this page.
 */
function ProfileBtn({ href, children, variant }: { href: string; children: string; variant?: 'ghost' }) {
  return (
    <a href={href} className={cn('s-btn', variant)}>
      {children}
      <span className="s-btn-ic" aria-hidden>
        <Download size={17} strokeWidth={2.2} />
      </span>
    </a>
  );
}

export default async function IphonePage() {
  const page = await getPage('platforms-iphone');
  const { hero } = page;
  return (
    <>
      <PageHero
        compact
        hero={hero}
        facts={['Full screen, like an app', 'No App Store needed', 'Kalks and Kalks Trader', `${LANGUAGES.length} languages`]}
        aside={
          <HeroGlass>
            <div className="text-[13px] font-medium text-white/80">Works today</div>
            <p className="mt-2 text-[15px] leading-snug">Two icons on your Home Screen in under a minute: the Client Area and Kalks Trader, each full screen.</p>
          </HeroGlass>
        }
      />

      {/* 01 Add to Home Screen (recommended) */}
      <section id="home-screen" className="s-sec scroll-mt-20" aria-labelledby="hs-title">
        <div className="s-wrap">
          <Head
            id="hs-title"
            index="01"
            eyebrow="Option 1 · Recommended"
            title={
              <>
                Add to Home Screen, <span className="s-mute">in three taps.</span>
              </>
            }
            lead="Use Safari. Open Kalks, add it to your Home Screen, and it opens from its own icon, full screen, like any app."
          />
          <SafariHint />
          <IllustratedSteps
            steps={[
              { t: 'Tap Share', d: 'Open Kalks in Safari, then tap Share in the toolbar. On iOS 26, Share is under the ••• button.', art: <DrawSafari /> },
              { t: 'Add to Home Screen', d: 'Scroll the list of actions down a little and tap Add to Home Screen.', art: <DrawShareSheet /> },
              { t: 'Tap Add', d: 'Keep the name or change it, then tap Add. Kalks is now on your Home Screen.', art: <DrawAddDialog /> },
            ]}
          />
          <Rise className="mt-5 grid gap-5 lg:grid-cols-2">
            <div className="s-card flex flex-col justify-between gap-7 p-7 lg:p-9">
              <div>
                <div className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--s-orange2)]">Client Area</div>
                <p className="mt-3 text-[clamp(20px,1.8vw,24px)] font-semibold leading-[1.25] tracking-[-0.025em]">Your accounts, the USDT wallet, copy trading, prop, partners and the Academy.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Btn href={CRM_URL}>Open Kalks in Safari</Btn>
              </div>
            </div>
            <div className="s-card flex flex-col justify-between gap-7 p-7 lg:p-9">
              <div>
                <div className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--s-orange2)]">Kalks Trader</div>
                <p className="mt-3 text-[clamp(20px,1.8vw,24px)] font-semibold leading-[1.25] tracking-[-0.025em]">The terminal: the chart, one-click trading, positions and the option chain.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Btn href={TRADER_URL} variant="ghost">
                  Open Kalks Trader in Safari
                </Btn>
              </div>
            </div>
          </Rise>
          <p className="mt-6 text-[13px] leading-relaxed text-[var(--s-tx3)]">
            Add each one you use: the steps are the same for Kalks Trader. Chrome and other browsers on iPhone can do it too on recent iOS versions, but Safari is the sure way.
          </p>
        </div>
      </section>

      {/* 02 One-tap install */}
      <section id="one-tap" className="s-sec s-band scroll-mt-20" aria-labelledby="ot-title">
        <div className="s-wrap">
          <Head
            id="ot-title"
            index="02"
            eyebrow="Option 2 · One-tap install"
            title={
              <>
                Or install it <span className="s-mute">in one tap.</span>
              </>
            }
            lead="Tap a button on your iPhone, in Safari, and iPhone adds the icon for you after three short confirmations."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <ProfileBtn href={IOS_PROFILE_CLIENT}>Install Kalks</ProfileBtn>
                <ProfileBtn href={IOS_PROFILE_TRADER} variant="ghost">
                  Install Kalks Trader
                </ProfileBtn>
              </div>
            }
          />
          <IllustratedSteps
            steps={[
              { t: 'Allow', d: 'Safari asks whether to download a configuration profile. Tap Allow, then Close.', art: <DrawAllow /> },
              { t: 'Settings › Profile Downloaded', d: 'Open Settings. Profile Downloaded is at the top; tap it.', art: <DrawSettings /> },
              { t: 'Install', d: 'Tap Install, enter your iPhone passcode, and tap Install again. The icon is on your Home Screen.', art: <DrawInstall /> },
            ]}
          />
          <Rise className="mt-5 s-card flex flex-col gap-5 p-7 sm:flex-row sm:items-start lg:p-9">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--s-orange)_16%,transparent)] text-[var(--s-orange2)]">
              <ShieldCheck size={20} aria-hidden />
            </span>
            <div>
              <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-white">What the profile does, and does not do</h3>
              <p className="mt-2 max-w-[78ch] text-[14.5px] leading-relaxed text-[var(--s-tx2)]">
                iPhone shows it as a configuration profile. It only adds the Kalks icon to your Home Screen and changes nothing else: no settings, no certificates, no control of your phone. It
                shows as Not Verified because it is not signed yet. Remove it any time in Settings › General › VPN &amp; Device Management, and the icon goes with it.
              </p>
            </div>
          </Rise>
        </div>
      </section>

      {/* 03 on a computer: the QR code (wide screens only) */}
      <section className="s-sec hidden md:block" aria-labelledby="qr-title">
        <div className="s-wrap">
          <Rise className="s-card pad grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
            <div className="flex flex-col items-start gap-5">
              <span className="s-eyebrow">On a computer?</span>
              <h2 id="qr-title" className="s-h2 !text-[clamp(28px,3vw,44px)]">
                Point your iPhone camera <span className="s-mute">at the code.</span>
              </h2>
              <p className="s-lead">It opens this page on your iPhone, in Safari, with both ways to install a tap away.</p>
              <Checks items={['Full screen from the Home Screen', 'The same account, wallet and prices', `In all ${LANGUAGES.length} languages`]} />
            </div>
            <PageQr url={PAGE_URL} />
          </Rise>
        </div>
      </section>

      <Related
        top
        links={[
          { href: '/platforms/trader', t: 'Kalks Trader', d: 'The terminal, part by part.' },
          { href: '/platforms/client-area', t: 'Client Area', d: 'Accounts, wallet and more.' },
          { href: '/platforms/android', t: 'Android app', d: 'The app for Android phones.' },
          { href: '/contact', t: 'Help', d: 'Trouble installing? Ask us.' },
        ]}
      />

      <FaqSection
        index="04"
        title={
          <>
            iPhone, <span className="s-mute">answered.</span>
          </>
        }
        items={page.faq(FAQ)}
      />

      <Cta
        title={
          <>
            No account yet? <span className="text-white/70">Start here.</span>
          </>
        }
        sub={`Register in a couple of minutes, practise on ${DEMO.defaultBalance} of demo money, then sign in on your iPhone with the same account.`}
        primary={{ href: REGISTER_HREF, label: 'Open account' }}
        secondary={{ href: CRM_URL, label: 'Open Kalks in Safari' }}
        facts={['Full screen', 'No App Store needed', `${LANGUAGES.length} languages`]}
        image={page.ctaImage}
      />
    </>
  );
}
