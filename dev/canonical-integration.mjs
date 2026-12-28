// Adds <link rel="canonical"> to the standalone HTML pages copied from public/ (storm maps and reports), which don't
// go through src/layouts/Base.astro. Pages that already have a canonical, or are marked noindex, are left alone.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export default function canonicalForStandalonePages() {
  let site;
  return {
    name: 'canonical-for-standalone-pages',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site;
      },
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((file) => file.endsWith('.html'));
        for (const file of files) {
          const html = await readFile(join(root, file), 'utf8');
          const end = html.indexOf('</head>');
          if (end === -1) continue;
          const head = html.slice(0, end);
          if (/<link[^>]*rel="?canonical/i.test(head) || /<meta[^>]*noindex/i.test(head)) continue;
          // /viz/x/ and /viz/x/index.html are the same page; the folder address is the one to index.
          const path = file.split(sep).join('/').replace(/(^|\/)index\.html$/, '$1');
          const tag = `<link rel="canonical" href="${new URL(path, site)}">\n`;
          await writeFile(join(root, file), head + tag + html.slice(end));
          logger.info(`added canonical to /${path}`);
        }
      },
    },
  };
}
