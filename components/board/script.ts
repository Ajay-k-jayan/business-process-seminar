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
  chip,
  coverBoard,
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
/* =========================================================== WELCOME: the seminar title */
const welcome = board('welcome', 'Seminar title', 'Welcome', (st) => {
  st(
    'Welcome! Today’s seminar: What I did not learn in school or college — but wish I had.',
    text(800, 120, 'SEMINAR', { size: 38, color: R, anchor: 'middle' }),
    text(800, 240, 'What I Did Not Learn', { size: 96, anchor: 'middle' }),
    text(800, 350, 'in School or College,', { size: 96, anchor: 'middle' }),
    hl(410, 385, 780, 105, F.yellow),
    text(800, 465, 'but Wish I Had.', { size: 96, anchor: 'middle' }),
  );
  st(
    'Think for a moment: what did school or college NOT teach you — something you needed later in life?',
    text(800, 640, 'What did school NOT teach YOU?', { size: 60, color: B, anchor: 'middle' }),
    text(800, 720, 'Think about it for a moment…', { size: 36, color: '#5f6b7a', anchor: 'middle' }),
  );
});
welcome.topic = 0;

/* =========================================================== WHY THESE TWO: school vs real life (interactive Reality Toggle) */
const schoolLife: Board = {
  ...board('school-life', 'School vs real life', 'Welcome', (st) => {
    st(
      'Flip the switch: what college taught us, versus what work actually asks. Mitochondria is the powerhouse of the cell. Great — now try paying a vendor with that.',
      title('School vs real life', 'Welcome', 70, 92, 620),
    );
    st('Nobody taught us two things: the RULES we must follow, and the RECORDS that move money and goods. That is today.');
  }),
  widget: 'reality',
};
schoolLife.topic = 0;

/* =========================================================== ENDING 1: first-day survival cheat sheet (flip cards) */
const cheat: Board = {
  ...board('cheat', 'First-day survival cheat sheet', 'Wrap-up', (st) => {
    st('Your first-day survival cheat sheet. Three cards — each one worth more than a semester of trigonometry.', title('First-Day Survival Cheat Sheet', 'Wrap-up', 70, 92, 950));
    st('Card one: know the written rule. If it’s not written down, it doesn’t exist.');
    st('Card two: never skip the paper trail. Verbal promises disappear the moment money is involved.');
    st('Card three: count before you pay. The GRN is your shield — never pay on blind trust.');
  }),
  widget: 'cheat',
  topic: 3,
};

/* =========================================================== ENDING 2: the mic-drop finale */
const finale: Board = {
  ...board('finale', 'The mic drop', 'Wrap-up', (st) => {
    st('Nobody gets fired for forgetting trigonometry. People get fired for paying without a GRN.');
    st('That is what I did not learn in school or college — but wish I had. Know the rules. Keep the records. Questions?');
  }),
  widget: 'finale',
  topic: 3,
};

/* =========================================================== BRIDGE: from the road to the office */
const bridge = board('bridge', 'Bridge: road laws → business papers', 'From Lesson 1 to 2', (st) => {
  st(
    'Here is the link between our two lessons. Road laws exist for one reason: to prevent chaos on the street.',
    title('Same idea, different street', 'From Lesson 1 to 2', 70, 92, 820),
    rect(80, 160, 680, 470, { fill: F.white }),
    text(420, 225, 'ON THE ROAD', { size: 40, color: R, anchor: 'middle' }),
    rect(150, 260, 70, 170, { fill: '#343a40' }),
    ...['#ff6b6b', '#ffd43b', '#51cf66'].map((c, i) => [...rect(165, 272 + i * 52, 40, 40, { fill: c, w: 3 })]),
    rect(300, 360, 180, 64, { fill: F.blue }),
    rect(520, 360, 180, 64, { fill: F.green }),
    line(120, 430, 720, 430, { w: 4, color: '#5f6b7a' }),
    text(420, 520, 'Road laws prevent chaos', { size: 38, anchor: 'middle' }),
    text(420, 572, 'on the street.', { size: 38, anchor: 'middle' }),
  );
  st(
    'Business documents do the same job at work: they prevent chaos when money and goods move.',
    rect(840, 160, 680, 470, { fill: F.white }),
    text(1180, 225, 'AT WORK', { size: 40, color: B, anchor: 'middle' }),
    ...[0, 1, 2].map((i) => rect(900 + i * 110, 330, 96, 80, { fill: '#e8c08f', w: 3 })),
    arrow(
      [
        [1240, 370],
        [1300, 370],
      ],
      { w: 6 },
    ),
    rect(1320, 260, 150, 170, { fill: F.amber }),
    text(1395, 320, 'PO', { size: 36, anchor: 'middle' }),
    text(1395, 370, 'GRN', { size: 30, anchor: 'middle' }),
    text(1395, 410, 'PI', { size: 30, anchor: 'middle' }),
    text(1180, 520, 'Business documents prevent chaos', { size: 36, anchor: 'middle' }),
    text(1180, 572, 'when money and goods move.', { size: 36, anchor: 'middle' }),
  );
  st(
    'Skip the rules and you crash. Skip the papers and you pay twice — or not at all.',
    hl(160, 680, 1280, 92, F.yellow),
    text(800, 742, 'No rules → crashes.   No papers → losses.', { size: 50, anchor: 'middle' }),
  );
});

const cover = coverBoard(
  'erp-cover',
  2,
  'Business Process',
  'FactsERP · Book 2 · Documents, the building blocks',
  'Topic 2 — lesson two, the RECORDS. One story all the way: the College Tech Fest orders 200 custom hoodies from a printing vendor.',
  [
    ['What a document is — one form, many papers', 'First: everything a business does is written down as a document — and papers copy each other.'],
    ['The PURCHASE cycle — the college buys hoodies', 'Then the purchase cycle: the 6 papers the college writes when it buys 200 hoodies.'],
    ['The SALES cycle — the vendor sells them', 'Then the sales cycle: the 6 papers the vendor writes for the very same deal.'],
    ['Both desks together — and how papers link', 'Finally: both desks side by side, and how papers link to each other.'],
  ],
  undefined,
  'What school never taught us:',
  'RECORDS',
);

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
    tip('SQ · Sales Quotation', 'The price offer to the customer: 200 hoodies at ₹450.', chip(800, 452, 480, 72, 'SQ', 'Quotation', F.yellow, 38)),
    tip('SO · Sales Order', 'The customer said yes — the confirmed order.', chip(800, 534, 480, 72, 'SO', 'Sales Order', F.yellow, 38)),
    tip('SI · Sales Invoice', 'The bill: ₹90,000.', chip(800, 616, 480, 72, 'SI', 'Sales Invoice', F.yellow, 38)),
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
    tip('BRV · Bank Receipt Voucher', 'Records the ₹85,500 arriving in the vendor’s bank account.', chip(800, 780, 480, 72, 'BRV', 'Bank Receipt', F.green, 38)),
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
    'ThreadWorks writes a quotation: customer, item and price.',
    tip(
      'Parent: the Quotation',
      'The first paper. It already holds the customer, the item and the price.',
      rect(90, 190, 560, 330, { fill: F.yellow }),
      text(120, 260, 'SQ · Quotation', { size: 48, color: B }),
      text(120, 335, 'Customer: Tech Fest', { size: 38 }),
      text(120, 400, 'Item: Logo hoodie', { size: 38 }),
      text(120, 465, 'Price: ₹450', { size: 38 }),
      text(370, 580, 'PARENT', { size: 44, color: R, anchor: 'middle' }),
    ),
  );
  st(
    'The college says YES. Now ThreadWorks needs a Sales Order — the child.',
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
      text(1170, 335, 'Tech Fest', { size: 38, color: G }),
      text(1095, 400, 'Logo hoodie', { size: 38, color: G }),
      text(1110, 465, '₹450', { size: 38, color: G }),
    ),
  );
  st('The child only adds its OWN new detail — the delivery time.', tip('Its own new detail', 'A new document only adds what is new — here the delivery time.', hl(970, 505, 400, 62, F.green), text(980, 550, '+ Delivery: 15 Mar', { size: 40, color: K })));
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
    ex: 'The fest committee finds ThreadWorks on Instagram and sends a message.',
    cases: ['A walk-in visit', 'A phone call or WhatsApp message', 'A visit by the shop’s salesman'],
  },
  inquiry: {
    title: 'Inquiry (Sales Enquiry · SE)',
    text: 'The customer asks a question about an item. The shop writes it down so no customer is forgotten.',
    ex: '“Can you print 200 logo hoodies by 15 March?”',
    cases: ['Is the item in stock?', 'What is the price?', 'When can you deliver?'],
  },
  quotation: {
    title: 'Quotation (Sales Quotation · SQ)',
    text: 'The shop offers a price in writing. The customer can say yes or no.',
    ex: '“₹450 per hoodie, valid for 7 days.”',
    cases: ['Price for each item', 'Any discount offered', 'Valid until a date'],
  },
  contract: {
    title: 'Contract',
    text: 'A long-term deal agreed BEFORE the orders come. Each later order follows its price and terms.',
    ex: 'The college agrees to buy all its event merchandise from ThreadWorks at fixed rates for a year.',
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
    ex: 'Tech Fest: 200 hoodies, ₹450 each, deliver 15 March.',
    cases: ['Made from a quotation', 'Or made under a contract', 'Or made from a schedule'],
  },
  delivery: {
    title: 'Delivery (Delivery Order · DO)',
    text: 'The paper that says: these goods go out to this customer.',
    ex: '20 boxes leave for the college gate.',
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
    ex: 'The delivery van takes the boxes to the college.',
    cases: ['Own delivery (scooter, van)', 'A courier or transporter', 'The customer picks it up'],
  },
  invoice: {
    title: 'Invoice (Sales Invoice · SI)',
    text: 'The bill the shop gives the customer: how much to pay.',
    ex: 'Bill TW-101: 200 hoodies = ₹90,000.',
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
    ex: 'The college owes ₹90,000 until it pays.',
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
    'We followed one batch of hoodies. A real business has more steps — here is the whole sales chain from page 5, in four parts. Point at any box to see what it means.',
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

/* =========================================================== RECIPROCAL PAPERS: flip the desk (interactive) */
const twins: Board = {
  ...board('twins', 'Reciprocal papers', 'Book p.6', (st) => {
    st(
      'Same deal, two desks. Press Flip and watch each buyer paper turn into its reciprocal seller paper: PO becomes SO, GRN becomes DO, PI becomes SI, PV becomes RV.',
      title('Two sides — reciprocal papers', 'Book p.6'),
    );
  }),
  widget: 'desk',
};

/* =========================================================== CARDINALITY: live node sandboxes (interactive) */
const cardBoard = (id: string, label: string, head: string, widget: string, say: string, w?: number): Board => ({
  ...board(id, label, 'Book p.6–8', (st) => {
    st(say, title(head, w ? undefined : 'Book p.6–8', 70, 92, w));
  }),
  widget,
});
const tag = cardBoard(
  'tag',
  'Cardinality 1 : 1 (One-to-One)',
  'Cardinality 1 : 1 — One-to-One',
  'card-11',
  'Cardinality means: how many papers on one side link to how many on the other. First, one-to-one: one PO, one exact delivery. Add orders and watch — each one gets exactly one partner.',
);
const one2many = cardBoard(
  'one2many',
  'Cardinality 1 : N (One-to-Many)',
  'Cardinality 1 : N — One-to-Many',
  'card-1n',
  'One-to-many: one event order, but the hoodies come in several trucks. Every truck links back to the same order.',
);
const many2one = cardBoard(
  'many2one',
  'Cardinality N : 1 (Many-to-One)',
  'Cardinality N : 1 — Many-to-One',
  'card-n1',
  'Many-to-one: thirty daily tea-shop credit slips, and one painful payment on salary day. Keep adding slips and watch the bill grow.',
);
const many = cardBoard(
  'many',
  'Cardinality M : N (Many-to-Many)',
  'Cardinality M : N — Many-to-Many (Cartesian)',
  'card-mn',
  'Many-to-many: several fest teams, several vendors, several bills. Every pair needs its own link — that is why it is called Cartesian.',
  1290,
);

const { BUY_STORY, SELL_STORY, BUY_CYCLE, SELL_CYCLE, MATCH } = CYCLE_BOARDS;
const ERP_BOARDS: Board[] = [bridge, cover, mould, copy, ...BUY_STORY, BUY_CYCLE, MATCH, ...SELL_STORY, SELL_CYCLE, twins, chain, tag, one2many, many2one, many].map((x) => ({ ...x, topic: 2 }));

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
export const BOARDS: Board[] = [welcome, schoolLife, ...LAW_BOARDS.map(tagLesson), ...ERP_BOARDS.map(tagLesson), cheat, finale];
