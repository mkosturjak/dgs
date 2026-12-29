/* Senzori mobitela za igre: nagib i zamah, mikrofon (glasnoća i visina tona), kamera.
   Sve se obrađuje na mobitelu; na TV idu samo brojevi (u Lovu na boje i mali isječak slike).
   Senzori rade samo preko https (GitHub Pages) i nakon što igrač dodirne gumb. */
(function(){
var S={state:"",err:"",seen:false,up:[0,0,1],a:0,b:0,g:0,hasA:false,lin:0,twist:0,onmotion:null,stream:null,floor:-60,db:-90};
var R=Math.PI/180,clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
S.clamp=clamp;
/* ---------- pokret ---------- */
function ori(e){if(e.beta==null&&e.gamma==null)return;S.seen=true;S.hasA=e.alpha!=null;S.a=e.alpha||0;S.b=e.beta||0;S.g=e.gamma||0;
  var b=S.b*R,g=S.g*R;S.up=[-Math.cos(b)*Math.sin(g),Math.sin(b),Math.cos(b)*Math.cos(g)]} /* smjer „gore” gledano iz mobitela, isto na iOS-u i Androidu */
function mot(e){var a=e.acceleration,m=0,q=e.accelerationIncludingGravity;
  if(a&&a.x!=null)m=Math.hypot(a.x,a.y,a.z);else if(q&&q.x!=null)m=Math.abs(Math.hypot(q.x,q.y,q.z)-9.81);
  S.lin=m;S.twist=e.rotationRate&&e.rotationRate.gamma||0;if(S.onmotion)S.onmotion(m,S.twist)}
var listening=false;
S.motion=async function(){S.err="";var no=false;
  try{var ps=[],O=window.DeviceOrientationEvent,M=window.DeviceMotionEvent;
    if(O&&O.requestPermission)ps.push(O.requestPermission());if(M&&M.requestPermission)ps.push(M.requestPermission());
    var r=await Promise.all(ps);if(r.some(function(x){return x!=="granted"}))no=true}
  catch(e){no=true} /* i nakon odbijenice provjeri stižu li podaci: neki preglednici ih ipak šalju */
  if(!listening){listening=true;addEventListener("deviceorientation",ori);addEventListener("devicemotion",mot)}
  for(var i=0;i<12&&!S.seen;i++)await new Promise(function(ok){setTimeout(ok,100)});
  if(!S.seen){S.err=no?"Mobitel nije dopustio senzor pokreta. Osvježi stranicu i dopusti ga, ili igraj dodirom.":"Ovaj mobitel ili preglednik ne šalje podatke o pokretu. Igraj dodirom.";return false}
  S.state="motion";return true};
/* ---------- mikrofon ---------- */
var AC=null,AN=null,buf=null;
S.ac=function(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}return AC};
function why(e,what){return!navigator.mediaDevices?"Preglednik ovdje ne dopušta "+what+". Stranica mora biti otvorena preko https adrese.":
  e&&e.name==="NotAllowedError"?"Pristup nije dopušten. Dopusti "+what+" u postavkama preglednika za ovu stranicu pa pokušaj ponovno.":"Ne mogu uključiti "+what+"."}
S.mic=async function(){S.err="";S.ac();
  try{S.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    S.ac();var src=AC.createMediaStreamSource(S.stream);AN=AC.createAnalyser();AN.fftSize=2048;src.connect(AN);buf=new Float32Array(2048);S.src=src;S.state="mic";S.quiet();return true}
  catch(e){S.err=why(e,"mikrofon");return false}};
function read(){if(!AN)return-90;AN.getFloatTimeDomainData(buf);var s=0,i;for(i=0;i<buf.length;i++)s+=buf[i]*buf[i];return S.db=Math.max(-90,20*Math.log10(Math.sqrt(s/buf.length)+1e-7))}
/* izmjeri tišinu u sobi (oko 1 s) */
S.quiet=async function(){var v=[];for(var i=0;i<12;i++){v.push(read());await new Promise(function(ok){setTimeout(ok,80)})}
  v.sort(function(a,b){return a-b});S.floor=clamp(v[4],-85,-38)};
/* glasnoća 0–1 iznad buke u sobi */
S.level=function(){var d=read();S.floor=clamp(S.floor+(d-S.floor)*(d<S.floor?.1:.0004),-85,-35);return clamp((d-S.floor-10)/34,0,1)};
/* visina tona kao MIDI broj (69 = 440 Hz) ili 0 ako se ne čuje jasan ton */
S.pitch=function(){var d=read();if(!AN||d<Math.max(-58,S.floor+5))return 0;
  var sr=AC.sampleRate,st=sr>30000?2:1,n=Math.floor(buf.length/st),x=new Float32Array(n),i,l;for(i=0;i<n;i++)x[i]=st===2?(buf[2*i]+buf[2*i+1])/2:buf[i];sr/=st;
  var mn=Math.floor(sr/1000),mx=Math.min(Math.floor(sr/70),n>>1),q=new Float32Array(mx+2),best=0;
  for(l=mn-1;l<=mx+1;l++){var ac=0,m=0;for(i=0;i<n-l;i++){ac+=x[i]*x[i+l];m+=x[i]*x[i]+x[i+l]*x[i+l]}q[l]=m?2*ac/m:0;if(l>=mn&&l<=mx&&q[l]>best)best=q[l]}
  if(best<.8)return 0;
  for(l=mn;l<=mx;l++)if(q[l]>best*.9&&q[l]>=q[l-1]&&q[l]>=q[l+1]){var a=q[l-1],b=q[l],c=q[l+1],den=a-2*b+c,p=l+(den?(a-c)/(2*den):0);return 69+12*Math.log2(sr/p/440)}
  return 0};
S.play=function(f,t0,d,v){if(!AC)return;var o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;v=v||.3;o.type="triangle";o2.type="sine";o.frequency.value=f;o2.frequency.value=2*f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.setValueAtTime(v,t+d-.12);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);o2.connect(g);g.connect(AC.destination);o.start(t);o2.start(t);o.stop(t+d);o2.stop(t+d)};
/* ---------- kamera ---------- */
S.cam=async function(){S.err="";
  try{S.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:640},height:{ideal:480}},audio:false});S.state="cam";return true}
  catch(e){S.err=why(e,"kameru");return false}};
window.SENZ=S;
})();
