import { createServer } from 'node:http';
import { createReadStream,statSync } from 'node:fs';
import { resolve,join,extname,sep } from 'node:path';
const base=process.env.HQ_DEMO_BASE_PATH??'/ash8raf-3d-hq';
const root=resolve('demo/out'),port=Number(process.env.HQ_DEMO_PORT||4173);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2'};
createServer((req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
    if(path==='/'){res.writeHead(302,{Location:base+'/'});return res.end()}
    if(base&&!path.startsWith(base+'/'))throw Error();
    let file=resolve(root,'.'+path.slice(base.length));
    if(file!==root&&!file.startsWith(root+sep))throw Error();
    if(statSync(file).isDirectory())file=join(file,'index.html');
    if(!statSync(file).isFile())throw Error();
    res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');res.setHeader('X-Content-Type-Options','nosniff');
    createReadStream(file).pipe(res);
  }catch{res.writeHead(404);res.end('Not found. Run npm run demo:build first.')}
}).listen(port,'127.0.0.1',()=>console.log('Portfolio demo: http://127.0.0.1:'+port+base+'/'));
