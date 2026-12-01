// Topic 2: one continuous story across all 12 documents.
// The College Tech Fest orders 200 custom hoodies from a local printing vendor, ThreadWorks.
// Buyer (purchase papers) = amber · Seller (sales papers) = cyan.

import { B, F, G, K, O, R, arrow, bubble, ellipse, line, person, poly, rect, shop, text, title, type Board, type Item, type Step } from './kit';

function board(id: string, label: string, page: string, build: (st: (say: string, ...g: Item[][]) => void) => void): Board {
  const steps: Step[] = [];
  build((say, ...g) => steps.push({ say, items: g.flat() }));
  return { id, label, page, steps };
}

/** split a sentence into lines of at most n characters */
function wrap(s: string, n: number): string[] {
  const out: string[] = [];
  let cur = '';
  for (const w of s.split(' ')) {
    if (cur && (cur + ' ' + w).length > n) {
      out.push(cur);
      cur = w;
    } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  return out;
}

/* ---------- small drawings ---------- */
function hoodie(cx: number, by: number, s = 1, fill: string = F.amber): Item[] {
  const X = (v: number) => cx + v * s;
  const Y = (v: number) => by + v * s;
  return [
    ...poly(
      [
        [X(-62), Y(-150)],
        [X(-112), Y(-58)],
        [X(-86), Y(-42)],
        [X(-58), Y(-92)],
      ],
      { fill },
    ),
    ...poly(
      [
        [X(62), Y(-150)],
        [X(112), Y(-58)],
        [X(86), Y(-42)],
        [X(58), Y(-92)],
      ],
      { fill },
    ),
    ...poly(
      [
        [X(-62), Y(-150)],
        [X(62), Y(-150)],
        [X(70), Y(0)],
        [X(-70), Y(0)],
      ],
      { fill },
    ),
    ...ellipse(cx, Y(-158), 96 * s, 46 * s, { fill }),
    ...rect(X(-40), Y(-58), 80 * s, 38 * s, { fill: F.white, w: 3 }),
    ...text(cx, Y(-90), 'FEST', { size: 24 * s, anchor: 'middle' }),
  ];
}
function box(x: number, y: number, w: number, h: number, crushed = false): Item[] {
  return [
    ...rect(x, y, w, h, { fill: crushed ? '#ffb3b3' : '#e8c08f', w: 3 }),
    ...line(x + w / 2, y, x + w / 2, y + h * 0.4, { w: 3, color: '#8a5a2b' }),
    ...(crushed ? [...line(x + 12, y + 10, x + w - 12, y + h - 10, { color: R, w: 6 }), ...line(x + w - 12, y + 10, x + 12, y + h - 10, { color: R, w: 6 })] : []),
  ];
}
function college(cx: number, by: number, s = 1): Item[] {
  const X = (v: number) => cx + v * s;
  const Y = (v: number) => by + v * s;
  return [
    ...rect(X(-140), Y(-170), 280 * s, 170 * s, { fill: '#f1f3f5' }),
    ...poly(
      [
        [X(-160), Y(-168)],
        [cx, Y(-250)],
        [X(160), Y(-168)],
      ],
      { fill: F.amber },
    ),
    ...[-90, -30, 30, 90].flatMap((v) => line(X(v), Y(-150), X(v), Y(-10), { w: 6 })),
    ...rect(X(-110), Y(-215), 220 * s, 40 * s, { fill: F.white, w: 3 }),
    ...text(cx, Y(-186), 'TECH FEST', { size: 24 * s, color: R, anchor: 'middle' }),
  ];
}
function bill(cx: number, by: number, amount: string, sub: string): Item[] {
  return [
    ...rect(cx - 130, by - 330, 260, 330, { fill: F.white }),
    ...text(cx, by - 280, 'BILL', { size: 38, color: R, anchor: 'middle' }),
    ...text(cx, by - 238, 'No. TW-101', { size: 24, anchor: 'middle' }),
    ...[0, 1].flatMap((k) => line(cx - 95, by - 205 + k * 30, cx + 95, by - 205 + k * 30, { w: 3, color: '#7a8594' })),
    ...text(cx, by - 110, sub, { size: 28, anchor: 'middle' }),
    ...text(cx, by - 50, amount, { size: 42, anchor: 'middle' }),
  ];
}
function laptop(cx: number, by: number, l1: string, amount: string, l3: string, l3color = K): Item[] {
  return [
    ...rect(cx - 200, by - 360, 400, 260, { fill: F.sky }),
    ...text(cx, by - 300, l1, { size: 28, color: G, anchor: 'middle' }),
    ...text(cx, by - 220, amount, { size: 58, anchor: 'middle' }),
    ...text(cx, by - 160, l3, { size: 24, color: l3color, anchor: 'middle' }),
    ...poly(
      [
        [cx - 230, by - 100],
        [cx + 230, by - 100],
        [cx + 260, by - 60],
        [cx - 260, by - 60],
      ],
      { fill: F.grey },
    ),
  ];
}

/* =========================================================== THE STORIES (one board per paper) */
// Left: the scene. Right: the paper that gets written. Then the lesson, and a reality check.

const GROUND = 740;
const arjun = (cx: number) => person(cx, GROUND, 0.95, F.amber); // fest coordinator (buyer)
const meera = (cx: number) => [...person(cx, GROUND, 0.95, F.cyan), ...rect(cx - 130, 650, 260, 92, { fill: F.brown })]; // ThreadWorks (seller)
const say = (x: number, y: number, w: number, tx: number, str: string, size = 32): Item[] => [
  ...bubble(x, y, w, 96, tx, 500),
  ...text(x + w / 2, y + 62, str, { size, anchor: 'middle' }),
];

type Story = {
  code: string;
  full: string;
  time: string;
  intro: string;
  sceneSay: string;
  scene: Item[];
  rows: string[];
  paperSay: string;
  lesson: string;
  lessonSay: string;
  quip: string;
};

function storyBoards(prefix: string, page: string, side: 'buyer' | 'seller', list: Story[]): Board[] {
  const fill = side === 'buyer' ? F.amber : F.cyan;
  const ink = side === 'buyer' ? O : B;
  const who = side === 'buyer' ? 'Written by: Arjun (College Tech Fest)' : 'Written by: Meera (ThreadWorks)';
  return list.map((s, k) =>
    board(`${prefix}-${s.code.toLowerCase()}`, `${page} ${k + 1}: ${s.code}`, page, (st) => {
      st(s.intro, title(`${k + 1}. ${s.code} — ${s.full}`, page), text(70, 190, s.time, { size: 32, color: ink }), line(60, GROUND + 2, 920, GROUND + 2, { w: 4, color: '#5f6b7a' }));
      st(s.sceneSay, s.scene);
      st(
        s.paperSay,
        rect(960, 150, 580, 440, { fill: F.paper }),
        rect(960, 150, 580, 84, { fill }),
        text(990, 205, `${s.code} · ${s.full}`, { size: 34 }),
        ...s.rows.map((r, i) => text(990, 290 + i * 58, r, { size: 31 })),
        text(990, 560, who, { size: 26, color: ink }),
      );
      st(s.lessonSay, rect(960, 618, 580, 82, { fill: F.yellow }), text(1250, 672, s.lesson, { size: 34, anchor: 'middle' }));
      st(
        `Reality check: ${s.quip}`,
        rect(960, 722, 580, 150, { fill: F.white, w: 4 }),
        text(985, 756, 'REALITY CHECK', { size: 22, color: R }),
        ...wrap(s.quip, 40).map((l, i) => text(985, 794 + i * 32, l, { size: 26 })),
      );
    }),
  );
}

/* ---------- the buying story: the College Tech Fest ---------- */
const BUY_STORY = storyBoards('buy', 'Buying story', 'buyer', [
  {
    code: 'PR',
    full: 'Purchase Requisition',
    time: 'Week 1 · Fest committee room',
    intro: 'The buying story, step 1 of 6. The College Tech Fest needs 200 custom hoodies.',
    sceneSay: 'The committee wants 200 hoodies with the fest logo. Arjun, the coordinator, can’t just buy them. He has to ask first.',
    scene: [...arjun(200), ...say(90, 220, 600, 230, 'We need 200 fest hoodies!', 34), ...hoodie(600, GROUND, 1.35), ...text(800, 560, '× 200', { size: 60, color: O, anchor: 'middle' })],
    rows: ['Item: Custom hoodie (logo)', 'Quantity: 200', 'Needed by: 15 March', 'Signed: HOD, Dean, Treasurer'],
    paperSay: 'Arjun writes a Purchase Requisition: 200 hoodies, needed by 15 March — and collects three signatures.',
    lesson: 'PR = we NEED something',
    lessonSay: 'A PR only says “we need this”. Nothing has been ordered yet.',
    quip: 'The corporate version of asking your parents for money, except with three approval signatures.',
  },
  {
    code: 'PQ',
    full: 'Purchase Quotation',
    time: 'Week 1 · Comparing vendors',
    intro: 'Step 2 of 6. Before buying anything, the committee asks three printing vendors for a price.',
    sceneSay: 'Three quotes come back: PrintKart ₹480, ThreadWorks ₹450, InkHouse ₹520 per hoodie.',
    scene: [
      ...(
        [
          ['PrintKart', '₹480', F.white],
          ['ThreadWorks', '₹450', F.green],
          ['InkHouse', '₹520', F.white],
        ] as const
      ).flatMap(([n, p, f], i) => {
        const x = 80 + i * 285;
        return [...rect(x, 300, 260, 260, { fill: f }), ...text(x + 130, 362, n, { size: 32, anchor: 'middle' }), ...text(x + 130, 460, p, { size: 60, anchor: 'middle' }), ...text(x + 130, 510, 'per hoodie', { size: 24, anchor: 'middle' })];
      }),
      ...text(495, 640, 'ThreadWorks is cheapest ✓', { size: 36, color: G, anchor: 'middle' }),
    ],
    rows: ['PrintKart: ₹480 each', 'ThreadWorks: ₹450 each ✓', 'InkHouse: ₹520 each', 'Chosen: ThreadWorks'],
    paperSay: 'Each price is recorded as a Purchase Quotation, so the choice can be explained later.',
    lesson: 'PQ = the PRICE we are offered',
    lessonSay: 'A PQ records a vendor’s price. It is a comparison, not a commitment.',
    quip: 'Three quotes, because “my cousin knows a guy” is not a procurement policy.',
  },
  {
    code: 'PO',
    full: 'Purchase Order',
    time: 'Week 2 · Deal locked',
    intro: 'Step 3 of 6. The committee picks ThreadWorks and locks the rate.',
    sceneSay: 'Arjun sends the order: 200 hoodies at ₹450 each, delivered to the college gate by 15 March.',
    scene: [
      ...college(220, GROUND, 0.85),
      ...shop(720, GROUND, 0.85),
      ...arrow(
        [
          [380, 600],
          [570, 600],
        ],
        { color: O, w: 7 },
      ),
      ...text(475, 570, '200 @ ₹450', { size: 30, color: O, anchor: 'middle' }),
      ...text(220, 800, 'College', { size: 32, color: O, anchor: 'middle' }),
      ...text(720, 800, 'ThreadWorks', { size: 32, color: B, anchor: 'middle' }),
    ],
    rows: ['To: ThreadWorks Printing', 'Hoodies × 200 @ ₹450', 'Total: ₹90,000', 'Deliver: college gate, 15 Mar'],
    paperSay: 'The Purchase Order fixes the item, the quantity, the price and the delivery date.',
    lesson: 'PO = our ORDER: please send',
    lessonSay: 'A PO is a promise to buy at that price. Now it is official.',
    quip: 'The exact moment “let’s see” becomes “we owe you money”.',
  },
  {
    code: 'GRN',
    full: 'Goods Receipt Note',
    time: '15 March · College gate',
    intro: 'Step 4 of 6. Delivery day: 20 boxes arrive at the college gate.',
    sceneSay: 'Arjun counts every box before signing: 19 boxes are fine, 1 box is crushed — 10 hoodies damaged.',
    scene: [
      ...arjun(190),
      ...rect(235, 600, 56, 74, { fill: F.white, w: 3 }),
      ...text(610, 420, '20 boxes — count every one', { size: 32, anchor: 'middle' }),
      ...Array.from({ length: 20 }, (_, i) => box(380 + (i % 5) * 92, 460 + Math.floor(i / 5) * 70, 84, 62, i === 8)).flat(),
      ...text(490, 800, '19 good ✓   1 crushed ✗ (10 hoodies)', { size: 32, anchor: 'middle' }),
    ],
    rows: ['Received: 20 boxes (200)', 'Good: 190 hoodies ✓', 'Damaged: 10 hoodies ✗', 'Against: our PO'],
    paperSay: 'The Goods Receipt Note records what REALLY arrived: 190 good, 10 damaged.',
    lesson: 'GRN = what we really RECEIVED',
    lessonSay: 'The GRN is the college’s proof of what came through the gate.',
    quip: 'Trust everyone. Still count the boxes. “Trust me, all 200 are inside” is not a legal defense.',
  },
  {
    code: 'PI',
    full: 'Purchase Invoice',
    time: '16 March · Accounts desk',
    intro: 'Step 5 of 6. The vendor’s bill arrives.',
    sceneSay: 'ThreadWorks bills for all 200 hoodies: ₹90,000. But the GRN says only 190 were good.',
    scene: [...bill(260, 720, '₹90,000', '200 × ₹450'), ...arjun(700), ...say(430, 220, 480, 690, 'Billed 200? Only 190 arrived.', 30)],
    rows: ['From: ThreadWorks Printing', 'Their bill no.: TW-101', 'Hoodies × 200 @ ₹450', 'Total: ₹90,000'],
    paperSay: 'The Purchase Invoice records the vendor’s bill exactly as it came: ₹90,000.',
    lesson: 'PI = the BILL we are asked to pay',
    lessonSay: 'A PI says what the vendor wants. The GRN says what we actually got.',
    quip: 'The bill says 200. The GRN says 190. Guess which one the vendor hopes you read.',
  },
  {
    code: 'PV',
    full: 'Payment Voucher',
    time: '20 March · Bank transfer',
    intro: 'Step 6 of 6. Time to pay — only for what actually arrived.',
    sceneSay: 'The college pays ₹85,500 for the 190 good hoodies by bank transfer. The 10 damaged ones go back.',
    scene: [...laptop(310, 720, 'Transfer successful ✓', '₹85,500', 'to ThreadWorks · UTR saved'), ...arjun(760), ...say(470, 220, 430, 760, 'Paid for 190. Proof saved.', 30)],
    rows: ['Paid to: ThreadWorks', 'Amount: ₹85,500 (190 × ₹450)', 'Mode: bank transfer', 'For bill no.: TW-101'],
    paperSay: 'The Payment Voucher records the money going out: how much, to whom, how, and for which bill.',
    lesson: 'PV = proof that we PAID',
    lessonSay: 'The PV closes the loop: need, price, order, receipt, bill — paid.',
    quip: 'The only document the vendor actually cares about.',
  },
]);

/* ---------- the selling story: ThreadWorks, the same deal from the other desk ---------- */
const SELL_STORY = storyBoards('sell', 'Selling story', 'seller', [
  {
    code: 'SE',
    full: 'Sales Enquiry',
    time: 'Week 1 · ThreadWorks shop',
    intro: 'The selling story, step 1 of 6. The same deal — now from the vendor’s desk.',
    sceneSay: 'A message from the college late at night: can you print 200 hoodies with our logo by 15 March?',
    scene: [
      ...meera(200),
      ...say(330, 220, 570, 230, 'Can you print 200 logo hoodies?', 30),
      ...rect(600, 400, 170, 290, { fill: '#343a40' }),
      ...rect(615, 420, 140, 230, { fill: F.sky, w: 3 }),
      ...text(685, 500, '11:47', { size: 40, color: B, anchor: 'middle' }),
      ...text(685, 545, 'PM', { size: 30, color: B, anchor: 'middle' }),
    ],
    rows: ['Customer: College Tech Fest', 'Asks for: 200 logo hoodies', 'Needed by: 15 March', 'Came in: WhatsApp, 11:47 PM'],
    paperSay: 'Meera logs a Sales Enquiry: who asked, for what, and by when.',
    lesson: 'SE = a customer ASKS',
    lessonSay: 'An enquiry is a lead. Logged, it becomes a sale; forgotten, it becomes a competitor’s sale.',
    quip: 'A WhatsApp message at 11:47 PM is still a sales enquiry. Log it.',
  },
  {
    code: 'SQ',
    full: 'Sales Quotation',
    time: 'Week 1 · Pricing',
    intro: 'Step 2 of 6. Meera works out her price.',
    sceneSay: 'Fabric ₹260, printing ₹120, margin ₹70 — so ₹450 per hoodie, ₹90,000 for 200.',
    scene: [
      ...meera(200),
      ...rect(420, 290, 460, 380, { fill: F.paper }),
      ...text(450, 360, 'Fabric  ₹260', { size: 36 }),
      ...text(450, 420, 'Printing  ₹120', { size: 36 }),
      ...text(450, 480, 'Margin  ₹70', { size: 36 }),
      ...line(440, 505, 860, 505, { w: 4 }),
      ...text(450, 565, '= ₹450 each', { size: 42 }),
      ...text(450, 625, '× 200 = ₹90,000', { size: 32, color: B }),
    ],
    rows: ['To: College Tech Fest', 'Hoodie × 200 @ ₹450', 'Total: ₹90,000', 'Valid: 7 days'],
    paperSay: 'The Sales Quotation is ThreadWorks’ written price — the same paper the college files as its PQ.',
    lesson: 'SQ = we GIVE our price',
    lessonSay: 'A written quote protects both sides from “but you said…”.',
    quip: 'Write the price down. “I told you on the phone” has never won an argument.',
  },
  {
    code: 'SO',
    full: 'Sales Order',
    time: 'Week 2 · Order confirmed',
    intro: 'Step 3 of 6. The college’s PO arrives.',
    sceneSay: 'Meera turns the college’s PO into a Sales Order and books the printing machine for the job.',
    scene: [
      ...meera(200),
      ...rect(450, 430, 380, 250, { fill: F.grey }),
      ...rect(500, 400, 280, 40, { fill: F.white, w: 3 }),
      ...text(640, 575, 'PRINTER', { size: 38, anchor: 'middle' }),
      ...rect(540, 290, 340, 76, { fill: F.yellow }),
      ...text(710, 340, 'BOOKED: 15 MAR', { size: 32, anchor: 'middle' }),
    ],
    rows: ['Customer: College Tech Fest', 'Against: their PO', 'Hoodie × 200 @ ₹450', 'Deliver: 15 March'],
    paperSay: 'The Sales Order is the vendor’s copy of the deal — linked to the customer’s PO.',
    lesson: 'SO = the customer CONFIRMS',
    lessonSay: 'From here, the vendor plans stock, machines and people around this order.',
    quip: 'The order is confirmed. The panic is now officially scheduled.',
  },
  {
    code: 'DO',
    full: 'Delivery Order',
    time: '15 March · Dispatch',
    intro: 'Step 4 of 6. Delivery day, from the vendor’s side.',
    sceneSay: 'Twenty boxes leave on the delivery van. ThreadWorks’ stock goes down by 200 hoodies.',
    scene: [
      ...person(170, GROUND, 0.95, F.cyan),
      ...rect(330, 520, 380, 170, { fill: F.cyan }),
      ...rect(710, 580, 140, 110, { fill: F.cyan }),
      ...rect(740, 600, 80, 50, { fill: F.sky, w: 3 }),
      ...ellipse(430, 700, 64, 64, { fill: K }),
      ...ellipse(770, 700, 64, 64, { fill: K }),
      ...text(520, 615, 'ThreadWorks', { size: 34, anchor: 'middle' }),
      ...text(590, 470, '20 boxes → college gate', { size: 32, color: B, anchor: 'middle' }),
    ],
    rows: ['To: College Tech Fest', 'Boxes: 20 (200 hoodies)', 'Against: our SO', 'Stock: −200 hoodies'],
    paperSay: 'The Delivery Order records goods leaving the shop — the vendor’s side of the college’s GRN.',
    lesson: 'DO = goods LEAVE the shop',
    lessonSay: 'The DO is the vendor’s proof of what it sent out.',
    quip: 'Every box that leaves the shop is either on paper or gone forever.',
  },
  {
    code: 'SI',
    full: 'Sales Invoice',
    time: '16 March · Billing',
    intro: 'Step 5 of 6. ThreadWorks sends its bill.',
    sceneSay: 'Meera bills the college for all 200 hoodies: ₹90,000.',
    scene: [
      ...bill(260, 720, '₹90,000', '200 × ₹450'),
      ...arrow(
        [
          [420, 560],
          [560, 560],
        ],
        { color: B, w: 7 },
      ),
      ...meera(720),
      ...say(430, 220, 470, 710, 'Bill TW-101 sent: ₹90,000', 30),
    ],
    rows: ['Bill no.: TW-101', 'To: College Tech Fest', 'Hoodie × 200 @ ₹450', 'Total: ₹90,000'],
    paperSay: 'The Sales Invoice is the very same bill the college records as its Purchase Invoice.',
    lesson: 'SI = we SEND the bill',
    lessonSay: 'One bill, two books: SI at the vendor, PI at the college.',
    quip: 'Sending the bill takes a minute. Getting it paid is a separate sport.',
  },
  {
    code: 'RV',
    full: 'Receipt Voucher',
    time: '20 March · Money in',
    intro: 'Step 6 of 6. The money arrives — mostly.',
    sceneSay: '₹85,500 arrives: ₹4,500 short. The college paid only for the 190 good hoodies.',
    scene: [...laptop(310, 720, 'Payment received', '₹85,500', '₹4,500 short — 10 damaged', R), ...meera(760), ...say(480, 220, 420, 760, 'Credit note for 10.', 30)],
    rows: ['From: College Tech Fest', 'Amount: ₹85,500', 'Short: ₹4,500 (10 damaged)', 'Next: credit note for 10'],
    paperSay: 'The Receipt Voucher records the money that actually came in — and flags the difference.',
    lesson: 'RV = proof we GOT the money',
    lessonSay: 'RV matches PV: ₹85,500 left the college, ₹85,500 reached the vendor.',
    quip: '₹4,500 short. The college’s GRN just paid for itself.',
  },
]);

/* =========================================================== CYCLE AT A GLANCE (one page, drawn once) */
const LOOP: [number, number][] = [
  [800, 195],
  [1290, 350],
  [1290, 650],
  [800, 805],
  [310, 650],
  [310, 350],
];
const LINKS: [[number, number], [number, number]][] = [
  [[970, 215], [1180, 295]],
  [[1290, 404], [1290, 596]],
  [[1180, 705], [970, 785]],
  [[630, 785], [420, 705]],
  [[310, 596], [310, 404]],
  [[420, 295], [630, 215]],
];
function cycleBoard(id: string, label: string, side: 'buyer' | 'seller', papers: [string, string][], say: string): Board {
  const fill = side === 'buyer' ? F.amber : F.cyan;
  const ink = side === 'buyer' ? O : B;
  return board(id, label, 'Book p.6', (st) => {
    st(
      say,
      title(side === 'buyer' ? 'Purchase cycle — the college BUYS' : 'Sales cycle — the vendor SELLS', 'Book p.6', 70, 92, 1060),
      ...LINKS.map(([a, b], i) => arrow([a, b], { color: i === 5 ? G : ink, w: 6, dash: i === 5 })),
      ...papers.map(([code, full], i) => {
        const [x, y] = LOOP[i];
        return [...rect(x - 165, y - 50, 330, 100, { fill }), ...text(x, y - 4, `${i + 1}. ${code}`, { size: 42, anchor: 'middle' }), ...text(x, y + 34, full, { size: 26, anchor: 'middle' })];
      }),
      side === 'buyer' ? college(800, 480, 0.8) : shop(800, 480, 0.8),
      text(800, 552, side === 'buyer' ? 'COLLEGE buys' : 'THREADWORKS sells', { size: 44, color: ink, anchor: 'middle' }),
      text(800, 602, '200 hoodies · ₹90,000', { size: 34, anchor: 'middle' }),
      text(470, 232, 'next order', { size: 26, color: G, anchor: 'middle' }),
    );
  });
}
const BUY_CYCLE = cycleBoard(
  'buy-cycle',
  'Purchase cycle (all 6 papers)',
  'buyer',
  [
    ['PR', 'Purchase Requisition'],
    ['PQ', 'Purchase Quotation'],
    ['PO', 'Purchase Order'],
    ['GRN', 'Goods Receipt Note'],
    ['PI', 'Purchase Invoice'],
    ['PV', 'Payment Voucher'],
  ],
  'The whole PURCHASE cycle on one page: need, price, order, receive, bill, pay. Six papers for one batch of hoodies — and that is the short version.',
);
const SELL_CYCLE = cycleBoard(
  'sell-cycle',
  'Sales cycle (all 6 papers)',
  'seller',
  [
    ['SE', 'Sales Enquiry'],
    ['SQ', 'Sales Quotation'],
    ['SO', 'Sales Order'],
    ['DO', 'Delivery Order'],
    ['SI', 'Sales Invoice'],
    ['RV', 'Receipt Voucher'],
  ],
  'The whole SALES cycle on one page: question, price, order, deliver, bill, collect. Now let us put both desks side by side.',
);

/* =========================================================== YOUR TURN: THE 3-WAY MATCH TRAP (interactive) */
const MATCH: Board = {
  ...board('match-trap', 'Your turn: the 3-way match trap', 'Book p.6', (st) => {
    st(
      'Your turn. A second fest delivery lands on your desk: 100 boxes of merchandise. Your teammate wants to approve the bill right now. Look at the three papers. Approve — or hold?',
      title('Your turn: the 3-way match trap', 'Book p.6', 70, 92, 940),
    );
  }),
  widget: 'match',
};

export const CYCLE_BOARDS = { BUY_STORY, SELL_STORY, BUY_CYCLE, SELL_CYCLE, MATCH };
