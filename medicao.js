/* Medição + aviso de cookies das páginas do canalreframe.com.br (Manual e Acervo).
   Uso, no <head>: <script src="/medicao.js?v=1" data-produto="..." data-botoes="a|b|c" data-ads="AW-..."></script>
   Quem recusa não carrega nada do Google. */
(function(){
  if(!/(^|\.)canalreframe\.com\.br$/.test(location.hostname)) return;
  var GA='G-7L4KCXZXV5', eu=document.currentScript, d=eu?eu.dataset:{}, ADS=d.ads||'', PROD=d.produto||'', BOT=(d.botoes||'').split('|');
  function le(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function grava(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  var escolha=le('aviso-cookies');

  if(escolha!=='nao'){
    window.dataLayer=window.dataLayer||[]; window.gtag=function(){ dataLayer.push(arguments); };
    gtag('js',new Date()); gtag('config',GA); if(ADS) gtag('config',ADS);
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA; document.head.appendChild(s);
  }
  function recusa(){
    grava('aviso-cookies','nao'); window['ga-disable-'+GA]=true;
    if(window.gtag) gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag=null;
    document.cookie.split(';').forEach(function(c){ var n=c.split('=')[0].trim(); if(/^_(ga|gcl)/.test(n)) ['','.canalreframe.com.br','.www.canalreframe.com.br'].forEach(function(h){ document.cookie=n+'=;path=/;max-age=0'+(h?';domain='+h:''); }); });
  }

  function pronto(){
    /* origem da visita (utm) segue até o checkout, e cada clique de compra vira evento */
    var CH=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','src','sck','gclid','gbraid','wbraid','fbclid'], o={}, q=new URLSearchParams(location.search);
    try{ o=JSON.parse(sessionStorage.getItem('origem')||'{}'); }catch(e){}
    if(CH.some(function(k){ return q.get(k); })){ o={}; CH.forEach(function(k){ if(q.get(k)) o[k]=q.get(k); }); try{ sessionStorage.setItem('origem',JSON.stringify(o)); }catch(e){} }
    [].forEach.call(document.querySelectorAll('a[href*="pay.kiwify.com.br"]'),function(a,i){
      var u=new URL(a.href); Object.keys(o).forEach(function(k){ u.searchParams.set(k,o[k]); }); a.href=u.toString();
      a.addEventListener('click',function(){ if(window.gtag) gtag('event','clique_checkout',{botao:BOT[i]||String(i+1),produto:PROD,transport_type:'beacon'}); });
    });

    var bt=document.getElementById('recusar-cookies');
    if(bt) bt.addEventListener('click',function(){ recusa(); bt.textContent='Pronto, medição desligada'; bt.disabled=true; });
    if(escolha||bt) return;

    var c=document.createElement('div'); c.setAttribute('role','region'); c.setAttribute('aria-label','Aviso de cookies');
    c.innerHTML='<style>#avck{position:fixed;left:16px;bottom:16px;z-index:60;max-width:330px;background:#1B1712;color:#ECE5D8;border:1px solid #4c3d2c;padding:14px 16px;font:400 14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.55)}#avck p{margin:0 0 10px;color:inherit;font-size:14px;line-height:1.45}#avck a{color:#E8B64B;text-decoration:underline}#avck button{font:600 14px Inter,system-ui,sans-serif;min-height:40px;padding:0 16px;margin:0 8px 0 0;cursor:pointer;border:1px solid #E8B64B;background:#E8B64B;color:#15120E;border-radius:0}#avck button+button{background:none;color:#ECE5D8;border-color:#6B5F50}#avck button:focus-visible,#avck a:focus-visible{outline:2px solid #ECE5D8;outline-offset:2px}@media(max-width:600px){#avck{left:10px;right:10px;bottom:10px;max-width:none;padding:12px 14px}}</style>'
      +'<div id="avck"><p>Usamos cookies para contar visitas e melhorar a\u00a0página. <a href="/privacidade/">Saiba\u00a0mais</a></p><button type="button">Tudo bem</button><button type="button">Recusar</button></div>';
    document.body.appendChild(c); var cx=c.lastChild, bs=c.querySelectorAll('button'), barra=document.getElementById('barra');
    function lugar(){ if(barra) cx.style.bottom=(barra.classList.contains('on')?barra.offsetHeight+10:10)+'px'; }
    lugar(); window.addEventListener('scroll',lugar,{passive:true}); window.addEventListener('resize',lugar);
    function fecha(){ window.removeEventListener('scroll',lugar); c.remove(); }
    bs[0].addEventListener('click',function(){ grava('aviso-cookies','sim'); fecha(); });
    bs[1].addEventListener('click',function(){ recusa(); fecha(); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',pronto); else pronto();
})();
