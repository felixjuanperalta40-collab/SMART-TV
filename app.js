(() => {
 const channels = window.TV_CHANNELS || [];
 const $ = id => document.getElementById(id);
 const list=$('channelList'), video=$('video'), embed=$('embed'), overlay=$('playerOverlay');
 let selected=null, hls=null, filter='Todos', query='', favorites=JSON.parse(localStorage.getItem('etv-favs')||'[]');
 const safeUrl = (value, kind) => { try { const u=new URL(value); return u.protocol==='https:' && (kind!=='stream' || /\.m3u8($|\?)/i.test(u.pathname+u.search)) ? u.href : ''; } catch { return ''; } };
 function destroyPlayback(){ if(hls){hls.destroy();hls=null;} video.pause();video.removeAttribute('src');video.load();embed.src='about:blank';embed.hidden=true;video.hidden=false; }
 function status(title,msg,retry=false){$('playerStatus').textContent=title;$('playerMessage').textContent=msg;$('retryBtn').hidden=!retry;}
 function failMessage(ch, message){overlay.hidden=false;overlay.innerHTML=`<div class="tv-icon">!</div><h2>Señal no disponible dentro de la app</h2><p>${message}</p><p class="overlay-sub">La página oficial puede tener protección contra inserción o requerir autenticación. No se abrirá fuera de ECUADOR TV MAX.</p>`;status('No se pudo iniciar la reproducción', 'Fuente oficial pendiente de habilitación interna.', true);$('sourceLabel').textContent='FUENTE NO INSERTABLE';}
 function playChannel(ch){
   selected=ch; destroyPlayback();
   $('playingName').textContent=ch.name; $('channelTitle').textContent=ch.name;
   $('channelDescription').textContent=ch.description; $('favoriteBtn').disabled=false;
   $('favoriteBtn').textContent=favorites.includes(ch.id)?'★ Guardado':'☆ Guardar';
   $('sourceLabel').textContent=ch.sourceType || 'REPRODUCTOR INTERNO';
   overlay.hidden=true; status('Conectando…','Preparando la fuente configurada.');
   const urls=[ch.streamUrl,...(ch.fallbackUrls||[])].filter(Boolean).filter(u=>safeUrl(u,'stream'));
   const frame=safeUrl(ch.embedUrl,'embed');
   if(urls.length){
     let index=0;
     const attempt=()=>{
       if(!selected || selected.id!==ch.id) return;
       if(hls){hls.destroy();hls=null;}
       video.pause(); video.removeAttribute('src'); video.load();
       const url=urls[index]; $('sourceLabel').textContent='HLS · FUENTE '+(index+1)+'/'+urls.length;
       status('Cargando señal HLS','Si la fuente está disponible, aparecerá en este reproductor.');
       if(window.Hls && Hls.isSupported()){
         hls=new Hls({enableWorker:true,lowLatencyMode:true,backBufferLength:30,manifestLoadingTimeOut:15000,levelLoadingTimeOut:15000,fragLoadingTimeOut:20000});
         hls.loadSource(url); hls.attachMedia(video);
         hls.on(Hls.Events.MANIFEST_PARSED,()=>video.play().then(()=>status('Reproduciendo','Señal HLS dentro de ECUADOR TV MAX.')).catch(()=>status('Listo para reproducir','Toca el botón de reproducción del video.')));
         hls.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal){hls.destroy();hls=null;if(index<urls.length-1){index++;attempt();}else failMessage(ch,'La lista HLS no respondió o el servidor bloqueó la reproducción desde este dominio.');}});
       } else if(video.canPlayType('application/vnd.apple.mpegurl')){
         video.src=url; video.play().then(()=>status('Reproduciendo','Señal HLS nativa.')).catch(()=>status('Listo para reproducir','Toca el botón de reproducción del video.'));
         video.onerror=()=>{if(index<urls.length-1){index++;attempt();}else failMessage(ch,'El navegador no pudo cargar esta señal HLS.');};
       } else failMessage(ch,'Este navegador no admite HLS en esta configuración.');
     };
     attempt();
   } else if(frame){
     $('sourceLabel').textContent='REPRODUCTOR INCRUSTADO'; embed.hidden=false; video.hidden=true;
     embed.title='Reproductor incrustado de '+ch.name;
     embed.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');
     embed.src=frame;
     status('Cargando reproductor','La plataforma puede aplicar restricciones regionales o de inserción.');
     let loaded=false;
     embed.addEventListener('load',()=>{loaded=true;if(selected && selected.id===ch.id)status('Reproductor cargado','Si el directo está activo y permite inserción, se verá aquí.');},{once:true});
     setTimeout(()=>{if(selected && selected.id===ch.id && !loaded)failMessage(ch,'La plataforma no respondió al reproductor incrustado.');},12000);
   } else failMessage(ch,'No hay una fuente interna configurada y validada para este canal.');
   render();
 }
 function render(){const filtered=channels.filter(c=>{const match=(c.name+' '+c.region+' '+c.tag).toLowerCase().includes(query);const group=filter==='Todos'||(filter==='Favoritos'?favorites.includes(c.id):filter==='Nacional'?c.category==='Nacional':c.category==='Regional');return match&&group;});$('channelCount').textContent=filtered.length;list.innerHTML='';if(!filtered.length){list.innerHTML='<div class="empty">No hay canales en esta búsqueda.</div>';return;}filtered.forEach(ch=>{const b=document.createElement('button');b.className='channel-card'+(selected && selected.id===ch.id?' selected':'');b.innerHTML=`<span class="channel-logo" style="--logo:${ch.color}">${ch.initials}</span><span class="channel-meta"><strong>${ch.name}</strong><small>${ch.tag} · ${ch.region}</small><em>${ch.sourceType || 'Fuente no configurada'}</em></span><span class="play-small">▶</span>`;b.addEventListener('click',()=>playChannel(ch));list.appendChild(b);});}
 $('searchInput').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();render();});$('filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;filter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render();});
 $('favoriteBtn').addEventListener('click',()=>{if(!selected)return;favorites=favorites.includes(selected.id)?favorites.filter(x=>x!==selected.id):[...favorites,selected.id];localStorage.setItem('etv-favs',JSON.stringify(favorites));$('favoriteBtn').textContent=favorites.includes(selected.id)?'★ Guardado':'☆ Guardar';render();});
 $('retryBtn').addEventListener('click',()=>selected&&playChannel(selected));$('themeBtn').addEventListener('click',()=>document.body.classList.toggle('light'));
 const enterFullscreen=()=>{const target=$('playerStage');if(target.requestFullscreen)target.requestFullscreen();else if(target.webkitRequestFullscreen)target.webkitRequestFullscreen();else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();};
 $('fullscreenBtn').addEventListener('click',enterFullscreen);$('playerFullscreenBtn').addEventListener('click',enterFullscreen);$('aboutBtn').addEventListener('click',()=>{$('sourceLinks').innerHTML=channels.map(c=>`<div>${c.name} — ${c.sourceType || 'sin fuente'}: ${c.streamUrl || c.embedUrl || 'sin URL configurada'}</div>`).join('');$('aboutDialog').showModal();});$('closeDialog').addEventListener('click',()=>$('aboutDialog').close());$('year').textContent=new Date().getFullYear();render();
 // Navegacion con control remoto: flechas, OK/Enter y retroceso.
 document.addEventListener('keydown',e=>{
   const active=document.activeElement;
   const typing=active && (active.tagName==='INPUT'||active.tagName==='TEXTAREA'||active.isContentEditable);
   if(typing && e.key!=='Escape')return;
   if(e.key==='Escape'||e.key==='Backspace'){if($('aboutDialog').open){$('aboutDialog').close();e.preventDefault();return;}return;}
   if(e.key==='Enter'&&active&&active.classList&&active.classList.contains('channel-card')){active.click();e.preventDefault();return;}
   const cards=Array.from(list.querySelectorAll('.channel-card'));
   if(!cards.length)return;
   const keys=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];if(keys.indexOf(e.key)<0)return;
   e.preventDefault();
   let current=cards.indexOf(active);if(current<0){cards[0].focus();return;}
   const cols=window.matchMedia('(min-width:1100px)').matches?1:2;
   let next=current;if(e.key==='ArrowDown')next=Math.min(cards.length-1,current+cols);if(e.key==='ArrowUp')next=Math.max(0,current-cols);if(e.key==='ArrowRight')next=Math.min(cards.length-1,current+1);if(e.key==='ArrowLeft')next=Math.max(0,current-1);cards[next].focus();
 });
 if(window.matchMedia('(min-width:1100px)').matches){const first=list.querySelector('.channel-card');if(first)first.setAttribute('data-tv-first','true');}
 let deferredPrompt;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('installBtn').hidden=false;});$('installBtn').addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$('installBtn').hidden=true;});
 if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
