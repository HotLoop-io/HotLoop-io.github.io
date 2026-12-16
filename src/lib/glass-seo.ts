// English-only search copy for the Glass page, from the keyword plan: the five sections, the hero line and the questions.
// A translated page keeps its own words, so none of this shows in another language.
export const GLASS_HERO = "Every screen you build twice costs you a weekend. HotLoop Glass gives you high performance HMI and web HMI in one layout that folds from a panel PC to a phone. It opens in a browser, it is free, and there are no license keys.";
export const GLASS_SECTIONS = [
  {
    "h2": "High performance HMI: grey pages that show the one thing in alarm",
    "body": [
      "A screen that colors everything hides the alarm. The Glass high-performance view draws ISA-101-style grey pages: grey equipment and pipes, a darker fill for running, and color only on what is in alarm or painted by a rule. Your team sees the problem the moment it appears. That is ISA-101 HMI styling, built into the screen you already have."
    ],
    "cta": {
      "text": "Build your first Glass screen",
      "href": "https://docs.hotloop.io/iot/install/"
    }
  },
  {
    "h2": "Web HMI software that opens in any browser",
    "body": [
      "Put a screen anywhere a browser runs, with no client license to buy. Glass is web-based HMI software, so every screen is a URL built from cards: gauges, numbers, trends, entity lists, write buttons, script and recipe buttons, alarm lists, cameras and a floor plan. Hand a screen to the roles that need it or bind it to one physical display, and move it between installs as a single file. Because it's browser-based, there's no client to install and no download to a PLC for every change."
    ],
    "cta": {
      "text": "Build your first Glass screen",
      "href": "https://docs.hotloop.io/iot/install/"
    }
  },
  {
    "h2": "Mobile screens from the same layout, with zero rework",
    "body": [
      "Nobody builds the phone version, because there is one layout. It folds from a panel PC down to the phone in your hand, so the mobile HMI is the panel screen, shrunk to fit. Bind a screen to a physical display and panel mode opens it full bleed, with bigger touch targets, and it keeps running with the uplink down. HotLoop Edge puts that edge HMI on a low-cost box next to the machine."
    ],
    "cta": {
      "text": "See HotLoop Edge at the machine.",
      "href": "/edge/"
    }
  },
  {
    "h2": "Every button goes through Safe writes",
    "body": [
      "A Glass screen commands nothing itself. Every write a button makes goes through Safe writes, the same gate as every other screen, rule, script and agent. Writes ship off, every tag stays read-only until you arm it, out-of-range values are refused, and the audit row is written first. You get a screen your plant manager signs off on."
    ],
    "cta": {
      "text": "Talk to an engineer about your first Glass screen.",
      "href": "/talk-to-an-engineer/"
    }
  },
  {
    "h2": "Free to use, and in production today",
    "body": [
      "Skip the HMI license entirely. Glass has no license keys, its source is public under the HotLoop Source License Agreement 1.0, and home use and business use through EmberNet are both free. HotLoop already runs <a href=\"https://fireballindustries.com/case-studies/end-of-line-test-network/\">live production lines</a> with nineteen native drivers feeding the screens, and Fireball Industries, HotLoop's commercial partner, provides support, SLAs and warranties."
    ],
    "cta": {
      "text": "Read which license applies to you.",
      "href": "/license/"
    }
  }
];
export const GLASS_FAQ = [
  {
    "q": "What is high performance HMI?",
    "a": "A high performance HMI draws plant screens in greys and uses color only for what is abnormal, so the alarm stands out. The HotLoop Glass high-performance view draws ISA-101-style grey pages and colors only what is in alarm or painted by a rule."
  },
  {
    "q": "Is HotLoop Glass web-based HMI software?",
    "a": "Yes. Glass builds web HMI screens from cards such as gauges, trends, alarm lists and write buttons, and opens them in a browser. It is free to use with no license keys."
  },
  {
    "q": "Does Glass work as a mobile HMI on a phone?",
    "a": "Yes. One layout folds from a panel PC down to a phone, so you build each screen once. Panel mode opens a screen full bleed on a physical display with bigger touch targets and runs with the uplink down."
  }
];
export const GLASS_LINKS = [
  { label: 'edge HMI with Glass at the machine', href: '/edge/' },
  { label: 'HotLoop IoT', href: '/iot/' },
  { label: 'HotLoop Gateway', href: '/gateway/' },
  { label: 'HotLoop for CODESYS', href: '/codesys/' },
  { label: 'free HMI software', href: '/scada-alternative/' },
  { label: 'Node-RED HMI', href: '/node-red-alternative/' },
  { label: 'Which license applies to you', href: '/license/' },
];
