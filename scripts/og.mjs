// Generates every raster the site needs: Open Graph cards, favicons, and the
// touch icons. Runs before the build (`npm run build`), and its output in
// public/ is regenerated every time, so a brand change is one edit here.
//
// All text is converted to outlined glyph paths with opentype.js. sharp renders
// SVG with librsvg, which has no idea what Inter is and would silently fall back
// to whatever the build machine has installed. That is the same failure that made
// the first wordmark render as Arial, so nothing here uses a live <text> element.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const pub = resolve(root, 'public');
mkdirSync(resolve(pub, 'og'), { recursive: true });

// Token values, copied from brand/tokens.css. A build script cannot import CSS
// custom properties, so these are the one place hex values are allowed to live.
const T = {
  bg: '#14120F', card: '#1C1A16', border: '#2C2924',
  ink: '#F5F3EF', soft: '#A6A29A', orange: '#FF5A00', amber: '#FFB700',
  lightBg: '#FBFAF8',
};

const load = (w) =>
  opentype.parse((() => { const b = readFileSync(resolve(root, `node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff`)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); })());
const bold = load(800);
const regular = load(500);

// Glyph-by-glyph layout. This avoids opentype.js's GSUB shaping, which cannot
// parse Inter's lookupType 6 substFormat 2 table.
function measure(font, text, size, tracking = 0) {
  const s = size / font.unitsPerEm;
  let w = 0, prev = null;
  for (const ch of text) {
    const g = font.charToGlyph(ch);
    if (prev) w += font.getKerningValue(prev, g) * s;
    w += g.advanceWidth * s + tracking;
    prev = g;
  }
  return w;
}
function pathFor(font, text, size, x, y, tracking = 0) {
  const p = new opentype.Path();
  const s = size / font.unitsPerEm;
  let pen = x, prev = null;
  for (const ch of text) {
    const g = font.charToGlyph(ch);
    if (prev) pen += font.getKerningValue(prev, g) * s;
    p.extend(g.getPath(pen, y, size));
    pen += g.advanceWidth * s + tracking;
    prev = g;
  }
  return p.toPathData(2);
}
function wrap(font, text, size, maxW, tracking = 0, maxLines = 3) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (measure(font, next, size, tracking) <= maxW || !cur) cur = next;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/[\s.,;:]+$/, '') + '…';
    return kept;
  }
  return lines;
}

// The mark, at any scale, from the same geometry as brand/logo-mark.svg.
const mark = (x, y, size, opacity = 1) => `
  <g transform="translate(${x},${y}) scale(${size / 100})" opacity="${opacity}">
    <circle cx="50" cy="50" r="38" fill="none" stroke="url(#g)" stroke-width="12" stroke-linecap="round"
            stroke-dasharray="179.1 59.7" transform="rotate(-45 50 50)"/>
    <circle cx="77" cy="23" r="6" fill="${T.orange}"/>
  </g>`;

const defs = `<defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
  <stop offset="0%" stop-color="${T.amber}"/><stop offset="100%" stop-color="${T.orange}"/></linearGradient></defs>`;

function card({ title, sub, kicker }) {
  const W = 1200, H = 630, PAD = 84, TW = 610; // the ring starts near x=740, so text stops well short of it
  const tSize = title.length > 30 ? 64 : 76;
  const tLines = wrap(bold, title, tSize, TW, -tSize * 0.03, 3);
  const sLines = wrap(regular, sub, 30, TW, 0, 3);

  // First baseline sits a fixed distance under the kicker, so a three-line title
  // grows downward instead of into it.
  let y = 150 + tSize * 0.9;
  const tPaths = tLines.map((l, i) => {
    const d = pathFor(bold, l, tSize, PAD, y + i * tSize * 1.08, -tSize * 0.03);
    return `<path d="${d}" fill="${T.ink}"/>`;
  });
  y = y + (tLines.length - 1) * tSize * 1.08 + 64;
  const sPaths = sLines.map((l, i) => `<path d="${pathFor(regular, l, 30, PAD, y + i * 42)}" fill="${T.soft}"/>`);

  const kd = pathFor(bold, kicker.toUpperCase(), 20, PAD, 120, 3.2);
  const wm1 = pathFor(bold, 'hot', 34, PAD + 50, H - 62, -1);
  const wmW = measure(bold, 'hot', 34, -1);
  const wm2 = pathFor(bold, 'loop', 34, PAD + 50 + wmW, H - 62, -1);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${defs}
  <rect width="${W}" height="${H}" fill="${T.bg}"/>
  <!-- a large loop, cropped by the frame, so the card reads as HotLoop at thumbnail size -->
  <g opacity="0.95">${mark(700, -40, 640, 1)}</g>
  <rect x="0" y="0" width="${W}" height="${H}" fill="none"/>
  <path d="${kd}" fill="${T.orange}"/>
  ${tPaths.join('\n  ')}
  ${sPaths.join('\n  ')}
  ${mark(PAD, H - 94, 40)}
  <path d="${wm1}" fill="${T.ink}"/><path d="${wm2}" fill="${T.orange}"/>
</svg>`;
}

// The versions on the cards come from src/lib/products.ts, the one place they live, so a card can never
// say a release the site does not. seo-audit pins those constants to the newest published release note.
const consts = readFileSync(resolve(root, 'src/lib/products.ts'), 'utf8');
const CURRENT = /export const CURRENT = '([\d.]+)'/.exec(consts)[1];
const CASCADE = /export const CASCADE = '([\d.]+)'/.exec(consts)[1];
const CODESYS = /export const CODESYS = \{[^}]*?version: '([\d.]+)'/.exec(consts)[1];
const protocols = JSON.parse(readFileSync(resolve(root, 'src/data/protocols.json'), 'utf8'));
const nodeCount = JSON.parse(readFileSync(resolve(root, 'src/data/nodes.json'), 'utf8')).length;
const nativeCount = protocols.filter((p) => p.verification !== 'gateway-mode').length;

const pages = [
  ['home', 'Automation loops for the real world.', 'IoT, Edge, Gateway, and Relay from one codebase, with Flow, Cascade, HotLoop for CODESYS, and Transmitter beside them.', 'HotLoop'],
  ['products', 'Eight products. Five release lines.', 'IoT, Edge, Gateway, and Relay from one tag, plus Flow, Cascade, HotLoop for CODESYS, and Transmitter.', 'Products'],
  ['iot', 'HotLoop IoT', `The automation base for the plant floor, built in Go. ${CURRENT} is out.`, 'Product'],
  ['edge', 'HotLoop Edge', 'IoT plus the machine layer: store-and-forward that survives a dead WAN, and an OPC UA server.', 'Product'],
  ['gateway', 'HotLoop Gateway', 'An industrial gateway with nineteen native protocols, ISA-18.2 alarms, and Safe writes.', 'Product'],
  ['relay', 'HotLoop Relay', 'Poll, forward over Sparkplug B, survive the uplink dying. No database, no UI.', 'Product'],
  ['free-demo', 'Set up a free HotLoop demo', 'Run HotLoop on your own PLC, free, on EmberNet. HotLoop runs only on EmberNet.', 'Demo'],
  ['unifi', 'UniFi in HotLoop', 'Read-only Network driver, screens and events are out. Writes, Protect, Access and PDUs come next.', 'Integration'],
  ['flow', 'HotLoop Flow', 'Your Node-RED flows on a runtime built for the plant floor. Free for home use.', 'Product'],
  ['cascade', 'HotLoop Cascade', `The plant talking to everything else, with every step checkpointed. Released, ${CASCADE}: a new editor, SAML, LDAP, SCIM, and roles.`, 'Product'],
  ['codesys', 'HotLoop for CODESYS', `The screens and alarms for a CODESYS PLC, beside the runtime. Chart ${CODESYS} is out.`, 'Product'],
  ['glass', 'High performance HMI and web HMI for every device.', 'HotLoop Glass: ISA-101 operator screens in the browser, on a phone, and on every device. Free to use.', 'Glass'],
  ['features', 'Every HotLoop feature, and the problem each one removes.', 'Connect, collect, move and automate. See which products carry each feature. Free to use.', 'Features'],
  ['transmitter', 'HotLoop Transmitter', 'OPC UA PubSub from inside the PLC, in Structured Text. 1.1.0 is out.', 'Product'],
  ['integrations', 'What it speaks, and how far each one has been proven.', `${nativeCount} Gateway protocols and ${nodeCount} Flow nodes, each listed with what it was tested against.`, 'Integrations'],
  ['license', 'Which license applies to you?', 'One license for every HotLoop product, free for home use, AGPL after four years.', 'License'],
  ['contact', 'Request a quote', 'Tell us what you run. Sales sends you a quote.', 'Contact'],
  ['talk-to-an-engineer', 'Talk to an engineer', 'A question or a stuck install. A person who works on HotLoop answers by email.', 'Support'],
  ['faq', 'Get the data out of every PLC, without a long project', 'The HotLoop FAQ: PLC data, the Gateway, alarms and plant-floor automation software.', 'FAQ'],
  ['about', 'About HotLoop', 'Automation software that closes the loop between what a sensor says and what a machine does.', 'About'],
  ['node-red-alternative', 'A Node-RED alternative for plants', 'HotLoop Flow runs your flows.json with a ceiling on every queue and a record of every deploy.', 'Flow'],
  ['labview-alternative', 'A LabVIEW alternative for test benches', 'FlowLab draws the diagram, runs the bench, and reads your VIs.', 'FlowLab'],
  ['scada-alternative', 'A SCADA alternative that starts on a Pi', 'Drivers, a historian, ISA-18.2 alarms, and a wall screen in one program.', 'Gateway'],
  ['codesys-webvisu-alternative', 'A CODESYS HMI outside the runtime', 'HotLoop for CODESYS reads your PLC over OPC UA and imports your visualization.', 'CODESYS'],
  ['kepware-alternative', 'A Kepware alternative with one OPC UA gateway', '19 native drivers, OPC UA, MQTT, history and alarms in one program.', 'Gateway'],
  ['ignition-edge-alternative', 'An Ignition Edge alternative at the machine', 'Screens, a historian and Sparkplug B store and forward on the same box.', 'Edge'],
  ['grafana-alternative', 'A Grafana alternative for the plant floor', 'HotLoop Glass adds alarms, write buttons and one layout from panel to phone.', 'Glass'],
  ['ewon-alternative', 'An Ewon alternative for remote cabinets', 'The HotLoop Relay polls, forwards over Sparkplug B and holds readings on disk.', 'Relay'],
  ['wonderware-alternative', 'A Wonderware alternative with browser HMI', 'Glass screens and a Gateway historian, with ISA-18.2 alarms.', 'Glass'],
  ['osisoft-pi-alternative', 'An OSIsoft PI alternative for the plant', 'Every reading kept with its quality, next to the PLC.', 'Gateway'],
  ['highbyte-alternative', 'A HighByte alternative for a unified namespace', 'HotLoop Relays, an MQTT broker and the Gateway as Sparkplug host.', 'Gateway'],
  ['telegraf-alternative', 'A Telegraf alternative built for PLCs', '19 native drivers, a disk queue and quality on every reading.', 'Relay'],
  ['hivemq-alternative', 'A HiveMQ alternative with the broker built in', 'Per-topic logins, Sparkplug B primary host, history and alarms.', 'Broker'],
  ['emqx-alternative', 'An EMQX alternative in one program', 'Broker, 19 PLC drivers, a HotLoop Relay and ISA-18.2 alarms.', 'Broker'],
  ['factorytalk-alternative', 'A FactoryTalk alternative in the browser', 'Allen-Bradley screens, ISA-101 views and ISA-18.2 alarms.', 'Glass'],
  ['wincc-alternative', 'A WinCC alternative for S7 PLCs', 'A native S7comm driver and browser HMI on every panel and phone.', 'Glass'],
  ['litmus-edge-alternative', 'A Litmus Edge alternative on one box', 'Drivers, a broker, a historian and screens, free to use.', 'Edge'],
  ['red-lion-alternative', 'A Red Lion FlexEdge alternative in software', '19 drivers and Sparkplug B on the hardware you already own.', 'Edge'],
  ['modbus-tcp-port', 'Modbus TCP port 502: read every device the first time', 'The port, the unit ID and the word order in one guide, then every value to MQTT.', 'Gateway'],
  ['opc-ua-gateway', 'An OPC UA gateway and Kepware alternative', 'Nineteen native drivers, an OPC UA server, Safe writes, and a historian.', 'Gateway'],
  ['modbus-to-mqtt', 'Modbus to MQTT, as Sparkplug B', 'Poll Modbus TCP and RTU and publish to MQTT, with a disk buffer for the outage.', 'Relay'],
  ['mqtt-broker', 'An MQTT broker built in, free to use', 'One low-cost box, 19 native drivers, per-topic logins and Sparkplug B built in.', 'Broker'],
  ['unified-namespace', 'A unified namespace on Sparkplug B', 'Relays, a broker, and a Gateway as the primary host.', 'Guide'],
  ['privacy', 'HotLoop Privacy', 'What HotLoop collects through its sites, why, and how to reach us about it.', 'Privacy'],
  ['terms', 'HotLoop Terms of Service', 'What you can do with HotLoop, what we do for you, and what happens when something goes wrong.', 'Terms'],
  ['releases', 'Release notes', 'What changed in HotLoop core, Flow, Cascade, HotLoop for CODESYS, and Transmitter, including which versions are actually published.', 'Releases'],
  ['releases-core', 'HotLoop core release notes', 'IoT, Edge, Gateway, and Relay on one version. Which versions are published, and which are only merged. Every entry says which.', 'Releases'],
  ['releases-flow', 'Flow release notes', 'Every Flow release, from the first one to the current one.', 'Releases'],
  ['releases-cascade', 'Cascade release notes', `Cascade ${CASCADE} back to 0.1.1, and why the 0.1.0 tag never published anything.`, 'Releases'],
  ['releases-codesys', 'HotLoop for CODESYS release notes', `Chart ${CODESYS} back to 0.3.0: what is in them and what was run.`, 'Releases'],
  ['releases-transmitter', 'Transmitter release notes', 'Transmitter 1.1.0 and 1.0.0: what is in them and what was run.', 'Releases'],
  ['white-papers', 'HotLoop white papers', 'Cost math and architecture guides for replacing legacy OPC and tag-metered SCADA.', 'White Papers'],
  ['white-papers-escaping-kepware-wonderware-scada-tag-tax', 'Escape the Kepware & Wonderware tag tax', '19 native PLC drivers, built-in historian, ISA-18.2 alarms, and web HMI with zero per-tag fees.', 'White Paper'],
  ['search', 'Find the page you need on any of our sites', 'One search covers HotLoop, the docs, EmberNet, Fireball and the Store.', 'Search'],
  ['404', 'That loop did not close.', 'The page you were looking for is not here.', 'Error 404'],
  ...protocols.map((p) => [`integrations-${p.id}`, p.name, p.summary, 'Integration']),
];

for (const [slug, title, sub, kicker] of pages) {
  const svg = card({ title, sub, kicker });
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(resolve(pub, 'og', `${slug}.png`));
}
console.log(`og: wrote ${pages.length} cards`);

// ── icons ────────────────────────────────────────────────────────────────────
const svgFile = (n) => readFileSync(resolve(pub, 'brand', n), 'utf8');
const render = (svg, size, bg, pad = 0) => {
  const inner = Math.round(size * (1 - pad * 2));
  return sharp(Buffer.from(svg), { density: 384 })
    .resize(inner, inner)
    .extend({
      top: Math.floor((size - inner) / 2), bottom: Math.ceil((size - inner) / 2),
      left: Math.floor((size - inner) / 2), right: Math.ceil((size - inner) / 2),
      background: bg,
    })
    .png();
};
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };
const FLAT = T.lightBg;

// 32px uses the 16px cut, whose terminal dot survives at that size.
await render(svgFile('logo-mark-16.svg'), 32, CLEAR).toFile(resolve(pub, 'icon-32.png'));
// /favicon.ico: browsers and crawlers ask for it by habit. A one-image ICO holding the 32 px PNG.
{
  const png = readFileSync(resolve(pub, 'icon-32.png'));
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
  head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
  head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  writeFileSync(resolve(pub, 'favicon.ico'), Buffer.concat([head, png]));
}
// iOS composites transparency onto black, so the touch icon is opaque.
await render(svgFile('logo-mark.svg'), 180, FLAT, 0.16).toFile(resolve(pub, 'apple-touch-icon.png'));
await render(svgFile('logo-mark.svg'), 192, CLEAR, 0.04).toFile(resolve(pub, 'icon-192.png'));
await render(svgFile('logo-mark.svg'), 512, CLEAR, 0.04).toFile(resolve(pub, 'icon-512.png'));
// Maskable: keep the mark inside the central safe zone, on an opaque ground.
await render(svgFile('logo-mark.svg'), 512, T.bg, 0.24).toFile(resolve(pub, 'icon-512-maskable.png'));

writeFileSync(
  resolve(pub, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'HotLoop',
      short_name: 'HotLoop',
      description: 'Automation loops for the real world.',
      start_url: '/',
      display: 'browser',
      background_color: T.lightBg,
      theme_color: T.orange,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ) + '\n',
);
console.log('icons: wrote favicon set and manifest');
