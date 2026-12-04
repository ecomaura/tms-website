(function(){
var WA='917039395366';
var t=document.querySelector('.nav-toggle'),m=document.querySelector('.menu');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)});}
var d=document.querySelector('.has-drop>a');
if(d){d.addEventListener('click',function(e){if(window.matchMedia('(max-width:900px)').matches){e.preventDefault();d.parentNode.classList.toggle('open')}});}
var f=document.getElementById('wa-form');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var v=function(n){return encodeURIComponent((f.elements[n].value||'').trim())};
var msg='Hello TMS, I would like to enquire.%0AName: '+v('name')+'%0APhone: '+v('phone')+'%0AService: '+v('service')+'%0AArea: '+v('area')+'%0AMessage: '+v('message');
window.open('https://wa.me/'+WA+'?text='+msg,'_blank','noopener');});}
})();
