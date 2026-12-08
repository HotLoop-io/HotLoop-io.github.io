// The pages that sell a search phrase, in fourteen languages: a view reads the text from the catalogs (keys <id>.*)
// and the places each call to action and link goes are here. Eric's copy is in the catalogs, word for word.
export type AltPage = { path: string; cta: string; sections: (string | null)[]; links: { k: string; href: string }[]; faq: number; embernet?: { label: string; href: string }[] };

const norm = (u: string) => u.replace('https://hotloop.io', '').replace('/features/#glass', '/glass/');

export const ALT: Record<string, AltPage> = {
  nr: { path: '/node-red-alternative/', cta: 'https://docs.hotloop.io/flow/install/', faq: 3,
    sections: ["https://docs.hotloop.io/flow/migrating-from-node-red/", "/flow/#head-to-head", "/glass/", "https://docs.hotloop.io/flow/install/", "https://docs.hotloop.io/iot/install/", "https://docs.hotloop.io/iot/install/"],
    links: [{ k: 'l1', href: '/flow/' }, { k: 'l2', href: '/flow/#head-to-head' }, { k: 'l3', href: '/glass/' }, { k: 'l4', href: '/labview-alternative/' }, { k: 'l5', href: '/modbus-to-mqtt/' }, { k: 'l6', href: 'https://docs.hotloop.io/flow/compatibility/' }, { k: 'l7', href: '/scada-alternative/' }] },
  sc: { path: '/scada-alternative/', cta: 'https://docs.hotloop.io/gateway/install/', faq: 3, embernet: [{ label: 'SCADA software', href: 'https://embernet.ai/scada.html' }],
    sections: ["/license/", "/gateway/#historian", "/opc-ua-gateway/", "https://docs.hotloop.io/iot/install/", "/glass/", "https://docs.hotloop.io/iot/install/", "/gateway/", "https://docs.hotloop.io/iot/install/", "https://docs.hotloop.io/iot/install/"],
    links: [{ k: 'l1', href: '/gateway/' }, { k: 'l2', href: '/gateway/#historian' }, { k: 'l3', href: '/iot/' }, { k: 'l4', href: '/edge/' }, { k: 'l5', href: '/opc-ua-gateway/' }, { k: 'l6', href: '/glass/' }, { k: 'l7', href: '/unified-namespace/' }, { k: 'l8', href: '/node-red-alternative/' }, { k: 'l9', href: '/labview-alternative/' }, { k: 'l10', href: '/license/' }] },
  lv: { path: '/labview-alternative/', cta: 'https://docs.hotloop.io/flow/install/', faq: 3,
    sections: ["https://docs.hotloop.io/flow/flowlab/", "https://docs.hotloop.io/guides/labview-vi-import/", "https://docs.hotloop.io/flow/install/", "/talk-to-an-engineer/", "https://docs.hotloop.io/iot/install/"],
    links: [{ k: 'l1', href: '/flow/' }, { k: 'l2', href: '/node-red-alternative/' }, { k: 'l3', href: '/products/' }, { k: 'l4', href: '/license/' }, { k: 'l5', href: 'https://docs.hotloop.io/guides/labview-vi-import/' }, { k: 'l6', href: '/glass/' }, { k: 'l7', href: '/gateway/' }] },
  mq: { path: '/modbus-to-mqtt/', cta: 'https://docs.hotloop.io/edge-relay/install/', faq: 3, embernet: [{ label: 'MQTT broker', href: 'https://embernet.ai/mqtt-broker.html' }],
    sections: ["https://docs.hotloop.io/iot/install/", null, null, null],
    links: [{ k: 'l1', href: 'https://docs.hotloop.io/guides/modbus-to-mqtt/' }, { k: 'l2', href: '/edge-relay/' }, { k: 'l3', href: '/integrations/modbus/' }, { k: 'l4', href: '/integrations/mqtt-sparkplug/' }, { k: 'l5', href: '/gateway/' }, { k: 'l6', href: '/unified-namespace/' }, { k: 'l7', href: '/opc-ua-gateway/' }] },
  un: { path: '/unified-namespace/', cta: 'https://docs.hotloop.io/guides/unified-namespace/', faq: 3, embernet: [{ label: 'Unified namespace', href: 'https://embernet.ai/unified-namespace.html' }],
    sections: ["https://docs.hotloop.io/iot/install/", null, null],
    links: [{ k: 'l1', href: 'https://docs.hotloop.io/guides/unified-namespace/' }, { k: 'l2', href: '/edge-relay/' }, { k: 'l3', href: '/modbus-to-mqtt/' }, { k: 'l4', href: '/integrations/mqtt-sparkplug/' }, { k: 'l5', href: '/opc-ua-gateway/' }, { k: 'l6', href: '/gateway/' }] },
  cw: { path: '/codesys-webvisu-alternative/', cta: 'https://docs.hotloop.io/codesys/install/', faq: 3,
    sections: ["https://docs.hotloop.io/iot/install/", null, null, null],
    links: [{ k: 'l1', href: '/codesys/' }, { k: 'l2', href: 'https://docs.hotloop.io/guides/webvisu-to-hotloop/' }, { k: 'l3', href: '/glass/' }, { k: 'l4', href: '/transmitter/' }, { k: 'l5', href: '/opc-ua-gateway/' }] },
};

export const href = norm;