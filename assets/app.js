(function(){var h=document.documentElement;function icons(t){var s=document.getElementById('theme-icon-sun'),m=document.getElementById('theme-icon-moon');if(s)s.style.display=t==='light'?'block':'none';if(m)m.style.display=t==='light'?'none':'block';}
function apply(t){h.setAttribute('data-theme',t);try{localStorage.setItem('sohdeh-theme',t)}catch(e){}icons(t);}
var saved=null;try{saved=localStorage.getItem('sohdeh-theme')}catch(e){}
apply(saved||(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
document.querySelectorAll('.theme-toggle').forEach(function(b){b.addEventListener('click',function(){apply(h.getAttribute('data-theme')==='light'?'dark':'light')});});
fetch('https://api.sohdeh.app/downloadLink').then(function(r){return r.json()}).then(function(d){if(d&&d.succes&&d.link){document.querySelectorAll('.js-download-link').forEach(function(a){a.setAttribute('href',d.link)})}}).catch(function(){});
try{var qs=location.search;if(/fbclid=|utm_/.test(qs))sessionStorage.setItem('tg_qs',qs);qs=sessionStorage.getItem('tg_qs')||qs;document.querySelectorAll('.js-tg-go').forEach(function(a){a.href=a.href.split('?')[0]+qs})}catch(e){}
})();