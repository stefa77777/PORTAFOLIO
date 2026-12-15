const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));

const projects=[
 {t:'Trendy Shop',d:'Tienda de moda en línea (e-commerce) creada en equipo durante el hackathon de Generation Colombia, integrantes 5 personas. Implementamos Bootstrap 5, LocalStorage para el carrito de compras, trabajamos por ramas con Git, Trello para la asignación de tareas y fue un éxito total.',tags:['web','equipo'],stack:['HTML','CSS','JavaScript'],code:'https://github.com/argie-fullstack-java-generation-ch14/trendy-shop',demo:'https://argie-fullstack-java-generation-ch14.github.io/trendy-shop/'},
 {t:'Agenda telefónica',d:'Aplicación en Java para gestionar contactos, desarrollada en equipo en un hackathon, para uso del backend con spring boot, usamos la interfaz de usuario de React, tuvimos la oportunidad de trabajar en Git por ramas solo 3 integrantes, muy enriquecedor experiencia de muchos aprendizajes tecnicos y habilidades blandas.',tags:['java','equipo'],stack:['Java','Spring'],code:'https://github.com/Scardon14/hackaton2-agenda-telefonica'},
 {t:'TechnoPet | E-commerce para mascotas',d:'Desarrollé en equipo una plataforma Full Stack con Java 21, Spring Boot, APIs REST, JWT, JPA y MySQL, integrando frontend con JavaScript y Bootstrap. Incluye catálogo, carrito de compras, control de inventario y panel administrativo con un despliegue con Docker, Northflank y Cloudflare',tags:['web','java','fullstack','e-commerce','equipo','despliegue'],stack:['Java 21','Spring Boot 4','Spring Security','JWT','MySQL','JavaScript','HTML5','CSS3','Bootstrap 5'],code:'https://github.com/devdavco/TechnoPet',demo:'https://technopet.cloudflare-bubbling537.workers.dev/'},
 {t:'Planificador de tareas diarias',d:'Aplicación web para organizar las tareas del hogar: asigna tareas a cada persona con fecha de entrega y estado (por hacer, en proceso, revisión, hecho), con un panel individual por persona y un asistente que muestra un consejo del día.',tags:['web'],stack:['HTML','CSS','JavaScript'],code:'https://github.com/stefa77777/planificador-de-tares',demo:'https://stefa77777.github.io/planificador-de-tares/'},
 {t:'GPS-PET',d:'Proyecto relacionado con la localización de mascotas: Sitio web para el cuidado de mascotas con un simulador de rastreo GPS en vivo: muestra geocercas de zona segura, alertas de salida, reporte de extravío para la comunidad y una ficha digital con código QR.',tags:['web'],stack:[],code:'https://github.com/stefa77777/GPS-PET',demo:'https://stefa77777.github.io/GPS-PET/'}
];
const grid=$('#grid');
grid.innerHTML=projects.map(p=>{
const m=p.code&&p.code.match(/github\.com\/([^/]+\/[^/]+)/);
const prev=p.demo
  ?`<a class="preview live" href="${p.demo}" target="_blank" rel="noopener" aria-label="Abrir demo de ${p.t}" data-src="${p.demo}"><span class="badge"><i></i>En vivo</span></a>`
  :m?`<a class="preview" href="${p.code}" target="_blank" rel="noopener" aria-label="Ver repositorio de ${p.t}"><img loading="lazy" src="https://opengraph.githubassets.com/1/${m[1]}" alt="Vista previa del repositorio ${p.t}"></a>`
  :`<div class="preview ph" aria-hidden="true">&lt;/&gt;</div>`;
return `<article class="card" data-tags="${p.tags.join(' ')}">${prev}<h3>${p.t}</h3><p>${p.d}</p>
<div class="tags">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div>
<div class="links">${p.code?`<a href="${p.code}" target="_blank" rel="noopener">💻 Código</a>`:''}${p.demo?`<a href="${p.demo}" target="_blank" rel="noopener">🌐 Demo</a>`:''}</div></article>`}).join('');

const fit=a=>{const f=a.querySelector('iframe');if(f&&a.clientWidth)f.style.transform=`scale(${a.clientWidth/1280})`};
const fitObs=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
const lo=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;lo.unobserve(e.target);
  const f=document.createElement('iframe');
  f.src=e.target.dataset.src;f.title='Vista en vivo del proyecto';f.tabIndex=-1;
  f.setAttribute('sandbox','allow-scripts allow-same-origin');f.setAttribute('referrerpolicy','no-referrer');
  f.onload=()=>e.target.classList.add('ready');
  e.target.prepend(f);fit(e.target);fitObs.observe(e.target);
}),{rootMargin:'250px'});
$$('.preview.live').forEach(a=>lo.observe(a));
$$('#filters button').forEach(b=>b.onclick=()=>{
  $$('#filters button').forEach(x=>x.classList.toggle('active',x===b));
  $$('.card').forEach(c=>c.style.display=(b.dataset.f==='all'||c.dataset.tags.includes(b.dataset.f))?'':'none');
});

$$('.card').forEach(c=>{
  c.addEventListener('pointermove',e=>{
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.transform=`rotateY(${(x-.5)*10}deg) rotateX(${(.5-y)*10}deg) translateY(-4px)`;
    c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
  });
  c.addEventListener('pointerleave',()=>c.style.transform='');
});

const words=['Full-Stack','Java','Backend','Frontend','de soluciones reales'];let wi=0,ci=0,del=false;
(function type(){
  const w=words[wi];$('#typed').textContent=w.slice(0,ci);
  if(!del&&ci===w.length){del=true;return setTimeout(type,1400)}
  if(del&&ci===0){del=false;wi=(wi+1)%words.length}
  ci+=del?-1:1;setTimeout(type,del?45:90);
})();

const pupils=$$('.pupil'),glow=$('#glow');
addEventListener('pointermove',e=>{
  glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';
  const r=$('#avatar').getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(6,d/40);
  pupils.forEach(p=>p.style.transform=`translate(${dx/d*k}px,${dy/d*k}px)`);
});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);
  const n=+e.target.dataset.count;let i=0;const t=setInterval(()=>{e.target.textContent=++i;if(i>=n)clearInterval(t)},900/n)}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));
addEventListener('scroll',()=>{
  const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  $('#toTop').classList.toggle('show',h.scrollTop>600);
},{passive:true});
$('#toTop').onclick=()=>scrollTo({top:0});
