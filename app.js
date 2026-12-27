/* 두 화면이 함께 쓰는 앱 기능: 파일 저장, 인터넷 없이 열기, 설치 */
(()=>{
const UA=navigator.userAgent,iOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1);
/* 화면의 "저장" 단추가 부르는 곳. 아이폰은 공유 창으로, 나머지는 내려받기로 저장한다 */
const save=async({filename,data})=>{const type=filename.endsWith('.json')?'application/json':data.type||'',blob=data instanceof Blob?data:new Blob([data],{type});
if(iOS&&navigator.canShare){const f=new File([blob],filename,{type:type||blob.type});if(navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')throw{code:'declined'}}}
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
window.claude={use:async()=>({save})};
if('serviceWorker'in navigator&&location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('sw.js').catch(()=>{});
let ask=null;const heard=[];
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;heard.forEach(f=>f())});
addEventListener('appinstalled',()=>{ask=null;heard.forEach(f=>f())});
window.APP={iOS,kakao:/KAKAOTALK/i.test(UA),inapp:/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(UA),android:/Android/.test(UA),
get installed(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true},
get canAsk(){return!!ask},onChange:f=>heard.push(f),
install:async()=>{const a=ask;ask=null;a.prompt();return(await a.userChoice).outcome==='accepted'},
home:location.href.replace(/[?#].*$/,'').replace(/[^/]*$/,'')};
})();
