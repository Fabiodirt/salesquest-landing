(function(){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var logo=document.querySelector('.nav .logo'); if(!logo) return;
  var gl=logo.querySelector('.sq-gl'); if(!gl) return;
  var busy=true; // le balayage initial est en cours
  setTimeout(function(){ busy=false; },1400);
  function play(){
    if(busy) return; busy=true;
    gl.style.animation='none'; void gl.getBoundingClientRect();
    gl.style.animation='sq-g .8s cubic-bezier(.4,0,.2,1) forwards';
    setTimeout(function(){ busy=false; },900);
  }
  logo.addEventListener('mouseenter',play);
  logo.addEventListener('touchstart',play,{passive:true});
  logo.addEventListener('focus',play);
})();
