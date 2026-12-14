// Leitor de QR Code pela câmera do celular.
// Uso: qualquer link/botão com o atributo data-scan abre a câmera.
// Se a câmera não abrir (sem permissão, navegador antigo, sem HTTPS), o campo de código serial continua disponível.
(()=>{
const JSQR='https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'; // usado quando o navegador não tem BarcodeDetector (ex.: iPhone)
let el,modal,video,canvas,ctx,stream,timer,detector;

const msg=t=>{el.querySelector('.scan-msg').textContent=t};

// Aceita o link completo do QR (…/lote.html?id=2027-001) ou só o código (2027-001).
// Só extrai o código: nunca abre endereços de outros sites.
function codeFrom(t){
  t=String(t).trim();
  try{const id=new URL(t).searchParams.get('id');return id&&/^[\w.-]{1,40}$/.test(id)?id:''}catch(e){}
  return /^[\w.-]{1,40}$/.test(t)?t:'';
}
const go=c=>{location.href='lote.html?id='+encodeURIComponent(c)};

function stop(){
  clearTimeout(timer);
  if(stream)stream.getTracks().forEach(t=>t.stop());
  stream=null;if(video)video.srcObject=null;
}

async function prepare(){
  if('BarcodeDetector' in window){
    try{detector=new BarcodeDetector({formats:['qr_code']});return true}catch(e){detector=null}
  }
  if(window.jsQR)return true;
  try{
    await new Promise((ok,no)=>{const s=document.createElement('script');s.src=JSQR;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
    return true;
  }catch(e){return false}
}

async function tick(){
  if(!stream)return;
  if(video.readyState>=2&&video.videoWidth){
    let text='';
    try{
      if(detector){const r=await detector.detect(video);text=(r[0]&&r[0].rawValue)||''}
      else{
        const k=Math.min(1,640/video.videoWidth);
        canvas.width=Math.round(video.videoWidth*k);canvas.height=Math.round(video.videoHeight*k);
        ctx.drawImage(video,0,0,canvas.width,canvas.height);
        const d=ctx.getImageData(0,0,canvas.width,canvas.height),r=jsQR(d.data,d.width,d.height,{inversionAttempts:'dontInvert'});
        text=r?r.data:'';
      }
    }catch(e){}
    if(text){
      const c=codeFrom(text);
      if(c){stop();msg('Lote encontrado! Abrindo…');go(c);return}
      msg('QR Code não reconhecido. Tente outro ou digite o código abaixo.');
    }
  }
  timer=setTimeout(tick,150);
}

async function start(){
  msg('Abrindo a câmera…');
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    msg('Este navegador não permite abrir a câmera aqui. Digite o código abaixo.');return;
  }
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
  }catch(e){
    msg(e&&e.name==='NotAllowedError'?'Permissão da câmera negada. Libere o acesso no navegador ou digite o código abaixo.':'Não foi possível abrir a câmera. Digite o código abaixo.');
    return;
  }
  if(!el.classList.contains('show')){stop();return} // fechou a janela enquanto pedia permissão
  video.srcObject=stream;
  try{await video.play()}catch(e){}
  if(!await prepare()){msg('Não foi possível carregar o leitor. Digite o código abaixo.');stop();return}
  msg('Aponte a câmera para o QR Code da embalagem.');
  tick();
}

function build(){
  document.head.insertAdjacentHTML('beforeend',`<style>
.scan-box{background:var(--preto);color:var(--bege);border:1px solid var(--ouro);border-radius:.5rem}
.scan-view{position:relative;aspect-ratio:1/1;background:#000;border-radius:.5rem;overflow:hidden}
.scan-view video{width:100%;height:100%;object-fit:cover}
.scan-frame{position:absolute;inset:18%;border:2px solid var(--ouro);border-radius:.75rem;box-shadow:0 0 0 999px rgba(0,0,0,.45);pointer-events:none}
.scan-msg{margin:1rem 0 0;text-align:center;font-size:.9rem;min-height:2.6em}
.scan-box hr{border-color:rgba(176,141,87,.5);opacity:1}
</style>`);
  document.body.insertAdjacentHTML('beforeend',`<div class="modal fade" id="scan" tabindex="-1" aria-labelledby="scan-t" aria-hidden="true"><div class="modal-dialog modal-dialog-centered"><div class="modal-content scan-box">
<div class="modal-header border-0"><h2 class="h5 mb-0" id="scan-t">Ler QR Code</h2><button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Fechar"></button></div>
<div class="modal-body pt-0"><div class="scan-view"><video playsinline muted></video><i class="scan-frame"></i></div>
<p class="scan-msg" role="status" aria-live="polite"></p><hr>
<form class="scan-form"><label for="scan-code" class="small mb-2">Ou digite o código da embalagem</label><div class="input-group"><input id="scan-code" class="form-control" placeholder="2027-001" autocomplete="off" required><button class="btn btn-ouro">Consultar</button></div></form></div>
</div></div></div>`);
  el=document.getElementById('scan');video=el.querySelector('video');
  canvas=document.createElement('canvas');ctx=canvas.getContext('2d',{willReadFrequently:true});
  modal=new bootstrap.Modal(el);
  el.addEventListener('shown.bs.modal',start);
  el.addEventListener('hidden.bs.modal',stop);
  el.querySelector('.scan-form').addEventListener('submit',e=>{
    e.preventDefault();const v=el.querySelector('#scan-code').value.trim();if(v){stop();go(v)}
  });
}

document.addEventListener('click',e=>{
  const a=e.target.closest('[data-scan]');
  if(!a||typeof bootstrap==='undefined')return; // sem JS/Bootstrap, o link normal (rastreabilidade.html) continua funcionando
  e.preventDefault();
  if(!el)build();
  modal.show();
});
})();
