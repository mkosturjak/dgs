/* Upravljanje TV-om s mobitela – dio za mobitel.
   Gumb „📺 TV” otvara popis gumba koji su trenutno na TV-u i promjenu igre. */
(function(){
var P0=window.Peer;if(!P0)return;
var conn=null,B=[],G="",GL=[],openS=false,armed="";
var css=document.createElement("style");
css.textContent="#tvPill{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:50;font:700 15px/1 Rubik,system-ui,sans-serif;border:0;border-radius:999px;padding:12px 16px;background:#fbf8ef;color:#2a2f7a;box-shadow:0 4px 14px #0007;display:none;cursor:pointer}"+
"#tvPill.go{background:#ff5a36;color:#fff;animation:tvp 1.6s infinite}@keyframes tvp{50%{transform:scale(1.06)}}"+
"#tvSheet{position:fixed;inset:0;z-index:60;background:#0009;display:none;align-items:flex-end}#tvSheet.on{display:flex}"+
"#tvSheet>div{width:100%;max-width:560px;margin:0 auto;background:#191c45;color:#fbf8ef;border-radius:18px 18px 0 0;padding:16px 14px calc(20px + env(safe-area-inset-bottom));max-height:85vh;overflow:auto;box-shadow:0 -6px 20px #0008}"+
"#tvSheet h3{font:900 20px/1.1 Rubik,system-ui,sans-serif;margin:2px 0 12px}#tvSheet .l{font:700 13px Rubik,system-ui,sans-serif;color:#a9acd6;margin:16px 0 8px}"+
"#tvSheet button{display:block;width:100%;font:700 17px/1.15 Rubik,system-ui,sans-serif;border:0;border-radius:12px;padding:14px 16px;margin:0 0 8px;background:#ffffff1c;color:#fbf8ef;text-align:left;cursor:pointer}"+
"#tvSheet button.m{background:#ff5a36;color:#fff}#tvSheet button.a{background:#b8401f;color:#fff}#tvSheet button.x{background:none;color:#a9acd6;text-align:center}"+
"@media (prefers-reduced-motion:reduce){#tvPill.go{animation:none}}";
document.head.appendChild(css);
var pill,sheet;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ui(){if(pill)return;pill=document.createElement("button");pill.id="tvPill";pill.type="button";pill.onclick=function(){openS=true;armed="";draw()};
  sheet=document.createElement("div");sheet.id="tvSheet";sheet.onclick=function(e){if(e.target===sheet){openS=false;draw()}};
  document.body.appendChild(pill);document.body.appendChild(sheet)}
function drawing(){var c=document.querySelector("canvas");return!!(c&&c.offsetParent)}
setInterval(function(){if(pill&&!openS)draw()},1000);
function send(m){try{conn&&conn.open&&conn.send(m)}catch(e){}}
function buzz(){try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}}
function draw(){ui();var start=B.filter(function(b){return b[0]==="bStart"||b[0]==="bAgain"||b[0]==="rAgain"})[0];
  pill.style.display=(B.length||GL.length)&&!drawing()?"block":"none";pill.className=start?"go":"";pill.textContent=start?"📺 "+start[1].replace(/^▶\s*/,"▶ "):"📺 TV";
  if(!openS){sheet.className="";return}
  sheet.className="on";
  sheet.innerHTML="<div><h3>Upravljanje TV-om</h3>"+
    (B.length?B.map(function(b){var a=armed===b[0];return'<button data-b="'+esc(b[0])+'" class="'+(a?"a":/^(bStart|bAgain|rAgain|rNext|bSkip)$/.test(b[0])?"m":"")+'">'+(a?"Sigurno? Dodirni ponovno: ":"")+esc(b[1])+"</button>"}).join(""):'<p style="color:#a9acd6">Na TV-u trenutno nema gumba.</p>')+
    '<div class="l">Promijeni igru (svi prelaze zajedno)</div>'+
    GL.filter(function(g){return g[0]!==G}).map(function(g){var a=armed==="g:"+g[0];return'<button data-g="'+esc(g[0])+'" class="'+(a?"a":"")+'">'+(a?"Sigurno? Dodirni ponovno: ":"")+esc(g[1])+"</button>"}).join("")+
    '<button class="x" data-c="1">Zatvori</button></div>';
  Array.prototype.forEach.call(sheet.querySelectorAll("[data-b]"),function(el){el.onclick=function(){var id=el.getAttribute("data-b"),b=B.filter(function(x){return x[0]===id})[0];
    if(b&&b[2]&&armed!==id){armed=id;buzz();draw();return}send({t:"tv",b:id});buzz();armed="";openS=false;draw()}});
  Array.prototype.forEach.call(sheet.querySelectorAll("[data-g]"),function(el){el.onclick=function(){var g=el.getAttribute("data-g");
    if(armed!=="g:"+g){armed="g:"+g;buzz();draw();return}send({t:"tvgo",g:g});buzz();el.textContent="Prelazim…"}});
  sheet.querySelector("[data-c]").onclick=function(){openS=false;draw()}}
function W(a,b){var p=new P0(a,b),oc=p.connect.bind(p);
  p.connect=function(x,y){var c=oc(x,y),on=c.on.bind(c);conn=c;
    c.on=function(ev,fn){if(ev!=="data")return on(ev,fn);return on("data",function(d){if(d&&(d.t==="tvb"||d.t==="goto"))return;fn(d)})};
    on("data",function(d){if(!d||c!==conn)return;
      if(d.t==="tvb"){B=Array.isArray(d.b)?d.b:[];G=String(d.g||"");GL=Array.isArray(d.games)?d.games:[];if(armed&&!B.some(function(x){return x[0]===armed})&&armed.indexOf("g:")!==0)armed="";draw()}
      else if(d.t==="goto"&&/^[a-z-]+\.html\?c=[A-Z0-9]{5}&auto=1$/.test(String(d.url)))location.href=d.url});
    return c};
  return p}
W.prototype=P0.prototype;window.Peer=W;
/* nakon promjene igre: ime je zapamćeno, pa se spoji samo */
addEventListener("load",function(){try{var q=new URLSearchParams(location.search);if(q.get("auto")!=="1")return;
  var n=document.getElementById("nm"),j=document.getElementById("bJoin");if(n&&j&&n.value.trim())setTimeout(function(){j.click()},250)}catch(e){}});
})();
