(function(){
var tour=document.querySelector('.tour'),shots=[].slice.call(document.querySelectorAll('.shot')),n=shots.length,q=false;
var still=matchMedia('(prefers-reduced-motion:reduce)');
function c(v){return Math.max(0,Math.min(1,v));}
function run(){q=false;if(!tour)return;
var r=tour.getBoundingClientRect(),t=c(-r.top/(r.height-innerHeight))*(n-.2);
shots.forEach(function(s,i){var m=s.firstElementChild,w=s.lastElementChild;
if(still.matches){s.style.cssText=m.style.transform=m.style.filter=w.style.cssText='';return;}
var d=t-i,o=i?c((d+.25)/.25):1,a=(i?c(d/.2):1)*(i<n-1?c((.65-d)/.15):1);
s.style.opacity=o;s.style.visibility=o?'visible':'hidden';
m.style.transform='scale('+(1+c((d+.25)/1.25)*.45)+')';
m.style.filter='blur('+((1-o)*16)+'px)';
w.style.opacity=a;w.style.visibility=a?'visible':'hidden';
w.style.transform='translateY('+((1-a)*40)+'px)';});}
function ask(){if(!q){q=true;requestAnimationFrame(run);}}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);run();
})();
