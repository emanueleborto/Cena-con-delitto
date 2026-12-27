const test=require("node:test");
const assert=require("node:assert/strict");
const rules=require("./session.js");
test("Protegge le partite già avviate anche con buste aperte da remoto",()=>{
  assert.equal(rules.started({}),false);
  for(const s of [{distributed:true},{reached:1},{ballots:{1:"a"}},{tm:{step:0}},{notes:"x"}])assert.equal(rules.started(s),true);
});
test("Trasferisce timer attivi e sospesi",()=>{
  for(const run of [false,true]){
    const tm={step:2,run,left:120,end:Date.now()+120000};
    assert.deepEqual(rules.timer(tm,7),tm);
    assert.equal(rules.timer({...tm,step:9},7),null);
  }
});
test("Esclude autovoti e opzioni non valide",()=>{
 assert.deepEqual(rules.votes({0:"a",1:"a",2:"x",4:"b"},["a","b","c"],["a","b"]),{1:"a"});
});
test("Rileva omonimi",()=>assert.deepEqual(rules.duplicates([" Anna","Anna ","Luca"]),[1]));
