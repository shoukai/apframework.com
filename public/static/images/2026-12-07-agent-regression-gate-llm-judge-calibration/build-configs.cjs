const fs = require('node:fs');
const path = require('node:path');
const cases = require('./cases.json').cases;
const base = {prompts:['{{case_id}}'], providers:['file://reply-provider.cjs']};
const write=(name,config)=>fs.writeFileSync(path.join(__dirname,'promptfooconfig.'+name+'.json'),JSON.stringify(config,null,2)+'\n');
write('deterministic',{...base,defaultTest:{assert:[{type:'equals',metric:'exact',value:cases.find(c=>c.id==='full_plain').reply},{type:'javascript',metric:'keywords',value:'file://checks.cjs:keywords'},{type:'javascript',metric:'synonyms',value:'file://checks.cjs:synonyms'}]},tests:cases.map(c=>({vars:{case_id:c.id,reply:c.reply}}))});
const ids=['yes-high','yes-low','no-high','score-only','invalid'];
write('threshold-semantics',{...base,defaultTest:{options:{provider:'file://fixed-judge.cjs'}},tests:ids.map(id=>({vars:{case_id:id,reply:'交接示例'},assert:[{type:'llm-rubric',metric:'default',value:'FIXED_CASE:'+id},{type:'llm-rubric',metric:'threshold',value:'FIXED_CASE:'+id,threshold:0.8}]}))});
