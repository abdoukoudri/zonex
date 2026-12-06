/* ZONE X - نظام التحديث التلقائي (OTA). يعمل فقط داخل تطبيق الأندرويد. */
const GAME_VERSION="__GAME_VERSION__",GAME_REPO="__REPO__";
(()=>{
 const vt=document.createElement('div');vt.style.cssText='position:absolute;bottom:10px;left:0;right:0;text-align:center;color:#fff;opacity:.45;font-size:12px;direction:ltr';
 vt.textContent=GAME_VERSION.indexOf('__')<0?'v'+GAME_VERSION:'';const st=document.getElementById('istart');if(st)st.appendChild(vt);
 const C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
 const U=C.Plugins&&C.Plugins.CapacitorUpdater;if(!U)return;
 let bad=0;addEventListener('error',()=>{bad=1});
 setTimeout(()=>{if(!bad){try{U.notifyAppReady()}catch(e){}}},4000);
 const gt=(a,b)=>{a=String(a).split('.').map(Number);b=String(b).split('.').map(Number);for(let i=0;i<3;i++){const x=a[i]||0,y=b[i]||0;if(x!==y)return x>y}return false};
 let ov=null;
 const show=(t,p)=>{if(!ov){ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:9999;background:#0b0f16;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:sans-serif;font-weight:700';
  ov.innerHTML='<div style="font:italic 900 clamp(30px,8vw,64px) Arial Black,Impact,sans-serif;letter-spacing:.06em">ZONE<span style="color:#ffb020;margin-left:.25em">X</span></div><div id="uptxt" style="font-size:18px"></div><div style="width:min(70vw,420px);height:8px;border-radius:4px;background:rgba(255,255,255,.18);overflow:hidden"><i id="upbar" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#ff9a00,#ffe14a)"></i></div>';document.body.appendChild(ov)}
  document.getElementById('uptxt').textContent=t;document.getElementById('upbar').style.width=(p||0)+'%'};
 const hide=()=>{if(ov){ov.remove();ov=null}};
 async function check(){
  try{
   const r=await fetch('https://github.com/'+GAME_REPO+'/releases/latest/download/version.json?t='+Date.now(),{cache:'no-store'});
   const j=await r.json();
   if(!j||!j.version||!j.url||!gt(j.version,GAME_VERSION))return;
   show('يوجد تحديث جديد '+j.version+' — جاري التنزيل...',0);
   const hd=await U.addListener('download',e=>show('جاري تنزيل التحديث... '+(e.percent|0)+'%',e.percent|0));
   const b=await U.download({url:j.url,version:j.version});
   show('جاري تثبيت التحديث...',100);
   await U.set({id:b.id});
  }catch(e){console.warn('update',e);hide()}
 }
 setTimeout(check,1500);
})();
