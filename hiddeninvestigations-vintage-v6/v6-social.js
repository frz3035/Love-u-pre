
/*! v6: ensure team social anchors work + get aria-labels + open in new tab */
(function(){
  function ready(cb){ if(document.readyState!=='loading') cb(); else document.addEventListener('DOMContentLoaded', cb); }
  ready(function(){
    document.querySelectorAll('#team .personal_link a').forEach(function(a){
      var href = (a.getAttribute('href')||'').toLowerCase();
      if(href && href !== '#'){
        a.setAttribute('target','_blank');
        a.setAttribute('rel','noopener noreferrer');
      }
      if(href.indexOf('linkedin')>-1) a.setAttribute('aria-label','LinkedIn');
      else if(href.indexOf('github')>-1) a.setAttribute('aria-label','GitHub');
      else if(!a.getAttribute('aria-label')) a.setAttribute('aria-label','External link');
      // Make sure pointer events are enabled
      a.style.pointerEvents = 'auto';
    });
  });
})();
