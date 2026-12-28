"use strict";
/* ============ EXPLORA SENSE LÍMIT ============
   Articles de la Viquipèdia en català, dels temes que tens activats. Primer els de qualitat o fonamentals;
   quan d'un tema s'acaben, qualsevol article llarg i amb imatge. */
const TW={mus:'music',cin:'films',his:'history',esp:'sports',geo:'geographical|earth-and-environment',bio:'biology|medicine-and-health',art:'visual-arts|architecture',lle:'literature|books',fil:'philosophy-and-religion',eco:'business-and-economics',mon:'politics-and-government|society'};
const BONS=' incategory:"Llista d\'articles de qualitat|1.000 articles fonamentals|Llista d\'articles bons"';
let EX=null;
const APIW='https://ca.wikipedia.org/w/api.php?origin=*&format=json&formatversion=2&action=query';
function neteja(s){ // treu pronúncies i parèntesis buits de l'inici dels articles
  return s.replace(/\([^()]*(?:pronúncia|pronunciat|AFI|escolteu|\?|\/)[^()]*\)/g,'').replace(/\(\s*[;,]?\s*/g,'(').replace(/\(\)/g,'').replace(/\[[^\]]*\]/g,'').replace(/[ \t\u00a0]+/g,' ').replace(/ ([,.;])/g,'$1').trim();
}
function talla(s,n){ // frases senceres fins a n caràcters
  const f=s.match(/.+?(?:[.!?…](?=\s+[A-ZÀ-Ý«"'])|$)/gs)||[s];let o='';for(const x of f){if(o&&(o+x).length>n)break;o+=x;if(o.length>n)break;}
  o=o.trim();return o.length>n+90?o.slice(0,n).replace(/\s+\S*$/,'')+'…':o;
}
async function busca(tema,qualitat){
  const q='articletopic:'+TW[tema]+(qualitat?BONS:'');
  const r=await fetch(APIW+'&generator=search&gsrnamespace=0&gsrsort=random&gsrlimit=20&gsrsearch='+encodeURIComponent(q)+'&prop=pageimages|extracts|info&piprop=thumbnail|name&pithumbsize=960&pilicense=free&pilimit=20&exintro=1&explaintext=1&exlimit=20',{signal:EX.ctl.signal});
  if(!r.ok)throw 0;const j=await r.json();if(j.error)throw 0;
  return ((j.query&&j.query.pages)||[]).map(p=>{const e=neteja(p.extract||'').replace(/\n+/g,'\n'),un=e.replace(/\n/g,' '),txt=talla(un,300);
    return {pid:p.pageid,tema,tit:p.title.replace(/ \([^)]*\)$/,''),art:p.title,txt,mes:un.slice(txt.length).trim()?talla(un.slice(txt.endsWith('…')?0:txt.length).trim(),900):'',img:p.thumbnail&&p.thumbnail.source.split('?')[0],nom:p.pageimage,llarg:p.length};
  }).filter(x=>x.txt.length>110&&x.img&&/^https:\/\/(thumb|upload)\.wikimedia\.org\//.test(x.img)&&!/^(Llista|Annex)/.test(x.art)&&!vistsW().has(x.pid)&&(qualitat||x.llarg>9000));
}
const vistsW=()=>EX.vists||(EX.vists=new Set(S.vw||[]));
function temaAtzar(){const ks=Object.keys(TEMES).filter(k=>pref(k)>0&&k!==EX.ult),t=ks.length?ks:Object.keys(TEMES);let r=Math.random()*t.reduce((a,k)=>a+(pref(k)||1),0);for(const k of t){r-=pref(k)||1;if(r<0)return k;}return t[0];}
async function carrega(){
  if(!EX||EX.ocupat)return;EX.ocupat=true;const e=EX;$('exm').innerHTML='<p>Buscant…</p>';
  let n=0,primer=null;const espera=()=>{const F=$('exf');return Math.abs(F.scrollTop-$('fi-ex').offsetTop)<F.clientHeight/2;};
  try{
    for(let v=0;v<14&&n<4;v++){
      const k=temaAtzar();e.ult=k;let c=e.cua[k]||(e.cua[k]=[]);
      if(!c.length){c.push(...await busca(k,!e.gastat[k]));if(e!==EX)return;if(!c.length)e.gastat[k]=true;}
      const x=c.shift();if(!x||vistsW().has(x.pid))continue;vistsW().add(x.pid);e.per[x.pid]=x;n++;e.n++;
      const s=document.createElement('div');s.innerHTML=targetaW(x)+(e.n%10===0?pausa(e.n):'');const hi=espera();while(s.firstChild){const el=s.firstChild;$('fi-ex').before(el);if(el.nodeType===1)obs.observe(el);}if(!primer)primer=$('exf').querySelector('[data-w="'+x.pid+'"]');if(hi)$('exf').scrollTop=primer.offsetTop;
    }
    $('exm').innerHTML=n?'<p>Llisca per continuar.</p>':'<h2>No en trobo més</h2><p>Prova d\'activar més temes als ajustos.</p>';
  }catch(_){if(e!==EX)return;$('exm').innerHTML='<h2>Sense connexió</h2><p>Aquest mode necessita internet. Les 5 targetes del dia funcionen sempre.</p><button class="b p" style="align-self:flex-start;margin-top:18px" onclick="EX.ocupat=false;carrega()">Torna-ho a provar</button>';}
  e.ocupat=false;
}
const targetaW=x=>'<section class="t" data-k="c" data-w="'+x.pid+'" style="'+col(x.tema)+'">'+figura('',x.tema,x.img)+'<div class="tema">'+TEMES[x.tema][0]+' · Viquipèdia</div><div class="mig"><h2>'+esc(x.tit)+'</h2><p>'+esc(x.txt)+'</p></div><div class="accio"><button class="b p" onclick="mesW('+x.pid+')">Més</button><span class="esp"></span><button class="b r d-w'+x.pid+(S.w&&S.w[x.pid]?' on':'')+'" aria-label="Desa" aria-pressed="'+!!(S.w&&S.w[x.pid])+'" onclick="desaW('+x.pid+')">'+PUNT+'</button></div></section>';
const pausa=n=>'<section class="t" style="--tb:#efe0bf;--ti:#38291a"><div class="mig"><h2>'+n+' targetes</h2><p>Bon moment per parar, o llisca si en vols més.</p></div><div class="accio"><button class="b p" onclick="go(\'avui\')">Ho deixo aquí</button></div></section>';
function vExplora(){return '<button class="surt" onclick="go(\'avui\')">Surt</button><div class="feed" id="exf" tabindex="0"><section class="t" id="fi-ex" style="'+col('esp')+'"><div class="mig" id="exm"></div></section></div>';}
function iniciaExplora(){
  EX={cua:{},gastat:{},per:{},n:0,ctl:new AbortController()};const f=$('exf');
  obs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||!EX)return;const s=[...f.children],i=s.indexOf(e.target),w=+e.target.dataset.w;
    if(w){S.vw=S.vw||[];if(!S.vw.includes(w)){S.vw.push(w);if(S.vw.length>4000)S.vw=S.vw.slice(-4000);save();}}
    if(i>=s.length-3)carrega();}),{root:f,threshold:.6});
  carrega().then(()=>{if(EX&&$('fi-ex'))obs.observe($('fi-ex'));});
}
function paraExplora(){if(EX)EX.ctl.abort();EX=null;}
const trobaW=pid=>(EX&&EX.per[pid])||(S.w&&S.w[pid]);
function desaW(pid){S.w=S.w||{};if(S.w[pid])delete S.w[pid];else S.w[pid]=Object.assign({},trobaW(pid),{v:avui()});save();const si=!!S.w[pid];document.querySelectorAll('.d-w'+pid).forEach(b=>{b.classList.toggle('on',si);b.setAttribute('aria-pressed',si);});}
let WM=null;
function mesW(pid){
  const x=WM=trobaW(pid);if(!x)return;
  $('capa').innerHTML='<div class="sheet" onclick="if(event.target===this)$(\'capa\').innerHTML=\'\'"><div role="dialog" aria-label="'+esc(x.tit)+'"><div class="tema">'+TEMES[x.tema][0]+' · Viquipèdia</div>'+(route==='explora'?'':figura('',x.tema,x.img))+'<h2>'+esc(x.tit)+'</h2>'+(route==='explora'&&x.mes?'':'<p>'+esc(x.txt)+'</p>')+(x.mes?'<p>'+esc(x.mes)+'</p>':'')+
    '<a class="link" target="_blank" rel="noopener" href="'+esc(wiki('ca',x.art))+'">Llegeix l\'article sencer</a><a class="link" target="_blank" rel="noopener" href="'+IA+'" onclick="copiaW()">Aprofundeix-hi amb la IA</a><p class="muted" style="margin:6px 0 0">Text de la Viquipèdia, CC BY-SA 4.0. <span id="cred"></span></p>'+
    '<div class="row" style="margin-top:14px"><button class="btn pri" onclick="$(\'capa\').innerHTML=\'\'">Tanca</button><button class="btn" onclick="desaW('+pid+');this.textContent=S.w['+pid+']?\'Treu de desades\':\'Desa\';if(route===\'bib\')filtra()">'+(S.w&&S.w[pid]?'Treu de desades':'Desa')+'</button></div></div></div>';
  if(x.nom)credit(x.nom);
}
function copiaW(){try{navigator.clipboard.writeText('Explica\'m més sobre: '+WM.tit).catch(()=>{});}catch(e){}}
/* Autor i llicència de la foto, tal com els demana Wikimedia Commons */
async function credit(nom){
  const url='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(nom.replace(/ /g,'_')),posa=t=>{const e=$('cred');if(e)e.innerHTML='Foto: '+esc(t)+' · <a target="_blank" rel="noopener" href="'+esc(url)+'">Wikimedia Commons</a>';};
  posa('autor i llicència a');
  try{const j=await (await fetch('https://commons.wikimedia.org/w/api.php?origin=*&format=json&formatversion=2&action=query&prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist|LicenseShortName&titles='+encodeURIComponent('File:'+nom))).json();
    const m=j.query.pages[0].imageinfo[0].extmetadata,d=new DOMParser().parseFromString((m.Artist&&m.Artist.value)||'','text/html');d.querySelectorAll('[style*="display"]').forEach(e=>e.remove());
    const au=d.body.textContent.replace(/\s+/g,' ').trim().slice(0,90),li=(m.LicenseShortName&&m.LicenseShortName.value||'').replace('Public domain','domini públic');posa([/unknown/i.test(au)?'autor desconegut':au,li].filter(Boolean).join(', '));
  }catch(e){}
}
