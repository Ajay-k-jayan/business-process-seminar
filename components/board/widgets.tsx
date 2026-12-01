'use client';

// Interactive layers that sit on top of a drawn board (inside the 16:9 frame).
// All positions use the board's 1600 × 900 grid; all font sizes scale with the frame (cqw),
// so everything stays readable from the back row at any screen size.

import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';

const at = (x: number, y: number, w: number, h: number): CSSProperties => ({
  position: 'absolute',
  left: `${x / 16}%`,
  top: `${y / 9}%`,
  width: `${w / 16}%`,
  height: `${h / 9}%`,
});
const fz = (px: number) => `${px / 16}cqw`;
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** a clickable control: never advances the slide, never keeps focus (so Space still means "next") */
function Hit({ onClick, className = '', style, children, label }: { onClick: () => void; className?: string; style?: CSSProperties; children: ReactNode; label?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`wg-hit ${className}`}
      style={style}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onClick();
        e.currentTarget.blur();
      }}
    >
      {children}
    </button>
  );
}

function Stamp({ text, color, sub }: { text: string; color: string; sub?: string }) {
  return (
    <div className="wg-stamp" style={{ color, borderColor: color }}>
      <div style={{ fontSize: fz(64), lineHeight: 1.05 }}>{text}</div>
      {sub && <div style={{ fontSize: fz(28), marginTop: '0.6em', color: '#16191d' }}>{sub}</div>}
    </div>
  );
}

/* =========================================================== 1 · REALITY TOGGLE (School vs real life) */
const REALITY: [string, string][] = [
  ['Find the value of x', 'Find why the invoice is ₹15,000 higher than the PO.'],
  ['Mitochondria is the powerhouse of the cell', 'Great — now try paying a supplier with that.'],
  ['Memorize 10 pages for a 3-hour exam', 'Read 1 line of a contract before signing.'],
  ['Show your working for partial marks', 'No paper trail? No payment.'],
];
function RealityToggle({ step }: { step: number }) {
  const [work, setWork] = useState(false);
  return (
    <>
      <div style={{ ...at(250, 140, 1100, 96), fontSize: fz(36) }} className="wg-toggle">
        <span className={work ? '' : 'on'}>What College Taught</span>
        <Hit onClick={() => setWork((v) => !v)} className={`wg-switch ${work ? 'right' : ''}`} label="Toggle: college or work">
          <i />
        </Hit>
        <span className={work ? 'on' : ''}>What Work Actually Asks</span>
      </div>
      {REALITY.map(([a, b], i) => (
        <div key={a} className={`wg-flip ${work ? 'flipped' : ''}`} style={{ ...at(i % 2 ? 820 : 80, i < 2 ? 270 : 515, 700, 215), transitionDelay: `${i * 90}ms` }}>
          <div className="wg-flip-inner" style={{ transitionDelay: `${i * 90}ms` }}>
            <div className="wg-face wg-college" style={{ fontSize: fz(40) }}>
              <small style={{ fontSize: fz(22) }}>COLLEGE</small>
              {a}
            </div>
            <div className="wg-face wg-back wg-work" style={{ fontSize: fz(38) }}>
              <small style={{ fontSize: fz(22) }}>WORK</small>
              {b}
            </div>
          </div>
        </div>
      ))}
      {step >= 1 && (
        <div className="wg-in wg-banner" style={{ ...at(140, 765, 1320, 90), fontSize: fz(36) }}>
          Nobody taught us this. Today: <b className="wg-r">Lesson 1 · RULES</b>&nbsp;and&nbsp;<b className="wg-b">Lesson 2 · RECORDS</b>
        </div>
      )}
    </>
  );
}

/* =========================================================== 2 · COURTROOM VERDICT (Quick check) */
export const CASES: { q: string; guilty: boolean; stamp: string; why: string }[] = [
  { q: 'An AI camera catches you at 70 km/h in a 50 zone. Your defence: “I didn’t see the sign.”', guilty: true, stamp: 'FINED', why: 'The sign was there. Your attention wasn’t. Not knowing is not a defence.' },
  { q: 'Your manager cuts ₹2,000 from your pay for leaving at 6 PM — under a “rule” that was never written down or shared.', guilty: false, stamp: 'CASE DISMISSED', why: 'An unpublished rule isn’t a rule. It’s a mood.' },
  { q: 'Riding pillion without a helmet: “I’m only going to the shop next door.”', guilty: true, stamp: 'FINED', why: 'The helmet law has no “short trip” discount.' },
  { q: 'A no-parking zone was notified last month and the board is up. You park there anyway: “It was fine last year.”', guilty: true, stamp: 'FINED', why: 'Rules change. A published change counts from day one.' },
];
function Verdict({ step }: { step: number }) {
  const c = CASES[Math.min(step, CASES.length - 1)];
  const [pick, setPick] = useState<boolean | null>(null);
  useEffect(() => setPick(null), [step]);
  const right = pick !== null && pick === c.guilty;
  return (
    <>
      <div className="wg-case wg-in" key={step} style={{ ...at(80, 150, 1440, 250), fontSize: fz(44) }}>
        <small style={{ fontSize: fz(24) }}>CASE {step + 1} OF {CASES.length}</small>
        {c.q}
      </div>
      <Hit onClick={() => setPick(true)} className={`wg-card wg-guilty ${pick === true ? 'picked' : ''}`} style={{ ...at(80, 440, 700, 230), fontSize: fz(52) }}>
        Enforceable
        <span style={{ fontSize: fz(30) }}>GUILTY</span>
      </Hit>
      <Hit onClick={() => setPick(false)} className={`wg-card wg-free ${pick === false ? 'picked' : ''}`} style={{ ...at(820, 440, 700, 230), fontSize: fz(52) }}>
        Invalid
        <span style={{ fontSize: fz(30) }}>NOT GUILTY</span>
      </Hit>
      {pick !== null && (
        <>
          <div key={`s${step}${String(pick)}`} style={{ ...at(800, 555, 0, 0) }}>
            <Stamp text={c.stamp} color={c.guilty ? '#d91c1c' : '#0b8a4c'} />
          </div>
          <div className="wg-in wg-why" style={{ ...at(80, 705, 1440, 150), fontSize: fz(36) }}>
            <b className={right ? 'wg-g' : 'wg-r'}>{right ? 'Correct.' : 'Overruled.'}</b> {c.why}
          </div>
        </>
      )}
    </>
  );
}

/* =========================================================== 3 · THE 3-WAY MATCH TRAP */
function MatchTrap() {
  const [res, setRes] = useState<'pay' | 'hold' | null>(null);
  const card = (x: number, code: string, name: string, l1: ReactNode, l2: ReactNode, cls: string) => (
    <div className={`wg-doc ${cls}`} style={{ ...at(x, 160, 440, 360) }}>
      <div style={{ fontSize: fz(64) }}>{code}</div>
      <div style={{ fontSize: fz(26), opacity: 0.8 }}>{name}</div>
      <div style={{ fontSize: fz(40), marginTop: '0.5em' }}>{l1}</div>
      <div style={{ fontSize: fz(32) }}>{l2}</div>
    </div>
  );
  return (
    <>
      {card(80, 'PO', 'Purchase Order', 'Ordered: 100', 'boxes', 'amber')}
      {card(580, 'GRN', 'Goods Receipt Note', <span className="wg-r">Received: 90 good</span>, <span className="wg-r">10 damaged ✗</span>, 'green')}
      {card(1080, 'PI', 'Purchase Invoice', <span className="wg-r">Billed: 100</span>, 'boxes', 'amber')}
      <Hit onClick={() => setRes('pay')} className="wg-btn wg-btn-red" style={{ ...at(260, 580, 500, 110), fontSize: fz(40) }}>
        Approve Payment
      </Hit>
      <Hit onClick={() => setRes('hold')} className="wg-btn wg-btn-green" style={{ ...at(840, 580, 500, 110), fontSize: fz(40) }}>
        Hold &amp; Flag
      </Hit>
      {res && (
        <>
          <div key={res} style={{ ...at(800, 430, 0, 0) }}>
            {res === 'pay' ? <Stamp text="CONGRATULATIONS: YOU JUST PAID FOR 10 BROKEN BOXES." color="#d91c1c" /> : <Stamp text="SAVED BY THE GRN." color="#0b8a4c" sub="Pay for 90. Ask for a credit note for 10." />}
          </div>
          <Hit onClick={() => setRes(null)} className="wg-btn wg-btn-ghost" style={{ ...at(700, 740, 200, 70), fontSize: fz(26) }}>
            Try again
          </Hit>
        </>
      )}
    </>
  );
}

/* =========================================================== 4 · FLIP THE DESK (reciprocal papers) */
const DESK: [string, string, string, string, string, string][] = [
  ['PR', 'Purchase Requisition', 'We need 200 hoodies', 'SE', 'Sales Enquiry', 'They ask for 200'],
  ['PQ', 'Purchase Quotation', 'Their price: ₹450', 'SQ', 'Sales Quotation', 'Our price: ₹450'],
  ['PO', 'Purchase Order', 'We order 200', 'SO', 'Sales Order', 'We confirm 200'],
  ['GRN', 'Goods Receipt Note', '190 good arrived', 'DO', 'Delivery Order', '200 sent out'],
  ['PI', 'Purchase Invoice', 'We owe ₹90,000', 'SI', 'Sales Invoice', 'We bill ₹90,000'],
  ['PV', 'Payment Voucher', 'We pay ₹85,500', 'RV', 'Receipt Voucher', 'We get ₹85,500'],
];
function FlipDesk() {
  const [seller, setSeller] = useState(false);
  return (
    <>
      <div className={`wg-desk-head ${seller ? 'seller' : ''}`} style={{ ...at(80, 150, 1440, 90), fontSize: fz(44) }}>
        {seller ? 'SELLER’s desk · ThreadWorks Printing' : 'BUYER’s desk · College Tech Fest'}
      </div>
      {DESK.map(([c1, n1, l1, c2, n2, l2], i) => (
        <div key={c1} className={`wg-flip ${seller ? 'flipped' : ''}`} style={{ ...at(80 + i * 245, 270, 225, 300) }}>
          <div className="wg-flip-inner" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="wg-face wg-paper amber">
              <b style={{ fontSize: fz(60) }}>{c1}</b>
              <span style={{ fontSize: fz(22) }}>{n1}</span>
              <em style={{ fontSize: fz(24) }}>{l1}</em>
            </div>
            <div className="wg-face wg-back wg-paper cyan">
              <b style={{ fontSize: fz(60) }}>{c2}</b>
              <span style={{ fontSize: fz(22) }}>{n2}</span>
              <em style={{ fontSize: fz(24) }}>{l2}</em>
            </div>
          </div>
        </div>
      ))}
      <Hit onClick={() => setSeller((v) => !v)} className="wg-btn wg-btn-dark" style={{ ...at(450, 610, 700, 100), fontSize: fz(38) }}>
        Flip Perspective: Buyer ⇄ Seller
      </Hit>
      <div className="wg-banner" style={{ ...at(140, 760, 1320, 90), fontSize: fz(36) }}>
        Same deal, two desks: <b>PI ₹90,000 = SI ₹90,000</b> — both books match ✓
      </div>
    </>
  );
}

/* =========================================================== 5 · CARDINALITY SANDBOX */
type Kind = '11' | '1n' | 'n1' | 'mn';
const TEAMS = ['Robotics', 'Dance', 'Music', 'Drama', 'Coding', 'Sports'];
const VENDORS = ['ThreadWorks', 'PrintKart', 'InkHouse', 'SoundPro', 'StageCraft', 'SnackBox'];
const SANDBOX: Record<Kind, { line: string; start: [number, number]; add: [string, number, number][]; max: [number, number] }> = {
  '11': { line: 'One PO → one exact delivery. Every bill line keeps a tag back to its own delivery line.', start: [1, 1], add: [['+ Add Order', 1, 1]], max: [6, 6] },
  '1n': { line: 'One event order → many delivery trucks. One order, split across deliveries.', start: [1, 2], add: [['+ Add Delivery', 0, 1]], max: [1, 7] },
  n1: { line: '30 daily tea-shop credit slips → 1 painful payment on salary day.', start: [4, 1], add: [['+ Add Slip', 1, 0], ['+ Add 5 Slips', 5, 0]], max: [30, 1] },
  mn: { line: 'Many fest teams × many vendors × many bills: every pair needs its own link.', start: [2, 2], add: [['+ Add Delivery', 1, 0], ['+ Add Bill', 0, 1]], max: [6, 6] },
};
function Sandbox({ kind }: { kind: Kind }) {
  const cfg = SANDBOX[kind];
  const [n, setN] = useState<[number, number]>(cfg.start);
  const VW = 1440;
  const VH = 470;
  const show = (count: number) => Math.min(count, 7);
  const ys = (count: number) => {
    const c = show(count);
    const gap = VH / c;
    return Array.from({ length: c }, (_, i) => gap * (i + 0.5));
  };
  const L = ys(n[0]);
  const Rr = ys(n[1]);
  const label = (side: 0 | 1, i: number, total: number): [string, string] => {
    if (side === 0 && kind === 'n1' && total > 7 && i === 6) return [`+ ${total - 6} more slips`, `Days 7–${total}`];
    if (kind === '11') return side ? [`Delivery ${i + 1}`, `matches PO ${i + 1}`] : [`PO ${i + 1}`, `${(i + 1) * 50} hoodies`];
    if (kind === '1n') return side ? [`Truck ${i + 1}`, 'part delivery'] : ['Event Order', '200 hoodies'];
    if (kind === 'n1') return side ? ['Salary day', `pay ${inr(n[0] * 60)}`] : [`Tea slip · Day ${i + 1}`, '₹60 on credit'];
    return side ? [`Bill ${i + 1}`, VENDORS[i % VENDORS.length]] : [`Delivery ${i + 1}`, `${TEAMS[i % TEAMS.length]} team`];
  };
  const edges: [number, number][] = [];
  L.forEach((_, i) =>
    Rr.forEach((__, j) => {
      if (kind === 'mn' || kind === '1n' || kind === 'n1' || i === j) edges.push([i, j]);
    }),
  );
  const links = kind === 'mn' ? n[0] * n[1] : kind === '11' ? n[0] : Math.max(n[0], n[1]);
  const NW = 360;
  const nh = (count: number) => Math.min(78, VH / show(count) - 10);
  const xl = 140;
  const xr = VW - 140 - NW;
  const node = (side: 0 | 1, i: number, y: number, total: number) => {
    const [t, sub] = label(side, i, total);
    const x = side ? xr : xl;
    const NH = nh(side ? n[1] : n[0]);
    return (
      <g key={`${side}-${i}`} className="wg-node">
        <rect x={x} y={y - NH / 2} width={NW} height={NH} rx={10} className={side ? 'r' : 'l'} />
        <text x={x + NW / 2} y={y - (NH > 60 ? 2 : -10)} textAnchor="middle" fontSize={NH > 60 ? 32 : 26}>
          {t}
        </text>
        {NH > 60 && (
          <text x={x + NW / 2} y={y + 28} textAnchor="middle" fontSize={22} className="sub">
            {sub}
          </text>
        )}
      </g>
    );
  };
  return (
    <>
      <div className="wg-line" style={{ ...at(80, 140, 1440, 70), fontSize: fz(34) }}>
        {cfg.line}
      </div>
      <svg viewBox={`0 0 ${VW} ${VH}`} className="wg-sandbox" style={{ ...at(80, 215, 1440, 470) }}>
        {edges.map(([i, j]) => {
          const y1 = L[i];
          const y2 = Rr[j];
          const x1 = xl + NW;
          const x2 = xr;
          return <path key={`${i}-${j}-${n[0]}-${n[1]}`} d={`M ${x1} ${y1} C ${x1 + 220} ${y1}, ${x2 - 220} ${y2}, ${x2 - 6} ${y2}`} className="wg-edge" pathLength={1} markerEnd="url(#wg-arrow)" />;
        })}
        <defs>
          <marker id="wg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#1554d1" />
          </marker>
        </defs>
        {L.map((y, i) => node(0, i, y, n[0]))}
        {Rr.map((y, i) => node(1, i, y, n[1]))}
      </svg>
      <div style={{ ...at(80, 720, 1440, 110) }} className="wg-row">
        {cfg.add.map(([t, dl, dr]) => (
          <Hit key={t} onClick={() => setN(([a, b]) => [Math.min(cfg.max[0], a + dl), Math.min(cfg.max[1], b + dr)])} className="wg-btn wg-btn-dark" style={{ fontSize: fz(34) }}>
            {t}
          </Hit>
        ))}
        <Hit onClick={() => setN(cfg.start)} className="wg-btn wg-btn-ghost" style={{ fontSize: fz(34) }}>
          Reset
        </Hit>
        <span className="wg-count" style={{ fontSize: fz(36) }}>
          {kind === 'n1' ? `${n[0]} slips → 1 payment of ${inr(n[0] * 60)}` : `${n[0]} × ${n[1]} → ${links} link${links > 1 ? 's' : ''}`}
        </span>
      </div>
    </>
  );
}

/* =========================================================== 6 · FIRST-DAY SURVIVAL CHEAT SHEET */
const CHEAT: [string, string, string][] = [
  ['Know the Written Rule', 'If it’s not written down, it doesn’t exist.', 'pink'],
  ['Never Skip the Paper Trail', 'Verbal promises disappear the moment money is involved.', 'cyan'],
  ['Count Before You Pay', 'The GRN is your shield. Never pay on blind trust.', 'amber'],
];
function CheatSheet({ step }: { step: number }) {
  // each "Next" flips the next card; a click flips any card by hand
  const [flip, setFlip] = useState<boolean[]>([false, false, false]);
  useEffect(() => setFlip(CHEAT.map((_, i) => i < step)), [step]);
  return (
    <>
      {CHEAT.map(([front, back, cls], i) => (
        <Hit key={front} onClick={() => setFlip((f) => f.map((v, k) => (k === i ? !v : v)))} className={`wg-flip wg-flipcard ${flip[i] ? 'flipped' : ''}`} style={{ ...at(80 + i * 490, 170, 460, 600) }} label={front}>
          <div className="wg-flip-inner">
            <div className={`wg-face wg-cheat ${cls}`}>
              <b style={{ fontSize: fz(120) }}>{i + 1}</b>
              <span style={{ fontSize: fz(48) }}>{front}</span>
              <i style={{ fontSize: fz(40) }}>↻</i>
            </div>
            <div className="wg-face wg-back wg-cheat dark">
              <small style={{ fontSize: fz(26) }}>{front}</small>
              <span style={{ fontSize: fz(46) }}>{back}</span>
            </div>
          </div>
        </Hit>
      ))}
    </>
  );
}

/* =========================================================== 7 · THE MIC-DROP FINALE */
function Finale({ step }: { step: number }) {
  return (
    <div className="wg-finale">
      <div className={`wg-punch ${step >= 1 ? 'up' : ''}`}>
        <p style={{ fontSize: fz(step >= 1 ? 40 : 84) }}>Nobody gets fired for forgetting trigonometry.</p>
        <p style={{ fontSize: fz(step >= 1 ? 40 : 84) }}>
          <mark>People get fired for paying without a GRN.</mark>
        </p>
      </div>
      {step >= 1 && (
        <div className="wg-callback wg-in">
          <small style={{ fontSize: fz(30) }}>SEMINAR</small>
          <p style={{ fontSize: fz(56) }}>
            What I Did Not Learn in School or College, <mark>but Wish I Had.</mark>
          </p>
          <p style={{ fontSize: fz(34), opacity: 0.85 }}>Know the RULES. Keep the RECORDS.</p>
          <h2 style={{ fontSize: fz(150) }}>Questions?</h2>
        </div>
      )}
    </div>
  );
}

export const WIDGETS: Record<string, (p: { step: number }) => ReactNode> = {
  reality: RealityToggle,
  verdict: Verdict,
  match: () => <MatchTrap />,
  desk: () => <FlipDesk />,
  'card-11': () => <Sandbox kind="11" />,
  'card-1n': () => <Sandbox kind="1n" />,
  'card-n1': () => <Sandbox kind="n1" />,
  'card-mn': () => <Sandbox kind="mn" />,
  cheat: CheatSheet,
  finale: Finale,
};
