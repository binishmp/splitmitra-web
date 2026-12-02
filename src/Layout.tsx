import type { ReactNode } from 'react';
import { SITE } from './content';

const play = <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M5 3l14 9-14 9z" /></svg>;

/** The sticky header. On the legal pages the section links go back to the home page. */
export function Header({ home = true }: { home?: boolean }) {
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="/"><img src="/img/icon-192.png" alt="" width="36" height="36" /><span>{SITE.name}</span></a>
        <nav className="nav" aria-label="Main">
          <a href={to('features')}>Features</a>
          <a href={to('how')}>How it works</a>
          <a href={to('pricing')}>Pricing</a>
          <a href={to('faq')}>FAQ</a>
        </nav>
        <div className="top-btns">
          <a className="btn btn-ghost btn-sm hide-sm" href={SITE.webAppUrl}>Open web app</a>
          <a className="btn btn-green btn-sm" href={SITE.playUrl}>Get the app</a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cols">
          <div className="foot-brand">
            <a className="brand" href="/"><img src="/img/icon-192.png" alt="" width="32" height="32" /><span>{SITE.name}</span></a>
            <p>Split bills with friends and settle up with UPI. Made in Kerala.</p>
          </div>
          <nav aria-label="Product"><b>Product</b><a href="/#features">Features</a><a href="/#pricing">Pricing</a><a href={SITE.webAppUrl}>Web app</a></nav>
          <nav aria-label="Help"><b>Help</b><a href="/#faq">FAQ</a>{SITE.supportEmail && <a href={`mailto:${SITE.supportEmail}`}>Contact</a>}</nav>
          <nav aria-label="Legal"><b>Legal</b><a href="/privacy">Privacy Policy</a><a href="/terms">Terms</a><a href="/delete-account">Delete my account</a></nav>
        </div>
        <div className="foot-base">© {new Date().getFullYear()} {SITE.name}</div>
      </div>
    </footer>
  );
}

/** The Google Play button: "Get it on Google Play", linking to the Play Store page. */
export function PlayButton({ className }: { className: string }) {
  return <a className={`btn ${className}`} href={SITE.playUrl}>{play}<span className="play-txt"><small>GET IT ON</small>Google Play</span></a>;
}

export const Page = ({ children, home }: { children: ReactNode; home?: boolean }) => <><Header home={home} /><main>{children}</main><Footer /></>;
