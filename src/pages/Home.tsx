import { FAQS, FEATURE_ROWS, PLANS, PRICES, SITE, STEPS } from '../content';
import { Page, PlayButton } from '../Layout';

const Tick = () => <span className="tick" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>;
const Phone = ({ src, alt, crop, className = '' }: { src: string; alt: string; crop?: number; className?: string }) => (
  <div className={`phone ${className}`} style={crop ? { height: crop } : undefined}>
    <img src={src} alt={alt} width="390" height="844" loading="lazy" />
  </div>
);

const LANGS: [string, string, string][] = [
  ['English', 'You get back ₹1,250', ''],
  ['Malayalam', 'നിങ്ങൾക്ക് കിട്ടാനുള്ളത് ₹1,250', 'ml'],
  ['Tamil', 'உங்களுக்கு வர வேண்டியது ₹1,250', 'ta'],
  ['Hindi', 'आपको मिलना है ₹1,250', 'hi'],
];

export default function Home() {
  return (
    <Page home>
      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <span className="tag"><i />First group free · No ads · No subscriptions</span>
            <h1>Split bills<br />with friends.<br /><em>Settle up with UPI.</em></h1>
            <p className="lead">Trips, flats and family expenses in one place. {SITE.name} shows who owes whom, and opens your UPI app with the amount filled in.</p>
            <div className="btns">
              <PlayButton className="btn-dark" />
              <a className="btn btn-ghost" href={SITE.webAppUrl}>Open the web app</a>
            </div>
            <ul className="ticks">
              <li><Tick />Works offline</li>
              <li><Tick />English, <span className="ml">മലയാളം</span>, <span className="ta">தமிழ்</span>, <span className="hi">हिन्दी</span></li>
              <li><Tick />No SMS or bank reading</li>
            </ul>
          </div>
          <div className="hero-phones" aria-hidden="true">
            <Phone className="back" src="/img/screens/home.webp" alt="" />
            <Phone className="front" src="/img/screens/group.webp" alt="" />
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="wrap stats-grid">
          <div><b>Unlimited</b><span>bills and groups, every day. No waiting, no limits.</span></div>
          <div><b>₹0</b><span>to split, simplify debts and settle up with UPI.</span></div>
          <div><b>4 languages</b><span>Each person in a group picks their own.</span></div>
        </div>
      </section>

      <section className="sec" id="features">
        <div className="wrap rows">
          {FEATURE_ROWS.map((f, i) => (
            <div key={f.title} className={`frow${i % 2 ? ' flip' : ''}`}>
              <div className="ftext">
                <span className="eyebrow">{f.eyebrow}</span>
                <h2>{f.title}</h2>
                <p className="lead">{f.text}</p>
                <ul className="points">{f.points.map(p => <li key={p}><Tick />{p}</li>)}</ul>
              </div>
              <div className={`fshot ${f.tint}`}><Phone src={f.img} alt={f.alt} crop={f.crop} /></div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec mint" id="how">
        <div className="wrap">
          <div className="center-head"><span className="eyebrow">How it works</span><h2>Three steps. That's it.</h2></div>
          <ol className="steps">
            {STEPS.map((s, i) => <li key={s.title} className="card"><span className={`num${i === 2 ? ' o' : ''}`}>0{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap lang-grid">
          <div className="lang-head"><span className="eyebrow">Your language</span><h2>Everyone reads it their way.</h2><p className="lead">Each person picks English, Malayalam, Tamil or Hindi. The same group, in four languages.</p></div>
          <div className="langs">{LANGS.map(([n, s, c]) => <div key={n} className="card lang"><small>{n}</small><span className={c}>{s}</span></div>)}</div>
        </div>
      </section>

      <section className="sec mint" id="pricing">
        <div className="wrap">
          <div className="center-head"><span className="eyebrow">Pricing</span><h2>Your first group is free.</h2><p className="lead">After that, pay once per trip or once for life. No subscriptions.</p></div>
          <div className="plans">
            <div className="card plan"><h3>Free</h3><div className="amount">₹0<small> forever</small></div><ul>{PLANS.free.map(x => <li key={x}><Tick />{x}</li>)}</ul></div>
            <div className="plan dark"><span className="badge">Once per group</span><h3>Trip Pass</h3><div className="amount">₹{PRICES.tripPass}<small> per group</small></div><ul>{PLANS.trip.map(x => <li key={x}><Tick />{x}</li>)}</ul></div>
            <div className="card plan"><h3>Pro</h3><div className="amount">₹{PRICES.pro}<small> once</small></div><ul>{PLANS.pro.map(x => <li key={x}><Tick />{x}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="wrap faq-grid">
          <div><span className="eyebrow">FAQ</span><h2>Questions, answered.</h2></div>
          <div className="faq">
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-wrap">
        <div className="wrap">
          <div className="cta">
            <div className="cta-text">
              <h2>Start your first group today.</h2>
              <p>Free on Android and in your browser.</p>
              <div className="btns">
                <PlayButton className="btn-white" />
                <a className="btn btn-outline-white" href={SITE.webAppUrl}>Open the web app</a>
              </div>
            </div>
            <div className="cta-phone" aria-hidden="true"><Phone src="/img/screens/home.webp" alt="" /></div>
          </div>
        </div>
      </section>
    </Page>
  );
}
