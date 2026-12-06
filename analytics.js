/* Optional GA4 analytics. No Google script or events before explicit opt-in. */
const GameAnalytics=(()=>{
'use strict';
const ID='G-QTD37LOFVQ', KEY='nyang-defense-analytics-consent-v1', VERSION='0.4.8', DAYS=180;
const LIVE=location.protocol==='https:'&&location.hostname==='1445epdlffl-ai.github.io'&&/^\/Cotton-Punch(?:\/|$)/.test(location.pathname);
const OFF='ga-disable-'+ID, denied={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
const allowed={...denied,analytics_storage:'granted'};
let choice=null, loaded=false, loading=false, ready=false, started=false, observedRound=0, seconds=0, currentRound=1, resumed=false, finished=false;
const el=id=>document.getElementById(id);
function read(){try{const v=JSON.parse(localStorage.getItem(KEY));return v&&['yes','no'].includes(v.choice)&&Date.now()-v.at>=0&&Date.now()-v.at<DAYS*86400000?v.choice:null;}catch{return null;}}
function enabled(){return LIVE&&choice==='yes';}
function tag(...args){try{window.gtag?.(...args);}catch{}}
function clearCookies(){try{for(const c of document.cookie.split(';')){const name=c.split('=')[0].trim();if(!/^nyang_ga(?:_|$)/.test(name))continue;for(const domain of ['',`; Domain=${location.hostname}`])document.cookie=`${name}=; Max-Age=0; Path=/; Secure; SameSite=Lax${domain}`;}}catch{}}
function event(name,params={}){if(!enabled()||!ready)return;tag('event',name,{send_to:ID,game_name:'nyang_nyang_defense',game_version:VERSION,...params});}
function activate(){if(!enabled())return;window[OFF]=false;if(loaded){tag('consent','update',allowed);ready=true;event('page_view');return;}if(loading)return;
try{window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};tag('consent','default',denied);loading=true;const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+ID;script.onload=()=>{loading=false;loaded=true;if(!enabled())return;configure();};script.onerror=()=>{loading=false;ready=false;script.remove();};document.head.append(script);}catch{loading=false;}}
function configure(){if(!enabled())return;tag('consent','update',allowed);tag('js',new Date());tag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_prefix:'nyang',cookie_domain:location.hostname,cookie_expires:DAYS*86400,cookie_update:false,page_location:location.origin+location.pathname,page_referrer:'',page_title:'Nyang Nyang Defense'});ready=true;event('page_view');}
function setChoice(value){choice=value;try{localStorage.setItem(KEY,JSON.stringify({choice:value,at:Date.now()}));}catch{}if(value==='yes'){if(ready){render(false);return;}if(loaded&&!ready) {window[OFF]=false;configure();}else activate();}else{window[OFF]=true;if(loaded)tag('consent','update',denied);ready=false;observedRound=0;seconds=0;started=false;resumed=true;finished=false;clearCookies();}render(false);}
function render(open){const panel=el('analyticsPanel');if(!panel)return;panel.hidden=!open;el('analyticsState').textContent=choice==='yes'?'분석 통계 허용':choice==='no'?'분석 통계 거부':'아직 선택하지 않음';el('analyticsLocal').hidden=LIVE;GameLang.localize(panel);}
function init(){choice=read();window[OFF]=true;el('analyticsBtn').onclick=()=>render(el('analyticsPanel').hidden);el('analyticsYes').onclick=()=>setChoice('yes');el('analyticsNo').onclick=()=>setChoice('no');el('analyticsClose').onclick=()=>render(false);render(choice===null);if(choice==='yes')activate();else clearCookies();window.addEventListener('storage',e=>{if(e.key!==KEY&&e.key!==null)return;choice=read();if(choice==='yes'){if(ready){render(false);return;}if(loaded&&!ready){window[OFF]=false;configure();}else activate();}else{window[OFF]=true;if(loaded)tag('consent','update',denied);ready=false;observedRound=0;seconds=0;started=false;resumed=true;finished=false;clearCookies();}render(choice===null);});window.addEventListener('pagehide',()=>flush('pagehide'));document.addEventListener('visibilitychange',()=>{if(document.hidden)flush('hidden');});}
function flush(reason){const n=Math.floor(seconds);if(n>0)event('game_play_time',{round_number:currentRound,play_seconds:n,segment_end:reason});seconds=0;}
function reset(isResume=false){if(started||finished){flush('restart');event('game_restart',{round_number:currentRound});}started=false;finished=false;observedRound=0;seconds=0;resumed=isResume;}
function roundStart(round){currentRound=round;if(!enabled()||!ready){resumed=true;return;}if(!started){event(resumed||round!==1?'game_resume':'game_start',{round_number:round});started=true;}observedRound=round;event('round_start',{round_number:round});}
function roundEnd(b,phase,missed){if(observedRound!==b.r.n)return;const r=b.r.n;const params={round_number:r,enemies_killed:b.killed,enemies_escaped:b.escaped,total_escaped:missed};if(phase==='lost'){event('game_over',{...params,loss_reason:b.lossReason||'leaks'});}else{event('round_clear',params);if(phase==='won')event('game_clear',params);}flush('round_end');observedRound=0;if(phase==='lost'||phase==='won'){started=false;finished=true;}}
function card(name,d,round){if(!d)return;event(name,{round_number:round,card_id:String(d.id),card_category:d.category});}
function boss(b){event('boss_defeat',{round_number:b.r.n,boss_round:b.r.n});}
function speed(value,round){event('game_speed_change',{round_number:round,game_speed:value});}
function tick(dt,round,phase,paused,waiting){if(!enabled()||!ready||!started||waiting||document.hidden||paused||!['prep','battle'].includes(phase))return;currentRound=round;seconds+=Math.max(0,Math.min(dt,.1));}
// All integration points fail closed; analytics must never block gameplay.
const safe=fn=>(...args)=>{try{return fn(...args);}catch{}};
return {init:safe(init),reset:safe(reset),roundStart:safe(roundStart),roundEnd:safe(roundEnd),card:safe(card),boss:safe(boss),speed:safe(speed),tick:safe(tick),observing:r=>enabled()&&ready&&observedRound===r};
})();
