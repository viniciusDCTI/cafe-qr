// Cada lote = uma entrada. O QR da embalagem aponta para lote.html?id=CODIGO
const LOTES={
'2027-001':{fazenda:'Sítio Barreiro e Paiol Velho',variedade:'Bourbon',colheita:'Junho 2027',secagem:'MVG Estática',sca:84,
perfil:['Chocolate','Caramelo','Castanhas'],lat:-21.2358,lng:-45.7578,
fotos:['img/colheita.svg','img/secagem.svg','img/beneficiamento.svg','img/torra.svg']}
};
document.addEventListener('DOMContentLoaded',()=>{
const box=document.getElementById('lote');
if(box){
const id=new URLSearchParams(location.search).get('id'),l=LOTES[id];
if(!l){box.innerHTML='<div class="text-center py-5"><h2 class="h3">Lote não encontrado</h2><p>Confira o código impresso na embalagem.</p><a class="btn btn-ouro" href="rastreabilidade.html">Consultar outro lote</a></div>';return}
document.getElementById('lote-id').textContent='Lote '+id;document.title='Lote '+id+' | CAFÉ QR®';
const specs=[['Fazenda',l.fazenda],['Variedade',l.variedade],['Colheita',l.colheita],['Secagem',l.secagem],['Nota SCA',l.sca+' pontos'],['GPS',l.lat+', '+l.lng]];
const jorn=[['Colheita manual',l.colheita],['Secagem',l.secagem],['Beneficiamento','Preparação cuidadosa do lote'],['Torra especial','Desenvolvida para o perfil do lote'],['Embalagem com QR Code','Código exclusivo '+id]];
box.innerHTML=`<div class="row g-4 mb-5">${specs.map(([k,v])=>`<div class="col-6 col-lg-4 reveal"><div class="spec"><small>${k}</small><b>${v}</b></div></div>`).join('')}</div>
<div class="row g-5 mb-5"><div class="col-lg-6 reveal"><p class="kicker">Perfil sensorial</p><h2 class="h3">Na xícara</h2><div class="rule"></div><div>${l.perfil.map(p=>`<span class="chip">${p}</span>`).join('')}</div>
<p class="kicker mt-5">A jornada do lote</p><ul class="tl mt-3">${jorn.map(([a,b])=>`<li><b>${a}</b><span class="text-secondary">${b}</span></li>`).join('')}</ul></div>
<div class="col-lg-6 reveal"><p class="kicker">Galeria da fazenda</p><div class="row g-3">${l.fotos.map((f,i)=>`<div class="col-6"><button class="gal" data-src="${f}" aria-label="Ampliar foto ${i+1}"><img src="${f}" alt="Foto ${i+1} do lote ${id}" loading="lazy"></button></div>`).join('')}</div></div></div>
<div class="reveal mb-5"><p class="kicker">Localização</p><iframe class="map" title="Mapa do lote" loading="lazy" src="https://www.google.com/maps?q=${l.lat},${l.lng}&z=14&output=embed"></iframe></div>
<div class="text-center reveal"><button class="btn btn-ouro m-1" id="share">Compartilhar lote</button><button class="btn btn-outline-dark m-1" id="copy">Copiar link</button><a class="btn btn-outline-dark m-1" href="${wa('Olá! Quero pedir o café do lote '+id)}" target="_blank" rel="noopener">Pedir este café</a></div>`;
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
box.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const lb=document.getElementById('lb'),m=new bootstrap.Modal(lb),im=document.getElementById('lb-img');
box.querySelectorAll('.gal').forEach(b=>b.onclick=()=>{im.src=b.dataset.src;m.show()});
const sh=document.getElementById('share'),cp=document.getElementById('copy');
sh.onclick=async()=>{const d={title:'Café QR - Lote '+id,text:'Veja a origem deste café.',url:location.href};try{navigator.share?await navigator.share(d):cp.click()}catch(e){}};
cp.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);cp.textContent='Link copiado ✓'}catch(e){cp.textContent='Copie pela barra de endereço'}setTimeout(()=>cp.textContent='Copiar link',2000)};
}
const f=document.getElementById('busca');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const v=f.codigo.value.trim();if(v)location.href='lote.html?id='+encodeURIComponent(v)});
});
