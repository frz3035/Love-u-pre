
/*! vintage-v3 enhancements: normalize team & work-with-us grids */
(function(){
  function ready(cb){ if(document.readyState!=='loading') cb(); else document.addEventListener('DOMContentLoaded', cb); }

  function enhanceWorkWithUs(){
    var sec = document.querySelector('#work-with-us');
    if(!sec) return;
    // Find a container with multiple child blocks to treat as cards
    var grid = sec.querySelector('.v-services-grid, .grid, .row, .cards, .services, .wrapper, .container > div');
    if(!grid){
      // fallback: look for the first element inside with many direct children
      var kids = Array.from(sec.children);
      grid = kids.find(function(el){ return el.querySelectorAll(':scope > *').length >= 3; }) || sec;
    }
    grid.classList.add('v-services-grid');
  }

  ready(function(){
    enhanceWorkWithUs();
  });
})();
