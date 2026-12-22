// The lineup as one family: eight products on five release lines. Every page that
// introduces the lineup reads from here, so the sentence and the links match
// everywhere. The docs site (HotLoop-io/docs) says the same thing in its landing.
import { CURRENT, CASCADE, TRANSMITTER, CODESYS } from './products';

export const FAMILY_SENTENCE =
  'Pick the one product that fits the job instead of paying for a suite. HotLoop is eight products for the plant floor: IoT, Edge, Gateway and Relay grow with a site, while Flow draws logic, Cascade runs workflows, HotLoop for CODESYS adds PLC screens and Transmitter sends PLC values out.';

const DOCS = 'https://hotloop.io/docs';

export type Member = {
  id: string;
  name: string;
  href: string;
  tagline: string;
  docs: string;
  install: string;
  releases: string;
  roadmap: string;
};

const core = (id: string, name: string, href: string, tagline: string): Member => ({
  id, name, href, tagline,
  docs: `${DOCS}/${id}/overview/`,
  install: `${DOCS}/${id}/install/`,
  releases: '/releases/core/',
  roadmap: `${DOCS}/roadmap/`,
});

export const LINES = [
  {
    id: 'core',
    label: 'HotLoop core',
    version: CURRENT,
    blurb: 'One codebase and one version. IoT to Edge to Gateway is the path a site grows along, and Relay is the forwarder with no screen that sits beside them.',
    members: [
      core('iot', 'HotLoop IoT', '/iot/', 'Collect PLC data and automate one machine on a low-cost box.'),
      core('edge', 'HotLoop Edge', '/edge/', 'Everything in IoT, plus operator screens at the machine.'),
      core('gateway', 'HotLoop Gateway', '/gateway/', 'Everything, for the whole site.'),
      // The id stays edge-relay because the docs still live at hotloop.io/docs/edge-relay/.
      core('edge-relay', 'HotLoop Relay', '/relay/', 'Reads your equipment and sends the data on, even through a dropped link.'),
    ],
  },
  {
    id: 'flow',
    label: 'Flow',
    version: '', // filled from the releases collection by the page
    blurb: 'Its own release line, running next to HotLoop.',
    members: [
      { id: 'flow', name: 'HotLoop Flow', href: '/flow/', tagline: 'Runs your Node-RED flows on a faster engine.', docs: `${DOCS}/flow/overview/`, install: `${DOCS}/flow/install/`, releases: '/releases/flow/', roadmap: `${DOCS}/flow/roadmap/` },
    ],
  },
  {
    id: 'cascade',
    label: 'Cascade',
    version: CASCADE,
    blurb: 'Its own release line, running next to HotLoop.',
    members: [
      { id: 'cascade', name: 'HotLoop Cascade', href: '/cascade/', tagline: 'Workflows that connect your plant to your business systems.', docs: `${DOCS}/cascade/overview/`, install: `${DOCS}/cascade/running/`, releases: '/releases/cascade/', roadmap: `${DOCS}/cascade/roadmap/` },
    ],
  },
  {
    id: 'codesys',
    label: 'HotLoop for CODESYS',
    version: CODESYS.version,
    blurb: 'Its own release line, running next to HotLoop.',
    members: [
      { id: 'codesys', name: 'HotLoop for CODESYS', href: '/codesys/', tagline: 'Screens and alarms for a CODESYS PLC, beside the runtime.', docs: `${DOCS}/codesys/overview/`, install: `${DOCS}/codesys/install/`, releases: '/releases/codesys/', roadmap: `${DOCS}/codesys/roadmap/` },
    ],
  },
  {
    id: 'transmitter',
    label: 'Transmitter',
    version: TRANSMITTER.version,
    blurb: 'Its own release line, running next to HotLoop.',
    members: [
      { id: 'transmitter', name: 'HotLoop Transmitter', href: '/transmitter/', tagline: 'Sends live PLC values out over OPC UA, straight from the PLC.', docs: `${DOCS}/transmitter/overview/`, install: `${DOCS}/transmitter/install/`, releases: '/releases/transmitter/', roadmap: `${DOCS}/transmitter/roadmap/` },
    ],
  },
];

export const memberOf = (id: string) => LINES.flatMap((l) => l.members).find((m) => m.id === id)!;
export const lineOf = (id: string) => LINES.find((l) => l.members.some((m) => m.id === id))!;
