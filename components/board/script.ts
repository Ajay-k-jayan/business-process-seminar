// The whole seminar as whiteboard boards.
// Each step = what the marker draws next + the subtitle. tip(...) adds a hover explanation to a drawing.

import {
  B,
  F,
  G,
  K,
  O,
  P,
  R,
  arrow,
  bag,
  det,
  ellipse,
  path,
  scooter,
  shop,
  shadow,
  chip,
  cross,
  dashed,
  doc,
  hl,
  house,
  line,
  lock,
  luggage,
  panel,
  poly,
  rect,
  text,
  tick,
  tip,
  info,
  type Tip,
  title,
  type Board,
  type Item,
  type Step,
} from './kit';
import { CYCLE_BOARDS } from './cycles';
import { LAW_BOARDS } from './law';

function board(id: string, label: string, page: string, build: (st: (say: string, ...g: Item[][]) => void) => void): Board {
  const steps: Step[] = [];
  build((say, ...g) => steps.push({ say, items: g.flat() }));
  return { id, label, page, steps };
}

/* =========================================================== 0 · TOPIC 2 COVER */
/* ---------- two hero doodles for the title: what school gave us, and what work asks for ---------- */
/** a stack of school books with a graduation cap on top, bottom centre (cx, by) */
function schoolDoodle(cx: number, by: number): Item[] {
  return [
    ...det(shadow(cx, by, 280)),
    ...rect(cx - 110, by - 40, 220, 40, { fill: F.blue }),
    ...rect(cx - 96, by - 80, 200, 40, { fill: F.green }),
    ...rect(cx - 120, by - 120, 210, 40, { fill: '#ff8787' }),
    ...path(`M ${cx - 66} ${by - 156} L ${cx - 66} ${by - 132} Q ${cx} ${by - 116} ${cx + 66} ${by - 132} L ${cx + 66} ${by - 156} Z`, { fill: '#2d333b' }),
    ...poly(
      [
        [cx - 124, by - 168],
        [cx, by - 206],
        [cx + 124, by - 168],
        [cx, by - 132],
      ],
      { fill: '#2d333b' },
    ),
    ...det(
      line(cx + 70, by - 30, cx + 100, by - 30, { w: 3, color: F.white }),
      line(cx + 64, by - 70, cx + 94, by - 70, { w: 3, color: F.white }),
      line(cx + 50, by - 110, cx + 80, by - 110, { w: 3, color: F.white }),
      line(cx - 84, by - 40, cx - 84, by, { w: 3 }),
      line(cx - 70, by - 80, cx - 70, by - 40, { w: 3 }),
      line(cx - 94, by - 120, cx - 94, by - 80, { w: 3 }),
      path(`M ${cx} ${by - 168} L ${cx + 92} ${by - 160} L ${cx + 94} ${by - 126}`, { w: 5, color: '#f0b400' }),
      ellipse(cx + 94, by - 118, 16, 22, { fill: F.yellow, w: 3 }),
    ),
    ...text(cx, by + 50, 'SCHOOL', { size: 34, color: B, anchor: 'middle' }),
  ];
}
/** a work briefcase with papers and a rupee coin, bottom centre (cx, by) */
function workDoodle(cx: number, by: number): Item[] {
  return [
    ...det(shadow(cx, by, 300)),
    ...det(
      rect(cx - 108, by - 182, 62, 52, { fill: F.white, w: 3 }),
      rect(cx + 48, by - 188, 62, 58, { fill: F.paper, w: 3 }),
      ...[0, 1].map((k) => line(cx - 98, by - 168 + k * 14, cx - 58, by - 168 + k * 14, { w: 2, color: '#7a8594' })),
      ...[0, 1].map((k) => line(cx + 58, by - 172 + k * 14, cx + 98, by - 172 + k * 14, { w: 2, color: '#7a8594' })),
    ),
    ...path(`M ${cx - 40} ${by - 130} L ${cx - 40} ${by - 160} Q ${cx - 40} ${by - 172} ${cx - 28} ${by - 172} L ${cx + 28} ${by - 172} Q ${cx + 40} ${by - 172} ${cx + 40} ${by - 160} L ${cx + 40} ${by - 130}`, { w: 8 }),
    ...rect(cx - 120, by - 130, 240, 130, { fill: F.brown }),
    ...det(
      line(cx - 120, by - 92, cx + 120, by - 92, { w: 4, color: '#8a5a2b' }),
      rect(cx - 16, by - 102, 32, 22, { fill: F.yellow, w: 3 }),
      ellipse(cx + 158, by - 30, 56, 56, { fill: F.yellow, w: 4, color: '#c99a00' }),
      text(cx + 158, by - 17, '₹', { size: 36, color: '#8a6a00', anchor: 'middle' }),
    ),
    ...text(cx, by + 50, 'REAL LIFE', { size: 34, color: R, anchor: 'middle' }),
  ];
}

/* =========================================================== WELCOME: the seminar title */
const welcome = board('welcome', 'Seminar title', 'Welcome', (st) => {
  st(
    'Welcome! Today’s seminar: What I did not learn in school or college — but wish I had.',
    text(800, 120, 'SEMINAR', { size: 38, color: R, anchor: 'middle' }),
    text(800, 240, 'What I Did Not Learn', { size: 96, anchor: 'middle' }),
    text(800, 350, 'in School or College,', { size: 96, anchor: 'middle' }),
    hl(410, 385, 780, 105, F.yellow),
    text(800, 465, 'but Wish I Had.', { size: 96, anchor: 'middle' }),
    schoolDoodle(215, 430),
    workDoodle(1370, 430),
    arrow([[215, 505], [800, 590], [1370, 505]], { color: P, w: 5, dash: true }),
  );
  st(
    'Think for a moment: what did school or college NOT teach you — something you needed later in life?',
    text(800, 640, 'What did school NOT teach YOU?', { size: 60, color: B, anchor: 'middle' }),
    text(800, 720, 'Think about it for a moment…', { size: 36, color: '#5f6b7a', anchor: 'middle' }),
  );
  st(
    'Here are my two: nobody taught me the RULES we must follow, or the RECORDS that move money and goods. That is today: Lesson 1, RULES. Lesson 2, RECORDS.',
    text(770, 830, 'Lesson 1 · RULES', { size: 52, color: R, anchor: 'end' }),
    text(800, 830, '+', { size: 52, anchor: 'middle' }),
    text(830, 830, 'Lesson 2 · RECORDS', { size: 52, color: B }),
  );
});
welcome.topic = 0;

/* =========================================================== THE END: any questions? */
const finale: Board = {
  ...board('finale', 'Any questions?', 'Wrap-up', (st) => {
    st('That is what I did not learn in school or college — but wish I had. Any questions?');
  }),
  widget: 'finale',
  topic: 3,
};

const cover = board('erp-cover', 'Topic 2: Business Process', 'Topic 2', (st) => {
  st(
    'Topic 2 — lesson two, the RECORDS. Road laws prevent chaos on the street; business documents prevent chaos when money and goods move. Business Process: how FactsERP records every step of buying and selling as papers, called documents.',
    rect(550, 70, 500, 76, { fill: F.blue, color: B }),
    text(800, 125, 'TOPIC 2 · RECORDS', { size: 46, color: B, anchor: 'middle' }),
    hl(800 - 16 * 29 - 36, 180, 16 * 58 + 72, 128),
    text(800, 278, 'Business Process', { size: 110, anchor: 'middle' }),
    text(800, 372, 'FactsERP · Book 2 · Documents, the building blocks', { size: 38, color: B, anchor: 'middle' }),
    line(120, 812, 1480, 812, { w: 5, color: '#5f6b7a' }),
    det(...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => line(170 + i * 150, 842, 230 + i * 150, 842, { w: 5, color: '#c8cfd8' }))),
    house(330, 810, 0.9),
    shop(1270, 810, 0.9),
    scooter(800, 810, 1),
    bag(734, 690, 0.5),
    arrow([[470, 560], [800, 460], [1120, 590]], { color: P, w: 5, both: true, dash: true }),
    text(800, 492, 'one bag of rice · ₹350 · 12 papers', { size: 32, color: P, anchor: 'middle' }),
  );
});

/* =========================================================== 1 · INTRO */

/* =========================================================== 2 · EVERYTHING IS A DOCUMENT (p.3) */

/* =========================================================== 3 · MOULD → BRICKS (p.4) */
const mould = board('mould', 'Mould → Bricks', 'Book p.4', (st) => {
  st('Book page 4: Source Documents and Documents. Let’s start with bricks.', title('Mould → Bricks', 'Book p.4'));
  st(
    'A brick-maker makes ONE wooden mould…',
    tip(
      'Mould = Source Document',
      'A blank template built once by the software team. In FactsERP this is the Source Document Master.',
      rect(110, 160, 280, 130, { fill: F.brown }),
      rect(130, 180, 110, 90, { fill: '#7a4a24' }),
      rect(260, 180, 110, 90, { fill: '#7a4a24' }),
      text(250, 340, 'MOULD', { size: 44, anchor: 'middle' }),
      text(250, 385, '= Source Document', { size: 32, color: B, anchor: 'middle' }),
    ),
  );
  st(
    '…and stamps out many bricks from it, every day.',
    arrow([
      [400, 225],
      [540, 225],
    ]),
    tip(
      'Bricks = Documents',
      'Real papers made from the template every day. In FactsERP they are set up in the Document Master.',
      rect(560, 180, 110, 64, { fill: '#e8705a' }),
      rect(690, 180, 110, 64, { fill: '#e8705a' }),
      rect(820, 180, 110, 64, { fill: '#e8705a' }),
      rect(625, 256, 110, 64, { fill: '#e8705a' }),
      rect(755, 256, 110, 64, { fill: '#e8705a' }),
      text(745, 375, 'BRICKS = Documents', { size: 40, color: R, anchor: 'middle' }),
    ),
  );
  st(
    'In FactsERP the mould is a SOURCE DOCUMENT. SAL is a blank sales form: customer, item, qty, price.',
    tip(
      'SAL · Sales Source Document',
      'The blank sales form (screen frmSales01): customer, item, quantity and price. One form serves the quotation, the order and the invoice.',
      rect(90, 470, 400, 150, { fill: F.sky }),
      text(115, 528, 'SAL', { size: 50, color: B }),
      text(230, 526, 'blank form', { size: 34 }),
      text(115, 590, 'Customer · Item · Qty · Price', { size: 28 }),
    ),
  );
  st(
    'One SAL mould stamps out three real papers: the Quotation, the Sales Order and the Sales Invoice.',
    tip('SQ · Sales Quotation', 'The price offer to the customer: 5 kg rice for ₹350.', chip(800, 452, 480, 72, 'SQ', 'Quotation', F.yellow, 38)),
    tip('SO · Sales Order', 'The customer said yes — the confirmed order.', chip(800, 534, 480, 72, 'SO', 'Sales Order', F.yellow, 38)),
    tip('SI · Sales Invoice', 'The bill for ₹350.', chip(800, 616, 480, 72, 'SI', 'Sales Invoice', F.yellow, 38)),
    arrow([
      [495, 520],
      [790, 488],
    ]),
    arrow([
      [495, 540],
      [790, 570],
    ]),
    arrow([
      [495, 560],
      [790, 652],
    ]),
  );
  st(
    'The DO mould makes the Delivery Order. The RW mould makes the Bank Receipt Voucher.',
    tip('DO mould', 'Delivery Order source document (screen frmSales02) — the blank form for deliveries.', rect(90, 650, 400, 80, { fill: F.sky }), text(115, 703, 'DO mould', { size: 40, color: B })),
    tip('RW mould', 'Payment / Receipt with Allocation (screen frmPaymentWithAllocation) — the blank form for money in and out.', rect(90, 760, 400, 80, { fill: F.sky }), text(115, 813, 'RW mould', { size: 40, color: B })),
    tip('DO · Delivery Order', 'The paper that goes with the bag when it leaves the shop.', chip(800, 698, 480, 72, 'DO', 'Delivery Order', F.green, 38)),
    tip('BRV · Bank Receipt Voucher', 'Records the ₹350 arriving in the shop’s bank account.', chip(800, 780, 480, 72, 'BRV', 'Bank Receipt', F.green, 38)),
    arrow([
      [495, 690],
      [790, 734],
    ]),
    arrow([
      [495, 800],
      [790, 816],
    ]),
  );
  st(
    'Left of the red line: blank forms built ONCE by the software team. Right: real papers the shop uses EVERY DAY.',
    tip(
      'The red line',
      'Left side = templates, built once. Right side = real documents, made every day from those templates.',
      line(640, 430, 640, 875, { color: R, w: 8 }),
      text(1310, 520, 'built once ←', { size: 34, color: R }),
      text(1310, 570, '→ used daily', { size: 34, color: R }),
    ),
  );
});

/* =========================================================== 4 · INHERITANCE (p.5) */
const copy = board('copy', 'The magic copy', 'Book p.5', (st) => {
  st('A child inherits traits from its parents. In FactsERP, papers inherit too.', title('The magic copy (inheritance)', 'Book p.5'));
  st(
    'The grocery writes a quotation: customer, item and price.',
    tip(
      'Parent: the Quotation',
      'The first paper. It already holds the customer, the item and the price.',
      rect(90, 190, 560, 330, { fill: F.yellow }),
      text(120, 260, 'SQ · Quotation', { size: 48, color: B }),
      text(120, 335, 'Customer: Home', { size: 38 }),
      text(120, 400, 'Item: 5 kg rice', { size: 38 }),
      text(120, 465, 'Price: ₹350', { size: 38 }),
      text(370, 580, 'PARENT', { size: 44, color: R, anchor: 'middle' }),
    ),
  );
  st(
    'You say YES. Now the shop needs a Sales Order — the child.',
    tip(
      'Child: the Sales Order',
      'The next paper, created from the quotation (its “previous document”).',
      rect(950, 190, 560, 420, { fill: F.white }),
      text(980, 260, 'SO · Sales Order', { size: 48, color: B }),
      text(980, 335, 'Customer:', { size: 38 }),
      text(980, 400, 'Item:', { size: 38 }),
      text(980, 465, 'Price:', { size: 38 }),
      text(1230, 670, 'CHILD', { size: 44, color: R, anchor: 'middle' }),
    ),
  );
  st(
    'FactsERP copies the customer, the item and the price by itself. Nobody types them again.',
    tip(
      'Inheritance',
      'FactsERP copies the data from the previous document, so it is typed only once. Less typing, fewer mistakes.',
      arrow(
        [
          [660, 330],
          [800, 250],
          [940, 330],
        ],
        { color: G, w: 7 },
      ),
      text(800, 235, 'copies!', { size: 44, color: G, anchor: 'middle' }),
      text(1170, 335, 'Home', { size: 38, color: G }),
      text(1095, 400, '5 kg rice', { size: 38, color: G }),
      text(1110, 465, '₹350', { size: 38, color: G }),
    ),
  );
  st('The child only adds its OWN new detail — the delivery time.', tip('Its own new detail', 'A new document only adds what is new — here the delivery time.', hl(970, 505, 400, 62, F.green), text(980, 550, '+ Delivery: 6 PM', { size: 40, color: K })));
  st('Typed once, copied everywhere. That is inheritance.', hl(380, 735, 840, 74, F.yellow), text(800, 790, 'Typed once → copied everywhere', { size: 52, anchor: 'middle' }));
});

/* =========================================================== 5 · THE SALES CHAIN (p.5 diagram) */
// Point at any box (or a column name) to open a card: what it is, an example, and its cases.
type N = [string, number, number, number, string];
const CH: Record<string, N> = {
  contract: ['Contract', 400, 290, 170, F.grey],
  contact: ['Contact', 110, 460, 160, F.grey],
  inquiry: ['Inquiry', 270, 460, 140, F.grey],
  quotation: ['Quotation', 430, 460, 170, F.grey],
  sched: ['Schedule', 400, 640, 170, F.grey],
  so: ['Sales order', 665, 460, 170, F.blue],
  delivery: ['Delivery', 875, 460, 150, F.orange],
  goods: ['Goods issue', 1075, 300, 180, F.orange],
  transfer: ['Transfer', 1075, 460, 170, F.orange],
  ship: ['Shipment', 1075, 600, 180, F.orange],
  invoice: ['Invoice', 1300, 460, 150, F.green],
  stock: ['Stock a/c', 1480, 300, 160, F.yellow],
  ar: ['Receivable', 1480, 460, 160, F.yellow],
};
const CTIP: Record<string, Tip> = {
  contact: {
    title: 'Contact',
    text: 'The first touch with a customer — before they ask for anything.',
    ex: 'A new family moves in nearby and walks into the grocery.',
    cases: ['A walk-in visit', 'A phone call or WhatsApp message', 'A visit by the shop’s salesman'],
  },
  inquiry: {
    title: 'Inquiry (Sales Enquiry · SE)',
    text: 'The customer asks a question about an item. The shop writes it down so no customer is forgotten.',
    ex: '“Do you have 5 kg rice?”',
    cases: ['Is the item in stock?', 'What is the price?', 'When can you deliver?'],
  },
  quotation: {
    title: 'Quotation (Sales Quotation · SQ)',
    text: 'The shop offers a price in writing. The customer can say yes or no.',
    ex: '“5 kg rice = ₹350, valid this week.”',
    cases: ['Price for each item', 'Any discount offered', 'Valid until a date'],
  },
  contract: {
    title: 'Contract',
    text: 'A long-term deal agreed BEFORE the orders come. Each later order follows its price and terms.',
    ex: 'A hotel agrees to buy rice at ₹340 a bag for one full year.',
    cases: ['Fixed price for a period', 'Total quantity agreed', 'Orders are made under the contract'],
  },
  sched: {
    title: 'Scheduling agreement',
    text: 'An agreement to deliver again and again on fixed dates — no new order each time.',
    ex: 'One 5 kg bag every Monday for the office canteen.',
    cases: ['Fixed dates (weekly / monthly)', 'Fixed quantity each time', 'Runs until the agreement ends'],
  },
  so: {
    title: 'Sales Order (SO)',
    text: 'The confirmed order: what is sold, to whom, at what price. Everything before feeds it; everything after follows it.',
    ex: 'Home: 1 bag rice, ₹350, deliver today.',
    cases: ['Made from a quotation', 'Or made under a contract', 'Or made from a schedule'],
  },
  delivery: {
    title: 'Delivery (Delivery Order · DO)',
    text: 'The paper that says: these goods go out to this customer.',
    ex: '1 bag of rice goes out to the home.',
    cases: ['Full delivery', 'Part delivery — the rest comes later', 'Many deliveries for one order'],
  },
  goods: {
    title: 'Goods issue',
    text: 'The goods leave the store, so the stock goes DOWN — in quantity and in value.',
    ex: 'Rice on the shelf: 10 bags → 9 bags.',
    cases: ['Stock quantity goes down', 'Stock value goes down', 'The stock account is updated'],
  },
  transfer: {
    title: 'Transfer order',
    text: 'Moves goods between the shop’s OWN places — not to a customer. No sale happens.',
    ex: 'Move 5 bags from the godown to the shop shelf.',
    cases: ['Godown → shop', 'Branch → branch', 'One shelf → another shelf'],
  },
  ship: {
    title: 'Shipment',
    text: 'The goods are carried to the customer.',
    ex: 'The delivery boy takes the bag to the home on the scooter.',
    cases: ['Own delivery (scooter, van)', 'A courier or transporter', 'The customer picks it up'],
  },
  invoice: {
    title: 'Invoice (Sales Invoice · SI)',
    text: 'The bill the shop gives the customer: how much to pay.',
    ex: 'Bill no. 101: rice 5 kg = ₹350.',
    cases: ['One bill for one delivery', 'One bill for many deliveries', 'Tax added on the bill'],
  },
  stock: {
    title: 'Stock account',
    text: 'The accounts record of how much the goods in the shop are worth.',
    ex: 'One bag sold → the stock is worth one bag less.',
    cases: ['Updated by the goods issue', 'Shows the value of goods in hand'],
  },
  ar: {
    title: 'Receivable (Accounts receivable)',
    text: 'Money the customer still owes the shop.',
    ex: 'The home owes ₹350 until it pays.',
    cases: ['Goes UP when the bill is made', 'Goes DOWN when the money comes in (RV)', 'Old dues are followed up'],
  },
};
const COLS: [string, number, Tip][] = [
  ['Pre-sales', 270, { title: 'Pre-sales', text: 'Everything that happens BEFORE the customer orders.', cases: ['A customer gets in touch', 'Asks a question (inquiry)', 'Gets a price (quotation)', 'Or a long deal: contract / schedule'] }],
  ['Order', 665, { title: 'Order processing', text: 'The customer says YES — the order is confirmed in a Sales Order.', cases: ['Item, quantity and price fixed', 'Delivery date agreed'] }],
  ['Fulfilment', 975, { title: 'Order fulfilment', text: 'Getting the goods out of the shop and to the customer.', cases: ['Delivery paper made', 'Stock taken out (goods issue)', 'Goods moved (transfer) or carried (shipment)'] }],
  ['Billing', 1390, { title: 'Billing', text: 'Asking for the money and updating the accounts.', cases: ['The bill (invoice) is made', 'What the customer owes goes up', 'The stock value is updated'] }],
];
const node = (k: string) => {
  const [t, x, y, w, f] = CH[k];
  return info(CTIP[k], rect(x - w / 2, y - 36, w, 72, { fill: f, w: 4 }), text(x, y + 11, t, { size: 30, anchor: 'middle' }));
};
const right = (k: string): [number, number] => [CH[k][1] + CH[k][3] / 2, CH[k][2]];
const left = (k: string): [number, number] => [CH[k][1] - CH[k][3] / 2, CH[k][2]];
const link = (a: string, b: string) => arrow([right(a), left(b)], { w: 5 });
const DIV = [560, 770, 1190];

const chain = board('chain', 'The sales chain', 'Book p.5', (st) => {
  st(
    'We followed one bag of rice. A real shop has more steps — here is the whole sales chain from page 5, in four parts. Point at any box to see what it means.',
    title('The sales chain', 'Book p.5'),
    ...COLS.map(([name, x, t]) => info(t, text(x, 200, name, { size: 40, anchor: 'middle' }))),
    ...DIV.map((x) =>
      dashed(
        [
          [x, 170],
          [x, 760],
        ],
        { color: '#5f6b7a', w: 4 },
      ),
    ),
  );
  st(
    'Before any order: a contact, an inquiry and a quotation — or a contract, or a scheduling agreement.',
    node('contact'),
    node('inquiry'),
    node('quotation'),
    node('contract'),
    node('sched'),
    link('contact', 'inquiry'),
    link('inquiry', 'quotation'),
  );
  st('Everything flows into the Sales Order.', node('so'), link('quotation', 'so'), link('contract', 'so'), link('sched', 'so'));
  st(
    'Then fulfilment: the delivery, the goods issue, a transfer order and the shipment.',
    node('delivery'),
    link('so', 'delivery'),
    node('goods'),
    node('transfer'),
    node('ship'),
    link('delivery', 'goods'),
    link('delivery', 'transfer'),
    link('delivery', 'ship'),
  );
  st(
    'Finally billing: the invoice updates the stock account and what the customer owes us (accounts receivable).',
    node('invoice'),
    arrow(
      [
        [875, 496],
        [1090, 950],
        [1300, 496],
      ],
      { w: 5 },
    ),
    node('stock'),
    node('ar'),
    link('goods', 'stock'),
    link('invoice', 'ar'),
  );
  st(
    'These links are stored separately, so when things happen out of order, the chain bends but never breaks.',
    info(
      { title: 'Links bend — they never break', text: 'Every link is stored on its own. Steps can come late or out of order, and nothing breaks.', cases: ['Bill made before the delivery? OK', 'A step skipped? OK', 'Link fixed later? OK'] },
      hl(470, 795, 660, 66, F.yellow),
      text(800, 842, 'Links bend — they never break', { size: 46, anchor: 'middle' }),
    ),
  );
});
chain.hover = true;

/* =========================================================== 8 · RECIPROCAL PAPERS (p.6) */
const TW = 210;
const twX = (i: number) => 80 + i * 250;
const BUY: [string, string, string, string][] = [
  ['PR', 'need', 'Purchase Requisition', 'Home notes: we need 5 kg rice.'],
  ['PQ', 'price', 'Purchase Quotation', 'Home notes the price the shop gave.'],
  ['PO', 'order', 'Purchase Order', 'Home orders the bag.'],
  ['GRN', 'receive', 'Goods Receipt Note', 'Home records the bag arriving.'],
  ['PI', 'bill', 'Purchase Invoice', 'Home records the shop’s bill.'],
  ['PV', 'pay', 'Payment Voucher', 'Home records paying ₹350.'],
];
const SELL: [string, string, string, string][] = [
  ['SE', 'ask', 'Sales Enquiry', 'The customer asks: do you have rice?'],
  ['SQ', 'quote', 'Sales Quotation', 'The shop gives a price: ₹350.'],
  ['SO', 'order', 'Sales Order', 'The shop confirms the order.'],
  ['DO', 'deliver', 'Delivery Order', 'The bag leaves the shop.'],
  ['SI', 'bill', 'Sales Invoice', 'The shop’s bill: ₹350.'],
  ['RV', 'collect', 'Receipt Voucher', 'The shop records the money received.'],
];
const twins = board('twins', 'Reciprocal papers', 'Book p.6', (st) => {
  st('Now put both cycles side by side. When the home BUYS, the grocery SELLS — every paper has a reciprocal paper.', title('Two sides — reciprocal papers', 'Book p.6'));
  st(
    'At HOME we write: Requisition, Quotation, Order, Goods Receipt, Invoice, Payment.',
    tip('The purchase cycle', 'The six papers the buyer (your home) writes, in order.', text(80, 205, 'HOME buys:', { size: 46, color: O })),
    ...BUY.map(([c, n, full, why], i) => tip(`${c} · ${full}`, why, doc(twX(i), 235, TW, 120, c, n, F.orange))),
    ...[0, 1, 2, 3, 4].map((i) =>
      arrow(
        [
          [twX(i) + TW + 4, 295],
          [twX(i + 1) - 4, 295],
        ],
        { w: 4 },
      ),
    ),
  );
  st(
    'At the GROCERY they write the reciprocal of each: Enquiry, Quotation, Order, Delivery, Invoice, Receipt.',
    tip('The sales cycle', 'The six papers the seller (the grocery) writes, in order.', text(80, 575, 'GROCERY sells:', { size: 46, color: B })),
    ...SELL.map(([c, n, full, why], i) => tip(`${c} · ${full}`, why, doc(twX(i), 605, TW, 120, c, n, F.blue))),
    ...[0, 1, 2, 3, 4].map((i) =>
      arrow(
        [
          [twX(i) + TW + 4, 665],
          [twX(i + 1) - 4, 665],
        ],
        { w: 4 },
      ),
    ),
  );
  st(
    'Every paper at home has a RECIPROCAL paper at the shop: the same event, seen from the other side. PO ↔ SO, GRN ↔ DO, PI ↔ SI, PV ↔ RV.',
    ...[0, 1, 2, 3, 4, 5].map((i) =>
      dashed(
        [
          [twX(i) + TW / 2, 362],
          [twX(i) + TW / 2, 528],
        ],
        { color: G, w: 5, dash: 12, gap: 10 },
      ),
    ),
    tip('Reciprocal', 'Each home paper has a matching grocery paper for the same event — e.g. PO (home orders) ↔ SO (shop confirms).', hl(705, 440, 210, 60, F.green), text(810, 482, 'reciprocal', { size: 38, anchor: 'middle' })),
  );
});

/* =========================================================== THE COMPLETE FLOW: the bag zig-zags home ⇄ grocery */
const FLOW: [string, string, 'L' | 'R', string, string, string][] = [
  ['PR', 'Need rice', 'L', 'jar is empty!', 'The rice jar is empty, so the home writes a Purchase Requisition.', 'Purchase Requisition'],
  ['SE', 'Rice?', 'R', '“do you have rice?”', 'Mom asks the grocery: do you have 5 kg rice? That is the Sales Enquiry.', 'Sales Enquiry'],
  ['SQ', '5 kg = ₹350', 'R', '“₹350”', 'The grocery answers with a Sales Quotation: ₹350.', 'Sales Quotation'],
  ['PQ', 'Price noted', 'L', 'noted ✓', 'At home that price is noted as the Purchase Quotation.', 'Purchase Quotation'],
  ['PO', 'Send one bag', 'L', '“yes please!”', 'Mom says yes: the home sends a Purchase Order.', 'Purchase Order'],
  ['SO', 'Confirmed', 'R', '“OK!”', 'The grocery turns it into its Sales Order.', 'Sales Order'],
  ['DO', 'Bag leaves', 'R', 'on its way', 'The delivery boy leaves with the bag: the Delivery Order.', 'Delivery Order'],
  ['GRN', 'Bag arrives', 'L', 'arrived ✓', 'The SAME bag arrives at the door: the Goods Receipt Note.', 'Goods Receipt Note'],
  ['SI', 'Bill ₹350', 'R', '“₹350 please”', 'The grocery writes its Sales Invoice for ₹350.', 'Sales Invoice'],
  ['PI', 'Same bill', 'L', 'bill filed ✓', 'At home the same bill is the Purchase Invoice.', 'Purchase Invoice'],
  ['PV', 'Pay ₹350', 'L', 'paid ✓', 'Mom pays ₹350: the home writes a Payment Voucher.', 'Payment Voucher'],
  ['RV', 'Cash in', 'R', '“thank you!”', 'The grocery records the money in: the Receipt Voucher. Deal closed.', 'Receipt Voucher'],
];
const FY = (i: number) => 200 + i * 56;
const FH = 46;
const FLX = 430;
const FRX = 830;
const FW = 340;
const flow = board('flow', 'The complete flow', 'Book p.9', (st) => {
  st(
    'Now the complete flow, in real order: watch the paper go left to right and back again — home, grocery, home — until the deal is closed.',
    title('The complete flow — 12 papers', 'Book p.9'),
    tip('The green line', 'Left of the line: papers written at home (buying). Right: papers written at the grocery (selling).', line(800, 140, 800, 880, { color: G, w: 8 })),
    text(600, 175, 'HOME', { size: 42, color: O, anchor: 'middle' }),
    text(1000, 175, 'GROCERY', { size: 42, color: B, anchor: 'middle' }),
  );
  FLOW.forEach(([code, name, side, note, say, full], i) => {
    const x = side === 'L' ? FLX : FRX;
    const y = FY(i);
    const prev = FLOW[i - 1];
    const g: Item[][] = [tip(`${i + 1}. ${code} · ${full}`, say, chip(x, y, FW, FH, `${i + 1}. ${code}`, name, side === 'L' ? F.orange : F.blue, 28))];
    if (prev) {
      const py = FY(i - 1) + FH / 2;
      if (prev[2] !== side) {
        const a = arrow([prev[2] === 'L' ? [FLX + FW + 2, py] : [FRX - 2, py], side === 'L' ? [FLX + FW + 6, y + FH / 2] : [FRX - 6, y + FH / 2]], { color: code === 'GRN' ? G : K, w: code === 'GRN' ? 7 : 4, dash: code === 'GRN' });
        g.push(code === 'GRN' ? tip('DO ⇢ GRN · the same bag', 'The bag the grocery sends (Delivery Order) is the bag the home receives (Goods Receipt Note).', a) : a);
      } else {
        const ex = side === 'L' ? FLX - 4 : FRX + FW + 4;
        const bx = side === 'L' ? FLX - 34 : FRX + FW + 34;
        g.push(
          arrow(
            [
              [ex, py],
              [bx, (py + y + FH / 2) / 2],
              [ex, y + FH / 2],
            ],
            { w: 4 },
          ),
        );
      }
    }
    g.push(text(side === 'L' ? 380 : 1220, y + FH / 2 + 10, note, { size: 28, color: side === 'L' ? O : B, anchor: side === 'L' ? 'end' : 'start' }));
    st(say, ...g);
  });
  st(
    'The grocery records ₹350 sold. The home records ₹350 bought. Same bill on both sides — both books match!',
    tip('Both books match', 'The grocery’s Sales Invoice (₹350) and the home’s Purchase Invoice (₹350) are the same bill seen from two sides.', hl(1200, 712, 350, 92, F.green), text(1375, 750, 'SI ₹350 = PI ₹350', { size: 36, anchor: 'middle' }), text(1375, 792, 'both books match ✓', { size: 32, anchor: 'middle' })),
  );
});

/* =========================================================== 10 · ONE-TO-ONE TAG (p.6) */
const tag = board('tag', 'Cardinality 1 : 1 (One-to-One)', 'Book p.6', (st) => {
  st('CARDINALITY means: how many papers on one side link to how many on the other. There are 4 kinds: 1 : 1, 1 : N, N : 1 and M : N. First, One-to-One (1 : 1): one delivery becomes exactly one bill. But how does the bill remember its delivery?', title('Cardinality 1 : 1 — One-to-One', 'Book p.6'), text(1530, 170, 'Cardinality = how many papers link to how many papers', { size: 30, color: B, anchor: 'end' }));
  st(
    'One delivery arrives: Goods Receipt Note number 1.',
    tip('GRN 1 · Goods Receipt Note', 'Records one delivery: 1 bag of 5 kg rice arrived.', rect(90, 200, 420, 230, { fill: F.green }), text(120, 275, 'GRN 1', { size: 56 }), text(120, 345, 'delivery', { size: 38 }), text(120, 400, '1 bag · 5 kg rice', { size: 36 })),
  );
  st(
    'One bill matches it: Purchase Invoice number 1. One to one.',
    tip('PI 1 · Purchase Invoice', 'The bill for that delivery: ₹350.', rect(1090, 200, 420, 230, { fill: F.orange }), text(1120, 275, 'PI 1', { size: 56 }), text(1120, 345, 'bill', { size: 38 }), text(1120, 400, '5 kg rice · ₹350', { size: 36 })),
    tip(
      'One-to-one',
      'One GRN becomes exactly one PI.',
      arrow(
        [
          [520, 315],
          [1080, 315],
        ],
        { color: G, w: 8 },
      ),
      hl(735, 245, 130, 56, F.green),
      text(800, 288, '1 : 1', { size: 46, anchor: 'middle' }),
    ),
  );
  st(
    'The bill carries a little TAG in the PURCHASE_DETAILS table: the year, type, number and line of its delivery.',
    tip(
      'PURCHASE_DETAILS',
      'The table that stores each bill line. Its four PURDET_PREVIOUS_ fields point to the delivery line: financial year, document type, number and line number.',
      line(1300, 432, 1240, 500, { w: 4 }),
      luggage(840, 500, 700, 360),
      text(900, 560, 'PURCHASE_DETAILS', { size: 40, color: R }),
      text(900, 625, 'PURDET_PREVIOUS_FYCODE → 2026', { size: 32 }),
      text(900, 685, 'PURDET_PREVIOUS_DOCTYPE → GRN', { size: 32 }),
      text(900, 745, 'PURDET_PREVIOUS_DOCNO → 001', { size: 32 }),
      text(900, 805, 'PURDET_PREVIOUS_DOCSRNO → 01', { size: 32 }),
    ),
  );
  st(
    'So from any bill you can always find the exact delivery it belongs to.',
    tip(
      'Points back',
      'Because of the tag, every bill line can be traced back to its delivery line.',
      arrow(
        [
          [830, 690],
          [520, 640],
          [300, 440],
        ],
        { color: R, w: 7 },
      ),
      text(90, 640, 'points back', { size: 42, color: R }),
      text(90, 695, 'to GRN 1', { size: 42, color: R }),
    ),
  );
});

/* =========================================================== 11a · ONE-TO-MANY (p.7) */
const one2many = board('one2many', 'Cardinality 1 : N (One-to-Many)', 'Book p.7', (st) => {
  st('Cardinality One-to-Many (1 : N): ONE delivery is split into MANY bills.', title('Cardinality 1 : N — One-to-Many', 'Book p.7'));
  st(
    'One box arrives with rice AND sugar. That is one delivery: GRN 1.',
    rect(70, 250, 300, 220, { fill: F.green }),
    text(220, 325, 'GRN 1', { size: 52, anchor: 'middle' }),
    text(220, 380, '1 box:', { size: 32, anchor: 'middle' }),
    text(220, 425, 'rice + sugar', { size: 32, anchor: 'middle' }),
  );
  st(
    'But the shop sends TWO bills: one for the rice, one for the sugar.',
    rect(520, 180, 300, 150, { fill: F.orange }),
    text(670, 245, 'PI 1', { size: 46, anchor: 'middle' }),
    text(670, 295, 'rice ₹400', { size: 32, anchor: 'middle' }),
    rect(520, 400, 300, 150, { fill: F.orange }),
    text(670, 465, 'PI 2', { size: 46, anchor: 'middle' }),
    text(670, 515, 'sugar ₹50', { size: 32, anchor: 'middle' }),
    arrow([[375, 330], [512, 260]], { w: 6 }),
    arrow([[375, 400], [512, 470]], { w: 6 }),
  );
  st(
    'How is it linked? Each bill line carries a tag pointing back to the SAME delivery, GRN 1.',
    rect(900, 180, 640, 400, { fill: F.paper }),
    text(930, 240, 'How it is linked:', { size: 36, color: B }),
    text(930, 310, '• PI 1, rice line →', { size: 32 }),
    text(980, 355, 'tag: GRN 1, line 1', { size: 32, color: G }),
    text(930, 425, '• PI 2, sugar line →', { size: 32 }),
    text(980, 470, 'tag: GRN 1, line 2', { size: 32, color: G }),
    text(930, 540, '• Both bills → the same GRN', { size: 32 }),
  );
  st(
    'Remember: ONE delivery can be billed in MANY parts. Every part still points back to it.',
    hl(300, 650, 1000, 80, F.yellow),
    text(800, 706, 'ONE delivery → MANY bills', { size: 46, anchor: 'middle' }),
  );
});

/* =========================================================== 11b · MANY-TO-ONE (p.7) */
const many2one = board('many2one', 'Cardinality N : 1 (Many-to-One)', 'Book p.7', (st) => {
  st('Cardinality Many-to-One (N : 1): MANY deliveries are put into ONE bill.', title('Cardinality N : 1 — Many-to-One', 'Book p.7'));
  st(
    'The shop delivers rice twice: on Monday (GRN 1) and on Thursday (GRN 2).',
    rect(70, 180, 300, 150, { fill: F.green }),
    text(220, 245, 'GRN 1', { size: 46, anchor: 'middle' }),
    text(220, 295, 'Monday · ₹350', { size: 30, anchor: 'middle' }),
    rect(70, 400, 300, 150, { fill: F.green }),
    text(220, 465, 'GRN 2', { size: 46, anchor: 'middle' }),
    text(220, 515, 'Thursday · ₹350', { size: 30, anchor: 'middle' }),
  );
  st(
    'On Sunday it sends ONE weekly bill for both: ₹700.',
    rect(520, 250, 300, 220, { fill: F.orange }),
    text(670, 325, 'PI', { size: 52, anchor: 'middle' }),
    text(670, 380, 'Sunday', { size: 32, anchor: 'middle' }),
    text(670, 425, 'weekly ₹700', { size: 32, anchor: 'middle' }),
    arrow([[375, 260], [512, 330]], { w: 6 }),
    arrow([[375, 470], [512, 400]], { w: 6 }),
  );
  st(
    'How is it linked? The weekly bill has one line per delivery, and each line has its own tag.',
    rect(900, 180, 640, 400, { fill: F.paper }),
    text(930, 240, 'How it is linked:', { size: 36, color: B }),
    text(930, 310, '• Bill line 1 (Monday) →', { size: 32 }),
    text(980, 355, 'tag: GRN 1', { size: 32, color: G }),
    text(930, 425, '• Bill line 2 (Thursday) →', { size: 32 }),
    text(980, 470, 'tag: GRN 2', { size: 32, color: G }),
    text(930, 540, '• One bill, two tags', { size: 32 }),
  );
  st(
    'Remember: MANY deliveries can go into ONE bill. Each line still points to its own delivery.',
    hl(300, 650, 1000, 80, F.yellow),
    text(800, 706, 'MANY deliveries → ONE bill', { size: 46, anchor: 'middle' }),
  );
});

/* =========================================================== 12 · MANY-TO-MANY (p.8) */
const many = board('many', 'Cardinality M : N (Many-to-Many)', 'Book p.8', (st) => {
  st('Cardinality Many-to-Many (M : N), also called Cartesian: many deliveries and many bills, all linked to each other.', title('Cardinality M : N — Many-to-Many (Cartesian)', undefined, 70, 92, 1290));
  st(
    'Two deliveries of 10 bags each on the left. Two bills of 10 bags each on the right.',
    chip(120, 170, 380, 100, 'GRN 1 · 10 bags', '', F.green, 40),
    chip(120, 390, 380, 100, 'GRN 2 · 10 bags', '', F.green, 40),
    chip(1100, 170, 380, 100, 'PI 1 · 10 bags', '', F.orange, 40),
    chip(1100, 390, 380, 100, 'PI 2 · 10 bags', '', F.orange, 40),
  );
  st(
    'Each bill takes 5 bags from EACH delivery — so the links criss-cross.',
    arrow([[505, 220], [1092, 220]], { color: B }),
    arrow([[505, 235], [1092, 425]], { color: B }),
    arrow([[505, 425], [1092, 235]], { color: B }),
    arrow([[505, 440], [1092, 440]], { color: B }),
  );
  st(
    'Why “Cartesian”? Every delivery is paired with every bill: 2 deliveries × 2 bills = 4 links.',
    text(800, 572, 'Cartesian: 2 deliveries × 2 bills = 4 links', { size: 40, color: P, anchor: 'middle' }),
  );
  const CX = [420, 670, 920];
  st(
    'The grid shows all 4 links: each cell is one link, with how many bags it carries.',
    rect(420, 600, 250, 60, { fill: F.white, w: 3 }),
    rect(670, 600, 250, 60, { fill: F.orange, w: 3 }),
    rect(920, 600, 250, 60, { fill: F.orange, w: 3 }),
    text(795, 642, 'PI 1', { size: 32, anchor: 'middle' }),
    text(1045, 642, 'PI 2', { size: 32, anchor: 'middle' }),
    [0, 1].flatMap((r) => {
      const y = 660 + r * 60;
      return [
        ...rect(CX[0], y, 250, 60, { fill: F.green, w: 3 }),
        ...text(CX[0] + 125, y + 42, `GRN ${r + 1}`, { size: 32, anchor: 'middle' }),
        ...rect(CX[1], y, 250, 60, { fill: F.white, w: 3 }),
        ...text(CX[1] + 125, y + 42, '5 bags', { size: 32, anchor: 'middle' }),
        ...rect(CX[2], y, 250, 60, { fill: F.white, w: 3 }),
        ...text(CX[2] + 125, y + 42, '5 bags', { size: 32, anchor: 'middle' }),
      ];
    }),
  );
  st('Push or pull — every document needs to be linked!', hl(1200, 640, 340, 140, F.yellow), text(1370, 700, 'Every link', { size: 36, anchor: 'middle' }), text(1370, 750, 'is recorded!', { size: 36, anchor: 'middle' }));
});

const { BUY_STORY, SELL_STORY, BUY_CYCLE, SELL_CYCLE } = CYCLE_BOARDS;
const ERP_BOARDS: Board[] = [cover, mould, copy, ...BUY_STORY, BUY_CYCLE, ...SELL_STORY, SELL_CYCLE, twins, flow, chain, tag, one2many, many2one, many].map((x) => ({ ...x, topic: 2 }));

/** the two separate topics of the seminar */
export const TOPICS = [
  { n: 0, name: 'Welcome' },
  { n: 1, name: 'Ignorance of the Law' },
  { n: 2, name: 'Business Process' },
  { n: 3, name: 'Wrap-up' },
];
/** a slim line at the very top of every topic board: the seminar title + which lesson this board belongs to */
const LESSON: Record<number, [string, string]> = {
  1: ['What I Did Not Learn in School · Lesson 1: RULES', R],
  2: ['What I Did Not Learn in School · Lesson 2: RECORDS', B],
};
const tagLesson = (b: Board): Board => {
  const l = b.topic !== undefined ? LESSON[b.topic] : undefined;
  if (!l || !b.steps.length) return b;
  const [first, ...rest] = b.steps;
  return { ...b, steps: [{ ...first, items: [...text(1530, 30, l[0], { size: 24, color: l[1], anchor: 'end' }), ...first.items] }, ...rest] };
};
export const BOARDS: Board[] = [welcome, ...LAW_BOARDS.map(tagLesson), ...ERP_BOARDS.map(tagLesson), finale];
