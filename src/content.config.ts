import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * The honesty norm, enforced by the build.
 *
 * Both product repos already fail their own build when a claim outruns its
 * evidence: Flow's tests fail if a partially compatible node does not say what
 * is missing, and the Gateway's tests fail if the protocol catalog advertises
 * a driver that is not compiled in. These refinements do the same thing for the
 * website, so the site cannot drift further in the flattering direction than
 * the repos it describes.
 */

const verification = z.enum([
  'native', //       one of the eighteen drivers compiled into the program
  'gateway-mode', // no driver, by choice
]);

const protocols = defineCollection({
  loader: file('src/data/protocols.json'),
  schema: z
    .object({
      name: z.string(),
      aka: z.array(z.string()).default([]),
      order: z.number(),
      verification,
      verifiedAgainst: z.array(z.string()).default([]),
      notVerifiedNote: z.string().default(''),
      // The bold line above the note. Blank means the PLC wording a decode-only driver has always had.
      notVerifiedHeading: z.string().default(''),
      summary: z.string(),
      vendors: z.array(z.string()).default([]),
      addressExamples: z
        .array(z.object({ expr: z.string(), means: z.string() }))
        .default([]),
      trap: z.string().default(''),
      // English only: the page heading, for a driver whose heading should state the outcome instead of the protocol's name.
      h1: z.string().optional(),
      // English only: the page title, where it should read as the buyer's outcome and the catalogs keep the title they translate.
      enTitle: z.string().optional(),
      configKeys: z.array(z.string()).default([]),
      body: z.array(z.string()).default([]),
      // English only: the search title, description and H1, a short intro, questions and related links.
      seo: z
        .object({
          title: z.string(),
          description: z.string(),
          h1: z.string(),
          intro: z.array(z.string()),
          sections: z.array(z.object({ h: z.string(), p: z.string(), c: z.string(), href: z.string() })).default([]),
          faq: z.array(z.object({ q: z.string(), a: z.string() })),
          links: z.array(z.object({ label: z.string(), href: z.string() })),
        })
        .optional(),
    })
});

const nodes = defineCollection({
  loader: file('src/data/nodes.json'),
  schema: z
    .object({
      type: z.string(),
      category: z.string(),
      level: z.enum(['full', 'partial', 'divergent', 'flow-only']),
      notes: z.string(),
    })
    .superRefine((n, ctx) => {
      if (n.level !== 'full' && (n.notes.trim() === '' || n.notes.trim() === '—')) {
        ctx.addIssue({
          code: 'custom',
          message: `${n.type}: is ${n.level} and says nothing about what is different.`,
        });
      }
    }),
});

const releases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/releases' }),
  schema: z.object({
    product: z.enum(['core', 'flow', 'cascade', 'codesys', 'transmitter']),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    date: z.coerce.date(),
    // A merged version that has never been tagged or published must say so.
    // "published: false" is a fact the page prints, not a draft flag.
    published: z.boolean(),
    summary: z.string().min(20),
    highlights: z.array(z.string()).min(1),
    breaking: z.array(z.string()).default([]),
    // Set on an English entry rewritten after its translations were made: i18n-check then skips the structure, code span,
    // link and version comparisons for that entry. The page never shows it.
    english_rewrite: z.boolean().optional(),
  }),
});

// The release notes in the other thirteen languages: src/content/releases-i18n/<language folder>/<product>/<version>.md,
// one file per English entry and language, with the same summary, highlights, breaking list and body, translated.
// scripts/i18n-check.mjs fails the build when an entry has no translation in a language, or a translation drifts from
// its English (a code span, a link, a heading, a list item or a product name changed).
const releasesI18n = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/releases-i18n' }),
  schema: z.object({
    lang: z.string(),
    product: z.enum(['core', 'flow', 'cascade', 'codesys', 'transmitter']),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    summary: z.string().min(10),
    highlights: z.array(z.string()).min(1),
    breaking: z.array(z.string()).default([]),
  }),
});

// The license text, vendored byte for byte from HotLoop-io/HotLoop-io. CI diffs it
// against the canonical file and fails the build if they differ, so this page can
// never show a license the org does not publish.
const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/legal' }),
});

export const collections = { protocols, nodes, releases, releasesI18n, legal };
