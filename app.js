"use strict";
/* Cultura: 5 targetes al dia i 2 preguntes de repàs. Quan s'acaba, s'acaba. */
const PER_DIA=5, REPAS=2, INT=[1,3,7,14,30,60,120];
/* tema: [nom, fons, text, pes per defecte (3 sovint, 1 de tant en tant, 0 mai)] */
const TEMES={
  mus:['Música','#7a4a2b','#fdf3e2',3],cin:['Cinema','#3b2f26','#f3e3c3',3],his:['Història','#c67f4e','#2a1a0e',3],esp:['Esport','#4a5c35','#f6efdd',3],
  geo:['Geografia','#94a873','#1f2616',3],bio:['Biologia','#5f6f52','#f7f0de',3],art:['Art','#9c4f33','#fbeedd',1],lle:['Literatura','#e2cc9f','#38291a',1],
  fil:['Filosofia','#6b5a48','#f8eddb',1],eco:['Economia','#d9b26f','#2f210f',1],mon:['Com va el món','#46594f','#f1ecd9',1]};
const T=TARGETES.map(a=>({id:a[0],tema:a[1],tit:a[2],txt:a[3],mes:a[4],q:a[5],ops:a[6],en:a[7],ca:a[8]})),BY={};T.forEach(t=>BY[t.id]=t);

/* ============ UTILITATS ============ */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const pad=n=>String(n).padStart(2,'0');
const avui=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const col=t=>'--tb:'+TEMES[t][1]+';--ti:'+TEMES[t][2];
const pl=(n,a,b)=>n+' '+(n===1?a:b);

/* ============ ESTAT ============
   c[id]={v:dia vista, b:caixa de repàs, d:dia del pròxim repàs} · f: desades · p: preferències */
const KEY='cultura-v1';
const fresc=()=>({v:1,app:'cultura',c:{},f:[],p:{},dia:null});
let S=fresc();
try{const o=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('espurna-v1'));if(o&&(o.app==='cultura'||o.app==='espurna')){o.app='cultura';S=o;}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const pref=k=>S.p[k]!=null?S.p[k]:TEMES[k][3];
const noves=()=>T.filter(t=>!S.c[t.id]);

function triaNoves(n){ // temes a l'atzar segons les preferències, sense repetir-ne cap mentre es pugui
  const out=[],usats=new Set();
  while(out.length<n){
    const lliure=noves().filter(t=>!out.includes(t.id)&&pref(t.tema)>0);if(!lliure.length)break;
    let ks=[...new Set(lliure.map(t=>t.tema))].filter(k=>!usats.has(k));if(!ks.length){usats.clear();ks=[...new Set(lliure.map(t=>t.tema))];}
    let r=Math.random()*ks.reduce((a,k)=>a+pref(k),0),k=ks[ks.length-1];for(const x of ks){r-=pref(x);if(r<0){k=x;break;}}
    usats.add(k);out.push(lliure.find(t=>t.tema===k).id);
  }
  return out;
}
function preparaDia(){
  if(S.dia&&S.dia.n===avui()&&S.dia.ids.every(i=>BY[i])){S.dia.extra=S.dia.extra||[];return;}
  const h=avui(),rep=Object.keys(S.c).filter(id=>BY[id]&&S.c[id].d<=h).sort((a,b)=>S.c[a].b-S.c[b].b||S.c[a].d-S.c[b].d).slice(0,REPAS);
  S.dia={n:h,ids:triaNoves(PER_DIA),rep:rep.map(id=>({id,o:shuffle([0,1,2]),r:null})),extra:[],pos:0,fet:false};save();
}

/* ============ NAVEGACIÓ ============ */
const IC={avui:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/><circle cx="12" cy="12" r="3"/>',
  preg:'<path d="M4 5h16v11H10l-4.500 4V16H4z"/><path d="M10 9a2 2 0 1 1 2.500 1.900c-.4.1-.5.4-.5.8M12 13.600v.1"/>',
  bib:'<path d="M5 4h3v16H5zM10.500 4h3v16h-3zM16 5l3-.7 3 15-3 .7z"/>'};
const PUNT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4.500L6 20z"/></svg>';
let route='avui',B={q:'',f:''},conf=false,obs=null;
function go(r){if(route==='explora'&&r!=='explora')paraExplora();route=r;conf=false;$('capa').innerHTML='';render();scrollTo(0,0);}
function render(){
  if(obs){obs.disconnect();obs=null;}
  $('nav').innerHTML=[['avui','Avui'],['preg','Pregunta'],['bib','Biblioteca']].map(([k,n])=>'<button class="'+(route===k?'on':'')+'" onclick="go(\''+k+'\')"><svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>'+n+'</button>').join('');
  $('view').innerHTML={avui:vAvui,preg:vPreg,explora:vExplora,bib:vBib,ajustos:vAjustos}[route]();
  if(route==='avui')vigila();if(route==='bib')filtra();if(route==='explora')iniciaExplora();
  $('nav').style.display=route==='explora'?'none':'flex';document.body.classList.toggle('lliure',route==='explora');
}

/* ============ AVUI ============ */
function vAvui(){
  preparaDia();const D=S.dia;
  if(!D.ids.length&&!D.rep.length)return '<div class="feed"><section class="t" style="'+col('geo')+'"><div class="mig"><h2>'+(noves().length?'No tens cap tema activat':'Ja les has llegit totes')+'</h2><p>'+(noves().length?'Activa\'n algun als ajustos i demà tindràs targetes.':'Quan toqui repassar-ne alguna, sortirà aquí. Si en vols de noves, demana un altre paquet a Claude.')+'</p></div></section></div>';
  const n=D.ids.length+D.rep.length+D.extra.length+1,tot=[...D.ids,...D.extra];
  return '<div class="punts" id="punts">'+'<i></i>'.repeat(n)+'</div><div class="feed" id="feed" tabindex="0">'+
    D.ids.map(targeta).join('')+
    D.rep.map((r,i)=>'<section class="t" data-k="q" data-i="'+i+'" data-ti="'+TEMES[BY[r.id].tema][2]+'" id="q'+i+'" style="'+col(BY[r.id].tema)+'">'+pregunta(i)+'</section>').join('')+
    D.extra.map(targeta).join('')+
    '<section class="t fi" data-k="f" data-ti="#38291a" style="--tb:#efe0bf;--ti:#38291a"><div class="mig"><h2>'+(D.extra.length?'Prou per avui?':'Fins demà')+'</h2><p>'+(tot.length?'Has llegit '+pl(tot.length,'targeta','targetes')+'. Quina explicaries a algú?':'Això és tot per avui.')+'</p><ol>'+tot.slice(-5).map(id=>'<li><button onclick="mes(\''+id+'\',1)">'+esc(BY[id].tit)+'</button></li>').join('')+'</ol></div>'+
    '<div class="accio" style="flex-wrap:wrap">'+(noves().filter(t=>!tot.includes(t.id)&&pref(t.tema)>0).length?'<button class="b p" onclick="cincMes()">5 més</button>':'')+'<button class="b" onclick="go(\'explora\')">Explora sense límit</button></div></section></div>';
}
/* Foto (o dibuix) a dalt, text a sota */
function figura(id,tema,foto,retalla){
  return '<div class="fig'+(foto?retalla?' sencera':'':' nomes')+'">'+dib(id,tema)+(foto?'<img alt="" decoding="async" loading="lazy" src="'+esc(foto)+'" onload="this.classList.add(\'ok\')" onerror="this.parentNode.className=\'fig falla\';this.remove()">':'')+'</div>';
}
function targeta(id,i){
  const t=BY[id],f=fitxer(id);
  return '<section class="t" data-k="c" data-id="'+id+'" data-ti="'+(f?'#fff':TEMES[t.tema][2])+'" style="'+col(t.tema)+'">'+figura(id,t.tema,f&&urlFoto(f.n,960),f&&f.c)+'<div class="tema">'+TEMES[t.tema][0]+'</div><div class="mig"><h2>'+esc(t.tit)+'</h2><p>'+esc(t.txt)+'</p></div>'+
    (!i&&!Object.keys(S.c).length?'<div class="tema pista">Llisca cap amunt per passar a la següent</div>':'')+accions(t)+'</section>';
}
function cincMes(){const D=S.dia,n=triaNoves(PER_DIA+D.ids.length+D.extra.length).filter(x=>!D.ids.includes(x)&&!D.extra.includes(x)).slice(0,PER_DIA);if(!n.length)return;D.pos=D.ids.length+D.rep.length+D.extra.length;D.extra.push(...n);save();render();}
const accions=t=>'<div class="accio"><button class="b p" onclick="mes(\''+t.id+'\')">Més</button><span class="esp"></span><button class="b r" aria-label="Comparteix" onclick="envia(\''+t.id+'\',this)"><svg viewBox="0 0 24 24"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11H5v9h14v-9h-1"/></svg></button><button class="b r d-'+t.id+(S.f.includes(t.id)?' on':'')+'" aria-label="Desa" aria-pressed="'+S.f.includes(t.id)+'" onclick="desa(\''+t.id+'\')">'+PUNT+'</button></div>';
function pregunta(i){
  const r=S.dia.rep[i],t=BY[r.id];
  return '<div class="tema">Te\'n recordes?</div><div class="mig"><h2 style="font-size:clamp(25px,7.300vw,36px)">'+esc(t.q)+'</h2><div class="ops">'+r.o.map(k=>'<button '+(r.r!=null?'disabled ':'')+'class="'+(r.r==null?'':k===0?'be':k===r.r?'no':'al')+'" onclick="respon('+i+','+k+')">'+esc(t.ops[k])+'</button>').join('')+'</div>'+
    (r.r!=null?'<p class="res" role="status">'+(r.r===0?'Correcte.':'No passa res: te la tornaré a preguntar demà.')+'</p>':'')+'</div>'+(r.r!=null?'<div class="accio"><button class="b p" onclick="mes(\''+t.id+'\',1)">Rellegeix-la</button></div>':'<div class="accio"><button class="b" onclick="respon('+i+',-1)">No ho sé</button></div>');
}
function respon(i,k){
  const r=S.dia.rep[i];if(r.r!=null)return;r.r=k;const c=S.c[r.id];
  if(k===0)c.b=Math.min(6,c.b+1);else c.b=0;c.d=avui()+INT[c.b];save();$('q'+i).innerHTML=pregunta(i);
}
function vigila(){
  const f=$('feed');if(!f)return;const s=[...f.children],p=[...$('punts').children];let tm=null;
  const pinta=i=>{p.forEach((x,j)=>x.classList.toggle('f',j<=i));$('punts').style.setProperty('--pi',s[i].dataset.ti);};
  pinta(Math.min(S.dia.pos,s.length-1));f.scrollTop=S.dia.pos*f.clientHeight;
  obs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=s.indexOf(e.target);clearTimeout(tm);pinta(i);S.dia.pos=i;
    const k=e.target.dataset.k;
    if(k==='c')tm=setTimeout(()=>vista(e.target.dataset.id),1200);if(k==='f')S.dia.fet=true;save();}),{root:f,threshold:.6});
  s.forEach(x=>obs.observe(x));
}
function vista(id){if(!S.c[id]){S.c[id]={v:avui(),b:0,d:avui()+1};save();}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('capa').innerHTML='';const f=$('feed');if(!f||$('capa').innerHTML)return;const d=e.key==='ArrowDown'||e.key==='PageDown'?1:e.key==='ArrowUp'||e.key==='PageUp'?-1:0;if(d){e.preventDefault();f.scrollBy({top:d*f.clientHeight,behavior:'smooth'});}});

/* ============ MÉS, DESA, COMPARTEIX ============ */
const wiki=(l,t)=>'https://'+l+'.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_'));
function mes(id,tot){
  const t=BY[id];if(S.dia&&[...S.dia.ids,...(S.dia.extra||[])].includes(id))vista(id);
  $('capa').innerHTML='<div class="sheet" onclick="if(event.target===this)$(\'capa\').innerHTML=\'\'"><div role="dialog" aria-label="'+esc(t.tit)+'"><div class="tema">'+TEMES[t.tema][0]+'</div>'+(tot?figura(id,t.tema,fitxer(id)&&urlFoto(fitxer(id).n,960),fitxer(id)&&fitxer(id).c):'')+'<h2>'+esc(t.tit)+'</h2>'+(tot?'<p>'+esc(t.txt)+'</p>':'')+'<p>'+esc(t.mes)+'</p>'+
    (t.ca?'<a class="link" target="_blank" rel="noopener" href="'+esc(wiki('ca',t.ca))+'">Viquipèdia</a>':'')+'<a class="link" target="_blank" rel="noopener" href="'+esc(wiki('en',t.en))+'">'+(t.ca?'En anglès':'Viquipèdia en anglès')+'</a>'+
    '<p style="margin:4px 0 0"><a class="link" style="margin:0" target="_blank" rel="noopener" href="'+IA+'" onclick="copiaTema(\''+id+'\')">Aprofundeix-hi amb la IA</a><span class="muted" style="display:block">El tema es copia: només l\'has d\'enganxar.</span></p>'+
    ''+(fitxer(id)?'<p class="muted" id="cred" style="margin:14px 0 0"></p>':'')+'<div class="row" style="margin-top:14px"><button class="btn pri" onclick="$(\'capa\').innerHTML=\'\'">Tanca</button>'+(tot?'<button class="btn" id="bd" onclick="desa(\''+id+'\');this.textContent=S.f.includes(\''+id+'\')?\'Treu de desades\':\'Desa\';if(route===\'bib\')filtra()">'+(S.f.includes(id)?'Treu de desades':'Desa')+'</button><button class="btn" onclick="envia(\''+id+'\',this)">Comparteix</button>':'')+'</div></div></div>';
  if(fitxer(id))credit(fitxer(id).n);
}
function desa(id){const i=S.f.indexOf(id);if(i<0)S.f.push(id);else S.f.splice(i,1);save();document.querySelectorAll('.d-'+id).forEach(b=>{b.classList.toggle('on',i<0);b.setAttribute('aria-pressed',i<0);});}
async function envia(id,b){const t=BY[id],x=t.tit+'\n\n'+t.txt;
  if(navigator.share){try{await navigator.share({text:x});return;}catch(e){if(e.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(x);b.style.opacity=.5;setTimeout(()=>b.style.opacity='',700);}catch(e){}}

/* ============ PREGUNTA ============
   La IA viu en una pàgina privada de Claude: fa servir el compte de qui l'obre i cerca a internet. */
const IA='https://claude.ai/artifact/QW6pMNPYFpxanju8ynUKtT';
const vPreg=()=>'<div class="feed"><section class="t" style="'+col('esp')+'"><div class="mig"><h2>Pregunta el que vulguis</h2><p>Claude busca a internet, contrasta les dades i t\'ho posa en una lliçó amb cronologia, fitxes i fonts. Després li pots preguntar dubtes.</p></div><div class="accio"><a class="b p" target="_blank" rel="noopener" href="'+IA+'">Obre-ho a Claude</a></div></section></div>';
function copiaTema(id){try{navigator.clipboard.writeText('Explica\'m més sobre això: '+BY[id].tit+'. '+BY[id].txt).catch(()=>{});}catch(e){}}

/* ============ BIBLIOTECA ============ */
const llegides=()=>T.filter(t=>S.c[t.id]);
const desadesW=()=>Object.values(S.w||{});
function vBib(){
  const L=llegides(),k=L.filter(t=>S.c[t.id].b>=3).length;
  let h='<div class="pag"><div class="cap"><h1>Biblioteca</h1><button class="icona" onclick="go(\'ajustos\')" aria-label="Ajustos"><svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg></button></div>';
  if(!L.length&&!desadesW().length)return h+'<div class="card" style="margin-top:14px"><p class="sub" style="margin:0">Aquí trobaràs totes les targetes que hagis llegit, per tornar-hi quan vulguis.</p></div></div>';
  h+='<p class="sub">'+pl(L.length,'targeta llegida','targetes llegides')+(k?', '+k+(k===1?' de ben apresa':' de ben apreses'):'')+'.</p><input class="cerca" type="search" placeholder="Cerca" aria-label="Cerca" value="'+esc(B.q)+'" oninput="B.q=this.value;filtra()"><div class="chips">'+
    [['','Totes'],['*','Desades'],...Object.entries(TEMES).filter(([k])=>L.some(t=>t.tema===k)||desadesW().some(t=>t.tema===k)).map(([k,v])=>[k,v[0]])].map(([k,n])=>'<button class="'+(B.f===k?'on':'')+'" onclick="B.f=\''+k+'\';document.querySelectorAll(\'.chips button\').forEach(b=>b.classList.toggle(\'on\',b===this));filtra()">'+n+'</button>').join('')+'</div><div id="res"></div></div>';
  return h;
}
function filtra(){const e=$('res');if(!e)return;const q=norm(B.q);
  const vd=t=>t.pid?t.v:S.c[t.id].v;
  const r=[...llegides(),...desadesW()].filter(t=>(!B.f||(B.f==='*'?t.pid||S.f.includes(t.id):t.tema===B.f))&&(!q||norm(t.tit+' '+t.txt+' '+t.mes).includes(q))).sort((a,b)=>vd(b)-vd(a));
  e.innerHTML=r.length?'<div class="card" style="padding:4px 16px">'+r.map(t=>'<button class="li" onclick="'+(t.pid?'mesW('+t.pid+')':'mes(\''+t.id+'\',1)')+'"><i style="'+col(t.tema)+'"></i><span>'+esc(t.tit)+'<small>'+TEMES[t.tema][0]+(t.pid?' · Viquipèdia':'')+'</small></span>'+(t.pid||S.f.includes(t.id)?PUNT:'')+'</button>').join('')+'</div>':'<p class="sub">'+(B.f==='*'&&!q?'Encara no n\'has desat cap.':'No n\'hi ha cap.')+'</p>';
}

/* ============ AJUSTOS ============ */
function posaPref(k,v){S.p[k]=v;
  // refà només les targetes d'avui que encara no has vist
  if(S.dia&&!S.dia.fet){const ja=S.dia.ids.filter(id=>S.c[id]);if(!ja.length&&S.dia.rep.every(r=>r.r==null))S.dia=null;}save();const y=scrollY;render();scrollTo(0,y);}
function vAjustos(){
  const q=noves().filter(t=>pref(t.tema)>0).length;
  return '<div class="pag"><button class="btn" style="border:0;background:none;padding-left:0" onclick="go(\'bib\')">← Biblioteca</button><div class="card"><h2>Temes</h2>'+Object.entries(TEMES).map(([k,v])=>'<div class="pr"><span>'+v[0]+'</span><div class="seg" role="group" aria-label="'+v[0]+'">'+[[3,'Sovint'],[1,'A vegades'],[0,'Mai']].map(([n,t])=>'<button class="'+(pref(k)===n?'on':'')+'" aria-pressed="'+(pref(k)===n)+'" onclick="posaPref(\''+k+'\','+n+')">'+t+'</button>').join('')+'</div></div>').join('')+'</div>'+
    '<div class="card"><h2>Targetes</h2><p class="sub" style="margin:0">'+(q?'En queden '+pl(q,'per llegir','per llegir')+', uns '+pl(Math.ceil(q/PER_DIA),'dia','dies')+'.':'Les has llegit totes.')+' Quan s\'acabin, pots demanar un altre paquet sense perdre res.</p></div>'+
    '<div class="card"><h2>Còpia de seguretat</h2><p class="sub">El progrés es desa només en aquest dispositiu.</p><div class="row"><button class="btn pri" onclick="copia(this)">Desa una còpia</button>'+(conf||!Object.keys(S.c).length&&!desadesW().length?'<label class="btn">Tria el fitxer<input class="sr" type="file" accept=".json,application/json,text/plain" onchange="importa(this)"></label>':'<button class="btn" onclick="conf=true;const y=scrollY;render();scrollTo(0,y)">Importa</button>')+'</div><p class="muted" id="msg" style="margin:10px 0 0">'+(conf?'Importar substitueix el progrés que tens ara.':'')+'</p></div></div>';
}
async function copia(b){
  const d=new Date(),f=new File([JSON.stringify(S)],'cultura-copia-'+d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'.json',{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});b.textContent='Desada ✓';}catch(e){}return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();b.textContent='Desada ✓';
}
async function importa(i){try{const o=JSON.parse(await i.files[0].text());if(!o||!['cultura','espurna'].includes(o.app)||typeof o.c!=='object'||!Array.isArray(o.f))throw 0;
  o.f=o.f.filter(x=>BY[x]);o.app='cultura';o.p=o.p||{};if(o.w)for(const k in o.w)if(!/^\d+$/.test(k)||+k!==o.w[k].pid||!TEMES[o.w[k].tema]||(o.w[k].img&&!/^https:\/\/(thumb|upload)\.wikimedia\.org\//.test(o.w[k].img)))delete o.w[k];o.dia=null;S=o;save();go('bib');}catch(e){$('msg').textContent='Aquest fitxer no és una còpia vàlida de Cultura.';}}

/* ============ INICI ============ */
render();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&route==='avui'&&S.dia&&S.dia.n!==avui()){$('capa').innerHTML='';render();}});
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
