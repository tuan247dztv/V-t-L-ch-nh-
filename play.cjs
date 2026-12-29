'use strict';
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),os=require('node:os');
process.env.ARENA_LOCAL='1';
const handle=require('./api/arena.js'),port=Number(process.env.PORT||3210);
const mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',woff2:'font/woff2',json:'application/json',png:'image/png',svg:'image/svg+xml',jpg:'image/jpeg',webp:'image/webp',webmanifest:'application/manifest+json'};
const server=http.createServer(async(req,res)=>{
 const stop=n=>{res.statusCode=n;res.end()};
 try{
  const url=new URL(req.url,'http://localhost');
  if(/^\/api\/arena\/?$/.test(url.pathname)){
   if(req.method!=='POST')return stop(405);
   if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return stop(403);
   const buf=[];let n=0;
   for await(const ch of req){n+=ch.length;if(n>4096)return stop(413);buf.push(ch)}
   req.body=JSON.parse(Buffer.concat(buf).toString('utf8'));delete req.headers['x-real-ip'];
   return await handle(req,res)
  }
  if(req.method!=='GET'&&req.method!=='HEAD')return stop(405);
  let name=decodeURIComponent(url.pathname.slice(1));
  if(/^(arena|toan|vatly|hoso)$/.test(name)){res.writeHead(302,{Location:'/'+name+'/'});return res.end()}
  if(!name||name.endsWith('/'))name+='index.html';
  if(!/^(?:(?:arena|toan|vatly|hoso)\/)?[\w-][\w.-]*$/.test(name))return stop(404);
  const type=mime[path.extname(name).slice(1)];
  if(typeof type!=='string')return stop(404);
  const p=path.join(__dirname,name);
  if(!fs.existsSync(p)||!fs.lstatSync(p).isFile())return stop(404);
  res.setHeader('Content-Type',type);res.setHeader('Cache-Control','no-cache');res.setHeader('X-Content-Type-Options','nosniff');
  fs.createReadStream(p).on('error',()=>res.destroy()).pipe(res)
 }catch{return stop(400)}
});
server.listen(port,process.env.HOST||'0.0.0.0',()=>{
 console.log('Máy chủ đấu trường · http://localhost:'+port+'/arena/');
 try{for(const a of Object.values(os.networkInterfaces()).flat())if(a.family==='IPv4'&&!a.internal)console.log('Mạng LAN · http://'+a.address+':'+port+'/arena/')}catch{}
})
