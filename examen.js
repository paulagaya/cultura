"use strict";
/* ============ EXÀMENS ============
   Surten del que ja has llegit: targetes (S.c), versos (S.vs) i el que has preguntat al xat (S.xq).
   S.er[id]=[encerts, errors, última bé (1) o malament (0)] · S.ex: notes de cada examen {n,ok,t,k} */
let EE=null,EO={mode:'ops'};
const versPreg=id=>{const v=VB[id],al=[...new Set(VERSOS.filter(x=>x.l===v.l&&x.a!==v.a).map(x=>x.a))];if(al.length<2)return null;let l=v.v.split('\n').filter(Boolean).slice(0,2).join(' / ').replace(/[,;:]$/,'');return {id:'v_'+id,tema:'lle',q:'Qui va escriure «'+l+'»?',ops:[v.a,...shuffle(al).slice(0,2)],v:S.vs[id],vers:id};};
function fonsEx(){
  return [...llegides().map(t=>({id:t.id,tema:t.tema,q:t.q,ops:t.ops,v:S.c[t.id].v,card:t.id})),...Object.keys(S.vs||{}).filter(id=>VB[id]).map(versPreg).filter(Boolean),...(S.xq||[]).map(x=>({id:x.id,tema:x.tema,q:x.q,ops:x.ops,v:x.v,xat:x.c}))];
}
const er=id=>(S.er||{})[id],malament=x=>er(x.id)&&!er(x.id)[2];
/* Primer el que has fallat, després el que no t'he preguntat mai, i al final el que ja encertes */
const ordena=a=>shuffle(a).sort((x,y)=>{const p=z=>{const e=er(z.id);return !e?1:e[2]?2+e[0]:0;};return p(x)-p(y);});
function vExamen(){
  if(EE)return EE.fi?vNota():vPregEx();
  const F=fonsEx(),w=F.filter(x=>x.v>avui()-7),m=F.filter(malament),H=S.ex||[];
  let h='<div class="pag"><div class="cap"><h1>Examen</h1></div>';
  if(F.length<4)return h+'<div class="card" style="margin-top:14px"><p class="sub" style="margin:0">Els exàmens surten del que vas aprenent. En portes '+F.length+': quan en tinguis 4, ja en podràs fer un.</p></div></div>';
  const n=a=>Math.min(10,a.length)+' preguntes';
  h+='<div class="card"><h2>'+(w.length>=4?'El que has après aquesta setmana':'Tot el que has après')+'</h2><p class="sub">'+n(w.length>=4?w:F)+(w.length>=4?', de '+pl(w.length,'cosa nova','coses noves'):'')+'.</p><div class="seg" role="group" aria-label="Com vols respondre" style="margin-bottom:14px">'+[['ops','Amb opcions'],['mem','De memòria']].map(([k,t])=>'<button class="'+(EO.mode===k?'on':'')+'" aria-pressed="'+(EO.mode===k)+'" onclick="EO.mode=\''+k+'\';render()">'+t+'</button>').join('')+'</div><div class="row"><button class="btn pri" onclick="comencaEx(\''+(w.length>=4?'set':'tot')+'\')">Comença</button>'+(w.length>=4&&F.length>w.length?'<button class="btn" onclick="comencaEx(\'tot\')">De tot</button>':'')+'</div></div>';
  if(m.length)h+='<div class="card"><h2>Les que has fallat</h2><p class="sub">'+pl(m.length,'pregunta','preguntes')+' per recuperar.</p><button class="btn" onclick="comencaEx(\'mal\')">Repassa-les</button></div>';
  const G=Object.keys(TEMES).map(k=>{const a=F.filter(x=>x.tema===k),f=a.filter(x=>er(x.id));return [k,a.length,f.length,f.filter(x=>er(x.id)[2]).length];}).filter(x=>x[1]);
  h+='<div class="card"><h2>Per temes</h2><p class="sub">Toca\'n un per examinar-te\'n. La barra diu quantes en saps de les que t\'he preguntat.</p>'+G.map(([k,t,f,b])=>'<button class="te" onclick="comencaEx(\''+k+'\')" style="'+col(k)+'"><span>'+TEMES[k][0]+'</span><u><i style="width:'+(f?b*100/f:0)+'%"></i></u><small>'+(f?b+' de '+f:pl(t,'per fer','per fer'))+'</small></button>').join('')+'</div>';
  if(H.length>1){const U=H.slice(-10);h+='<div class="card"><h2>Les teves notes</h2><div class="notes" role="img" aria-label="Notes dels últims exàmens">'+U.map(x=>{const v=Math.round(x.ok*100/x.t)/10;return '<div><small>'+String(v).replace('.',',')+'</small><i style="height:'+Math.max(3,v*8)+'px"></i></div>';}).join('')+'</div></div>';}
  return h+'</div>';
}
function comencaEx(k,llista){
  const F=fonsEx(),a=llista||(k==='set'?F.filter(x=>x.v>avui()-7):k==='mal'?F.filter(malament):TEMES[k]?F.filter(x=>x.tema===k):F);if(!a.length)return;
  EE={k,i:0,ok:0,r:null,mostra:false,p:shuffle(ordena(a).slice(0,10)).map(x=>Object.assign({},x,{o:shuffle([0,1,2]),r:null}))};render();scrollTo(0,0);
}
function vPregEx(){
  const e=EE,x=e.p[e.i],fet=x.r!=null,mem=EO.mode==='mem';
  let h='<div class="pag"><div class="cap"><span class="sub" style="margin:0">'+(e.i+1)+' de '+e.p.length+'</span><button class="btn" onclick="EE=null;render()">Surt</button></div><div class="pro"><i style="width:'+((e.i+(fet?1:0))*100/e.p.length)+'%"></i></div><div class="card exq" style="'+col(x.tema)+'"><div class="tema">'+TEMES[x.tema][0]+'</div><h2>'+esc(x.q)+'</h2>';
  if(mem&&!fet)h+=e.mostra?'<p class="rsp">'+esc(x.ops[0])+'</p><div class="row"><button class="btn pri" onclick="respEx(0)">La sabia</button><button class="btn" onclick="respEx(-1)">No la sabia</button></div>':'<p class="sub">Digues la resposta en veu alta o pensa-la, i després mira-la.</p><button class="btn pri" onclick="EE.mostra=true;render()">Mostra la resposta</button>';
  else if(mem)h+='<p class="rsp">'+esc(x.ops[0])+'</p>';
  else h+='<div class="ops">'+x.o.map(k=>'<button '+(fet?'disabled ':'')+'class="'+(!fet?'':k===0?'be':k===x.r?'no':'al')+'" onclick="respEx('+k+')">'+esc(x.ops[k])+'</button>').join('')+'</div>'+(fet?'':'<button class="btn" style="border:0;background:none;padding-left:0;margin-top:8px" onclick="respEx(-1)">No ho sé</button>');
  if(fet)h+='<p class="res" role="status">'+(x.r===0?'Correcte.':'Era: '+esc(x.ops[0])+'.')+'</p>'+(x.card?'<p class="sub">'+esc(BY[x.card].txt)+'</p>':'')+'<div class="row"><button class="btn pri" onclick="segEx()">'+(e.i<e.p.length-1?'Següent':'Mira la nota')+'</button>'+recorda(x)+'</div>';
  return h+'</div></div>';
}
const recorda=x=>x.card?'<button class="btn" onclick="mes(\''+x.card+'\',1)">Rellegeix-la</button>':x.vers?'<button class="btn" onclick="mesV(\''+x.vers+'\')">Mira el vers</button>':(S.x||[]).some(c=>c.id===x.xat)?'<button class="btn" onclick="EE=null;go(\'preg\');obreX(\''+x.xat+'\')">Mira la conversa</button>':'';
function respEx(k){
  const x=EE.p[EE.i];if(x.r!=null)return;x.r=k;const be=k===0,h=avui();EE.mostra=false;if(be)EE.ok++;
  S.er=S.er||{};const e=S.er[x.id]||(S.er[x.id]=[0,0,0]);e[be?0:1]++;e[2]=be?1:0;
  if(x.card){const c=S.c[x.card];if(!be){c.b=0;c.d=h+1;}else if(c.d<=h){c.b=Math.min(6,c.b+1);c.d=h+INT[c.b];}}
  save();render();
}
function segEx(){if(EE.i<EE.p.length-1)EE.i++;else{EE.fi=true;(S.ex=S.ex||[]).push({n:avui(),ok:EE.ok,t:EE.p.length,k:EE.k});if(S.ex.length>200)S.ex=S.ex.slice(-200);save();}render();scrollTo(0,0);}
function vNota(){
  const e=EE,M=e.p.filter(x=>x.r!==0),n=e.ok/e.p.length;
  return '<div class="pag"><div class="cap"><h1>Resultat</h1></div><div class="card" style="text-align:center;padding:26px 18px"><div class="nota serif">'+e.ok+' de '+e.p.length+'</div><p class="sub" style="margin:8px 0 16px">'+(n===1?'Totes. Això ja és teu.':n>=.7?'Molt bé.':n>=.4?'Vas per bon camí.':'Encara és recent: demà en recordaràs més.')+'</p><div class="row" style="justify-content:center"><button class="btn pri" onclick="EE=null;render();scrollTo(0,0)">Fet</button>'+(M.length?'<button class="btn" onclick="comencaEx(\'mal\',EE.p.filter(x=>x.r!==0))">Repeteix les fallades</button>':'')+'</div></div>'+
    (M.length?'<div class="card" style="padding:4px 16px">'+M.map(x=>'<div class="fal"><b>'+esc(x.q)+'</b><p>'+esc(x.ops[0])+'</p><div class="row">'+recorda(x)+'</div></div>').join('')+'</div>':'')+'</div>';
}
