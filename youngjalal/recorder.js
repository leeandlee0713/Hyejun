'use strict';

// Only one attempt is kept, in memory, for the current prompt.
const recorder = (() => {
  let active;
  function panel(label='내 답변 녹음') {
    return `<div id="voice-panel">
      <div class="voice-line"><button type="button" id="record" class="secondary" aria-pressed="false">🎙️ ${label}</button>
        <time id="elapsed" hidden>0초</time><span role="status" id="voice-info"></span></div>
      <audio controls playsinline hidden id="playback" aria-label="내 녹음 듣기"></audio>
      <p>선택 녹음 · 최대 60초 · 이 기기에서만 재생합니다. 다시 녹음하거나 화면을 옮기면 삭제됩니다.</p>
    </div>`;
  }
  function stop(take) {
    if (!take) return;
    clearInterval(take.timer);
    clearTimeout(take.limit);
    if (take.mic?.state==='recording') take.mic.stop();
    take.stream?.getTracks().forEach(track=>track.stop());
    take.stream=null;
  }
  function pauseForModel() {
    if (!active) return;
    active.player.pause();
    if (active.pending) dispose();
    else stop(active);
  }
  function dispose() {
    const old=active;
    if (!old) return;
    active=null;
    stop(old);
    old.player.pause();
    old.player.removeAttribute('src');
    old.player.hidden=true;
    if (old.url) URL.revokeObjectURL(old.url);
    old.reset();
  }
  function mount() {
    const button=$('#record'), player=$('#playback');
    if (!button) return;
    const status=$('#voice-info'), clock=$('#elapsed'), label=button.textContent;
    const reset=()=>{
      button.textContent=label;
      button.disabled=false;
      button.setAttribute('aria-pressed','false');
      clock.hidden=true;
      status.textContent='';
    };
    if (!window.navigator?.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      button.hidden=true;
      status.textContent='이 환경에서는 녹음 없이 소리 내어 연습할 수 있습니다.';
      return;
    }
    player.onplay=stopSpeaking;
    button.onclick=async()=>{
      if (active?.stream) return stop(active);
      stopSpeaking();
      dispose();
      const take=active={player,reset,pending:true};
      button.disabled=true;
      status.textContent='마이크 사용을 허용하면 녹음이 시작됩니다.';
      try {
        const stream=await navigator.mediaDevices.getUserMedia({audio:true});
        if (take!==active) return stream.getTracks().forEach(track=>track.stop());
        take.pending=false;
        take.stream=stream;
        const mic=take.mic=new MediaRecorder(stream);
        const chunks=[];
        mic.ondataavailable=e=>{if (e.data.size) chunks.push(e.data);};
        mic.onerror=()=>{
          if (take!==active) return;
          dispose();
          status.textContent='녹음을 중단했습니다. 마이크 없이도 연습할 수 있습니다.';
        };
        mic.onstop=()=>{
          if (take!==active) return;
          stop(take);
          reset();
          if (!chunks.length) {
            status.textContent='녹음이 너무 짧습니다. 다시 시도하십시오.';
            return;
          }
          take.url=URL.createObjectURL(new Blob(chunks,{type:mic.mimeType || chunks[0].type}));
          player.src=take.url;
          player.hidden=false;
          button.textContent='🎙️ 다시 녹음';
          status.textContent='내 목소리로 다시 들어 보십시오.';
        };
        mic.start();
        const start=Date.now();
        clock.hidden=false;
        clock.textContent='0초';
        take.timer=setInterval(()=>clock.textContent=Math.floor((Date.now()-start)/1000)+'초',500);
        take.limit=setTimeout(()=>stop(take),60000);
        button.disabled=false;
        button.setAttribute('aria-pressed','true');
        button.textContent='■ 녹음 마치기';
        status.textContent='녹음 중';
      } catch {
        if (take!==active) return;
        dispose();
        status.textContent='마이크를 사용할 수 없습니다. 녹음 없이 답하고 예시를 확인하십시오.';
      }
    };
  }
  document.addEventListener('visibilitychange',()=>{if (document.hidden) pauseForModel();});
  window.addEventListener('pagehide',dispose);
  return {panel,mount,pauseForModel,dispose};
})();
