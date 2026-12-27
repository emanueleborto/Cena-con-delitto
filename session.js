/* Regole condivise tra l'app e i test senza dipendenze. */
const SessionRules = {
  started(s) {
    return !!(s.distributed||s.reached||s.step||s.closed||s.revealed||s.notes||s.tm||
      ["opened","ballots","clues","pw","early","bon","seen"].some(k=>Object.keys(s[k]||{}).length));
  },
  timer(t, count) {
    if(!t||!Number.isInteger(t.step)||t.step<0||t.step>=count||
      !Number.isInteger(t.left)||t.left<0||t.left>86400||
      typeof t.run!=="boolean"||!Number.isSafeInteger(t.end)||t.end<0||
      t.end>Date.now()+86400000)return null;
    return {step:t.step,left:t.left,run:t.run,end:t.end};
  },
  votes(raw,roles,candidates) {
    const valid={};
    roles.forEach((role,i)=>{
      const choice=raw[i];
      if(candidates.includes(choice)&&choice!==role)valid[i]=choice;
    });
    return valid;
  },
  duplicates(names){
    const norm=names.map(n=>n.trim().replace(/\s+/g," ").toLocaleLowerCase("it"));
    return norm.map((n,i)=>n&&norm.indexOf(n)!==i?i:-1).filter(i=>i>=0);
  }
};
if(typeof module!=="undefined")module.exports=SessionRules;
