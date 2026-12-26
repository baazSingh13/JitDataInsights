const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {build,output} = require('./build.cjs');
const {company} = require('../site/content.cjs');
const manifest = build();
const prefix = new URL(company.base).pathname;
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.xml':'application/xml'};
const port = Number(process.env.PORT || 8765);
http.createServer((req,res)=>{
  if (!['HEAD','GET'].includes(req.method)) {res.writeHead(405,{Allow:'GET, HEAD'});return res.end();}
  let name;
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    name = pathname.slice(pathname.startsWith(prefix)?prefix.length:1) || 'index.html';
  } catch {res.writeHead(400);return res.end();}
  if (!manifest.has(name)) {res.writeHead(404);return res.end('Not found');}
  fs.readFile(path.join(output,name),(err,data)=>{
    if(err) {res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':types[path.extname(name)],'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
    res.end(req.method==='HEAD'?undefined:data);
  });
}).listen(port,'127.0.0.1',()=>console.log(`Preview at http://127.0.0.1:${port}${prefix}`));
