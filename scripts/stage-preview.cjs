/* eslint-disable no-console -- CLI script: console output is the deliberate UX */

const fs = require('fs');
const path = require('path');

/**
 * Copy the example demo’s static files into preview-dist after webpack emits demo.js/demo.css.
 *
 * Preview hosting is a subdirectory of GitHub Pages (`/pr/<number>/`), so index.html keeps
 * relative asset URLs. .nojekyll stops Pages from running Jekyll on the branch.
 */
const dest = path.join(__dirname, '..', 'preview-dist');
const example = path.join(__dirname, '..', 'example');

if (!fs.existsSync(path.join(dest, 'demo.js')) || !fs.existsSync(path.join(dest, 'demo.css'))) {
  console.error('preview-dist is missing demo.js or demo.css; run webpack.preview.js first');
  process.exit(1);
}

fs.copyFileSync(path.join(example, 'index.html'), path.join(dest, 'index.html'));
fs.copyFileSync(path.join(example, 'favicon.ico'), path.join(dest, 'favicon.ico'));
fs.writeFileSync(path.join(dest, '.nojekyll'), '');
fs.writeFileSync(path.join(dest, 'robots.txt'), 'User-agent: *\nDisallow: /\n');

console.log(`staged preview into ${dest}`);
