// Anchors the competitor Doc adds. `plain` keeps the approved English label on every
// language of a translated page and still points at the English URL, because these
// pages launch in English first.
export type AltLink = { label: string; href: string; plain?: boolean };

const plain = (label: string, href: string): AltLink => ({ label, href, plain: true });

export const PILOT = 'https://signin.embernet.ai/oauth2/start?prompt=create';
export const TALK = '/talk-to-an-engineer/';
export const IOT = 'https://docs.hotloop.io/iot/install/';

export const kepwareLink = plain('Kepware alternative', '/kepware-alternative/');
export const ignitionLink = plain('Ignition Edge alternative', '/ignition-edge-alternative/');
export const grafanaLink = plain('Grafana alternative', '/grafana-alternative/');
export const ewonLink = plain('Ewon alternative', '/ewon-alternative/');
export const wonderwareLink = plain('Wonderware alternative', '/wonderware-alternative/');
export const piLink = plain('OSIsoft PI alternative', '/osisoft-pi-alternative/');
export const piSystemLink = plain('PI System alternative', '/osisoft-pi-alternative/');
export const highbyteLink = plain('HighByte alternative', '/highbyte-alternative/');
export const telegrafLink = plain('Telegraf alternative', '/telegraf-alternative/');
export const hivemqLink = plain('HiveMQ alternative', '/hivemq-alternative/');
export const emqxLink = plain('EMQX alternative', '/emqx-alternative/');
export const factorytalkLink = plain('FactoryTalk alternative', '/factorytalk-alternative/');
export const winccLink = plain('WinCC alternative', '/wincc-alternative/');
export const litmusLink = plain('Litmus Edge alternative', '/litmus-edge-alternative/');
export const redLionLink = plain('Red Lion alternative', '/red-lion-alternative/');
export const redLionFlexLink = plain('Red Lion FlexEdge alternative', '/red-lion-alternative/');

/** Homepage alternatives row, after Node-RED alternatives, in build order. */
export const HOME_ALT_LINKS: AltLink[] = [
  plain('Kepware alternatives', '/kepware-alternative/'),
  ignitionLink,
  grafanaLink,
  ewonLink,
  wonderwareLink,
  piSystemLink,
  highbyteLink,
  telegrafLink,
  hivemqLink,
  emqxLink,
  factorytalkLink,
  winccLink,
  litmusLink,
  redLionLink,
];

/** Footer lineup column, in build order. */
export const FOOTER_ALT_LINKS: AltLink[] = [
  kepwareLink,
  ignitionLink,
  grafanaLink,
  ewonLink,
  wonderwareLink,
  piSystemLink,
  highbyteLink,
  telegrafLink,
  hivemqLink,
  emqxLink,
  factorytalkLink,
  winccLink,
  litmusLink,
  redLionLink,
];
