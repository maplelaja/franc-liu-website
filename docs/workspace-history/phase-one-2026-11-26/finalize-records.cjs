const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const workspace=path.resolve(__dirname,'..'),repo=path.join(workspace,'vietnamlawyer-site/.sites-checkout');
const read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,'preview',n),'utf8'));
const browser=read('browser-validation.json'),crawl=read('crawl-validation.json'),offline=read('offline-validation.json');
assert.ok(browser.passed&&crawl.passed&&offline.passed);
for(const filename of ['English-Phase1-Reference.md','Vietnamese-Phase1-Reference.md']){
  const file=path.join(repo,'docs/restructure-2026-11-26',filename),text=fs.readFileSync(file,'utf8');assert.ok(!text.includes('\uFFFD'));
  for(const m of text.matchAll(/\]\(([^)]+)\)/g)){if(/^(?:https?:|mailto:|#)/.test(m[1]))continue;assert.ok(fs.existsSync(path.resolve(path.dirname(file),m[1].split('#')[0])),m[1]);}
}
assert.equal(fs.readFileSync(path.join(repo,'POSITIONING.md'),'utf8'),fs.readFileSync(path.join(workspace,'vietnamlawyers-site/.sites-checkout/POSITIONING.md'),'utf8'));
const evidence={localDate:'2026-11-26',timezone:'Asia/Saigon',status:'implemented-local-preview-awaiting-review',productionDeployed:false,sitesVersionSaved:false,gitCommittedOrPushed:false,domain:'vietnamlawyer.ai',preview:'http://127.0.0.1:3007',build:'passed',typescript:'passed',regression:{passed:14,failed:0},browser,crawl,offline,manualVisualReview:true,documents:['docs/restructure-2026-11-26/English-Phase1-Reference.md','docs/restructure-2026-11-26/Vietnamese-Phase1-Reference.md'],boundaries:['Ops is in internal use and validation; no public signup, trial or purchase.','AI deployment services for Vietnamese law firms may be assessed and separately scoped.','Clients currently start with a lawyer; direct website question intake is future work.','No Ops business-function audit or real email send was performed.','No claims about search gains, client growth or quantified cost savings.'],preExistingChanges:'retained'};
fs.writeFileSync(path.join(repo,'docs/phase-one-validation-2026-11-26.json'),JSON.stringify(evidence,null,2)+'\n');
evidence.revision='local-deployment-international-examples-and-bilingual-youtube-plan';
evidence.ownerConfirmed=['Ops implemented in a Vietnamese law firm','Workflows customized for firms and their clients','Leading LLM connections','On-premises Ops deployment available as a project option'];
evidence.youtube={en:'planned-url-not-provided',vi:'planned-url-not-provided',noPlaceholderLinks:true};
evidence.industryExamples={providers:['Lawhive','Norm Law'],independent:true,officialSourcesRechecked:'2026-11-26'};
fs.writeFileSync(path.join(repo,'docs/phase-one-validation-2026-11-26.json'),JSON.stringify(evidence,null,2)+'\n');
console.log(JSON.stringify({evidence:'docs/phase-one-validation-2026-11-26.json',referenceDocuments:2,positioningIdentical:true,referenceLinksValid:true,readyForReview:true}));
