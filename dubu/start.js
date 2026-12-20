'use strict';
(() => {
  const element = id => document.getElementById(id);
  const ko = navigator.language.toLowerCase().startsWith("ko");
  const local = (a,b) => ko?a:b;
  document.documentElement.lang=ko?"ko":"en";
  const text = (id,a,b) => { element(id).textContent = local(a,b); };
  const list = new URLSearchParams(location.search).getAll('race');
  const race = list[0] || '';
  let n = 0, ms = 0, ok = !list.length;
  if (list.length === 1 && /^L[1-9][0-9]{0,2}$/.test(race)) {
    n = Number(race.substring(1)); ok=n<=500;
  } else if (list.length === 1 && /^BB[67]-[a-zA-Z0-9_-]{10,142}$/.test(race)) {
    try {
      const b = Uint8Array.from(atob(race.substring(4).replace(/-/g,'+').replace(/_/g,'/')), ch=>ch.charCodeAt(0));
      const view = new DataView(b.buffer);
      n = view.getUint16(0); ms=view.getUint32(2);
      ok=n>=1 && n<=500 && ms>0 && ms<86400000 && b.length>6;
    } catch { ok=false; }
  }
  text("brand","남자친구 방정리","Tidy My Boyfriend’s Room");
  text("by","방백마켓","Bangbaek Market");
  text("install","Google Play에서 설치하기","Install on Google Play");
  text("headline","두부가 초대했어요!","Dubu invited you!");
  text("subtitle","세 칸으로 이 방을 다 치울 수 있어?","Can you tidy up with just three spaces?");
  text("launch","게임 열기","Open game");
  text("tip","현재는 초대받은 계정으로 설치할 수 있어요. 설치한 뒤 초대 링크를 다시 눌러 주세요.","Installation currently requires an invited account. Tap your invitation again after installing.");
  if (!ok) {
    text("headline","링크를 확인해 주세요","Check your invitation");
    text("subtitle","친구에게 새 초대장을 부탁해 보세요.","Ask your friend for a new link.");
    element('launch').hidden=true;
    return;
  }
  if (n) {
    text("headline", n+"판에서 한판 어때?", "Race on Level "+n+"?");
    text("subtitle",ms?"내 기록보다 빨리 끝낼 수 있어?":"누가 먼저 정리를 끝낼까?", ms?"Can you beat my time?":"Who can tidy up first?");
    text("launch","대결 열기","Open challenge");
    if(ms){
      const ticks=Math.ceil(ms/10), pad=number=>String(number).padStart(2,'0');
      element('timer').textContent=Math.floor(ticks/6000)+":"+pad(Math.floor(ticks/100)%60)+"."+pad(ticks%100);
      element('timer').hidden=false;
    }
  }
  document.title=element('headline').textContent+" · "+element('brand').textContent;
  const route='dubu/play'+(race?'?race='+race:'');
  const android=/Android/i.test(navigator.userAgent);
  const fallback=encodeURIComponent("https://freesis7-glitch.github.io/dubu/"+(race?"?race="+race:"")+"#install");
  const launch=element('launch');
  launch.href=android?'intent://'+route+'#Intent;scheme=bbtidyroom;S.browser_fallback_url='+fallback+';end':'bbtidyroom://'+route;
  const help=()=>{
    element('browser').hidden=false;
    text("browser","열리지 않으면 메뉴에서 외부 브라우저로 열어 주세요. 대결하려면 두 사람 모두 대결 링크를 지원하는 버전이 필요해요.","If the game doesn’t open, use your browser’s Open externally option. Both players need a version that supports challenges.");
  };
  if(location.hash==='#install')help();
  if(!android) {
    launch.hidden=true;
    text("tip","안드로이드 휴대폰에서 이 링크를 열어 주세요. 현재 초대받은 계정으로 설치할 수 있어요.","Open this link on an Android phone. Installation currently requires an invited account.");
  }else launch.addEventListener('click',help);
})();
