// A test double for Promptfoo's parser, not a model or quality measurement.
const outputs={'yes-high':{pass:true,score:1},'yes-low':{pass:true,score:0.5},'no-high':{pass:false,score:1},'score-only':{score:0.5}};
module.exports=class { id(){return 'fixed-threshold-judge';} async callApi(prompt){const id=String(prompt).match(/FIXED_CASE:([a-z-]+)/)?.[1]; if(!id) throw Error('missing fixture id');return {output:id==='invalid'?'no verdict':JSON.stringify({...outputs[id],reason:id})};} };
