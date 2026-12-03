import type { ReactNode } from 'react';
import { Bookmark, BookOpen, ChevronLeft, ChevronRight, Copy, Download, Ellipsis, Lock, Settings, Share, SquarePlus } from 'lucide-react';
import { KMark } from '@/components/brand/Logo';
import { Rise } from '@/components/site/Rise';
import { cn } from '@/lib/cn';

/*
 * /platforms/iphone: the install steps, each with a small drawing of the iPhone screen it happens on (Safari's
 * toolbar, the share sheet, the Add dialog; the profile prompt, Settings, the Install sheet). The drawings use the
 * theme's own foreground (rgb(var(--fg))) so they read in both themes; the part to tap is the orange one.
 */

/** the part of a drawing to tap */
const hot = 'bg-[var(--s-orange)] text-white shadow-[0_0_0_4px_rgba(242,96,12,0.22)]';

/** a phone-like panel holding one drawing */
function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden className={cn('mb-7 flex h-[150px] flex-col justify-end overflow-hidden rounded-2xl border border-[rgb(var(--fg)/0.1)] bg-[rgb(var(--fg)/0.035)] p-3 text-[rgb(var(--fg)/0.72)]', className)}>
      {children}
    </div>
  );
}

/** a sheet row: icon and label, the target one highlighted */
function Row({ icon, label, on }: { icon: ReactNode; label: string; on?: boolean }) {
  return (
    <div className={cn('flex items-center justify-between rounded-lg px-3 py-[7px] text-[12.5px] font-medium', on ? hot : 'bg-[rgb(var(--fg)/0.05)]')}>
      <span>{label}</span>
      {icon}
    </div>
  );
}

/** Safari: the address bar and the toolbar with Share */
export function DrawSafari() {
  return (
    <Screen>
      <div className="mx-auto mb-3 flex w-[86%] items-center justify-center gap-1.5 rounded-full bg-[rgb(var(--fg)/0.08)] py-2 text-[12px] font-medium">
        <Lock size={11} /> app.kalkstrade.com
      </div>
      <div className="flex items-center justify-around px-1">
        <ChevronLeft size={20} />
        <ChevronRight size={20} className="opacity-40" />
        <span className={cn('grid size-10 place-items-center rounded-full', hot)}>
          <Share size={19} />
        </span>
        <BookOpen size={19} />
        <Copy size={18} />
      </div>
    </Screen>
  );
}

/** the share sheet with Add to Home Screen */
export function DrawShareSheet() {
  return (
    <Screen className="justify-center gap-1.5">
      <Row icon={<Copy size={14} />} label="Copy" />
      <Row icon={<Bookmark size={14} />} label="Add Bookmark" />
      <Row icon={<SquarePlus size={14} />} label="Add to Home Screen" on />
    </Screen>
  );
}

/** the Add dialog: the Kalks icon and its name, Add at the top right */
export function DrawAddDialog({ name = 'Kalks' }: { name?: string }) {
  return (
    <Screen className="justify-start gap-4">
      <div className="flex items-center justify-between text-[12px] font-medium">
        <span className="opacity-60">Cancel</span>
        <span className="font-semibold">Add to Home Screen</span>
        <span className={cn('rounded-full px-3 py-1 font-semibold', hot)}>Add</span>
      </div>
      <div className="flex items-center gap-3 rounded-xl bg-[rgb(var(--fg)/0.05)] p-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-[13px] bg-[#0b0908] text-[var(--s-orange)]">
          <KMark className="h-6 w-auto" />
        </span>
        <span className="flex min-w-0 flex-col">
          <b className="text-[13.5px] font-semibold text-[rgb(var(--fg))]">{name}</b>
          <small className="truncate text-[11.5px] opacity-70">app.kalkstrade.com</small>
        </span>
      </div>
    </Screen>
  );
}

/** Safari's prompt to download the profile */
export function DrawAllow() {
  return (
    <Screen className="justify-center">
      <div className="mx-auto w-[88%] overflow-hidden rounded-xl bg-[rgb(var(--fg)/0.07)] text-center">
        <p className="px-3 pb-2.5 pt-3 text-[11.5px] leading-snug">This website is trying to download a configuration profile. Do you want to allow this?</p>
        <div className="grid grid-cols-2 border-t border-[rgb(var(--fg)/0.1)] text-[12.5px] font-semibold">
          <span className="py-2 opacity-60">Ignore</span>
          <span className={cn('py-2', hot, '!shadow-none')}>Allow</span>
        </div>
      </div>
    </Screen>
  );
}

/** Settings with Profile Downloaded at the top */
export function DrawSettings() {
  return (
    <Screen className="justify-center gap-1.5">
      <div className="mb-1 flex items-center gap-2 px-1 text-[13px] font-semibold">
        <Settings size={15} /> Settings
      </div>
      <Row icon={<Download size={14} />} label="Profile Downloaded" on />
      <Row icon={<ChevronRight size={14} />} label="General" />
    </Screen>
  );
}

/** the Install sheet (Not Verified for now), then the passcode */
export function DrawInstall() {
  return (
    <Screen className="justify-start gap-3">
      <div className="flex items-center justify-between text-[12px] font-medium">
        <span className="opacity-60">Cancel</span>
        <span className="font-semibold">Install Profile</span>
        <span className={cn('rounded-full px-3 py-1 font-semibold', hot)}>Install</span>
      </div>
      <div className="flex items-center gap-3 rounded-xl bg-[rgb(var(--fg)/0.05)] p-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-[#0b0908] text-[var(--s-orange)]">
          <KMark className="h-5 w-auto" />
        </span>
        <span className="flex min-w-0 flex-col text-[11.5px]">
          <b className="text-[13px] font-semibold text-[rgb(var(--fg))]">Kalks</b>
          <span className="opacity-70">Not Verified · Web Clip</span>
        </span>
        <Ellipsis size={16} className="ms-auto opacity-50" />
      </div>
    </Screen>
  );
}

/**
 * Numbered steps with a drawing on top of each: the site's step cards (ui.tsx Steps, site.css .s-steps) with the
 * drawing above the number.
 */
export function IllustratedSteps({ steps, className }: { steps: { t: string; d: ReactNode; art: ReactNode }[]; className?: string }) {
  return (
    <div className={cn('s-steps', className)}>
      <ol style={{ ['--n' as string]: steps.length }}>
        {steps.map((s, i) => (
          <Rise as="li" key={s.t} delay={i * 70} className="s-step">
            <div className="rf-card">
              {s.art}
              <span className="s-step-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          </Rise>
        ))}
      </ol>
    </div>
  );
}
