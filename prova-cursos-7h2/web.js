(function(){var b=document.querySelector('.menu'),m=document.getElementById('menu');
function pon(a){m.classList.toggle('abierto',a);b.setAttribute('aria-expanded',a)}
b.addEventListener('click',function(){pon(!m.classList.contains('abierto'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('abierto')){pon(false);b.focus()}});
document.addEventListener('click',function(e){if(!e.target.closest('nav'))pon(false)})})();
