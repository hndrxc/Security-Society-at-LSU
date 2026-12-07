// First-visit intro: persistence, the replay bus, and the inline boot script.
//
// Adapted from the intro on hndrxc.com. The boot script runs in <head> before
// first paint. On a first visit to "/" it sets <html data-intro="pending"> so
// the finished page never flashes, installs a skip capture that works before
// React hydrates, and arms a fail-open watchdog. useIntro takes over once it
// mounts (INTRO_HYDRATED_EVENT removes the early listeners).
//
// The intro always plays for first-time visitors, reduced-motion included.
// Automated browsers (navigator.webdriver) are left out so test runs see the
// page straight away; ?intro=1 forces a run, ?intro=0 turns it off for the
// browser session.

const SEEN_KEY = "ssl:intro:v1";
const LAST_WILDCARDS_KEY = "ssl:intro:last-wildcards";
const OVERRIDE_KEY = "ssl:intro:override";

export const INTRO_REPLAY_EVENT = "ssl:intro:replay";
export const INTRO_HYDRATED_EVENT = "ssl:intro:hydrated";
export const INTRO_PENDING_MARK = "ssl:intro:pending";
// Matches the opacity-only skip fade in intro.css.
export const INTRO_SKIP_FADE = 120;

// Seen flag. Blocked storage reads as seen, so a broken browser never loops.
export function getSeen() {
  try {
    return window.localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return true;
  }
}

// Written on skip or natural finish, never when a run is cancelled.
export function setSeen() {
  try {
    window.localStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* storage unavailable */
  }
}

// Last wildcard picks, so back-to-back replays always differ. Mirrored in
// memory for browsers that block storage.
let memoryLastWildcards = [];

export function getLastWildcards() {
  try {
    const raw = window.localStorage.getItem(LAST_WILDCARDS_KEY);
    if (!raw) return memoryLastWildcards;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x) => typeof x === "string")
      : memoryLastWildcards;
  } catch {
    return memoryLastWildcards;
  }
}

export function setLastWildcards(picks) {
  memoryLastWildcards = picks;
  try {
    window.localStorage.setItem(LAST_WILDCARDS_KEY, JSON.stringify(picks));
  } catch {
    /* keep the in-memory copy */
  }
}

// Desktop starts at 768px; below that the terminal docks as a bottom sheet
// and the run plays one wildcard instead of two.
export function isMobileViewport() {
  try {
    return !window.matchMedia("(min-width: 768px)").matches;
  } catch {
    return false;
  }
}

function getOverride() {
  try {
    const v = window.sessionStorage.getItem(OVERRIDE_KEY);
    return v === "0" || v === "1" ? v : null;
  } catch {
    return null;
  }
}

// Client-side twin of the boot script, for a later client navigation to "/".
export function shouldAutoplay(pathname, search) {
  if (pathname !== "/") return false;
  const query = new URLSearchParams(search ?? window.location.search).get(
    "intro",
  );
  if (query === "0") {
    try {
      window.sessionStorage.setItem(OVERRIDE_KEY, "0");
    } catch {
      /* treated as disabled for this call */
    }
    return false;
  }
  if (query === "1") return true;
  const override = getOverride();
  if (override === "0") return false;
  if (override === "1") return true;
  if (getSeen()) return false;
  try {
    if (window.navigator.webdriver) return false;
  } catch {
    /* ignore */
  }
  return true;
}

// Replay bus, used by the moon. Always fires a window event; off the home
// page it also queues a token so the replay survives the client-side
// navigation to "/".
let replayQueued = false;

export function requestIntroReplay() {
  let onRoot = false;
  try {
    onRoot = window.location.pathname === "/";
  } catch {
    /* ignore */
  }
  if (!onRoot) replayQueued = true;
  window.dispatchEvent(new CustomEvent(INTRO_REPLAY_EVENT));
}

export function consumeIntroReplayToken() {
  const had = replayQueued;
  replayQueued = false;
  return had;
}

export function clearIntroReplayToken() {
  replayQueued = false;
}

export const introBootstrap = `(function(){try{
var d=document.documentElement;
var p=location.pathname;
var o=(new URLSearchParams(location.search)).get('intro');
if(o==='0'){try{sessionStorage.setItem('${OVERRIDE_KEY}','0');}catch(e){}}
else if(!o){try{o=sessionStorage.getItem('${OVERRIDE_KEY}');}catch(e){}}
var seen=false;
try{seen=localStorage.getItem('${SEEN_KEY}')==='1';}catch(e){seen=true;}
if(p==='/'&&o!=='0'&&(o==='1'||(!seen&&!navigator.webdriver))){
  d.setAttribute('data-intro','pending');
  try{performance.mark('${INTRO_PENDING_MARK}');}catch(e){}
}else{return;}
function layers(){
  var out=[],els=d.querySelectorAll('[data-intro-layer]'),i,l;
  for(i=0;i<els.length;i++){l=els[i].getAttribute('data-intro-layer');if(l&&out.indexOf(l)<0)out.push(l);}
  return out.join(' ');
}
function finishSkip(){
  d.removeAttribute('data-intro');
  d.removeAttribute('data-intro-reached');
}
function skip(){
  var st=d.getAttribute('data-intro');
  if(st!=='pending'&&st!=='running')return;
  try{localStorage.setItem('${SEEN_KEY}','1');}catch(e){}
  d.setAttribute('data-intro-reached',layers());
  d.setAttribute('data-intro','skipping');
  setTimeout(finishSkip,${INTRO_SKIP_FADE});
}
function h(e){
  if(e.type==='click'&&!e.isTrusted)return;
  var st=d.getAttribute('data-intro');
  if(st!=='pending'&&st!=='running')return;
  if(e.type==='keydown'&&!(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar'||e.code==='Space'))return;
  e.preventDefault();
  skip();
}
document.addEventListener('click',h,true);
document.addEventListener('keydown',h,true);
function failOpen(){
  var st=d.getAttribute('data-intro');
  if(st==='pending'||st==='running'){d.removeAttribute('data-intro');d.removeAttribute('data-intro-reached');}
}
var watchdog=setTimeout(failOpen,5000);
window.addEventListener('${INTRO_HYDRATED_EVENT}',function(){
  document.removeEventListener('click',h,true);
  document.removeEventListener('keydown',h,true);
  clearTimeout(watchdog);
});
}catch(e){}})();`;
