import * as esbuild from 'esbuild';
import { execFileSync } from 'node:child_process';

const watch = process.argv.includes('--watch');
const render = 'node_modules/.rdb-render.cjs';
const config = {
  bundle: true,
  define: {'process.env.NODE_ENV': watch ? '"development"' : '"production"'},
  logLevel: 'info',
};
const client = await esbuild.context({
  ...config,
  entryPoints: ['src/main.jsx'],
  minify: !watch,
  sourcemap: watch ? 'inline' : false,
  target: ['chrome90', 'firefox90', 'safari15', 'edge90'],
  outfile: 'dist/bundle.js',
});
const pages = await esbuild.context({
  ...config, entryPoints: ['src/render.jsx'], platform: 'node', outfile: render,
  plugins: [{
    name: 'static-pages',
    setup(build) {
      build.onEnd(result => {
        if (result.errors.length) return;
        execFileSync(process.execPath, [render], {stdio: 'inherit'});
        console.log('Rendered site pages');
      });
    }
  }]
});
for (const ctx of [client, pages]) {
  if (watch) await ctx.watch();
  else {
    await ctx.rebuild();
    await ctx.dispose();
  }
}
