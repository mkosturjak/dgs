/* Upravljanje TV-om s mobitela – dio za TV.
   Mobiteli dobivaju popis gumba koji su trenutno na TV-u i mogu ih stisnuti,
   a mogu i promijeniti igru: TV i svi mobiteli prelaze zajedno, s istim kodom. */
(function(){
var GAMES={hub:["index.html","izbor.html","Izbornik igara"],dgs:["dgs.html","play.html","Država, grad, selo"],jamb:["jamb.html","jamb-igrac.html","Jamb"],
  put:["covjece.html","covjece-igrac.html","Čovječe, ne ljuti se"],crt:["crtanje.html","crtanje-igrac.html","Crtaj i pogađaj"],
  laz:["laze.html","laze-igrac.html","Tko laže?"],maf:["mafija.html","mafija-igrac.html","Mafija"],
  emo:["emoji.html","emoji-igrac.html","Pogodi po emojijima"],vim:["vise-manje.html","vise-manje-igrac.html","Više ili manje"],tkr:["tko-rekao.html","tko-rekao-igrac.html","Tko je to rekao?"],
  mln:["mlin.html","mlin-igrac.html","Mlin"],brj:["pogodi-broj.html","pogodi-broj-igrac.html","Pogodi broj"],prs:["prst.html","prst-igrac.html","Najbrži prst"],
  pot:["brodovi.html","brodovi-igrac.html","Potapanje brodova"],trt:["torta.html","torta-igrac.html","Tko je pojeo tortu?"],
  pik:["pikado.html","pikado-igrac.html","Pikado"],kug:["kuglanje.html","kuglanje-igrac.html","Kuglanje"],lab:["labirint.html","labirint-igrac.html","Labirint s kuglicom"],aut:["auti.html","auti-igrac.html","Utrka autića"],boj:["boje.html","boje-igrac.html","Lov na boje"],sko:["skok.html","skok-igrac.html","Vikni i skoči"],ton:["ton.html","ton-igrac.html","Pogodi ton"]};
var HIDE={bFull:1,bHome:1,bHome2:1,bMenu:1,bGames:1,vMenu:1,bLBack:1,bBack:1,bMan:1,bDig:1,bSet:1};
var ASK={bEnd:1,rEnd:1,bSkip:1};
var page=(location.pathname.split("/").pop()||"index.html").toLowerCase(),cur="hub";
for(var g in GAMES)if(GAMES[g][0]===page)cur=g;
var K="";try{K=(new URLSearchParams(location.search).get("k")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5)}catch(e){}
window.DALJ_K=function(){var k=K;K="";return k};
var conns=[],peerRef=null,leaving=false;
function code(){return peerRef&&peerRef.id?String(peerRef.id).split("-").pop():""}
function btns(){var s=document.querySelector(".scr.on")||document.body;
  return Array.prototype.filter.call(s.querySelectorAll("button[id]"),function(b){return b.offsetParent&&!b.disabled&&!HIDE[b.id]})
    .map(function(b){return[b.id,(b.textContent||"").replace(/\s+/g," ").trim().slice(0,40),ASK[b.id]?1:0]}).filter(function(x){return x[1]})}
function msg(){return{t:"tvb",b:btns(),g:cur,games:Object.keys(GAMES).filter(function(k){return k!=="hub"}).concat(["hub"]).map(function(k){return[k,GAMES[k][2]]})}}
function tx(c,m){try{if(c.open)c.send(m)}catch(e){}}
var last="";
setInterval(function(){if(leaving||!conns.length)return;var m=msg(),s=JSON.stringify(m);if(s===last)return;last=s;conns.forEach(function(c){tx(c,m)})},600);
function press(id){if(!btns().some(function(x){return x[0]===id}))return;var b=document.getElementById(id);b&&b.click();last=""}
function go(g){if(!GAMES[g]||leaving)return;var k=code();leaving=true;
  if(k)conns.forEach(function(c){tx(c,{t:"goto",url:GAMES[g][1]+"?c="+k+"&auto=1"})});
  setTimeout(function(){try{peerRef&&peerRef.destroy()}catch(e){}location.href=GAMES[g][0]+(k?"?k="+k:"")},k?600:0)}
window.DALJ={go:go,cur:cur};
var P0=window.Peer;if(!P0)return;
function W(a,b){var p=new P0(a,b);peerRef=p;
  p.on("connection",function(c){conns.push(c);
    var on=c.on.bind(c);
    /* igra ne vidi poruke za upravljanje */
    c.on=function(ev,fn){if(ev!=="data")return on(ev,fn);return on("data",function(d){if(d&&(d.t==="tv"||d.t==="tvgo"))return;fn(d)})};
    on("data",function(d){if(!d)return;if(d.t==="tv")press(String(d.b||""));else if(d.t==="tvgo")go(String(d.g||""))});
    var hi=function(){setTimeout(function(){tx(c,msg())},300)};c.open?hi():on("open",hi);
    on("close",function(){conns=conns.filter(function(x){return x!==c})})});
  return p}
W.prototype=P0.prototype;window.Peer=W;
})();
