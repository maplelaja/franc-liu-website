import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const archive=path.join(root,'docs/workspace-history');
const manifest=JSON.parse(fs.readFileSync(path.join(archive,'manifest.json'),'utf8'));
for(const item of manifest.files){
  const file=path.resolve(archive,item.path);
  assert.ok(file.startsWith(archive+path.sep),'Archive path must stay inside archive');
  const bytes=fs.readFileSync(file);
  assert.equal(bytes.length,item.bytes,item.path+' size');
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),item.sha256,item.path+' SHA-256');
}
function markdown(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
  const file=path.join(dir,entry.name);
  if(entry.isDirectory())return markdown(file);
  return entry.name.endsWith('.md')?[file]:[];
});}
const files=[...fs.readdirSync(root).filter(x=>x.endsWith('.md')).map(x=>path.join(root,x)),...markdown(path.join(root,'docs'))];
let links=0;
for(const file of files){
  const content=fs.readFileSync(file,'utf8');
  assert.ok(!content.includes('\uFFFD'),'Invalid encoding in '+file);
  for(const match of content.matchAll(/\]\(([^)]+)\)/g)){
    const href=match[1];if(/^(?:https?:|mailto:|#)/i.test(href))continue;
    const target=path.resolve(path.dirname(file),decodeURIComponent(href.split('#')[0]));
    assert.ok(target.startsWith(root+path.sep),'Link depends on external workspace: '+file+' '+href);
    assert.ok(fs.existsSync(target),'Missing local link: '+file+' '+href);links++;
  }
}
console.log(JSON.stringify({archiveHashes:manifest.files.length,markdownFiles:files.length,localLinks:links,passed:true}));
