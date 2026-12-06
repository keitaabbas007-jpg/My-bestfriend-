const S=[
{i:"💌",t:"Déclaration",h:"Pour toi",b:"Fatoumata, tu es le genre d’amie qu’on ne rencontre qu’une fois dans une vie. Avec toi, même les jours gris prennent des couleurs, et les soucis deviennent plus légers."},
{i:"🌸",t:"Poème",h:"Ton sourire",b:"Ton sourire est un soleil\nQui se lève sans réveil,\nIl chasse toutes mes peurs\nEt remplit mon cœur de douceur."},
{i:"🤝",t:"Merci",h:"Merci d’être là",b:"Merci d’être là dans les rires comme dans les larmes, de m’écouter sans juger, de me comprendre sans que j’aie besoin de parler. Tu es mon refuge."},
{i:"✨",t:"Poème",h:"Mon plus beau hasard",b:"Il est des gens rares et doux\nQue le destin glisse chez nous ;\nToi, tu es mon plus beau hasard,\nMon étoile, mon rendez-vous.\nEt je te garde pour toujours."},
{i:"👑",t:"Admiration",h:"Ce que j’admire",b:"Ta force, ta bonté, ta façon de rendre tout le monde important. Tu es une reine, Fatoumata, et tu ne le sais même pas toujours."},
{i:"🌺",t:"Poème",h:"Fatoumata",b:"Fatoumata, un nom qui chante,\nUn cœur grand, une âme brillante ;\nPartout où tu poses tes pas,\nLa joie se met à danser pour toi."},
{i:"🫶",t:"Promesse",h:"Je te promets",b:"De toujours être là. De rire avec toi jusqu’à en pleurer. De te soutenir quand tout semble difficile. Et de te rappeler combien tu comptes."},
{i:"🎬",t:"Vidéo",h:"Une vidéo pour toi",b:"",v:1},
{i:"💖",t:"Surprise finale",h:"Ma sœur de cœur",b:"Si l’amitié avait un visage, ce serait le tien. Je t’aime fort, Fatoumata. Ne l’oublie jamais. 💛"}
];
const $=id=>document.getElementById(id);
let opened=new Set();
// cœurs flottants
for(let k=0;k<14;k++){const s=document.createElement('span');s.textContent=['💛','💗','✨','🌸'][k%4];s.style.left=Math.random()*100+'%';s.style.fontSize=(14+Math.random()*22)+'px';s.style.animationDuration=(8+Math.random()*10)+'s';s.style.animationDelay=(-Math.random()*12)+'s';$('hearts').appendChild(s)}
// grille
S.forEach((s,n)=>{const b=document.createElement('button');b.className='box';b.dataset.n=n+1;b.style.setProperty('--h',(n*43+300)%360);b.style.animationDelay=(n*.08)+'s';b.innerHTML=s.i+'<small>'+s.t+'</small>';b.onclick=()=>show(n,b);$('grid').appendChild(b)});
function upd(){$('count').textContent=opened.size<S.length?opened.size+' / '+S.length+' surprises ouvertes':'Tu les as toutes ouvertes ! 🎉';if(opened.size===S.length){$('final').style.display='block';[0,400,800,1200].forEach(t=>setTimeout(burst,t))}}
function show(n,b){const s=S[n];$('card').innerHTML='<div class="ico">'+s.i+'</div><div class="tag">'+s.t+'</div><h2></h2><p></p><button class="btn" id="ok">Merci 💛</button>';
$('card').querySelector('h2').textContent=s.h;$('card').querySelector('p').textContent=s.b;if(s.v){const v=document.createElement('video');v.src='video.mp4';v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');$('card').querySelector('p').replaceWith(v)}
$('modal').classList.add('show');opened.add(n);b.classList.add('open');$('ok').onclick=close;upd();burst()}
function close(){const vv=$('card').querySelector('video');if(vv)vv.pause();$('modal').classList.remove('show');if(opened.size===S.length)$('final').scrollIntoView({behavior:'smooth'})}
$('modal').onclick=e=>{if(e.target===$('modal'))close()};
function burst(){for(let k=0;k<12;k++){const s=document.createElement('span');s.textContent='💛';s.style.cssText='position:fixed;z-index:9;pointer-events:none;font-size:22px;left:'+(30+Math.random()*40)+'%;top:55%;transition:all 1.2s ease-out;opacity:1';document.body.appendChild(s);requestAnimationFrame(()=>{s.style.transform='translate('+((Math.random()-.5)*200)+'px,'+(-150-Math.random()*200)+'px)';s.style.opacity=0});setTimeout(()=>s.remove(),1300)}}
$('start').onclick=()=>{$('intro').style.display='none';$('main').style.display='block';$('grid').style.display='grid';upd();burst()};
const nm=document.getElementById('nm');[...'Fatoumata'].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c;s.setAttribute('aria-hidden','true');s.style.animationDelay=(i*.1)+'s,'+(i*.1+1)+'s';nm.appendChild(s)});
const st=document.createElement('div');st.className='stars';for(let k=0;k<45;k++){const d=document.createElement('i');d.style.left=Math.random()*100+'%';d.style.top=Math.random()*100+'%';d.style.animationDelay=(Math.random()*3)+'s';d.style.opacity=.3+Math.random()*.7;st.appendChild(d)}document.body.appendChild(st);
function sp(x,y){const e=document.createElement('i');e.className='sp';e.textContent=['✦','✧','♥','✨'][Math.random()*4|0];e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--dx',(Math.random()*70-35)+'px');document.body.appendChild(e);setTimeout(()=>e.remove(),900)}
let lt=0;addEventListener('pointermove',e=>{const t=Date.now();if(t-lt>55){lt=t;sp(e.clientX,e.clientY)}});addEventListener('pointerdown',e=>{for(let k=0;k<6;k++)sp(e.clientX,e.clientY)});