(function(){
  var tabs=document.getElementById('sqTabs'), b=document.querySelector('.sq-burger');
  if(!tabs) return;
  var page=(location.pathname.split('/').pop()||'index.html');
  tabs.querySelectorAll('a').forEach(function(a){
    var h=a.getAttribute('href');
    if(h===page) a.setAttribute('aria-current','page');
  });
  if(page==='fonctionnalites.html'||page.indexOf('f-')===0){ var t=tabs.querySelector('[data-feat]'); if(t) t.setAttribute('aria-current','page'); }
  if(page.indexOf('cu-')===0){ var c=tabs.querySelector('[data-cases]'); if(c) c.setAttribute('aria-current','page'); }
  if(b) b.addEventListener('click',function(){
    var o=tabs.classList.toggle('open'); b.setAttribute('aria-expanded',o?'true':'false');
  });
  tabs.addEventListener('click',function(e){ if(e.target.closest('a')) tabs.classList.remove('open'); });
})();
