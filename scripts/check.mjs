import {readFileSync,existsSync} from 'node:fs';
const html=readFileSync('dist/index.html','utf8');
const refs=[...html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"#]*)?"/g)].map(x=>x[1]).filter(x=>!x.includes(':')&&!x.startsWith('//'));
for(const name of refs){if(!existsSync('dist/'+name.replace(/^\//,'')))throw Error(`Missing file: ${name}`)}
for(const name of ['studio','print','shirts','plumbing','qr','editor'])if(!existsSync(`dist/assets/${name}-real.webp`))throw Error(`Missing scene image: ${name}`);
if(!existsSync('dist/assets/nextversa-symbol-transparent.webp'))throw Error('Missing transparent logo');
const counts={products:(html.match(/class="product-tile reveal"/g)||[]).length,objects:(html.match(/class="photo-part photo-part-/g)||[]).length,letters:(html.match(/class="intro-letter /g)||[]).length};
if(counts.products!==6||counts.objects!==18||counts.letters!==9)throw Error('Incomplete project');
console.log('Ready for Vercel:',counts,'Output: dist');
