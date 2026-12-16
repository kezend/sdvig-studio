import {build} from 'esbuild';
await build({
  entryPoints: ['reader-src/space.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  nodePaths: ['../reader/node_modules'],
  outfile: 'public/reader/viewer/space.js'
});
await build({
  entryPoints: ['reader-src/hands.js'],
  minify: true,
  format: 'iife',
  target: 'es2020',
  outfile: 'public/reader/viewer/hands.js'
});
