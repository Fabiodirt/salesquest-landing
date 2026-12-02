(function(){
  var tabs=document.getElementById('sqTabs'), b=document.querySelector('.sq-burger');
  if(!tabs) return;
  var page=(location.pathname.split('/').pop()||'index.html');
  tabs.querySelectorAll('a').forEach(function(a){
    var h=a.getAttribute('href');
    if(h===page) a.setAttribute('aria-current','page');
  });
  if(b) b.addEventListener('click',function(){
    var o=tabs.classList.toggle('open'); b.setAttribute('aria-expanded',o?'true':'false');
  });
  tabs.addEventListener('click',function(e){ if(e.target.tagName==='A') tabs.classList.remove('open'); });
})();
