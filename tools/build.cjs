const fs = require('node:fs');
const path = require('node:path');
const templates = require('../site/pages.cjs');
const {company, pages, chipFigures, layoutGallery} = require('../site/content.cjs');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');

function build() {
  const files = [
    'script.js','project-inquiries.js','style.css','engineering.css','chip-gallery.css','favicon.ico','assets/favicon.svg','assets/apple-touch-icon.png',
    'assets/jdi-lab.svg','assets/jdi-corporate.svg','assets/jdi-traces.svg',
    'assets/jdi-lab-preview.png','assets/jdi-lab-512.png','assets/jdi-email.png',
    'assets/harpreet.webp','assets/gurjit.webp','assets/chip/controller-path-preview.webp'
  ];
  for (const {id} of [...chipFigures,...layoutGallery]) {
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error('Invalid chip figure ID');
    files.push(`assets/chip/${id}.webp`);
  }
  for (const name of ['cortex','neuron','silicon']) files.push(`assets/${name}.webp`, `assets/${name}-sm.webp`);
  for (const name of ['inter','space-grotesk','ibm-plex-mono']) files.push(`assets/fonts/${name}.woff2`, `assets/fonts/${name}.txt`);
  const urls = Object.keys(pages).filter(id=>!['404','thanks'].includes(id)).map(id=>company.base+(id==='index'?'':id+'.html'));
  const generated = {
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`,
    'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${company.base}sitemap.xml\n`
  };
  for (const id of Object.keys(pages)) generated[id+'.html'] = templates[id]();
  // Only the fixed build target is replaced. Never publish a recursive copy of the repository.
  fs.rmSync(output, {recursive:true,force:true});
  fs.mkdirSync(path.join(output,'assets','fonts'), {recursive:true});
  fs.mkdirSync(path.join(output,'assets','chip'), {recursive:true});
  for (const name of files) fs.copyFileSync(path.join(root,name),path.join(output,name));
  for (const [name,body] of Object.entries(generated)) fs.writeFileSync(path.join(output,name),body);
  const manifest = new Set([...files,...Object.keys(generated)]);
  console.log(`Built ${Object.keys(pages).length} pages and ${manifest.size} files in dist/`);
  return manifest;
}
if (require.main === module) build();
module.exports = {build,output};
