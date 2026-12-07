// Load background images only when they come near the screen.
(function(){
  var els=document.querySelectorAll('[data-bg]');
  function show(el){ el.style.backgroundImage="url('"+el.getAttribute('data-bg')+"')"; el.removeAttribute('data-bg'); }
  if(!('IntersectionObserver' in window)){ els.forEach(show); return; }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ show(e.target); io.unobserve(e.target); } });
  },{rootMargin:'400px 0px'});
  els.forEach(function(el){ io.observe(el); });
})();
