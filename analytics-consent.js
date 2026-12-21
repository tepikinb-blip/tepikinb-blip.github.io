(function(){'use strict';
var id=115235549,key='music-rostov-analytics-v1',flag='disableYaCounter'+id,notice=document.getElementById('music-analytics-notice'),started=false;
function read(){try{return localStorage.getItem(key)}catch(e){return null}}
function save(v){try{localStorage.setItem(key,v);return true}catch(e){return false}}
function start(){if(started)return;started=true;window[flag]=false;
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return;}k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a);})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=115235549','ym');
ym(id,'init',{ssr:true,clickmap:false,webvisor:false,referrer:document.referrer,url:location.origin+location.pathname,accurateTrackBounce:true,trackLinks:true});
}
window[flag]=true;
var state=read();if(state==='yes')start();else if(state!=='no')notice.hidden=false;
document.getElementById('music-analytics-yes').addEventListener('click',function(){save('yes');notice.hidden=true;start();});
document.getElementById('music-analytics-no').addEventListener('click',function(){window[flag]=true;save('no');notice.hidden=true; if(started){location.reload();}});
document.getElementById('music-analytics-settings').addEventListener('click',function(){notice.hidden=false;});
})();
