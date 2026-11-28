// The features page, in one list. The copy for each feature lives in the catalogs as fp.s.<slug>.* (the same
// keys in every language); this file holds what does not translate: the order, the group, the keyword the
// section is written around, the products that carry it and which button closes it. The names are the
// canonical Feature Names list, and a name here is also the anchor, so a link to a feature never changes.
export type Cta = 'free' | 'talk' | 'quote';
export interface FeatureSection {
  slug: string;
  group: string;
  /** The search term the section is written around. English pages print it. */
  kw: string | null;
  cta: Cta;
  /** The products line when it is only product names; null when the catalog carries it (it has a note in it). */
  products: string | null;
}
export const GROUPS = ["connect", "collect", "move", "automate", "show", "act-safely", "run", "flow", "cascade", "codesys", "transmitter", "spark"];
export const SECTIONS: FeatureSection[] = [
  {
    "slug": "native-drivers",
    "name": "Native drivers",
    "group": "connect",
    "kw": "plc gateway",
    "cta": "free",
    "products": "IoT, Edge, Gateway, Edge Relay, HotLoop for CODESYS"
  },
  {
    "slug": "device-discovery",
    "name": "Device discovery",
    "group": "connect",
    "kw": null,
    "cta": "free",
    "products": null
  },
  {
    "slug": "reading-quality",
    "name": "Reading quality",
    "group": "connect",
    "kw": null,
    "cta": "talk",
    "products": null
  },
  {
    "slug": "built-in-historian",
    "name": "Built-in historian",
    "group": "collect",
    "kw": "industrial historian software",
    "cta": "free",
    "products": "IoT, Edge, Gateway, HotLoop for CODESYS"
  },
  {
    "slug": "equipment-entities",
    "name": "Equipment entities",
    "group": "collect",
    "kw": null,
    "cta": "talk",
    "products": "IoT, Edge, Gateway, HotLoop for CODESYS"
  },
  {
    "slug": "logbook",
    "name": "Logbook",
    "group": "collect",
    "kw": null,
    "cta": "free",
    "products": "IoT, Edge, Gateway, HotLoop for CODESYS"
  },
  {
    "slug": "energy-monitoring",
    "name": "Energy monitoring",
    "group": "collect",
    "kw": null,
    "cta": "talk",
    "products": "IoT, Edge, Gateway, HotLoop for CODESYS"
  },
  {
    "slug": "store-and-forward",
    "name": "Store and forward",
    "group": "move",
    "kw": "mqtt store and forward",
    "cta": "talk",
    "products": "Edge, Gateway, Edge Relay"
  },
  {
    "slug": "opc-ua-server",
    "name": "OPC UA server",
    "group": "move",
    "kw": "opc ua server software",
    "cta": "quote",
    "products": "Edge, Gateway"
  },
  {
    "slug": "offline-operation",
    "name": "Offline operation",
    "group": "move",
    "kw": null,
    "cta": "talk",
    "products": "Edge, Gateway, HotLoop for CODESYS"
  },
  {
    "slug": "fleet-management",
    "name": "Fleet management",
    "group": "move",
    "kw": null,
    "cta": "quote",
    "products": null
  },
  {
    "slug": "scheduled-reports",
    "name": "Scheduled reports",
    "group": "move",
    "kw": null,
    "cta": "quote",
    "products": "Gateway"
  },
  {
    "slug": "automation-rules",
    "name": "Automation rules",
    "group": "automate",
    "kw": null,
    "cta": "free",
    "products": "IoT, Edge, Gateway, HotLoop for CODESYS"
  },
  {
    "slug": "alarm-management",
    "name": "Alarm management",
    "group": "automate",
    "kw": "industrial alarm management software",
    "cta": "free",
    "products": null
  },
  {
    "slug": "alarm-paging",
    "name": "Alarm paging",
    "group": "automate",
    "kw": null,
    "cta": "free",
    "products": "IoT, Edge, Gateway, HotLoop for CODESYS"
  },
  {
    "slug": "glass",
    "name": "Glass",
    "group": "show",
    "kw": "web hmi",
    "cta": "free",
    "products": "IoT, Edge, Gateway, HotLoop for CODESYS"
  },
  {
    "slug": "safe-writes",
    "name": "Safe writes",
    "group": "act-safely",
    "kw": null,
    "cta": "talk",
    "products": null
  },
  {
    "slug": "agent-access",
    "name": "Agent access",
    "group": "act-safely",
    "kw": null,
    "cta": "talk",
    "products": "IoT, Edge, Gateway, HotLoop for CODESYS, Flow, Cascade"
  },
  {
    "slug": "roles-and-sign-in",
    "name": "Roles and sign-in",
    "group": "act-safely",
    "kw": null,
    "cta": "quote",
    "products": null
  },
  {
    "slug": "safe-updates",
    "name": "Safe updates",
    "group": "run",
    "kw": null,
    "cta": "free",
    "products": "IoT, Edge, Gateway, Edge Relay"
  },
  {
    "slug": "deploy-history-and-rollback",
    "name": "Deploy history and rollback",
    "group": "flow",
    "kw": null,
    "cta": "free",
    "products": "Flow"
  },
  {
    "slug": "message-trace",
    "name": "Message trace",
    "group": "flow",
    "kw": null,
    "cta": "free",
    "products": "Flow"
  },
  {
    "slug": "durable-wires",
    "name": "Durable wires",
    "group": "flow",
    "kw": null,
    "cta": "free",
    "products": "Flow"
  },
  {
    "slug": "warm-standby",
    "name": "Warm standby",
    "group": "flow",
    "kw": null,
    "cta": "talk",
    "products": "Flow"
  },
  {
    "slug": "flow-import",
    "name": "Flow import",
    "group": "flow",
    "kw": "node-red alternatives",
    "cta": "free",
    "products": "Flow"
  },
  {
    "slug": "plant-nodes",
    "name": "Plant nodes",
    "group": "flow",
    "kw": null,
    "cta": "free",
    "products": "Flow"
  },
  {
    "slug": "secure-start",
    "name": "Secure start",
    "group": "flow",
    "kw": null,
    "cta": "quote",
    "products": "Flow"
  },
  {
    "slug": "checkpointed-runs",
    "name": "Checkpointed runs",
    "group": "cascade",
    "kw": null,
    "cta": "free",
    "products": "Cascade"
  },
  {
    "slug": "identity-and-governance",
    "name": "Identity and governance",
    "group": "cascade",
    "kw": null,
    "cta": "quote",
    "products": "Cascade"
  },
  {
    "slug": "environments-and-git",
    "name": "Environments and Git",
    "group": "cascade",
    "kw": null,
    "cta": "talk",
    "products": "Cascade"
  },
  {
    "slug": "connector-sdk",
    "name": "Connector SDK",
    "group": "cascade",
    "kw": null,
    "cta": "free",
    "products": "Cascade"
  },
  {
    "slug": "ai-steps",
    "name": "AI steps",
    "group": "cascade",
    "kw": null,
    "cta": "talk",
    "products": "Cascade"
  },
  {
    "slug": "runtime-watch",
    "name": "Runtime watch",
    "group": "codesys",
    "kw": null,
    "cta": "talk",
    "products": "HotLoop for CODESYS"
  },
  {
    "slug": "pubsub-publisher",
    "name": "PubSub publisher",
    "group": "transmitter",
    "kw": null,
    "cta": "free",
    "products": "Transmitter"
  },
  {
    "slug": "spark",
    "name": "Spark",
    "group": "spark",
    "kw": null,
    "cta": "talk",
    "products": null
  }
];

/** Where "Start free" goes for a group: the install page of the smallest product that carries the feature. */
export const START: Record<string, string> = {
  connect: 'https://docs.hotloop.io/iot/install/',
  collect: 'https://docs.hotloop.io/iot/install/',
  move: 'https://docs.hotloop.io/edge/install/',
  automate: 'https://docs.hotloop.io/iot/install/',
  show: 'https://docs.hotloop.io/iot/install/',
  'act-safely': 'https://docs.hotloop.io/iot/install/',
  run: 'https://docs.hotloop.io/iot/install/',
  flow: 'https://docs.hotloop.io/flow/install/',
  cascade: 'https://docs.hotloop.io/cascade/running/',
  codesys: 'https://docs.hotloop.io/codesys/install/',
  transmitter: 'https://docs.hotloop.io/transmitter/install/',
  spark: '/talk-to-an-engineer/',
};
