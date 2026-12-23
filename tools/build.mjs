// Puts src/ and the two libraries it uses (three.js and 6502.ts, both MIT) into site/ as two scripts.
import { build } from 'esbuild';
const empty = new URL('../src/empty.cjs', import.meta.url).pathname.replaceAll('%20', ' ');
const both = { bundle: true, minify: true, format: 'iife', legalComments: 'linked', alias: { fs: empty, path: empty, crypto: empty }, logLevel: 'info' };
await Promise.all([build({ ...both, entryPoints: ['src/main.js'], outfile: 'site/app.js' }), build({ ...both, entryPoints: ['src/emulator-worker.js'], outfile: 'site/emulator-worker.js' })]);
