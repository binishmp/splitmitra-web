import { useEffect, useState } from 'react';
import { SITE } from '../content';
import { firebaseConfig } from '../firebaseConfig';
import { Footer } from '../Layout';

/** The copy the app writes to shares/{token} (see shareCopy in the app repo). Amounts are whole paise. */
type Copy = {
  v: 1; group: string; type: string; updatedMs: number; sharedBy: string;
  people: { key: string; name: string; balance: number; paid?: number }[];
  payments: { from: string; to: string; amount: number }[];
  /** The group needs a Trip Pass it does not have yet: no balances or payments in the copy, only what each person paid. */
  locked?: boolean; total?: number;
  bills: { dateKey: string; desc: string; amount: number; paidBy: string; settle?: boolean }[];
};

const rupees = (p: number) => '₹' + (Math.abs(p) / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const day = (k: string) => new Date(k + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const ago = (ms: number) => {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 2) return 'just now';
  if (m < 60) return `${m} minutes ago`;
  if (m < 60 * 24) return `${Math.round(m / 60)} hours ago`;
  return new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

/** A shared group link: /g/<token>. Read-only, no sign-in, no UPI. Reads one Firestore document through the public REST API. */
export default function SharedGroup({ token }: { token: string }) {
  const [copy, setCopy] = useState<Copy | null>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'gone' | 'error'>('loading');
  const [me, setMe] = useState<string | null>(() => { try { return localStorage.getItem('sm.me.' + token); } catch { return null; } });

  useEffect(() => {
    if (!/^[A-Za-z0-9]{20}$/.test(token)) { setState('gone'); return; }
    const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/shares/${token}?key=${firebaseConfig.apiKey}`;
    fetch(url).then(async r => {
      if (r.status === 404 || r.status === 403) { setState('gone'); return; }
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      setCopy(JSON.parse(j.fields.data.stringValue));
      setState('ok');
    }).catch(() => setState('error'));
  }, [token]);

  useEffect(() => { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m); return () => m.remove(); }, []);
  useEffect(() => { if (copy) document.title = `${copy.group} · ${SITE.name}`; }, [copy]);
  const pick = (k: string) => { setMe(k); try { localStorage.setItem('sm.me.' + token, k); } catch { /* private mode */ } };

  const header = (
    <header className="top"><div className="wrap">
      <a className="brand" href="/"><img src="/img/icon-192.png" alt="" /><span>{SITE.name}</span></a>
      <a className="btn btn-green btn-sm" href="/">Get the app</a>
    </div></header>
  );
  if (state !== 'ok' || !copy) return (<>{header}<main className="share"><div className="wrap">
    {state === 'loading' ? <p className="small">Loading…</p> : state === 'gone'
      ? <><h1>This link is not working</h1><p className="lead">The group admin turned it off or made a new link. Ask them to send the new one.</p></>
      : <><h1>Could not load the group</h1><p className="lead">Check your internet and try again.</p><button className="btn btn-line" onClick={() => location.reload()}>Try again</button></>}
  </div></main><Footer /></>);

  const name = (k: string) => copy.people.find(p => p.key === k)?.name || 'Someone';
  const mine = me ? copy.payments.filter(p => p.from === me || p.to === me) : [];
  const meBal = me ? copy.people.find(p => p.key === me)?.balance ?? 0 : 0;

  return (<>{header}<main className="share"><div className="wrap">
    <div className="share-head">
      <h1>{copy.group}</h1>
      <p className="small">Shared by {copy.sharedBy} · Updated {ago(copy.updatedMs)}</p>
    </div>

    <section className="share-card" aria-labelledby="who">
      <h2 id="who">Who are you?</h2>
      <label className="pick"><span className="small">Your name</span>
        <select value={me ?? ''} onChange={e => pick(e.target.value)} aria-labelledby="who">
          <option value="" disabled>Pick your name</option>
          {copy.people.map(p => <option key={p.key} value={p.key}>{p.name}</option>)}
        </select>
      </label>
      {me && copy.locked ? (
        <div className="headline"><b>{name(me)} paid {rupees(copy.people.find(p => p.key === me)?.paid ?? 0)}</b>
          <span>Who pays whom is shown when the trip ends.</span></div>
      ) : me ? (
        <div className={meBal > 0 ? 'headline get' : meBal < 0 ? 'headline pay' : 'headline'}>
          {meBal === 0 ? <b>{name(me)} is all settled up</b> : meBal > 0 ? <b>{name(me)} gets back {rupees(meBal)}</b> : <b>{name(me)} pays {rupees(meBal)}</b>}
          {mine.map((p, i) => <span key={i}>{p.from === me ? `Pay ${name(p.to)} ${rupees(p.amount)}` : `${name(p.from)} pays you ${rupees(p.amount)}`}</span>)}
        </div>
      ) : <p className="small">Pick your name to see your share.</p>}
    </section>

    {copy.locked ? (
    <section className="share-card" aria-labelledby="all">
      <h2 id="all">Each person paid</h2>
      <ul className="list">{copy.people.map(p => <li key={p.key}><span>{p.name}</span><b>{rupees(p.paid ?? 0)}</b></li>)}</ul>
      <p className="note">Trip total {rupees(copy.total ?? 0)}. Who pays whom is shown when the admin ends the trip in {SITE.name}.</p>
    </section>
    ) : (
    <section className="share-card" aria-labelledby="all">
      <h2 id="all">Who pays whom</h2>
      {copy.payments.length === 0 ? <p className="small">Everyone is settled up.</p> :
        <ul className="list">{copy.payments.map((p, i) => <li key={i}><span>{name(p.from)} → {name(p.to)}</span><b>{rupees(p.amount)}</b></li>)}</ul>}
      <p className="note">Pay with any UPI app or cash. Then ask someone in the group to mark it as paid in {SITE.name}.</p>
    </section>
    )}

    <section className="share-card" aria-labelledby="bills">
      <h2 id="bills">Bills</h2>
      {copy.bills.length === 0 ? <p className="small">No bills yet.</p> :
        <ul className="list">{copy.bills.map((b, i) => <li key={i}>
          <span>{b.settle ? `${name(b.paidBy)} paid back` : b.desc}<small>{day(b.dateKey)} · {b.settle ? b.desc : `paid by ${name(b.paidBy)}`}</small></span>
          <b className={b.settle ? 'g' : ''}>{rupees(b.amount)}</b></li>)}</ul>}
      {copy.bills.length >= 100 && <p className="small">Showing the latest 100 bills.</p>}
    </section>

    <section className="share-card mint-card">
      <h2>Keep your own groups</h2>
      <p className="small">Split bills with friends, family and flatmates. First group free, no ads, works offline.</p>
      <div className="btns"><a className="btn btn-dark" href={SITE.webAppUrl}>Open web app</a><a className="btn btn-line" href="/">About {SITE.name}</a></div>
    </section>
  </div></main><Footer /></>);
}
