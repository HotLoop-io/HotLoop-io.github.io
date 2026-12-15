// English competitor pages. Titles, heroes, headings, body, FAQs, closing lines and
// button labels come from the rewritten sales copy. Tables and button URLs stay.
import { PILOT, TALK, IOT } from './competitor-links';

export type AltCta = { label: string; href: string; primary?: boolean };
export type AltCopy = {
  slug: string;
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lede: string;
  proof?: string;
  body: string;
  /** Markup the Doc places after the FAQ and before the comparison table. */
  afterFaq?: string;
  table: string;
  /** Last line of the body, directly above the closing buttons. */
  closing: string;
  ctas: AltCta[];
  faqs: { q: string; a: string }[];
  more: { label: string; href: string }[];
};

const ctas = (extra: { label: string; href: string }[] = []): AltCta[] => [
  { label: 'Start the free Pilot', href: PILOT, primary: true },
  { label: 'Talk to an engineer', href: TALK },
  ...extra,
];

const withInstall = (): AltCta[] => [
  { label: 'Start the free Pilot', href: PILOT, primary: true },
  { label: 'Install HotLoop IoT free', href: IOT },
  { label: 'Talk to an engineer', href: TALK },
];

export const PAGES: AltCopy[] = [
  {
    slug: 'kepware-alternative',
    path: '/kepware-alternative/',
    title: 'Kepware Alternative: End the Per-Driver Quote | HotLoop',
    description: 'Replace Kepware with the HotLoop Gateway: 19 native drivers, OPC UA, MQTT, history and alarms in one program. Start the free Pilot.',
    eyebrow: 'Kepware alternative',
    h1: 'The Kepware alternative that reads 100,000 variables in 2.4 seconds and adds no driver fees',
    lede: 'Every new device family adds another line to the Kepware quote. HotLoop Gateway reads your PLCs with 19 native drivers, serves OPC UA, publishes MQTT and keeps the history, all in one program with no license keys.',
    body: `
<p>You are looking for a Kepware alternative because the quote grows every time a new PLC family shows up on your floor. HotLoop Gateway is an OPC UA gateway that reads your equipment with 19 native drivers, serves it over OPC UA, publishes MQTT and Sparkplug B, and keeps the history, all from one program on one box.</p>
<h2>Get a Kepware alternative that also keeps your history and alarms</h2>
<p>Kepware Server connects devices and hands the data to SCADA, MES and the cloud, and then you buy a historian, an alarm package and a write guard to sit beside it. HotLoop Gateway does the same connecting job with the historian, ISA-18.2 alarms and Safe writes inside, so a wrong value is refused before it reaches a live device. The CODESYS driver read a program of over 100,000 variables in 2.4 seconds, which is the speed your SCADA sees when it asks for a full tag list.</p>
<h2>Swap out Kepware without redoing a single SCADA screen</h2>
<p>Your SCADA already reads OPC UA, so it points at the Gateway's OPC UA server and keeps drawing the same screens while the Gateway reads the Modbus, S7 and EtherNet/IP devices that speak other protocols. Because the Gateway also subscribes to the OPC UA servers you already run, you move one driver at a time, keeping Kepware on the lines you have not touched and retiring it where HotLoop is live.</p>
<h2>Stop stitching a historian, an alarm package and a write guard onto an OPC server</h2>
<p>An OPC server stops at the tag, which leaves your team to bolt three more products onto it, while HotLoop keeps going past the tag and gives each role a win:</p>
<ul>
  <li><strong>Operations:</strong> a dead sensor shows as a dead sensor and bad quality stays visible, so nobody trusts a frozen number.</li>
  <li><strong>Engineering:</strong> drivers are compiled into the binary, so you install no plugin and buy no driver pack.</li>
  <li><strong>IT:</strong> one container, one Helm chart or Podman Quadlet file, and no license server to patch.</li>
  <li><strong>Finance:</strong> home use is free, and businesses run HotLoop on EmberNet at no additional cost, starting with a free Pilot.</li>
</ul>
<h2>Put a 15 MB relay in the remote cabinet and run it from the Gateway</h2>
<p>A remote cabinet needs its data upstream without a server inside it, so the Edge Relay polls with the same drivers in about 15 MB, forwards over Sparkplug B and holds readings on disk when the link drops. The Gateway's fleet management restarts it or sends it a new device file, which saves the drive out to the cabinet.</p>
<h2>Prove it on your own PLC before you cancel anything</h2>
<p>Point the free Pilot at the PLC on your bench and read the same tags your current server reads, because your own numbers settle the argument faster than any slide. The Gateway already ran against Ignition 8.3.9 in both directions, and each of its 19 native drivers lists what it was tested against.</p>
<h2>The integrator with 30 sites and a driver bill that grows with every one</h2>
<p>An integrator running 30 sites searches for a Kepware replacement because each new site adds a driver line, while a plant IT lead wants one container and no license server. Both install the Gateway on a spare box and watch the same tags appear in their SCADA by lunch.</p>`,
    faqs: [
      { q: 'Does HotLoop read Kepware\'s own OPC UA server?', a: 'Yes, because the OPC UA driver subscribes to any OPC UA server, HotLoop reads Kepware while you migrate.' },
      { q: 'Can my SCADA read HotLoop?', a: 'Yes, since the Gateway\'s OPC UA server serves everything it collects, and Ignition reads it end to end.' },
    ],
    closing: 'Start the free Pilot this week and your first tags are in your SCADA before the next quote lands.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Kepware Server</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Reach PLCs and meters</th><td>150+ drivers, bought as suites and plug-ins</td><td>19 native drivers compiled into one program, no driver packs</td></tr>
    <tr><th scope="row">Feed SCADA over OPC UA</th><td>OPC UA server</td><td>OPC UA server in Edge and the Gateway, plus an OPC UA client driver</td></tr>
    <tr><th scope="row">Publish to MQTT</th><td>MQTT agent</td><td>MQTT and Sparkplug B built in, with an embedded broker on port 1883</td></tr>
    <tr><th scope="row">Keep history</th><td>Separate historian or database</td><td>Built-in historian, plus writes to PostgreSQL, TimescaleDB, SQL Server, InfluxDB, MySQL and MariaDB</td></tr>
    <tr><th scope="row">Raise alarms</th><td>Handled in SCADA</td><td>ISA-18.2 alarms with paging to ntfy, Gotify, Discord, webhook and email</td></tr>
    <tr><th scope="row">Guard writes</th><td>Handled in SCADA</td><td>Safe writes: eight checks, audited before the value goes out</td></tr>
    <tr><th scope="row">Run a fleet</th><td>Kepware+ Manager</td><td>Fleet management of Edge Relays from the Gateway</td></tr>
    <tr><th scope="row">Price</th><td>Priced to your project, by quote</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'See the 19 drivers your PLCs already speak', href: '/integrations/' }]),
    more: [
      { label: 'OPC UA gateway', href: '/opc-ua-gateway/' },
      { label: 'unified namespace', href: '/unified-namespace/' },
      { label: 'HotLoop Gateway', href: '/gateway/' },
    ],
  },
  {
    slug: 'ignition-edge-alternative',
    path: '/ignition-edge-alternative/',
    title: 'Ignition Edge Alternative: No Per-Box License | HotLoop',
    description: 'Swap Ignition Edge for HotLoop Edge: screens, an OPC UA server, Sparkplug B store and forward and a historian on every box, no license keys.',
    eyebrow: 'Ignition Edge alternative',
    h1: 'The Ignition Edge alternative that drops the $1,950 per-box license and the two-client-view cap',
    lede: 'Ten machines mean ten Ignition Edge licenses at $945 or $1,950 each, with two client views per box. HotLoop Edge puts screens, an OPC UA server, a historian and store and forward on the same box, license-free.',
    body: `
<p>You are shopping for an Ignition Edge alternative because the per-box price multiplies with every machine you add. HotLoop Edge is the box at the machine, giving operators screens, an OPC UA server and a historian, while a queue replays readings when the network comes back, and it is free to use with no license keys.</p>
<h2>Ignition Edge alternative: match the Edge product in your cabinet to its HotLoop twin</h2>
<p>Ignition Edge is a family, so the swap depends on which member you run: Edge IIoT moves data off the machine for $945, and Edge Panel adds the screen for $1,950. HotLoop covers both.</p>
<ul>
  <li><strong>Ignition Edge Panel</strong> matches <strong>HotLoop Edge</strong>, with Glass screens at the machine, panel mode with bigger touch targets, an OPC UA server and Sparkplug B store and forward.</li>
  <li><strong>Ignition Edge IIoT</strong> matches the <strong>HotLoop Edge Relay</strong>, a headless box of about 15 MB that polls, forwards over Sparkplug B and holds readings on disk.</li>
  <li><strong>The Ignition server</strong> is a different matchup, covered on the <a href="/scada-alternative/">SCADA alternative page</a>.</li>
</ul>
<h2>Lose the WAN, keep the line running</h2>
<p>A cut fiber should cost you an IT ticket and not a lost shift, so Edge keeps the screen, the write, the script, the recipe and the alarm running on the box while the uplink is down. When the link returns, readings replay in order and flagged historical, which gives your historian upstream a filled gap and not a hole.</p>
<h2>Put the whole shift on one screen instead of two clients</h2>
<p>Ignition Edge caps you at two concurrent client views, so a shift lead and a technician can lock out the next person who needs the screen. Glass opens in any browser, which lets the shift lead, the technician and a phone watch the same screen at once, and one layout folds from a panel PC down to a phone.</p>
<h2>Keep 90 days of history on the box, not 35 days with no database</h2>
<p>Ignition Edge holds 35 days of internal storage and has no database connectivity, while HotLoop Edge keeps 90 days by default on SQLite, PostgreSQL or TimescaleDB and writes the same history out to your own database.</p>
<h2>Leave the central Ignition server alone and replace the boxes first</h2>
<p>Ignition reads the HotLoop OPC UA server end to end, and HotLoop's Gateway driver ran against Ignition 8.3.9 in both directions, so you can swap the edge boxes first and keep the server your engineers already know.</p>
<h2>What each role gets when the license line disappears</h2>
<ul>
  <li><strong>Operations:</strong> the screen stays up through a network outage.</li>
  <li><strong>Engineering:</strong> every protocol driver ships on every box.</li>
  <li><strong>IT:</strong> about 34 MB, installed with no login and no license key.</li>
  <li><strong>Finance:</strong> the second machine costs what the first one did, which is nothing extra.</li>
</ul>
<h2>The controls engineer staring at twelve license line items</h2>
<p>A controls engineer with twelve machines opens the Ignition Edge quote and sees twelve line items, while a plant manager wants every shift lead on the same screen at once. Both install HotLoop Edge on one box, compare it to the Edge Panel they run, and roll out the rest the same week.</p>`,
    faqs: [
      { q: 'Which HotLoop product matches Ignition Edge Panel?', a: 'HotLoop Edge, with Glass in panel mode on the box at the machine.' },
      { q: 'Which one matches Ignition Edge IIoT?', a: 'The HotLoop Edge Relay when you want a headless box, or IoT when you want history and rules on the box.' },
    ],
    closing: 'Start the free Pilot on your next machine and see the screen live before the next purchase order goes out.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Ignition Edge</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Price per box</th><td>Edge IIoT $945, Edge Panel $1,950, bulk discounts on a schedule</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
    <tr><th scope="row">Operator screens</th><td>Edge Panel, up to 2 concurrent client views</td><td>Glass in any browser, per role, per screen, with panel mode</td></tr>
    <tr><th scope="row">Data off the machine</th><td>Edge IIoT transmits and syncs edge data</td><td>Sparkplug B store and forward in Edge and the Edge Relay</td></tr>
    <tr><th scope="row">History on the box</th><td>35 days internal storage, no database connectivity</td><td>90 days by default in Edge, SQLite, PostgreSQL or TimescaleDB</td></tr>
    <tr><th scope="row">OPC UA server</th><td>Included with Edge modules</td><td>OPC UA server on from the first start</td></tr>
    <tr><th scope="row">Devices and tags</th><td>Unlimited devices and tags</td><td>19 native drivers on every product, no tag limit</td></tr>
    <tr><th scope="row">Footprint</th><td>Runs on edge devices, one project, one tag provider</td><td>About 34 MB, 32-bit boards included</td></tr>
  </tbody>
</table>`,
    ctas: withInstall(),
    more: [
      { label: 'HotLoop Edge', href: '/edge/' },
      { label: 'HotLoop Edge Relay', href: '/edge-relay/' },
      { label: 'SCADA alternative page', href: '/scada-alternative/' },
    ],
  },
  {
    slug: 'grafana-alternative',
    path: '/grafana-alternative/',
    title: 'Grafana Alternative: Plant Screens That Act | HotLoop Glass',
    description: 'Build plant screens operators can act on: HotLoop Glass adds alarms, gated write buttons and one layout from panel to phone. Start the free Pilot.',
    eyebrow: 'Grafana alternative',
    h1: 'A Grafana alternative that lets operators acknowledge the alarm and start the pump from the same screen',
    lede: 'Grafana shows the trend, and then your operator walks to another screen to acknowledge the alarm and restart the pump. HotLoop Glass puts gauges, trends, alarm lists and gated write buttons on every panel and phone, free to use.',
    body: `
<p>Plant teams look for a Grafana alternative the day an operator asks, "Can I press the button from here?" Grafana draws a great trend and stops at the glass, while HotLoop Glass is web HMI that reads your PLCs, shows the trend, raises ISA-18.2 alarms and writes back through Safe writes.</p>
<h2>Grafana alternative: one screen where the operator sees the problem and fixes it</h2>
<p>Glass builds screens from cards: gauges, numbers, trends, entity lists, write buttons, script and recipe buttons, alarm lists, cameras and a floor plan. A shared panel signs operators in by PIN or badge and signs them out when idle, so the audit names a person, and every write meets the same eight checks no matter which screen sends it.</p>
<h2>Drop the five-part stack of collector, database, dashboards, alerts and drivers</h2>
<p>A Grafana plant stack is a collector, a database, Grafana, an alerting setup and a PLC driver for every protocol, and each part needs its own patching. HotLoop ships the 19 drivers, the historian, the alarms and the screens in one program, so you install it on a low-cost box next to a machine and open a browser.</p>
<h2>Keep Grafana for the boardroom while operators work in Glass</h2>
<p>The HotLoop historian writes to PostgreSQL, TimescaleDB, SQL Server, InfluxDB, MySQL and MariaDB, and Grafana reads those databases like any other source. Operators get Glass on the floor and managers keep the Grafana dashboards they built, so nobody has to give up a screen they like.</p>
<h2>Show grey pages so the one alarm in color cannot hide</h2>
<p>A screen that colors everything hides the alarm, so the high-performance view draws ISA-101-style grey pages with color only on what is in alarm, and your operator sees the problem the moment it appears. A trip that cleared before anyone saw it stays on the alarm list until a person acknowledges it.</p>
<h2>Four roles, four reasons to move the floor screens to Glass</h2>
<ul>
  <li><strong>Operations:</strong> alarms, shelving and write buttons on the screen at the machine.</li>
  <li><strong>Engineering:</strong> screens move between installs as files, and CODESYS screen import turns a visualization export into a Glass screen.</li>
  <li><strong>IT:</strong> a browser is the only client, so there is no plugin to patch.</li>
  <li><strong>Finance:</strong> Glass is free to use with no license keys, and businesses run it on EmberNet at no additional cost.</li>
</ul>
<h2>The maintenance supervisor who wants to acknowledge an alarm where the trend lives</h2>
<p>A maintenance supervisor wants to acknowledge an alarm from the screen that shows the trend, while a controls engineer is tired of patching a collector, a database and a plugin for every protocol. Both build one Glass screen against a live PLC and show the plant manager the phone view the same day.</p>`,
    faqs: [
      { q: 'Does HotLoop replace Grafana everywhere?', a: 'Operators work in Glass on the floor, and your analysts keep Grafana on the same databases.' },
      { q: 'Can Glass write to a PLC?', a: 'Yes, through Safe writes, which check permission and write an audit row before the value goes out.' },
    ],
    closing: 'Install HotLoop IoT on any low-cost box tonight and build your first Glass screen in an afternoon.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Grafana</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Draw trends</th><td>Time-series panels over any data source</td><td>Trend cards on the live historian, with quality on every point</td></tr>
    <tr><th scope="row">Reach PLCs</th><td>Needs a collector or plugin per protocol</td><td>19 native drivers in the same program</td></tr>
    <tr><th scope="row">Alarm the operator</th><td>Alert rules that notify</td><td>ISA-18.2 alarms with acknowledge, shelving and paging to ntfy, Gotify, Discord, webhook and email</td></tr>
    <tr><th scope="row">Write to equipment</th><td>Read only</td><td>Write buttons, scripts and recipes through Safe writes</td></tr>
    <tr><th scope="row">Operator sign-in</th><td>Users and teams</td><td>PIN or badge sign-in on shared panels, audit names a person</td></tr>
    <tr><th scope="row">Phone and panel layout</th><td>Dashboards resize</td><td>One layout from panel PC to phone, panel mode with larger touch targets</td></tr>
    <tr><th scope="row">Price</th><td>Free tier; Cloud Pro from $19 a month plus usage</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: withInstall(),
    more: [
      { label: 'Node-RED alternatives', href: '/node-red-alternative/' },
      { label: 'HotLoop Glass', href: '/glass/' },
    ],
  },
  {
    slug: 'ewon-alternative',
    path: '/ewon-alternative/',
    title: 'Ewon Alternative: Cabinet Data, No Cloud Plan | HotLoop',
    description: 'Pull PLC data from remote cabinets with the HotLoop Edge Relay: every driver, Sparkplug B and a disk queue, free to use. Start the free Pilot.',
    eyebrow: 'Ewon alternative',
    h1: 'An Ewon alternative for remote cabinets: 15 MB, 19 protocols, and every reading survives a dropped link',
    lede: 'A PLC three miles from anything still needs its numbers upstream, without a gateway and a cloud plan per cabinet. The HotLoop Edge Relay is a headless 15 MB program that polls 19 protocols and queues through a dead link.',
    body: `
<p>You need an Ewon alternative when every remote cabinet needs a Flexy and a Talk2m plan before it sends a single number. HotLoop gives you the data half for free, because the Edge Relay is a headless program for a low-cost board or a small industrial PC that polls your equipment, forwards every reading as a Sparkplug B edge node and holds readings on disk when the uplink goes away.</p>
<h2>Ewon alternative: a cabinet box with nothing to attack and nothing to mis-click</h2>
<p>The Edge Relay carries no database, no web UI, no login and no write path, which means there is no password to steal and no setpoint to change by accident. A box with nothing to click cannot be clicked wrong, and that is the point of it.</p>
<h2>Read every protocol you own from a box small enough for the cabinet</h2>
<p>The relay uses the same drivers as the Gateway: OPC UA, CODESYS, Modbus, MQTT and Sparkplug B, EtherNet/IP, S7comm, MTConnect, HTTP, SNMP, BACnet/IP and UniFi. It runs on PCs, servers and low-cost boards, 32-bit included, at about 15 MB, so a cabinet with a cheap board in it speaks every dialect on your site.</p>
<h2>Stop driving to the cabinet to restart a box</h2>
<p>The Gateway's fleet management tracks every relay you register and sends a restart or a new device file over the connection the relay already dialed out on. The fleet list shows which version each relay runs, and the commands need no way in to the edge box, so the drive out to the cabinet is gone.</p>
<h2>Fill the gap after a dead cell link instead of explaining a hole in the data</h2>
<p>When the link drops, the relay holds readings on disk, 64 MiB by default, and when the broker returns the queue drains oldest first with each reading flagged historical. Your historian upstream gets the outage filled in, so the monthly report has no missing hours to explain.</p>
<h2>Reach the cabinet through EmberNet with zero inbound ports</h2>
<p>Ewon's Talk2m reaches the machine through a cloud service, while EmberNet reaches it through zero-trust access with zero inbound ports and post-quantum encryption, on the cloud you already run. HotLoop is distributed on EmberNet at no additional cost, so the data path and the access path come from the same place.</p>
<ul>
  <li><strong>Operations:</strong> the data keeps flowing through a bad cell link.</li>
  <li><strong>Engineering:</strong> a bad device file is refused and the old one keeps running.</li>
  <li><strong>IT:</strong> no inbound ports open on the cabinet.</li>
  <li><strong>Finance:</strong> no per-gateway cloud plan for the data path.</li>
</ul>
<h2>The water district with 40 pump cabinets and 40 gateway plans</h2>
<p>A water district runs 40 remote pump cabinets and pays for a gateway and a plan on each, while an integrator needs numbers from a cabinet on a cell link that drops every night. Both put an Edge Relay on the next cabinet, watch the queue replay at sunrise and see the gap filled in.</p>`,
    faqs: [
      { q: 'Does the Edge Relay change anything on the machine?', a: 'No, because it reads and forwards only and has no write path at all.' },
      { q: 'How do I reach a cabinet remotely?', a: 'Use EmberNet zero-trust access, which needs zero inbound ports on the cabinet.' },
    ],
    closing: 'Put one relay on the next cabinet and watch the node come alive in the Gateway, then add the rest the same way.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Ewon Flexy and Talk2m</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Data from the cabinet</th><td>Flexy hardware gateway, bought per cabinet</td><td>Edge Relay software with 19 native drivers, about 15 MB</td></tr>
    <tr><th scope="row">Forward to your systems</th><td>Configured per gateway</td><td>Sparkplug B edge node with births, sequence numbers and deaths</td></tr>
    <tr><th scope="row">Survive a dead link</th><td>Per gateway setup</td><td>Disk queue, 64 MiB by default, replayed oldest first and flagged historical</td></tr>
    <tr><th scope="row">Manage many boxes</th><td>Talk2m portal (M2web) and Ecatcher VPN client</td><td>Gateway fleet management: restart or push a device file over the relay's own outbound connection</td></tr>
    <tr><th scope="row">Remote access plans</th><td>Free with Ewon devices; Light and Pro plans above that</td><td>EmberNet zero-trust access, zero inbound ports</td></tr>
    <tr><th scope="row">Write to the machine</th><td>Per configuration</td><td>None. The relay reads and forwards only</td></tr>
    <tr><th scope="row">Price of the software</th><td>Hardware plus a cloud plan</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Size the 15 MB relay for your next cabinet', href: '/edge-relay/' }]),
    more: [
      { label: 'HotLoop Edge Relay', href: '/edge-relay/' },
      { label: 'Modbus to MQTT', href: '/modbus-to-mqtt/' },
    ],
  },
  {
    slug: 'wonderware-alternative',
    path: '/wonderware-alternative/',
    title: 'Wonderware Alternative: Retire the InTouch Node | HotLoop',
    description: 'Replace Wonderware InTouch screens and System Platform data with HotLoop Glass and the Gateway: browser HMI, alarms, history, no license keys.',
    eyebrow: 'Wonderware alternative',
    h1: 'A Wonderware alternative that moves your InTouch screens into any browser and keeps the alarms and history',
    lede: 'One dead Windows node running InTouch can end a shift. HotLoop Glass puts your screens in a browser, and the Gateway keeps the history and the ISA-18.2 alarms on a low-cost box, with no license keys.',
    body: `
<p>You are looking for a Wonderware alternative because the Windows node running your screens is old and nobody wants to touch it. HotLoop replaces it piece by piece: Glass takes the InTouch role of operator screens in a browser, and the Gateway takes the System Platform role of drivers, history, alarms and a site roll-up.</p>
<h2>Wonderware alternative: replace InTouch, System Platform and the historian one piece at a time</h2>
<ul>
  <li><strong>AVEVA InTouch</strong> matches <strong>HotLoop Glass</strong>, where you build screens from cards, bind them to a panel and sign operators in by PIN or badge.</li>
  <li><strong>AVEVA System Platform</strong> matches the <strong>HotLoop Gateway</strong>, which reads the PLCs, keeps the history, raises ISA-18.2 alarms and rolls up many sites.</li>
  <li><strong>AVEVA Historian</strong> matches the <strong>Gateway's built-in historian</strong>, which also writes to your own PostgreSQL, TimescaleDB, SQL Server, InfluxDB, MySQL or MariaDB.</li>
</ul>
<h2>Open every screen on a phone, a panel or a wall without a Windows client</h2>
<p>Glass is web HMI, so every screen is a URL and one layout folds from a panel PC down to a phone, which means nobody builds the phone version. A shared panel runs full bleed with bigger touch targets and keeps working while the uplink is down.</p>
<h2>Stop the alarm flood from hiding the one trip that matters</h2>
<p>An alarm flood buries the alarm that counts, so HotLoop raises alarms to ISA-18.2 and keeps acknowledged and returned-to-normal separate. A trip that cleared on its own stays on the list until a person acknowledges it, and shelving takes an alarm off the list for up to 24 hours.</p>
<h2>Retire the old node one line at a time instead of in one weekend</h2>
<p>Replace the plant one area at a time by putting a Gateway beside the System Platform node and pointing it at the same PLCs. Move one line's screens to Glass this week and the next line next week, while the Gateway's OPC UA server lets the SCADA you already own read the new data end to end.</p>
<h2>Four reasons plants leave the Windows node behind</h2>
<ul>
  <li><strong>Operations:</strong> a screen that loads in any browser and survives a network outage.</li>
  <li><strong>Engineering:</strong> screens travel as files, and CODESYS screen import turns a visualization export into a Glass screen.</li>
  <li><strong>IT:</strong> no Windows image to patch on the plant floor.</li>
  <li><strong>Finance:</strong> AVEVA sells InTouch as a perpetual license or by Flex subscription, while HotLoop is free to use and businesses run it on EmberNet at no additional cost.</li>
</ul>
<h2>The plant engineer who inherited an InTouch node nobody has the password to</h2>
<p>A plant engineer inherits a Windows node that runs InTouch with a password nobody remembers, while an operations manager wants the screens on the shift leads' phones. Both install HotLoop beside the old node, move one line's screens to Glass and retire the node when the last line moves.</p>`,
    faqs: [
      { q: 'Can HotLoop read my existing PLCs?', a: 'Yes, because it reads 19 protocols natively, your PLC programs stay exactly as they are.' },
      { q: 'What replaces the AVEVA Historian?', a: 'The Gateway\'s built-in historian, with writes to your own database.' },
    ],
    closing: 'Install HotLoop IoT on a low-cost box, point it at one PLC and build the first Glass screen this afternoon.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">AVEVA / Wonderware</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Operator screens</th><td>InTouch HMI</td><td>Glass web HMI, one layout from panel PC to phone</td></tr>
    <tr><th scope="row">Site data and history</th><td>System Platform with AVEVA Historian</td><td>Gateway with built-in historian and writes to your own database</td></tr>
    <tr><th scope="row">Alarms</th><td>InTouch alarm and event handling</td><td>ISA-18.2 alarms, shelving up to 24 hours, paging to ntfy, Gotify, Discord, webhook and email</td></tr>
    <tr><th scope="row">High-performance screens</th><td>Available in the HMI</td><td>ISA-101-style grey pages that color only what is in alarm</td></tr>
    <tr><th scope="row">Client</th><td>Windows nodes</td><td>Any browser</td></tr>
    <tr><th scope="row">Many sites</th><td>Enterprise architecture</td><td>Multi-site roll-up screen, each site keeps its own database</td></tr>
    <tr><th scope="row">Licensing</th><td>Perpetual license or Flex subscription</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: withInstall(),
    more: [
      { label: 'HotLoop Glass', href: '/glass/' },
      { label: 'HotLoop Gateway', href: '/gateway/' },
    ],
  },
  {
    slug: 'osisoft-pi-alternative',
    path: '/osisoft-pi-alternative/',
    title: 'OSIsoft PI Alternative: A Plant Historian, Free | HotLoop',
    description: 'Replace a PI or Canary historian at the plant with the HotLoop Gateway: every reading with its quality, alarms and your own database. Start the free Pilot.',
    eyebrow: 'OSIsoft PI alternative',
    h1: 'An OSIsoft PI alternative that stores every reading with its quality in your own database, free to use',
    lede: 'Another historian license, another server and another thing to patch is what plant history costs today. The HotLoop Gateway keeps every reading with its quality beside the PLC, raises ISA-18.2 alarms and writes to your own database.',
    body: `
<p>You search for an OSIsoft PI alternative when the historian bill grows faster than the plant. HotLoop Gateway is a PLC historian and MQTT historian in one box, storing every PLC reading and every MQTT topic with its quality, while a deadband per tag stops a twitching sensor from filling the disk, and it keeps 90 days by default.</p>
<h2>OSIsoft PI alternative: plant history that lives beside the PLC, not on a licensed server</h2>
<p>History belongs next to the machine, so the Gateway collects with 19 native drivers and there is no interface node to license for each protocol. A dead sensor reads as bad quality, which means a trend tells the truth about a failed instrument instead of drawing a flat line.</p>
<h2>Query your plant history with plain SQL instead of a vendor client</h2>
<p>Historian targets write the same history to PostgreSQL, TimescaleDB, SQL Server, InfluxDB, MySQL or MariaDB, so you own the tables and any BI tool or Python script reads them with no vendor client. A Kafka event stream carries events out as they happen, which keeps your analysts off the plant network.</p>
<h2>Send reports that count only the good readings and say how many they dropped</h2>
<p>The Gateway sends historian numbers on a schedule as CSV or HTML, stored and emailed, and only good readings count. Every row says how many it threw out, so the number in the monthly report is a number you can defend.</p>
<h2>Canary and PI buyers want the same thing, a durable tag store without the license</h2>
<p>Canary Labs and PI System buyers both need a fast, durable store for plant tags, so HotLoop stores the tags, serves them back over OPC UA and plots them on Glass trend cards. Plants run HotLoop beside the existing historian first, compare the numbers and then retire the old server.</p>
<h2>Stop buying a second product for alarms and screens</h2>
<p>A historian that cannot alarm forces you to buy another product, so the Gateway raises ISA-18.2 alarms and draws screens in the browser with Glass. The logbook puts state changes, writes, alarms and rule runs on one timeline, which turns "what happened right before?" into one list.</p>
<ul>
  <li><strong>Operations:</strong> trends and alarms on the same screen.</li>
  <li><strong>Engineering:</strong> tag identity stays put, so a re-imported tag during a PLC change keeps its rules.</li>
  <li><strong>IT:</strong> your database and your backups.</li>
  <li><strong>Finance:</strong> no per-tag or per-server historian license.</li>
</ul>
<h2>The site engineer paying a historian license for 5,000 tags</h2>
<p>A site engineer pays a historian license for a plant with 5,000 tags, while a reliability analyst wants the history in a SQL table she can query today. Both start the Gateway beside the old historian and plot the same tag from both on one trend, and they move over when the lines match.</p>`,
    faqs: [
      { q: 'Can I query the history with SQL?', a: 'Yes, because the historian writes to PostgreSQL, TimescaleDB, SQL Server, MySQL and MariaDB, you own the tables.' },
      { q: 'Does HotLoop keep bad readings out of reports?', a: 'Yes, since scheduled reports count only good readings and every row says how many it dropped.' },
    ],
    closing: 'Start the free Pilot, point the Gateway at the PLCs you already historize and put both histories on one trend.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">PI System / Canary</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Collect from PLCs</th><td>Interfaces and connectors per source</td><td>19 native drivers compiled into one program</td></tr>
    <tr><th scope="row">Store with quality</th><td>Historian archive</td><td>Every reading kept with its quality, deadband per tag</td></tr>
    <tr><th scope="row">Own your data</th><td>Vendor archive format</td><td>Writes to PostgreSQL, TimescaleDB, SQL Server, InfluxDB, MySQL and MariaDB</td></tr>
    <tr><th scope="row">Alarms</th><td>Separate alarm tooling</td><td>ISA-18.2 alarms built in</td></tr>
    <tr><th scope="row">Reports</th><td>Separate reporting tools</td><td>Scheduled CSV or HTML reports, good readings only</td></tr>
    <tr><th scope="row">Screens</th><td>PI Vision</td><td>Glass trend cards, panel to phone</td></tr>
    <tr><th scope="row">Price</th><td>Licensed and quoted by the vendor</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Put your plant history in your own database', href: '/gateway/#historian' }]),
    more: [
      { label: 'HotLoop Gateway', href: '/gateway/' },
      { label: 'PLC historian', href: '/gateway/#historian' },
    ],
  },
  {
    slug: 'highbyte-alternative',
    path: '/highbyte-alternative/',
    title: 'HighByte Alternative: Skip the $18,500 Hub | HotLoop',
    description: 'Build a unified namespace without an $18,500 hub: Edge Relays, an MQTT broker and the Gateway as Sparkplug host, free to use. Start the free Pilot.',
    eyebrow: 'HighByte alternative',
    h1: 'A HighByte alternative: build your unified namespace from Edge Relay, broker and Gateway for $0 in licenses',
    lede: 'Your machines speak ten protocols and IT wants one namespace, without an $18,500 annual hub. HotLoop gives you Edge Relays at the machine, an MQTT broker as the hub and a Gateway as Sparkplug B primary host, free to use.',
    body: `
<p>A HighByte alternative has to do one job, which is to put every machine's data in one named place. HotLoop does it with three parts, so Edge Relays publish from the machine, the MQTT broker carries the namespace, and the Gateway acts as the Sparkplug B primary host that keeps the history and the alarms.</p>
<h2>HighByte alternative: three HotLoop roles that replace a hub subscription</h2>
<ul>
  <li><strong>Edge node:</strong> the Edge Relay polls the machine with 19 native drivers and publishes Sparkplug B, with a disk queue for outages.</li>
  <li><strong>Hub:</strong> the embedded MQTT broker is on by default, and you can point HotLoop at your own broker when fan-out grows.</li>
  <li><strong>Primary host:</strong> the Gateway tracks every node's births and deaths, keeps the history and raises the alarms.</li>
</ul>
<h2>Model a motor once and keep the rules alive when the PLC changes</h2>
<p>DataOps means models, so HotLoop turns every signal into an entity whose identity stays put, and a motor, a valve or a loop becomes one entity built from the tags that make it up. The plant tree arranges everything on ISA-95, from enterprise down to equipment, so when you replace a PLC your rules keep working.</p>
<h2>Trust every value because the Gateway announces when it drops</h2>
<p>The Gateway publishes a retained STATE birth with a matching will, so edge nodes see the host drop and stop waiting on a timeout. It tracks each node's sequence number and asks for a rebirth when one goes missing, which means a value in the namespace means something.</p>
<h2>Go live with one machine this afternoon, then add the rest by file</h2>
<p>Put one Edge Relay on one machine, point it at the broker and watch the node come alive in the Gateway, then add the next machine the same way. A pushed device file applies live, so adding a device is no longer a visit to the box.</p>
<h2>Cut the license line from five figures to zero</h2>
<p>HighByte Intelligence Hub is an annual subscription that starts at $18,500 for Professional, while HotLoop is free to use and businesses run it on EmberNet at no additional cost, starting with a free Pilot.</p>
<ul>
  <li><strong>Operations:</strong> a node that drops shows as dropped, with the history beside it.</li>
  <li><strong>Engineering:</strong> the whole namespace is files and Helm values you can read.</li>
  <li><strong>IT:</strong> your broker, your topics and your names.</li>
  <li><strong>Finance:</strong> the license line item is zero.</li>
</ul>
<h2>The IT architect handed a namespace mandate and an $18,500 quote</h2>
<p>An IT architect gets a mandate to build a unified namespace and finds a five-figure annual quote, while an OT engineer wants the namespace to carry alarms and history and not only a data hub. Both put the first Edge Relay on a machine and see the node appear in the Gateway the same afternoon.</p>`,
    faqs: [
      { q: 'Can I bring my own broker?', a: 'Yes, you can point the Gateway and Edge Relay at Mosquitto, EMQX, HiveMQ or any MQTT broker.' },
      { q: 'Does it speak Sparkplug B?', a: 'Yes, since the Edge Relay is an edge node and the Gateway is a primary host.' },
    ],
    closing: 'Start the free Pilot with one Edge Relay and the Gateway, and you have a live namespace by the end of the week.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">HighByte Intelligence Hub</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Connect to sources</th><td>Connectors to PLCs, databases and APIs</td><td>19 native drivers, including CODESYS, OPC UA, Modbus, EtherNet/IP, S7comm, BACnet/IP and MQTT</td></tr>
    <tr><th scope="row">Model the data</th><td>Data models and pipelines</td><td>Equipment entities on an ISA-95 plant tree</td></tr>
    <tr><th scope="row">Namespace hub</th><td>Embedded MQTT broker and UNS client</td><td>Embedded MQTT broker, or your own Mosquitto or EMQX</td></tr>
    <tr><th scope="row">Edge publishing</th><td>Edge deployment of the hub</td><td>Edge Relay, a Sparkplug B edge node with a disk queue</td></tr>
    <tr><th scope="row">History and alarms</th><td>Not the hub's job</td><td>Gateway historian and ISA-18.2 alarms</td></tr>
    <tr><th scope="row">Agent access</th><td>MCP Services</td><td>MCP server with more than 170 tools, writes behind Safe writes</td></tr>
    <tr><th scope="row">Price</th><td>Annual subscription: Professional $18,500, Factory Starter Pack $50,000, Data Center Starter Pack $65,000</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Build your namespace one machine at a time', href: '/unified-namespace/' }]),
    more: [
      { label: 'unified namespace', href: '/unified-namespace/' },
      { label: 'MQTT broker', href: '/mqtt-broker/' },
    ],
  },
  {
    slug: 'telegraf-alternative',
    path: '/telegraf-alternative/',
    title: 'Telegraf Alternative: Gap-Free PLC Data | HotLoop',
    description: 'Collect PLC data with the HotLoop Edge Relay: 19 native drivers, Sparkplug B, a disk queue and quality on every reading. Start the free Pilot.',
    eyebrow: 'Telegraf alternative',
    h1: 'A Telegraf alternative built for PLCs: 19 native drivers, and a bad reading says it is bad',
    lede: 'Telegraf collects server metrics, but a PLC needs quality, an in-order replay after an outage and a safe path for writes. The HotLoop Edge Relay polls 19 protocols, queues to disk through a dead link and forwards over Sparkplug B.',
    body: `
<p>You want a Telegraf alternative because a plant is not a server rack, and a PLC register is not a CPU metric. A dead sensor has to read bad and a lost link has to replay in order, which is what the HotLoop Edge Relay was made to do.</p>
<h2>Telegraf alternative: a collector that knows a PLC is not a server</h2>
<p>One program of about 15 MB reads OPC UA, CODESYS, Modbus TCP and RTU, MQTT and Sparkplug B, EtherNet/IP, S7comm, MTConnect, HTTP, SNMP, BACnet/IP and UniFi. Every reading keeps its quality, so a failed read shows as bad and stays out of your averages.</p>
<h2>Replay a night offline in order, flagged historical</h2>
<p>When the uplink drops, the relay holds readings on disk, 64 MiB by default, and when the broker returns the queue drains oldest first with each reading flagged historical. Your database gets the gap filled in, and nobody mistakes a replay for a live value.</p>
<h2>Change a thousand tags with one file that applies live</h2>
<p>Devices and tags come from one file, and a bad file is refused while the old one keeps running. A file the Gateway pushes applies the moment it lands, so new devices connect, removed ones let go and untouched ones keep their sessions.</p>
<h2>Keep your InfluxDB and your Grafana boards and swap only the fragile collector</h2>
<p>Telegraf teams usually land data in InfluxDB, and the Gateway's historian writes to InfluxDB, PostgreSQL, TimescaleDB, SQL Server, MySQL and MariaDB. You keep the database and the boards you built, and you replace a fragile collector config with a relay that understands PLCs.</p>
<h2>Gain the alarms, screens and safe writes you would otherwise build yourself</h2>
<ul>
  <li><strong>Operations:</strong> alarms that follow ISA-18.2, and screens in a browser.</li>
  <li><strong>Engineering:</strong> a CODESYS runtime is read by its own variable names, such as Application.GVL_Line.rTemp.</li>
  <li><strong>IT:</strong> a headless program with no database, no UI and no login on the box.</li>
  <li><strong>Finance:</strong> Telegraf is free under an MIT license and HotLoop is free to use, with HotLoop adding the alarms, screens and safe writes you would otherwise build.</li>
</ul>
<h2>Commission it in an afternoon and trust the first reading the same day</h2>
<p>Add the device with its protocol and address, list the registers or tags you want, and the relay publishes them. Check one value you already know on the PLC, then trust the rest, so your first live reading lands in your namespace the same day.</p>
<h2>The data engineer babysitting a Telegraf config with a plugin for every protocol</h2>
<p>A data engineer maintains a Telegraf config with a plugin for every protocol and no idea what a bad reading means, while a controls engineer needs the plant data to survive a night offline. Both run the Edge Relay on one PLC for a day and compare the gap-free history.</p>`,
    faqs: [
      { q: 'Can I keep InfluxDB?', a: 'Yes, since the Gateway\'s historian targets include InfluxDB.' },
      { q: 'Does HotLoop run on a Raspberry Pi class board?', a: 'Yes, because the Edge Relay runs on low-cost boards, 32-bit ARM included.' },
    ],
    closing: 'Start the free Pilot, put one relay on a PLC and compare it to your Telegraf input for a day.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Telegraf</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Collect from PLCs</th><td>Input plugins you configure per protocol</td><td>19 native drivers in one program, all on by default</td></tr>
    <tr><th scope="row">Reading quality</th><td>Metric values</td><td>Every reading keeps its quality, a failed read is bad</td></tr>
    <tr><th scope="row">Survive a dead link</th><td>Output buffer in memory</td><td>Disk queue, 64 MiB by default, replayed oldest first and flagged historical</td></tr>
    <tr><th scope="row">Industrial publish format</th><td>Output plugins</td><td>Sparkplug B edge node or plain MQTT topics</td></tr>
    <tr><th scope="row">Fleet control</th><td>Config management of your own</td><td>Gateway fleet management pushes a device file over the relay's connection</td></tr>
    <tr><th scope="row">Alarms and screens</th><td>Not included</td><td>ISA-18.2 alarms and Glass screens on the Gateway</td></tr>
    <tr><th scope="row">License and price</th><td>MIT license, free</td><td>HotLoop Source License Agreement 1.0, source included, free to use</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Size the 15 MB relay for your next cabinet', href: '/edge-relay/' }]),
    more: [
      { label: 'Node-RED alternatives', href: '/node-red-alternative/' },
      { label: 'HotLoop Edge Relay', href: '/edge-relay/' },
    ],
  },
  {
    slug: 'hivemq-alternative',
    path: '/hivemq-alternative/',
    title: 'HiveMQ Alternative: An MQTT Broker Built In | HotLoop',
    description: 'Run an MQTT broker inside the program that reads your PLCs: per-topic logins, Sparkplug B primary host, history and alarms. Start the free Pilot.',
    eyebrow: 'HiveMQ alternative',
    h1: 'A HiveMQ alternative: an MQTT broker inside the program that reads your PLCs, switched on by default',
    lede: 'A plant broker should not be a second project with its own cluster and bill. HotLoop runs an MQTT broker in the same program as 19 PLC drivers, on by default, with per-topic logins checked on every message.',
    body: `
<p>You look for a HiveMQ alternative when you want a plant broker without a cluster to run. HotLoop runs an MQTT broker in the same program that reads your PLCs, on by default in IoT and the Gateway and listening on port 1883, so one low-cost box next to a machine becomes the whole setup.</p>
<h2>HiveMQ alternative: skip the broker project because the drivers already feed one</h2>
<p>Nineteen native drivers feed the broker, machines publish their readings to one hub and everything else reads from that hub, so nobody wires into the machine again. You skip a separate server, a separate install and a separate bill.</p>
<h2>Keep a $12 smart plug away from your boiler's command topic</h2>
<p>A twelve dollar plug has no business near your boiler, so broker logins carry publish and subscribe rules per topic and HotLoop checks them on every message. A plug's login can't publish to the boiler's command topic, because you decide who talks to what and the broker enforces it.</p>
<h2>Run Sparkplug B the way the spec says, with the history beside it</h2>
<p>The Gateway plays the Sparkplug B primary host by publishing a retained STATE birth with a matching will, tracking each node's sequence number and asking for a rebirth when one goes missing. A dropped node shows as dropped, with the history and the alarms right beside it.</p>
<h2>Keep every reading when the link to the broker drops</h2>
<p>The Edge Relay publishes to the broker as Sparkplug B or plain topics, and when the link drops it queues readings to disk. When the broker returns the queue drains oldest first, each reading marked historical, so the gap backfills itself.</p>
<h2>Grow to HiveMQ later without redoing a single topic</h2>
<p>Run the embedded broker for a single plant and a handful of relays, and when many sites or heavy fan-out arrive, point HotLoop at HiveMQ, Mosquitto, EMQX or any other dedicated broker. Your drivers, topics and namespace stay as they are.</p>
<ul>
  <li><strong>Operations:</strong> alarms on the topics that matter.</li>
  <li><strong>Engineering:</strong> one namespace for plain MQTT and Sparkplug B.</li>
  <li><strong>IT:</strong> per-topic rules and no extra server to patch.</li>
  <li><strong>Finance:</strong> HiveMQ's self-managed Factory Optimized plan runs $299 to $499 a month, while the HotLoop broker is free to use and businesses run it on EmberNet at no additional cost.</li>
</ul>
<h2>The plant IT lead asked for a broker for the new line and no cluster project</h2>
<p>A plant IT lead is asked for a broker for the new line and wants no cluster project, while a controls engineer wants a broker that knows what a PLC is. Both turn on the embedded broker, publish one PLC and have a working namespace before the meeting ends.</p>`,
    faqs: [
      { q: 'Is the broker on by default?', a: 'Yes, in IoT and the Gateway, listening on port 1883.' },
      { q: 'Can I move to a dedicated broker later?', a: 'Yes, and your drivers, topics and namespace stay exactly as they are.' },
    ],
    closing: 'Start the free Pilot and turn on the broker, and your first machine publishes within minutes.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">HiveMQ</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Plant-floor broker</th><td>Factory Optimized plan, 1,000 msg/s and 50 connections</td><td>Embedded broker in IoT and the Gateway, on by default on port 1883</td></tr>
    <tr><th scope="row">Reach PLCs</th><td>Needs a bridge or gateway</td><td>19 native drivers feed the broker directly</td></tr>
    <tr><th scope="row">Topic security</th><td>Authentication and authorization</td><td>Per-topic publish and subscribe rules, checked on every message</td></tr>
    <tr><th scope="row">Sparkplug B</th><td>Supported on the platform</td><td>Primary host in the Gateway, edge node in the Edge Relay</td></tr>
    <tr><th scope="row">Outage handling</th><td>Cluster and persistence</td><td>Edge Relay disk queue, replayed oldest first and flagged historical</td></tr>
    <tr><th scope="row">History and alarms</th><td>Separate products</td><td>Gateway historian and ISA-18.2 alarms in the same program</td></tr>
    <tr><th scope="row">Price</th><td>Lab free; self-managed from $299 to $499 a month; Enterprise by capacity</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Check the broker\'s per-topic security specs', href: '/mqtt-broker/' }]),
    more: [
      { label: 'MQTT broker', href: '/mqtt-broker/' },
      { label: 'unified namespace', href: '/unified-namespace/' },
    ],
  },
  {
    slug: 'emqx-alternative',
    path: '/emqx-alternative/',
    title: 'EMQX Alternative: Broker, Drivers, Alarms in One | HotLoop',
    description: 'Get an MQTT broker, 19 PLC drivers, a store-and-forward relay and alarms in one free program. Compare EMQX Neuron with the Edge Relay.',
    eyebrow: 'EMQX alternative',
    h1: 'An EMQX alternative that ships the broker, the PLC drivers and the alarms in one free program',
    lede: 'EMQX is a strong broker, but your PLCs still need drivers and your operators still need alarms. HotLoop ships the broker, 19 native drivers, an Edge Relay and ISA-18.2 alarms in one free program.',
    body: `
<p>An EMQX alternative for a plant has to cover more than the broker, because someone still has to read the PLCs, queue the data through outages and tell an operator when a value trips. HotLoop does all four in one program: broker, drivers, store and forward, and alarms.</p>
<h2>EMQX alternative: four pieces you stitch together today, in one program</h2>
<ul>
  <li><strong>EMQX broker</strong> matches the <strong>HotLoop embedded MQTT broker</strong>, on by default in IoT and the Gateway.</li>
  <li><strong>EMQX Neuron</strong>, the industrial gateway, matches the <strong>HotLoop Edge Relay</strong>, a headless Sparkplug B edge node.</li>
  <li><strong>EMQX rule engine</strong> matches <strong>Cascade workflows</strong> and HotLoop automations, which turn an alarm, a webhook or an MQTT burst into a checkpointed job.</li>
  <li><strong>Mosquitto</strong> users get the same broker with logins, history and screens attached.</li>
</ul>
<h2>Publish PLC registers with the word order the vendor manual prints</h2>
<p>Nineteen native drivers publish into the broker with no plugin and no driver pack. Modbus registers keep the word order the vendor manual prints, so a float across two registers lands as the number you meant and not a plausible wrong one.</p>
<h2>Lock every topic so a cheap plug cannot reach the boiler</h2>
<p>Broker logins carry publish and subscribe rules for each topic, and HotLoop checks them on every message, so a cheap plug's login can't reach the boiler's command topic.</p>
<h2>Finish the 2 a.m. maintenance ticket even when the box reboots mid-job</h2>
<p>An alarm trips at 2 a.m. and the maintenance ticket has to exist by morning, so Cascade checkpoints every step and a pulled plug halfway through resumes when the box comes back. A webhook that arrives while Cascade is down waits in a durable inbox, which means no job is lost to a bad hour.</p>
<h2>Start on the embedded broker and point at EMQX when fan-out grows</h2>
<p>Start on the embedded broker for one plant, and when sites and fan-out grow, point HotLoop at EMQX, Mosquitto or any dedicated broker while your drivers and namespace stay as they are.</p>
<ul>
  <li><strong>Operations:</strong> alarms and acknowledgement on the same topics.</li>
  <li><strong>Engineering:</strong> one namespace for plain MQTT and Sparkplug B.</li>
  <li><strong>IT:</strong> the broker, the relay and the workflows ship as Helm or Podman Quadlet.</li>
  <li><strong>Finance:</strong> EMQX Dedicated Flex starts at $0.32 an hour, about $234 a month, while the HotLoop broker is free to use.</li>
</ul>
<h2>The Mosquitto user who outgrew a text config file</h2>
<p>A Mosquitto user outgrows a text config and wants logins, history and screens attached, while an integrator wants a broker and an industrial gateway that arrive together. Both install HotLoop IoT, publish a PLC and have alarms on the same topics by the end of the day.</p>`,
    faqs: [
      { q: 'What replaces EMQX Neuron?', a: 'The HotLoop Edge Relay, a headless Sparkplug B edge node with 19 native drivers.' },
      { q: 'Can HotLoop sit in front of EMQX?', a: 'Yes, because you can point the Gateway and Edge Relay at your EMQX broker.' },
    ],
    closing: 'Start the free Pilot and publish your first PLC to the embedded broker today.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">EMQX</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">MQTT broker</th><td>EMQX Broker: Serverless, Dedicated Flex, BYOC or Enterprise</td><td>Embedded broker on port 1883 in IoT and the Gateway</td></tr>
    <tr><th scope="row">Industrial gateway</th><td>EMQX Neuron</td><td>Edge Relay, about 15 MB, 19 native drivers, Sparkplug B edge node</td></tr>
    <tr><th scope="row">Rules and workflows</th><td>Rule engine</td><td>Cascade workflows with checkpointed steps, plus HotLoop automations</td></tr>
    <tr><th scope="row">Alarms and screens</th><td>Not in the broker</td><td>ISA-18.2 alarms and Glass screens</td></tr>
    <tr><th scope="row">Topic security</th><td>ACL and authentication</td><td>Per-topic publish and subscribe rules, checked on every message</td></tr>
    <tr><th scope="row">Primary host</th><td>Sparkplug support</td><td>Gateway as Sparkplug B primary host with STATE birth and rebirth requests</td></tr>
    <tr><th scope="row">Price</th><td>Serverless $0 a month free tier; Dedicated Flex from $0.32 an hour, about $234 a month</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Finish the 2 a.m. ticket even after a reboot', href: '/cascade/' }]),
    more: [
      { label: 'Node-RED alternatives', href: '/node-red-alternative/' },
      { label: 'HotLoop Cascade', href: '/cascade/' },
      { label: 'MQTT broker', href: '/mqtt-broker/' },
    ],
  },
  {
    slug: 'factorytalk-alternative',
    path: '/factorytalk-alternative/',
    title: 'FactoryTalk Alternative: Free Web HMI | HotLoop Glass',
    description: 'Replace FactoryTalk View and Optix screens with HotLoop Glass: browser HMI, ISA-101 views and ISA-18.2 alarms, free to use. Start the free Pilot.',
    eyebrow: 'FactoryTalk alternative',
    h1: 'A FactoryTalk alternative that puts your Allen-Bradley screens in any browser with no per-panel license',
    lede: 'Every new machine adds another FactoryTalk panel license to the quote. HotLoop Glass reads your Allen-Bradley controllers over EtherNet/IP and draws the screen in a browser, on a panel PC or a phone, free to use.',
    body: `
<p>You are comparing a FactoryTalk alternative because every new machine adds a screen license to the quote. HotLoop Glass reads your Allen-Bradley controllers over EtherNet/IP and draws the operator screen in a browser, while the same program keeps the history and raises the alarms.</p>
<h2>FactoryTalk alternative: match View ME, View SE and Optix to a HotLoop product</h2>
<ul>
  <li><strong>FactoryTalk View ME and machine panels</strong> match <strong>HotLoop Edge</strong> on a low-cost box at the machine, with Glass in panel mode.</li>
  <li><strong>FactoryTalk View SE</strong> matches the <strong>HotLoop Gateway</strong> with Glass screens for a site and a roll-up of many.</li>
  <li><strong>FactoryTalk Optix</strong> matches <strong>Glass</strong> too, with web HMI and one layout from panel to phone.</li>
</ul>
<h2>Keep the screen alive at the machine when the network three buildings away dies</h2>
<p>A machine's screen should not depend on a network three buildings away, so Edge runs on the box beside the machine and panel mode opens the screen full bleed with bigger touch targets, working with the uplink down. A shared panel signs operators in by PIN or badge, which means the audit names a person.</p>
<h2>See the alarm first with grey pages that color only what is wrong</h2>
<p>Glass draws ISA-101-style grey pages with grey equipment and pipes, a darker fill for running and color only on what is in alarm. Alarms follow ISA-18.2, so a trip that cleared before anyone saw it stays on the list for a person to acknowledge.</p>
<h2>Read ControlLogix, CompactLogix and Micro820 without touching the PLC program</h2>
<p>HotLoop's EtherNet/IP driver reads ControlLogix, CompactLogix and Micro820 controllers by tag name, run on bare metal, and nothing changes in the controller. Every write from a screen crosses Safe writes, so a wrong value is refused before it reaches the machine.</p>
<h2>Rebuild one machine's screen in an afternoon, then copy it as a file</h2>
<p>Put Edge beside one machine and rebuild that screen from cards: gauges, trends, write buttons, alarm lists and a floor plan. Screens travel as files, so the second machine takes minutes instead of another engineering project.</p>
<ul>
  <li><strong>Operations:</strong> the same screen on the panel and on a phone.</li>
  <li><strong>Engineering:</strong> 19 drivers on every box, so the next controller costs nothing extra.</li>
  <li><strong>IT:</strong> a browser is the only client.</li>
  <li><strong>Finance:</strong> no runtime license per panel, and businesses run HotLoop on EmberNet at no additional cost.</li>
</ul>
<h2>The OEM engineer shipping 50 machines a year with a panel license on every one</h2>
<p>An OEM engineer ships 50 machines a year and pays a panel license on every one, while a plant electrician wants the same screen on the HMI and on a phone. Both build one machine's screen in Glass, run it against a controller and price the rest at zero.</p>`,
    faqs: [
      { q: 'Does HotLoop read Logix controllers?', a: 'Yes, since the EtherNet/IP driver reads ControlLogix, CompactLogix and Micro820 tags by name.' },
      { q: 'Can screens move between machines?', a: 'Yes, because a screen exports from one install and imports into the next as a file.' },
    ],
    closing: 'Start the free Pilot and build one Glass screen against a controller on your bench.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Rockwell FactoryTalk</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Machine-level HMI</th><td>FactoryTalk View ME and Optix</td><td>HotLoop Edge with Glass in panel mode</td></tr>
    <tr><th scope="row">Supervisory HMI</th><td>FactoryTalk View SE</td><td>HotLoop Gateway with Glass screens and a multi-site roll-up</td></tr>
    <tr><th scope="row">Web access</th><td>Optix web client</td><td>Every Glass screen is a URL</td></tr>
    <tr><th scope="row">Allen-Bradley connectivity</th><td>FactoryTalk Linx</td><td>Native EtherNet/IP driver for ControlLogix, CompactLogix and Micro820</td></tr>
    <tr><th scope="row">Alarms</th><td>FactoryTalk Alarms and Events</td><td>ISA-18.2 alarms with paging and shelving</td></tr>
    <tr><th scope="row">Operator sign-in</th><td>FactoryTalk Security</td><td>PIN or badge sign-in, per role and per screen</td></tr>
    <tr><th scope="row">Licensing</th><td>Quoted by Rockwell and its distributors</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: withInstall(),
    more: [
      { label: 'HotLoop Glass', href: '/glass/' },
      { label: 'HotLoop Edge', href: '/edge/' },
      { label: 'EtherNet/IP driver', href: '/integrations/ethernet-ip/' },
    ],
  },
  {
    slug: 'wincc-alternative',
    path: '/wincc-alternative/',
    title: 'WinCC Alternative: Browser HMI for S7 PLCs | HotLoop',
    description: 'Replace WinCC screens with HotLoop Glass: S7comm driver, browser HMI, ISA-101 views and ISA-18.2 alarms, free to use. Start the free Pilot.',
    eyebrow: 'WinCC alternative',
    h1: 'A WinCC alternative that reads your Siemens PLCs and draws the screen in any browser',
    lede: 'A WinCC project ties your screens to one engineering tool and one license per panel. HotLoop Glass reads S7 PLCs with a native driver and draws high-performance screens on every panel, wall and phone, free to use.',
    body: `
<p>You search for a WinCC alternative when the next panel means another license and another TIA Portal project. HotLoop reads your Siemens controllers with its S7comm driver and puts the operator screen in a browser, with the history and alarms in the same program.</p>
<h2>WinCC alternative: read S7-300 to S7-1500 and the CODESYS line next door on one screen</h2>
<p>HotLoop reads S7-300, S7-400, S7-1200 and S7-1500 controllers with a native S7comm driver, tested on bare metal. It also reads OPC UA, Modbus TCP, EtherNet/IP and CODESYS, so the mixed line next door joins the same screen while your S7 program stays as it is.</p>
<h2>Build screens from cards and move them between installs as a file</h2>
<p>Glass builds web HMI from gauges, numbers, trends, entity lists, write buttons, script and recipe buttons, alarm lists, cameras and a floor plan. One layout folds from a panel PC to a phone, and a finished screen exports from one install and imports into the next.</p>
<h2>Show operators grey pages that color only what is in alarm</h2>
<p>The high-performance view draws grey pages and colors only what is in alarm, so your team sees the state of the line and not a wall of color. Process symbols draw a P&amp;ID with motor and valve faceplates on top.</p>
<h2>Page the right person and keep the history in your own database</h2>
<p>Alarms follow ISA-18.2, with acknowledged and returned-to-normal kept separate, and they page to ntfy, Gotify, Discord, webhook and email. The historian writes to PostgreSQL, TimescaleDB, SQL Server, InfluxDB, MySQL and MariaDB, so your analysts query the history without a vendor client.</p>
<h2>Refuse a wrong setpoint before it reaches the machine</h2>
<p>Every write from a screen, a rule, a script or an agent crosses one gate, where eight checks run in fixed order and the audit row is written before the value goes out. A value outside its range is refused, which protects the machine from a mistyped number.</p>
<h2>Keep TIA Portal online while HotLoop reads the PLC</h2>
<p>HotLoop uses the plain S7 connection type, so an engineer can still go online with TIA Portal while the data keeps flowing. Commission the screen against a value you already know on the PLC, and your operators trust it from the first shift.</p>
<ul>
  <li><strong>Operations:</strong> the screen keeps running when the network is down.</li>
  <li><strong>Engineering:</strong> one tool for S7, CODESYS, Modbus and EtherNet/IP controllers.</li>
  <li><strong>IT:</strong> no client install, because any browser works.</li>
  <li><strong>Finance:</strong> no per-panel runtime license, and businesses run HotLoop on EmberNet at no additional cost.</li>
</ul>
<h2>The maintenance lead running a Siemens line and a CODESYS line with two HMI tools</h2>
<p>A maintenance lead has a Siemens line and a CODESYS line and two HMI tools to support, while an engineer wants screens that open on a phone without a runtime. Both point HotLoop at an S7 controller and a CODESYS controller and draw one screen over both.</p>`,
    faqs: [
      { q: 'Does HotLoop read S7 PLCs?', a: 'Yes, because the S7comm driver was tested on bare metal.' },
      { q: 'Can I import a CODESYS screen?', a: 'Yes, since CODESYS screen import turns a visualization export into a Glass screen.' },
    ],
    closing: 'Start the free Pilot, point it at an S7 controller on your bench and draw the first screen this week.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Siemens WinCC</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Siemens connectivity</th><td>Native to the Siemens engineering stack</td><td>Native S7comm driver, tested on bare metal</td></tr>
    <tr><th scope="row">Other brands on the line</th><td>Through drivers and options</td><td>19 native drivers on every box</td></tr>
    <tr><th scope="row">Screens</th><td>WinCC project screens</td><td>Glass web HMI, one layout from panel PC to phone</td></tr>
    <tr><th scope="row">High-performance look</th><td>Library faceplates</td><td>ISA-101 grey pages with process symbols and faceplates</td></tr>
    <tr><th scope="row">Alarms</th><td>WinCC alarm system</td><td>ISA-18.2 alarms with shelving and paging</td></tr>
    <tr><th scope="row">Client</th><td>Runtime and web options</td><td>Any browser</td></tr>
    <tr><th scope="row">Licensing</th><td>Quoted by Siemens and its partners</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Build your first Glass screen from ready-made cards', href: '/glass/' }]),
    more: [
      { label: 'HotLoop Glass', href: '/glass/' },
      { label: 'S7comm driver', href: '/integrations/s7comm/' },
    ],
  },
  {
    slug: 'litmus-edge-alternative',
    path: '/litmus-edge-alternative/',
    title: 'Litmus Edge Alternative: Edge Platform, Free | HotLoop',
    description: 'Run an industrial edge platform without a $1,500 monthly plan: drivers, broker, historian, screens and workflows on one box. Start the free Pilot.',
    eyebrow: 'Litmus Edge alternative',
    h1: 'A Litmus Edge alternative with 19 drivers, a broker and a historian on one box for $0 in licenses',
    lede: 'Litmus Edge starts at $1,500 a month before your pilot reads its first tag. HotLoop Edge gives you native drivers, an OPC UA server, a historian, Glass screens and store and forward on the same box, free to use.',
    body: `
<p>You need a Litmus Edge alternative when the plan price makes a pilot too expensive to start. HotLoop Edge is an edge platform you install tonight that collects from your PLCs, serves OPC UA, keeps the history, draws screens and queues data through an outage, all on a low-cost box at about 34 MB.</p>
<h2>Litmus Edge alternative: every Foundation feature without the $1,500 monthly plan</h2>
<p>Litmus Foundation lists drivers, data collection, normalization, edge storage, a message broker, workflows, alerts and an OPC UA server, and HotLoop covers each one.</p>
<ul>
  <li><strong>Drivers:</strong> 19 native drivers compiled in.</li>
  <li><strong>Storage:</strong> a built-in historian on SQLite, PostgreSQL or TimescaleDB.</li>
  <li><strong>Broker:</strong> an embedded MQTT broker on port 1883.</li>
  <li><strong>Workflows:</strong> automations in Edge and Cascade for checkpointed jobs.</li>
  <li><strong>Alerts:</strong> ISA-18.2 alarms with paging.</li>
  <li><strong>OPC UA:</strong> a server on from the first start.</li>
</ul>
<h2>Get the unified namespace without buying an add-on</h2>
<p>Litmus sells its UNS as an add-on, while HotLoop's namespace comes from parts already in the box. Edge Relays publish Sparkplug B and the broker carries it, with the Gateway acting as primary host with history and alarms.</p>
<h2>Let an AI agent read the whole plant without handing it a setpoint</h2>
<p>HotLoop is an MCP server with more than 170 tools. An agent reads the whole plant through the same cache as the screens and acts through Safe writes, with a stated reason in the log next to the write.</p>
<h2>Keep the operator's screen up at the machine when the uplink drops</h2>
<p>Glass gives the operator a screen on the box beside the machine, and panel mode runs with the uplink down. When the link returns, store and forward replays readings in order, flagged historical, so the gap is filled and not guessed.</p>
<h2>Start on IoT, grow to the Gateway and keep every device and rule</h2>
<p>IoT is the base, Edge adds screens and the OPC UA server, and the Gateway adds fleet management, multi-site roll-ups and scheduled reports. Moving up keeps your devices, entities, rules, alarms, history and users, so starting small keeps every door open.</p>
<ul>
  <li><strong>Operations:</strong> the screen and the alarm stay up through an outage.</li>
  <li><strong>Engineering:</strong> one codebase and one release across four products.</li>
  <li><strong>IT:</strong> Helm chart or Podman Quadlet, pulled with no login.</li>
  <li><strong>Finance:</strong> HotLoop is free to use, and businesses run it on EmberNet at no additional cost.</li>
</ul>
<h2>The digital transformation lead handed a $1,500-a-month pilot quote</h2>
<p>A digital transformation lead gets a pilot quote that starts at $1,500 a month, while an OT engineer wants the edge box to run screens and alarms too. Both install Edge on a low-cost box, connect one line and show results to the steering group within the week.</p>`,
    faqs: [
      { q: 'Does HotLoop include an MQTT broker?', a: 'Yes, and it is embedded and on by default.' },
      { q: 'Does HotLoop work with AI agents?', a: 'Yes, since it is an MCP server with more than 170 tools, and agent writes cross Safe writes.' },
    ],
    closing: 'Start the free Pilot and put Edge on one machine before the next budget meeting.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Litmus Edge</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Industrial drivers</th><td>Native drivers for 250+ types of OT systems</td><td>19 native drivers, each listed with what it was tested against</td></tr>
    <tr><th scope="row">Edge storage</th><td>Built-in time-series storage</td><td>Built-in historian, plus writes to your own database</td></tr>
    <tr><th scope="row">Message broker</th><td>Native edge message broker</td><td>Embedded MQTT broker, or your own</td></tr>
    <tr><th scope="row">Unified namespace</th><td>UNS add-on</td><td>Edge Relay, broker and Gateway primary host</td></tr>
    <tr><th scope="row">OPC UA</th><td>Compliant OPC UA server</td><td>OPC UA server in Edge and the Gateway</td></tr>
    <tr><th scope="row">Operator screens</th><td>Via the platform</td><td>Glass web HMI, panel mode, one layout panel to phone</td></tr>
    <tr><th scope="row">Price</th><td>Foundation starts at $1,500 a month</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Pick the HotLoop box that fits your site', href: '/products/' }]),
    more: [
      { label: 'HotLoop Edge', href: '/edge/' },
      { label: 'HotLoop products', href: '/products/' },
      { label: 'unified namespace', href: '/unified-namespace/' },
    ],
  },
  {
    slug: 'red-lion-alternative',
    path: '/red-lion-alternative/',
    title: 'Red Lion FlexEdge Alternative: Software Edge | HotLoop',
    description: 'Replace a protocol-converter box with the HotLoop Edge Relay or Edge: 19 drivers, Sparkplug B, screens, any hardware you choose. Free to use.',
    eyebrow: 'Red Lion FlexEdge alternative',
    h1: 'A Red Lion FlexEdge alternative that runs on the hardware you already own, with 19 drivers in about 15 MB',
    lede: 'A fixed hardware box ties you to one vendor\'s lead time and refresh cycle. HotLoop Edge Relay and Edge run on PCs, servers and low-cost boards, 32-bit included, with 19 native drivers and Sparkplug B, free to use.',
    body: `
<p>A Red Lion FlexEdge alternative starts with a question: why should the software run on only one box? HotLoop is software, with the Edge Relay at about 15 MB and Edge at about 34 MB, and both run on PCs, servers and low-cost boards, 32-bit included, so you pick the hardware.</p>
<h2>Red Lion FlexEdge alternative: match each box's job to a HotLoop product</h2>
<ul>
  <li><strong>Protocol conversion and data upstream</strong> matches the <strong>Edge Relay</strong>. It polls with 19 native drivers and forwards over Sparkplug B or plain MQTT topics, holding readings on disk when the link drops.</li>
  <li><strong>Crimson-style HMI plus conversion at the machine</strong> matches <strong>HotLoop Edge</strong>, with Glass screens, an OPC UA server, a historian and store and forward.</li>
</ul>
<h2>Load it on the industrial PC already in the cabinet and skip the hardware lead time</h2>
<p>Run it on the industrial PC you already stock or a low-cost board, using a chart for a cluster or a service file for a plain Linux box. Both start on boot and come back when they die, so the hardware you buy next year runs the same software.</p>
<h2>Reach the next controller without paying for another protocol</h2>
<p>OPC UA, CODESYS, OPC UA PubSub, Modbus, MQTT and Sparkplug B, EtherNet/IP, S7comm, MTConnect, HTTP, SNMP, BACnet/IP and UniFi ship in every product, so adding the next controller to your site costs nothing extra.</p>
<h2>Keep the machine screen running through a network outage</h2>
<p>Edge keeps the screen, the write, the script, the recipe and the alarm working while the WAN is down, and panel mode opens full bleed with bigger touch targets. A shared panel signs operators in by PIN or badge, so the audit names a person.</p>
<h2>Manage every cabinet from one fleet screen</h2>
<p>The Gateway's fleet management tracks every relay and shows its version, then sends a restart or a new device file over the connection the relay already dialed out on. The same code runs on the cabinet box and on the Gateway, so a fix for one is a fix for all of them the same day.</p>
<ul>
  <li><strong>Operations:</strong> readings backfill after every outage.</li>
  <li><strong>Engineering:</strong> a CODESYS runtime is read by its own variable names.</li>
  <li><strong>IT:</strong> a headless relay with no database, no UI and no login.</li>
  <li><strong>Finance:</strong> software that is free to use, with businesses running it on EmberNet at no additional cost.</li>
</ul>
<h2>The panel builder tired of waiting on a hardware lead time</h2>
<p>A panel builder is tired of waiting on a hardware lead time, while a maintenance planner wants protocol conversion on the industrial PC already in the cabinet. Both load the Edge Relay on that PC and publish to MQTT the same day.</p>`,
    faqs: [
      { q: 'What runs the Edge Relay?', a: 'PCs, servers and low-cost boards, 32-bit included.' },
      { q: 'Does it install with a login or a key?', a: 'No, since it installs with no login and no license key.' },
    ],
    closing: 'Start the free Pilot and run the Edge Relay on the hardware you already own.',
    table: `<table>
  <thead>
    <tr><th scope="col">What you need</th><th scope="col">Red Lion FlexEdge</th><th scope="col">HotLoop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Where it runs</th><td>Red Lion edge hardware</td><td>PCs, servers and low-cost boards, 32-bit included</td></tr>
    <tr><th scope="row">Protocol conversion</th><td>FlexEdge protocol conversion</td><td>19 native drivers, Sparkplug B, plain MQTT or OPC UA PubSub</td></tr>
    <tr><th scope="row">Operator screens</th><td>Crimson</td><td>Glass web HMI in panel mode</td></tr>
    <tr><th scope="row">Footprint</th><td>Firmware on the unit</td><td>Edge Relay about 15 MB, Edge about 34 MB</td></tr>
    <tr><th scope="row">Outage handling</th><td>Per configuration</td><td>Disk queue, replayed oldest first and flagged historical</td></tr>
    <tr><th scope="row">Fleet management</th><td>Per unit</td><td>Gateway fleet list with restart and device-file push</td></tr>
    <tr><th scope="row">Price</th><td>Hardware purchase</td><td>Free to use. Businesses run it on EmberNet at no additional cost</td></tr>
  </tbody>
</table>`,
    ctas: ctas([{ label: 'Size the 15 MB relay for your next cabinet', href: '/edge-relay/' }]),
    more: [
      { label: 'HotLoop Edge Relay', href: '/edge-relay/' },
      { label: 'HotLoop Edge', href: '/edge/' },
    ],
  },
];

export const bySlug: Record<string, AltCopy> = Object.fromEntries(PAGES.map((p) => [p.slug, p]));

const BANNED = /\b(?:may|might|could|likely|perhaps|possibly)\b|should consider|only if|\bTBD\b|open source|vendor-neutral|vendor-agnostic|Learn more|Get started/i;
for (const page of PAGES) {
  const blob = [page.title, page.description, page.h1, page.lede, page.body, page.closing, page.table, ...page.faqs.flatMap((f) => [f.q, f.a]), ...page.ctas.map((c) => c.label), ...page.more.map((m) => m.label)].join('\n');
  const text = blob.replace(/<[^>]+>/g, ' ');
  const hit = BANNED.exec(text);
  if (hit) throw new Error(`${page.slug} contains banned wording "${hit[0]}"`);
  if ([...page.title].length > 63 || [...page.title].length < 15) throw new Error(`${page.slug} title is ${page.title.length} characters`);
  if ([...page.description].length > 160 || [...page.description].length < 70) throw new Error(`${page.slug} description is ${page.description.length} characters`);
  if (!page.table.includes('<table>') || !page.table.includes('<th scope="col">')) throw new Error(`${page.slug} is missing a real comparison table`);
}
if (PAGES.length !== 14) throw new Error(`expected 14 competitor pages, found ${PAGES.length}`);
