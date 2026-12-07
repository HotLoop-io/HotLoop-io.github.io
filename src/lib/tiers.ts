// The two kinds of protocol on the site, used by the home page, the integrations grid, and every
// protocol page: the nineteen drivers compiled into the one program, and the protocols that come
// in through the gateway a site already has.

export type Tier = 'native' | 'gateway-mode';

export const TIERS: Record<Tier, { label: string; chip: 'ok' | 'warn' | 'info' | 'none'; blurb: string }> = {
  native: {
    label: 'Native drivers',
    chip: 'ok',
    blurb: 'All 19 drivers come built in, so there are no plugins to install and no driver packs to buy.',
  },
  'gateway-mode': {
    label: 'Gateway mode',
    chip: 'info',
    blurb: 'These come in through the gateway your site already has, so they work on day one.',
  },
};

export const TIER_ORDER: Tier[] = ['native', 'gateway-mode'];

/** Renders `code` spans in the generated notes without pulling in a markdown parser. */
export function splitCode(s: string): { code: boolean; text: string }[] {
  return s.split(/(`[^`]+`)/g).filter(Boolean).map((t) =>
    t.startsWith('`') ? { code: true, text: t.slice(1, -1) } : { code: false, text: t },
  );
}
