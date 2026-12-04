// Configurações editáveis
const SITE={nome:'CAFÉ QR®',slogan:'Qualidade Registrada',
whatsapp:'5511956946482', // DDI+DDD+número
instagram:'https://instagram.com/',email:'contato@cafeqr.com.br',
maps:'https://www.google.com/maps/search/?api=1&query=Campos+Gerais+MG'};
const PAGES=[['index.html','Início'],['rastreabilidade.html','Rastreabilidade'],['produtor.html','Produtor'],['localizacao.html','Localização'],['loja.html','Loja']];
const wa=t=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
document.addEventListener('DOMContentLoaded',()=>{
const cur=document.body.dataset.page;
document.getElementById('nav').innerHTML=`<nav class="navbar navbar-expand-lg fixed-top"><div class="container">
<a class="brand" href="index.html"><span>${SITE.nome}</span><small>${SITE.slogan}</small></a>
<button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#m" aria-controls="m" aria-expanded="false" aria-label="Abrir menu"><span></span><span></span></button>
<div class="collapse navbar-collapse" id="m"><ul class="navbar-nav mx-auto gap-lg-4">${PAGES.slice(0,4).map(([h,t])=>`<li class="nav-item"><a class="nav-link ${h===cur?'active':''}" href="${h}">${t}</a></li>`).join('')}</ul>
<a class="btn-nav ${cur==='loja.html'?'active':''}" href="loja.html">Comprar café</a></div></div></nav>`;
document.getElementById('foot').innerHTML=`<footer><div class="container"><div class="row g-4 foot-grid">
<div class="col-lg-5"><p class="brand fs-3 mb-1" style="color:var(--ouro);letter-spacing:.2em">${SITE.nome}</p><p class="small text-uppercase" style="letter-spacing:.3em">${SITE.slogan}</p><p class="small" style="max-width:340px;opacity:.8">Origem, transparência e rastreabilidade. Cafés especiais do Sul de Minas Gerais, com a história de cada lote registrada.</p></div>
<div class="col-6 col-lg-3"><h4>Navegação</h4>${PAGES.map(([h,n])=>`<a href="${h}">${n}</a>`).join('')}</div>
<div class="col-6 col-lg-4"><h4>Contato</h4><a href="${wa('Olá! Gostaria de saber mais sobre o Café QR.')}" target="_blank" rel="noopener">WhatsApp</a><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a><a href="mailto:${SITE.email}">${SITE.email}</a><a href="${SITE.maps}" target="_blank" rel="noopener">Campos Gerais - MG</a></div></div>
<div class="copy">© ${new Date().getFullYear()} ${SITE.nome} - Todos os direitos reservados</div></div></footer>`;
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.body.insertAdjacentHTML('beforeend',`<a class="fab fab-wa" href="${wa('Olá! Vim pelo site do Café QR.')}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a><button class="fab fab-top" aria-label="Voltar ao topo">↑</button>`);
const top=document.querySelector('.fab-top'),nv=document.querySelector('.navbar');
top.onclick=()=>scrollTo({top:0});
const onScroll=()=>{const y=scrollY>300;top.classList.toggle('show',y);nv.classList.toggle('scrolled',scrollY>40)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const co=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;co.unobserve(x.target);const el=x.target,to=+el.dataset.to,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=pre+to+suf;return}
const t0=performance.now(),step=t=>{const k=Math.min((t-t0)/1200,1);el.textContent=pre+Math.round(to*k)+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
document.querySelectorAll('.num[data-to]').forEach(el=>co.observe(el));
});
