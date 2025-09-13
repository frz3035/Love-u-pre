
(function(){
  function ready(cb){ if(document.readyState!=='loading') cb(); else document.addEventListener('DOMContentLoaded', cb); }
  function classify(t){
    t=(t||'').toLowerCase();
    if(/advisor|advisory|adviser/.test(t)) return 'advisories';
    if(/lead|founder|captain|head/.test(t)) return 'lead';
    if(/r&d|research|rnd|design|designer|ui\/?ux|graphics|media/.test(t)) return 'rnd';
    if(/\bctf\b|capture the flag|write-?up|competition|exploit/.test(t)) return 'ctf';
    return 'core';
  }
  function init(sec){
    if(!sec||sec.dataset.teamInit==='1') return; sec.dataset.teamInit='1';
    var bar = sec.querySelector('.team-filter-bar');
    var grid = sec.querySelector('.team-member, .team-grid') || sec;
    var cards = Array.from(grid.children).filter(function(el){ return el.matches('.team-card, .member, .card, article, .profile, .box, .col, .column'); });
    if(cards.length===0) cards = Array.from(grid.querySelectorAll('.team-card, :scope > *'));
    grid.classList.add('team-grid');
    cards.forEach(function(c){ if(!c.dataset.category) c.dataset.category = classify(c.textContent||''); });

    if(bar){
      bar.addEventListener('click', function(e){
        var btn = e.target.closest('.chip'); if(!btn) return;
        var f = btn.dataset.filter || 'all';
        bar.querySelectorAll('.chip').forEach(function(c){
          c.classList.toggle('active', c===btn);
          c.setAttribute('aria-selected', c===btn ? 'true':'false');
        });
        cards.forEach(function(card){
          var cat = card.dataset.category || 'core';
          card.classList.toggle('team-card-hide', f!=='all' && f!==cat);
        });
      });
    }
    var m = (location.hash || '').match(/team-(all|lead|core|rnd|ctf|advisories)/);
    if(m && bar){
      var target = bar.querySelector('[data-filter=\"'+m[1]+'\"]');
      if(target) target.click();
    }else{
      var all = bar && bar.querySelector('[data-filter=\"all\"]');
      if(all) all.click();
    }
  }
  ready(function(){ document.querySelectorAll('section#team,#team').forEach(init); });
})();
