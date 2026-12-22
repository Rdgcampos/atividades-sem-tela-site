(function(){
  function tabs(selector){
    var buttons=document.querySelectorAll(selector+' [role="tab"]');
    buttons.forEach(function(btn){
      btn.addEventListener('click',function(){
        buttons.forEach(function(b){
          b.setAttribute('aria-selected','false');
          var p=document.getElementById(b.getAttribute('data-panel'));
          if(p)p.hidden=true;
        });
        btn.setAttribute('aria-selected','true');
        var panel=document.getElementById(btn.getAttribute('data-panel'));
        if(panel)panel.hidden=false;
      });
    });
  }
  tabs('.tabs');
  tabs('.days');
})();
(function(){var b=document.querySelector('.menu-btn'),n=document.getElementById('menu-site');if(!b||!n)return;b.addEventListener('click',function(){var aberto=n.classList.toggle('aberto');b.setAttribute('aria-expanded',aberto?'true':'false');b.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu');});n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('aberto');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir menu');}});})();
(function(){document.querySelectorAll('[data-idade]').forEach(function(a){a.addEventListener('click',function(){var b=document.querySelector('.tabs [data-panel="'+a.getAttribute('data-idade')+'"]');if(b)b.click();});});})();
