// Web app extras: notifications, install button, offline, Apple Music.
{
const $=id=>document.getElementById(id);
const PX=window.PX;
const store={get(k,d){try{const v=localStorage.getItem('pxlap.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('pxlap.'+k,JSON.stringify(v))}catch(e){}}};

// ----- buttons under the timer controls -----
const row=document.createElement('div');row.className='row';
row.innerHTML='<button class="sm" id="notify">Notify me when time is up</button><button class="sm" id="install" hidden>Install app</button>';
$('go').parentElement.after(row);

// ----- notifications -----
const canN='Notification' in window,nb=$('notify');
const nLabel=()=>{if(!canN){nb.hidden=true;return}const p=Notification.permission;nb.textContent=p=='granted'?'Notifications on':p=='denied'?'Notifications blocked in browser settings':'Notify me when time is up';nb.disabled=p!='default'};
nLabel();
nb.addEventListener('click',async()=>{try{await Notification.requestPermission()}catch(e){}nLabel()});
function notify(title,body){try{if(!canN||Notification.permission!='granted')return;const o={body,icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'pxlap'};if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(r=>r.showNotification(title,o));else new Notification(title,o)}catch(e){}}
PX.onFinish=(was,log)=>{if(log)notify(was=='focus'?'Laptop built!':'Break is over',was=='focus'?'Your garden grew. Time for a '+PX.bMin+' min break.':'Ready to build another one?')};

// ----- install -----
let dp=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('install').hidden=false});
$('install').addEventListener('click',async()=>{if(!dp)return;dp.prompt();try{await dp.userChoice}catch(e){}dp=null;$('install').hidden=true});
if('serviceWorker' in navigator&&(location.protocol=='https:'||location.hostname=='localhost'||location.hostname=='127.0.0.1'))navigator.serviceWorker.register('sw.js').catch(()=>{});

// ----- Apple Music -----
const sec=document.createElement('section');sec.className='band';sec.style.paddingTop='0';
sec.innerHTML=`<div class="wrap music">
  <div>
    <h2>Focus music</h2>
    <p>Paste an Apple Music playlist, album or station link. It plays right here, full songs when you're signed in to Apple Music in this browser.</p>
    <label for="ml">Apple Music link</label>
    <input id="ml" type="url" placeholder="https://music.apple.com/us/playlist/...">
    <div class="err" id="merr" aria-live="polite"></div>
    <label class="chk"><input type="checkbox" id="mauto"> Also open it in Apple Music when I press Start</label>
    <div class="row" style="margin-top:8px"><a class="btn" id="mopen" target="_blank" rel="noopener" hidden>Open in Apple Music</a></div>
  </div>
  <div class="player" id="player"></div>
</div>`;
$('partsBand').before(sec);
const PH='<div class="ph">Your playlist will show up here.<br>In Apple Music, use Share &gt; Copy Link on any playlist.</div>';
const ml=$('ml'),mauto=$('mauto');
function musicUrl(v){try{const u=new URL(v.trim());if(u.hostname!='music.apple.com')return null;if(!/\/(playlist|album|station|song|curator)\//.test(u.pathname))return null;return u}catch(e){return null}}
function music(){
  const v=ml.value.trim(),u=musicUrl(v),pl=$('player'),op=$('mopen');
  $('merr').textContent=v&&!u?"That doesn't look like an Apple Music link. It should start with https://music.apple.com/":'';
  op.hidden=!u;
  if(!u){if(!v||!pl.querySelector('iframe'))pl.innerHTML=PH;return}
  op.href=u.href;
  const src='https://embed.music.apple.com'+u.pathname+u.search,f=pl.querySelector('iframe');
  if(f&&f.src==src)return;
  pl.innerHTML='';const i=document.createElement('iframe');
  i.setAttribute('allow','autoplay *; encrypted-media *; fullscreen *; clipboard-write');
  i.setAttribute('sandbox','allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation');
  i.title='Apple Music player';i.src=src;pl.appendChild(i);
}
ml.value=store.get('music','');mauto.checked=store.get('mauto',false);music();
const save=()=>{store.set('music',ml.value.trim());music()};
ml.addEventListener('change',save);ml.addEventListener('paste',()=>setTimeout(save,0));
mauto.addEventListener('change',()=>store.set('mauto',mauto.checked));
$('go').addEventListener('click',()=>{const S=PX.S;if(S.run&&S.mode=='focus'&&S.total-S.left<1500&&mauto.checked){const u=musicUrl(ml.value);if(u)window.open(u.href,'_blank','noopener')}});
}
