/* Jamb – pravila i bodovanje (zajedničko za TV i mobitel)
   6 kockica, broji se 5 najboljih. Dva načina: „redom” – stupci se igraju strogo redom (Dolje, Gore, Slobodno, Najava, Kontra),
   ili „slobodno” – upisuje se u bilo koji stupac (Dolje i dalje odozgo, Gore odozdo; Kontru igrač sam zatraži prije bacanja).
   Najava: nakon 1. bacanja igrač najavi redak. Kontra: prije 1. bacanja prethodni igrač najavi redak.
   1–6: zbroj tog broja (najviše 5 kockica); bonus +30 ako je zbroj 1–6 ≥ 60.
   Max/Min: zbroj 5 najvećih / najmanjih; sredina = (Max − Min) × jedinice.
   Tris zbroj+10; mala skala (1–5) 35, velika (2–6) 45; Full zbroj+30; Poker zbroj+40; Jamb zbroj+50. */
window.JAMB=(function(){
const COLS=[{k:"d",n:"↓",t:"Dolje"},{k:"g",n:"↑",t:"Gore"},{k:"s",n:"↕",t:"Slobodno"},{k:"n",n:"Naj.",t:"Najava"},{k:"k",n:"Kon.",t:"Kontra najava"}];
const ROWS=[["1","1"],["2","2"],["3","3"],["4","4"],["5","5"],["6","6"],["max","Max"],["min","Min"],["tri","Tris"],["skala","Skala"],["ful","Full"],["pok","Poker"],["jamb","Jamb"]].map(([k,n])=>({k,n}));
const RK=ROWS.map(r=>r.k),CK=COLS.map(c=>c.k),TOTAL_CELLS=RK.length*CK.length;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function counts(d){const c=[0,0,0,0,0,0,0];for(const v of d)c[v]++;return c}
function score(row,d){
  if(!d||d.length<5||d.some(v=>!(v>=1&&v<=6)))return 0;
  const c=counts(d),s=[...d].sort((a,b)=>a-b);
  if(/^[1-6]$/.test(row)){const v=+row;return v*Math.min(c[v],5)}
  if(row==="max")return s.slice(-5).reduce((a,b)=>a+b,0);
  if(row==="min")return s.slice(0,5).reduce((a,b)=>a+b,0);
  if(row==="skala"){if([2,3,4,5,6].every(v=>c[v]))return 45;if([1,2,3,4,5].every(v=>c[v]))return 35;return 0}
  if(row==="tri"){for(let v=6;v>=1;v--)if(c[v]>=3)return 3*v+10;return 0}
  if(row==="ful"){let best=0;for(let a=1;a<=6;a++)if(c[a]>=3)for(let b=1;b<=6;b++)if(b!==a&&c[b]>=2)best=Math.max(best,3*a+2*b+30);return best}
  if(row==="pok"){for(let v=6;v>=1;v--)if(c[v]>=4)return 4*v+40;return 0}
  if(row==="jamb"){for(let v=6;v>=1;v--)if(c[v]>=5)return 5*v+50;return 0}
  return 0}
function newSheet(){const s={};for(const c of CK){s[c]={};for(const r of RK)s[c][r]=null}return s}
const nextDown=sh=>RK.find(r=>sh.d[r]==null),nextUp=sh=>[...RK].reverse().find(r=>sh.g[r]==null);
/* način igre: ctx.mode = "redom" | "slobodno"; ctx.annCol = stupac najave ("n" ili "k"); ctx.kreq = igrač je zatražio kontru */
const ctx={mode:"redom",annCol:null,kreq:false};
const free=()=>ctx.mode==="slobodno";
const openCols=sh=>CK.filter(c=>RK.some(r=>sh[c][r]===null));
const onlyNK=sh=>openCols(sh).every(c=>c==="n"||c==="k");
/* stupac koji se trenutno igra (u načinu „redom”) */
const activeCol=sh=>free()?null:(CK.find(c=>RK.some(r=>sh[c][r]===null))||null);
/* u koji stupac ide najava */
const annColOf=sh=>free()?ctx.annCol:activeCol(sh);
/* smije li se upisati u ćeliju nakon bacanja broj `roll` (1–3); ann = najavljeni redak ili null */
function allowed(sh,col,row,roll,ann){
  if(roll<1||!sh[col]||sh[col][row]!==null)return false;
  if(free()){if(ann)return col===ctx.annCol&&row===ann;
    if(col==="d")return nextDown(sh)===row;if(col==="g")return nextUp(sh)===row;if(col==="s")return true;return false}
  if(col!==activeCol(sh))return false;
  if(col==="d")return nextDown(sh)===row;
  if(col==="g")return nextUp(sh)===row;
  if(col==="s")return true;
  return row===ann}
/* najava: nakon 1. bacanja, u stupcu Naj. */
const canAnnounce=(sh,row,roll,ann)=>free()?roll===1&&!ann&&sh.n[row]===null:activeCol(sh)==="n"&&roll===1&&!ann&&sh.n[row]===null;
/* mora li igrač najaviti prije sljedećeg bacanja */
const mustAnnounce=(sh,roll,ann)=>free()?roll>=1&&!ann&&onlyNK(sh)&&RK.some(r=>sh.n[r]===null):activeCol(sh)==="n"&&roll===1&&!ann;
/* kontra: prije 1. bacanja, redak bira prethodni igrač */
const needsKontra=(sh,roll,ann)=>free()?roll===0&&!ann&&RK.some(r=>sh.k[r]===null)&&(ctx.kreq||openCols(sh).every(c=>c==="k")):activeCol(sh)==="k"&&roll===0&&!ann;
/* u slobodnom načinu igrač smije sam zatražiti kontru prije prvog bacanja */
const canAskKontra=(sh,roll,ann)=>free()&&roll===0&&!ann&&!ctx.kreq&&RK.some(r=>sh.k[r]===null);
const kontraRows=sh=>RK.filter(r=>sh.k[r]===null);
function canRoll(sh,roll,ann){if(roll>=3||!openCols(sh).length)return false;
  if(free()){if(needsKontra(sh,roll,ann))return false;if(ann)return true;if(mustAnnounce(sh,roll,ann))return false;
    if(roll===0&&openCols(sh).every(c=>c==="k"))return false;return true}
  const c=activeCol(sh);
  if(c==="k"&&!ann)return false;if(c==="n"&&roll>=1&&!ann)return false;return true}
const filled=sh=>CK.reduce((a,c)=>a+RK.filter(r=>sh[c][r]!==null).length,0);
const full=sh=>filled(sh)>=TOTAL_CELLS;
function sums(sh){const out={},v=(c,r)=>sh[c][r]||0;let grand=0;
  for(const c of CK){const up=["1","2","3","4","5","6"].reduce((a,r)=>a+v(c,r),0),bonus=up>=60?30:0;
    const mid=sh[c].max!==null&&sh[c].min!==null&&sh[c]["1"]!==null?Math.max(0,v(c,"max")-v(c,"min"))*v(c,"1"):0;
    const low=["tri","skala","ful","pok","jamb"].reduce((a,r)=>a+v(c,r),0),tot=up+bonus+mid+low;
    out[c]={up,bonus,mid,low,tot};grand+=tot}
  out.grand=grand;return out}
/* HTML tablice; o = {dice, roll, ann, active, armed:"c|r"} */
function sheetHTML(sh,o={}){const S=sums(sh),act=o.active&&o.roll>0,AC=activeCol(sh);
  const cell=(c,r)=>{const val=sh[c][r],key=c+"|"+r;
    if(val!==null)return`<td class="f">${val}</td>`;
    if(act&&allowed(sh,c,r,o.roll,o.ann)){const p=score(r,o.dice);return`<td class="can${o.ann===r&&(c==="n"||c==="k")?" ann":""}${o.armed===key?" arm":""}" data-c="${c}" data-r="${r}">${o.armed===key?"upiši "+p:p}</td>`}
    if(act&&c==="n"&&canAnnounce(sh,r,o.roll,o.ann))return`<td class="nann${o.armed==="ann|"+r?" arm":""}" data-c="n" data-r="${r}" data-ann="1">${o.armed==="ann|"+r?"najavi?":""}</td>`;
    if((c==="n"||c==="k")&&c===annColOf(sh)&&o.ann===r)return`<td class="ann">${c==="n"?"najava":"kontra"}</td>`;
    return`<td></td>`};
  const rowH=r=>`<tr><th>${esc(r.n)}</th>${CK.map(c=>cell(c,r.k)).join("")}</tr>`;
  const sumH=(lbl,f)=>`<tr class="sum"><th>${lbl}</th>${CK.map(c=>`<td>${f(S[c])}</td>`).join("")}</tr>`;
  return`<table class="js"><thead><tr><th></th>${COLS.map(c=>`<th title="${c.t}" class="${c.k===AC?"act":""}">${c.n}</th>`).join("")}</tr></thead><tbody>
  ${ROWS.slice(0,6).map(rowH).join("")}${sumH("Σ",x=>x.up?x.up+(x.bonus?"<b>+30</b>":""):"")}
  ${ROWS.slice(6,8).map(rowH).join("")}${sumH("Σ",x=>x.mid||"")}
  ${ROWS.slice(8).map(rowH).join("")}${sumH("Σ",x=>x.low||"")}
  </tbody><tfoot><tr><th>Ukupno</th>${CK.map(c=>`<td>${S[c].tot}</td>`).join("")}</tr></tfoot></table>`}
/* kockica kao HTML s točkicama */
const PIPS={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const dieHTML=(v,cls="",i)=>`<button class="die ${cls}" ${i!=null?`data-i="${i}"`:""} aria-label="kockica ${v||"?"}">${[1,2,3,4,5,6,7,8,9].map(p=>`<i class="${(PIPS[v]||[]).includes(p)?"on":""}"></i>`).join("")}</button>`;
return{COLS,ROWS,RK,CK,TOTAL_CELLS,score,newSheet,allowed,canAnnounce,canRoll,activeCol,needsKontra,kontraRows,filled,full,sums,sheetHTML,dieHTML,esc,nextDown,nextUp,ctx,mustAnnounce,canAskKontra,annColOf,openCols};
})();
if(typeof module!=="undefined")module.exports=window.JAMB;
