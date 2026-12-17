import {readFile,writeFile,rm,mkdir,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(dir),www=path.join(dir,'www');
const worker=await readFile(path.join(root,'sw.js'),'utf8');
const cacheList=worker.match(/const FILES=(\[[^\n]+\]);/)?.[1];
if(!cacheList)throw Error('App shell manifest missing.');
const files=[...new Set(JSON.parse(cacheList.replaceAll("'",'"')).map(v=>v.replace(/^\.\//,'').split('?')[0]).filter(Boolean))];
await rm(www,{recursive:true,force:true});await mkdir(www,{recursive:true});
for(const f of files){if(!/^[A-Za-z0-9_.-]+$/.test(f)||f==='..')throw Error('Unexpected asset: '+f);await copyFile(path.join(root,f),path.join(www,f));}
let html=await readFile(path.join(www,'index.html'),'utf8');
if(!html.includes('<head>')||!html.includes("navigator.serviceWorker.register('./sw.js')"))throw Error('Unrecognized app shell.');
html=html.replace('<head>','<head><script src="native-bridge.js"></script>').replace("if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.warn);","/* Native builds use embedded assets, not a web service worker. */");
await writeFile(path.join(www,'index.html'),html);
await build({entryPoints:[path.join(dir,'native-bridge.mjs')],outfile:path.join(www,'native-bridge.js'),bundle:true,format:'iife',platform:'browser',target:'es2022',minify:true});
console.log('Bundled '+files.length+' original local assets; native package contains no API keys or signing credentials.');
