const fs=require('node:fs'),path=require('node:path');
const sharp=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/sharp');
const root=path.resolve(__dirname,'../vietnamlawyer-site/.sites-checkout/public');
const xml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
(async()=>{for(const [locale,lines,sub] of [
  ['en',['AI-powered legal support','for your business','in Vietnam.'],'Lawyer-led services · AI-powered operations'],
  ['vi',['AI vận hành công ty luật.','Triển khai theo','nhu cầu của bạn.'],'Dịch vụ triển khai AI cho công ty luật Việt Nam'],
]){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#132a46"/><rect x="0" width="16" height="630" fill="#38c8d8"/><text x="76" y="85" fill="#8ae3ec" font-family="Arial" font-size="26" font-weight="700">VietnamLawyer.ai</text>${lines.map((line,i)=>`<text x="76" y="${210+i*85}" fill="#fff" font-family="Arial" font-size="64" font-weight="700">${xml(line)}</text>`).join('')}<line x1="76" y1="472" x2="1120" y2="472" stroke="#57728d"/><text x="76" y="525" fill="#d1deec" font-family="Arial" font-size="26">${xml(sub)}</text><text x="76" y="575" fill="#d1deec" font-family="Arial" font-size="22">Franc Liu · Hanoi, Vietnam</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(root,'og-phase-one-'+locale+'.png'));
}console.log('English and Vietnamese share cards created.');})();
