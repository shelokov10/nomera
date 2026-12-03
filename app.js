/* Vybivanie nomerov 2.7.3 */
(function(){
"use strict";
/* ================= \u043e\u0441\u043d\u043e\u0432\u0430: \u0443\u0442\u0438\u043b\u0438\u0442\u044b, \u0438\u043a\u043e\u043d\u043a\u0438, \u0445\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435, \u043e\u0442\u043a\u043b\u0438\u043a ================= */
const $=id=>document.getElementById(id);
const qs=(s,r)=>(r||document).querySelector(s);
const qsa=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const {fmt,fmtN,keyN,plateText,appraise,MATS,WEARS,FONTS,SKINS,STICKERS,COLORS,WHEELS,KITS,TIERS,COUNTRY,COUNTRIES,pad8}=L;
const now=()=>Date.now();
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
const TOKEN_KEY='nomera2_token';
const rndId=()=>{let s='';const a='abcdefghijklmnopqrstuvwxyz0123456789';const b=new Uint8Array(16);try{crypto.getRandomValues(b)}catch(e){for(let i=0;i<16;i++)b[i]=Math.random()*256}for(let i=0;i<16;i++)s+=a[b[i]%36];return s};
const TGW=window.Telegram&&window.Telegram.WebApp;
const TG=TGW&&TGW.initData?TGW:null;
const tgVer=v=>{try{return TG&&TG.isVersionAtLeast&&TG.isVersionAtLeast(v)}catch(e){return false}};

/* ---------- \u0438\u043a\u043e\u043d\u043a\u0438 (\u0441\u0432\u043e\u0438, \u0432 \u0441\u0442\u0438\u043b\u0435 SF Symbols) ---------- */
const P={
  case:'<path d="M12 2.6 20.6 7 12 11.4 3.4 7Z"/><path d="M2.9 8.4 11.2 12.7V21.8L2.9 17.4Z" opacity=".85"/><path d="M21.1 8.4 12.8 12.7V21.8L21.1 17.4Z" opacity=".65"/>',
  games:'<path fill-rule="evenodd" d="M7.6 6h8.8c2.9 0 5 2.3 5.4 5.4l.6 4.8c.3 2.4-1.3 4.1-3.3 4.1-1.2 0-2.1-.6-2.8-1.6l-1-1.5c-.4-.6-1.1-1-1.8-1h-3c-.7 0-1.4.4-1.8 1l-1 1.5c-.7 1-1.6 1.6-2.8 1.6-2 0-3.6-1.7-3.3-4.1l.6-4.8C2.6 8.3 4.7 6 7.6 6Zm-.85 3.4v1.6H5.2v1.6h1.55v1.6h1.6v-1.6H9.9v-1.6H8.35V9.4ZM16.1 9.6a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Zm2.1 2.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z"/>',
  invest:'<rect x="3.5" y="12.5" width="4" height="8" rx="1.3"/><rect x="10" y="8" width="4" height="12.5" rx="1.3"/><rect x="16.5" y="3.5" width="4" height="17" rx="1.3"/>',
  season:'<path d="M7 3.2h10v1.6h3.2v2.6c0 2.6-1.9 4.7-4.4 5.1a5 5 0 0 1-2.9 2.7V18h2.6c.6 0 1 .4 1 1v1.8H7.5V19c0-.6.4-1 1-1h2.6v-2.8a5 5 0 0 1-2.9-2.7C5.7 12.1 3.8 10 3.8 7.4V4.8H7Zm-1.5 3.2v1c0 1.4.8 2.6 1.9 3.2-.2-.6-.4-1.2-.4-1.9V6.4Zm11.5 0v2.3c0 .7-.1 1.3-.4 1.9 1.1-.6 1.9-1.8 1.9-3.2v-1Z"/>',
  account:'<circle cx="12" cy="8" r="4.3"/><path d="M3.8 20.2c0-3.9 3.7-6.6 8.2-6.6s8.2 2.7 8.2 6.6c0 .5-.4.8-.8.8H4.6c-.4 0-.8-.3-.8-.8Z"/>',
  gem:'<path d="M7 3.5h10l4.3 5.4L12 20.8 2.7 8.9Z"/><path d="M2.7 8.9h18.6M9 3.5 7.6 8.9 12 20.8l4.4-11.9L15 3.5" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.1"/>',
  key:'<path d="M14.5 3a6.5 6.5 0 0 0-6.2 8.5L3 16.8V21h4.2v-2.2h2.2v-2.2h2.2l1.2-1.2A6.5 6.5 0 1 0 14.5 3Zm2 3.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Z"/>',
  chev:'<path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  back:'<path d="m15 4.5-7.5 7.5 7.5 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  arrowL:'<path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>',
  palette:'<path d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
  close:'<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  share:'<path d="M12 3v11M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16 5.5V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  star:'<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.7l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8Z"/>',
  plus:'<path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  lock:'<path d="M7.5 10V8a4.5 4.5 0 0 1 9 0v2h.5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm2.2 0h4.6V8a2.3 2.3 0 0 0-4.6 0Z"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  pin:'<path d="M15.5 3.5 20.5 8.5l-2.2.5-3.4 3.4.3 4.1-1.6 1.6-3.3-3.3L5 20.1 3.9 19l5.3-5.3-3.3-3.3L7.5 8.8l4.1.3L15 5.7Z"/>',
  gear:'<path fill-rule="evenodd" d="M10.3 2.5h3.4l.5 2.6 1.6.9 2.5-.9 1.7 2.9-2 1.8v1.9l2 1.7-1.7 3-2.5-.9-1.6.9-.5 2.6h-3.4l-.5-2.6-1.6-.9-2.5.9-1.7-3 2-1.7v-1.9l-2-1.8 1.7-2.9 2.5.9 1.6-.9ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/>',
  music:'<path d="M9 18.2V6.4l11-2.4v11.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="6.5" cy="18.2" r="2.8"/><circle cx="17.5" cy="15.7" r="2.8"/>',
  sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  bank:'<path d="M12 2.8 21 7.6v1.6H3V7.6Z"/><rect x="4.6" y="10.6" width="2.6" height="7"/><rect x="10.7" y="10.6" width="2.6" height="7"/><rect x="16.8" y="10.6" width="2.6" height="7"/><rect x="3" y="18.6" width="18" height="2.6" rx=".6"/>',
  cart:'<path d="M3 4h2.4l2.1 10.2c.1.5.6.8 1.1.8h8.6c.5 0 .9-.3 1-.8L20 7.5H6.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19.3" r="1.7"/><circle cx="17" cy="19.3" r="1.7"/>',
  tag:'<path d="M3.5 4.8v6.4l9.2 9.2a1.6 1.6 0 0 0 2.3 0l5.4-5.4a1.6 1.6 0 0 0 0-2.3L11.2 3.5H4.8c-.7 0-1.3.6-1.3 1.3Zm4.3 1.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"/>',
  flag:'<path d="M5 21V4M5 4.5c4-2 6 2 10 0s4 0 4 0v8.5s-1-1.5-4 0-6-2-10 0" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',
  up:'<path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
  tap:'<path d="M9.5 11V5.5a1.8 1.8 0 0 1 3.6 0V10l4.6.9c1.3.3 2.2 1.5 2 2.8l-.7 4.9a3 3 0 0 1-3 2.6h-4.4c-.9 0-1.7-.4-2.3-1.1l-3.7-4.6a1.6 1.6 0 0 1 2.4-2.1Z"/><path d="M6.3 7.3a5 5 0 0 1 10-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>',
  swap:'<path d="M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',
  bag:'<path d="M5 8h14l-1 12a1.4 1.4 0 0 1-1.4 1.3H7.4A1.4 1.4 0 0 1 6 20Z"/><path d="M8.8 10V7a3.2 3.2 0 0 1 6.4 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  userplus:'<circle cx="9.5" cy="8" r="4"/><path d="M2.5 20c0-3.6 3.2-6.2 7-6.2s7 2.6 7 6.2c0 .5-.4.8-.8.8H3.3c-.4 0-.8-.3-.8-.8Z"/><path d="M19 7.5v6M16 10.5h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  crown:'<path d="M3 7.5 7.5 12 12 5l4.5 7L21 7.5l-1.8 11H4.8Z"/>',
  fire:'<path d="M12 21.5c-4 0-7-2.8-7-6.6 0-3.4 2.5-5.5 3.8-8.2.4 1.7 1.2 2.8 2.2 3.4.2-3.3 1.9-6 4.3-7.6-.4 2.8.7 4.5 2.1 6.3 1.3 1.7 2.6 3.6 2.6 6.1 0 3.8-3 6.6-8 6.6Z"/>',
  eye:'<path d="M12 5.5c5 0 8.6 4.2 9.5 6.5-.9 2.3-4.5 6.5-9.5 6.5S3.4 14.3 2.5 12C3.4 9.7 7 5.5 12 5.5Zm0 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/>',
  trash:'<path d="M9 3.5h6l.6 1.5H20v2H4V5h4.4ZM5.6 8.5h12.8l-.9 11.2a1.6 1.6 0 0 1-1.6 1.5H8.1a1.6 1.6 0 0 1-1.6-1.5Z"/>',
  report:'<path d="M12 3 2.5 20h19Z"/><path d="M12 9.5v5M12 17v.4" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>',
  pencil:'<path d="M15.6 4.2a2 2 0 0 1 2.8 0l1.4 1.4a2 2 0 0 1 0 2.8L9 19.2l-4.9 1 1-4.9Z"/>',
  car:'<path d="M5.2 10.4 7 6.3A2.2 2.2 0 0 1 9 5h6a2.2 2.2 0 0 1 2 1.3l1.8 4.1A2.6 2.6 0 0 1 21 13v4.2a1 1 0 0 1-1 1h-1.2a2 2 0 0 1-3.6 0H8.8a2 2 0 0 1-3.6 0H4a1 1 0 0 1-1-1V13a2.6 2.6 0 0 1 2.2-2.6Zm2.4-.4h8.8l-1.3-3H8.9Z"/>',
  bike:'<circle cx="5.5" cy="16.5" r="3.6" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="18.5" cy="16.5" r="3.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M5.5 16.5 9 10h6l3.5 6.5M9 10 7.5 7h-2M15 10l-1.5-3.5h2.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  sparkle:'<path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z"/><path d="M19 15c.3 2 1.2 2.9 3 3.2-1.8.3-2.7 1.2-3 3.2-.3-2-1.2-2.9-3-3.2 1.8-.3 2.7-1.2 3-3.2Z" opacity=".7"/>',
  sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  gift:'<rect x="3.5" y="8" width="17" height="4.5" rx="1"/><path d="M5 12.5h14V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z"/><path d="M12 8v13M12 8C9.5 8 7 7.5 7 5.6 7 4 9.2 3.4 12 8Zm0 0c2.5 0 5-.5 5-2.4C17 4 14.8 3.4 12 8Z" fill="none" stroke="var(--bg,#000)" stroke-width="1.6"/>',
  mega:'<path d="M3.5 9.5h3l9-5v15l-9-5h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z"/><path d="m7 14.5 1.5 5h3l-1.6-5" /><path d="M18.5 9a3.5 3.5 0 0 1 0 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  shield:'<path d="M12 2.5 20 5.5v6c0 5-3.4 8.8-8 10-4.6-1.2-8-5-8-10v-6Z"/>',
  clock:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  sticker:'<path d="M5 3.5h14A1.5 1.5 0 0 1 20.5 5v8.5l-7 7H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Z"/><path d="M20.5 13.5h-5.5a1.5 1.5 0 0 0-1.5 1.5v5.5" fill="none" stroke="var(--bg,#000)" stroke-width="1.5" opacity=".5"/>',
  dice:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.3" cy="8.3" r="1.6" fill="var(--bg,#000)"/><circle cx="15.7" cy="15.7" r="1.6" fill="var(--bg,#000)"/><circle cx="12" cy="12" r="1.6" fill="var(--bg,#000)"/>',
  bolt:'<path d="M13.5 2 4.5 13.5h6l-1 8.5 9-11.5h-6Z"/>',
  speed:'<path d="M12 4a9 9 0 0 0-9 9c0 1.9.6 3.7 1.6 5.2h14.8A9 9 0 0 0 12 4Zm4.6 4.7-3.3 5.4a1.8 1.8 0 1 1-2.5-2.3Z"/>',
  hourglass:'<path d="M6 2.8h12v2c0 3-2.2 5-4.4 7.2 2.2 2.2 4.4 4.2 4.4 7.2v2H6v-2c0-3 2.2-5 4.4-7.2C8.2 9.8 6 7.8 6 4.8Z"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.4v.4" stroke="var(--bg,#000)" stroke-width="2.4" stroke-linecap="round"/>',
  person2:'<circle cx="8.5" cy="8" r="3.6"/><circle cx="16.5" cy="9" r="3"/><path d="M1.8 19.5c0-3.3 3-5.6 6.7-5.6s6.7 2.3 6.7 5.6c0 .4-.3.7-.7.7H2.5c-.4 0-.7-.3-.7-.7Z"/><path d="M16.2 13.6c3.3 0 6 2 6 5 0 .4-.3.7-.7.7h-4.3c0-2.2-.7-4-2.3-5.4.4-.2.9-.3 1.3-.3Z"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  chart:'<path d="M3.5 18.5 9 12.5l4 3.5 7.5-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  ticket:'<path d="M3.5 7a1.5 1.5 0 0 1 1.5-1.5h14A1.5 1.5 0 0 1 20.5 7v2.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17v-2.5a2.5 2.5 0 0 0 0-5Z"/>',
  play:'<path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z"/>',
  skipf:'<path d="M4 5.2v13.6a.9.9 0 0 0 1.4.8l9.6-6.8a1 1 0 0 0 0-1.6L5.4 4.4A.9.9 0 0 0 4 5.2Z"/><rect x="16.5" y="4.5" width="3.5" height="15" rx="1.2"/>',
  skipb:'<path d="M20 5.2v13.6a.9.9 0 0 1-1.4.8L9 12.8a1 1 0 0 1 0-1.6l9.6-6.8a.9.9 0 0 1 1.4.8Z"/><rect x="4" y="4.5" width="3.5" height="15" rx="1.2"/>',
  pause:'<rect x="5.5" y="4" width="4.5" height="16" rx="1.4"/><rect x="14" y="4" width="4.5" height="16" rx="1.4"/>',
  brake:'<rect x="4" y="5" width="16" height="14" rx="3.5"/><path d="M8 9h8M8 12h8M8 15h8" stroke="var(--bg,#000)" stroke-width="1.6" opacity=".55"/>',
  gas:'<rect x="6.5" y="2.5" width="11" height="19" rx="3.5"/><path d="M9.5 6.5h5M9.5 10h5M9.5 13.5h5M9.5 17h5" stroke="var(--bg,#000)" stroke-width="1.6" opacity=".55"/>',
  fuel:'<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3h7A1.5 1.5 0 0 1 14 4.5V20H4Zm2.5 1.5v4h5V6Z"/><path d="M14 8h2.2a1.3 1.3 0 0 1 1.3 1.3v7.2a1.5 1.5 0 0 0 3 0V8.5L18 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  coin:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.4"/><path d="M8.6 15.6V8.4l3.4 4.2 3.4-4.2v7.2" fill="none" stroke="rgba(0,0,0,.42)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  heart:'<path d="M12 20.3s-7.8-4.6-9.2-9.6C1.9 7.4 4 4.4 7.2 4.4c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.2 0 5.3 3 4.4 6.3-1.4 5-9.2 9.6-9.2 9.6Z"/>',
  heartO:'<path d="M12 19.6s-7.3-4.3-8.6-9C2.6 7.6 4.5 5.1 7.3 5.1c1.9 0 3.5 1.1 4.7 2.9 1.2-1.8 2.8-2.9 4.7-2.9 2.8 0 4.7 2.5 3.9 5.5-1.3 4.7-8.6 9-8.6 9Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  chat:'<path d="M4.5 4h15A2.5 2.5 0 0 1 22 6.5v9a2.5 2.5 0 0 1-2.5 2.5H10l-4.6 3.6c-.5.4-1.4 0-1.4-.7V18h.5A2.5 2.5 0 0 1 2 15.5v-9A2.5 2.5 0 0 1 4.5 4Z"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  history:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M4 4.5v4h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 8v4.5l3 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  faceid:'<path d="M3.5 8V6a2.5 2.5 0 0 1 2.5-2.5h2M16 3.5h2A2.5 2.5 0 0 1 20.5 6v2M20.5 16v2a2.5 2.5 0 0 1-2.5 2.5h-2M8 20.5H6A2.5 2.5 0 0 1 3.5 18v-2M8.5 9v1.5M15.5 9v1.5M12 9v4.5h-1M9 16c1.7 1.3 4.3 1.3 6 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  repeat:'<path d="M17 3.5l3 3-3 3M20 6.5H8.5A4.5 4.5 0 0 0 4 11v.5M7 20.5l-3-3 3-3M4 17.5h11.5A4.5 4.5 0 0 0 20 13v-.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  repeat1:'<path d="M17 3.5l3 3-3 3M20 6.5H8.5A4.5 4.5 0 0 0 4 11v.5M7 20.5l-3-3 3-3M4 17.5h11.5A4.5 4.5 0 0 0 20 13v-.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.2 10.4l1.6-1v5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  shuffle:'<path d="M3.5 7h3.2c1.4 0 2.7.7 3.5 1.8l3.6 5.4c.8 1.1 2.1 1.8 3.5 1.8h3.2M17.5 4l3 3-3 3M17.5 14l3 3-3 3M3.5 17h3.2c1.4 0 2.7-.7 3.5-1.8M14 8.8c.8-1.1 2.1-1.8 3.5-1.8h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  idc:'<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M6.5 9.5h3M6.5 12.5h5M14.5 9.5h3v5h-3z" fill="none" stroke="var(--bg,#000)" stroke-width="1.6" stroke-linecap="round"/>',
  medal:'<path d="M7 2.5h4l1 4-3 1.5ZM17 2.5h-4l-1 4 3 1.5Z" opacity=".7"/><circle cx="12" cy="14.5" r="6.5"/><path d="M12 11l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3Z" fill="var(--bg,#000)" opacity=".5"/>',
  blat:'<rect x="2" y="5.5" width="20" height="13" rx="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 5.5v13" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".65"/><path d="M9.3 8.1l1.15 2.35 2.6.35-1.9 1.85.45 2.6-2.3-1.22-2.3 1.22.45-2.6-1.9-1.85 2.6-.35Z"/>'
};
const ic=(n,cls)=>'<svg class="ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+(P[n]||'')+'</svg>';
// \u043c\u043e\u043d\u0435\u0442\u044b, \u043a\u043b\u044e\u0447\u0438 \u0438 \u0431\u043b\u0430\u0442 \u0432 \u0440\u0430\u0437\u043c\u0435\u0442\u043a\u0435: \u0447\u0438\u0441\u043b\u043e \u0438 \u0437\u043d\u0430\u0447\u043e\u043a
const COIN=n=>'<span class="num">'+fmtN(n)+'</span><i class="coin"></i>';
const KEYS=n=>ic('key','kk')+'<span class="num">'+fmtN(n)+'</span>';
const STAR=n=>ic('star')+'<span class="num">'+fmtN(n)+'</span>';
const BLAT=n=>ic('blat','bl-ic')+'<span class="num">'+fmtN(n)+'</span>';

/* ---------- \u043e\u0442\u043a\u043b\u0438\u043a: \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044f \u0438 \u0437\u0432\u0443\u043a ---------- */
const Haptic={
  tap(){try{TGW&&TGW.HapticFeedback&&TGW.HapticFeedback.impactOccurred('light')}catch(e){}},
  soft(){try{TGW&&TGW.HapticFeedback&&TGW.HapticFeedback.impactOccurred('soft')}catch(e){}},
  heavy(){try{TGW&&TGW.HapticFeedback&&TGW.HapticFeedback.impactOccurred('heavy')}catch(e){}},
  tick(){try{TGW&&TGW.HapticFeedback&&TGW.HapticFeedback.selectionChanged()}catch(e){}},
  ok(){try{TGW&&TGW.HapticFeedback&&TGW.HapticFeedback.notificationOccurred('success')}catch(e){}},
  err(){try{TGW&&TGW.HapticFeedback&&TGW.HapticFeedback.notificationOccurred('error')}catch(e){}}
};
const Snd=(()=>{
  let ac=null;const on=()=>lsGet('nomera2_snd')!=='0';
  function ctx(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){ac=null}}if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});return ac}
  function blip(f,d,type,vol,slide){if(!on())return;const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,a.currentTime);if(slide)o.frequency.exponentialRampToValueAtTime(slide,a.currentTime+d);g.gain.setValueAtTime(vol||.06,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+d+.02)}
  return{
    on,set(v){lsSet('nomera2_snd',v?'1':'0')},ctx,
    tick(){blip(1800,.03,'square',.025)},
    win(lv){const a=[523,659,784,1047,1319];for(let i=0;i<=Math.min(4,lv+1);i++)setTimeout(()=>blip(a[i],.18,'triangle',.07),i*90)},
    coin(){blip(1320,.08,'square',.04);setTimeout(()=>blip(1760,.12,'square',.04),70)},
    bad(){blip(220,.25,'sawtooth',.05,110)},
    pop(){blip(660,.06,'sine',.06,990)}
  };
})();

/* ---------- \u0432\u0440\u0435\u043c\u044f \u0438 \u0441\u043a\u043b\u043e\u043d\u0435\u043d\u0438\u044f ---------- */
function plural(n,a,b,c){n=Math.abs(n)%100;const m=n%10;return n>10&&n<20?c:m>1&&m<5?b:m===1?a:c}
function ago(t){const s=Math.max(0,(now()-t)/1000);if(s<60)return'\u0442\u043e\u043b\u044c\u043a\u043e \u0447\u0442\u043e';const m=Math.floor(s/60);if(m<60)return m+' \u043c\u0438\u043d \u043d\u0430\u0437\u0430\u0434';const h=Math.floor(m/60);if(h<24)return h+' \u0447 \u043d\u0430\u0437\u0430\u0434';const d=Math.floor(h/24);return d+' '+plural(d,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439')+' \u043d\u0430\u0437\u0430\u0434'}
function left(ms){ms=Math.max(0,ms);const m=Math.ceil(ms/60000);if(m<60)return m+' \u043c\u0438\u043d';const h=Math.floor(m/60);if(h<48)return h+' \u0447 '+(m%60)+' \u043c\u0438\u043d';const d=Math.floor(h/24);return d+' '+plural(d,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439')}
function dateRu(t){return new Date(t).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}

/* ---------- 2.6.2: \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435 \u043f\u043e \u043f\u043b\u0430\u0442\u0444\u043e\u0440\u043c\u0435 ----------
   Android \u2014 Material You (Material 3): \u043f\u043b\u043e\u0442\u043d\u044b\u0435 \u0446\u0432\u0435\u0442\u043d\u044b\u0435 \u043f\u043e\u0432\u0435\u0440\u0445\u043d\u043e\u0441\u0442\u0438, \u0431\u0435\u0437 \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u044f \u0438 \u0441\u0442\u0435\u043a\u043b\u0430.
   iPhone \u0438 \u043e\u0441\u0442\u0430\u043b\u044c\u043d\u044b\u0435 \u2014 Liquid Glass. \u0412 \u00ab\u0410\u043a\u043a\u0430\u0443\u043d\u0442\u0435\u00bb \u2192 \u00ab\u041e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435\u00bb \u043c\u043e\u0436\u043d\u043e \u0432\u044b\u0431\u0440\u0430\u0442\u044c \u0432\u0440\u0443\u0447\u043d\u0443\u044e
   (nomera26_style: auto / md / glass) \u2014 \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440, \u0447\u0442\u043e\u0431\u044b \u043d\u0430 iPhone \u043f\u043e\u0441\u043c\u043e\u0442\u0440\u0435\u0442\u044c, \u043a\u0430\u043a \u0438\u0433\u0440\u0430 \u0432\u044b\u0433\u043b\u044f\u0434\u0438\u0442 \u043d\u0430 Android.
   \u041f\u0430\u043b\u0438\u0442\u0440\u0430 Material \u0441\u0442\u0440\u043e\u0438\u0442\u0441\u044f \u0438\u0437 \u0446\u0432\u0435\u0442\u0430 \u043a\u043d\u043e\u043f\u043e\u043a \u0442\u0435\u043c\u044b Telegram (\u043d\u0430 Pixel \u0446\u0432\u0435\u0442\u0430 \u0431\u0435\u0440\u0443\u0442\u0441\u044f \u0438\u0437 \u043e\u0431\u043e\u0435\u0432, \u043d\u043e Telegram \u0438\u0445 \u043d\u0435 \u043e\u0442\u0434\u0430\u0451\u0442). */
const Style=(()=>{
  const H=document.documentElement;
  const plat=()=>{try{return String((TGW&&TGW.platform)||'')}catch(e){return''}};
  const android=()=>{const p=plat();if(/android/i.test(p))return true;if(/^(ios|macos|tdesktop|weba|webk|web)$/i.test(p))return false;return/Android/.test(navigator.userAgent)};
  const get=()=>{const v=lsGet('nomera26_style');return v==='md'||v==='glass'?v:'auto'};
  const want=()=>{const v=get();return v==='md'||(v==='auto'&&android())};
  // --- \u0446\u0432\u0435\u0442: sRGB <-> OKLCH (\u0440\u0430\u0432\u043d\u043e\u043c\u0435\u0440\u043d\u044b\u0435 \u043f\u043e \u044f\u0440\u043a\u043e\u0441\u0442\u0438 \u0442\u043e\u043d\u0430, \u043a\u0430\u043a \u0442\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0435 \u043f\u0430\u043b\u0438\u0442\u0440\u044b Material) ---
  const lin=c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);
  const gam=c=>c<=.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-.055;
  function toLch(hex){
    let h=String(hex||'').trim().replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');
    if(!/^[0-9a-f]{6}$/i.test(h))return null;
    const r=lin(parseInt(h.slice(0,2),16)/255),g=lin(parseInt(h.slice(2,4),16)/255),b=lin(parseInt(h.slice(4,6),16)/255);
    const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
    const L=.2104542553*l+.793617785*m-.0040720468*s,A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;
    return{L,C:Math.hypot(A,B),h:Math.atan2(B,A)};
  }
  // \u0442\u043e\u043d \u0441 \u044f\u0440\u043a\u043e\u0441\u0442\u044c\u044e L \u0438 \u043d\u0430\u0441\u044b\u0449\u0435\u043d\u043d\u043e\u0441\u0442\u044c\u044e C; \u0435\u0441\u043b\u0438 \u0446\u0432\u0435\u0442 \u043d\u0435 \u043f\u043e\u043c\u0435\u0449\u0430\u0435\u0442\u0441\u044f \u0432 sRGB \u2014 \u043d\u0430\u0441\u044b\u0449\u0435\u043d\u043d\u043e\u0441\u0442\u044c \u0443\u043c\u0435\u043d\u044c\u0448\u0430\u0435\u0442\u0441\u044f
  function tone(L,C,h){
    for(let i=0;i<40;i++,C*=.9){
      const A=C*Math.cos(h),B=C*Math.sin(h);
      const l=Math.pow(L+.3963377774*A+.2158037573*B,3),m=Math.pow(L-.1055613458*A-.0638541728*B,3),s=Math.pow(L-.0894841775*A-1.291485548*B,3);
      const rgb=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
      if(rgb.every(v=>v>=-.0005&&v<=1.0005)||C<.002)return'#'+rgb.map(v=>('0'+Math.round(Math.max(0,Math.min(1,gam(Math.max(0,v))))*255).toString(16)).slice(-2)).join('');
    }
    return'#808080';
  }
  const ORANGE=toLch('#ff8a00'),GOLD=toLch('#ffc83d');
  // \u0446\u0432\u0435\u0442 \u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430: 'tg' (\u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e) \u2014 \u0438\u0437 \u0442\u0435\u043c\u044b Telegram, \u0438\u043d\u0430\u0447\u0435 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0439 \u0438\u0433\u0440\u043e\u043a\u043e\u043c (#rrggbb).
  // 2.6.3: \u043e\u0431\u0449\u0438\u0439 \u0434\u043b\u044f Material \u0438 Liquid Glass. \u041a\u0440\u0430\u0441\u0438\u0442 \u0432\u043a\u043b\u0430\u0434\u043a\u0443, \u043a\u0430\u043f\u043b\u044e, \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0438, \u0433\u043b\u0430\u0432\u043d\u044b\u0435 \u043a\u043d\u043e\u043f\u043a\u0438 (\u00ab\u041e\u0442\u043a\u0440\u044b\u0442\u044c\u00bb, \u00ab\u041a\u0443\u043f\u0438\u0442\u044c\u00bb,
  // \u00ab\u0417\u0430\u0431\u0440\u0430\u0442\u044c\u00bb), \u0441\u0441\u044b\u043b\u043a\u0438, \u043f\u043e\u043b\u043e\u0441\u043a\u0438 \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441\u0430, \u043b\u0451\u0433\u043a\u0438\u0439 \u043e\u0442\u0442\u0435\u043d\u043e\u043a \u0441\u0442\u0435\u043a\u043b\u0430. \u041d\u0435 \u043c\u0435\u043d\u044f\u044e\u0442\u0441\u044f \u0446\u0432\u0435\u0442\u0430 \u0441\u043e \u0441\u043c\u044b\u0441\u043b\u043e\u043c: \u043c\u043e\u043d\u0435\u0442\u044b \u0438 \u0437\u043e\u043b\u043e\u0442\u043e, Stars,
  // \u0440\u0435\u0434\u043a\u043e\u0441\u0442\u0438, \u043e\u0448\u0438\u0431\u043a\u0438 \u0438 \u043f\u0440\u0435\u0434\u0443\u043f\u0440\u0435\u0436\u0434\u0435\u043d\u0438\u044f, \u0446\u0432\u0435\u0442\u0430 \u043d\u043e\u043c\u0435\u0440\u043e\u0432 (\u0443 \u043d\u0438\u0445 \u0441\u0432\u043e\u0438 \u043f\u0435\u0440\u0435\u043c\u0435\u043d\u043d\u044b\u0435: --gold, --red, \u0446\u0432\u0435\u0442\u0430 \u0440\u0435\u0434\u043a\u043e\u0441\u0442\u0435\u0439)
  const seedGet=()=>{const v=lsGet('nomera26_seed');return v&&/^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():'tg'};
  function seed(){
    const own=seedGet();if(own!=='tg'){const c=toLch(own);if(c)return c}
    let tp={};try{tp=(TGW&&TGW.themeParams)||{}}catch(e){}
    for(const k of ['button_color','accent_text_color','link_color']){const c=toLch(tp[k]);if(c&&c.C>=.05)return c}
    return ORANGE; // \u043d\u0435\u0442 Telegram \u0438\u043b\u0438 \u0442\u0435\u043c\u0430 \u0431\u0435\u0437 \u0446\u0432\u0435\u0442\u0430 (\u0447\u0451\u0440\u043d\u043e-\u0431\u0435\u043b\u0430\u044f) \u2014 \u0446\u0432\u0435\u0442 \u0438\u0433\u0440\u044b
  }
  // \u0446\u0432\u0435\u0442 \u0430\u043a\u0446\u0435\u043d\u0442\u0430 \u0434\u043b\u044f \u0441\u0442\u0435\u043a\u043b\u0430: \u0441\u0432\u043e\u0439, \u0438\u043d\u0430\u0447\u0435 \u043a\u043d\u043e\u043f\u043a\u0438 \u0442\u0435\u043c\u044b Telegram, \u0438\u043d\u0430\u0447\u0435 \u043e\u0440\u0430\u043d\u0436\u0435\u0432\u044b\u0439 \u0438\u0433\u0440\u044b
  function seedHex(){
    const own=seedGet();if(own!=='tg')return own;
    let tp={};try{tp=(TGW&&TGW.themeParams)||{}}catch(e){}
    for(const k of ['button_color','accent_text_color','link_color']){const c=toLch(tp[k]);if(c&&c.C>=.05)return'#'+String(tp[k]).trim().replace('#','').toLowerCase()}
    return'#ff8a00';
  }
  const rgbOf=hex=>{const h=hex.replace('#','');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
  const lumOf=hex=>{const c=rgbOf(hex).map(v=>lin(v/255));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
  const PRESETS=new Set(['#ff8a00','#2f7de1','#1fa67a','#8a5cf6','#e5484d','#0fa5b8','#d6409f','#7a7f87']);
  // \u0442\u0435\u043a\u0441\u0442 \u043d\u0430 \u0430\u043a\u0446\u0435\u043d\u0442\u043d\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u0435 \u2014 \u0431\u0435\u043b\u044b\u0439 \u0438\u043b\u0438 \u0447\u0451\u0440\u043d\u044b\u0439 \u043f\u043e \u043a\u043e\u043d\u0442\u0440\u0430\u0441\u0442\u0443. \u041f\u043e\u0440\u043e\u0433 2.3 \u0434\u043b\u044f \u0433\u043e\u0442\u043e\u0432\u044b\u0445 \u0446\u0432\u0435\u0442\u043e\u0432 \u0438 \u0442\u0435\u043c\u044b Telegram (\u0431\u0435\u043b\u044b\u0439 \u043d\u0430 \u043e\u0440\u0430\u043d\u0436\u0435\u0432\u043e\u043c,
  // \u0437\u0435\u043b\u0451\u043d\u043e\u043c \u0438 \u0441\u0438\u043d\u0435\u043c, \u043a\u0430\u043a \u0432 iOS), \u0438 3.0 \u0434\u043b\u044f \u0441\u0432\u043e\u0435\u0433\u043e \u0446\u0432\u0435\u0442\u0430 \u043f\u043e \u043f\u0440\u0430\u0432\u0438\u043b\u0430\u043c Liquid Glass
  const onOf=hex=>{const h=String(hex||'').toLowerCase(),custom=seedGet()!=='tg'&&!PRESETS.has(h);return 1.05/(lumOf(h)+.05)>=(custom?3:2.3)?'#ffffff':'#000000'};
  const rgba=(hex,a)=>'rgba('+rgbOf(hex).join(',')+','+a+')';
  function accent(){
    const hex=seedHex(),c=toLch(hex)||ORANGE;
    return{acc:hex,acc2:tone(Math.min(.95,c.L+.08),c.C*.9,c.h),on:onOf(hex),sh:rgba(hex,.32),soft:rgba(hex,.1),tint:rgba(hex,.06)};
  }
  // \u0440\u043e\u043b\u0438 Material 3 -> \u043f\u0435\u0440\u0435\u043c\u0435\u043d\u043d\u044b\u0435 CSS. \u0422\u043e\u043d\u044b \u043f\u043e\u0434\u043e\u0431\u0440\u0430\u043d\u044b \u0432\u0440\u0443\u0447\u043d\u0443\u044e \u043f\u043e\u0434 \u0442\u0451\u043c\u043d\u0443\u044e \u0438 \u0441\u0432\u0435\u0442\u043b\u0443\u044e \u0442\u0435\u043c\u0443
  function palette(dark){
    const S=seed(),h=S.h,c=S.C,n=Math.min(c*.12,.012),nv=Math.min(c*.2,.02);
    const T=dark?{
      pri:[.80,Math.min(c,.13)],onpri:[.28,Math.min(c,.08)],pc:[.38,Math.min(c,.09)],onpc:[.92,.04],
      sc:[.37,Math.min(c*.4,.05)],onsc:[.92,.03],
      s:[.165,n],s1:[.195,n],s2:[.215,n],s3:[.25,n],s4:[.29,n],
      ons:[.93,n*.6],onsv:[.79,nv],ol:[.6,nv],olv:[.38,nv],inv:[.92,n],oninv:[.25,n],inverr:[.5,.17]
    }:{
      pri:[.5,Math.min(c,.15)],onpri:[1,0],pc:[.91,Math.min(c,.06)],onpc:[.3,Math.min(c,.08)],
      sc:[.9,Math.min(c*.4,.045)],onsc:[.28,.04],
      s:[.985,n*.6],s1:[.965,n],s2:[.945,n],s3:[.925,n],s4:[.905,n],
      ons:[.22,n],onsv:[.45,nv],ol:[.6,nv],olv:[.86,nv],inv:[.3,n],oninv:[.95,n*.6],inverr:[.8,.12]
    };
    const v={};for(const k in T)v[k]=tone(T[k][0],T[k][1],k==='inverr'?.5:h);
    // \u043e\u0440\u0430\u043d\u0436\u0435\u0432\u044b\u0439 \u0438\u0433\u0440\u044b \u0438 \u0437\u043e\u043b\u043e\u0442\u043e \u0437\u0432\u0451\u0437\u0434 \u2014 \u0442\u043e\u0436\u0435 \u0442\u043e\u043d\u0430\u043c\u0438 Material
    v.acc=dark?tone(.8,.15,ORANGE.h):tone(.62,.17,ORANGE.h);v.onacc=dark?tone(.3,.08,ORANGE.h):'#ffffff';
    v.tc=dark?tone(.42,.08,GOLD.h):tone(.92,.09,GOLD.h);v.ontc=dark?tone(.93,.08,GOLD.h):tone(.33,.07,GOLD.h);
    return v;
  }
  const VARS={'--md-pri':'pri','--md-on-pri':'onpri','--md-pc':'pc','--md-on-pc':'onpc','--md-sc':'sc','--md-on-sc':'onsc',
    '--md-s':'s','--md-s1':'s1','--md-s2':'s2','--md-s3':'s3','--md-s4':'s4','--md-on-s':'ons','--md-on-sv':'onsv','--md-ol':'ol','--md-olv':'olv',
    '--md-inv':'inv','--md-on-inv':'oninv','--md-inv-err':'inverr','--md-acc':'acc','--md-on-acc':'onacc','--md-tc':'tc','--md-on-tc':'ontc',
    // \u0441\u0442\u0430\u0440\u044b\u0435 \u043f\u0435\u0440\u0435\u043c\u0435\u043d\u043d\u044b\u0435 \u0438\u0433\u0440\u044b \u2014 \u043d\u0430 \u043f\u043e\u0432\u0435\u0440\u0445\u043d\u043e\u0441\u0442\u0438 Material (\u0441\u0442\u0435\u043a\u043b\u043e \u043d\u0430 Android \u043d\u0435 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u0442\u0441\u044f)
    '--bg':'s','--card':'s2','--card2':'s3','--card3':'s4','--elev':'s1','--text':'ons','--text2':'onsv','--text3':'ol','--sep':'olv',
    '--fill':'s4','--fill2':'s3','--fill3':'s2','--glass':'s3','--glass-strong':'s3','--lg-tint':'s3','--lg-tint-strong':'s1','--lg-bar':'s2','--lg-sel':'sc'};
  const FLAT={'--lg-sheen':'transparent','--lg-hi':'transparent','--lg-lo':'transparent','--lg-rim-a':'transparent','--lg-rim-b':'transparent','--lg-sh':'0 0 0 transparent','--glass-hi':'transparent','--glass-b':'transparent','--glass-sh':'0 0 0 transparent'};
  let on=false,cur=null,acc=null;
  function paint(theme){
    on=want();H.classList.toggle('md',on);
    if(!on){
      for(const k in VARS)H.style.removeProperty(k);for(const k in FLAT)H.style.removeProperty(k);cur=null;
      acc=accent();
    }else{
      cur=palette(theme!=='light');
      for(const k in VARS)H.style.setProperty(k,cur[VARS[k]]);for(const k in FLAT)H.style.setProperty(k,FLAT[k]);
      const a=accent();acc={acc:cur.pri,acc2:cur.pc,on:cur.onpri,sh:'transparent',soft:a.soft,tint:'transparent'};
    }
    H.style.setProperty('--accent',acc.acc);H.style.setProperty('--accent2',acc.acc2);H.style.setProperty('--on-accent',acc.on);
    H.style.setProperty('--accent-sh',acc.sh);H.style.setProperty('--accent-soft',acc.soft);H.style.setProperty('--lg-acc',acc.tint);
  }
  return{get,android,paint,seedGet,
    setSeed(v){lsSet('nomera26_seed',v&&/^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():'tg');Theme.apply();document.dispatchEvent(new Event('stylechange'))},
    set(v){lsSet('nomera26_style',v==='md'||v==='glass'?v:'');Theme.apply();document.dispatchEvent(new Event('stylechange'))},
    get on(){return on},get colors(){return cur},get accent(){return acc},
    label(){const v=get();return v==='md'?'Material You':v==='glass'?'Liquid Glass':'\u0410\u0432\u0442\u043e'},
    now(){return on?'Material You':'Liquid Glass'},
    test:{toLch,tone,palette,onOf,seedHex}};
})();

/* ---------- \u0442\u0435\u043c\u0430 ---------- */
const Theme={
  get(){return lsGet('nomera2_theme')||'system'},
  set(v){lsSet('nomera2_theme',v);Theme.apply()},
  resolved(){const v=Theme.get();if(v!=='system')return v;if(TG&&TG.colorScheme)return TG.colorScheme==='light'?'light':'dark';try{return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch(e){return'dark'}},
  apply(){
    const t=Theme.resolved();document.documentElement.setAttribute('data-theme',t);
    // 2.6.2: \u043d\u0430 Android (Material You) \u0444\u043e\u043d \u0438 \u043f\u043e\u043b\u043e\u0441\u0430 \u0441\u043d\u0438\u0437\u0443 \u2014 \u0446\u0432\u0435\u0442\u0430 \u043f\u043e\u0432\u0435\u0440\u0445\u043d\u043e\u0441\u0442\u0435\u0439 Material
    Style.paint(t);const mc=Style.colors;
    const bg=mc?mc.s:t==='light'?'#f2f2f7':'#000000',bb=mc?mc.s2:bg;
    try{const m=qs('meta[name=theme-color]');if(m)m.setAttribute('content',bg)}catch(e){}
    try{if(TG){if(TG.setHeaderColor)TG.setHeaderColor(bg);if(TG.setBackgroundColor)TG.setBackgroundColor(bg);if(TG.setBottomBarColor)TG.setBottomBarColor(bb)}}catch(e){}
    document.dispatchEvent(new Event('themechange'));
  }
};
Theme.apply();
try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>{if(Theme.get()==='system'&&!TG)Theme.apply()})}catch(e){}
if(TG){
  try{TG.ready();TG.expand();if(TG.disableVerticalSwipes)TG.disableVerticalSwipes();if(TG.enableClosingConfirmation&&false)TG.enableClosingConfirmation()}catch(e){}
  try{TG.onEvent('themeChanged',()=>{if(Theme.get()==='system'||Style.on)Theme.apply()})}catch(e){}
}

/* ---------- \u0442\u0435\u043a\u0441\u0442\u0443\u0440\u0430 \u0438\u0437\u043d\u043e\u0441\u0430 \u0434\u043b\u044f \u043d\u043e\u043c\u0435\u0440\u043e\u0432: \u0433\u0435\u043d\u0435\u0440\u0438\u0440\u0443\u0435\u0442\u0441\u044f \u043e\u0434\u0438\u043d \u0440\u0430\u0437 ---------- */
const WEAR_TEX=(()=>{
  try{
    const cv=document.createElement('canvas');cv.width=256;cv.height=64;const c=cv.getContext('2d');
    let s=12345;const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
    for(let i=0;i<900;i++){const a=r()*.5;c.fillStyle='rgba(60,50,40,'+a+')';const w=1+r()*2.4;c.fillRect(r()*256,r()*64,w,w)}
    c.strokeStyle='rgba(40,35,30,.55)';c.lineCap='round';
    for(let i=0;i<34;i++){c.lineWidth=.4+r()*1.2;c.beginPath();const x=r()*256,y=r()*64,l=8+r()*46,a=(r()-.5)*.9;c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
    for(let i=0;i<10;i++){const g=c.createRadialGradient(0,0,0,0,0,14+r()*20);g.addColorStop(0,'rgba(90,70,50,.35)');g.addColorStop(1,'rgba(90,70,50,0)');c.save();c.translate(r()*256,r()*64);c.fillStyle=g;c.fillRect(-40,-40,80,80);c.restore()}
    return'url('+cv.toDataURL()+')';
  }catch(e){return'none'}
})();
document.documentElement.style.setProperty('--wtex',WEAR_TEX);

/* \u0421\u043f\u0440\u0430\u0432\u043a\u0430 \u0448\u0430\u043d\u0441\u043e\u0432 \u043d\u043e\u043c\u0435\u0440\u043e\u0432: \u0441\u0433\u0435\u043d\u0435\u0440\u0438\u0440\u043e\u0432\u0430\u043d\u043e \u0438\u0437 \u043f\u0440\u0430\u0432\u0438\u043b \u0438\u0433\u0440\u044b (test/gen_oddsdata.cjs). \u041d\u0435 \u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0440\u0443\u043a\u0430\u043c\u0438. */
const ODDS_REF={"ru":{"fmt":"\u0410 123 \u0412\u0421 77","dn":"3 \u0446\u0438\u0444\u0440\u044b, 000 \u043d\u0435 \u0431\u044b\u0432\u0430\u0435\u0442","ln":"\u043f\u0435\u0440\u0432\u0430\u044f \u0431\u0443\u043a\u0432\u0430 + \u0434\u0432\u0435 \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435, 12 \u0431\u0443\u043a\u0432","digits":[["\u0422\u0440\u0438 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",60,0.001001,"777"],["\u0422\u0440\u0438 \u0432\u043e\u0441\u044c\u043c\u0451\u0440\u043a\u0438",40,0.001001,"888"],["\u0422\u0440\u0438 \u0435\u0434\u0438\u043d\u0438\u0446\u044b",30,0.001001,"111"],["\u0422\u0440\u0438 \u0434\u0435\u0432\u044f\u0442\u043a\u0438",30,0.001001,"999"],["\u0410\u0433\u0435\u043d\u0442 007",24,0.001001,"007"],["\u0422\u0440\u0438 \u0448\u0435\u0441\u0442\u0451\u0440\u043a\u0438",24,0.001001,"666"],["\u0422\u0440\u0438 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",20,0.004004,"222, 333, 444"],["\u041c\u0430\u043b\u044b\u0439 \u043d\u043e\u043c\u0435\u0440",14,0.008008,"001, 002, 003"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",10,0.016016,"012, 123, 210"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0441\u043e\u0442\u043d\u044f",8,0.009009,"100, 200, 300"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 911",6,0.001001,"911"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",4,0.09009,"010, 020, 030"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 228",3,0.001001,"228"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 322",3,0.001001,"322"],["\u0421\u0447\u0430\u0441\u0442\u043b\u0438\u0432\u043e\u0435 786",3,0.001001,"786"],["\u041f\u0430\u0440\u0430",1.8,0.159159,"011, 022, 033"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0446\u0438\u0444\u0440\u044b",1,0.703704,"013, 014, 015"]],"letters":[["\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0415\u041a\u0425\u00bb",6,0.000579,"\u0415\u041a\u0425"],["\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0410\u041c\u0420\u00bb",5,0.000579,"\u0410\u041c\u0420"],["\u0421\u0435\u0440\u0438\u044f \u00ab\u041c\u041c\u041c\u00bb",4.5,0.000579,"\u041c\u041c\u041c"],["\u0421\u0435\u0440\u0438\u044f \u00ab\u0410\u0410\u0410\u00bb",4,0.000579,"\u0410\u0410\u0410"],["\u0421\u0435\u0440\u0438\u044f \u00ab\u041e\u041e\u041e\u00bb",4,0.000579,"\u041e\u041e\u041e"],["\u0421\u0435\u0440\u0438\u044f \u00ab\u0425\u0425\u0425\u00bb",4,0.000579,"\u0425\u0425\u0425"],["\u041e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",4,0.004051,"\u0412\u0412\u0412, \u0415\u0415\u0415, \u041a\u041a\u041a"],["\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u041c\u041c\u0420\u00bb",3.5,0.000579,"\u041c\u041c\u0420"],["\u041a\u0440\u044b\u043b\u0430\u0442\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0412\u041e\u0420\u00bb",3,0.000579,"\u0412\u041e\u0420"],["\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u041a\u041c\u0420\u00bb",3,0.000579,"\u041a\u041c\u0420"],["\u0421\u0435\u0440\u0438\u044f \u00ab\u0421\u0421\u0421\u00bb",3,0.000579,"\u0421\u0421\u0421"],["\u0421\u0435\u0440\u0438\u044f \u00ab\u0425\u041a\u0425\u00bb",3,0.000579,"\u0425\u041a\u0425"],["\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0410\u041e\u041e\u00bb",2.5,0.000579,"\u0410\u041e\u041e"],["\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0412\u041e\u041e\u00bb",2.5,0.000579,"\u0412\u041e\u041e"],["\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0421\u0410\u0421\u00bb",2.5,0.000579,"\u0421\u0410\u0421"],["\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0422\u041c\u0420\u00bb",2.5,0.000579,"\u0422\u041c\u0420"],["\u041a\u0440\u044b\u043b\u0430\u0442\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0425\u0415\u0420\u00bb",2.5,0.000579,"\u0425\u0415\u0420"],["\u041a\u0440\u044b\u043b\u0430\u0442\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u041a\u041e\u0422\u00bb",2,0.000579,"\u041a\u041e\u0422"],["\u041a\u0440\u044b\u043b\u0430\u0442\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u00ab\u0422\u041e\u0420\u00bb",1.8,0.000579,"\u0422\u041e\u0420"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1.6,0.075231,"\u0410\u0412\u0410, \u0410\u0415\u0410, \u0410\u041a\u0410"],["\u041f\u0430\u0440\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1.5,0.075231,"\u0410\u0412\u0412, \u0410\u0415\u0415, \u0410\u041a\u041a"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1,0.835069,"\u0410\u0410\u0412, \u0410\u0410\u0415, \u0410\u0410\u041a"]],"regions":[["777","\u041c\u043e\u0441\u043a\u0432\u0430",3.5,0.005459],["977","\u041c\u043e\u0441\u043a\u0432\u0430",2.8,0.005459],["797","\u041c\u043e\u0441\u043a\u0432\u0430",2.6,0.005459],["799","\u041c\u043e\u0441\u043a\u0432\u0430",2.6,0.005459],["199","\u041c\u043e\u0441\u043a\u0432\u0430",2.1,0.007642],["99","\u041c\u043e\u0441\u043a\u0432\u0430",2.3,0.007642],["97","\u041c\u043e\u0441\u043a\u0432\u0430",2.2,0.007642],["197","\u041c\u043e\u0441\u043a\u0432\u0430",2,0.007642],["177","\u041c\u043e\u0441\u043a\u0432\u0430",2,0.007642],["77","\u041c\u043e\u0441\u043a\u0432\u0430",2.4,0.010917],["178","\u0421\u0430\u043d\u043a\u0442-\u041f\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433",1.7,0.00655],["98","\u0421\u0430\u043d\u043a\u0442-\u041f\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433",1.7,0.00655],["78","\u0421\u0430\u043d\u043a\u0442-\u041f\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433",1.8,0.009825],["750","\u041c\u043e\u0441\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.4,0.005459],["790","\u041c\u043e\u0441\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.3,0.005459],["150","\u041c\u043e\u0441\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.3,0.00655],["190","\u041c\u043e\u0441\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.3,0.00655],["50","\u041c\u043e\u0441\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.4,0.009825],["90","\u041c\u043e\u0441\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.4,0.009825],["123","\u041a\u0440\u0430\u0441\u043d\u043e\u0434\u0430\u0440\u0441\u043a\u0438\u0439 \u043a\u0440\u0430\u0439",1.3,0.005459],["93","\u041a\u0440\u0430\u0441\u043d\u043e\u0434\u0430\u0440\u0441\u043a\u0438\u0439 \u043a\u0440\u0430\u0439",1.3,0.00655],["23","\u041a\u0440\u0430\u0441\u043d\u043e\u0434\u0430\u0440\u0441\u043a\u0438\u0439 \u043a\u0440\u0430\u0439",1.3,0.009825]],"rest":[77,0.840609]},"ua":{"fmt":"AA 1234 BC","dn":"4 \u0446\u0438\u0444\u0440\u044b","ln":"\u043a\u043e\u0434 \u043e\u0431\u043b\u0430\u0441\u0442\u0438 + 2 \u0431\u0443\u043a\u0432\u044b \u0438\u0437 12","digits":[["\u041d\u043e\u043c\u0435\u0440 \u043e\u0434\u0438\u043d",90,0.0001,"0001"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",80,0.0001,"7777"],["\u0410\u0433\u0435\u043d\u0442 007",70,0.0001,"0007"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0432\u043e\u0441\u044c\u043c\u0451\u0440\u043a\u0438",60,0.0001,"8888"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0434\u0435\u0432\u044f\u0442\u043a\u0438",50,0.0001,"9999"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0435\u0434\u0438\u043d\u0438\u0446\u044b",45,0.0001,"1111"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",40,0.0005,"2222, 3333, 4444"],["\u041c\u0430\u043b\u044b\u0439 \u043d\u043e\u043c\u0435\u0440",28,0.0007,"0002, 0003, 0004"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",25,0.0014,"0123, 1234, 2345"],["\u0422\u0440\u0438 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",14,0.0018,"0777, 1777, 2777"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0442\u044b\u0441\u044f\u0447\u0430",12,0.0009,"1000, 2000, 3000"],["\u0414\u0432\u0435 \u043f\u0430\u0440\u044b",8,0.009001,"0011, 0022, 0033"],["\u041f\u043e\u0432\u0442\u043e\u0440",8,0.009001,"0101, 0202, 0303"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",7,0.009001,"0110, 0220, 0330"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 1337",6,0.0001,"1337"],["\u0422\u0440\u043e\u0439\u043a\u0430",6,0.014401,"0111, 0222, 0333"],["\u0413\u043e\u0434 \u043d\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043c\u043e\u0441\u0442\u0438 1776",4,0.0001,"1776"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 0911",3,0.0001,"0911"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 9110",2.5,0.0001,"9110"],["\u0421\u043e\u0434\u0435\u0440\u0436\u0438\u0442 911",2.5,0.0015,"1911, 2911, 3911"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0441\u043e\u0442\u043d\u044f",2.5,0.008101,"0100, 0200, 0300"],["\u0413\u043e\u0434 2026",2,0.0001,"2026"],["\u041f\u0430\u0440\u0430",1.6,0.223822,"0010, 0012, 0013"],["\u0413\u043e\u0434 2024",1.5,0.0001,"2024"],["\u0413\u043e\u0434 2025",1.5,0.0001,"2025"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0446\u0438\u0444\u0440\u044b",1,0.718572,"0102, 0103, 0104"]],"letters":[["\u0421\u0435\u0440\u0438\u044f \u043a\u0430\u043a \u0440\u0435\u0433\u0438\u043e\u043d",3,0.006944,"AA \u2026 AA, KA \u2026 KA, BH \u2026 BH"],["\u041f\u0430\u0440\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1.5,0.082912,"AA \u2026 BB, AA \u2026 CC, AA \u2026 EE"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1,0.910144,"AA \u2026 AB, AA \u2026 AC, AA \u2026 AE"]],"regions":[["AA","\u041a\u0438\u0435\u0432",2.5,0.060729],["KA","\u041a\u0438\u0435\u0432",2.2,0.048583],["BH","\u041e\u0434\u0435\u0441\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.5,0.040486],["AX","\u0425\u0430\u0440\u044c\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.4,0.040486],["BC","\u041b\u044c\u0432\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.4,0.040486],["AI","\u041a\u0438\u0435\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.4,0.040486],["AE","\u0414\u043d\u0435\u043f\u0440\u043e\u043f\u0435\u0442\u0440\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1.3,0.040486],["AB","\u0412\u0438\u043d\u043d\u0438\u0446\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["AC","\u0412\u043e\u043b\u044b\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["AM","\u0416\u0438\u0442\u043e\u043c\u0438\u0440\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["AO","\u0417\u0430\u043a\u0430\u0440\u043f\u0430\u0442\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["AP","\u0417\u0430\u043f\u043e\u0440\u043e\u0436\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["AT","\u0418\u0432\u0430\u043d\u043e-\u0424\u0440\u0430\u043d\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["BA","\u041a\u0438\u0440\u043e\u0432\u043e\u0433\u0440\u0430\u0434\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["BE","\u041d\u0438\u043a\u043e\u043b\u0430\u0435\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["BI","\u041f\u043e\u043b\u0442\u0430\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["BK","\u0420\u043e\u0432\u0435\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["BM","\u0421\u0443\u043c\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["BO","\u0422\u0435\u0440\u043d\u043e\u043f\u043e\u043b\u044c\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["BT","\u0425\u0435\u0440\u0441\u043e\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["BX","\u0425\u043c\u0435\u043b\u044c\u043d\u0438\u0446\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["CA","\u0427\u0435\u0440\u043a\u0430\u0441\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["CB","\u0427\u0435\u0440\u043d\u0438\u0433\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486],["CE","\u0427\u0435\u0440\u043d\u043e\u0432\u0438\u0446\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.040486]]},"kz":{"fmt":"123 ABC 01","dn":"3 \u0446\u0438\u0444\u0440\u044b","ln":"3 \u0431\u0443\u043a\u0432\u044b \u0438\u0437 22","digits":[["\u0422\u0440\u0438 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",60,0.001001,"777"],["\u0422\u0440\u0438 \u0432\u043e\u0441\u044c\u043c\u0451\u0440\u043a\u0438",40,0.001001,"888"],["\u0422\u0440\u0438 \u0435\u0434\u0438\u043d\u0438\u0446\u044b",30,0.001001,"111"],["\u0422\u0440\u0438 \u0434\u0435\u0432\u044f\u0442\u043a\u0438",30,0.001001,"999"],["\u0410\u0433\u0435\u043d\u0442 007",24,0.001001,"007"],["\u0422\u0440\u0438 \u0448\u0435\u0441\u0442\u0451\u0440\u043a\u0438",24,0.001001,"666"],["\u0422\u0440\u0438 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",20,0.004004,"222, 333, 444"],["\u041c\u0430\u043b\u044b\u0439 \u043d\u043e\u043c\u0435\u0440",14,0.008008,"001, 002, 003"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",10,0.016016,"012, 123, 210"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0441\u043e\u0442\u043d\u044f",8,0.009009,"100, 200, 300"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 911",6,0.001001,"911"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",4,0.09009,"010, 020, 030"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 228",3,0.001001,"228"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 322",3,0.001001,"322"],["\u0421\u0447\u0430\u0441\u0442\u043b\u0438\u0432\u043e\u0435 786",3,0.001001,"786"],["\u041f\u0430\u0440\u0430",1.8,0.159159,"011, 022, 033"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0446\u0438\u0444\u0440\u044b",1,0.703704,"013, 014, 015"]],"letters":[["\u0411\u0443\u043a\u0432\u044b USA",4,0.000094,"USA"],["\u0422\u0440\u0438 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",4,0.002066,"AAA, BBB, CCC"],["\u0410\u043b\u0444\u0430\u0432\u0438\u0442",3,0.00263,"ABC, BCD, CBA"],["\u0411\u0443\u043a\u0432\u044b GTR",2.5,0.000094,"GTR"],["\u0411\u0443\u043a\u0432\u044b ACE",2,0.000094,"ACE"],["\u0411\u0443\u043a\u0432\u044b AMG",2,0.000094,"AMG"],["\u0411\u0443\u043a\u0432\u044b NYC",2,0.000094,"NYC"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",2,0.043388,"ABA, ACA, ADA"],["\u0411\u0443\u043a\u0432\u044b AST",1.8,0.000094,"AST"],["\u0411\u0443\u043a\u0432\u044b GTS",1.8,0.000094,"GTS"],["\u0411\u0443\u043a\u0432\u044b KZT",1.8,0.000094,"KZT"],["\u0411\u0443\u043a\u0432\u044b BAD",1.5,0.000094,"BAD"],["\u0411\u0443\u043a\u0432\u044b BRZ",1.5,0.000094,"BRZ"],["\u0411\u0443\u043a\u0432\u044b LAX",1.5,0.000094,"LAX"],["\u041f\u0430\u0440\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1.4,0.086777,"AAB, AAC, AAD"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1,0.864106,"ABD, ABE, ABF"]],"regions":[["01","\u0410\u0441\u0442\u0430\u043d\u0430",2.2,0.063415],["02","\u0410\u043b\u043c\u0430\u0442\u044b",2,0.063415],["17","\u0428\u044b\u043c\u043a\u0435\u043d\u0442",1.4,0.043902],["03","\u0410\u043a\u043c\u043e\u043b\u0438\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["04","\u0410\u043a\u0442\u044e\u0431\u0438\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["05","\u0410\u043b\u043c\u0430\u0442\u0438\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["06","\u0410\u0442\u044b\u0440\u0430\u0443\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["07","\u0417\u0430\u043f\u0430\u0434\u043d\u043e-\u041a\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["08","\u0416\u0430\u043c\u0431\u044b\u043b\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["09","\u041a\u0430\u0440\u0430\u0433\u0430\u043d\u0434\u0438\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["10","\u041a\u043e\u0441\u0442\u0430\u043d\u0430\u0439\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["11","\u041a\u044b\u0437\u044b\u043b\u043e\u0440\u0434\u0438\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["12","\u041c\u0430\u043d\u0433\u0438\u0441\u0442\u0430\u0443\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["13","\u0422\u0443\u0440\u043a\u0435\u0441\u0442\u0430\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["14","\u041f\u0430\u0432\u043b\u043e\u0434\u0430\u0440\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["15","\u0421\u0435\u0432\u0435\u0440\u043e-\u041a\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["16","\u0412\u043e\u0441\u0442\u043e\u0447\u043d\u043e-\u041a\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c",1,0.04878],["18","\u043e\u0431\u043b\u0430\u0441\u0442\u044c \u0410\u0431\u0430\u0439",1,0.04878],["19","\u043e\u0431\u043b\u0430\u0441\u0442\u044c \u0416\u0435\u0442\u044b\u0441\u0443",1,0.04878],["20","\u043e\u0431\u043b\u0430\u0441\u0442\u044c \u0423\u043b\u044b\u0442\u0430\u0443",1,0.04878]]},"us":{"fmt":"ABC 1234","dn":"4 \u0446\u0438\u0444\u0440\u044b","ln":"3 \u0431\u0443\u043a\u0432\u044b \u0438\u0437 23","digits":[["\u041d\u043e\u043c\u0435\u0440 \u043e\u0434\u0438\u043d",90,0.0001,"0001"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",80,0.0001,"7777"],["\u0410\u0433\u0435\u043d\u0442 007",70,0.0001,"0007"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0432\u043e\u0441\u044c\u043c\u0451\u0440\u043a\u0438",60,0.0001,"8888"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0434\u0435\u0432\u044f\u0442\u043a\u0438",50,0.0001,"9999"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0435\u0434\u0438\u043d\u0438\u0446\u044b",45,0.0001,"1111"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",40,0.0005,"2222, 3333, 4444"],["\u041c\u0430\u043b\u044b\u0439 \u043d\u043e\u043c\u0435\u0440",28,0.0007,"0002, 0003, 0004"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",25,0.0014,"0123, 1234, 2345"],["\u0422\u0440\u0438 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",14,0.0018,"0777, 1777, 2777"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0442\u044b\u0441\u044f\u0447\u0430",12,0.0009,"1000, 2000, 3000"],["\u0414\u0432\u0435 \u043f\u0430\u0440\u044b",8,0.009001,"0011, 0022, 0033"],["\u041f\u043e\u0432\u0442\u043e\u0440",8,0.009001,"0101, 0202, 0303"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",7,0.009001,"0110, 0220, 0330"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 1337",6,0.0001,"1337"],["\u0422\u0440\u043e\u0439\u043a\u0430",6,0.014401,"0111, 0222, 0333"],["\u0413\u043e\u0434 \u043d\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043c\u043e\u0441\u0442\u0438 1776",4,0.0001,"1776"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 0911",3,0.0001,"0911"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 9110",2.5,0.0001,"9110"],["\u0421\u043e\u0434\u0435\u0440\u0436\u0438\u0442 911",2.5,0.0015,"1911, 2911, 3911"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0441\u043e\u0442\u043d\u044f",2.5,0.008101,"0100, 0200, 0300"],["\u0413\u043e\u0434 2026",2,0.0001,"2026"],["\u041f\u0430\u0440\u0430",1.6,0.223822,"0010, 0012, 0013"],["\u0413\u043e\u0434 2024",1.5,0.0001,"2024"],["\u0413\u043e\u0434 2025",1.5,0.0001,"2025"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0446\u0438\u0444\u0440\u044b",1,0.718572,"0102, 0103, 0104"]],"letters":[["\u0411\u0443\u043a\u0432\u044b USA",4,0.000082,"USA"],["\u0422\u0440\u0438 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",4,0.00189,"AAA, BBB, CCC"],["\u0410\u043b\u0444\u0430\u0432\u0438\u0442",3,0.00263,"ABC, BCD, CBA"],["\u0411\u0443\u043a\u0432\u044b GTR",2.5,0.000082,"GTR"],["\u0411\u0443\u043a\u0432\u044b ACE",2,0.000082,"ACE"],["\u0411\u0443\u043a\u0432\u044b AMG",2,0.000082,"AMG"],["\u0411\u0443\u043a\u0432\u044b BMW",2,0.000082,"BMW"],["\u0411\u0443\u043a\u0432\u044b JFK",2,0.000082,"JFK"],["\u0411\u0443\u043a\u0432\u044b NYC",2,0.000082,"NYC"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",2,0.041588,"ABA, ACA, ADA"],["\u0411\u0443\u043a\u0432\u044b AST",1.8,0.000082,"AST"],["\u0411\u0443\u043a\u0432\u044b GTS",1.8,0.000082,"GTS"],["\u0411\u0443\u043a\u0432\u044b KZT",1.8,0.000082,"KZT"],["\u0411\u0443\u043a\u0432\u044b BAD",1.5,0.000082,"BAD"],["\u0411\u0443\u043a\u0432\u044b BRZ",1.5,0.000082,"BRZ"],["\u0411\u0443\u043a\u0432\u044b LAX",1.5,0.000082,"LAX"],["\u041f\u0430\u0440\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1.4,0.083176,"AAB, AAC, AAD"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1,0.869647,"ABD, ABE, ABF"]],"regions":[["NV","Nevada",1.5,0.065574],["CA","California",1.4,0.114754],["NY","New York",1.4,0.098361],["FL","Florida",1.3,0.090164],["HI","Hawaii",1.3,0.040984],["TX","Texas",1.2,0.098361],["IL","Illinois",1,0.081967],["WA","Washington",1,0.081967],["AZ","Arizona",1,0.081967],["NJ","New Jersey",1,0.081967],["MI","Michigan",1,0.081967],["GA","Georgia",1,0.081967]]},"eu":{"fmt":"\u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043e\u0442 \u0441\u0442\u0440\u0430\u043d\u044b","countries":[["D","\u0413\u0435\u0440\u043c\u0430\u043d\u0438\u044f",1.2,0.302326],["F","\u0424\u0440\u0430\u043d\u0446\u0438\u044f",1,0.232558],["I","\u0418\u0442\u0430\u043b\u0438\u044f",1.1,0.232558],["E","\u0418\u0441\u043f\u0430\u043d\u0438\u044f",1,0.232558]],"de":{"digits":[["\u0427\u0435\u0442\u044b\u0440\u0435 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",80,0.000078,"7777"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0432\u043e\u0441\u044c\u043c\u0451\u0440\u043a\u0438",60,0.000078,"8888"],["\u0422\u0440\u0438 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",60,0.000222,"777"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0434\u0435\u0432\u044f\u0442\u043a\u0438",50,0.000078,"9999"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0435\u0434\u0438\u043d\u0438\u0446\u044b",45,0.000078,"1111"],["\u0422\u0440\u0438 \u0432\u043e\u0441\u044c\u043c\u0451\u0440\u043a\u0438",40,0.000222,"888"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",40,0.000389,"2222, 3333, 4444"],["\u0422\u0440\u0438 \u0435\u0434\u0438\u043d\u0438\u0446\u044b",30,0.000222,"111"],["\u0422\u0440\u0438 \u0434\u0435\u0432\u044f\u0442\u043a\u0438",30,0.000222,"999"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",25,0.001011,"1234, 2345, 3210"],["\u0422\u0440\u0438 \u0448\u0435\u0441\u0442\u0451\u0440\u043a\u0438",24,0.000222,"666"],["\u0422\u0440\u0438 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",20,0.000889,"222, 333, 444"],["\u041e\u0434\u043d\u0430 \u0446\u0438\u0444\u0440\u0430",20,0.02,"1, 2, 3"],["\u0422\u0440\u0438 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",14,0.001322,"1777, 2777, 3777"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0442\u044b\u0441\u044f\u0447\u0430",12,0.0007,"1000, 2000, 3000"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",10,0.003333,"123, 210, 234"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0441\u043e\u0442\u043d\u044f",8,0.002,"100, 200, 300"],["\u041f\u043e\u0432\u0442\u043e\u0440",8,0.0063,"1010, 1212, 1313"],["\u0414\u0432\u0435 \u043f\u0430\u0440\u044b",8,0.0063,"1100, 1122, 1133"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",7,0.0063,"1001, 1221, 1331"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 1337",6,0.000078,"1337"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 911",6,0.000222,"911"],["\u0422\u0440\u043e\u0439\u043a\u0430",6,0.010578,"1110, 1112, 1113"],["\u0414\u0432\u0435 \u0446\u0438\u0444\u0440\u044b",5,0.08,"10, 11, 12"],["\u0413\u043e\u0434 \u043d\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043c\u043e\u0441\u0442\u0438 1776",4,0.000078,"1776"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",4,0.018,"101, 121, 131"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 228",3,0.000222,"228"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 322",3,0.000222,"322"],["\u0421\u0447\u0430\u0441\u0442\u043b\u0438\u0432\u043e\u0435 786",3,0.000222,"786"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 9110",2.5,0.000078,"9110"],["\u0421\u043e\u0434\u0435\u0440\u0436\u0438\u0442 911",2.5,0.001167,"1911, 2911, 3911"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0441\u043e\u0442\u043d\u044f",2.5,0.0056,"1200, 1300, 1400"],["\u0413\u043e\u0434 2026",2,0.000078,"2026"],["\u041f\u0430\u0440\u0430",1.8,0.033333,"110, 112, 113"],["\u041f\u0430\u0440\u0430",1.6,0.156644,"1002, 1003, 1004"],["\u0413\u043e\u0434 2024",1.5,0.000078,"2024"],["\u0413\u043e\u0434 2025",1.5,0.000078,"2025"],["\u0422\u0440\u0438 \u0446\u0438\u0444\u0440\u044b",1.5,0.140444,"102, 103, 104"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0446\u0438\u0444\u0440\u044b",1,0.502911,"1012, 1013, 1014"]],"cities":[["B","\u0411\u0435\u0440\u043b\u0438\u043d",1.6,0.088235],["M","\u041c\u044e\u043d\u0445\u0435\u043d",1.5,0.080882],["HH","\u0413\u0430\u043c\u0431\u0443\u0440\u0433",1.4,0.073529],["F","\u0424\u0440\u0430\u043d\u043a\u0444\u0443\u0440\u0442",1.3,0.066176],["S","\u0428\u0442\u0443\u0442\u0433\u0430\u0440\u0442",1.3,0.066176],["K","\u041a\u0451\u043b\u044c\u043d",1.2,0.073529],["D","\u0414\u044e\u0441\u0441\u0435\u043b\u044c\u0434\u043e\u0440\u0444",1.1,0.066176],["DO","\u0414\u043e\u0440\u0442\u043c\u0443\u043d\u0434",1,0.058824],["E","\u042d\u0441\u0441\u0435\u043d",1,0.058824],["L","\u041b\u0435\u0439\u043f\u0446\u0438\u0433",1,0.058824],["DD","\u0414\u0440\u0435\u0437\u0434\u0435\u043d",1,0.058824],["H","\u0413\u0430\u043d\u043d\u043e\u0432\u0435\u0440",1,0.058824],["N","\u041d\u044e\u0440\u043d\u0431\u0435\u0440\u0433",1,0.058824],["HB","\u0411\u0440\u0435\u043c\u0435\u043d",1,0.051471],["KA","\u041a\u0430\u0440\u043b\u0441\u0440\u0443\u044d",1,0.044118],["WOB","\u0412\u043e\u043b\u044c\u0444\u0441\u0431\u0443\u0440\u0433",1.1,0.036765]]},"fr":{"digits":[["\u0422\u0440\u0438 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",60,0.001001,"777"],["\u0422\u0440\u0438 \u0432\u043e\u0441\u044c\u043c\u0451\u0440\u043a\u0438",40,0.001001,"888"],["\u0422\u0440\u0438 \u0435\u0434\u0438\u043d\u0438\u0446\u044b",30,0.001001,"111"],["\u0422\u0440\u0438 \u0434\u0435\u0432\u044f\u0442\u043a\u0438",30,0.001001,"999"],["\u0410\u0433\u0435\u043d\u0442 007",24,0.001001,"007"],["\u0422\u0440\u0438 \u0448\u0435\u0441\u0442\u0451\u0440\u043a\u0438",24,0.001001,"666"],["\u0422\u0440\u0438 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",20,0.004004,"222, 333, 444"],["\u041c\u0430\u043b\u044b\u0439 \u043d\u043e\u043c\u0435\u0440",14,0.008008,"001, 002, 003"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",10,0.016016,"012, 123, 210"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0441\u043e\u0442\u043d\u044f",8,0.009009,"100, 200, 300"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 911",6,0.001001,"911"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",4,0.09009,"010, 020, 030"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 228",3,0.001001,"228"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 322",3,0.001001,"322"],["\u0421\u0447\u0430\u0441\u0442\u043b\u0438\u0432\u043e\u0435 786",3,0.001001,"786"],["\u041f\u0430\u0440\u0430",1.8,0.159159,"011, 022, 033"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0446\u0438\u0444\u0440\u044b",1,0.703704,"013, 014, 015"]],"letters":[["\u0411\u0443\u043a\u0432\u044b \u0441\u043e\u0432\u043f\u0430\u0434\u0430\u044e\u0442",3,0.00189,"AA-AA, AB-AB, AC-AC"],["\u041f\u0430\u0440\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1.5,0.084984,"AA-AB, AA-AC, AA-AD"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1,0.913126,"AB-AC, AB-AD, AB-AE"]]},"es":{"digits":[["\u041d\u043e\u043c\u0435\u0440 \u043e\u0434\u0438\u043d",90,0.0001,"0001"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",80,0.0001,"7777"],["\u0410\u0433\u0435\u043d\u0442 007",70,0.0001,"0007"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0432\u043e\u0441\u044c\u043c\u0451\u0440\u043a\u0438",60,0.0001,"8888"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0434\u0435\u0432\u044f\u0442\u043a\u0438",50,0.0001,"9999"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0435\u0434\u0438\u043d\u0438\u0446\u044b",45,0.0001,"1111"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",40,0.0005,"2222, 3333, 4444"],["\u041c\u0430\u043b\u044b\u0439 \u043d\u043e\u043c\u0435\u0440",28,0.0007,"0002, 0003, 0004"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",25,0.0014,"0123, 1234, 2345"],["\u0422\u0440\u0438 \u0441\u0435\u043c\u0451\u0440\u043a\u0438",14,0.0018,"0777, 1777, 2777"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0442\u044b\u0441\u044f\u0447\u0430",12,0.0009,"1000, 2000, 3000"],["\u0414\u0432\u0435 \u043f\u0430\u0440\u044b",8,0.009001,"0011, 0022, 0033"],["\u041f\u043e\u0432\u0442\u043e\u0440",8,0.009001,"0101, 0202, 0303"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",7,0.009001,"0110, 0220, 0330"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 1337",6,0.0001,"1337"],["\u0422\u0440\u043e\u0439\u043a\u0430",6,0.014401,"0111, 0222, 0333"],["\u0413\u043e\u0434 \u043d\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043c\u043e\u0441\u0442\u0438 1776",4,0.0001,"1776"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 0911",3,0.0001,"0911"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 9110",2.5,0.0001,"9110"],["\u0421\u043e\u0434\u0435\u0440\u0436\u0438\u0442 911",2.5,0.0015,"1911, 2911, 3911"],["\u041a\u0440\u0443\u0433\u043b\u0430\u044f \u0441\u043e\u0442\u043d\u044f",2.5,0.008101,"0100, 0200, 0300"],["\u0413\u043e\u0434 2026",2,0.0001,"2026"],["\u041f\u0430\u0440\u0430",1.6,0.223822,"0010, 0012, 0013"],["\u0413\u043e\u0434 2024",1.5,0.0001,"2024"],["\u0413\u043e\u0434 2025",1.5,0.0001,"2025"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0446\u0438\u0444\u0440\u044b",1,0.718572,"0102, 0103, 0104"]],"letters":[["\u0422\u0440\u0438 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",4,0.0025,"BBB, CCC, DDD"],["\u0410\u043b\u0444\u0430\u0432\u0438\u0442",3,0.00225,"BCD, DCB, FGH"],["\u0411\u0443\u043a\u0432\u044b GTR",2.5,0.000125,"GTR"],["\u0411\u0443\u043a\u0432\u044b BMW",2,0.000125,"BMW"],["\u0411\u0443\u043a\u0432\u044b JFK",2,0.000125,"JFK"],["\u0411\u0443\u043a\u0432\u044b NYC",2,0.000125,"NYC"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",2,0.0475,"BCB, BDB, BFB"],["\u0411\u0443\u043a\u0432\u044b GTS",1.8,0.000125,"GTS"],["\u0411\u0443\u043a\u0432\u044b KZT",1.8,0.000125,"KZT"],["\u0411\u0443\u043a\u0432\u044b BRZ",1.5,0.000125,"BRZ"],["\u041f\u0430\u0440\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1.4,0.095,"BBC, BBD, BBF"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1,0.851875,"BCF, BCG, BCH"]]}},"ae":{"fmt":"A 12345 Dubai","dn":"\u043e\u0442 1 \u0434\u043e 5 \u0446\u0438\u0444\u0440, \u043a\u043e\u0440\u043e\u0442\u043a\u0438\u0435 \u0434\u043e\u0440\u043e\u0436\u0435","len":[[0.003,0.017,0.06,0.22,0.7],[0.003,0.017,0.06,0.22,0.7],[0.006421,0.029344,0.083523,0.246976,0.633736],[0.006421,0.029344,0.083523,0.246976,0.633736],[0.009736,0.039406,0.099343,0.260185,0.59133],[0.018478,0.061595,0.127878,0.275816,0.516233],[0.030691,0.086957,0.153453,0.28133,0.44757],[0.046275,0.114012,0.174954,0.278912,0.385847]],"digits":[["\u041e\u0434\u043d\u0430 \u0446\u0438\u0444\u0440\u0430",200,0.003,"1, 2, 3"],["\u0414\u0432\u0435 \u0446\u0438\u0444\u0440\u044b, \u0432\u0441\u0435 \u0446\u0438\u0444\u0440\u044b \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",150,0.001511,"11, 22, 33"],["\u0414\u0432\u0435 \u0446\u0438\u0444\u0440\u044b, \u043a\u0440\u0443\u0433\u043b\u044b\u0439",50,0.0017,"10, 20, 30"],["\u0422\u0440\u0438 \u0446\u0438\u0444\u0440\u044b, \u0432\u0441\u0435 \u0446\u0438\u0444\u0440\u044b \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",36,0.0006,"111, 222, 333"],["\u0414\u0432\u0435 \u0446\u0438\u0444\u0440\u044b",25,0.013789,"12, 13, 14"],["\u0422\u0440\u0438 \u0446\u0438\u0444\u0440\u044b, \u043b\u0435\u0441\u0435\u043d\u043a\u0430",24,0.001,"123, 210, 234"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0446\u0438\u0444\u0440\u044b, \u0432\u0441\u0435 \u0446\u0438\u0444\u0440\u044b \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",12,0.00022,"1111, 2222, 3333"],["\u0422\u0440\u0438 \u0446\u0438\u0444\u0440\u044b, \u043a\u0440\u0443\u0433\u043b\u044b\u0439",12,0.0006,"100, 200, 300"],["\u0422\u0440\u0438 \u0446\u0438\u0444\u0440\u044b, \u0437\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",12,0.0054,"101, 121, 131"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0446\u0438\u0444\u0440\u044b, \u043b\u0435\u0441\u0435\u043d\u043a\u0430",8,0.000318,"1234, 2345, 3210"],["\u0422\u0440\u0438 \u0446\u0438\u0444\u0440\u044b, \u043f\u0430\u0440\u0430",7.8,0.0102,"110, 112, 113"],["\u041a\u0440\u044b\u043b\u0430\u0442\u043e\u0435 \u0447\u0438\u0441\u043b\u043e 1337",6,0.000024,"1337"],["\u0412\u0441\u0435 \u0446\u0438\u0444\u0440\u044b \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435",6,0.00007,"11111, 22222, 33333"],["\u0422\u0440\u0438 \u0446\u0438\u0444\u0440\u044b",6,0.0422,"102, 103, 104"],["\u0413\u043e\u0434 \u043d\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043c\u043e\u0441\u0442\u0438 1776",4,0.000024,"1776"],["\u041b\u0435\u0441\u0435\u043d\u043a\u0430",4,0.000086,"12345, 23456, 34567"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0446\u0438\u0444\u0440\u044b, \u043a\u0440\u0443\u0433\u043b\u044b\u0439",4,0.00022,"1000, 2000, 3000"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0446\u0438\u0444\u0440\u044b, \u0437\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",4,0.00198,"1001, 1221, 1331"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0446\u0438\u0444\u0440\u044b, \u043f\u0430\u0440\u0430",2.6,0.057102,"1002, 1003, 1004"],["\u041a\u0440\u0443\u0433\u043b\u044b\u0439",2,0.00007,"10000, 20000, 30000"],["\u0417\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u044b\u0439",2,0.00693,"10001, 10101, 10201"],["\u0427\u0435\u0442\u044b\u0440\u0435 \u0446\u0438\u0444\u0440\u044b",2,0.160111,"1010, 1012, 1013"],["\u041f\u0430\u0440\u0430",1.3,0.239182,"10002, 10003, 10004"],["\u041e\u0431\u044b\u0447\u043d\u044b\u0435 \u0446\u0438\u0444\u0440\u044b",1,0.453662,"10102, 10103, 10104"]],"letters":[["\u041a\u043e\u0434 AA",2,0.000178,"AA"],["\u041a\u043e\u0434 P",1.8,0.033846,"P"],["\u041a\u043e\u0434 BB",1.6,0.000178,"BB"],["\u041a\u043e\u0434 CC",1.5,0.000178,"CC"],["\u041f\u0430\u0440\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b",1.4,0.004083,"DD, EE, FF"],["\u041a\u043e\u0434 D",1.4,0.033846,"D"],["\u041e\u0434\u043d\u0430 \u0431\u0443\u043a\u0432\u0430",1.3,0.812308,"A, B, C"],["\u0414\u0432\u0435 \u0431\u0443\u043a\u0432\u044b",1,0.115385,"AB, AC, AD"]]}};

/* ================= \u043d\u043e\u043c\u0435\u0440\u0430: \u043e\u0442\u0440\u0438\u0441\u043e\u0432\u043a\u0430, \u043c\u0430\u0442\u0435\u0440\u0438\u0430\u043b\u044b, \u043e\u0441\u043c\u043e\u0442\u0440 2.5D ================= */
const FL={ru:'<i class="fl fru"></i>',ua:'<i class="fl fua"></i>',kz:'<i class="fl fkz"></i>'};
const EU_STARS=(()=>{let s='<svg class="stars12" viewBox="0 0 12 12">';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+='<circle cx="'+(6+Math.cos(a)*4.3).toFixed(2)+'" cy="'+(6+Math.sin(a)*4.3).toFixed(2)+'" r=".85" fill="#ffd200"/>'}return s+'</svg>'})();
const US_FT={NV:'The Silver State',CA:'Golden State',NY:'Empire State',FL:'Sunshine State',HI:'Aloha State',TX:'Lone Star State',IL:'Land of Lincoln',WA:'Evergreen State',AZ:'Grand Canyon State',NJ:'Garden State',MI:'Great Lakes',GA:'Peach State'};
const glitCache={};
function glitter(pt){
  if(glitCache[pt])return glitCache[pt];
  let s=(pt*2654435761)>>>0||1;const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
  const hues=[0,45,190,280,320];const g=[];
  for(let i=0;i<22;i++){const x=(r()*100).toFixed(1),y=(r()*100).toFixed(1),z=(.6+r()*1.6).toFixed(2),h=hues[Math.floor(r()*hues.length)];g.push('radial-gradient(circle at '+x+'% '+y+'%,hsla('+h+',100%,85%,.95) 0,hsla('+h+',100%,70%,.5) '+z+'%,transparent '+(+z+1.2).toFixed(2)+'%)')}
  g.push('linear-gradient(115deg,hsla('+(pt%360)+',90%,80%,.18),transparent 60%)');
  return glitCache[pt]=g.join(',');
}
function plateVars(it){
  const pt=it.pt|0,f=+it.f||0;
  const v=['--ph:'+((pt*137)%360),'--pa:'+(60+(pt*7)%120)+'deg','--wear:'+Math.min(.95,f*1.05).toFixed(3),'--wpx:'+((pt*13)%100)+'%','--wpy:'+((pt*29)%100)+'%'];
  if(it.m===1)v.push('--glit:'+glitter(pt));
  return v.join(';');
}
function plateInner(pl){
  switch(pl.c){
    case'ru':return'<div class="pm"><span>'+pl.p+'</span><span class="dg">'+pl.d+'</span><span>'+pl.s+'</span></div><div class="pr"><b class="rn n'+pl.r.length+'">'+pl.r+'</b><span class="rc"><em>RUS</em>'+FL.ru+'</span></div>';
    case'ua':return'<div class="ps ua">'+FL.ua+'<em>UA</em></div><div class="pm"><span>'+pl.p+'</span><span class="dg">'+pl.d+'</span><span>'+pl.s+'</span></div>';
    case'kz':return'<div class="ps kz">'+FL.kz+'<em>KZ</em></div><div class="pm"><span class="dg">'+pl.d+'</span><span>'+pl.s+'</span></div><div class="pr kzr"><b class="rn n2">'+pl.r+'</b></div>';
    case'us':{const st=L.RMAP.us[pl.r];return'<div class="us-st">'+esc(st?st[1]:pl.r)+'</div><div class="pm"><span>'+pl.s+'</span><span>'+pl.d+'</span></div><div class="us-ft">'+esc(US_FT[pl.r]||'')+'</div>'}
    case'eu':{
      let m;
      if(pl.r==='D')m='<span>'+pl.p+'</span><span class="de-seal"><i></i><i></i></span><span>'+pl.s+'</span><span class="dg">'+pl.d+'</span>';
      else if(pl.r==='E')m='<span class="dg">'+pl.d+'</span><span>'+pl.s+'</span>';
      else if(pl.r==='F')m='<span>'+pl.p+'-'+pl.d+'-'+pl.s+'</span>';
      else m='<span>'+pl.p+'</span><span class="dg">'+pl.d+'</span><span>'+pl.s+'</span>';
      return'<div class="ps eu">'+EU_STARS+'<b>'+pl.r+'</b></div><div class="pm">'+m+'</div>';
    }
    case'ae':return'<div class="ae-l"><span class="ar">\u062f\u0628\u064a</span><span class="en">DUBAI</span></div><div class="pm"><span class="ae-code">'+pl.p+'</span><span class="dg">'+pl.d+'</span></div>';
    case'sp':return'<div class="pm"><span>'+esc(pl.t)+'</span></div><div class="pr" style="width:15cqw"><span class="sp-star">\u2605</span><span class="rc"><em>RUS</em></span></div>';
  }
  return'';
}
function plateHTML(it,extra){
  if(!it)return'';
  const x=it.pl?it:{pl:it,m:0,f:0,pt:0,w:1};const pl=x.pl;
  let style=plateVars(x);
  if(pl.c==='us'){const lk=L.US_LOOK[pl.r]||['#c8102e','#fff'];style+=';--usc:'+lk[0]+';--usbg:'+lk[1]+';--usc2:'+(pl.r==='NY'?'#f5a400':lk[0]==='#111'?'#111':'#1b2a6b')}
  return'<div class="plate '+pl.c+' m'+(x.m|0)+' w'+(x.w==null?1:x.w)+(extra?' '+extra:'')+'" style="'+style+'" role="img" aria-label="'+esc(plateText(pl))+'"><div class="pb">'+plateInner(pl)+'</div></div>';
}
const matOf=it=>MATS[it.m|0]||MATS[0];
const mc=it=>'--mc:'+matOf(it).c;
const floatStr=f=>(+f).toFixed(f<.01?6:4).replace('.',',');
function itemMeta(it){
  const a=appraise(it);
  return'<span class="matb" style="'+mc(it)+'">'+matOf(it).n+'</span><span class="badge">'+a.wear.k+' '+floatStr(it.f)+'</span><span class="badge">\u041f\u0430\u0442\u0442\u0435\u0440\u043d '+(it.pt|0)+'</span>'+(a.pat.rare?'<span class="badge" style="background:var(--purple);color:#fff">'+esc(a.pat.n)+'</span>':'')+'<span class="badge">'+a.font.n+' \u0448\u0440\u0438\u0444\u0442</span>';
}

/* ---------- \u043e\u0441\u043c\u043e\u0442\u0440 2.5D ---------- */
function inspect(it,opt){
  opt=opt||{};const a=appraise(it);const price=it.price||a.price;
  const parts=a.parts.map(p=>'<dt>'+esc(p.k)+' <b style="color:var(--text)">'+esc(p.v)+'</b></dt><dd>'+esc(p.t)+(p.m!==1?' <span class="muted">\u00d7'+String(+p.m.toFixed(2)).replace('.',',')+'</span>':'')+'</dd>').join('');
  const mult=x=>'\u00d7'+String(+x.toFixed(2)).replace('.',',');
  const html='<div class="inspect" id="insp"><div class="tilt" id="tilt">'+plateHTML(it)+'</div></div>'+
    '<div class="pad" style="display:grid;gap:4px;text-align:center"><div style="font:700 32px/1 var(--f-ui);letter-spacing:-.02em" class="num big-coin">'+COIN(price)+'</div><div class="muted" style="font-size:14px">'+esc(COUNTRY[it.pl.c].n)+(it.pl.c!=='sp'?', '+esc(a.parts[2]?a.parts[2].t:''):'')+'</div></div>'+
    '<div class="pad" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0 4px">'+itemMeta(it)+'</div>'+
    '<div class="card p" style="margin-top:12px"><div style="display:flex;justify-content:space-between;font:600 15px var(--f-ui)"><span>\u0418\u0437\u043d\u043e\u0441: '+a.wear.n+'</span><span class="num">'+floatStr(it.f)+'</span></div><div class="flt"><i style="left:'+(Math.min(1,it.f)*100).toFixed(2)+'%"></i></div><div class="muted" style="font-size:13px">\u0427\u0435\u043c \u043c\u0435\u043d\u044c\u0448\u0435 \u0438\u0437\u043d\u043e\u0441, \u0442\u0435\u043c \u0434\u043e\u0440\u043e\u0436\u0435 \u043d\u043e\u043c\u0435\u0440. \u041d\u0438\u0436\u0435 0,01 \u0438 0,001 \u2014 \u043e\u0441\u043e\u0431\u044b\u0435 \u0440\u0435\u0434\u043a\u043e\u0441\u0442\u0438.</div></div>'+
    '<div class="card p"><dl class="kv" style="margin:0">'+parts+
    '<dt>\u041c\u0430\u0442\u0435\u0440\u0438\u0430\u043b</dt><dd>'+matOf(it).n+' <span class="muted">'+mult(a.mat.m)+'</span></dd>'+
    '<dt>\u0418\u0437\u043d\u043e\u0441</dt><dd>'+a.wear.k+' <span class="muted">'+mult(a.fm)+'</span></dd>'+
    '<dt>\u0428\u0440\u0438\u0444\u0442</dt><dd>'+a.font.n+' <span class="muted">'+mult(a.font.m)+'</span></dd>'+
    '<dt>\u041f\u0430\u0442\u0442\u0435\u0440\u043d</dt><dd>#'+(it.pt|0)+(a.pat.rare?' \u00ab'+esc(a.pat.n)+'\u00bb <span class="muted">'+mult(a.pat.m)+'</span>':'')+'</dd>'+
    '<dt>\u0421\u043e\u0447\u0435\u0442\u0430\u043d\u0438\u0435</dt><dd class="num">'+fmt(a.combo)+'</dd></dl></div>'+
    (opt.extra||'')+
    (opt.actions?'<div class="foot">'+opt.actions+'</div>':'');
  const sh=Sheet.open({title:opt.title||plateText(it.pl),body:html,cls:'insp'});
  tiltOn(sh.querySelector('#insp'),sh.querySelector('#tilt'));
  return sh;
}
function tiltOn(zone,el){
  if(!zone||!el)return;
  let rx=0,ry=0,t0=performance.now(),touching=false,raf=0;
  const plate=el.querySelector('.plate');
  function set(x,y){
    rx=y*-16;ry=x*22;
    el.style.transform='rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)';
    if(plate){plate.style.setProperty('--hx',(50+x*60).toFixed(1)+'%');plate.style.setProperty('--hy',(50+y*60).toFixed(1)+'%')}
  }
  // 2.6.1: \u043f\u043e\u043a\u0430\u0447\u0438\u0432\u0430\u043d\u0438\u0435 \u0431\u0435\u0437 \u043f\u0430\u043b\u044c\u0446\u0430 \u2014 \u043d\u0435 \u0447\u0430\u0449\u0435 30 \u0440\u0430\u0437 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443; \u0432 \u043e\u0431\u043b\u0435\u0433\u0447\u0451\u043d\u043d\u043e\u043c \u0440\u0435\u0436\u0438\u043c\u0435 \u0438 \u0432 \u0441\u043a\u0440\u044b\u0442\u043e\u0439 \u0432\u043a\u043b\u0430\u0434\u043a\u0435 \u043d\u0435 \u043a\u0440\u0443\u0442\u0438\u0442\u0441\u044f
  let lastF=0;const lite=()=>document.documentElement.classList.contains('lite');
  function idle(ts){if(!document.body.contains(el)){cancelAnimationFrame(raf);raf=0;return}
    if(lite()||document.hidden){raf=0;set(0,0);return}
    raf=requestAnimationFrame(idle);if(touching||ts-lastF<31)return;lastF=ts;const k=(ts-t0)/1000;set(Math.sin(k*.8)*.55,Math.sin(k*.55+1)*.35)}
  const wakeI=()=>{if(!raf&&document.body.contains(el)&&!lite()&&!document.hidden)raf=requestAnimationFrame(idle)};
  document.addEventListener('visibilitychange',wakeI);
  raf=requestAnimationFrame(idle);
  const mv=e=>{const r=zone.getBoundingClientRect();const x=((e.clientX-r.left)/r.width-.5)*2,y=((e.clientY-r.top)/r.height-.5)*2;set(Math.max(-1,Math.min(1,x)),Math.max(-1,Math.min(1,y)))};
  zone.addEventListener('pointerdown',e=>{touching=true;mv(e);try{zone.setPointerCapture(e.pointerId)}catch(_){}});
  zone.addEventListener('pointermove',e=>{if(touching||e.pointerType==='mouse'){touching=true;mv(e)}});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>zone.addEventListener(t,()=>{touching=false;t0=performance.now();wakeI()}));
}

/* ================= \u0441\u0432\u044f\u0437\u044c \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c: \u043f\u043e\u0432\u0442\u043e\u0440\u044b, \u043e\u0447\u0435\u0440\u0435\u0434\u044c \u0431\u0435\u0437 \u0441\u0432\u044f\u0437\u0438, \u0436\u0438\u0432\u044b\u0435 \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f ================= */
let S=L.fresh();S.welcome='';
const Net={status:'loading',me:{uid:null,num:0,role:'',banned:false,tg:false,h:'',ava:false,elev:false,mute:{}},open:[],groups:[],myLots:[],lotMap:new Map(),orders:[],top:[],feed:[],
  cfg:{news:'',ov:{},prices:{p:[55,166,328,661],prem:277,s:[99,299,799]},mult:{c:1,k:1},promos:[],bot:'',app:'play',rate:1.8,packs:{c:[100000,350000,800000,1800000],k:[200,700,1600,3600]},sets:[]},online:0,sb:null,ch:null,err:'',ver:0};
const CFG=Object.assign({},window.NOMERA_CONFIG||{});
CFG.supabaseUrl=String(CFG.supabaseUrl||'').trim().replace(/\/(rest|functions|auth)\/v1.*$/,'').replace(/\/+$/,'');
CFG.anonKey=String(CFG.anonKey||'').trim();
const FN=CFG.apiUrl||CFG.supabaseUrl+'/functions/v1/api';
let token=lsGet(TOKEN_KEY);
const tgData=(()=>{
  try{
    if(TG)return TG.initData;
    const h=new URLSearchParams((location.hash||'').slice(1));const d=h.get('tgWebAppData');
    if(d){sessionStorage.setItem('tgData',d);return d}
    return sessionStorage.getItem('tgData')||'';
  }catch(e){return''}
})();
const refParam=(()=>{try{const q=new URLSearchParams(location.search);const r=q.get('ref')||'';return /^u[0-9a-f]{16}$/.test(r)?r:''}catch(e){return''}})();
function setToken(t){token=t;lsSet(TOKEN_KEY,t)}
function setCfg(c){if(!c)return;Net.cfg=Object.assign({},Net.cfg,c);L.setOv(Net.cfg.ov||{})}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// \u041e\u0434\u0438\u043d \u0437\u0430\u043f\u0440\u043e\u0441. \u041e\u0448\u0438\u0431\u043a\u0430 \u0441\u0435\u0442\u0438 \u043f\u043e\u043c\u0435\u0447\u0430\u0435\u0442\u0441\u044f .net \u2014 \u0442\u0430\u043a\u043e\u0439 \u0437\u0430\u043f\u0440\u043e\u0441 \u043c\u043e\u0436\u043d\u043e \u043f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u044c \u0441 \u0442\u0435\u043c \u0436\u0435 \u043d\u043e\u043c\u0435\u0440\u043e\u043c (rq).
async function call(a,p,rq){
  const headers={'Content-Type':'application/json'};
  if(CFG.anonKey)headers.apikey=CFG.anonKey;
  let res,ctl=null,tm=0;
  try{ctl=new AbortController();tm=setTimeout(()=>ctl.abort(),20000)}catch(e){}
  try{res=await fetch(FN,{method:'POST',headers,body:JSON.stringify({a,p:p||{},t:token,rq,marketCurrency:'blat'}),signal:ctl?ctl.signal:undefined})}
  catch(e){clearTimeout(tm);const er=new Error('\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c. \u041f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435 \u0438\u043d\u0442\u0435\u0440\u043d\u0435\u0442');er.net=true;throw er}
  clearTimeout(tm);
  const j=await res.json().catch(()=>null);
  if(!j){const er=new Error('\u0421\u0435\u0440\u0432\u0435\u0440 \u043d\u0435 \u043e\u0442\u0432\u0435\u0442\u0438\u043b, \u043f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437');er.net=true;throw er}
  if(!res.ok){const er=new Error(j.error||'\u0421\u0435\u0440\u0432\u0435\u0440 \u043d\u0435 \u043e\u0442\u0432\u0435\u0442\u0438\u043b, \u043f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437');er.status=res.status;er.relogin=!!j.relogin;er.code=j.code||'';if(res.status>=500)er.net=true;throw er}
  return j;
}
// \u0424\u0430\u0439\u043b \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 (\u0442\u0440\u0435\u043a \u0438\u0437 \u0431\u043e\u0442\u0430): \u043e\u0442\u0432\u0435\u0442 \u2014 \u0441\u0430\u043c\u0438 \u0431\u0430\u0439\u0442\u044b, \u043d\u0435 JSON
async function callBlob(a,p){
  const headers={'Content-Type':'application/json'};if(CFG.anonKey)headers.apikey=CFG.anonKey;
  let res,ctl=null,tm=0;
  try{ctl=new AbortController();tm=setTimeout(()=>ctl.abort(),180000)}catch(e){}
  try{res=await fetch(FN,{method:'POST',headers,body:JSON.stringify({a,p:p||{},t:token}),signal:ctl?ctl.signal:undefined})}
  catch(e){clearTimeout(tm);const er=new Error('\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c. \u041f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435 \u0438\u043d\u0442\u0435\u0440\u043d\u0435\u0442');er.net=true;throw er}
  if(!res.ok){clearTimeout(tm);const j=await res.json().catch(()=>null);throw new Error(j&&j.error||'\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043a\u0430\u0447\u0430\u0442\u044c \u0444\u0430\u0439\u043b')}
  try{const b=await res.blob();clearTimeout(tm);return b}catch(e){clearTimeout(tm);const er=new Error('\u0421\u0432\u044f\u0437\u044c \u043f\u0440\u0435\u0440\u0432\u0430\u043b\u0430\u0441\u044c \u043f\u0440\u0438 \u0441\u043a\u0430\u0447\u0438\u0432\u0430\u043d\u0438\u0438. \u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437');er.net=true;throw er}
}
// \u041f\u043e\u0432\u0442\u043e\u0440\u044b: \u0442\u043e\u0442 \u0436\u0435 rq, \u0441\u0435\u0440\u0432\u0435\u0440 \u043e\u0442\u0434\u0430\u0441\u0442 \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d\u043d\u044b\u0439 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442, \u0435\u0441\u043b\u0438 \u043f\u0435\u0440\u0432\u044b\u0439 \u0437\u0430\u043f\u0440\u043e\u0441 \u0434\u043e\u0448\u0451\u043b
async function callRetry(a,p,rq,tries){
  tries=tries||3;let last;
  for(let i=0;i<tries;i++){
    try{return await call(a,p,rq)}catch(e){last=e;if(!e.net)throw e;await sleep([500,1300,2600][i]||2600)}
  }
  throw last;
}
function applyDiff(d){
  if(!d)return;
  for(const k in d){
    if(k==='box'||k==='inv'){const del=new Set(d[k].del||[]);S[k]=S[k].filter(x=>!del.has(x.id));for(const it of d[k].add||[]){const i=S[k].findIndex(x=>x.id===it.id);if(i>=0)S[k][i]=it;else S[k].push(it)}}
    else if(d[k]===null)delete S[k];else S[k]=d[k];
  }
}
function takeResp(j){
  const before={bal:S.bal,keys:S.keys};
  if(j.S)S=j.S;else if(j.d)applyDiff(j.d);
  if(j.me)Net.me=j.me;if(j.cfg)setCfg(j.cfg);
  Net.ver++;
  bumpWallet(before);
}

/* ---------- \u043e\u0447\u0435\u0440\u0435\u0434\u044c \u0431\u0435\u0437 \u0441\u0432\u044f\u0437\u0438: \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u0441\u044f, \u043a\u043e\u0433\u0434\u0430 \u0441\u0432\u044f\u0437\u044c \u0432\u0435\u0440\u043d\u0451\u0442\u0441\u044f ---------- */
const PEND_KEY='nomera21_pend';
const BAN_OK_C=new Set(['ticketNew','tickets','ticket','ticketMsg','payments']);
const RESEND=new Set(['open','openN','runEnd','trkEnd','clickEnd','skinCase','stickerCase','tote','up','shopBuy','quick','bulk','sellInv','bankTake','bankPut']);
const Pend={
  list(){try{const l=JSON.parse(lsGet(PEND_KEY)||'[]');return Array.isArray(l)?l:[]}catch(e){return[]}},
  save(l){lsSet(PEND_KEY,JSON.stringify(l.slice(-30)))},
  add(a,p,rq){const l=Pend.list();if(!l.some(x=>x.rq===rq))l.push({a,p,rq,t:now()});Pend.save(l);renderNetbar()},
  busy:false,
  async flush(){
    if(Pend.busy||Net.status!=='on')return;const l=Pend.list();if(!l.length)return;
    Pend.busy=true;let changed=false;
    try{
      for(const x of l){
        if(now()-x.t>20*3600e3){Pend.drop(x.rq);continue}
        let j;
        try{j=await call(x.a,x.p,x.rq)}
        catch(e){if(e.net)break;Pend.drop(x.rq);toast(e.message,'err');changed=true;continue}
        Pend.drop(x.rq);takeResp(j);changed=true;
        const r=j.r||{};
        if(x.a==='openN'&&r.items)toast('\u0421\u0432\u044f\u0437\u044c \u0432\u0435\u0440\u043d\u0443\u043b\u0430\u0441\u044c: \u043e\u0442\u043a\u0440\u044b\u0442\u043e \u043a\u0435\u0439\u0441\u043e\u0432 \u2014 '+r.items.length+', \u0441\u0443\u043c\u043c\u0430 '+fmt(r.items.reduce((s,i)=>s+i.price,0)));
        else if(x.a==='open'&&r.item)toast('\u0421\u0432\u044f\u0437\u044c \u0432\u0435\u0440\u043d\u0443\u043b\u0430\u0441\u044c: \u043d\u043e\u043c\u0435\u0440 \u0438\u0437 \u043a\u0435\u0439\u0441\u0430 \u2014 '+plateText(r.item.pl)+', '+fmt(r.item.price));
        else if(x.a==='runEnd'&&r.money!=null)toast(r.cut?'\u0417\u0430\u0435\u0437\u0434 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043d: '+fmtN(r.score)+' \u0438\u0437 '+fmtN(r.sent)+' \u043e\u0447\u043a\u043e\u0432, +'+fmt(r.money):'\u0417\u0430\u0435\u0437\u0434 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043d: +'+fmt(r.money));
        else if(x.a==='trkEnd'&&r.money!=null)toast('\u0422\u0440\u0430\u0441\u0441\u0430 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043d\u0430: '+L.fmtMs(r.totalMs)+', +'+fmt(r.money));
        else if(r.msg)toast(r.msg);
      }
    }finally{Pend.busy=false}
    if(changed){render();renderNetbar()}
  },
  drop(rq){Pend.save(Pend.list().filter(x=>x.rq!==rq))}
};

// \u041e\u0447\u0435\u0440\u0435\u0434\u044c: \u0437\u0430\u043f\u0440\u043e\u0441\u044b \u0443\u0445\u043e\u0434\u044f\u0442 \u043f\u043e \u043e\u0434\u043d\u043e\u043c\u0443, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u0432\u0435\u0442\u044b \u043f\u0440\u0438\u043c\u0435\u043d\u044f\u043b\u0438\u0441\u044c \u0432 \u043f\u0440\u0430\u0432\u0438\u043b\u044c\u043d\u043e\u043c \u043f\u043e\u0440\u044f\u0434\u043a\u0435
let queue=Promise.resolve();
function enqueue(fn){const p=queue.then(fn,fn);queue=p.catch(()=>{});return p}
function netLost(){if(Net.status==='on'){Net.status='off';renderNetbar();clearTimeout(retryT);retryT=setTimeout(connect,4000)}}
async function act(a,p,opt){
  opt=opt||{};p=p||{};
  const rq=opt.rq||rndId();
  // \u043e\u043f\u0442\u0438\u043c\u0438\u0441\u0442\u0438\u0447\u043d\u043e: \u043f\u0440\u0438\u043c\u0435\u043d\u044f\u0435\u043c \u0443 \u0441\u0435\u0431\u044f \u0441\u0440\u0430\u0437\u0443, \u0441\u0435\u0440\u0432\u0435\u0440 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442 \u0432 \u0444\u043e\u043d\u0435 (\u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u0438 \u0431\u0435\u0437 \u0441\u0432\u044f\u0437\u0438)
  if(L.OPTIMISTIC.has(a)&&!opt.noOpt&&(Net.status==='on'||Net.status==='off')){
    const ctx={now:now(),admin:Net.me.role==='owner'||Net.me.role==='senior',role:Net.me.role,notes:[],srv:false};
    const r=L.act(S,a,p,ctx);Net.ver++;
    if(Net.status!=='on'){Pend.add(a,p,rq);return r}
    enqueue(async()=>{
      try{const j=await callRetry(a,p,rq);takeResp(j)}
      catch(e){
        if(e.net){Pend.add(a,p,rq);netLost();return}
        toast(e.message,'err');Haptic.err();if(e.relogin){token=null;lsDel(TOKEN_KEY);connect()}else await refreshState(true);
      }
      render();
    });
    return r;
  }
  if(Net.status!=='on'&&!(Net.status==='ban'&&BAN_OK_C.has(a))){const er=new Error(Net.status==='tg'?'\u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0438\u0433\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 Telegram-\u0431\u043e\u0442\u0430':Net.status==='ban'?'\u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043d':'\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c. \u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u0435\u043c\u0441\u044f\u2026');er.net=Net.status==='off';throw er}
  return enqueue(async()=>{
    let j;
    try{j=await callRetry(a,p,rq)}
    catch(e){
      if(e.relogin){token=null;lsDel(TOKEN_KEY);connect()}
      if(e.code==='elev'){setTimeout(()=>Owner.unlock(),200)}
      if(e.code==='ban'){refreshState(true)}
      if(e.net&&RESEND.has(a)&&!opt.noPend){Pend.add(a,p,rq);e.pending=true;e.message=pendText(a);netLost()}
      throw e;
    }
    takeResp(j);return j.r||{};
  });
}
function pendText(a){
  if(a==='open'||a==='openN'||a==='skinCase'||a==='stickerCase')return'\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438. \u041a\u0435\u0439\u0441 \u043e\u0442\u043a\u0440\u043e\u0435\u0442\u0441\u044f \u0441\u0430\u043c, \u043a\u043e\u0433\u0434\u0430 \u0441\u0432\u044f\u0437\u044c \u0432\u0435\u0440\u043d\u0451\u0442\u0441\u044f \u2014 \u043c\u043e\u043d\u0435\u0442\u044b \u043d\u0435 \u043f\u0440\u043e\u043f\u0430\u0434\u0443\u0442';
  if(a==='runEnd')return'\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438. \u0420\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442 \u0437\u0430\u0435\u0437\u0434\u0430 \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d \u0438 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f, \u043a\u043e\u0433\u0434\u0430 \u0441\u0432\u044f\u0437\u044c \u0432\u0435\u0440\u043d\u0451\u0442\u0441\u044f';
  return'\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438. \u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u0432\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u0441\u044f, \u043a\u043e\u0433\u0434\u0430 \u0441\u0432\u044f\u0437\u044c \u0432\u0435\u0440\u043d\u0451\u0442\u0441\u044f';
}
// \u0417\u0430\u043f\u0443\u0441\u043a \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f \u0438\u0437 \u043a\u043d\u043e\u043f\u043a\u0438: \u043c\u0433\u043d\u043e\u0432\u0435\u043d\u043d\u043e\u0435 \u0441\u043e\u0441\u0442\u043e\u044f\u043d\u0438\u0435 \u00ab\u043d\u0430\u0436\u0430\u0442\u043e\u00bb, \u0437\u0430\u0449\u0438\u0442\u0430 \u043e\u0442 \u0434\u0432\u043e\u0439\u043d\u043e\u0433\u043e \u043d\u0430\u0436\u0430\u0442\u0438\u044f
const busyKeys=new Set();
async function run(a,p,opt){
  opt=opt||{};const key=opt.key||a;const btn=opt.btn||null;
  if(busyKeys.has(key))return null;
  busyKeys.add(key);if(btn)btn.classList.add('busy');
  try{
    const r=await act(a,p,opt);
    if(r&&r.msg&&!opt.quiet)toast(r.msg);
    (r&&r.notes||[]).forEach(n=>toast(n));
    if(opt.ok)opt.ok(r);
    render();showInbox();
    return r;
  }catch(e){toast(e.message,e.pending?'':'err');if(!e.pending)Haptic.err();if(opt.fail)opt.fail(e);render();return null}
  finally{busyKeys.delete(key);if(btn)btn.classList.remove('busy')}
}
let retryT=0;
async function connect(){
  clearTimeout(retryT);
  try{
    let j=null;
    if(tgData){j=await callRetry('auth',{initData:tgData,ref:refParam},undefined,2);setToken(j.t)}
    else if(token){try{j=await callRetry('state',{full:true},undefined,2)}catch(e){if(e.status===401){token=null;lsDel(TOKEN_KEY)}else throw e}}
    if(!j){
      try{j=await call('guest',{ref:refParam});setToken(j.t)}
      catch(e){if(e.net)throw e;Net.status='tg';bootDone();render();return}
    }
    takeResp(j);Net.status=Net.me.banned?'ban':'on';Net.err='';
    bootDone();render();showInbox();
    loadPub();startLive();Pend.flush();
    if(S.welcome==='new')setTimeout(welcome,400);
  }catch(e){
    Net.status='off';Net.err=e.net?'':(e.message||'')+(e.status?' (\u043a\u043e\u0434 '+e.status+')':'');
    bootDone();render();retryT=setTimeout(connect,e.net?5000:15000);
  }
}
async function refreshState(force){
  if(Net.status!=='on'&&Net.status!=='ban')return;
  if(!force&&(Reel.busy||busyKeys.size))return;
  try{await enqueue(async()=>{const j=await call('state');takeResp(j);if(Net.me.banned!==(Net.status==='ban'))Net.status=Net.me.banned?'ban':'on'});render();showInbox()}catch(e){if(e.net)netLost()}
}
window.addEventListener('online',()=>{if(Net.status==='off')connect();else Pend.flush()});
setInterval(()=>{if(!document.hidden)Pend.flush()},20000);

/* ---------- \u043f\u0443\u0431\u043b\u0438\u0447\u043d\u044b\u0435 \u0434\u0430\u043d\u043d\u044b\u0435 \u0447\u0438\u0442\u0430\u044e\u0442\u0441\u044f \u043d\u0430\u043f\u0440\u044f\u043c\u0443\u044e \u0438\u0437 \u0431\u0430\u0437\u044b: \u044d\u0442\u043e \u043d\u0435 \u0442\u0440\u0430\u0442\u0438\u0442 \u043b\u0438\u043c\u0438\u0442 \u0432\u044b\u0437\u043e\u0432\u043e\u0432 \u0444\u0443\u043d\u043a\u0446\u0438\u0438 ---------- */
function sbClient(){
  if(Net.sb)return Net.sb;
  if(window.supabase&&CFG.supabaseUrl&&CFG.anonKey)Net.sb=window.supabase.createClient(CFG.supabaseUrl,CFG.anonKey,{auth:{persistSession:false}});
  return Net.sb;
}
const CM_COLS='id,num,wall,author,nick,text,t,parent,reply_to,reply_uid,adm';
const fixC=x=>Object.assign(x,{t:Number(x.t),num:Number(x.num)||0});
const fixLot=l=>Object.assign(l,{t:Number(l.t),ask:Number(l.ask),price:Number(l.price),snum:Number(l.snum)||0});
const fixGroup=g=>({kind:g.kind,key:g.key,cnt:Number(g.cnt)||0,min_ask:Number(g.min_ask)||0,max_t:Number(g.max_t)||0,price:Number(g.price)||0});
function rememberLots(arr){
  if(Net.lotMap.size>2500)Net.lotMap.clear();
  for(const l of arr||[])if(l&&l.id)Net.lotMap.set(l.id,l);
}
function findLot(id){return Net.open.find(x=>x.id===id)||Net.myLots.find(x=>x.id===id)||Net.lotMap.get(id)||null}
function dropLotLocal(id){Net.open=Net.open.filter(x=>x.id!==id);Net.myLots=Net.myLots.filter(x=>x.id!==id);Net.lotMap.delete(id)}
function deriveGroups(list){
  const m=new Map();
  for(const l of list||[]){
    if(l.cur!=='blat'||(l.kind!=='skin'&&l.kind!=='sticker'))continue;
    const k=l.kind+'|'+l.key,g=m.get(k);
    if(!g)m.set(k,{kind:l.kind,key:l.key,cnt:1,min_ask:Number(l.ask),max_t:Number(l.t),price:Number(l.price)});
    else{g.cnt++;if(Number(l.ask)<g.min_ask)g.min_ask=Number(l.ask);if(Number(l.t)>g.max_t)g.max_t=Number(l.t);if(Number(l.price)<g.price)g.price=Number(l.price)}
  }
  return[...m.values()];
}
async function loadPub(what){
  const sb=sbClient();
  try{
    if(!sb){
      const jobs=[call('pub')];
      if(Net.me&&Net.me.uid&&(!what||what==='market'))jobs.push(call('myLots',{}).catch(()=>null));
      const [j,my]=await Promise.all(jobs);
      Net.open=(j.open||[]).map(fixLot);rememberLots(Net.open);
      Net.groups=Array.isArray(j.groups)?j.groups.map(fixGroup):deriveGroups(Net.open);
      if(my&&my.r&&Array.isArray(my.r.list)){Net.myLots=my.r.list.map(fixLot);rememberLots(Net.myLots)}
      Net.orders=j.orders||[];Net.top=j.top||[];Net.feed=j.feed||[];setCfg(j.cfg);renderPub();return;
    }
    const need=w=>!what||what===w;const jobs=[];
    if(need('market')){
      jobs.push(sb.from('listings').select('*').eq('cur','blat').eq('kind','plate').order('t',{ascending:false}).limit(500).then(r=>{if(!r.error){Net.open=(r.data||[]).map(fixLot);rememberLots(Net.open)}}));
      jobs.push(sb.from('market_groups').select('*').then(async r=>{
        if(!r.error){Net.groups=(r.data||[]).map(fixGroup);return}
        const fb=await sb.from('listings').select('*').eq('cur','blat').in('kind',['skin','sticker']).order('t',{ascending:false}).limit(1000);
        if(!fb.error)Net.groups=deriveGroups(fb.data||[]);
      }));
      if(Net.me&&Net.me.uid)jobs.push(sb.from('listings').select('*').eq('cur','blat').eq('seller',Net.me.uid).order('t',{ascending:false}).limit(500).then(r=>{if(!r.error){Net.myLots=(r.data||[]).map(fixLot);rememberLots(Net.myLots)}}));
    }
    if(need('orders'))jobs.push(sb.from('orders').select('*').order('price',{ascending:false}).limit(400).then(r=>{if(!r.error)Net.orders=(r.data||[]).map(o=>Object.assign(o,{price:Number(o.price)}))}));
    if(need('top'))jobs.push(sb.from('top_xp').select('*').then(r=>{if(!r.error)Net.top=r.data||[]}));
    if(need('kv'))jobs.push(sb.from('kv').select('key,val').in('key',['feed','cfg']).then(r=>{if(r.error)return;for(const x of r.data||[]){if(x.key==='feed')Net.feed=(x.val&&x.val.items)||[];if(x.key==='cfg')setCfg(x.val)}}));
    await Promise.all(jobs);renderPub();
  }catch(e){}
}
async function lotsOfGroup(kind,key){
  const sb=sbClient();
  if(!sb){const j=await call('pub.lots',{kind,key});const l=(j.list||[]).map(fixLot);rememberLots(l);return l}
  const r=await sb.from('listings').select('*').eq('cur','blat').eq('kind',kind).eq('key',key).order('ask',{ascending:true}).order('t',{ascending:true}).limit(200);
  const l=(r.data||[]).map(fixLot);rememberLots(l);return l;
}
async function pubProfile(uid){
  const sb=sbClient();
  if(!sb){const j=await call('pub.profile',{uid});return j}
  const [p,c]=await Promise.all([sb.from('profiles').select('*').eq('uid',uid).maybeSingle(),sb.from('comments').select(CM_COLS).eq('wall',uid).order('t',{ascending:false}).limit(300)]);
  if(p.error||!p.data)throw new Error('\u041f\u0440\u043e\u0444\u0438\u043b\u044c \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d');
  return{p:p.data,comments:(c.data||[]).map(fixC)};
}
async function profileByNum(n){
  const sb=sbClient();if(!sb){const j=await call('pub.num',{n});return j.p||null}
  const r=await sb.from('profiles').select('uid,num,nick').eq('num',n).maybeSingle();return r.data||null;
}
async function commentByNum(n){
  const sb=sbClient();if(!sb){const j=await call('pub.cnum',{n});return j.c||null}
  const r=await sb.from('comments').select(CM_COLS).eq('num',n).maybeSingle();return r.data?fixC(r.data):null;
}
async function commentsBy(uid){
  const sb=sbClient();if(!sb){const j=await call('pub.cby',{uid});return(j.list||[]).map(fixC)}
  const r=await sb.from('comments').select(CM_COLS).eq('author',uid).order('t',{ascending:false}).limit(100);return(r.data||[]).map(fixC);
}
async function salesHistory(uid){
  const sb=sbClient();if(!sb){const r=await act('myHist',{});return(r&&r.list)||[]}
  const r=await sb.from('sales').select('id,cur,kind,key,price,t,buyer,seller,bnick,snick,it,fee').or('buyer.eq.'+uid+',seller.eq.'+uid).order('t',{ascending:false}).limit(100);
  return(r.data||[]).map(x=>Object.assign(x,{t:Number(x.t),price:Number(x.price),fee:Number(x.fee)||0}));
}
const avaCache=new Map();
async function avatarOf(uid){
  if(avaCache.has(uid))return avaCache.get(uid);
  const sb=sbClient();if(!sb){avaCache.set(uid,null);return null}
  const pr=sb.from('avatars').select('data').eq('uid',uid).maybeSingle().then(r=>r.data?r.data.data:null).catch(()=>null);
  avaCache.set(uid,pr);return pr;
}
async function salesOf(key){
  const sb=sbClient();
  if(!sb){const j=await call('pub.sales',{key});return j.list||[]}
  const since=now()-30*864e5;
  let r=await sb.from('public_sales').select('price,t').eq('key',key).gte('t',since).order('t',{ascending:false}).limit(500);
  if(r.error)r=await sb.from('sales').select('price,t').eq('cur','blat').eq('key',key).gte('t',since).order('t',{ascending:false}).limit(500);
  return(r.data||[]).map(x=>({price:Number(x.price),t:Number(x.t)}));
}
const later={};
function soon(key,ms,fn){if(later[key])return;later[key]=setTimeout(()=>{later[key]=null;fn()},ms)}
function startLive(){
  const sb=sbClient();
  if(!sb){setInterval(()=>{if(!document.hidden)loadPub()},20000);setInterval(()=>{if(!document.hidden)refreshState()},45000);return}
  if(Net.ch)return;
  Net.ch=sb.channel('live')
    .on('postgres_changes',{event:'*',schema:'public',table:'listings'},()=>soon('m',700,()=>loadPub('market')))
    .on('postgres_changes',{event:'*',schema:'public',table:'orders'},()=>soon('o',700,()=>loadPub('orders')))
    .on('postgres_changes',{event:'*',schema:'public',table:'kv'},()=>soon('k',700,()=>loadPub('kv')))
    .on('postgres_changes',{event:'*',schema:'public',table:'pings',filter:'h=eq.'+Net.me.h},()=>soon('s',300,()=>refreshState()))
    .on('postgres_changes',{event:'*',schema:'public',table:'comments'},()=>soon('c',500,()=>{if(Prof.cur)Prof.reload();if(Tabs.cur==='account'&&!Page.stack.length)loadWall(Net.me.uid,$('acc-wall'))}))
    .subscribe();
  const on=sb.channel('online',{config:{presence:{key:Net.me.uid||String(Math.random())}}});
  on.on('presence',{event:'sync'},()=>{Net.online=Object.keys(on.presenceState()).length;renderOnline()})
    .subscribe(st=>{if(st==='SUBSCRIBED')on.track({t:now()}).catch(()=>{})});
  setInterval(()=>{if(!document.hidden&&Tabs.cur==='season')loadPub('top')},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){refreshState();loadPub();Pend.flush()}});
}
let inboxBusy=false;
async function showInbox(){
  if(inboxBusy||!S.inbox||!S.inbox.length||Net.status!=='on')return;
  inboxBusy=true;S.inbox.forEach(m=>toast(m.text));
  try{await act('inboxSeen')}catch(e){}
  inboxBusy=false;
}

/* ================= \u043a\u0430\u0440\u043a\u0430\u0441: \u0432\u043a\u043b\u0430\u0434\u043a\u0438, \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b, \u0448\u0442\u043e\u0440\u043a\u0438, \u0442\u043e\u0441\u0442\u044b, \u0448\u0430\u043f\u043a\u0430 ================= */
const ACT={};          // \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u0447\u0438\u043a\u0438 data-act
const ON={};           // \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u0447\u0438\u043a\u0438 data-on (input/change)
// 2.7.3: 4 \u0432\u043a\u043b\u0430\u0434\u043a\u0438. \u00ab\u0412\u043b\u043e\u0436\u0435\u043d\u0438\u044f\u00bb \u0440\u0430\u0437\u043d\u0435\u0441\u0435\u043d\u044b: \u0430\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440, \u043e\u0431\u043c\u0435\u043d \u043a\u043b\u044e\u0447\u0435\u0439 \u0438 \u043c\u0430\u0433\u0430\u0437\u0438\u043d \u0434\u043d\u044f \u2014 \u0432 \u00ab\u041c\u0430\u0433\u0430\u0437\u0438\u043d\u0435\u00bb, \u0442\u043e\u0442\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440 \u0438 \u043a\u043b\u0438\u043a\u0435\u0440 \u2014 \u0432 \u00ab\u0418\u0433\u0440\u0430\u0445\u00bb, \u0431\u0430\u043d\u043a \u2014 \u0432 \u00ab\u0410\u043a\u043a\u0430\u0443\u043d\u0442\u0435\u00bb
const TABS=[{id:'shop',n:'\u041c\u0430\u0433\u0430\u0437\u0438\u043d',i:'case'},{id:'games',n:'\u0418\u0433\u0440\u044b',i:'games'},{id:'season',n:'\u0421\u0435\u0437\u043e\u043d',i:'season'},{id:'account',n:'\u0410\u043a\u043a\u0430\u0443\u043d\u0442',i:'account'}];
const RENDER={};       // RENDER[tab]()
const Tabs={
  cur:'games', // 2.7.3: \u043f\u0440\u0438 \u0432\u0445\u043e\u0434\u0435 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u044e\u0442\u0441\u044f \u00ab\u0418\u0433\u0440\u044b\u00bb
  init(){
    const el=$('tabs');
    el.insertAdjacentHTML('beforeend',TABS.map(t=>'<button role="tab" data-act="tab" data-id="'+t.id+'" id="tb-'+t.id+'" aria-label="'+t.n+'"><i class="tpill" aria-hidden="true"></i>'+ic(t.i)+'<span>'+t.n+'</span></button>').join(''));
    $('donate-btn').innerHTML=ic('star');
    Tabs.lens(true);window.addEventListener('resize',()=>Tabs.lens(true));
  },
  // 2.6.1: \u043a\u0430\u043f\u043b\u044f \u043f\u043e\u0434 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0439 \u0432\u043a\u043b\u0430\u0434\u043a\u043e\u0439 \u2014 \u043e\u0431\u0449\u0438\u0439 \u0434\u0432\u0438\u0436\u043e\u043a Drop (31_drop.js), \u0442\u043e\u0442 \u0436\u0435, \u0447\u0442\u043e \u0443 \u0432\u0441\u0435\u0445 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0435\u0439
  lens(snap){
    const b=$('tb-'+Tabs.cur);if(!b)return;
    qsa('#tabs>button').forEach(x2=>x2.classList.toggle('on',x2===b));
    Drop.sync(snap===true);
  },
  go(id){
    if(!RENDER[id])return;
    if(Page.stack.length)Page.clear();
    Sheet.close(true);
    if(Tabs.cur===id){window.scrollTo({top:0,behavior:'smooth'});return}
    Tabs.cur=id;qsa('.tab').forEach(s=>s.classList.toggle('on',s.id==='t-'+id));
    Tabs.lens();window.scrollTo(0,0);RENDER[id]();Haptic.tick();
    if(id!=='shop')Reel.pauseIdle();else Reel.resumeIdle();
  }
};
ACT.tab=el=>Tabs.go(el.dataset.id);

/* ---------- \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b \u043f\u043e\u0432\u0435\u0440\u0445 \u0432\u043a\u043b\u0430\u0434\u043e\u043a (\u0441\u0442\u0435\u043a) ---------- */
const Page={
  stack:[],
  push(id,title,renderFn,opt){
    opt=opt||{};
    // 2.6.1: \u0434\u0432\u043e\u0439\u043d\u043e\u0435 \u043a\u0430\u0441\u0430\u043d\u0438\u0435 (\u0438\u043b\u0438 \u043a\u0430\u0441\u0430\u043d\u0438\u0435, \u043f\u0440\u0438\u0448\u0435\u0434\u0448\u0435\u0435 \u0434\u0432\u0430\u0436\u0434\u044b \u043d\u0430 \u043c\u0435\u0434\u043b\u0435\u043d\u043d\u043e\u043c \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0435) \u043d\u0435 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442 \u043e\u0434\u043d\u0443 \u0438 \u0442\u0443 \u0436\u0435 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443 \u0441\u0442\u043e\u043f\u043a\u043e\u0439
    const tp=Page.stack[Page.stack.length-1];if(tp&&tp.id===id&&Date.now()-tp.at<800)return;
    const el=document.createElement('div');el.className='page';el.dataset.pid=id;
    const backTitle=Page.stack.length?Page.stack[Page.stack.length-1].title:(TABS.find(t=>t.id===Tabs.cur)||{}).n;
    el.innerHTML='<div class="inner"><div class="nav"><button class="back glass" data-act="back">'+ic('back','ib-ios')+ic('arrowL','ib-md')+'<span>'+esc(backTitle||'\u041d\u0430\u0437\u0430\u0434')+'</span></button><div style="flex:1"></div>'+(opt.navRight||'')+'</div>'+(opt.noTitle?'':'<h1>'+esc(title)+'</h1>')+'<div class="pc"></div></div>';
    $('stack').appendChild(el);
    const prev=Page.stack[Page.stack.length-1];
    Page.stack.push({id,title,el,render:renderFn,opt,at:Date.now()});
    renderFn(el.querySelector('.pc'),el);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{el.classList.add('in');if(prev)prev.el.classList.add('under')}));
    Haptic.tap();
    if(TG&&TG.BackButton){try{TG.BackButton.show()}catch(e){}}
    return el;
  },
  pop(){
    const p=Page.stack.pop();if(!p)return;
    p.el.classList.remove('in');setTimeout(()=>p.el.remove(),420);
    const prev=Page.stack[Page.stack.length-1];if(prev){prev.el.classList.remove('under');Page.renderTop()}
    if(p.opt.onClose)p.opt.onClose();
    if(!Page.stack.length){if(!Sheet.cur&&TG&&TG.BackButton){try{TG.BackButton.hide()}catch(e){}}render()}
  },
  clear(){while(Page.stack.length){const p=Page.stack.pop();p.el.remove();if(p.opt.onClose)p.opt.onClose()}if(!Sheet.cur&&TG&&TG.BackButton){try{TG.BackButton.hide()}catch(e){}}},
  top(){return Page.stack[Page.stack.length-1]},
  renderTop(){const p=Page.top();if(!p)return;const sc=p.el.scrollTop;p.render(p.el.querySelector('.pc'),p.el);p.el.scrollTop=sc},
  is(id){const p=Page.top();return p&&p.id===id}
};
ACT.back=()=>{if(Sheet.cur)Sheet.close();else Page.pop()};
if(TG&&TG.BackButton){try{TG.BackButton.onClick(()=>ACT.back())}catch(e){}}

/* ---------- \u0448\u0442\u043e\u0440\u043a\u0438 ---------- */
const Sheet={
  cur:null,
  open(o){
    // 2.6.1: \u0442\u043e \u0436\u0435 \u043e\u043a\u043d\u043e, \u043e\u0442\u043a\u0440\u044b\u0442\u043e\u0435 \u043f\u043e\u0432\u0442\u043e\u0440\u043d\u043e \u0432 \u0442\u0435\u0447\u0435\u043d\u0438\u0435 0,5 \u0441, \u2014 \u044d\u0442\u043e \u0434\u0432\u043e\u0439\u043d\u043e\u0435 \u043a\u0430\u0441\u0430\u043d\u0438\u0435, \u0430 \u043d\u0435 \u043d\u043e\u0432\u043e\u0435 \u043e\u043a\u043d\u043e
    if(Sheet.cur&&Sheet.cur.o.title===o.title&&Date.now()-Sheet.cur.at<500)return;
    Sheet.close(true,true);
    const root=$('sheets');
    root.innerHTML='<div class="scrim" data-act="sheetx"></div><div class="sheet '+(o.cls||'')+'" role="dialog" aria-modal="true"><div class="sx"><button class="iconbtn x" data-act="sheetx" aria-label="\u0417\u0430\u043a\u0440\u044b\u0442\u044c">'+ic('close')+'</button></div><div class="grab"></div>'+(o.title?'<h2>'+esc(o.title)+'</h2>':'')+(o.lead?'<p class="lead">'+o.lead+'</p>':'')+'<div class="sb">'+o.body+'</div></div>';
    const sh=root.querySelector('.sheet'),sc=root.querySelector('.scrim');
    Sheet.cur={el:sh,o,at:Date.now()};
    if(sh.querySelector('canvas[data-skin]'))hydrateSkins(sh);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{sh.classList.add('in');sc.classList.add('in')}));
    // \u0436\u0435\u0441\u0442: \u0441\u043c\u0430\u0445\u043d\u0443\u0442\u044c \u0432\u043d\u0438\u0437
    let y0=null,dy=0;
    sh.addEventListener('touchstart',e=>{if(sh.scrollTop>0||e.target.closest('input,textarea,select,.noswipe'))return;y0=e.touches[0].clientY;dy=0},{passive:true});
    sh.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>0){sh.style.transition='none';sh.style.transform='translateY('+dy+'px)'}},{passive:true});
    sh.addEventListener('touchend',()=>{if(y0==null)return;sh.style.transition='';sh.style.transform='';if(dy>110)Sheet.close();y0=null});
    if(TG&&TG.BackButton){try{TG.BackButton.show()}catch(e){}}
    Haptic.soft();
    return sh;
  },
  close(silent,keepBack){
    const c=Sheet.cur;if(!c)return;Sheet.cur=null;
    const root=$('sheets');const sh=c.el,sc=root.querySelector('.scrim');
    const syncBack=()=>{if(!keepBack&&!Page.stack.length&&!Sheet.cur&&TG&&TG.BackButton){try{TG.BackButton.hide()}catch(e){}}};
    if(silent){root.innerHTML='';if(c.o.onClose)c.o.onClose();syncBack();return}
    sh.classList.remove('in');if(sc)sc.classList.remove('in');
    setTimeout(()=>{if(!Sheet.cur)root.innerHTML=''},380);
    if(c.o.onClose)c.o.onClose();
    syncBack();
  },
  body(html){if(Sheet.cur){Sheet.cur.el.querySelector('.sb').innerHTML=html}}
};
ACT.sheetx=()=>Sheet.close();

/* ---------- \u0442\u043e\u0441\u0442\u044b ---------- */
function toast(msg,kind){
  if(!msg)return;const box=$('toasts');
  if(box.children.length>=3)box.firstChild.remove();
  const el=document.createElement('div');el.className='toast'+(kind?' '+kind:'');el.textContent=msg;box.appendChild(el);
  const ms=Math.min(6500,2200+msg.length*35);
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),320)},ms);
}

/* ---------- \u0448\u0430\u043f\u043a\u0430: \u0443\u0440\u043e\u0432\u0435\u043d\u044c \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430, \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u0438\u0433\u0440\u044b, ID, \u043a\u043e\u0448\u0435\u043b\u0451\u043a \u0441 (+) ---------- */
function avaHTML(uid,nick,cls,has){
  const ch=esc((String(nick||'?').trim()[0]||'?').toUpperCase());
  const hue=uid?L.hashStr(uid)%360:30;
  return'<span class="ava '+(cls||'')+'" data-ava="'+(has?esc(uid):'')+'" style="background:linear-gradient(160deg,hsl('+hue+',85%,62%),hsl('+((hue+40)%360)+',80%,46%))">'+ch+'</span>';
}
function hydrateAvas(root){
  qsa('[data-ava]',root).forEach(el=>{
    const uid=el.dataset.ava;if(!uid||el.dataset.done)return;el.dataset.done='1';
    if(uid===Net.me.uid&&Me.avaData){el.innerHTML='<img alt="" src="'+Me.avaData+'">';return}
    Promise.resolve(avatarOf(uid)).then(d=>{if(d)el.innerHTML='<img alt="" src="'+d+'">'});
  });
}
const idStr=n=>n?pad8(n):'\u2014';
const admBadge=role=>role==='owner'||role==='admin'||role==='senior'?'<span class="adm">\u0410\u0434\u043c\u0438\u043d</span>':'';
function walletHTML(){
  return'<div class="wallet">'+
    '<button class="chip w-bal" data-act="walletCoins" aria-label="\u041c\u043e\u043d\u0435\u0442\u044b"><i class="coin"></i><span class="num">'+fmtN(S.bal)+'</span><span class="pl">'+ic('plus')+'</span></button>'+
    '<button class="chip w-blat" data-act="donate" aria-label="\u0411\u043b\u0430\u0442, \u043f\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u044c">'+ic('blat')+'<span class="num">'+fmtN(S.blat||0)+'</span><span class="pl">'+ic('plus')+'</span></button>'+
    '<button class="chip key w-keys" data-act="inv_exch" aria-label="\u041a\u043b\u044e\u0447\u0438, \u043e\u0431\u043c\u0435\u043d\u044f\u0442\u044c">'+ic('key')+'<span class="num">'+fmtN(S.keys)+'</span><span class="pl">'+ic('swap')+'</span></button>'+
    (Net.online>1?'<span class="chip w-on" style="background:transparent;color:var(--text2);font-weight:500"><i style="width:8px;height:8px;border-radius:50%;background:var(--green);display:inline-block"></i><span class="num">'+fmtN(Net.online)+'</span> \u043e\u043d\u043b\u0430\u0439\u043d</span>':'')+
  '</div>';
}
function appbarHTML(){
  const lv=L.level(S),pct=L.lvlPct(S);
  return'<div class="appbar">'+fireChip()+'<button class="lvlring" data-act="tab" data-id="season" aria-label="\u0423\u0440\u043e\u0432\u0435\u043d\u044c \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430 '+lv+'">'+ring(lv>=L.SEASON.max?1:pct/100,'var(--accent)')+'<b class="num">'+lv+'</b></button>'+
    '<div class="appname"><b>\u0412\u044b\u0431\u0438\u0432\u0430\u043d\u0438\u0435 \u043d\u043e\u043c\u0435\u0440\u043e\u0432</b><small>\u041f\u0440\u043e\u043f\u0443\u0441\u043a \u00b7 \u0443\u0440. '+lv+'</small></div>'+
    '<button class="uidchip num" data-act="myId" aria-label="\u0412\u0430\u0448 ID">ID '+idStr(Net.me.num)+'</button>'+
    '<button data-act="me" aria-label="\u041c\u043e\u0439 \u043f\u0440\u043e\u0444\u0438\u043b\u044c" style="border-radius:50%">'+avaHTML(Net.me.uid,S.nick,'',Net.me.ava)+'</button></div>';
}
function topHTML(title,right){
  return appbarHTML()+fireTip()+walletHTML()+'<div class="top"><h1>'+esc(title)+'</h1>'+(right||'')+'</div>'+netbar();
}
// 2.3: \u043e\u0433\u043e\u043d\u0451\u043a \u0432 \u0448\u0430\u043f\u043a\u0435. \u0421\u0435\u0440\u044b\u0439 \u2014 \u0441\u0435\u0433\u043e\u0434\u043d\u044f\u0448\u043d\u044f\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u0435\u0449\u0451 \u043d\u0435 \u0437\u0430\u0431\u0440\u0430\u043d\u0430.
function fireChip(){
  const t=now();const alive=L.fireAlive(S,t);const n=alive?S.fire.n:0;const ready=L.dayReady(S,t);
  return'<button class="firechip'+(ready?'':' lit')+'" data-act="fireGo" aria-label="\u041e\u0433\u043e\u043d\u0451\u043a: '+n+'">'+ic('fire')+'<b class="num">'+n+'</b></button>';
}
function fireTip(){
  const t=now();if(!L.dayReady(S,t)||Net.status==='loading')return'';
  const key='nomera23_firetip_'+L.mskDate(t);try{if(sessionStorage.getItem(key))return''}catch(e){}
  const alive=L.fireAlive(S,t);const n=alive?S.fire.n:0;
  const txt=n?'<b>\u041d\u0435 \u0437\u0430\u0431\u0443\u0434\u044c \u043f\u0440\u043e \u043e\u0433\u043e\u043d\u0451\u043a!</b> \u0421\u0435\u0440\u0438\u044f '+n+' '+plural(n,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439')+' \u043f\u043e\u0433\u0430\u0441\u043d\u0435\u0442 \u0432 \u043f\u043e\u043b\u043d\u043e\u0447\u044c \u043f\u043e \u041c\u043e\u0441\u043a\u0432\u0435':'<b>\u0417\u0430\u0436\u0433\u0438 \u043e\u0433\u043e\u043d\u0451\u043a!</b> \u0417\u0430\u0431\u0435\u0440\u0438 '+fmt(L.DAILY_M)+' \u0438 \u043d\u0430\u0447\u043d\u0438 \u0441\u0435\u0440\u0438\u044e \u0434\u043d\u0435\u0439';
  return'<div class="firetip"><span class="ft-ic">'+ic('fire')+'</span><span class="ft-t">'+txt+'</span><button class="pill" data-act="fireGo">\u0417\u0430\u0431\u0440\u0430\u0442\u044c</button><button class="ft-x" data-act="fireTipX" aria-label="\u0421\u043a\u0440\u044b\u0442\u044c">'+ic('close')+'</button></div>';
}
ACT.fireGo=()=>{
  if(Page.stack.length)Page.clear();Tabs.go('season');
  setTimeout(()=>{const d=document.querySelector('#t-season .daily');if(d)d.scrollIntoView({behavior:'smooth',block:'center'})},120);
};
ACT.fireTipX=()=>{try{sessionStorage.setItem('nomera23_firetip_'+L.mskDate(now()),'1')}catch(e){}qsa('.firetip').forEach(e=>e.remove())};
function netbar(){
  const n=Pend.list().length;
  if(Net.status==='off')return'<div class="netbar">\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c. \u041f\u0435\u0440\u0435\u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u0435\u043c\u0441\u044f\u2026'+(n?'<br>\u0416\u0434\u0443\u0442 \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u0438: '+n+'. \u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u043e\u0442\u0435\u0440\u044f\u0435\u0442\u0441\u044f.':'')+(Net.err?'<br><span style="opacity:.8">'+esc(Net.err)+'</span>':'')+'</div>';
  if(Net.status==='tg')return'<div class="netbar" style="background:var(--fill2);color:var(--text)">\u0418\u0433\u0440\u0430 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0447\u0435\u0440\u0435\u0437 Telegram-\u0431\u043e\u0442\u0430. \u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0431\u043e\u0442\u0430 \u0438 \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u0418\u0433\u0440\u0430\u0442\u044c\u00bb.</div>';
  if(Net.status==='ban')return'<div class="netbar">\u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043d \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0435\u0439. \u041e\u0431\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c \u043c\u043e\u0436\u043d\u043e \u0432 \u00ab\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0435\u00bb \u0432\u043e \u0432\u043a\u043b\u0430\u0434\u043a\u0435 \u00ab\u0410\u043a\u043a\u0430\u0443\u043d\u0442\u00bb.</div>';
  if(n)return'<div class="netbar" style="background:rgba(255,159,10,.14);color:var(--orange)">\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0435\u043c '+n+' '+plural(n,'\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435','\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f','\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439')+', \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d\u043d\u044b\u0445 \u0431\u0435\u0437 \u0441\u0432\u044f\u0437\u0438\u2026</div>';
  return'';
}
function renderNetbar(){qsa('.netbar').forEach(e=>e.remove());const t=qs('.tab.on .top');if(t)t.insertAdjacentHTML('afterend',netbar())}
function bumpWallet(b){
  requestAnimationFrame(()=>{
    for(const [k,cls] of [['bal','w-bal'],['blat','w-blat'],['keys','w-keys']]){
      if(b[k]===S[k])continue;
      qsa('.'+cls).forEach(el=>{el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')});
    }
  });
}
function renderWallet(){
  qsa('.w-blat .num').forEach(e=>e.textContent=fmtN(S.blat||0));
  qsa('.w-bal .num').forEach(e=>e.textContent=fmtN(S.bal));
  qsa('.w-keys .num').forEach(e=>e.textContent=fmtN(S.keys));
}
function renderOnline(){qsa('.w-on .num').forEach(e=>e.textContent=fmtN(Net.online))}
ACT.topup=()=>openDonate();
ACT.walletCoins=()=>toast('\u041c\u043e\u043d\u0435\u0442\u044b \u0434\u0430\u044e\u0442 \u0438\u0433\u0440\u044b, \u043d\u0430\u0433\u0440\u0430\u0434\u044b \u0438 \u0441\u043a\u0443\u043f\u0449\u0438\u043a');
ACT.myId=async()=>{await copyText(idStr(Net.me.num));toast('\u0412\u0430\u0448 ID '+idStr(Net.me.num)+' \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d');Haptic.tick()};

/* ---------- \u043e\u0431\u0449\u0438\u0439 \u0440\u0435\u043d\u0434\u0435\u0440 ---------- */
function render(){
  if(RENDER[Tabs.cur])RENDER[Tabs.cur]();
  Page.renderTop();
  renderBadges();
}
function renderPub(){
  if(Tabs.cur==='shop')RENDER.shopPub&&RENDER.shopPub();
  if(Tabs.cur==='season'&&RENDER.season)RENDER.season();
  if(Page.stack.length)Page.renderTop();
}
function renderBadges(){
  const t=now();
  const n=L.claimable(S,t)+L.questReady(S,t)+((S.week&&S.week.opts.length&&S.week.got.length<2)?1:0)+(L.dayReady(S,t)?1:0)+(L.rbReady(S,t)?1:0);
  const b=$('tb-season');if(!b)return;let d=b.querySelector('.dot');
  if(n&&!d){d=document.createElement('i');d.className='dot';b.appendChild(d)}else if(!n&&d)d.remove();
}
function bootDone(){const b=$('boot');if(b&&!b.classList.contains('gone')){b.classList.add('gone');setTimeout(()=>b.remove(),500)}}

/* ---------- \u0434\u0435\u043b\u0435\u0433\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435 \u0441\u043e\u0431\u044b\u0442\u0438\u0439 ---------- */
const lastAct={el:null,t:0};
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;
  const f=ACT[el.dataset.act];if(!f)return;
  e.preventDefault();
  // 2.6.1: \u043f\u043e\u0432\u0442\u043e\u0440\u043d\u044b\u0439 \u043a\u043b\u0438\u043a \u043f\u043e \u0442\u043e\u0439 \u0436\u0435 \u043a\u043d\u043e\u043f\u043a\u0435 \u0431\u044b\u0441\u0442\u0440\u0435\u0435 0,35 \u0441 (\u0434\u0440\u0435\u0431\u0435\u0437\u0433 \u043a\u0430\u0441\u0430\u043d\u0438\u044f) \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430\u0435\u043c \u2014 \u043a\u0440\u043e\u043c\u0435 \u043a\u043d\u043e\u043f\u043e\u043a, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u0436\u043c\u0443\u0442 \u0447\u0430\u0441\u0442\u043e
  const t=Date.now();if(el===lastAct.el&&t-lastAct.t<350&&!el.hasAttribute('data-rapid')){return}lastAct.el=el;lastAct.t=t;
  try{f(el,e)}catch(err){console.error(err);toast(err.message||'\u041e\u0448\u0438\u0431\u043a\u0430','err')}
  Drop.later(); // \u0432\u044b\u0431\u043e\u0440 \u0432 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0435 \u043c\u043e\u0433 \u0441\u043c\u0435\u043d\u0438\u0442\u044c\u0441\u044f \u0431\u0435\u0437 \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u043a\u0438 \u2014 \u043a\u0430\u043f\u043b\u044f \u0434\u043e\u043f\u043b\u044b\u0432\u0451\u0442
});
document.addEventListener('input',e=>{const el=e.target.closest('[data-on]');if(el&&ON[el.dataset.on])ON[el.dataset.on](el,e)});
document.addEventListener('change',e=>{const el=e.target.closest('[data-on]');if(el&&ON[el.dataset.on+'Change'])ON[el.dataset.on+'Change'](el,e)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(Sheet.cur)Sheet.close();else if(Page.stack.length)Page.pop()}});

/* ---------- 2.5.2: \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0438 \u043f\u0430\u043b\u044c\u0446\u0435\u043c, \u043a\u0430\u043a \u0432\u043e \u0432\u043a\u043b\u0430\u0434\u043a\u0430\u0445 Telegram \u043d\u0430 iOS 26 ----------
   \u0417\u0430\u0436\u0430\u043b (\u0438\u043b\u0438 \u043f\u043e\u0432\u0451\u043b \u043f\u0430\u043b\u044c\u0446\u0435\u043c \u0432\u0431\u043e\u043a) \u2014 \u043d\u0430\u0434 \u043a\u043d\u043e\u043f\u043a\u0430\u043c\u0438 \u043f\u043e\u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u043a\u0430\u043f\u043b\u044f-\u043b\u0438\u043d\u0437\u0430 \u0438 \u0435\u0434\u0435\u0442 \u0437\u0430 \u043f\u0430\u043b\u044c\u0446\u0435\u043c.
   \u041e\u0442\u043f\u0443\u0441\u0442\u0438\u043b \u2014 \u0432\u044b\u0431\u0440\u0430\u043d\u0430 \u043a\u043d\u043e\u043f\u043a\u0430 \u043f\u043e\u0434 \u043f\u0430\u043b\u044c\u0446\u0435\u043c. \u0420\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u043d\u0430 \u043d\u0438\u0436\u043d\u0438\u0445 \u0432\u043a\u043b\u0430\u0434\u043a\u0430\u0445 \u0438 \u0432\u0441\u0435\u0445 \u0441\u0435\u0433\u043c\u0435\u043d\u0442\u0430\u0445 (.segbox). */
const Scrub=(()=>{
  let st=null,suppress=0;
  const SEL='#tabs,.segbox';
  const btns=c=>[...c.children].filter(b=>b.tagName==='BUTTON'&&!b.disabled&&!b.classList.contains('off'));
  function at(x){const l=btns(st.c);let best=null,bd=1e9;for(const b of l){const r=b.getBoundingClientRect();const d=x<r.left?r.left-x:x>r.right?x-r.right:0;if(d<bd){bd=d;best=b}}return best}
  // 2.6.1: \u043f\u0430\u043b\u0435\u0446 \u0432\u0435\u0434\u0451\u0442 \u0442\u0443 \u0436\u0435 \u043a\u0430\u043f\u043b\u044e, \u0447\u0442\u043e \u0441\u0442\u043e\u0438\u0442 \u043f\u043e\u0434 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u043e\u0439 (Drop) \u2014 \u0443 \u0432\u043a\u043b\u0430\u0434\u043e\u043a \u0438 \u0443 \u0432\u0441\u0435\u0445 \u043a\u0430\u043f\u0441\u0443\u043b \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u043e
  function place(x){
    const b=at(x);if(!b)return;
    Drop.follow(st.c,x,b);
    if(b!==st.hov){if(st.hov)st.hov.classList.remove('hov');b.classList.add('hov');st.hov=b;Haptic.tick();Drop.remag(st.c)}
  }
  function begin(){
    if(!st||st.on)return;st.on=true;clearTimeout(st.tm);
    st.c.classList.add('scrub');
    place(st.x);
  }
  function end(){
    if(!st)return null;const s=st;st=null;clearTimeout(s.tm);
    window.removeEventListener('pointermove',mv,true);window.removeEventListener('pointerup',up,true);window.removeEventListener('pointercancel',cancel,true);
    if(s.on){if(s.hov)s.hov.classList.remove('hov');s.c.classList.remove('scrub')}
    Drop.release(s.c);
    return s;
  }
  function mv(e){if(!st||e.pointerId!==st.id)return;const dx=e.clientX-st.x0,dy=e.clientY-st.y0;st.x=e.clientX;
    if(!st.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){end();return}if(Math.abs(dx)>8)begin();return}
    place(e.clientX)}
  function up(e){
    if(!st||e.pointerId!==st.id)return;st.x=e.clientX;
    if(!st.on){end();return}
    // \u043a\u043d\u043e\u043f\u043a\u0430 \u043f\u043e\u0434 \u043f\u0430\u043b\u044c\u0446\u0435\u043c \u0432\u044b\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044f \u0434\u043e \u0442\u043e\u0433\u043e, \u043a\u0430\u043a \u0443\u0431\u0440\u0430\u0442\u044c \u043b\u0438\u043d\u0437\u0443
    const b=at(st.x);const s=end();suppress=Date.now()+400;
    if(b&&document.contains(s.c)&&!(b.classList.contains('on')&&s.c.id!=='tabs'))b.click();
  }
  function cancel(e){if(st&&e.pointerId===st.id)end()}
  document.addEventListener('pointerdown',e=>{
    // 2.6.2: \u0432 Material You (Android) \u0432\u0435\u0434\u0435\u043d\u0438\u044f \u043f\u0430\u043b\u044c\u0446\u0435\u043c \u043d\u0435\u0442 \u2014 \u043a\u0430\u043a \u0432 Android, \u043a\u043d\u043e\u043f\u043a\u0430 \u043f\u0440\u043e\u0441\u0442\u043e \u043d\u0430\u0436\u0438\u043c\u0430\u0435\u0442\u0441\u044f
    if(e.button>0||st||Style.on)return;const b=e.target.closest('button');if(!b)return;const c=b.parentElement;if(!c||!c.matches(SEL))return;
    if(btns(c).length<2)return;
    st={c,id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,on:false,hov:null,tm:setTimeout(()=>begin(),230)};
    // 2.6.1 (\u0432\u0442\u043e\u0440\u0430\u044f \u043f\u0440\u0430\u0432\u043a\u0430): \u043f\u0440\u0438 \u043a\u0430\u0441\u0430\u043d\u0438\u0438 \u043d\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u043e\u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f. \u0415\u0441\u043b\u0438 \u0432 \u043c\u043e\u043c\u0435\u043d\u0442 \u043a\u0430\u0441\u0430\u043d\u0438\u044f \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u0432 \u043a\u0430\u043f\u043b\u044e
    // \u043a\u043e\u043f\u0438\u044e \u043a\u043d\u043e\u043f\u043e\u043a, Safari \u043d\u0430 iPhone \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u043f\u0435\u0440\u0432\u044b\u0439 \u0442\u0430\u043f \u00ab\u043d\u0430\u0432\u0435\u0434\u0435\u043d\u0438\u0435\u043c\u00bb \u0438 \u043d\u0435 \u043d\u0430\u0436\u0438\u043c\u0430\u0435\u0442 \u043a\u043d\u043e\u043f\u043a\u0443 \u2014 \u043f\u0440\u0438\u0445\u043e\u0434\u0438\u043b\u043e\u0441\u044c \u0437\u0430\u0436\u0438\u043c\u0430\u0442\u044c.
    // \u041a\u0430\u043f\u043b\u044f \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u0435\u0442\u0441\u044f, \u0442\u043e\u043b\u044c\u043a\u043e \u043a\u043e\u0433\u0434\u0430 \u043f\u0430\u043b\u0435\u0446 \u043f\u043e\u0432\u0451\u043b (Scrub) \u0438\u043b\u0438 \u0443\u0436\u0435 \u043f\u043e\u0441\u043b\u0435 \u043d\u0430\u0436\u0430\u0442\u0438\u044f (Drop.sync \u2192 pulse)
    window.addEventListener('pointermove',mv,true);window.addEventListener('pointerup',up,true);window.addEventListener('pointercancel',cancel,true);
  },{passive:true});
  // \u043e\u0431\u044b\u0447\u043d\u044b\u0439 \u00ab\u043a\u043b\u0438\u043a\u00bb \u043f\u043e\u0441\u043b\u0435 \u0432\u0435\u0434\u0435\u043d\u0438\u044f \u043f\u0430\u043b\u044c\u0446\u0435\u043c \u043d\u0435 \u0434\u043e\u043b\u0436\u0435\u043d \u0441\u0440\u0430\u0431\u0430\u0442\u044b\u0432\u0430\u0442\u044c \u0432\u0442\u043e\u0440\u043e\u0439 \u0440\u0430\u0437
  document.addEventListener('click',e=>{if(Date.now()<suppress&&e.isTrusted&&e.target.closest(SEL)){e.stopPropagation();e.preventDefault()}},true);
  return{get on(){return!!(st&&st.on)}};
})();

/* ---------- \u043e\u0431\u0449\u0438\u0435 \u043a\u0443\u0441\u043e\u0447\u043a\u0438 ---------- */
const secH=(t,act,extra)=>act?'<button class="sec" data-act="'+act+'"'+(extra||'')+'>'+esc(t)+ic('chev','chev')+'</button>':'<div class="sec">'+esc(t)+'</div>';
function confirmSheet(title,text,okText,fn,danger){
  Sheet.open({title,lead:text,body:'<div class="foot"><button class="btn '+(danger?'danger':'pri')+' wide" data-act="cfmOk">'+esc(okText)+'</button><button class="btn wide" data-act="sheetx">\u041e\u0442\u043c\u0435\u043d\u0430</button></div>'});
  ACT.cfmOk=()=>{Sheet.close();fn()};
}
// \u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u0435 \u0441\u0434\u0435\u043b\u043a\u0438: \u0447\u0442\u043e \u043e\u0442\u0434\u0430\u0451\u0442\u0435 \u0438 \u0447\u0442\u043e \u043f\u043e\u043b\u0443\u0447\u0430\u0435\u0442\u0435 \u2014 \u0434\u043e \u043d\u0430\u0436\u0430\u0442\u0438\u044f
function dealSheet(o){
  const rows=o.rows.map(r=>'<div class="li noic"><span class="lt">'+r[0]+'</span><span class="lv num" style="color:'+(r[2]||'var(--text)')+';font-weight:600">'+r[1]+'</span></div>').join('');
  Sheet.open({title:o.title,lead:o.lead||'',body:(o.top||'')+'<div class="group" style="margin-top:6px">'+rows+'</div>'+(o.note?'<p class="note">'+o.note+'</p>':'')+'<div class="foot"><button class="btn pri wide" data-act="cfmOk">'+esc(o.ok)+'</button><button class="btn wide" data-act="sheetx">\u041e\u0442\u043c\u0435\u043d\u0430</button></div>'});
  ACT.cfmOk=el=>{o.go(el)};
}
function ring(p,color){const r=18,c=2*Math.PI*r;return'<svg class="ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="'+r+'" fill="none" stroke="var(--fill)" stroke-width="5"/><circle cx="22" cy="22" r="'+r+'" fill="none" stroke="'+(color||'var(--accent)')+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+(c*Math.max(0,Math.min(1,p))).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 22 22)"/></svg>'}
function copyText(t){
  try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).then(()=>true,()=>fallback())}catch(e){}
  return Promise.resolve(fallback());
  function fallback(){try{const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok}catch(e){return false}}
}
function openLink(url){try{if(TG&&/^https:\/\/t\.me\//.test(url)&&TG.openTelegramLink){TG.openTelegramLink(url);return}if(TG&&TG.openLink){TG.openLink(url);return}}catch(e){}window.open(url,'_blank','noopener')}
const numIn=v=>Math.max(0,Math.round(+String(v==null?'':v).replace(/[^\d]/g,'')||0));
// \u041f\u0440\u043e\u0441\u0442\u043e\u0439 \u0442\u0430\u0439\u043c\u0435\u0440: \u043e\u0431\u043d\u043e\u0432\u043b\u044f\u0435\u0442 \u044d\u043b\u0435\u043c\u0435\u043d\u0442\u044b [data-left] \u0440\u0430\u0437 \u0432 20 \u0441\u0435\u043a\u0443\u043d\u0434
setInterval(()=>{qsa('[data-left]').forEach(el=>{const t=+el.dataset.left;el.textContent=(el.dataset.pre||'')+left(t-now())})},20000);

/* ================= 2.6.1: \u043a\u0430\u043f\u043b\u044f Liquid Glass \u0434\u043b\u044f \u0432\u0441\u0435\u0445 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0435\u0439 ================= */
// \u041e\u0434\u043d\u0430 \u0438 \u0442\u0430 \u0436\u0435 \u043a\u0430\u043f\u043b\u044f \u0443 \u043d\u0438\u0436\u043d\u0438\u0445 \u0432\u043a\u043b\u0430\u0434\u043e\u043a (#tabs) \u0438 \u0443 \u0432\u0441\u0435\u0445 \u043a\u0430\u043f\u0441\u0443\u043b-\u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0435\u0439 (.segbox).
// \u041a\u0430\u043a \u0443 Apple:
//  - \u043a\u0430\u043f\u043b\u044f \u0435\u0434\u0435\u0442 \u043d\u0430 \u043f\u0440\u0443\u0436\u0438\u043d\u0435, \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f \u043f\u043e \u0432\u0440\u0435\u043c\u0435\u043d\u0438 (\u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u043e \u043d\u0430 60 \u0438 120 \u0413\u0446), \u043d\u043e\u0432\u043e\u0435 \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u0435 \u2014 \u0441 \u0442\u043e\u0433\u043e \u043c\u0435\u0441\u0442\u0430, \u0433\u0434\u0435 \u043e\u043d\u0430 \u0441\u0435\u0439\u0447\u0430\u0441;
//  - \u0432\u0442\u043e\u0440\u0430\u044f \u043f\u0440\u0443\u0436\u0438\u043d\u0430 \u2014 \u043e\u0442 \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u0438: \u0432 \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u0438 \u043a\u0430\u043f\u043b\u044f \u0432\u044b\u0442\u044f\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044f, \u043f\u0440\u0438 \u043e\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0435 \u00ab\u0434\u0440\u043e\u0436\u0438\u0442\u00bb \u0438 \u0441\u0436\u0438\u043c\u0430\u0435\u0442\u0441\u044f;
//  - \u043f\u0440\u0438 \u043a\u0430\u0441\u0430\u043d\u0438\u0438 \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u0435\u0442\u0441\u044f \u0438 \u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u0441\u044f \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u043e\u0439 \u043b\u0438\u043d\u0437\u043e\u0439: \u043f\u043e\u0434 \u043d\u0435\u0439 \u0432\u0438\u0434\u043d\u043e \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u043d\u043e\u0435 \u0441\u043e\u0434\u0435\u0440\u0436\u0438\u043c\u043e\u0435
//    (\u043a\u043e\u043f\u0438\u044f \u043a\u043d\u043e\u043f\u043e\u043a \u0432\u043d\u0443\u0442\u0440\u0438 \u043a\u0430\u043f\u043b\u0438 \u2014 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u0438 \u0432 Safari, \u0433\u0434\u0435 \u043d\u0435\u0442 \u043f\u0440\u0435\u043b\u043e\u043c\u043b\u0435\u043d\u0438\u044f \u0432 backdrop-filter);
//  - \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u044c \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u0430\u043b\u0441\u044f \u2014 \u043a\u0430\u043f\u043b\u044f \u0432\u0441\u0451 \u0440\u0430\u0432\u043d\u043e \u043f\u043b\u044b\u0432\u0451\u0442 \u0441\u043e \u0441\u0442\u0430\u0440\u043e\u0433\u043e \u043c\u0435\u0441\u0442\u0430 (\u043c\u0435\u0441\u0442\u043e \u0437\u0430\u043f\u043e\u043c\u0438\u043d\u0430\u0435\u0442\u0441\u044f \u043f\u043e \u043a\u043b\u044e\u0447\u0443).
const Drop=(()=>{
  const K=420,C=2*Math.sqrt(K)*.8,KP=520,CP=2*Math.sqrt(KP)*.72,KS=300,CS=2*Math.sqrt(KS)*.38;
  // 2.7.3: \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u043b\u0438\u043d\u0437\u044b, \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0435 \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0435\u043c \u043d\u0430 \u0442\u0435\u0441\u0442\u043e\u0432\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 (\u0441\u0442\u0440\u043e\u043a\u0430 LENS273), \u2014 \u043f\u0435\u0440\u0435\u043d\u043e\u0441\u0438\u0442\u044c \u043e\u0434\u0438\u043d \u0432 \u043e\u0434\u0438\u043d
  const LZ={mag:1.3,pull:0,band:10,steep:3,disp:.3,wide:.35,tall:.3,str:.2,tone:.5,q:3};
  // \u0437\u0430\u0449\u0438\u0442\u0430 \u0441\u043b\u0430\u0431\u044b\u0445 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u043e\u0432: \u0435\u0441\u043b\u0438 \u043b\u0438\u043d\u0437\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f \u0434\u043e\u043b\u044c\u0448\u0435 8 \u043c\u0441 \u0432 \u0441\u0440\u0435\u0434\u043d\u0435\u043c \u2014 \u0447\u0451\u0442\u043a\u043e\u0441\u0442\u044c \u00d72 \u0434\u043e \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430, \u0434\u043e\u043b\u044c\u0448\u0435 12 \u043c\u0441 \u0438 \u043d\u0430 \u00d72 \u2014 \u043b\u0438\u043d\u0437\u0430 \u0431\u0435\u0437 \u0438\u0437\u0433\u0438\u0431\u0430
  const LG={qMax:LZ.q,off:false,sum:0,n:0};
  // \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u0430\u044f \u043b\u0438\u043d\u0437\u0430: \u043f\u043e\u0434 \u043d\u0435\u0439 \u0432 \u043d\u0430\u0441\u0442\u043e\u044f\u0449\u0438\u0445 \u043a\u043d\u043e\u043f\u043a\u0430\u0445 \u0432\u044b\u0440\u0435\u0437\u0430\u0435\u0442\u0441\u044f \u0434\u044b\u0440\u0430 (clip-path: path, evenodd), \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043f\u043e\u0434\u043b\u043e\u0436\u043a\u0430 \u043d\u0435 \u043d\u0443\u0436\u043d\u0430
  // \u0438 \u0441\u043a\u0432\u043e\u0437\u044c \u043b\u0438\u043d\u0437\u0443 \u0432\u0438\u0434\u043d\u043e \u0441\u0430\u043c\u043e \u0441\u0442\u0435\u043a\u043b\u043e \u043f\u0430\u043d\u0435\u043b\u0438, \u0430 \u043d\u0435 \u0441\u0435\u0440\u0443\u044e \u0437\u0430\u043f\u043b\u0430\u0442\u043a\u0443. \u041d\u0435\u0442 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0438 \u2014 \u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u043f\u043b\u043e\u0442\u043d\u0430\u044f \u043f\u043e\u0434\u043b\u043e\u0436\u043a\u0430 (\u043f\u0440\u0430\u0432\u0438\u043b\u043e 4.1)
  const HOLE=(()=>{try{return !!(window.CSS&&CSS.supports('clip-path','path(evenodd, "M0 0H1V1Z")'))}catch(e){return false}})();
  const mem=new Map();                 // \u043a\u043b\u044e\u0447 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u044f -> {x,w}
  const live=new Set();
  let raf=0,last=0,dirty=false;
  const SEL='#tabs:not([data-clone]),.segbox:not([data-clone])';
  const btnsOf=c=>[...c.children].filter(b=>b.tagName==='BUTTON');
  function keyOf(c){
    if(c._dk)return c._dk;if(c.id)return c._dk='#'+c.id;
    const b=c.querySelector(':scope>button[data-act]');const a=b?b.dataset.act:'';
    const all=[...document.querySelectorAll('.segbox:not([data-clone])')].filter(x=>{const y=x.querySelector(':scope>button[data-act]');return y&&y.dataset.act===a});
    return c._dk=a+'#'+all.indexOf(c);
  }
  function attach(c){
    if(c._drop&&c._drop.el.isConnected)return c._drop;
    let el=c.querySelector(':scope>.lens');
    if(!el){el=document.createElement('span');el.className='lens';c.insertBefore(el,c.firstChild)}
    el.classList.add('lgdrop');el.setAttribute('aria-hidden','true');c.classList.add('dropped');
    const d={c,el,mag:null,x:NaN,w:0,top:0,h:0,vx:0,vw:0,tx:0,tw:0,p:0,vp:0,tp:0,s:0,vs:0,key:keyOf(c),hid:false};
    c._drop=d;return d;
  }
  // \u043a\u0443\u0434\u0430 \u043a\u0430\u043f\u043b\u044f \u0434\u043e\u043b\u0436\u043d\u0430 \u0432\u0441\u0442\u0430\u0442\u044c: \u043f\u043e\u0434 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u043e\u0439
  function target(d){
    const b=d.c.querySelector(':scope>button.on');if(!b||!b.offsetWidth)return null;
    return{x:b.offsetLeft,w:b.offsetWidth,top:b.offsetTop,h:b.offsetHeight};
  }
  function run(){if(!raf){last=0;raf=requestAnimationFrame(step)}}
  function to(d,t,snap){
    d.tx=t.x;d.tw=t.w;d.top=t.top;d.h=t.h;
    if(snap||isNaN(d.x)){d.x=t.x;d.w=t.w;d.vx=d.vw=0;d.s=d.vs=0;paint(d);if(!d.tp&&!d.p)return}
    live.add(d);run();
  }
  // \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0432\u0441\u0435 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0438 \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0435: \u043d\u043e\u0432\u044b\u0435 \u2014 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u044c, \u0443 \u043a\u043e\u0433\u043e \u0441\u043c\u0435\u043d\u0438\u043b\u0441\u044f \u0432\u044b\u0431\u043e\u0440 \u2014 \u043f\u043b\u044b\u0442\u044c
  // 2.6.2: \u0432 Material You (Android) \u043a\u0430\u043f\u043b\u0438 \u043d\u0435\u0442 \u2014 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u0430\u044f \u043a\u043d\u043e\u043f\u043a\u0430 \u0437\u0430\u043a\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0441\u0430\u043c\u0430, \u043a\u0430\u043a \u0432 Android
  function off(){
    for(const d of live)live.delete(d);
    document.querySelectorAll('#tabs.dropped,.segbox.dropped').forEach(c=>{c.classList.remove('dropped');const d=c._drop;if(d){if(d.mag){unmag(d)}d.el.style.cssText='';d.el.classList.remove('press');c._drop=null}});
  }
  function sync(snap){
    dirty=false;
    if(Style.on){off();return}
    document.querySelectorAll(SEL).forEach(c=>{
      if(!c.offsetParent&&c.id!=='tabs')return;
      const d=attach(c),t=target(d);
      if(!t){if(!d.hid){d.hid=true;d.el.style.opacity='0'}return}
      if(d.hid){d.hid=false;d.el.style.opacity=''}
      if(isNaN(d.x)){
        const m=mem.get(d.key);
        if(m&&!snap&&(Math.abs(m.x-t.x)>1||Math.abs(m.w-t.w)>1)){d.x=m.x;d.w=m.w;d.top=t.top;d.h=t.h;paint(d);to(d,t)}
        else to(d,t,true);
        if(m&&!snap&&Math.abs(m.x-t.x)>4)pulse(d);
      }else if(snap===true)to(d,t,true);
      else if(Math.abs(d.tx-t.x)>.5||Math.abs(d.tw-t.w)>.5||d.top!==t.top||d.h!==t.h){if(!d.tp&&Math.abs(d.x-t.x)>4)pulse(d);to(d,t)}
      mem.set(d.key,{x:t.x,w:t.w});
    });
  }
  // \u043d\u0430\u0436\u0430\u0442\u0438\u0435 (\u0442\u0430\u043f): \u043a\u0430\u043f\u043b\u044f \u043d\u0430 \u043b\u0435\u0442\u0443 \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u0435\u0442\u0441\u044f \u0432 \u043b\u0438\u043d\u0437\u0443 \u0438 \u043e\u043f\u0430\u0434\u0430\u0435\u0442 \u043d\u0430 \u043d\u043e\u0432\u043e\u043c \u043c\u0435\u0441\u0442\u0435 \u2014 \u0443\u0436\u0435 \u043f\u043e\u0441\u043b\u0435 \u0442\u043e\u0433\u043e, \u043a\u0430\u043a \u043a\u043d\u043e\u043f\u043a\u0430 \u043d\u0430\u0436\u0430\u043b\u0430\u0441\u044c
  function pulse(d){d.tp=1;clearTimeout(d.pt);d.pt=setTimeout(()=>{d.tp=0;live.add(d);run()},170)}
  function later(){if(Style.on)return;if(!dirty){dirty=true;requestAnimationFrame(()=>{if(dirty)sync()})}}
  function step(ts){
    raf=0;const dt=last?Math.min(.034,(ts-last)/1000):1/60;last=ts;
    for(const d of live){
      if(!d.el.isConnected){live.delete(d);continue}
      const n=Math.max(1,Math.round(dt/(1/240))),h=dt/n;
      for(let i=0;i<n;i++){
        d.vx+=(K*(d.tx-d.x)-C*d.vx)*h;d.x+=d.vx*h;
        d.vw+=(K*(d.tw-d.w)-C*d.vw)*h;d.w+=d.vw*h;
        d.vp+=(KP*(d.tp-d.p)-CP*d.vp)*h;d.p+=d.vp*h;
        // \u0432\u044b\u0442\u044f\u0433\u0438\u0432\u0430\u043d\u0438\u0435 \u0441\u043b\u0435\u0434\u0443\u0435\u0442 \u0437\u0430 \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u044c\u044e, \u043d\u043e \u0441\u043e \u0441\u0432\u043e\u0435\u0439 \u043f\u0440\u0443\u0436\u0438\u043d\u043e\u0439 \u2014 \u043f\u043e\u0441\u043b\u0435 \u043e\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0438 \u043a\u0430\u043f\u043b\u044f \u00ab\u0434\u0440\u043e\u0436\u0438\u0442\u00bb
        const st=Math.min(LZ.str,Math.abs(d.vx)/2200*LZ.str); // 2.7.3: \u0432\u044b\u0442\u044f\u0433\u0438\u0432\u0430\u043d\u0438\u0435 \u043f\u0440\u0438 \u0431\u044b\u0441\u0442\u0440\u043e\u043c \u0432\u0435\u0434\u0435\u043d\u0438\u0438 \u2014 \u043a\u0430\u043a \u043d\u0430 \u0442\u0435\u0441\u0442\u043e\u0432\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435
        d.vs+=(KS*(st-d.s)-CS*d.vs)*h;d.s+=d.vs*h;
      }
      paint(d);
      if(Math.abs(d.tx-d.x)<.3&&Math.abs(d.vx)<4&&Math.abs(d.tw-d.w)<.3&&Math.abs(d.vw)<4&&Math.abs(d.tp-d.p)<.004&&Math.abs(d.vp)<.05&&Math.abs(d.s)<.004&&Math.abs(d.vs)<.05){
        d.x=d.tx;d.w=d.tw;d.p=d.tp;d.s=0;d.vx=d.vw=d.vp=d.vs=0;paint(d);live.delete(d);
      }
    }
    if(live.size)raf=requestAnimationFrame(step);
  }
  function on0(p){return p>.02}
  function paint(d){
    const el=d.el,s=Math.max(-.12,d.s),p=Math.max(0,d.p),isTab=d.c.id==='tabs';
    // 2.6.4: \u0432 \u043d\u0438\u0436\u043d\u0435\u0439 \u043f\u0430\u043d\u0435\u043b\u0438 \u043a\u0430\u043f\u043b\u044f \u2014 \u043f\u043b\u043e\u0442\u043d\u0430\u044f \u043a\u0430\u043f\u0441\u0443\u043b\u0430, \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u0435\u0442\u0441\u044f \u0443\u043c\u0435\u0440\u0435\u043d\u043d\u043e \u0438 \u0446\u0435\u043b\u0438\u043a\u043e\u043c \u043f\u043e\u043c\u0435\u0449\u0430\u0435\u0442\u0441\u044f \u0432\u043d\u0443\u0442\u0440\u0438 \u043f\u0430\u043d\u0435\u043b\u0438
    // 2.7.2: \u043a\u0430\u043a \u0432 Telegram \u2014 \u043f\u0440\u0438 \u043d\u0430\u0436\u0430\u0442\u0438\u0438 \u043b\u0438\u043d\u0437\u0430 \u0432\u044b\u0448\u0435 \u043f\u0430\u043d\u0435\u043b\u0438 \u0438 \u0432\u044b\u0445\u043e\u0434\u0438\u0442 \u0437\u0430 \u0435\u0451 \u043a\u0440\u0430\u0439 (\u0443 #tabs overflow: visible, \u043f\u0440\u0430\u0432\u0438\u043b\u043e 4.3)
    // \u0444\u043e\u0440\u043c\u0430 \u043a\u0430\u043a \u0432 Telegram: \u0432\u044b\u0442\u044f\u043d\u0443\u0442\u0430\u044f \u043a\u0430\u043f\u0441\u0443\u043b\u0430 (~1,5 : 1), \u0437\u0430\u043c\u0435\u0442\u043d\u043e \u0432\u044b\u0448\u0435 \u043f\u0430\u043d\u0435\u043b\u0438
    const k=isTab?1:.75; // \u0443 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0435\u0439-\u043a\u0430\u043f\u0441\u0443\u043b \u043f\u0443\u0437\u044b\u0440\u044c \u0447\u0443\u0442\u044c \u0441\u043a\u0440\u043e\u043c\u043d\u0435\u0435 (\u043a\u0430\u043a \u043d\u0430 \u0442\u0435\u0441\u0442\u043e\u0432\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435)
    const sx=(1+LZ.wide*p*k)*(1+s),sy=(1+LZ.tall*p*k)*(1-s*.45);
    el.style.width=d.w.toFixed(1)+'px';el.style.height=d.h+'px';
    // \u0443 \u043a\u0440\u0430\u0439\u043d\u0438\u0445 \u0432\u043a\u043b\u0430\u0434\u043e\u043a \u0440\u0430\u0437\u0434\u0443\u0442\u0430\u044f \u043b\u0438\u043d\u0437\u0430 \u043d\u0435 \u0432\u044b\u043b\u0435\u0437\u0430\u0435\u0442 \u0437\u0430 \u0442\u043e\u0440\u0435\u0446 \u043f\u0430\u043d\u0435\u043b\u0438 (\u0438\u043d\u0430\u0447\u0435 \u0441\u043a\u0432\u043e\u0437\u044c \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u0443\u044e \u043b\u0438\u043d\u0437\u0443 \u0432\u0438\u0434\u0435\u043d \u0432\u0442\u043e\u0440\u043e\u0439 \u043a\u0440\u0430\u0439)
    const cw=d.c.clientWidth,Wl=d.w*sx,lft=d.x+d.w/2-Wl/2;
    d.ox=on0(p)&&cw>0&&Wl<cw-4?(lft<2?2-lft:lft+Wl>cw-2?(cw-2)-(lft+Wl):0):0;
    el.style.transform='translate3d('+(d.x+d.ox).toFixed(2)+'px,'+d.top+'px,0) scale('+sx.toFixed(4)+','+sy.toFixed(4)+')';
    el.style.setProperty('--p',p.toFixed(3));
    const on=p>.02||d.tp>0;el.classList.toggle('press',on);
    if(on){if(!d.mag)mag(d);magPaint(d,sx,sy,p);hole(d,sx,sy)}
    else if(d.mag)unmag(d);
    if(!isNaN(d.x))mem.set(d.key,{x:d.x,w:d.w});
  }
  /* ---------- 2.7.3: \u043b\u0438\u043d\u0437\u0430 \u0441 \u043d\u0430\u0441\u0442\u043e\u044f\u0449\u0435\u0439 \u043f\u0438\u043a\u0441\u0435\u043b\u044c\u043d\u043e\u0439 \u0440\u0435\u0444\u0440\u0430\u043a\u0446\u0438\u0435\u0439 ----------
     \u0425\u043e\u043b\u0441\u0442 \u0440\u044f\u0434\u043e\u043c \u0441 \u043a\u0430\u043f\u043b\u0435\u0439 (\u043d\u0435 \u0432\u043d\u0443\u0442\u0440\u0438: \u043a\u0430\u043f\u043b\u044f \u043c\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0435\u0442\u0441\u044f, \u0430 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0430 \u043d\u0435 \u0434\u043e\u043b\u0436\u043d\u0430 \u0440\u0430\u0441\u0442\u044f\u0433\u0438\u0432\u0430\u0442\u044c\u0441\u044f).
     \u0420\u0430\u0441\u0442\u0440 \u0441\u043e\u0434\u0435\u0440\u0436\u0438\u043c\u043e\u0433\u043e (\u0438\u043a\u043e\u043d\u043a\u0438, \u043f\u043e\u0434\u043f\u0438\u0441\u0438, \u0442\u043e\u0447\u043a\u0438) \u0440\u0438\u0441\u0443\u0435\u0442\u0441\u044f \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u0438 \u043f\u0440\u0438 \u0441\u043c\u0435\u043d\u0435 \u043f\u043e\u0434\u0441\u0432\u0435\u0447\u0435\u043d\u043d\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u0438.
     \u041a\u0430\u0436\u0434\u044b\u0439 \u043f\u0438\u043a\u0441\u0435\u043b\u044c \u043b\u0438\u043d\u0437\u044b \u0431\u0435\u0440\u0451\u0442 \u0446\u0432\u0435\u0442 \u0438\u0437 \u0440\u0430\u0441\u0442\u0440\u0430 \u0441\u043e \u0441\u0432\u043e\u0438\u043c \u0441\u0434\u0432\u0438\u0433\u043e\u043c:
       - \u043f\u043b\u043e\u0441\u043a\u0438\u0439 \u0446\u0435\u043d\u0442\u0440: \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u0438\u0435 LZ.mag;
       - \u043f\u043e\u043b\u043e\u0441\u0430 \u0443 \u043a\u0440\u043e\u043c\u043a\u0438 \u0448\u0438\u0440\u0438\u043d\u043e\u0439 LZ.band: \u0442\u043e\u0447\u043a\u0430 \u0443\u0445\u043e\u0434\u0438\u0442 \u043d\u0430\u0440\u0443\u0436\u0443 \u0432\u0434\u043e\u043b\u044c \u043d\u043e\u0440\u043c\u0430\u043b\u0438 \u043a \u043a\u0440\u043e\u043c\u043a\u0435 (\u043a\u0440\u0443\u0442\u0438\u0437\u043d\u0430 LZ.steep),
         \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u0443 \u043a\u0440\u043e\u043c\u043a\u0438 \u0431\u0443\u043a\u0432\u044b \u0438 \u0438\u043a\u043e\u043d\u043a\u0438 \u0433\u043d\u0443\u0442\u0441\u044f, \u0430 \u043d\u0435 \u0434\u0432\u043e\u044f\u0442\u0441\u044f;
       - \u043a\u0440\u0430\u0441\u043d\u044b\u0439, \u0437\u0435\u043b\u0451\u043d\u044b\u0439 \u0438 \u0441\u0438\u043d\u0438\u0439 \u0432 \u044d\u0442\u043e\u0439 \u043f\u043e\u043b\u043e\u0441\u0435 \u0441\u0434\u0432\u0438\u0433\u0430\u044e\u0442\u0441\u044f \u043f\u043e-\u0440\u0430\u0437\u043d\u043e\u043c\u0443 (LZ.disp) \u2014 \u0440\u0430\u0434\u0443\u0433\u0430 \u0442\u043e\u043b\u044c\u043a\u043e \u0443 \u043a\u0440\u043e\u043c\u043a\u0438.
     \u041f\u043e\u0434 \u043b\u0438\u043d\u0437\u043e\u0439 \u2014 \u0441\u0432\u043e\u0439 \u0442\u043e\u043d (\u0432\u0430\u0440\u0438\u0430\u043d\u0442 \u00ab\u0431\u00bb, \u043f\u043b\u043e\u0442\u043d\u043e\u0441\u0442\u044c LZ.tone), \u043d\u0430\u0441\u0442\u043e\u044f\u0449\u0438\u0435 \u043a\u043d\u043e\u043f\u043a\u0438 \u043f\u043e\u0434 \u043d\u0435\u0439 \u0432\u044b\u0440\u0435\u0437\u0430\u043d\u044b (hole).
     \u0422\u043e\u043b\u044c\u043a\u043e High \u0438 Max; \u043d\u0430 Low \u0438 Medium \u2014 \u043a\u0430\u043f\u043b\u044f \u0431\u0435\u0437 \u043a\u043e\u043f\u0438\u0438, \u043a\u0430\u043a \u0440\u0430\u043d\u044c\u0448\u0435. */
  const icache=new Map();
  function iconImg(svg,color){
    const k=svg.innerHTML+'|'+color;let im=icache.get(k);if(im)return im;
    const vb=svg.getAttribute('viewBox')||'0 0 24 24';
    const src='<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'" width="96" height="96" fill="'+color+'" color="'+color+'">'+svg.innerHTML.replace(/currentColor/g,color)+'</svg>';
    im=new Image();im.onload=()=>{for(const c of document.querySelectorAll('#tabs.dropped,.segbox.dropped'))if(c._drop){c._drop.dirty=true;if(c._drop.scache)c._drop.scache.clear()}};
    im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);icache.set(k,im);return im;
  }
  const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  function mag(d){
    if(!Glass.has('mag')||LG.off)return;
    const cv=document.createElement('canvas');cv.className='drop-cv';cv.setAttribute('aria-hidden','true');
    d.c.insertBefore(cv,d.el); // \u043f\u043e\u0434 \u043a\u0430\u043f\u043b\u0435\u0439: \u0435\u0451 \u043a\u0440\u043e\u043c\u043a\u0430 \u0438 \u0431\u043b\u0438\u043a \u043b\u043e\u0436\u0430\u0442\u0441\u044f \u043f\u043e\u0432\u0435\u0440\u0445 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0438
    d.cv=cv;d.ctx=cv.getContext('2d');d.src=document.createElement('canvas');d.sctx=d.src.getContext('2d',{willReadFrequently:true});
    d.mag=cv;d.hot=-2;d.dirty=true;d.lastKey='';d.bt=btnsOf(d.c);d.scache=new Map();
    // \u0440\u0430\u0437\u043c\u0435\u0440\u044b \u043a\u043d\u043e\u043f\u043e\u043a \u0447\u0438\u0442\u0430\u0435\u043c \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u0437\u0430 \u043d\u0430\u0436\u0430\u0442\u0438\u0435: \u0447\u0442\u0435\u043d\u0438\u0435 \u0432 \u043a\u0430\u0436\u0434\u043e\u043c \u043a\u0430\u0434\u0440\u0435 \u043f\u043e\u0441\u043b\u0435 \u0437\u0430\u043f\u0438\u0441\u0438 \u0441\u0442\u0438\u043b\u0435\u0439 \u0437\u0430\u0441\u0442\u0430\u0432\u043b\u044f\u043b\u043e \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043f\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0442\u044c \u0432\u0441\u044e \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443
    d.geo=d.bt.map(b=>({x:b.offsetLeft,y:b.offsetTop,w:b.offsetWidth,h:b.offsetHeight})); // \u0440\u0430\u0441\u0442\u0440 \u043d\u0430 \u043a\u0430\u0436\u0434\u0443\u044e \u043f\u043e\u0434\u0441\u0432\u0435\u0447\u0435\u043d\u043d\u0443\u044e \u043a\u043d\u043e\u043f\u043a\u0443 \u2014 \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u0437\u0430 \u043d\u0430\u0436\u0430\u0442\u0438\u0435
    d.el.classList.toggle('clear',HOLE);
  }
  function buildSource(d){
    d.sv=(d.sv||0)+1;
    const hit=d.scache.get(d.hot);if(hit&&hit.q===d.q){d.sdata=hit.data;d.sw=hit.w;d.sh=hit.h;d.M=hit.M;d.dirty=false;return}
    const c=d.c,q=d.q,M=d.M=24,bw=c.clientWidth,bh=c.clientHeight;
    const W=Math.ceil((bw+2*M)*q),H=Math.ceil((bh+2*M)*q);
    if(d.src.width!==W||d.src.height!==H){d.src.width=W;d.src.height=H}
    const g=d.sctx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(q,0,0,q,M*q,M*q);
    const cr=c.getBoundingClientRect(),ox=cr.left+c.clientLeft,oy=cr.top+c.clientTop;
    const acc=cssv('--accent')||'#3e88f7';
    btnsOf(c).forEach((b,i)=>{
      const col=(i===d.hot||b.classList.contains('on'))?acc:getComputedStyle(b).color;
      const svg=b.querySelector(':scope>svg');
      if(svg){const r=svg.getBoundingClientRect();const im=iconImg(svg,col);if(im.complete&&im.naturalWidth)g.drawImage(im,r.left-ox,r.top-oy,r.width,r.height)}
      const sp=b.querySelector(':scope>span');const tEl=sp||b;const txt=(sp?sp.textContent:[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('')).trim();
      if(txt){const r=tEl.getBoundingClientRect(),cs=getComputedStyle(tEl);
        g.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';
        g.fillText(txt,r.left-ox+r.width/2,r.top-oy+r.height/2+.5)}
      const dot=b.querySelector('.dot');
      if(dot){const r=dot.getBoundingClientRect();g.fillStyle='#ff3b30';g.beginPath();g.arc(r.left-ox+r.width/2,r.top-oy+r.height/2,r.width/2,0,7);g.fill()}
    });
    d.sdata=g.getImageData(0,0,W,H).data;d.sw=W;d.sh=H;d.dirty=false;
    d.scache.set(d.hot,{data:d.sdata,w:W,h:H,M,q});
  }
  function magPaint(d,sx,sy,p){
    if(!d.cv)return;
    const c=d.c,isTab=c.id==='tabs';
    const q=d.q=Math.min(LG.qMax,Math.max(1,Math.round(window.devicePixelRatio||1)));
    // \u043f\u043e\u0434\u0441\u0432\u0435\u0447\u0435\u043d\u0430 \u043a\u043d\u043e\u043f\u043a\u0430 \u043f\u043e\u0434 \u0446\u0435\u043d\u0442\u0440\u043e\u043c \u043b\u0438\u043d\u0437\u044b
    const cx=d.x+(d.ox||0)+d.w/2,cy=d.top+d.h/2;
    let hot=-1,bd=1e9;d.geo.forEach((g,i)=>{const dd=Math.abs(g.x+g.w/2-cx);if(dd<bd){bd=dd;hot=i}});
    if(hot!==d.hot){d.hot=hot;d.dirty=true}
    if(d.dirty)buildSource(d);
    const k=isTab?1:.75;
    const W=d.w*sx,H=d.h*sy;
    const Wm=Math.ceil(d.w*(1+LZ.wide*k)*(1+LZ.str)+6),Hm=Math.ceil(d.h*(1+LZ.tall*k)+6);
    if(d.cv.width!==Wm*q||d.cv.height!==Hm*q){d.cv.width=Wm*q;d.cv.height=Hm*q;d.cv.style.width=Wm+'px';d.cv.style.height=Hm+'px';d.img=d.ctx.createImageData(Wm*q,Hm*q);d.buf=new Uint32Array(d.img.data.buffer)}
    // \u043f\u0430\u043b\u0435\u0446 \u0441\u0442\u043e\u0438\u0442, \u043b\u0438\u043d\u0437\u0430 \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f \u2014 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0443 \u043d\u0435 \u043f\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0435\u043c
    const key=cx.toFixed(1)+'|'+W.toFixed(1)+'|'+H.toFixed(1)+'|'+p.toFixed(3)+'|'+d.hot+'|'+d.sv;
    if(key===d.lastKey)return;d.lastKey=key;const t0=performance.now();
    d.cv.style.transform='translate3d('+(cx-Wm/2).toFixed(2)+'px,'+(cy-Hm/2).toFixed(2)+'px,0)';
    const buf=d.buf,cw=Wm*q,ch=Hm*q;buf.fill(0);
    const src=d.sdata,sw=d.sw,sh=d.sh,M=d.M,swm=sw-1,shm=sh-1;
    const pc=Math.min(1,Math.max(0,p)),pm=1-(1-pc)*(1-pc)*(1-pc); // \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u0438\u0435 \u043e\u043f\u0435\u0440\u0435\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u043d\u0438\u0435
    const M0=1+(LZ.mag-1)*pm,iM=1/M0,pull=1+LZ.pull*pm,B=Math.max(1,LZ.band),gam=LZ.steep,disp=LZ.disp;
    const tA=LZ.tone*Math.min(1,p*2),tR=28,tG=28,tB=32; // \u0441\u0432\u043e\u0439 \u0442\u043e\u043d \u043f\u043e\u0434 \u043b\u0438\u043d\u0437\u043e\u0439
    const bgR=Math.round(28*LZ.tone+70*(1-LZ.tone)),bgG=Math.round(28*LZ.tone+72*(1-LZ.tone)),bgB=Math.round(32*LZ.tone+80*(1-LZ.tone));
    const r=H/2,a=Math.max(0,W/2-r),ox=cx+M,oy=cy+M;
    const y0=Math.max(0,Math.floor((Hm/2-H/2)*q)),y1=Math.min(ch,Math.ceil((Hm/2+H/2)*q));
    const x0=Math.max(0,Math.floor((Wm/2-W/2)*q)),x1=Math.min(cw,Math.ceil((Wm/2+W/2)*q));
    let SA=0;
    function samp(xs,ys,c4){
      xs*=q;ys*=q;
      if(xs<0||ys<0||xs>=swm||ys>=shm){SA=0;return 0}
      const xi=xs|0,yi=ys|0,fx=xs-xi,fy=ys-yi,i=(yi*sw+xi)*4,j=i+sw*4;
      const a00=src[i+3],a10=src[i+7],a01=src[j+3],a11=src[j+7];
      if((a00|a10|a01|a11)===0){SA=0;return 0}
      SA=(a00*(1-fx)+a10*fx)*(1-fy)+(a01*(1-fx)+a11*fx)*fy;
      return ((src[i+c4]*a00*(1-fx)+src[i+4+c4]*a10*fx)*(1-fy)+(src[j+c4]*a01*(1-fx)+src[j+4+c4]*a11*fx)*fy)/255;
    }
    for(let py=y0;py<y1;py++){
      const v=(py+.5)/q-Hm/2;
      for(let px=x0;px<x1;px++){
        const u=(px+.5)/q-Wm/2,au=u<0?-u:u,dx=au>a?au-a:0,dist=Math.sqrt(dx*dx+v*v),e=r-dist;
        if(e<=0)continue;
        let R,G,Bc,A,Ar,Ag,Ab;
        let ur=u*iM,vr=v*iM;
        if(e<B){
          const t=1-e/B,s2=Math.pow(t,gam),nx=dist>0?(u<0?-dx:dx)/dist:0,ny=dist>0?v/dist:0,sN=u*nx+v*ny,D=s2*(sN*pull-sN*iM);
          R=samp(ox+ur+nx*D*(1-disp),oy+vr+ny*D*(1-disp),0);Ar=SA;
          G=samp(ox+ur+nx*D,oy+vr+ny*D,1);Ag=SA;
          Bc=samp(ox+ur+nx*D*(1+disp),oy+vr+ny*D*(1+disp),2);Ab=SA;
          A=Ar>Ag?(Ar>Ab?Ar:Ab):(Ag>Ab?Ag:Ab);
          if(A>0){R+=(A-Ar)*bgR/255;G+=(A-Ag)*bgG/255;Bc+=(A-Ab)*bgB/255}
        }else{
          R=samp(ox+ur,oy+vr,0);A=SA;if(A>0){G=samp(ox+ur,oy+vr,1);Bc=samp(ox+ur,oy+vr,2)}else{G=0;Bc=0}
        }
        // \u0441\u043e\u0434\u0435\u0440\u0436\u0438\u043c\u043e\u0435 \u043f\u043e\u0432\u0435\u0440\u0445 \u0441\u0432\u043e\u0435\u0433\u043e \u0442\u043e\u043d\u0430 (\u0432\u0441\u0451 \u0432 \u0434\u043e\u043b\u044f\u0445 0..255, \u043f\u0440\u0435\u043c\u0443\u043b\u044c\u0442\u0438\u043f\u043b\u0438\u0446\u0438\u0440\u043e\u0432\u0430\u043d\u043e)
        const aC=A/255,aT=tA*(1-aC),aO=aC+aT;
        if(aO<=0)continue;
        const aa=e*q<1?e*q:1;
        const o=(R+tR*aT)/aO,gg=(G+tG*aT)/aO,bb=(Bc+tB*aT)/aO;
        buf[py*cw+px]=(((aO*aa*255)|0)<<24)|((bb>255?255:bb|0)<<16)|((gg>255?255:gg|0)<<8)|(o>255?255:o|0);
      }
    }
    d.ctx.putImageData(d.img,0,0);
    LG.sum+=performance.now()-t0;LG.n++;
    if(LG.n>=24){const avg=LG.sum/LG.n;LG.sum=0;LG.n=0;
      if(avg>12&&LG.qMax<=2){LG.off=true;console.warn('lens: slow, refraction off',avg.toFixed(1))}
      else if(avg>8&&LG.qMax>2){LG.qMax=2;d.dirty=true;d.scache.clear();console.warn('lens: slow, quality x2',avg.toFixed(1))}}
  }
  // \u0434\u044b\u0440\u0430 \u043f\u043e\u0434 \u043b\u0438\u043d\u0437\u043e\u0439 \u0432 \u043d\u0430\u0441\u0442\u043e\u044f\u0449\u0438\u0445 \u043a\u043d\u043e\u043f\u043a\u0430\u0445: \u0442\u0430 \u0436\u0435 \u043a\u0430\u043f\u0441\u0443\u043b\u0430, \u0447\u0442\u043e \u0438 \u043b\u0438\u043d\u0437\u0430 (\u0432 \u043a\u043e\u043e\u0440\u0434\u0438\u043d\u0430\u0442\u0430\u0445 \u043a\u0430\u0436\u0434\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u0438)
  function hole(d,sx,sy){
    if(!HOLE||!d.mag)return;
    if(!d.geo)return;
    const W=d.w*sx,Hh=d.h*sy,x0=d.x+(d.ox||0)+d.w/2-W/2,y0=d.top+d.h/2-Hh/2,r=Math.min(W,Hh)/2-.5;
    for(let i=0;i<d.bt.length;i++){
      const b=d.bt[i],g=d.geo[i],bx=g.x,by=g.y,bw=g.w,bh=g.h;
      const L=x0-bx,T=y0-by,Rr=L+W,B=T+Hh;
      if(Rr<0||L>bw||B<0||T>bh){if(b._cp){b._cp='';b.style.clipPath=''}continue}
      const f=v=>v.toFixed(1);
      const cp='path(evenodd, "M-40 -40H'+f(bw+40)+'V'+f(bh+40)+'H-40Z M'+f(L+r)+' '+f(T)+'H'+f(Rr-r)+'A'+f(r)+' '+f(r)+' 0 0 1 '+f(Rr-r)+' '+f(B)+'H'+f(L+r)+'A'+f(r)+' '+f(r)+' 0 0 1 '+f(L+r)+' '+f(T)+'Z")';
      if(b._cp!==cp){b._cp=cp;b.style.clipPath=cp}
    }
  }
  function unmag(d){
    if(d.mag){d.mag.remove();d.mag=null;d.cv=null;d.sdata=null}
    d.el.classList.remove('clear');
    (d.bt||[...d.c.querySelectorAll(':scope>button')]).forEach(b=>{if(b.style.clipPath||b._cp){b._cp='';b.style.clipPath=''}});
    d.bt=null;d.geo=null;
  }
  return{
    sync,later,attach,
    // \u043f\u0430\u043b\u0435\u0446 \u0432\u0435\u0434\u0451\u0442 \u043a\u0430\u043f\u043b\u044e: \u0446\u0435\u043d\u0442\u0440 \u043a\u0430\u043f\u043b\u0438 \u043f\u043e\u0434 \u043f\u0430\u043b\u044c\u0446\u0435\u043c, \u0448\u0438\u0440\u0438\u043d\u0430 \u2014 \u043a\u043d\u043e\u043f\u043a\u0438 \u043f\u043e\u0434 \u043f\u0430\u043b\u044c\u0446\u0435\u043c
    follow(c,clientX,b){
      const d=attach(c),bs=btnsOf(c);const r=c.getBoundingClientRect(),w=b.offsetWidth;
      const pad=c.id==='tabs'&&c.clientWidth>w*1.5?w*.22+2:0;
      const lo=Math.max(bs[0].offsetLeft,pad),hi=Math.min(bs[bs.length-1].offsetLeft+bs[bs.length-1].offsetWidth-w,c.clientWidth-w-pad);
      const x=Math.max(lo,Math.min(Math.max(lo,hi),clientX-r.left-c.clientLeft-w/2));
      d.tp=1;d.finger=true;if(isNaN(d.x)){const t=target(d);if(t)to(d,t,true)}
      d.top=b.offsetTop;d.h=b.offsetHeight;d.tx=x;d.tw=w;live.add(d);run();
    },
    // \u043a\u0430\u0441\u0430\u043d\u0438\u0435: \u043a\u0430\u043f\u043b\u044f \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u0435\u0442\u0441\u044f \u043d\u0430 \u043c\u0435\u0441\u0442\u0435; \u043e\u0442\u043f\u0443\u0441\u0442\u0438\u043b\u0438 \u2014 \u0441\u0434\u0443\u0432\u0430\u0435\u0442\u0441\u044f \u0438 \u043f\u043b\u044b\u0432\u0451\u0442 \u043a \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u0435
    press(c){const d=attach(c);if(isNaN(d.x)){const t=target(d);if(!t)return;to(d,t,true)}d.tp=1;d.finger=true;live.add(d);run()},
    release(c){const d=c&&c._drop;if(!d)return;d.tp=0;d.finger=false;live.add(d);run();setTimeout(()=>sync(),0)},
    // \u043a\u043e\u043f\u0438\u044e \u043f\u0435\u0440\u0435\u0441\u043e\u0431\u0440\u0430\u0442\u044c (\u043f\u043e\u0434\u0441\u0432\u0435\u0442\u0438\u043b\u0430\u0441\u044c \u0434\u0440\u0443\u0433\u0430\u044f \u043a\u043d\u043e\u043f\u043a\u0430 \u043f\u043e\u0434 \u043f\u0430\u043b\u044c\u0446\u0435\u043c)
    remag(c){const d=c._drop;if(d&&d.mag){unmag(d);mag(d);paint(d)}},
    state(c){const d=c&&c._drop;return d?{x:d.x,w:d.w,tx:d.tx,tw:d.tw,p:d.p,moving:live.has(d)}:null},
    get running(){return!!raf}
  };
})();
// \u043d\u043e\u0432\u044b\u0435 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0438 \u043f\u043e\u044f\u0432\u043b\u044f\u044e\u0442\u0441\u044f \u043f\u0440\u0438 \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u043a\u0435 \u0441\u0442\u0440\u0430\u043d\u0438\u0446 \u2014 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u0435\u043c \u043a\u0430\u043f\u043b\u044e \u0432 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u043c \u043a\u0430\u0434\u0440\u0435
(()=>{
  const hasSeg=n=>n.nodeType===1&&!n.classList.contains('drop-mag')&&(n.matches('.segbox')||n.querySelector('.segbox'));
  new MutationObserver(ms=>{
    if(document.documentElement.classList.contains('fx-off')||Style.on)return;
    for(const m of ms)for(const n of m.addedNodes)if(hasSeg(n)&&!n.closest('[data-clone]')){Drop.later();return}
  }).observe(document.documentElement,{childList:true,subtree:true});
  window.addEventListener('resize',()=>Drop.sync(true));
})();

/* ================= 2.4: Liquid Glass \u0438 \u043f\u043e\u043b\u043d\u043e\u044d\u043a\u0440\u0430\u043d\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c ================= */
const Glass=(()=>{
  // \u043a\u0430\u0440\u0442\u0430 \u0441\u043c\u0435\u0449\u0435\u043d\u0438\u044f \u0434\u043b\u044f \u043f\u043b\u0430\u0432\u043d\u043e\u0433\u043e \u0432\u044b\u043f\u0443\u043a\u043b\u043e\u0433\u043e \u0438\u0437\u0433\u0438\u0431\u0430 \u043f\u043e\u0434 \u043b\u0438\u043d\u0437\u043e\u0439 \u0431\u0435\u0437 \u0440\u0435\u0437\u043a\u043e\u0439 \u0441\u0442\u0443\u043f\u0435\u043d\u044c\u043a\u0438 \u0438 \u0440\u0430\u0437\u0440\u044b\u0432\u0430 \u0431\u0443\u043a\u0432 \u0443 \u043a\u0440\u0430\u044f \u043a\u0430\u043f\u043b\u0438
  function dmap(w,h){
    const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');const im=g.createImageData(w,h);const D=im.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const u=(x+.5-w/2)/(w/2),v=(y+.5-h/2)/(h/2),i=(y*w+x)*4;
      const dx=-u*(1-u*u)*.65,dy=-v*(1-v*v)*.65;
      D[i]=Math.round(128+dx*127);D[i+1]=Math.round(128+dy*127);D[i+2]=128;D[i+3]=255;
    }
    g.putImageData(im,0,0);return c.toDataURL();
  }
  // 2.6.3\u20132.6.4: SVG-\u0444\u0438\u043b\u044c\u0442\u0440 \u0442\u043e\u043b\u044c\u043a\u043e \u0434\u043b\u044f \u0438\u0437\u0433\u0438\u0431\u0430 \u043a\u043e\u043f\u0438\u0438 \u043a\u043d\u043e\u043f\u043e\u043a \u0432\u043d\u0443\u0442\u0440\u0438 \u043a\u0430\u043f\u043b\u0438 (\u043f\u0440\u0430\u0432\u0438\u043b\u0430, 4.2). \u041d\u0430 \u043f\u043b\u0430\u0448\u043a\u0430\u0445 \u0438 \u0444\u043e\u043d\u0435 \u2014 \u043d\u0438\u043a\u043e\u0433\u0434\u0430 (\u043f\u0440\u0430\u0432\u0438\u043b\u043e 1.2)
  function filters(){
    if(document.getElementById('lg-svg'))return;
    const f=(id,url,scale)=>'<filter id="'+id+'" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB" primitiveUnits="objectBoundingBox"><feImage href="'+url+'" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="'+scale+'" xChannelSelector="R" yChannelSelector="G"/></filter>';
    const box=document.createElement('div');box.id='lg-svg';box.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
    box.innerHTML='<svg width="0" height="0" aria-hidden="true">'+f('lg-lens',dmap(200,56),.026)+f('lg-tab-lens',dmap(96,64),.022)+'</svg>';
    document.body.appendChild(box);
  }
  // \u0441\u0432\u0435\u0442 \u043d\u0430 \u043a\u0440\u043e\u043c\u043a\u0435 \u0441\u043b\u0435\u0434\u0443\u0435\u0442 \u0437\u0430 \u043d\u0430\u043a\u043b\u043e\u043d\u043e\u043c \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 (\u0433\u0434\u0435 \u0441\u0438\u0441\u0442\u0435\u043c\u0430 \u043e\u0442\u0434\u0430\u0451\u0442 \u0434\u0430\u0442\u0447\u0438\u043a \u0431\u0435\u0437 \u0437\u0430\u043f\u0440\u043e\u0441\u0430) \u0438 \u0447\u0443\u0442\u044c \u2014 \u0437\u0430 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u043e\u0439
  let tilt=0,scrollK=0;
  // 2.5.1: \u0441\u0432\u0435\u0442 \u043e\u0431\u043d\u043e\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u043d\u0435 \u0447\u0430\u0449\u0435 \u0440\u0430\u0437\u0430 \u0437\u0430 \u043a\u0430\u0434\u0440 \u0438 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u0440\u0438 \u0437\u0430\u043c\u0435\u0442\u043d\u043e\u043c \u0441\u0434\u0432\u0438\u0433\u0435. \u0420\u0430\u043d\u044c\u0448\u0435 \u0434\u0430\u0442\u0447\u0438\u043a \u043d\u0430\u043a\u043b\u043e\u043d\u0430 \u043d\u0430 Android
  // \u043f\u0435\u0440\u0435\u043a\u0440\u0430\u0448\u0438\u0432\u0430\u043b \u0432\u0441\u0451 \u0441\u0442\u0435\u043a\u043b\u043e \u0434\u043e 60 \u0440\u0430\u0437 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443 \u2014 \u043e\u0434\u043d\u0430 \u0438\u0437 \u043f\u0440\u0438\u0447\u0438\u043d \u043b\u0430\u0433\u043e\u0432 \u043d\u0430 \u0441\u043b\u0430\u0431\u044b\u0445 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430\u0445.
  let lraf=0,lastA=NaN,lastX=NaN;
  const H=document.documentElement;
  const paused=()=>H.classList.contains('md')||H.classList.contains('lite')||H.classList.contains('fx-medium')||H.classList.contains('fx-off');
  function light(){
    if(lraf)return;lraf=requestAnimationFrame(()=>{lraf=0;if(paused())return;
      const a=Math.round((135+tilt*.9+scrollK)/3)*3,x=Math.round((30+tilt*.6)/2)*2;
      if(a!==lastA){lastA=a;H.style.setProperty('--lg-a',a+'deg')}
      if(x!==lastX){lastX=x;H.style.setProperty('--lg-x',x+'%')}});
  }
  // 2.5.1: \u00ab\u041e\u0431\u043b\u0435\u0433\u0447\u0451\u043d\u043d\u044b\u0435 \u044d\u0444\u0444\u0435\u043a\u0442\u044b\u00bb. \u0420\u0435\u0436\u0438\u043c: auto (\u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e) / full / lite.
  // \u0412 auto \u0438\u0433\u0440\u0430 \u0441\u0430\u043c\u0430 \u0437\u0430\u043c\u0435\u0440\u044f\u0435\u0442 \u043f\u043b\u0430\u0432\u043d\u043e\u0441\u0442\u044c \u0438 \u043d\u0430 \u0441\u043b\u0430\u0431\u043e\u043c \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0435 \u0432\u044b\u043a\u043b\u044e\u0447\u0430\u0435\u0442 \u043f\u0440\u0435\u043b\u043e\u043c\u043b\u0435\u043d\u0438\u0435, \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u0435 \u0438 \u0441\u0432\u0435\u0442 \u043f\u043e \u043d\u0430\u043a\u043b\u043e\u043d\u0443.
  // 2.6.1 (\u0432\u0442\u043e\u0440\u0430\u044f \u043f\u0440\u0430\u0432\u043a\u0430): \u043f\u044f\u0442\u044c \u0443\u0440\u043e\u0432\u043d\u0435\u0439 \u2014 Low / Medium / High / Max / Auto.
  //  low    \u2014 \u0431\u0435\u0437 \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u044f \u0438 \u0443\u043a\u0440\u0430\u0448\u0430\u044e\u0449\u0438\u0445 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u0439 (\u0431\u044b\u0432\u0448\u0438\u0435 \u00ab\u043e\u0431\u043b\u0435\u0433\u0447\u0451\u043d\u043d\u044b\u0435\u00bb);
  //  medium \u2014 \u0441\u0442\u0435\u043a\u043b\u043e \u0442\u043e\u043b\u044c\u043a\u043e \u043d\u0430 \u043d\u0438\u0436\u043d\u0435\u0439 \u043f\u0430\u043d\u0435\u043b\u0438 \u0438 \u043a\u0440\u0443\u0433\u043b\u044b\u0445 \u043a\u043d\u043e\u043f\u043a\u0430\u0445, \u043e\u0441\u0442\u0430\u043b\u044c\u043d\u043e\u0435 \u043f\u043b\u043e\u0442\u043d\u043e\u0435; \u043a\u0430\u043f\u043b\u044f \u0431\u0435\u0437 \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u0438\u044f, \u0431\u0435\u0437 \u0441\u0432\u0435\u0442\u0430 \u043f\u043e \u043d\u0430\u043a\u043b\u043e\u043d\u0443;
  //  high   \u2014 \u0441\u0442\u0435\u043a\u043b\u043e \u0432\u0435\u0437\u0434\u0435, \u043a\u0430\u043f\u043b\u044f \u0441 \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u0438\u0435\u043c, \u0441\u0432\u0435\u0442 \u043f\u043e \u043d\u0430\u043a\u043b\u043e\u043d\u0443 (\u0431\u044b\u0432\u0448\u0438\u0435 \u00ab\u043f\u043e\u043b\u043d\u044b\u0435\u00bb);
  //  max    \u2014 \u043a\u0430\u043a high, \u043f\u043b\u044e\u0441 \u043f\u0440\u0435\u043b\u043e\u043c\u043b\u0435\u043d\u0438\u0435 \u043a\u0440\u0430\u0451\u0432 SVG-\u0444\u0438\u043b\u044c\u0442\u0440\u043e\u043c \u043d\u0430 Android/Chromium \u0438 \u00d710 \u0431\u0435\u0437 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f \u043a\u0430\u0434\u0440\u043e\u0432;
  //  auto   \u2014 \u0438\u0433\u0440\u0430 \u0441\u0430\u043c\u0430 \u0432\u044b\u0431\u0438\u0440\u0430\u0435\u0442 low / medium / high \u043f\u043e \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u0438 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 \u0438 \u043f\u0440\u0438 \u043b\u0430\u0433\u0430\u0445 \u043e\u043f\u0443\u0441\u043a\u0430\u0435\u0442 \u0443\u0440\u043e\u0432\u0435\u043d\u044c \u043d\u0430 \u0448\u0430\u0433. Max \u0441\u0430\u043c\u0430 \u043d\u0435 \u0432\u043a\u043b\u044e\u0447\u0430\u0435\u0442.
  let chromium=false;
  const LV=['low','medium','high','max'];
  const mode=()=>{const m=lsGet('nomera26_fx');if(m==='auto'||LV.includes(m))return m;
    const o=lsGet('nomera25_fx');return o==='full'?'high':o==='lite'?'low':'auto'};
  const autoLevel=()=>{const a=lsGet('nomera26_fxauto');if(LV.includes(a)&&a!=='max')return a;return lsGet('nomera25_fxauto')==='lite'?'low':'high'};
  const level=()=>mode()==='auto'?autoLevel():mode();
  const isLite=()=>level()==='low';
  // 2.6.2: \u0432 Material You (Android) \u043d\u0435\u0442 \u0441\u0442\u0435\u043a\u043b\u0430: \u043d\u0438 \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u0438\u044f \u043f\u043e\u0434 \u043a\u0430\u043f\u043b\u0435\u0439, \u043d\u0438 \u0441\u0432\u0435\u0442\u0430 \u043f\u043e \u043d\u0430\u043a\u043b\u043e\u043d\u0443, \u043d\u0438 \u0438\u0437\u0433\u0438\u0431\u0430
  // 2.6.3: \u043f\u0440\u0435\u043b\u043e\u043c\u043b\u0435\u043d\u0438\u0435 \u043a\u0440\u0430\u0451\u0432 \u043f\u043b\u0430\u0448\u0435\u043a \u0443\u0431\u0440\u0430\u043d\u043e (\u043f\u0440\u0430\u0432\u0438\u043b\u043e 1.2). 'bend' \u2014 \u0438\u0437\u0433\u0438\u0431 \u043f\u043e\u0434 \u043b\u0438\u043d\u0437\u043e\u0439 \u043a\u0430\u043f\u043b\u0438: High \u0438 Max (\u043f\u0440\u0430\u0432\u0438\u043b\u0430, 4.2),
  // \u0432\u044b\u043a\u043b\u044e\u0447\u0430\u0435\u0442\u0441\u044f \u0441\u0430\u043c, \u0435\u0441\u043b\u0438 \u0442\u043e\u0440\u043c\u043e\u0437\u0438\u0442 (nomera26_bend = '0')
  const has=f=>{const l=level();if(Style.on&&(f==='mag'||f==='tilt'||f==='refract'||f==='bend'))return false;
    if(f==='bend')return(l==='high'||l==='max')&&!sessionBendOff&&lsGet('nomera26_bend')!=='0';
    return f==='mag'||f==='tilt'?(l==='high'||l==='max'):f==='refract'?false:f==='uncap'?l==='max':true};
  function apply(){
    const l=level();H.classList.toggle('lite',l==='low');H.classList.toggle('fx-medium',l==='medium');H.classList.toggle('fx-max',l==='max');
    H.classList.remove('lg-r');if(has('bend'))filters();
    liquid.paint();
    if(has('tilt'))light();
  }
  // ---------- 2.6.3: \u043f\u043e\u043b\u0437\u0443\u043d\u043e\u043a \u00ab\u0436\u0438\u0434\u043a\u043e\u0441\u0442\u0438\u00bb (\u043f\u0440\u0430\u0432\u0438\u043b\u0430, \u0440\u0430\u0437\u0434\u0435\u043b 5) ----------
  // 0 \u2014 \u00ab\u041c\u043e\u043d\u043e\u043b\u0438\u0442\u00bb (\u043f\u043b\u043e\u0442\u043d\u043e, \u0431\u0435\u0437 \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u044f), 100 \u2014 \u00ab\u041e\u0447\u0435\u043d\u044c \u0436\u0438\u0434\u043a\u043e\u0435\u00bb. \u041f\u043e\u043b\u0437\u0443\u043d\u043e\u043a \u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u0437\u0430 \u0432\u0438\u0434, \u0443\u0440\u043e\u0432\u0435\u043d\u044c \u044d\u0444\u0444\u0435\u043a\u0442\u043e\u0432 \u2014 \u0437\u0430 \u043d\u0430\u0433\u0440\u0443\u0437\u043a\u0443:
  // Low \u0433\u043b\u0430\u0432\u043d\u0435\u0435 \u043f\u043e\u043b\u0437\u0443\u043d\u043a\u0430. \u041f\u043e\u043a\u0430 \u0442\u044f\u043d\u0435\u0448\u044c \u2014 \u043c\u0435\u043d\u044f\u044e\u0442\u0441\u044f \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u043e\u0441\u0442\u044c \u043f\u043e\u0434\u043b\u043e\u0436\u043a\u0438, \u044f\u0440\u043a\u043e\u0441\u0442\u044c \u0431\u043b\u0438\u043a\u043e\u0432 \u0438 \u0441\u0438\u043b\u0430 \u00ab\u0434\u0440\u043e\u0436\u0438\u00bb;
  // \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u0435 (14\u201318px) \u2014 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e\u0441\u043b\u0435 \u043e\u0442\u043f\u0443\u0441\u043a\u0430\u043d\u0438\u044f (\u043f\u0440\u0430\u0432\u0438\u043b\u043e 5: \u0444\u0438\u043b\u044c\u0442\u0440 \u043d\u0435 \u0430\u043d\u0438\u043c\u0438\u0440\u0443\u0435\u0442\u0441\u044f).
  const liquid=(()=>{
    const DEF=55;
    const get=()=>{const v=parseInt(lsGet('nomera26_liquid'),10);return v>=0&&v<=100?v:DEF};
    let cur=get(),wob=1;
    const lerp=(a,b,k)=>a+(b-a)*k,f2=x=>x.toFixed(3);
    function look(v){
      const k=v/100,dark=H.getAttribute('data-theme')!=='light',hl=lerp(.7,1.2,k);
      const W=a=>'rgba(255,255,255,'+f2(Math.min(1,a*hl))+')';
      const base=dark?lerp(.72,.28,k):lerp(.78,.30,k);
      const P={
        '--lg-base':(dark?'rgba(28,28,32,':'rgba(255,255,255,')+f2(base)+')',
        '--lg-btn':(dark?'rgba(40,40,46,':'rgba(255,255,255,')+f2(Math.min(.94,base+(dark?.32:.32)))+')',
        '--lg-g1':W(dark?.14:.22),'--lg-g2':W(dark?.03:.04),
        '--lg-in-hi':W(dark?.45:.7),'--lg-in-lo':W(dark?.12:.25),'--lg-in-vol':W(.15),
        '--lg-rim1':W(.54),'--lg-rim2':W(.07),'--lg-rim3':W(.02),'--lg-rim4':W(.3),
        '--lg-rainbow':'0' // 2.7.3: \u0440\u0430\u0434\u0443\u0436\u043d\u043e\u0439 \u043a\u0440\u043e\u043c\u043a\u0438 \u043d\u0435\u0442
      };
      for(const n in P)H.style.setProperty(n,P[n]);
      wob=lerp(.35,1.6,k);
      H.classList.toggle('lg-mono',v===0&&!Style.on);
    }
    function blurOf(v){return'blur('+Math.round(lerp(14,18,v/100))+'px) saturate(180%)'}
    function paint(){if(Style.on){H.classList.remove('lg-mono');return}look(cur);H.style.setProperty('--lg-blur',blurOf(cur))}
    return{
      get,paint,blurOf,get wob(){return wob},get value(){return cur},
      preview(v){cur=Math.max(0,Math.min(100,Math.round(v)));look(cur)},       // \u043f\u043e\u043a\u0430 \u0442\u044f\u043d\u0435\u0448\u044c
      commit(v){this.preview(v);lsSet('nomera26_liquid',String(cur));H.style.setProperty('--lg-blur',blurOf(cur))}, // \u043e\u0442\u043f\u0443\u0441\u0442\u0438\u043b\u0438
      label(v){v=v==null?cur:v;return v===0?'\u041c\u043e\u043d\u043e\u043b\u0438\u0442':v<34?'\u041f\u043b\u043e\u0442\u043d\u043e\u0435':v<67?'\u0416\u0438\u0434\u043a\u043e\u0435':'\u041e\u0447\u0435\u043d\u044c \u0436\u0438\u0434\u043a\u043e\u0435'}
    };
  })();
  document.addEventListener('themechange',()=>liquid.paint());
  // \u0438\u0437\u0433\u0438\u0431 \u043f\u043e\u0434 \u043b\u0438\u043d\u0437\u043e\u0439: \u0435\u0441\u043b\u0438 \u043a\u0430\u0434\u0440\u044b \u043f\u0440\u0438 \u0438\u0437\u0433\u0438\u0431\u0435 \u0434\u043e\u043b\u044c\u0448\u0435 ~24 \u043c\u0441 \u0442\u0440\u0438 \u0437\u0430\u043f\u0443\u0441\u043a\u0430 \u043f\u043e\u0434\u0440\u044f\u0434 \u2014 \u0432\u044b\u043a\u043b\u044e\u0447\u0430\u0435\u0442\u0441\u044f \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430 (\u0437\u0430\u043f\u0430\u0441\u043d\u043e\u0439 \u0432\u0430\u0440\u0438\u0430\u043d\u0442 \u2014 \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u0438\u0435 1,16)
  let bf=null,sessionBendOff=false;
  function bendFrame(dt){
    if(sessionBendOff||!(dt>0&&dt<500))return;if(!bf)bf={n:0,sum:0};bf.n++;bf.sum+=dt;
    if(bf.n>=40){const avg=bf.sum/bf.n;bf=null;if(avg<=24)lsSet('nomera26_slowBend','0');else{const runs=(Number(lsGet('nomera26_slowBend'))||0)+1;sessionBendOff=true;lsSet('nomera26_slowBend',String(runs));if(runs>=3)lsSet('nomera26_bend','0');document.querySelectorAll('.drop-mag.bend').forEach(e=>e.classList.remove('bend'))}}
  }
  function setMode(m){lsSet('nomera26_fx',m);if(m==='auto')lsSet('nomera26_fxauto','');apply()}
  // \u0437\u0430\u043c\u0435\u0440: \u0441\u0440\u0435\u0434\u043d\u0438\u0439 \u043a\u0430\u0434\u0440 \u0434\u043e\u043b\u044c\u0448\u0435 ~28 \u043c\u0441 (\u043c\u0435\u043d\u044c\u0448\u0435 ~36 \u043a\u0430\u0434\u0440\u043e\u0432 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443) \u2014 \u0442\u0435\u043b\u0435\u0444\u043e\u043d \u043d\u0435 \u0442\u044f\u043d\u0435\u0442 \u043f\u043e\u043b\u043d\u044b\u0435 \u044d\u0444\u0444\u0435\u043a\u0442\u044b
  // \u0431\u0435\u0440\u0443\u0442\u0441\u044f \u043a\u0430\u0434\u0440\u044b \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u043a\u0440\u0443\u0447\u0435\u043d\u0438\u044f \u00d7N \u0438 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438; \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0435\u043c\u0441\u044f \u043f\u043e\u0441\u043b\u0435 \u0434\u0432\u0443\u0445 \u043f\u043b\u043e\u0445\u0438\u0445 \u043e\u043a\u043e\u043d \u043f\u043e\u0434\u0440\u044f\u0434 (60 \u043a\u0430\u0434\u0440\u043e\u0432 \u0438\u043b\u0438 2 \u0441\u0435\u043a\u0443\u043d\u0434\u044b), \u0447\u0442\u043e\u0431\u044b \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u0430\u044f \u0437\u0430\u043c\u0438\u043d\u043a\u0430 \u043d\u0435 \u0440\u0435\u0448\u0430\u043b\u0430
  // 2.6.1: \u0430\u0432\u0442\u043e-\u0440\u0435\u0436\u0438\u043c \u0441\u0442\u0440\u043e\u0436\u0435 \u2014 \u043f\u043e\u0440\u043e\u0433 22 \u043c\u0441 (\u043c\u0435\u043d\u044c\u0448\u0435 ~45 \u043a\u0430\u0434\u0440\u043e\u0432 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443 \u0432\u043c\u0435\u0441\u0442\u043e ~36),
  // \u0430 \u043d\u0430 Android \u0441 \u043f\u0430\u043c\u044f\u0442\u044c\u044e \u0434\u043e 4 \u0413\u0411 \u043e\u0431\u043b\u0435\u0433\u0447\u0451\u043d\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c \u0432\u043a\u043b\u044e\u0447\u0430\u0435\u0442\u0441\u044f \u0441\u0440\u0430\u0437\u0443
  const AUTO_MS=22;
  let fr=null,bad=0;
  // \u0430\u0432\u0442\u043e: \u043f\u0440\u0438 \u043b\u0430\u0433\u0430\u0445 \u043e\u043f\u0443\u0441\u043a\u0430\u0435\u043c\u0441\u044f \u043d\u0430 \u043e\u0434\u0438\u043d \u0443\u0440\u043e\u0432\u0435\u043d\u044c (high \u2192 medium \u2192 low)
  // 2.6.2: \u0432 Material You \u0443\u0440\u043e\u0432\u0435\u043d\u044c Medium \u043d\u0438\u0447\u0435\u043c \u043d\u0435 \u043e\u0442\u043b\u0438\u0447\u0430\u0435\u0442\u0441\u044f \u043e\u0442 High (\u0441\u0442\u0435\u043a\u043b\u0430 \u043d\u0435\u0442) \u2014 \u0441\u0440\u0430\u0437\u0443 Low
  function goLite(){const nx=autoLevel()==='high'&&!Style.on?'medium':'low';lsSet('nomera26_fxauto',nx);apply();
    const tell=()=>{if(H.classList.contains('fx-off')){setTimeout(tell,1000);return}toast('\u042d\u0444\u0444\u0435\u043a\u0442\u044b: '+(nx==='medium'?'Medium':'Low')+' \u2014 \u0442\u0430\u043a \u043f\u043b\u0430\u0432\u043d\u0435\u0435. \u0421\u043c\u0435\u043d\u0438\u0442\u044c: \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u2192 \u042d\u0444\u0444\u0435\u043a\u0442\u044b')};setTimeout(tell,900)}
  function sample(dt){
    if(mode()!=='auto'||autoLevel()==='low')return false;
    if(!(dt>0&&dt<1000))return false;if(!fr)fr={n:0,sum:0};fr.n++;fr.sum+=dt;
    if(fr.n>=60||(fr.n>=8&&fr.sum>=2000)){const avg=fr.sum/fr.n;fr=null;bad=avg>AUTO_MS?bad+1:0;if(bad>=2){bad=0;goLite();return true}}
    return false;
  }
  function probe(){
    if(mode()!=='auto'||autoLevel()==='low')return;
    let last=0,n=0,sum=0,t0=0;const step=ts=>{if(!t0)t0=ts;if(last){const d=ts-last;if(d<250){n++;sum+=d}}last=ts;
      if(ts-t0<1600){requestAnimationFrame(step);return}
      if(n>20&&sum/n>AUTO_MS)goLite()};
    setTimeout(()=>{if(document.visibilityState==='visible')requestAnimationFrame(step)},3000);
  }
  function init(){
    const ua=navigator.userAgent;const ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    chromium=/Chrome\/|Chromium\//.test(ua)&&!ios;
    if(/Android/.test(ua)&&mode()==='auto'&&!lsGet('nomera26_fxauto')&&!lsGet('nomera25_fxauto')&&navigator.deviceMemory&&navigator.deviceMemory<=4)lsSet('nomera26_fxauto','low');
    apply();probe();
    window.addEventListener('deviceorientation',e=>{if(e.gamma==null)return;tilt=Math.max(-30,Math.min(30,e.gamma));light()},{passive:true});
    let raf=0,sc=null,lastS=0;window.addEventListener('scroll',()=>{if(raf)return;raf=requestAnimationFrame(ts=>{raf=0;if(lastS)sample(ts-lastS);lastS=ts;const y=window.scrollY;scrollK=Math.max(-12,Math.min(12,(y%900)/900*24-12));const s2=y>8;if(s2!==sc){sc=s2;H.classList.toggle('scrolled',s2)}light()})},{passive:true});
    const e=document.createElement('div');e.id='edge-top';document.body.appendChild(e);
    light();
  }
  return{init,mode,setMode,isLite,sample,apply,level,has,liquid,bendFrame};
})();
// \u041f\u043e\u043b\u043d\u043e\u044d\u043a\u0440\u0430\u043d\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c Telegram (Bot API 8.0): \u0438\u0433\u0440\u0430 \u043d\u0430 \u0432\u0435\u0441\u044c \u044d\u043a\u0440\u0430\u043d, \u043a\u043d\u043e\u043f\u043a\u0438 Telegram \u043b\u0435\u0436\u0430\u0442 \u043f\u043e\u0432\u0435\u0440\u0445. \u041c\u043e\u0436\u043d\u043e \u0432\u044b\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u0432 \u00ab\u0410\u043a\u043a\u0430\u0443\u043d\u0442\u0435\u00bb.
const Full=(()=>{
  const can=()=>!!(TG&&TG.requestFullscreen&&TG.isVersionAtLeast&&TG.isVersionAtLeast('8.0'));
  const want=()=>lsGet('nomera24_full')!=='0';
  function sync(){try{
    const h=document.documentElement;h.classList.toggle('tg-full',!!(TG&&TG.isFullscreen));
    if(TG&&TG.safeAreaInset&&TG.contentSafeAreaInset)h.style.setProperty('--glass-safe-top',(TG.safeAreaInset.top+TG.contentSafeAreaInset.top)+'px');
  }catch(e){}}
  function init(){
    if(!can())return;
    try{TG.onEvent('fullscreenChanged',()=>{sync();render()});TG.onEvent('safeAreaChanged',sync);TG.onEvent('contentSafeAreaChanged',sync);TG.onEvent('fullscreenFailed',()=>{})}catch(e){}
    if(want()&&!TG.isFullscreen){try{TG.requestFullscreen()}catch(e){}}
    try{if(TG.lockOrientation)TG.lockOrientation()}catch(e){}
    sync();
  }
  function set(v){lsSet('nomera24_full',v?'1':'0');if(!can())return;try{if(v&&!TG.isFullscreen)TG.requestFullscreen();else if(!v&&TG.isFullscreen)TG.exitFullscreen()}catch(e){}}
  return{init,can,want,set,get on(){return!!(TG&&TG.isFullscreen)}};
})();

/* ================= 2.6.2: Material You \u043d\u0430 Android \u2014 \u0432\u043e\u043b\u043d\u0430 \u043f\u0440\u0438 \u043d\u0430\u0436\u0430\u0442\u0438\u0438 ================= */
// \u041a\u0430\u043a \u0432 Android: \u043e\u0442 \u0442\u043e\u0447\u043a\u0438 \u043a\u0430\u0441\u0430\u043d\u0438\u044f \u043f\u043e \u043a\u043d\u043e\u043f\u043a\u0435 \u0440\u0430\u0441\u0445\u043e\u0434\u0438\u0442\u0441\u044f \u043a\u0440\u0443\u0433-\u0432\u043e\u043b\u043d\u0430 \u0438 \u0433\u0430\u0441\u043d\u0435\u0442.
// \u0412\u043e\u043b\u043d\u0430 \u2014 \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u044b\u0439 \u0441\u043b\u043e\u0439 \u043f\u043e\u0432\u0435\u0440\u0445 \u043a\u043d\u043e\u043f\u043a\u0438 (.mdrpl), \u043f\u043e\u0441\u043b\u0435 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u0438 \u043e\u043d \u0443\u0434\u0430\u043b\u044f\u0435\u0442\u0441\u044f, \u043a\u043d\u043e\u043f\u043a\u0430 \u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u043a\u0430\u043a \u0431\u044b\u043b\u0430.
// \u041d\u0430 Android \u0432\u043e\u043b\u043d\u0430 \u043f\u043e\u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u0432 \u043c\u043e\u043c\u0435\u043d\u0442 \u043a\u0430\u0441\u0430\u043d\u0438\u044f. \u0415\u0441\u043b\u0438 Material \u0432\u043a\u043b\u044e\u0447\u0438\u043b\u0438 \u0432\u0440\u0443\u0447\u043d\u0443\u044e \u043d\u0430 iPhone \u2014 \u043f\u043e\u0441\u043b\u0435 \u043d\u0430\u0436\u0430\u0442\u0438\u044f:
// Safari \u043d\u0430 iPhone \u043d\u0435 \u043d\u0430\u0436\u0438\u043c\u0430\u0435\u0442 \u043a\u043d\u043e\u043f\u043a\u0443, \u0435\u0441\u043b\u0438 \u0432 \u043c\u043e\u043c\u0435\u043d\u0442 \u043a\u0430\u0441\u0430\u043d\u0438\u044f \u043d\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 \u0447\u0442\u043e-\u0442\u043e \u043f\u043e\u044f\u0432\u0438\u043b\u043e\u0441\u044c (\u0443\u0440\u043e\u043a 2.6.1).
const Ripple=(()=>{
  const SEL='.btn,.pill,.iconbtn,.chip,.uidchip,.firechip,.back,.row,button.li,.seg>button,.segbox>button,#tabs>button,#dock .round,button.sec,button.gc,.gc[data-act],.feature,button.card,.trib>button,[data-ripple]';
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function spawn(el,x,y){
    if(el.disabled||el.classList.contains('off')||el.classList.contains('busy'))return;
    // \u0443 \u0432\u043a\u043b\u0430\u0434\u043e\u043a \u0432\u043e\u043b\u043d\u0430 \u0432\u043d\u0443\u0442\u0440\u0438 \u00ab\u0442\u0430\u0431\u043b\u0435\u0442\u043a\u0438\u00bb \u043f\u043e\u0434 \u0438\u043a\u043e\u043d\u043a\u043e\u0439, \u043a\u0430\u043a \u0432 \u043d\u0438\u0436\u043d\u0435\u0439 \u043f\u0430\u043d\u0435\u043b\u0438 Android
    let host=el.matches('#tabs>button')?el.querySelector(':scope>.tpill'):null;
    if(!host){
      if(getComputedStyle(el).position==='static')el.style.position='relative';
      host=el.querySelector(':scope>.mdrpl');
      if(!host){host=document.createElement('span');host.className='mdrpl';host.setAttribute('aria-hidden','true');el.appendChild(host)}
    }
    const r=host.getBoundingClientRect();if(!r.width||!r.height)return;
    if(x==null){x=r.left+r.width/2;y=r.top+r.height/2}
    const d=2*Math.hypot(Math.max(x-r.left,r.right-x),Math.max(y-r.top,r.bottom-y));
    const w=document.createElement('i');w.className='mdwave';
    w.style.cssText='width:'+d.toFixed(0)+'px;height:'+d.toFixed(0)+'px;left:'+(x-r.left-d/2).toFixed(1)+'px;top:'+(y-r.top-d/2).toFixed(1)+'px';
    host.appendChild(w);
    const done=()=>{w.remove();if(host.classList.contains('mdrpl')&&!host.firstChild)host.remove()};
    w.addEventListener('animationend',done,{once:true});setTimeout(done,900);
  }
  function on(e){
    if(!Style.on||(e.button!=null&&e.button>0))return;
    const el=e.target.closest&&e.target.closest(SEL);if(!el||el.closest('[data-clone]'))return;
    spawn(el,e.clientX||null,e.clientY||null);
  }
  if(ios)document.addEventListener('click',on,true);else document.addEventListener('pointerdown',on,{passive:true,capture:true});
  return{spawn,SEL};
})();
// 2.6.3: \u043d\u0430 iPhone :active \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442, \u0442\u043e\u043b\u044c\u043a\u043e \u0435\u0441\u043b\u0438 \u043d\u0430 document \u0435\u0441\u0442\u044c \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u0447\u0438\u043a touchstart (\u043f\u0440\u0430\u0432\u0438\u043b\u0430, 4.3).
// \u041f\u0443\u0441\u0442\u043e\u0439 \u0438 \u043f\u0430\u0441\u0441\u0438\u0432\u043d\u044b\u0439: \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0443 \u043d\u0435 \u0442\u043e\u0440\u043c\u043e\u0437\u0438\u0442 \u0438 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u0442
document.addEventListener('touchstart',()=>{},{passive:true});
// \u0441\u043c\u0435\u043d\u0430 \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u044f \u0432 \u00ab\u0410\u043a\u043a\u0430\u0443\u043d\u0442\u0435\u00bb: \u0441\u0442\u0435\u043a\u043b\u043e \u0438 \u043a\u0430\u043f\u043b\u044f \u0432\u043a\u043b\u044e\u0447\u0430\u044e\u0442\u0441\u044f \u0438\u043b\u0438 \u0432\u044b\u043a\u043b\u044e\u0447\u0430\u044e\u0442\u0441\u044f, \u044d\u043a\u0440\u0430\u043d \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u044b\u0432\u0430\u0435\u0442\u0441\u044f
document.addEventListener('stylechange',()=>{
  try{Glass.apply();Drop.sync(true);Tabs.lens(true);render()}catch(e){console.error(e)}
});

/* ================= 2.7.3: \u043a\u043d\u043e\u043f\u043a\u0438-\u0436\u0435\u043b\u0435 (\u2b50, \u00ab\u041d\u0430\u0437\u0430\u0434\u00bb, \u043a\u0440\u0443\u0433\u043b\u044b\u0435 \u043a\u043d\u043e\u043f\u043a\u0438 \u0441\u0432\u0435\u0440\u0445\u0443) ================= */
// \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u2014 \u0441 \u0442\u0435\u0441\u0442\u043e\u0432\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430 (\u0441\u0442\u0440\u043e\u043a\u0430 LENS273): \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u043d\u0438\u0435 \u00d71,25, \u0435\u0434\u0435\u0442 \u0437\u0430 \u043f\u0430\u043b\u044c\u0446\u0435\u043c 0,30, \u0440\u0430\u0441\u0442\u044f\u0436\u0435\u043d\u0438\u0435 0,30,
// \u0442\u0443\u0433\u043e\u0441\u0442\u044c 1,00, \u043e\u0442\u043c\u0435\u043d\u0430 \u043d\u0430\u0436\u0430\u0442\u0438\u044f \u0434\u0430\u043b\u044c\u0448\u0435 1,6 \u0440\u0430\u0437\u043c\u0435\u0440\u0430 \u043a\u043d\u043e\u043f\u043a\u0438.
// - \u041d\u0430\u0436\u0430\u043b: \u043a\u043d\u043e\u043f\u043a\u0430 \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u0435\u0442\u0441\u044f \u0438 \u0431\u0435\u043b\u0435\u0435\u0442 (\u0442\u043e\u043b\u044c\u043a\u043e transform \u0438 opacity \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044e\u0449\u0435\u0433\u043e ::after \u2014 \u043f\u0440\u0430\u0432\u0438\u043b\u043e 4.3).
// - \u041f\u043e\u0432\u0451\u043b: \u043a\u043d\u043e\u043f\u043a\u0430 \u043d\u0435\u043c\u043d\u043e\u0433\u043e \u0435\u0434\u0435\u0442 \u0437\u0430 \u043f\u0430\u043b\u044c\u0446\u0435\u043c \u0438 \u0432\u044b\u0442\u044f\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u043a \u043d\u0435\u043c\u0443, \u043a\u0430\u043a \u0440\u0435\u0437\u0438\u043d\u043e\u0432\u0430\u044f \u043d\u0430 \u043f\u0440\u0443\u0436\u0438\u043d\u043a\u0435; \u0441\u043e\u043f\u0440\u043e\u0442\u0438\u0432\u043b\u0435\u043d\u0438\u0435 \u0442\u0443\u0433\u043e\u0435.
// - \u041f\u0430\u043b\u0435\u0446 \u043d\u0435 \u0442\u0435\u0440\u044f\u0435\u0442\u0441\u044f: \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043d\u0435 \u043f\u0440\u043e\u043a\u0440\u0443\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044f (touch-action: none), \u043a\u043d\u043e\u043f\u043a\u0430 \u0434\u0435\u0440\u0436\u0438\u0442 \u043f\u0430\u043b\u0435\u0446 \u0434\u0430\u0436\u0435 \u0437\u0430 \u0441\u0432\u043e\u0438\u043c \u043a\u0440\u0430\u0435\u043c.
// - \u0423\u0442\u044f\u043d\u0443\u043b \u0434\u0430\u043b\u044c\u0448\u0435 1,6 \u0440\u0430\u0437\u043c\u0435\u0440\u0430 \u0438 \u043e\u0442\u043f\u0443\u0441\u0442\u0438\u043b \u2014 \u043d\u0430\u0436\u0430\u0442\u0438\u0435 \u043d\u0435 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f. \u041e\u0442\u043f\u0443\u0441\u0442\u0438\u043b \u2014 \u043f\u0440\u0443\u0436\u0438\u043d\u0430 \u0441 \u043d\u0435\u0431\u043e\u043b\u044c\u0448\u0438\u043c \u043f\u0435\u0440\u0435\u043b\u0451\u0442\u043e\u043c.
// \u041d\u0435\u0442 \u043d\u0430 Low, \u0432 Material You \u0438 \u043f\u0440\u0438 \u00ab\u0443\u043c\u0435\u043d\u044c\u0448\u0435\u043d\u0438\u0438 \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u044f\u00bb: \u0442\u0430\u043c \u043a\u043d\u043e\u043f\u043a\u0438 \u043e\u0431\u044b\u0447\u043d\u044b\u0435.
const Jelly=(()=>{
  const J={scale:1.25,follow:.3,str:.3,stiff:1,cancel:1.6};
  const SEL='#dock .round,.back,.lvlring,.firechip';
  const SKIP='.sheet,.toast,.gover,#game,.row';
  const H=document.documentElement;
  const RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  const off=()=>H.classList.contains('md')||H.classList.contains('lite')||H.classList.contains('fx-off')||RM.matches;
  const live=new Set();let raf=0,last=0;
  function st(el){
    if(!el._jl)el._jl={tx:0,ty:0,vx:0,vy:0,sc:1,vsc:0,s:0,vs:0,a:0,w:0,T:{tx:0,ty:0,sc:1,s:0,w:0},down:false,cancel:false,id:-1};
    return el._jl;
  }
  function run(){if(!raf){last=0;raf=requestAnimationFrame(step)}}
  function down(e){
    if(off()||(e.button>0))return;
    const el=e.target.closest&&e.target.closest(SEL);if(!el||el.closest(SKIP)||el.disabled)return;
    const o=st(el),r=el.getBoundingClientRect();
    o.size=Math.max(r.width,r.height);o.down=true;o.cancel=false;o.id=e.pointerId;o.x0=e.clientX;o.y0=e.clientY;
    o.T={tx:0,ty:0,sc:J.scale,s:0,w:1};
    try{el.setPointerCapture(e.pointerId)}catch(_){}
    live.add(el);run();
  }
  function move(e){
    for(const el of live){
      const o=el._jl;if(!o||!o.down||o.id!==e.pointerId)continue;
      const dx=e.clientX-o.x0,dy=e.clientY-o.y0,dist=Math.hypot(dx,dy);
      // \u0442\u0443\u0433\u0430\u044f \u0440\u0435\u0437\u0438\u043d\u0430: \u0447\u0435\u043c \u0434\u0430\u043b\u044c\u0448\u0435 \u043f\u0430\u043b\u0435\u0446, \u0442\u0435\u043c \u043c\u0435\u043d\u044c\u0448\u0435 \u043f\u0440\u0438\u0431\u0430\u0432\u043a\u0430
      const R=o.size*.9/J.stiff,fol=J.follow*dist/(1+dist/R),ux=dist?dx/dist:0,uy=dist?dy/dist:0;
      o.T.tx=ux*fol;o.T.ty=uy*fol;
      o.T.s=J.str*(1-1/(1+dist/(o.size*.8/J.stiff)));
      if(dist>4)o.a=Math.atan2(uy,ux);
      o.cancel=dist>o.size*J.cancel;
      o.T.w=o.cancel?.35:1;
    }
  }
  function up(e){
    for(const el of live){
      const o=el._jl;if(!o||!o.down||o.id!==e.pointerId)continue;
      o.down=false;o.T={tx:0,ty:0,sc:1,s:0,w:0};
      // \u043d\u0430\u0436\u0430\u0442\u0438\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0435\u043c \u0441\u0430\u043c\u0438: \u0442\u0430\u043a \u043e\u043d\u043e \u0441\u0440\u0430\u0431\u0430\u0442\u044b\u0432\u0430\u0435\u0442 \u0438 \u043a\u043e\u0433\u0434\u0430 \u043f\u0430\u043b\u0435\u0446 \u0443\u0448\u0451\u043b \u0437\u0430 \u043a\u0440\u0430\u0439 \u043a\u043d\u043e\u043f\u043a\u0438, \u0438 \u043d\u0435 \u0441\u0440\u0430\u0431\u0430\u0442\u044b\u0432\u0430\u0435\u0442 \u043f\u043e\u0441\u043b\u0435 \u043e\u0442\u043c\u0435\u043d\u044b
      el._jt=performance.now();
      if(e.type==='pointerup'&&!o.cancel){el._jok=1;el.click();el._jok=0}
    }
  }
  // \u0440\u043e\u0434\u043d\u043e\u0439 click \u043f\u043e\u0441\u043b\u0435 \u043d\u0430\u0448\u0435\u0433\u043e \u2014 \u043b\u0438\u0448\u043d\u0438\u0439 (\u0438\u043b\u0438 \u043d\u0430\u0436\u0430\u0442\u0438\u0435 \u043e\u0442\u043c\u0435\u043d\u0435\u043d\u043e): \u0433\u0430\u0441\u0438\u043c
  document.addEventListener('click',e=>{
    const el=e.target.closest&&e.target.closest(SEL);if(!el||el._jok)return;
    if(el._jt&&performance.now()-el._jt<700){e.stopPropagation();e.preventDefault();el._jt=0}
  },true);
  function step(ts){
    raf=0;const dt=last?Math.min(.034,(ts-last)/1000):1/60;last=ts;
    for(const el of live){
      const o=el._jl;if(!o||!el.isConnected){live.delete(el);continue}
      const k=o.down?420:300,c=2*Math.sqrt(k)*(o.down?.7:.42); // \u043e\u0442\u043f\u0443\u0441\u0442\u0438\u043b\u0438 \u2014 \u043d\u0435\u0431\u043e\u043b\u044c\u0448\u043e\u0439 \u043f\u0435\u0440\u0435\u043b\u0451\u0442, \u043a\u0430\u043a \u0443 \u0436\u0435\u043b\u0435
      const n=Math.max(1,Math.round(dt*240)),h=dt/n;
      for(let i=0;i<n;i++){
        o.vx+=(k*(o.T.tx-o.tx)-c*o.vx)*h;o.tx+=o.vx*h;
        o.vy+=(k*(o.T.ty-o.ty)-c*o.vy)*h;o.ty+=o.vy*h;
        o.vsc+=(k*(o.T.sc-o.sc)-c*o.vsc)*h;o.sc+=o.vsc*h;
        o.vs+=(k*(o.T.s-o.s)-c*o.vs)*h;o.s+=o.vs*h;
      }
      o.w+=(o.T.w-o.w)*Math.min(1,dt*14);
      const idle=!o.down&&Math.abs(o.tx)+Math.abs(o.ty)<.05&&Math.abs(o.sc-1)<.001&&Math.abs(o.s)<.001&&Math.abs(o.vsc)<.01&&o.w<.01;
      if(idle){el.style.transform='';el.style.zIndex='';el.style.removeProperty('--jw');live.delete(el);continue}
      el.style.transform='translate('+o.tx.toFixed(2)+'px,'+o.ty.toFixed(2)+'px) rotate('+o.a.toFixed(4)+'rad) scale('+(1+o.s).toFixed(4)+','+(1-o.s*.42).toFixed(4)+') rotate('+(-o.a).toFixed(4)+'rad) scale('+o.sc.toFixed(4)+')';
      el.style.zIndex='30';el.style.setProperty('--jw',(o.w*.55).toFixed(3));
    }
    if(live.size)raf=requestAnimationFrame(step);
  }
  document.addEventListener('pointerdown',down,{passive:true});
  document.addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerup',up,{passive:true});
  document.addEventListener('pointercancel',up,{passive:true});
  return{get springing(){return live.size},J};
})();

/* ================= \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u00ab\u041c\u0430\u0433\u0430\u0437\u0438\u043d\u00bb: \u043a\u0435\u0439\u0441\u044b \u0438 \u0440\u044b\u043d\u043e\u043a ================= */
const CN_SHORT={ru:'\u0420\u043e\u0441\u0441\u0438\u044f',ua:'\u0423\u043a\u0440\u0430\u0438\u043d\u0430',kz:'\u041a\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043d',us:'\u0421\u0428\u0410',eu:'\u0415\u0432\u0440\u043e\u043f\u0430',ae:'\u0414\u0443\u0431\u0430\u0439',mix:'\u041c\u0438\u043a\u0441'};
const TIER_G=['g-grey','g-orange','g-blue','g-red','g-yellow','g-purple','g-wine','g-plat'];
let curC=lsGet('nomera2_c')||'ru';if(!CN_SHORT[curC])curC='ru';
let curTier=+lsGet('nomera2_tier')||0;if(!TIERS[curTier])curTier=0;
let curReg=lsGet('nomera21_reg_'+curC)||'';
let shopSeg=lsGet('nomera21_seg')||'cases';
let lastDrop=null;
const hasReg=c=>['ru','ua','kz','us','eu'].includes(c);
const regRow=(c,r)=>c&&r&&L.RMAP[c]&&L.RMAP[c][r];
function priceNow(){return curReg&&regRow(curC,curReg)?L.regionPrice(curC,curReg,curTier):{price:TIERS[curTier].price,keys:TIERS[curTier].keys}}

/* ---------- \u0440\u0443\u043b\u0435\u0442\u043a\u0430 ---------- */
const Reel=(()=>{
  const W=196,GAP=10,STEP=W+GAP;
  let strip=null,box=null,x=0,v=0,raf=0,phase='idle',lastT=0,stopT0=0,stopX0=0,stopD=0,stopDur=0,winIdx=-1,lastIdx=-1,lastTick=0,idleOn=true,onDone=null,pending=null,spinT0=0;
  let items=[];
  const rndItem=()=>{const c=curC==='mix'?L.pick(COUNTRIES):curC;return L.caseRoll(c,curTier,curC!=='mix'&&curReg?curReg:undefined,3)};
  const itemHTML=it=>'<div class="ri" style="'+mc(it)+'">'+plateHTML(it)+'</div>';
  function mount(el){
    box=el;box.innerHTML='<div class="strip"></div><div class="fade l"></div><div class="fade r"></div><div class="mark"></div>';
    strip=box.querySelector('.strip');items=[];x=0;cwC=0;fill(40);center(8);draw();
    // 2.6.1: \u0440\u0443\u043b\u0435\u0442\u043a\u0430 \u043d\u0435 \u043a\u0440\u0443\u0442\u0438\u0442\u0441\u044f, \u043a\u043e\u0433\u0434\u0430 \u0435\u0451 \u043d\u0435 \u0432\u0438\u0434\u043d\u043e \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0435
    if(window.IntersectionObserver){try{new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis)wake()}).observe(box)}catch(e){}}
    wake();
  }
  // 2.6.1 (\u043f\u0435\u0440\u0435\u0433\u0440\u0435\u0432): \u043a\u0430\u0434\u0440\u044b \u0437\u0430\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u044e\u0442\u0441\u044f \u0442\u043e\u043b\u044c\u043a\u043e \u043a\u043e\u0433\u0434\u0430 \u0440\u0443\u043b\u0435\u0442\u043a\u0430 \u0440\u0435\u0430\u043b\u044c\u043d\u043e \u0434\u0432\u0438\u0436\u0435\u0442\u0441\u044f.
  // \u0412 \u043f\u0440\u043e\u0441\u0442\u043e\u0435 \u2014 \u043d\u0435 \u0447\u0430\u0449\u0435 30 \u0440\u0430\u0437 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443 \u0438 \u0442\u043e\u043b\u044c\u043a\u043e \u0435\u0441\u043b\u0438 \u0435\u0451 \u0432\u0438\u0434\u043d\u043e; \u0432 \u043e\u0431\u043b\u0435\u0433\u0447\u0451\u043d\u043d\u043e\u043c \u0440\u0435\u0436\u0438\u043c\u0435 \u043f\u0440\u043e\u0441\u0442\u043e\u044f \u043d\u0435\u0442 \u0441\u043e\u0432\u0441\u0435\u043c
  let vis=true,lastIdle=0;
  const idleOK=()=>idleOn&&vis&&Tabs.cur==='shop'&&shopSeg==='cases'&&!document.hidden&&!Page.stack.length&&!document.documentElement.classList.contains('fx-off')&&!document.documentElement.classList.contains('lite');
  function wake(){if(!raf&&box){lastT=performance.now();raf=requestAnimationFrame(loop)}}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
  setInterval(()=>{if(!raf&&phase==='idle'&&idleOK())wake()},700);
  function fill(n){let h='';for(let i=0;i<n;i++){const it=rndItem();items.push(it);h+=itemHTML(it)}strip.insertAdjacentHTML('beforeend',h)}
  // 2.5.1: \u0448\u0438\u0440\u0438\u043d\u0430 \u043a\u044d\u0448\u0438\u0440\u0443\u0435\u0442\u0441\u044f (\u0441\u0431\u0440\u0430\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043f\u0440\u0438 \u043f\u043e\u0432\u043e\u0440\u043e\u0442\u0435/\u0441\u043c\u0435\u043d\u0435 \u0440\u0430\u0437\u043c\u0435\u0440\u0430) \u2014 \u0447\u0442\u0435\u043d\u0438\u0435 \u0432 \u043a\u0430\u0436\u0434\u043e\u043c \u043a\u0430\u0434\u0440\u0435 \u0437\u0430\u0441\u0442\u0430\u0432\u043b\u044f\u043b\u043e \u043f\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0442\u044c \u0440\u0430\u0441\u043a\u043b\u0430\u0434\u043a\u0443
  let cwC=0;window.addEventListener('resize',()=>{cwC=0});
  function cw(){if(!box)return 360;return cwC||(cwC=box.clientWidth||360)}
  function center(i){x=10+i*STEP+W/2-cw()/2}
  function idxAt(px){return Math.floor((px+cw()/2-10)/STEP)}
  function draw(){if(strip){strip.style.willChange=phase==='idle'?'auto':'transform';strip.style.transform='translateX('+(-x).toFixed(1)+'px)'}}
  function trim(){
    const gone=idxAt(x)-12;
    if(gone>20&&phase!=='stop'){for(let i=0;i<gone;i++){strip.firstChild.remove()}items.splice(0,gone);x-=gone*STEP;lastIdx-=gone}
    const need=idxAt(x)+30-items.length;if(need>0)fill(need+10);
  }
  function loop(ts){
    raf=0;
    if(!box||!document.body.contains(box))return;
    if(phase==='idle'){
      if(!idleOK())return; // \u0446\u0438\u043a\u043b \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u0442\u0441\u044f; \u0435\u0433\u043e \u0440\u0430\u0437\u0431\u0443\u0434\u044f\u0442 wake() \u0438\u043b\u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0440\u0430\u0437 \u0432 0,7 \u0441
      raf=requestAnimationFrame(loop);
      if(ts-lastIdle<31)return;lastIdle=ts;
      const dt=Math.min(.05,(ts-lastT)/1000);lastT=ts;x+=18*dt;trim();draw();return;
    }
    raf=requestAnimationFrame(loop);
    const dt=Math.min(.05,(ts-lastT)/1000);lastT=ts;
    if(phase==='spin'){v=Math.min(2600,v+5200*dt);x+=v*dt;if(pending&&ts-spinT0>650){const p=pending;pending=null;beginStop(p)}}
    else if(phase==='stop'){
      const t=Math.min(1,(ts-stopT0)/1000/stopDur);const k=1-Math.pow(1-t,3);x=stopX0+stopD*k;
      if(t>=1){phase='idle';x=stopX0+stopD;draw();finish();return}
    }
    trim();draw();
    const i=idxAt(x);if(i!==lastIdx){lastIdx=i;if(phase!=='idle'&&ts-lastTick>45){lastTick=ts;Snd.tick();Haptic.tick()}}
  }
  function beginStop(win){
    if(!win){phase='stop';stopT0=performance.now();stopX0=x;stopD=v*.5;stopDur=Math.max(.4,3*stopD/Math.max(1,v));winIdx=-1;onDone=null;return}
    const T=3.9;let D=v*T/3;
    let k=idxAt(x+D);if(k<idxAt(x)+8)k=idxAt(x)+8;
    while(items.length<=k+6)fill(10);
    items[k]=win.item;const el=strip.children[k];if(el)el.outerHTML=itemHTML(win.item);
    const jitter=(Math.random()-.5)*W*.62;
    const target=10+k*STEP+W/2-cw()/2+jitter;
    winIdx=k;phase='stop';stopT0=performance.now();stopX0=x;stopD=target-x;stopDur=Math.max(1.6,3*stopD/Math.max(300,v));
    onDone=win.done;
  }
  function finish(){
    const el=strip&&strip.children[winIdx];if(el){el.style.transition='transform .35s';el.style.transform='scale(1.06)';setTimeout(()=>{el.style.transform=''},700)}
    v=0;const f=onDone;onDone=null;if(f)f();
  }
  return{
    get busy(){return phase!=='idle'},
    mount,
    remount(){if(box&&phase==='idle'){strip.innerHTML='';items=[];x=0;fill(40);center(8);draw()}},
    spin(){phase='spin';v=300;spinT0=performance.now();pending=null;wake()},
    land(item,done){pending={item,done}},
    abort(){pending=null;beginStop(null);phase='stop';wake()},
    pauseIdle(){idleOn=false},resumeIdle(){idleOn=true;wake()},
    get running(){return!!raf}
  };
})();

/* ---------- \u043e\u0442\u043a\u0440\u044b\u0442\u0438\u0435 \u043a\u0435\u0439\u0441\u0430 ---------- */
// 2.3: \u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043a\u0435\u0439\u0441\u043e\u0432 \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0437\u0430 \u0440\u0430\u0437
const OPEN_N=[1,2,5,10];
let curN=(()=>{const v=+lsGet('nomera23_n');return OPEN_N.includes(v)?v:1})();
function canOpen(how){
  const t=TIERS[curTier],pr=priceNow();const n=how==='free'?1:curN;
  if(t.event&&!L.seasonOn(now()))return'\u0421\u0435\u0437\u043e\u043d \u0437\u0430\u043a\u043e\u043d\u0447\u0438\u043b\u0441\u044f';
  if(S.box.length+n>L.BOX_CAP)return n>1?'\u0412 \u0433\u0430\u0440\u0430\u0436\u0435 \u043d\u0435\u0442 \u043c\u0435\u0441\u0442\u0430 \u0434\u043b\u044f '+n+' \u043d\u043e\u043c\u0435\u0440\u043e\u0432. \u041f\u0440\u043e\u0434\u0430\u0439\u0442\u0435 \u043b\u0438\u0448\u043d\u0438\u0435 \u0432 \u00ab\u0418\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u0435\u00bb':'\u0413\u0430\u0440\u0430\u0436 \u043f\u043e\u043b\u043e\u043d. \u041f\u0440\u043e\u0434\u0430\u0439\u0442\u0435 \u043d\u043e\u043c\u0435\u0440\u0430 \u0432 \u00ab\u0418\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u0435\u00bb, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043a\u0435\u0439\u0441';
  if(how==='key'&&S.keys<pr.keys*n)return'\u041d\u0443\u0436\u043d\u043e '+keyN(pr.keys*n)+'. \u041a\u043b\u044e\u0447\u0438 \u0434\u0430\u044e\u0442 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b, \u0437\u0430\u0434\u0430\u043d\u0438\u044f, \u043e\u0433\u043e\u043d\u0451\u043a \u0438 \u0434\u043e\u043d\u0430\u0442';
  if(how==='coin'&&S.bal<pr.price*n)return'\u041d\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 '+fmt(pr.price*n-S.bal)+'. \u0417\u0430\u0440\u0430\u0431\u043e\u0442\u0430\u0439\u0442\u0435 \u0432 \u00ab\u0418\u0433\u0440\u0430\u0445\u00bb \u0438\u043b\u0438 \u0437\u0430\u0431\u0435\u0440\u0438\u0442\u0435 \u0435\u0436\u0435\u0434\u043d\u0435\u0432\u043d\u0443\u044e \u043d\u0430\u0433\u0440\u0430\u0434\u0443';
  if(how==='free'&&!(S.free.p[curTier]>0))return'\u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0445 \u043a\u0435\u0439\u0441\u043e\u0432 \u043d\u0435\u0442';
  return'';
}
async function openCase(how){
  if(Reel.busy||busyKeys.has('open'))return;
  if(Net.status!=='on'){toast(Net.status==='tg'?'\u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0438\u0433\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 Telegram-\u0431\u043e\u0442\u0430':'\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c','err');return}
  const why=canOpen(how);if(why){toast(why,'err');Haptic.err();return}
  busyKeys.add('open');Haptic.tap();Snd.ctx();
  const p={tier:curTier,c:curC,key:how==='key',free:how==='free'};if(how!=='free'&&curReg&&curC!=='mix'&&curC!=='ae')p.reg=curReg;
  const n=how==='free'?1:curN;if(n>1)p.n=n;
  if(n>1){
    // 2.4: \u043f\u0430\u0447\u043a\u0430 \u2014 \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u044b\u0439 \u044d\u043a\u0440\u0430\u043d, \u0443 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u043a\u0435\u0439\u0441\u0430 \u0441\u0432\u043e\u044f \u043b\u0435\u043d\u0442\u0430
    const M=Multi.open(n,curTier,curC,p.reg||'');
    try{const r=await act('openN',p);renderWallet();(r.notes||[]).forEach(x=>toast(x));M.land(r.items,()=>{busyKeys.delete('open');render();showInbox()})}
    catch(e){busyKeys.delete('open');M.abort();toast(e.message,e.pending?'':'err');if(!e.pending)Haptic.err();renderOpener()}
    return;
  }
  lastDrop=null;const dr=$('drop');if(dr)dr.innerHTML='';
  Reel.spin();renderOpener();
  try{
    const r=await act(n>1?'openN':'open',p);
    renderWallet();
    Reel.land(r.item,()=>{
      busyKeys.delete('open');lastDrop=r.item;
      const lv=r.item.m;Snd.win(lv);if(lv>=2||r.item.price>=10000)Haptic.ok();else Haptic.soft();
      (r.notes||[]).forEach(n=>toast(n));
      render();showInbox();
      const d=$('drop');if(d)d.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
  }catch(e){busyKeys.delete('open');Reel.abort();toast(e.message,e.pending?'':'err');if(!e.pending)Haptic.err();renderOpener()}
}
ACT.openN=el=>{if(Reel.busy)return;curN=+el.dataset.n;lsSet('nomera23_n',curN);Haptic.tick();renderOpener()};
/* ---------- 2.4: \u043e\u0442\u043a\u0440\u044b\u0442\u0438\u0435 \u043f\u0430\u0447\u043a\u043e\u0439 \u2014 \u0443 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u043a\u0435\u0439\u0441\u0430 \u0441\u0432\u043e\u044f \u043b\u0435\u043d\u0442\u0430 ---------- */
// \u00d72 \u2014 \u043e\u0431\u0435 \u043b\u0435\u043d\u0442\u044b \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u044e\u0442\u0441\u044f \u043e\u0434\u043d\u043e\u0432\u0440\u0435\u043c\u0435\u043d\u043d\u043e; \u00d75 \u0438 \u00d710 \u2014 \u043f\u043e \u043e\u0447\u0435\u0440\u0435\u0434\u0438 \u0441\u0432\u0435\u0440\u0445\u0443 \u0432\u043d\u0438\u0437, \u0447\u0442\u043e\u0431\u044b \u0443\u0441\u043f\u0435\u0442\u044c \u0434\u043e\u043b\u0438\u0441\u0442\u0430\u0442\u044c \u0434\u043e \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0435\u0439.
const Multi=(()=>{
  const W=156,GAP=10,STEP=W+GAP,PAD=10;
  let st=null;
  const tileHTML=it=>'<div class="ri" style="'+mc(it)+'">'+plateHTML(it)+'</div>';
  function open(n,tier,c,reg){
    close(true);
    const t=TIERS[tier];const rnd=()=>{const cc=c==='mix'?L.pick(COUNTRIES):c;return L.caseRoll(cc,tier,cc!=='mix'&&reg?reg:undefined,3)};
    const ov=document.createElement('div');ov.className='mo';
    ov.innerHTML='<div class="mo-sc"><div class="mo-in">'+
      '<div class="mo-head"><div><div class="mo-k">\u041a\u0435\u0439\u0441 \u00ab'+esc(t.name)+'\u00bb</div><div class="mo-t">\u041e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u043c '+n+' '+plural(n,'\u043a\u0435\u0439\u0441','\u043a\u0435\u0439\u0441\u0430','\u043a\u0435\u0439\u0441\u043e\u0432')+'</div></div><button class="iconbtn" data-act="moSkip" id="mo-skip" aria-label="\u041f\u0440\u043e\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u044e">'+ic('skipf')+'</button></div>'+
      Array.from({length:n},(_,i)=>'<div class="mo-row" id="mo-r'+i+'"><span class="mo-n num">'+(i+1)+'</span><div class="reel mreel lt"><div class="strip"></div><div class="fade l"></div><div class="fade r"></div><div class="mark"></div></div><div class="mo-res" id="mo-p'+i+'"></div></div>').join('')+
      '<div id="mo-out"></div></div></div>';
    document.body.appendChild(ov);document.documentElement.classList.add('mo-lock');
    requestAnimationFrame(()=>ov.classList.add('in'));
    // 2.5.1: \u043a\u043e\u0433\u0434\u0430 \u044d\u043a\u0440\u0430\u043d \u043a\u0435\u0439\u0441\u043e\u0432 \u0432\u044b\u0435\u0445\u0430\u043b, \u0432\u0441\u0451 \u043f\u043e\u0434 \u043d\u0438\u043c \u043f\u0435\u0440\u0435\u0441\u0442\u0430\u0451\u0442 \u0440\u0438\u0441\u043e\u0432\u0430\u0442\u044c\u0441\u044f (\u0441\u0442\u0435\u043a\u043b\u043e, \u0432\u043a\u043b\u0430\u0434\u043a\u0438, \u043c\u0430\u0433\u0430\u0437\u0438\u043d)
    setTimeout(()=>{if(st&&st.ov===ov&&!st.dead){st.sy=window.scrollY;document.documentElement.classList.add('fx-off')}},420);
    const reels=[];
    for(let i=0;i<n;i++){
      const box=ov.querySelector('#mo-r'+i+' .mreel'),strip=box.querySelector('.strip');
      const R={i,box,strip,n:0,x:0,v:0,phase:'spin',delay:i*(n>2?.12:0),t0:0,x0:0,D:0,T:0,lastIdx:-1,win:null,done:false};
      const fill=k=>{let h='';for(let j=0;j<k;j++)h+=tileHTML(rnd());strip.insertAdjacentHTML('beforeend',h);R.n+=k};
      R.fill=fill;fill(16);reels.push(R);
    }
    // 2.5.1: \u0448\u0438\u0440\u0438\u043d\u0430 \u043b\u0435\u043d\u0442\u044b \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u2014 \u0440\u0430\u043d\u044c\u0448\u0435 \u0435\u0451 \u0447\u0442\u0435\u043d\u0438\u0435 \u0432 \u043a\u0430\u0436\u0434\u043e\u043c \u043a\u0430\u0434\u0440\u0435 \u0437\u0430\u0441\u0442\u0430\u0432\u043b\u044f\u043b\u043e \u0431\u0440\u0430\u0443\u0437\u0435\u0440 10 \u0440\u0430\u0437 \u043f\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0442\u044c \u0440\u0430\u0441\u043a\u043b\u0430\u0434\u043a\u0443
    const cw=R=>R.w||(R.w=R.box.clientWidth||340);
    const idxAt=(R,px)=>Math.floor((px+cw(R)/2-PAD)/STEP);
    reels.forEach(R=>{R.x=PAD+3*STEP+W/2-cw(R)/2});
    const me={ov,reels,n,items:null,raf:0,last:performance.now(),start:performance.now(),dead:false,onDone:null,lastTick:0,sel:new Set(),done:false};
    st=me;
    const trim=R=>{const gone=idxAt(R,R.x)-6;if(gone>10&&R.phase==='spin'){for(let j=0;j<gone;j++)R.strip.firstChild.remove();R.n-=gone;R.x-=gone*STEP}if(idxAt(R,R.x)+10>R.n)R.fill(12)};
    // 2.6.1 (\u00d710 \u0440\u0430\u0437\u0433\u0440\u0443\u0436\u0435\u043d): \u043d\u0435 \u0447\u0430\u0449\u0435 60 \u043a\u0430\u0434\u0440\u043e\u0432 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443 \u0434\u0430\u0436\u0435 \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0430\u0445 120 \u0413\u0446 (\u0432 \u043e\u0431\u043b\u0435\u0433\u0447\u0451\u043d\u043d\u043e\u043c \u0440\u0435\u0436\u0438\u043c\u0435 \u043f\u0440\u0438 \u00d710 \u2014 30),
    // \u0430 \u043b\u0435\u043d\u0442\u044b, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u043f\u0440\u043e\u043a\u0440\u0443\u0447\u0435\u043d\u044b \u0437\u0430 \u043a\u0440\u0430\u0439 \u044d\u043a\u0440\u0430\u043d\u0430, \u0434\u0432\u0438\u0433\u0430\u044e\u0442\u0441\u044f \u0431\u0435\u0437 \u0437\u0430\u043f\u0438\u0441\u0438 \u0432 \u0441\u0442\u0438\u043b\u0438
    const lite=document.documentElement.classList.contains('lite');const minGap=Glass.has('uncap')?0:n>=10&&lite?31:15.5;
    if(window.IntersectionObserver){try{const io=new IntersectionObserver(es=>es.forEach(e=>{const R=reels[+e.target.dataset.i];if(R)R.off=!e.isIntersecting}),{root:ov.querySelector('.mo-sc')});reels.forEach(R=>{R.box.dataset.i=R.i;io.observe(R.box)});me.io=io}catch(e){}}
    const loop=ts=>{
      if(me.dead){if(me.io)me.io.disconnect();return}me.raf=requestAnimationFrame(loop);
      const raw=ts-me.last;if(raw<minGap)return;const dt=Math.min(.05,raw/1000);me.last=ts;const el=(ts-me.start)/1000;
      if(el>.5&&n>=5)Glass.sample(raw);
      for(const R of reels){
        if(R.done)continue;
        if(R.phase==='spin'){if(el<R.delay)continue;R.v=Math.min(1900,R.v+3800*dt);R.x+=R.v*dt;trim(R)}
        else if(R.phase==='stop'){const k=Math.min(1,(ts-R.t0)/1000/R.T);R.x=R.x0+R.D*(1-Math.pow(1-k,3));if(k>=1){R.done=true;stopped(me,R)}}
        if(!R.off||R.done)R.strip.style.transform='translate3d('+(-R.x).toFixed(1)+'px,0,0)';
        const ix=idxAt(R,R.x);if(ix!==R.lastIdx){R.lastIdx=ix;if(ts-me.lastTick>55&&R.phase!=='wait'){me.lastTick=ts;Snd.tick()}}
      }
    };
    me.raf=requestAnimationFrame(loop);
    me.land=(items,done)=>{
      if(me.dead)return;me.items=items;me.onDone=done;
      const gap=n===2?0:n===5?.75:.6;const minSpin=.7;
      const base=Math.max(0,minSpin-(performance.now()-me.start)/1000);
      reels.forEach((R,i)=>setTimeout(()=>stopReel(me,R,items[i],cw,idxAt),(base+i*gap)*1000));
    };
    me.abort=()=>close();
    return me;
  }
  function stopReel(me,R,it,cw,idxAt){
    if(me.dead||R.done||R.phase!=='spin')return;
    const v=Math.max(700,R.v),T=2.4;let k=idxAt(R,R.x+v*T/3);if(k<idxAt(R,R.x)+8)k=idxAt(R,R.x)+8;
    while(R.n<=k+4)R.fill(8);
    const el=R.strip.children[k];if(el)el.outerHTML=tileHTML(it);
    R.win=it;const target=PAD+k*STEP+W/2-cw(R)/2+(Math.random()-.5)*W*.5;
    R.x0=R.x;R.D=target-R.x;R.T=Math.max(1.4,3*R.D/v);R.t0=performance.now();R.phase='stop';
  }
  function stopped(me,R){
    const it=R.win;const el=me.ov.querySelector('#mo-p'+R.i);
    if(el)el.innerHTML='<span class="matb" style="'+mc(it)+';height:20px;font-size:11px">'+matOf(it).n+'</span><b class="num">'+COIN(it.price)+'</b>';
    me.ov.querySelector('#mo-r'+R.i).classList.add('done');R.box.classList.remove('lt');
    Snd.win(Math.min(2,it.m));if(it.m>=2||it.price>=10000)Haptic.ok();else Haptic.tick();
    if(me.reels.every(x=>x.done))finish(me);
  }
  function skip(){
    const me=st;if(!me||!me.items||me.done)return;
    me.reels.forEach((R,i)=>{
      if(R.done)return;const it=me.items[i];
      if(R.phase!=='stop'){R.strip.innerHTML=tileHTML(it);R.n=1;R.x=PAD+W/2-(R.box.clientWidth||340)/2}
      else R.x=R.x0+R.D;
      R.strip.style.transform='translate3d('+(-R.x).toFixed(1)+'px,0,0)';R.done=true;R.win=it;
      const el=me.ov.querySelector('#mo-p'+R.i);if(el)el.innerHTML='<span class="matb" style="'+mc(it)+';height:20px;font-size:11px">'+matOf(it).n+'</span><b class="num">'+COIN(it.price)+'</b>';
      me.ov.querySelector('#mo-r'+R.i).classList.add('done');R.box.classList.remove('lt');
    });
    finish(me);
  }
  function finish(me){
    if(me.done)return;me.done=true;cancelAnimationFrame(me.raf);
    const best=me.items.reduce((a,b)=>b.price>a.price?b:a,me.items[0]);Snd.win(best.m);Haptic.ok();
    const sk=me.ov.querySelector('#mo-skip');if(sk){sk.dataset.act='moClose';sk.innerHTML=ic('close');sk.setAttribute('aria-label','\u0417\u0430\u043a\u0440\u044b\u0442\u044c')}
    me.ov.querySelector('.mo-t').textContent='\u0412\u044b\u043f\u0430\u043b\u043e '+me.n+' '+plural(me.n,'\u043d\u043e\u043c\u0435\u0440','\u043d\u043e\u043c\u0435\u0440\u0430','\u043d\u043e\u043c\u0435\u0440\u043e\u0432');
    if(me.onDone)me.onDone();
    drawOut();
  }
  // \u0438\u0442\u043e\u0433: \u0432\u044b\u0431\u0438\u0440\u0430\u0435\u0442\u0435, \u0447\u0442\u043e \u0441\u0434\u0430\u0442\u044c \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0443
  function drawOut(){
    const me=st;if(!me||!me.done)return;const out=me.ov.querySelector('#mo-out');if(!out)return;
    const ids=me.items.map(x=>x.id);const live=S.box.filter(b=>ids.includes(b.id)).sort((a,b)=>b.price-a.price);
    const can=x=>!x.pin&&!L.plateLocked(S,x.id);
    [...me.sel].forEach(id=>{const x=live.find(y=>y.id===id);if(!x||!can(x))me.sel.delete(id)});
    const sum=live.reduce((s,x)=>s+x.price,0);const chosen=live.filter(x=>me.sel.has(x.id));const pay=chosen.reduce((s,x)=>s+L.buyback(x),0);
    const sold=me.items.length-live.length;
    out.innerHTML='<div class="mo-sum"><div><span class="muted">\u0421\u0443\u043c\u043c\u0430 \u043e\u0446\u0435\u043d\u043e\u043a</span><b class="num">'+fmt(sum)+'</b></div>'+(sold?'<div class="muted" style="font-size:13px">\u0421\u0434\u0430\u043d\u043e: '+sold+'</div>':'')+'</div>'+
      (live.length?'<div class="mo-chips"><span class="muted">\u0412\u044b\u0431\u0440\u0430\u0442\u044c:</span><button class="pill" data-act="moPick" data-k="all">\u0412\u0441\u0435</button><button class="pill" data-act="moPick" data-k="paper">\u0411\u0443\u043c\u0430\u0436\u043d\u044b\u0435</button><button class="pill" data-act="moPick" data-k="cheap">\u0414\u0435\u0448\u0435\u0432\u043b\u0435 1 000</button><button class="pill" data-act="moPick" data-k="none">\u0421\u043d\u044f\u0442\u044c</button></div>'+
      '<div class="mo-grid">'+live.map(it=>{const on=me.sel.has(it.id),lk=!can(it);return'<div class="mo-it'+(on?' on':'')+(lk?' lk':'')+'" data-act="moSel" data-id="'+it.id+'"><span class="mo-ck">'+ic(lk?'lock':'check')+'</span>'+plateHTML(it)+'<span class="mo-ip"><span class="num">'+COIN(it.price)+'</span><button class="mo-eye" data-act="insp" data-id="'+it.id+'" aria-label="\u041e\u0441\u043c\u043e\u0442\u0440\u0435\u0442\u044c">'+ic('eye')+'</button></span><span class="matb" style="'+mc(it)+';height:20px;font-size:11px">'+matOf(it).n+'</span></div>'}).join('')+'</div>'+
      '<p class="note">\u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u043d\u0430 \u043d\u043e\u043c\u0435\u0440, \u0447\u0442\u043e\u0431\u044b \u0432\u044b\u0431\u0440\u0430\u0442\u044c \u0435\u0433\u043e \u0434\u043b\u044f \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0430. \u041e\u0441\u0442\u0430\u043b\u044c\u043d\u044b\u0435 \u043e\u0441\u0442\u0430\u043d\u0443\u0442\u0441\u044f \u0432 \u0433\u0430\u0440\u0430\u0436\u0435.</p>':'<div class="empty">\u0412\u0441\u0435 \u043d\u043e\u043c\u0435\u0440\u0430 \u0441\u0434\u0430\u043d\u044b</div>')+
      '<div class="mo-foot"><button class="btn wide'+(chosen.length?'':' off')+'" data-act="moSell">'+(chosen.length?'\u0421\u0434\u0430\u0442\u044c '+chosen.length+' \u0437\u0430 '+fmt(pay):'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043d\u043e\u043c\u0435\u0440\u0430 \u0434\u043b\u044f \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0430')+'</button><button class="btn pri wide" data-act="moClose">\u0413\u043e\u0442\u043e\u0432\u043e</button></div>';
  }
  function close(silent){
    const me=st;if(!me)return;me.dead=true;cancelAnimationFrame(me.raf);st=null;
    const H=document.documentElement;const off=H.classList.contains('fx-off');H.classList.remove('mo-lock','fx-off');if(off&&me.sy)window.scrollTo(0,me.sy);
    if(silent){me.ov.remove();return}
    me.ov.classList.remove('in');setTimeout(()=>me.ov.remove(),320);
  }
  return{open,skip,close,drawOut,get cur(){return st}};
})();
ACT.moSkip=()=>Multi.skip();
ACT.moClose=()=>{Multi.close();render()};
ACT.moSel=(el,e)=>{if(e&&e.target.closest('.mo-eye'))return;const me=Multi.cur;if(!me)return;if(el.classList.contains('lk')){toast('\u0417\u0430\u043a\u0440\u0435\u043f\u043b\u0451\u043d\u043d\u044b\u0435 \u0438 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044b\u0435 \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0443 \u043d\u043e\u043c\u0435\u0440\u0430 \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0443 \u043d\u0435 \u0441\u0434\u0430\u044e\u0442\u0441\u044f','err');return}const id=+el.dataset.id;if(me.sel.has(id))me.sel.delete(id);else me.sel.add(id);Haptic.tick();Multi.drawOut()};
ACT.moPick=el=>{const me=Multi.cur;if(!me)return;const k=el.dataset.k;me.sel.clear();if(k!=='none'){const ids=me.items.map(x=>x.id);S.box.filter(b=>ids.includes(b.id)&&!b.pin&&!L.plateLocked(S,b.id)&&(k==='all'||(k==='paper'?b.m===0:b.price<1000))).forEach(b=>me.sel.add(b.id))}Haptic.tick();Multi.drawOut()};
ACT.moSell=el=>{
  const me=Multi.cur;if(!me||!me.sel.size)return;const l=S.box.filter(b=>me.sel.has(b.id));const pay=l.reduce((s,x)=>s+L.buyback(x),0);
  run('bulk',{k:'ids',ids:l.map(x=>x.id)},{btn:el,key:'bulk',quiet:true,ok:()=>{Snd.coin();me.sel.clear();Multi.drawOut();toast('\u0421\u043a\u0443\u043f\u0449\u0438\u043a \u0437\u0430\u043f\u043b\u0430\u0442\u0438\u043b '+fmt(pay))}});
};
ACT.open=()=>openCase('coin');
ACT.openKey=()=>openCase('key');
ACT.openFree=()=>openCase('free');
ACT.cc=el=>{if(Reel.busy)return;curC=el.dataset.c;lsSet('nomera2_c',curC);curReg=hasReg(curC)?(lsGet('nomera21_reg_'+curC)||''):'';if(curReg&&!regRow(curC,curReg))curReg='';Haptic.tick();renderSeg();renderOpener();Reel.remount()};
ACT.tier=el=>{if(Reel.busy)return;curTier=+el.dataset.t;lsSet('nomera2_tier',curTier);Haptic.tick();renderOpener();renderTiers();Reel.remount()};
ACT.shopSeg=el=>{shopSeg=el.dataset.s;lsSet('nomera21_seg',shopSeg);Haptic.tick();window.scrollTo(0,0);RENDER.shop()};

/* ---------- \u0432\u044b\u0431\u043e\u0440 \u0440\u0435\u0433\u0438\u043e\u043d\u0430 ---------- */
ACT.regPick=()=>{
  if(!hasReg(curC))return;
  const list=L.REG[curC].slice().sort((a,b)=>b[2]-a[2]||String(a[0]).localeCompare(String(b[0]),'ru',{numeric:true}));
  const row=r=>{const pr=L.regionPrice(curC,r[0],curTier);return'<button class="li noic" data-act="regSet" data-r="'+esc(r[0])+'" data-q="'+esc((r[0]+' '+r[1]).toLowerCase())+'"><span class="lt"><b class="num">'+esc(r[0])+'</b> '+esc(r[1])+(r[2]!==1?' <span class="muted">\u00d7'+String(r[2]).replace('.',',')+'</span>':'')+'</span><span class="lv num">'+fmt(pr.price)+'</span>'+(curReg===r[0]?'<span style="width:20px;height:20px;color:var(--accent)">'+ic('check')+'</span>':'')+'</button>'};
  Sheet.open({title:'\u0420\u0435\u0433\u0438\u043e\u043d \u043d\u043e\u043c\u0435\u0440\u0430',lead:'\u041a\u0435\u0439\u0441 \u0432\u044b\u0434\u0430\u0441\u0442 \u043d\u043e\u043c\u0435\u0440 \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0433\u043e \u0440\u0435\u0433\u0438\u043e\u043d\u0430. \u0420\u0435\u0433\u0438\u043e\u043d \u0441 \u0431\u043e\u043b\u044c\u0448\u0438\u043c \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u0435\u043c \u0434\u043e\u0440\u043e\u0436\u0435, \u043e\u043a\u0443\u043f\u0430\u0435\u043c\u043e\u0441\u0442\u044c \u0442\u0430 \u0436\u0435.',body:
    (list.length>12?'<div class="field"><input class="inp" placeholder="\u041a\u043e\u0434 \u0438\u043b\u0438 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 62" data-on="regQ"></div>':'')+
    '<div class="group" id="reg-list"><button class="li noic" data-act="regSet" data-r=""><span class="lt"><b>\u041b\u044e\u0431\u043e\u0439 \u0440\u0435\u0433\u0438\u043e\u043d</b></span><span class="lv num">'+fmt(TIERS[curTier].price)+'</span>'+(!curReg?'<span style="width:20px;height:20px;color:var(--accent)">'+ic('check')+'</span>':'')+'</button>'+list.map(row).join('')+'</div>'});
};
ON.regQ=el=>{const q=el.value.trim().toLowerCase();qsa('#reg-list [data-q]').forEach(b=>{b.style.display=!q||b.dataset.q.includes(q)?'':'none'})};
ACT.regSet=el=>{curReg=el.dataset.r||'';lsSet('nomera21_reg_'+curC,curReg);Sheet.close();renderSeg();renderOpener();Reel.remount();Haptic.tick()};

/* ---------- \u043e\u0442\u0440\u0438\u0441\u043e\u0432\u043a\u0430 \u0432\u043a\u043b\u0430\u0434\u043a\u0438 ---------- */
let shopBuilt=false;
RENDER.shop=()=>{
  const root=$('t-shop');
  if(!shopBuilt){
    root.innerHTML='<div id="sh-top"></div><div class="pad" style="margin:4px 0 6px"><div class="segbox big" id="sh-seg"></div></div><div id="sh-cases"><div id="cs-news"></div><div id="cs-ref"></div><div class="seg" id="cs-seg" style="margin-top:6px"></div><div id="cs-reg"></div><div style="height:10px"></div><div class="reel" id="reel"></div><div class="opener" id="opener"></div><div id="drop"></div>'+
      '<div id="cs-tiers"></div><div id="cs-more"></div><div id="cs-cos"></div><div id="cs-mine"></div><div id="cs-feed"></div></div><div id="sh-market" class="hidden"></div><div id="sh-donate" class="hidden"></div>';
    shopBuilt=true;Reel.mount($('reel'));
  }
  $('sh-top').innerHTML=topHTML('\u041c\u0430\u0433\u0430\u0437\u0438\u043d','<button class="pill" data-act="inventory">'+ic('bag')+'\u0418\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c</button>');hydrateAvas($('sh-top'));
  // 2.6.1: \u0442\u0440\u0435\u0442\u044c\u044f \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u00ab\u0414\u043e\u043d\u0430\u0442\u00bb \u2014 \u0442\u0430 \u0436\u0435 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430, \u0447\u0442\u043e \u0438 \u043f\u043e \u043a\u0440\u0443\u0433\u043b\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u0435 \u2b50
  if(!['cases','market','donate'].includes(shopSeg))shopSeg='cases';
  $('sh-seg').innerHTML=[['cases','\u041a\u0435\u0439\u0441\u044b'],['market','\u0420\u044b\u043d\u043e\u043a'],['donate','\u0414\u043e\u043d\u0430\u0442']].map(s=>'<button class="'+(shopSeg===s[0]?'on':'')+'" data-act="shopSeg" data-s="'+s[0]+'">'+s[1]+'</button>').join('');
  const mk=shopSeg==='market',dn=shopSeg==='donate';$('sh-cases').classList.toggle('hidden',mk||dn);$('sh-market').classList.toggle('hidden',!mk);$('sh-donate').classList.toggle('hidden',!dn);
  if(mk){Reel.pauseIdle();renderMarketIn($('sh-market'));return}
  if(dn){Reel.pauseIdle();renderDonate($('sh-donate'));return}
  Reel.resumeIdle();
  renderRefBar();renderNews();renderSeg();renderOpener();renderDrop();renderTiers();renderShopMore();renderCos();renderMine();RENDER.shopFeed();
};
RENDER.shopPub=()=>{if(shopSeg==='market')renderMarketIn($('sh-market'));else if(shopSeg==='donate')return;else{RENDER.shopFeed();renderNews()}};
// 2.3: \u043f\u0440\u0438\u0433\u043b\u0430\u0448\u0435\u043d\u0438\u0435 \u0434\u0440\u0443\u0437\u0435\u0439 \u043d\u0430\u0434 \u043a\u0435\u0439\u0441\u0430\u043c\u0438; \u0441\u0432\u043e\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0432 \u0442\u043e\u043d\u043a\u0443\u044e \u043f\u043e\u043b\u043e\u0441\u043a\u0443
function renderRefBar(){
  const el=$('cs-ref');if(!el)return;
  if(!Net.cfg.bot||Net.status==='tg'){el.innerHTML='';return}
  const prem=L.isPrem(S,now()),me=L.refCoinsFor(prem),meB=L.refBlatFor(S.don),fr=L.invCoinsFor(prem),frB=L.invBlatFor(S.don);
  const meTxt=fmt(me)+(meB?' + '+fmtN(meB)+' \u0431\u043b.':''),frTxt=fmt(fr)+(frB?' + '+fmtN(frB)+' \u0431\u043b.':'');
  const min=lsGet('nomera23_refbar')==='min';
  el.innerHTML=min?
    '<div class="refbar min"><button class="rb-main" data-act="referral">'+ic('userplus')+'<span>\u0414\u0440\u0443\u0437\u044c\u044f: <b class="num">+'+fmtN(me)+(meB?' + '+fmtN(meB)+' \u0431\u043b.':'')+'</b> \u0437\u0430 \u043a\u0430\u0436\u0434\u043e\u0433\u043e</span></button><button class="rb-tg" data-act="refBarTog" aria-label="\u0420\u0430\u0437\u0432\u0435\u0440\u043d\u0443\u0442\u044c">'+ic('chev')+'</button></div>':
    '<div class="refbar"><div class="rb-head"><button class="rb-ic" data-act="referral" aria-label="\u0423\u0441\u043b\u043e\u0432\u0438\u044f">'+ic('userplus')+'</button><button class="rb-t" data-act="referral"><b>\u041f\u043e\u0437\u043e\u0432\u0438 \u0434\u0440\u0443\u0437\u0435\u0439</b><span>\u0412\u0430\u043c '+meTxt+', \u0434\u0440\u0443\u0433\u0443 '+frTxt+' \u00b7 \u0443\u0441\u043b\u043e\u0432\u0438\u044f</span></button><button class="rb-tg" data-act="refBarTog" aria-label="\u0421\u0432\u0435\u0440\u043d\u0443\u0442\u044c">'+ic('chev')+'</button></div>'+
    '<div class="rb-acts"><button class="pill on-card" data-act="shareRef">'+ic('share')+'\u041f\u0440\u0438\u0433\u043b\u0430\u0441\u0438\u0442\u044c</button><button class="pill on-card" data-act="copyRef">'+ic('copy')+'\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0441\u0441\u044b\u043b\u043a\u0443</button></div></div>';
}
ACT.refBarTog=()=>{lsSet('nomera23_refbar',lsGet('nomera23_refbar')==='min'?'':'min');Haptic.tick();renderRefBar()};
// 2.4: \u043f\u0440\u043e\u043c\u043e-\u0431\u0430\u043d\u043d\u0435\u0440\u044b \u043d\u0430 \u0433\u043b\u0430\u0432\u043d\u043e\u0439 \u2014 \u043d\u043e\u0432\u043e\u0441\u0442\u044c, \u0430\u043a\u0446\u0438\u0438, Premium, \u043a\u0435\u0439\u0441 \u00ab\u041c\u0438\u043b\u043b\u0438\u0430\u0440\u0434\u0435\u0440\u00bb, \u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u043d\u0435\u0434\u0435\u043b\u0438. \u041b\u0438\u0441\u0442\u0430\u044e\u0442\u0441\u044f \u0441\u0430\u043c\u0438.
let bnTimer=0,bnHold=0;
function renderNews(){
  const el=$('cs-news');if(!el)return;const t=now();const cfg=Net.cfg;
  const pr=Object.assign({prem:277},cfg.prices||{});
  const B=[];
  B.push({g:'g-purple',k:'\u041e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 2.6.4',h:'\u0420\u044b\u043d\u043e\u043a \u043f\u0435\u0440\u0435\u0448\u0451\u043b \u043d\u0430 \u0431\u043b\u0430\u0442',p:'\u041f\u0440\u0435\u0436\u043d\u0438\u0435 \u043b\u043e\u0442\u044b \u0432\u0435\u0440\u043d\u0443\u043b\u0438\u0441\u044c \u0432 \u0438\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c. \u0420\u0435\u0437\u0435\u0440\u0432 \u0437\u0430\u044f\u0432\u043e\u043a \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0451\u043d \u0432 \u043c\u043e\u043d\u0435\u0442\u0430\u0445.',art:'<span class="bn-ic">'+ic('tag')+'</span>',btn:''});
  if(cfg.news)B.push({g:'g-blue',k:'\u041d\u043e\u0432\u043e\u0441\u0442\u0438',h:'\u041e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u0435',p:cfg.news,art:'<span class="bn-ic">'+ic('mega')+'</span>',btn:''});
  (cfg.promos||[]).filter(x=>!x.until||x.until>t).forEach(x=>{const lim=x.limit?Math.max(0,x.limit-(S.promo[x.id]||0)):null;if(lim===0)return;
    B.push({g:'g-red',k:'\u0410\u043a\u0446\u0438\u044f'+(x.until?' \u0434\u043e '+dateRu(x.until):''),h:x.title,p:giveLine(x.give)+(x.desc?'. '+x.desc:''),art:'<span class="bn-ic">'+ic('gift')+'</span>',btn:'<button class="pill on-card" data-act="buy" data-pid="promo:'+esc(x.id)+'">'+STAR(x.stars)+'</button>'})});
  if(L.seasonOn(t)&&!L.isPrem(S,t))B.push({g:'g-purple',k:'\u0421\u0435\u0437\u043e\u043d \u00ab\u042d\u043c\u043e\u0446\u0438\u0438 \u043b\u0443\u0447\u0448\u0435 \u041f\u041a\u00bb',h:'Premium',p:'\u0412\u0442\u043e\u0440\u0430\u044f \u043b\u0438\u043d\u0438\u044f \u043d\u0430\u0433\u0440\u0430\u0434 \u043d\u0430 \u0432\u0441\u0435\u0445 100 \u0443\u0440\u043e\u0432\u043d\u044f\u0445 \u0438 \u0431\u043e\u043b\u044c\u0448\u0435 \u0437\u0430 \u0434\u0440\u0443\u0437\u0435\u0439',art:'<span class="bn-ic">'+ic('crown')+'</span>',btn:'<button class="pill on-card" data-act="premInfo">\u041f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435</button>'});
  if(S.week&&S.week.opts&&S.week.opts.length&&S.week.got.length<2)B.push({g:'g-teal',k:'\u041a\u0430\u0436\u0434\u0443\u044e \u043d\u0435\u0434\u0435\u043b\u044e',h:'\u041d\u0430\u0433\u0440\u0430\u0434\u0430 \u043d\u0435\u0434\u0435\u043b\u0438 \u0436\u0434\u0451\u0442',p:'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 2 \u043d\u0430\u0433\u0440\u0430\u0434\u044b \u0438\u0437 4 \u2014 100 \u043a\u043b\u044e\u0447\u0435\u0439 \u0432\u0441\u0435\u0433\u0434\u0430 \u0432 \u0432\u044b\u0431\u043e\u0440\u0435',art:'<span class="bn-ic">'+ic('gift')+'</span>',btn:'<button class="pill on-card" data-act="tab" data-id="season">\u0417\u0430\u0431\u0440\u0430\u0442\u044c</button>'});
  B.push({g:'g-plat',k:'\u041d\u043e\u0432\u044b\u0435 \u043a\u0435\u0439\u0441\u044b',h:'\u041f\u043b\u0430\u0442\u0438\u043d\u043e\u0432\u044b\u0439',p:'\u041a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u043e\u043d\u0435\u0440, \u0410\u0443\u043a\u0446\u0438\u043e\u043d\u043d\u044b\u0439 \u0438 \u041f\u043b\u0430\u0442\u0438\u043d\u043e\u0432\u044b\u0439: \u0431\u043e\u043b\u044c\u0448\u0435 \u043c\u0435\u0442\u0430\u043b\u043b\u0430, \u0437\u043e\u043b\u043e\u0442\u0430 \u0438 \u043a\u043e\u0440\u043e\u0442\u043a\u0438\u0445 \u043d\u043e\u043c\u0435\u0440\u043e\u0432',art:'<span class="bn-case">'+caseArt(7)+'</span>',btn:'<button class="pill on-card" data-act="pickTier" data-t="7">\u0412\u044b\u0431\u0440\u0430\u0442\u044c</button>'});
  B.push({g:'g-yellow',k:'\u041a\u0435\u0439\u0441 \u21165',h:'\u041c\u0438\u043b\u043b\u0438\u0430\u0440\u0434\u0435\u0440',p:'\u041b\u0443\u0447\u0448\u0435\u0435 \u0438\u0437 \u0442\u0440\u0451\u0445 \u0441\u043e\u0447\u0435\u0442\u0430\u043d\u0438\u0439, \u0437\u043e\u043b\u043e\u0442\u043e \u0432 40 \u0440\u0430\u0437 \u0447\u0430\u0449\u0435',art:'<span class="bn-case">'+caseArt(4)+'</span>',btn:'<button class="pill on-card" data-act="pickTier" data-t="4">\u0412\u044b\u0431\u0440\u0430\u0442\u044c</button>'});
  el.innerHTML='<div class="shelf bn" id="bn">'+B.map(x=>'<div class="hero bn-s '+x.g+'"><div class="bn-art">'+x.art+'</div><p class="bn-k">'+esc(x.k)+'</p><h3>'+esc(x.h)+'</h3><p>'+esc(x.p)+'</p>'+(x.btn?'<div class="acts">'+x.btn+'</div>':'')+'</div>').join('')+'</div>'+
    (B.length>1?'<div class="dots" id="bn-dots">'+B.map((x,i)=>'<i class="'+(i?'':'on')+'"></i>').join('')+'</div>':'');
  const h=$('bn'),d=$('bn-dots');if(!h)return;
  const cur=()=>Math.round(h.scrollLeft/((h.firstChild?h.firstChild.offsetWidth:300)+12));
  h.addEventListener('scroll',()=>{const i=cur();if(d)qsa('i',d).forEach((x,k)=>x.classList.toggle('on',k===i))},{passive:true});
  h.addEventListener('pointerdown',()=>{bnHold=now()+12000},{passive:true});
  clearInterval(bnTimer);
  if(B.length>1)bnTimer=setInterval(()=>{const hh=$('bn');if(!hh){clearInterval(bnTimer);return}if(document.hidden||now()<bnHold||Tabs.cur!=='shop'||Tour.on)return;const i=(cur()+1)%B.length;hh.scrollTo({left:i*(hh.firstChild.offsetWidth+12),behavior:'smooth'})},5500);
}
function renderSeg(){
  const el=$('cs-seg');if(!el)return;
  el.innerHTML=Object.keys(CN_SHORT).map(c=>'<button class="'+(c===curC?'on':'')+'" data-act="cc" data-c="'+c+'">'+CN_SHORT[c]+'</button>').join('');
  const rg=$('cs-reg');if(!rg)return;
  if(!hasReg(curC)){rg.innerHTML='';return}
  const r=regRow(curC,curReg);
  rg.innerHTML='<div class="pad" style="margin-top:8px"><button class="regbtn" data-act="regPick"><span class="muted">'+(curC==='us'?'\u0428\u0442\u0430\u0442':curC==='eu'?'\u0421\u0442\u0440\u0430\u043d\u0430':'\u0420\u0435\u0433\u0438\u043e\u043d')+'</span><b>'+(r?esc(r[0]+' \u00b7 '+r[1]):'\u041b\u044e\u0431\u043e\u0439')+'</b>'+(r&&r[2]!==1?'<span class="badge">\u00d7'+String(r[2]).replace('.',',')+'</span>':'')+ic('chev','chev')+'</button></div>';
}
function renderOpener(){
  const el=$('opener');if(!el)return;const t=TIERS[curTier];const spin=Reel.busy||busyKeys.has('open');
  const seasonOff=t.event&&!L.seasonOn(now());const pr=priceNow();const fr=S.free.p[curTier]||0;
  // 2.5.2: \u043b\u0435\u043d\u0442\u0430 \u043a\u0430\u0440\u0442\u043e\u0447\u0435\u043a \u043a\u0435\u0439\u0441\u043e\u0432 \u0432\u043c\u0435\u0441\u0442\u043e \u043a\u043d\u043e\u043f\u043e\u043a \u0432 \u0434\u0432\u0435 \u0441\u0442\u0440\u043e\u043a\u0438 (\u043a\u0435\u0439\u0441\u043e\u0432 \u0441\u0442\u0430\u043b\u043e 8)
  const rb=$('trib');const keepX=rb?rb.scrollLeft:null;
  el.innerHTML='<div class="trib" id="trib">'+TIERS.map((x,i)=>'<button class="tc '+TIER_G[i]+(i===curTier?' on':'')+(x.event&&!L.seasonOn(now())?' dim':'')+'" data-act="tier" data-t="'+i+'"><span class="tca">'+caseArt(i).replace('width="74" height="74"','width="34" height="34"')+'</span><span class="tcn">'+x.name+'</span><span class="tcp num">'+shortN(x.price)+'</span></button>').join('')+'</div>'+
    '<div class="segbox nsel">'+OPEN_N.map(n=>'<button class="'+(n===curN?'on':'')+'" data-act="openN" data-n="'+n+'">\u00d7'+n+'</button>').join('')+'</div>'+
    '<div class="acts"><button class="btn pri wide'+(spin||seasonOff?' off':'')+'" data-act="open"><span class="bl">'+(curN>1?'\u041e\u0442\u043a\u0440\u044b\u0442\u044c '+curN:'\u041e\u0442\u043a\u0440\u044b\u0442\u044c')+'</span><span class="bp"><small class="num">'+fmtN(pr.price*curN)+'</small><i class="coin"></i></span></button></div>'+
    (fr>0&&!(curReg&&curC!=='mix')?'<button class="btn md wide green'+(spin||seasonOff?' off':'')+'" data-act="openFree">'+ic('gift')+'\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \u00b7 \u043e\u0441\u0442\u0430\u043b\u043e\u0441\u044c '+fr+'</button>':fr>0?'<p class="note" style="margin:0 4px">\u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0435 \u043a\u0435\u0439\u0441\u044b \u00ab'+t.name+'\u00bb ('+fr+') \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u044e\u0442\u0441\u044f \u0431\u0435\u0437 \u0432\u044b\u0431\u043e\u0440\u0430 \u0440\u0435\u0433\u0438\u043e\u043d\u0430</p>':'');
  tribFix(keepX);openerFit();
}
// 2.6.1: \u043a\u043d\u043e\u043f\u043a\u0438 \u00ab\u041e\u0442\u043a\u0440\u044b\u0442\u044c\u00bb \u0438 \u00ab\u043a\u043b\u044e\u0447\u0438\u00bb \u0432\u0441\u0435\u0433\u0434\u0430 \u0446\u0435\u043b\u0438\u043a\u043e\u043c \u0432 \u044d\u043a\u0440\u0430\u043d\u0435. \u041d\u0430 \u0443\u0437\u043a\u0438\u0445 \u044d\u043a\u0440\u0430\u043d\u0430\u0445 \u0438 \u043f\u0440\u0438 \u043a\u0440\u0443\u043f\u043d\u043e\u043c \u0448\u0440\u0438\u0444\u0442\u0435 Android
// (Telegram \u0431\u0435\u0440\u0451\u0442 \u0440\u0430\u0437\u043c\u0435\u0440 \u0448\u0440\u0438\u0444\u0442\u0430 \u0438\u0437 \u043d\u0430\u0441\u0442\u0440\u043e\u0435\u043a \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430) \u043d\u0430\u0434\u043f\u0438\u0441\u044c \u0438 \u0446\u0435\u043d\u0430 \u0432\u0441\u0442\u0430\u044e\u0442 \u0432 \u0434\u0432\u0435 \u0441\u0442\u0440\u043e\u043a\u0438, \u0430 \u0435\u0441\u043b\u0438 \u0438 \u0442\u0430\u043a \u043d\u0435 \u0432\u043b\u0435\u0437\u0430\u0435\u0442 \u2014 \u0448\u0440\u0438\u0444\u0442 \u043c\u0435\u043d\u044c\u0448\u0435
function openerFit(){
  const el=$('opener');if(!el)return;
  // \u0448\u0438\u0440\u0438\u043d\u0430, \u043a\u043e\u0442\u043e\u0440\u0430\u044f \u043d\u0443\u0436\u043d\u0430 \u043d\u0430\u0434\u043f\u0438\u0441\u0438 \u0432 \u043e\u0434\u043d\u0443 \u0441\u0442\u0440\u043e\u043a\u0443 / \u0432 \u0434\u0432\u0435 \u0441\u0442\u0440\u043e\u043a\u0438 (\u0447\u0430\u0441\u0442\u0438 \u043a\u043d\u043e\u043f\u043a\u0438 \u043d\u0435 \u0441\u0436\u0438\u043c\u0430\u044e\u0442\u0441\u044f, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043c\u0435\u0440\u044f\u044e\u0442\u0441\u044f \u0447\u0435\u0441\u0442\u043d\u043e)
  const need=(b,col)=>{const cs=getComputedStyle(b),k=[...b.children].map(x=>x.getBoundingClientRect());const g=parseFloat(cs.columnGap)||0,pd=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);
    return col?{w:Math.max(...k.map(r=>r.width))+pd,h:k.reduce((a,r)=>a+r.height,0)+(parseFloat(cs.rowGap)||0)*(k.length-1)}:{w:k.reduce((a,r)=>a+r.width,0)+g*(k.length-1)+pd,h:0}};
  el.querySelectorAll('.acts .btn').forEach(b=>{
    b.classList.remove('two','tight');
    if(need(b).w<=b.clientWidth+.5)return;
    b.classList.add('two');let n=need(b,true);if(n.w<=b.clientWidth+.5&&n.h<=b.clientHeight)return;
    b.classList.add('tight');
  });
}
window.addEventListener('resize',()=>openerFit());
function tribFix(keepX){const rb=$('trib');if(!rb)return;const b=rb.querySelector('.tc.on');if(keepX!=null){rb.scrollLeft=keepX}
  if(b){const l=b.offsetLeft,r=l+b.offsetWidth;if(l<rb.scrollLeft+8||r>rb.scrollLeft+rb.clientWidth-8)rb.scrollTo({left:Math.max(0,l-(rb.clientWidth-b.offsetWidth)/2),behavior:keepX==null?'auto':'smooth'})}}
function renderDrop(){
  const el=$('drop');if(!el)return;
  if(!lastDrop||Reel.busy){el.innerHTML='';return}
  const it=S.box.find(b=>b.id===lastDrop.id)||null;
  if(!it){el.innerHTML='';return}
  const share=(it.m>=2||it.price>=10000)&&S.hint.share!==L.mskDate(now());
  el.innerHTML='<div class="drop popin" style="'+mc(it)+'"><div class="head"><span class="matb" style="'+mc(it)+'">'+matOf(it).n+'</span><span class="muted" style="font-size:14px">'+esc(COUNTRY[it.pl.c].n)+'</span><div style="flex:1"></div><button class="iconbtn" data-act="pin" data-id="'+it.id+'" aria-label="\u0417\u0430\u043a\u0440\u0435\u043f\u0438\u0442\u044c" style="'+(it.pin?'color:var(--accent)':'')+'">'+ic('pin')+'</button></div>'+
    '<button class="mat" data-act="insp" data-id="'+it.id+'" style="width:100%;padding:14px 12px">'+plateHTML(it)+'</button>'+
    '<div style="display:flex;align-items:baseline;gap:10px;margin-top:14px;flex-wrap:wrap"><div class="price">'+COIN(it.price)+'</div><div class="muted" style="font-size:14px">\u0441\u043a\u0443\u043f\u0449\u0438\u043a \u0434\u0430\u0441\u0442 '+fmt(L.buyback(it))+'</div></div>'+
    '<div class="meta">'+itemMeta(it)+'</div>'+
    '<div class="acts"><button class="btn md" data-act="quick" data-id="'+it.id+'">\u0421\u043a\u0443\u043f\u0449\u0438\u043a\u0443</button><button class="btn md" data-act="sell" data-id="'+it.id+'" data-k="plate">\u041d\u0430 \u0440\u044b\u043d\u043e\u043a</button><button class="btn md" data-act="insp" data-id="'+it.id+'">'+ic('eye')+'\u041e\u0441\u043c\u043e\u0442\u0440\u0435\u0442\u044c</button></div>'+
    (share?'<div class="row" style="margin-top:12px;background:var(--fill3);min-height:0;padding:10px 12px"><div class="mid"><div class="ss" style="color:var(--text);white-space:normal;margin:0">\u041f\u043e\u043a\u0430\u0436\u0438 \u0434\u0440\u0443\u0437\u044c\u044f\u043c \u2014 \u043f\u043e\u043b\u0443\u0447\u0438\u0448\u044c '+fmt(L.refCoinsFor(L.isPrem(S,now())))+(L.refBlatFor(S.don)?' \u0438 '+fmtN(L.refBlatFor(S.don))+' \u0431\u043b\u0430\u0442\u0430':'')+' \u0437\u0430 \u043a\u0430\u0436\u0434\u043e\u0433\u043e</div></div><button class="pill" data-act="shareRef" data-src="drop">'+ic('share')+'\u041f\u043e\u0434\u0435\u043b\u0438\u0442\u044c\u0441\u044f</button></div>':'')+
    '</div>';
}
function renderTiers(){
  const el=$('cs-tiers');if(!el)return;
  el.innerHTML=secH('\u041a\u0435\u0439\u0441\u044b \u0441 \u043d\u043e\u043c\u0435\u0440\u0430\u043c\u0438')+'<div class="grid2 top4">'+TIERS.map((t,i)=>{
    const mw=(t.mwc&&t.mwc[curC])||t.mw;const top=mw.slice(2).reduce((a,b)=>a+b,0)/mw.reduce((a,b)=>a+b,0)*100;
    return'<button class="gc '+TIER_G[i]+'" data-act="odds" data-t="'+i+'" style="text-align:left'+(i===curTier?';box-shadow:inset 0 0 0 3px rgba(255,255,255,.85)':'')+'"><span class="big">'+(i+1)+'</span>'+
      '<span class="art" style="right:12px;top:30px">'+caseArt(i)+'</span>'+
      '<span class="k">'+(t.event?'\u0422\u043e\u043b\u044c\u043a\u043e \u0432 \u0441\u0435\u0437\u043e\u043d\u0435':i>=5?'\u041d\u043e\u0432\u044b\u0439':'\u041a\u0435\u0439\u0441')+'</span><span class="t">'+t.name+'</span><span class="s">\u0413\u043e\u043b\u043e\u0433\u0440\u0430\u0444\u0438\u044f \u0438 \u043b\u0443\u0447\u0448\u0435: '+String(+top.toFixed(1)).replace('.',',')+'%</span>'+
      '<span class="act" style="justify-content:space-between"><span class="num" style="display:grid;line-height:1.2;white-space:nowrap;font:700 15px var(--f-ui)">'+fmt(t.price)+'</span><span class="pill on-card" style="padding:0 10px" aria-label="\u0428\u0430\u043d\u0441\u044b">'+ic('info')+'</span></span></button>';
  }).join('')+'</div>';
}
function caseArt(i){
  const c=[['#d7dde4','#9aa4b0','#6b7684'],['#fff3b0','#ffc93d','#d98f00'],['#cfe8ff','#5fb0ff','#1d6fd6'],['#ffd0c8','#ff7a6b','#d12b1f'],['#fffbe0','#ffd84a','#b8860b'],['#f0dcff','#b56dff','#6a24c9'],['#ffd6dc','#c2475a','#6b1d2a'],['#ffffff','#d5dbe3','#8d97a5']][i]||['#ddd','#aaa','#777'];
  return'<svg width="74" height="74" viewBox="0 0 24 24"><path d="M12 2.6 20.6 7 12 11.4 3.4 7Z" fill="'+c[0]+'"/><path d="M2.9 8.4 11.2 12.7V21.8L2.9 17.4Z" fill="'+c[1]+'"/><path d="M21.1 8.4 12.8 12.7V21.8L21.1 17.4Z" fill="'+c[2]+'"/><path d="M7.2 4.8 15.8 9.2v3.2l1.6-.8V8.4L8.8 4Z" fill="rgba(255,255,255,.55)"/>'+(i===4?'<path d="M12 13.2l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z" fill="#fff8d0"/>':'')+'</svg>';
}
const pctStr=p=>{const v=p*100;return(v>=10?v.toFixed(1):v>=1?v.toFixed(2):v>=.01?v.toFixed(3):v.toFixed(4)).replace('.',',')+'%'};
// 2.3: \u043f\u043e\u043b\u043d\u0430\u044f \u0441\u043f\u0440\u0430\u0432\u043a\u0430 \u043f\u043e \u043a\u0435\u0439\u0441\u0443 \u2014 \u0444\u043e\u0440\u043c\u0443\u043b\u0430 \u0446\u0435\u043d\u044b, \u043c\u0430\u0442\u0435\u0440\u0438\u0430\u043b, \u0438\u0437\u043d\u043e\u0441, \u0448\u0440\u0438\u0444\u0442, \u043f\u0430\u0442\u0442\u0435\u0440\u043d\u044b \u0438 \u043f\u0440\u0430\u0432\u0438\u043b\u0430 \u043d\u043e\u043c\u0435\u0440\u043e\u0432 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u044b
let oddsC='ru';
ACT.odds=el=>{oddsC=COUNTRIES.includes(curC)?curC:'ru';oddsSheet(+el.dataset.t)};
ACT.oddsC=el=>{oddsC=el.dataset.c;const s=Sheet.cur&&Sheet.cur.el;oddsSheet(+el.dataset.t,s?s.scrollTop:0);Haptic.tick()};
const oddsP=p=>p>=.5?'\u0447\u0430\u0449\u0435 \u0432\u0441\u0435\u0433\u043e':'1 \u0438\u0437 '+fmtN(Math.round(1/p));
const mulS=m=>'\u00d7'+String(+(+m).toFixed(2)).replace('.',',');
function oddsTable(rows,head){
  return'<div class="otab"><div class="oh"><span>'+head+'</span><span>\u041c\u043d\u043e\u0436.</span><span>\u0428\u0430\u043d\u0441</span></div>'+rows.map(r=>'<div class="or"><span><b>'+esc(r[0])+'</b>'+(r[3]?'<small>'+esc(r[3])+'</small>':'')+'</span><span class="num">'+mulS(r[1])+'</span><span class="num">'+pctStr(r[2])+'<small>'+oddsP(r[2])+'</small></span></div>').join('')+'</div>';
}
function regTable(rows,head){
  return'<div class="otab"><div class="oh"><span>'+head+'</span><span>\u041c\u043d\u043e\u0436.</span><span>\u0428\u0430\u043d\u0441</span></div>'+rows.map(r=>'<div class="or"><span><b>'+esc(r[0])+'</b><small>'+esc(r[1])+'</small></span><span class="num">'+mulS(r[2])+'</span><span class="num">'+pctStr(r[3])+'</span></div>').join('')+'</div>';
}
function oddsSheet(i,keepTop){
  const t=TIERS[i];const c=oddsC;const R=ODDS_REF[c];
  const mw=(t.mwc&&t.mwc[c])||t.mw;const sum=mw.reduce((a,b)=>a+b,0);
  const rows=MATS.map((m,k)=>mw[k]>0?'<div class="li noic"><span class="matb" style="--mc:'+m.c+'">'+m.n+'</span><span class="lt muted" style="font-size:14px;padding-left:8px">'+mulS(m.m)+'</span><span class="lv num">'+pctStr(mw[k]/sum)+'</span></div>':'').join('');
  const rp=curReg&&c===curC?L.regionPrice(curC,curReg,i):null;
  const ws=WEARS.reduce((a,w)=>a+w.w,0);const fn=WEARS[0];
  const wr=WEARS.map(w=>'<div class="li noic"><span class="lt">'+w.n+' <span class="muted">('+w.k+', '+String(w.min).replace('.',',')+'\u2013'+String(w.max).replace('.',',')+')</span></span><span class="muted num" style="padding:0 10px">'+mulS(w.m)+'</span><span class="lv num">'+w.w+'%</span></div>').join('');
  const fr=FONTS.map(f=>'<div class="li noic"><span class="lt">'+f.n+'</span><span class="muted num" style="padding:0 10px">'+mulS(f.m)+'</span><span class="lv num">'+f.w+'%</span></div>').join('');
  const pats=Object.keys(L.BUILTIN_PAT).map(k=>'<div class="li noic"><span class="lt"><b class="num">'+k+'</b> '+esc(L.BUILTIN_PAT[k][0])+'</span><span class="muted num" style="padding:0 10px">'+mulS(L.BUILTIN_PAT[k][1])+'</span><span class="lv num">1 \u0438\u0437 1001</span></div>').join('');
  const ov=L.getOv();const ovPats=(ov.pats||[]).filter(p=>p&&p.n).map(p=>'<div class="li noic"><span class="lt"><b class="num">'+(+p.pt)+'</b> '+esc(p.n)+(p.m!=null&&+p.m>=0?' <span class="muted">('+esc((MATS[+p.m]||{}).n||'')+')</span>':'')+'</span><span class="lv num">'+mulS(p.mult)+'</span></div>').join('');
  const sec=t=>'<div class="sec" style="font-size:18px">'+t+'</div>';
  let plate='';
  if(c==='eu'){
    plate=sec('\u0421\u0442\u0440\u0430\u043d\u0430')+regTable(R.countries,'\u0421\u0442\u0440\u0430\u043d\u0430')+
      sec('\u0413\u0435\u0440\u043c\u0430\u043d\u0438\u044f: \u0446\u0438\u0444\u0440\u044b')+'<p class="note" style="margin-top:0">1 \u0446\u0438\u0444\u0440\u0430 \u2014 2%, 2 \u2014 8%, 3 \u2014 20%, 4 \u2014 70%. \u041e\u0434\u043d\u0430 \u0431\u0443\u043a\u0432\u0430 \u2014 \u00d71,5 (35%), \u0434\u0432\u0435 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435 \u2014 \u00d71,4.</p>'+oddsTable(R.de.digits,'\u0426\u0438\u0444\u0440\u044b')+
      sec('\u0413\u0435\u0440\u043c\u0430\u043d\u0438\u044f: \u0433\u043e\u0440\u043e\u0434\u0430')+regTable(R.de.cities,'\u0413\u043e\u0440\u043e\u0434')+
      sec('\u0424\u0440\u0430\u043d\u0446\u0438\u044f \u0438 \u0418\u0442\u0430\u043b\u0438\u044f')+oddsTable(R.fr.digits,'\u0426\u0438\u0444\u0440\u044b')+oddsTable(R.fr.letters,'\u0411\u0443\u043a\u0432\u044b')+
      sec('\u0418\u0441\u043f\u0430\u043d\u0438\u044f')+oddsTable(R.es.digits,'\u0426\u0438\u0444\u0440\u044b')+oddsTable(R.es.letters,'\u0411\u0443\u043a\u0432\u044b');
  }else if(c==='ae'){
    const lw=R.len[i];
    plate=sec('\u0414\u043b\u0438\u043d\u0430 \u043d\u043e\u043c\u0435\u0440\u0430')+'<div class="group">'+lw.map((p,k)=>'<div class="li noic"><span class="lt">'+(k+1)+' '+plural(k+1,'\u0446\u0438\u0444\u0440\u0430','\u0446\u0438\u0444\u0440\u044b','\u0446\u0438\u0444\u0440')+'</span><span class="lv num">'+pctStr(p)+'</span></div>').join('')+'</div>'+
      sec('\u0426\u0438\u0444\u0440\u044b')+'<p class="note" style="margin-top:0">\u0428\u0430\u043d\u0441\u044b \u2014 \u0434\u043b\u044f \u00ab\u0421\u0442\u0430\u043d\u0434\u0430\u0440\u0442\u0430\u00bb. \u041f\u0440\u0430\u0432\u0438\u043b\u043e \u0434\u043b\u0438\u043d\u044b \u0443\u043c\u043d\u043e\u0436\u0430\u0435\u0442\u0441\u044f \u043d\u0430 \u043f\u0440\u0430\u0432\u0438\u043b\u043e \u0440\u0438\u0441\u0443\u043d\u043a\u0430.</p>'+oddsTable(R.digits,'\u0426\u0438\u0444\u0440\u044b')+
      sec('\u0411\u0443\u043a\u0432\u044b \u043a\u043e\u0434\u0430')+oddsTable(R.letters,'\u041a\u043e\u0434');
  }else{
    plate=sec('\u0426\u0438\u0444\u0440\u044b')+'<p class="note" style="margin-top:0">'+esc(R.dn)+'. \u0411\u0435\u0440\u0451\u0442\u0441\u044f \u043e\u0434\u043d\u043e \u043f\u0440\u0430\u0432\u0438\u043b\u043e \u2014 \u0441\u0430\u043c\u043e\u0435 \u0434\u043e\u0440\u043e\u0433\u043e\u0435 \u0438\u0437 \u043f\u043e\u0434\u0445\u043e\u0434\u044f\u0449\u0438\u0445.</p>'+oddsTable(R.digits,'\u0426\u0438\u0444\u0440\u044b')+
      sec('\u0411\u0443\u043a\u0432\u044b')+'<p class="note" style="margin-top:0">'+esc(R.ln)+'.</p>'+oddsTable(R.letters,'\u0411\u0443\u043a\u0432\u044b')+
      sec(c==='us'?'\u0428\u0442\u0430\u0442\u044b':c==='ua'?'\u041e\u0431\u043b\u0430\u0441\u0442\u0438':'\u0420\u0435\u0433\u0438\u043e\u043d\u044b')+regTable(R.regions,'\u041a\u043e\u0434')+(R.rest?'<p class="note">\u041e\u0441\u0442\u0430\u043b\u044c\u043d\u044b\u0435 '+R.rest[0]+' \u0440\u0435\u0433\u0438\u043e\u043d\u043e\u0432 \u2014 \u00d71, \u0432\u043c\u0435\u0441\u0442\u0435 '+pctStr(R.rest[1])+'.</p>':'');
  }
  const wd=Object.keys(L.WINGED_D).map(k=>'<span class="badge num">'+k+' '+mulS(L.WINGED_D[k][0])+'</span>').join(' ');
  const wl=c==='us'||c==='kz'||c==='eu'?Object.keys(L.WINGED_L).map(k=>'<span class="badge">'+k+' '+mulS(L.WINGED_L[k][0])+'</span>').join(' '):'';
  const wa=c==='ae'?Object.keys(L.WINGED_AE).map(k=>'<span class="badge">'+k+' '+mulS(L.WINGED_AE[k][0])+'</span>').join(' '):'';
  const ser=c==='ru'?Object.keys(Object.assign({},L.SERIES_RU,ov.series||{})).map(k=>{const v=(ov.series||{})[k]||L.SERIES_RU[k];return'<span class="badge">'+esc(k)+' '+mulS(v[0])+'</span>'}).join(' '):'';
  const body=
    '<div class="segbox cgrid" style="margin:0 var(--g) 6px">'+COUNTRIES.map(x=>'<button class="'+(x===c?'on':'')+'" data-act="oddsC" data-c="'+x+'" data-t="'+i+'">'+CN_SHORT[x]+'</button>').join('')+'</div>'+
    '<div class="card p" style="margin:8px var(--g) 0;font:500 14px/1.45 var(--f-ui)"><b>\u041a\u0430\u043a \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f \u0446\u0435\u043d\u0430 \u043d\u043e\u043c\u0435\u0440\u0430</b><br>\u0411\u0430\u0437\u0430 \u0441\u0442\u0440\u0430\u043d\u044b \u00d7 \u0446\u0438\u0444\u0440\u044b \u00d7 \u0431\u0443\u043a\u0432\u044b \u00d7 \u0440\u0435\u0433\u0438\u043e\u043d \u00d7 \u043c\u0430\u0442\u0435\u0440\u0438\u0430\u043b \u00d7 \u0438\u0437\u043d\u043e\u0441 \u00d7 \u0448\u0440\u0438\u0444\u0442 \u00d7 \u043f\u0430\u0442\u0442\u0435\u0440\u043d. \u0424\u043e\u0440\u043c\u0430\u0442: '+esc(R.fmt)+'.'+(t.k>1&&c!=='ae'?' \u041a\u0435\u0439\u0441 \u0431\u0435\u0440\u0451\u0442 \u043b\u0443\u0447\u0448\u0435\u0435 \u0438\u0437 '+t.k+' \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u044b\u0445 \u0441\u043e\u0447\u0435\u0442\u0430\u043d\u0438\u0439 \u0446\u0438\u0444\u0440, \u0431\u0443\u043a\u0432 \u0438 \u0440\u0435\u0433\u0438\u043e\u043d\u0430.':'')+'</div>'+
    sec('\u041c\u0430\u0442\u0435\u0440\u0438\u0430\u043b')+'<div class="group">'+rows+'</div>'+
    sec('\u0418\u0437\u043d\u043e\u0441')+'<div class="group">'+wr+'</div><p class="note">Float \u043c\u0435\u043d\u044c\u0448\u0435 0,01 \u2014 \u0438\u0437\u043d\u043e\u0441 \u00d72 (\u0448\u0430\u043d\u0441 '+pctStr(fn.w/ws*(.01/(fn.max-fn.min)))+'), \u043c\u0435\u043d\u044c\u0448\u0435 0,001 \u2014 \u00d75 (\u0448\u0430\u043d\u0441 '+pctStr(fn.w/ws*(.001/(fn.max-fn.min)))+').</p>'+
    sec('\u0428\u0440\u0438\u0444\u0442')+'<div class="group">'+fr+'</div>'+
    sec('\u041e\u0441\u043e\u0431\u044b\u0435 \u043f\u0430\u0442\u0442\u0435\u0440\u043d\u044b')+'<div class="group">'+pats+ovPats+'</div><p class="note">\u041f\u0430\u0442\u0442\u0435\u0440\u043d \u2014 \u0447\u0438\u0441\u043b\u043e \u043e\u0442 0 \u0434\u043e 1000.</p>'+
    plate+
    sec('\u041a\u0440\u044b\u043b\u0430\u0442\u044b\u0435 \u0447\u0438\u0441\u043b\u0430')+'<div class="pad" style="display:flex;flex-wrap:wrap;gap:6px">'+wd+'</div><p class="note">\u0420\u0430\u0431\u043e\u0442\u0430\u044e\u0442, \u0433\u0434\u0435 \u043d\u043e\u043c\u0435\u0440 \u0438\u0437 \u0441\u0442\u043e\u043b\u044c\u043a\u0438\u0445 \u0436\u0435 \u0446\u0438\u0444\u0440. 1488, 14, 88, 18 \u043d\u0430\u0434\u0431\u0430\u0432\u043a\u0443 \u043d\u0435 \u043f\u043e\u043b\u0443\u0447\u0430\u044e\u0442.</p>'+
    (wl?sec('\u041a\u0440\u044b\u043b\u0430\u0442\u044b\u0435 \u0431\u0443\u043a\u0432\u044b')+'<div class="pad" style="display:flex;flex-wrap:wrap;gap:6px">'+wl+'</div>':'')+
    (wa?sec('\u041a\u043e\u0434\u044b \u0414\u0443\u0431\u0430\u044f')+'<div class="pad" style="display:flex;flex-wrap:wrap;gap:6px">'+wa+'</div>':'')+
    (ser?sec('\u0411\u043b\u0430\u0442\u043d\u044b\u0435 \u0441\u0435\u0440\u0438\u0438')+'<div class="pad" style="display:flex;flex-wrap:wrap;gap:6px">'+ser+'</div>':'')+
    '<p class="note">\u0412 \u0441\u0440\u0435\u0434\u043d\u0435\u043c \u043a\u0435\u0439\u0441 \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043e\u043a\u043e\u043b\u043e 65% \u0446\u0435\u043d\u044b, \u0441\u043a\u0443\u043f\u0449\u0438\u043a \u043f\u043b\u0430\u0442\u0438\u0442 70% \u043e\u0446\u0435\u043d\u043a\u0438 \u2014 \u0432\u044b\u0433\u043e\u0434\u0430 \u0432 \u0440\u0435\u0434\u043a\u0438\u0445 \u043d\u043e\u043c\u0435\u0440\u0430\u0445 \u0438 \u043f\u0440\u043e\u0434\u0430\u0436\u0435 \u043d\u0430 \u0440\u044b\u043d\u043a\u0435.</p>'+
    '<div class="foot"><button class="btn pri wide" data-act="pickTier" data-t="'+i+'">\u0412\u044b\u0431\u0440\u0430\u0442\u044c \u044d\u0442\u043e\u0442 \u043a\u0435\u0439\u0441</button></div>';
  if(keepTop!=null&&Sheet.cur&&Sheet.cur.el.querySelector('.sb')){const sh=Sheet.cur.el;Sheet.body(body);sh.scrollTop=keepTop;return}
  Sheet.open({title:'\u041a\u0435\u0439\u0441 \u00ab'+t.name+'\u00bb',cls:'tall',lead:t.desc+'. \u0426\u0435\u043d\u0430 '+fmt(t.price)+(rp?' (\u0441 \u0440\u0435\u0433\u0438\u043e\u043d\u043e\u043c '+curReg+' \u2014 '+fmt(rp.price)+')':'')+'.',body});
}
ACT.pickTier=el=>{Sheet.close();curTier=+el.dataset.t;lsSet('nomera2_tier',curTier);renderOpener();renderTiers();Reel.remount();window.scrollTo({top:0,behavior:'smooth'})};
function renderCos(){
  const el=$('cs-cos');if(!el)return;
  // 2.5.3: \u0434\u0432\u0430 \u043a\u0435\u0439\u0441\u0430 \u043d\u0430\u043a\u043b\u0435\u0435\u043a \u2014 \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u0438 \u00ab\u042d\u043c\u043e\u0446\u0438\u0438 \u043b\u0443\u0447\u0448\u0435 \u041f\u041a\u00bb \u0438 \u00ab\u0420\u0432\u0430\u043d\u044b\u0435 \u043f\u0440\u0438\u043d\u0446\u0438\u043f\u044b\u00bb
  const card=(kind,col)=>{
    const sk=kind==='skin';const C=sk?L.SKIN_CASE:L.STK_CASES[col];const fr=sk?S.free.sc:col==='rp'?0:S.free.tc;const a=sk?'skinCase':'stickerCase';const dc=sk?'':' data-c="'+col+'"';
    const rp=col==='rp';
    return'<div class="gc '+(sk?'g-purple':rp?'g-dark2':'g-pink')+'" style="width:min(80vw,310px);height:200px">'+
      (sk?'<span class="art" style="right:8px;top:14px"><canvas id="cs-skinart" width="150" height="92" style="width:150px;height:92px"></canvas></span>':'<span class="art" style="right:10px;top:10px;display:grid;grid-template-columns:repeat(2,40px);gap:2px;align-items:center;justify-items:center">'+(rp?['rp12','rp08','rp10','rp13']:['crown','bolt','gem','flame']).map(k=>'<img src="'+Draw.stickerURL(k,96)+'" width="38" height="38" style="object-fit:contain" alt="">').join('')+'</span>')+
      '<span class="k">'+(rp?'\u0410\u0440\u0445\u0438\u0432\u043d\u0430\u044f \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u044f':'\u00ab\u042d\u043c\u043e\u0446\u0438\u0438 \u043b\u0443\u0447\u0448\u0435 \u041f\u041a\u00bb')+'</span><span class="t">'+(sk?'\u041a\u0435\u0439\u0441 \u0441\u043e \u0441\u043a\u0438\u043d\u0430\u043c\u0438':rp?'\u0420\u0432\u0430\u043d\u044b\u0435 \u043f\u0440\u0438\u043d\u0446\u0438\u043f\u044b':'\u041a\u0435\u0439\u0441 \u0441 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430\u043c\u0438')+'</span><span class="s">'+(sk?'\u0427\u0435\u0442\u044b\u0440\u0435 \u0440\u0435\u0434\u043a\u043e\u0441\u0442\u0438, \u043e\u0442 \u043e\u0431\u044b\u0447\u043d\u044b\u0445 \u0434\u043e \u044d\u043f\u0438\u0447\u0435\u0441\u043a\u0438\u0445':rp?'15 \u043d\u0430\u043a\u043b\u0435\u0435\u043a, \u0434\u043e \u043c\u0438\u0444\u0438\u0447\u0435\u0441\u043a\u043e\u0439 \u0438 \u043b\u0435\u0433\u0435\u043d\u0434\u0430\u0440\u043d\u043e\u0439':'\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 \u0441 \u043f\u043e\u0434\u043f\u0438\u0441\u044f\u043c\u0438, \u0434\u043e \u043b\u0435\u0433\u0435\u043d\u0434\u0430\u0440\u043d\u043e\u0439')+'</span>'+
      '<span class="act" style="flex-wrap:wrap">'+(fr>0?'<button class="pill on-card" data-act="'+a+'" data-m="free"'+dc+'>\u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \u00d7'+fr+'</button>':'<button class="pill on-card" data-act="'+a+'" data-m="coin"'+dc+'>'+COIN(C.price)+'</button>')+'<button class="pill on-card" data-act="cosOdds" data-k="'+kind+'"'+dc+' style="background:transparent">\u0428\u0430\u043d\u0441\u044b</button></span></div>';
  };
  const prevSl=(el.querySelector('.shelf')||{}).scrollLeft||0;
  el.innerHTML=secH('\u0421\u043a\u0438\u043d\u044b \u0438 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438')+'<div class="shelf">'+card('sticker','rp')+card('skin')+card('sticker','emo')+'</div>';
  // 2.2: \u043f\u043e\u0441\u043b\u0435 \u043e\u0442\u043a\u0440\u044b\u0442\u0438\u044f \u043a\u0435\u0439\u0441\u0430 \u043f\u043e\u043b\u043a\u0430 \u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u043d\u0430 \u0442\u043e\u043c \u0436\u0435 \u043a\u0435\u0439\u0441\u0435
  const shf=el.querySelector('.shelf');if(shf&&prevSl)shf.scrollLeft=prevSl;
  const cv=$('cs-skinart');if(cv)Draw.preview(cv,'car',{skin:'car:sport',c1:'white',c2:'purple',wh:'chrome',kit:'spoiler'},{floor:false,k:.95});
}
ACT.cosOdds=el=>{
  const sk=el.dataset.k==='skin';const col=L.STK_CASES[el.dataset.c]?el.dataset.c:'emo';const odds=sk?L.skinOdds():L.stickerOdds(col);const R=sk?L.SKIN_R:L.STK_R;const D=sk?SKINS:STICKERS;const C=sk?L.SKIN_CASE:L.STK_CASES[col];
  const ev=odds.reduce((s,o)=>s+o.p*D[o.v].v,0);
  Sheet.open({title:sk?'\u041a\u0435\u0439\u0441 \u0441\u043e \u0441\u043a\u0438\u043d\u0430\u043c\u0438':'\u041a\u0435\u0439\u0441 \u00ab'+L.COLLECTIONS[col].n+'\u00bb',lead:'\u0426\u0435\u043d\u0430 '+fmt(C.price)+'. \u0421\u0440\u0435\u0434\u043d\u044f\u044f \u0446\u0435\u043d\u043d\u043e\u0441\u0442\u044c \u0432\u044b\u043f\u0430\u0434\u0435\u043d\u0438\u044f '+fmt(Math.round(ev))+'.',body:
    '<div class="group">'+odds.sort((a,b)=>a.p-b.p||D[b.v].v-D[a.v].v).map(o=>{const d=D[o.v];return'<div class="li noic">'+(sk?'':'<img src="'+Draw.stickerURL(o.v,96)+'" width="40" height="40" style="object-fit:contain;margin-right:10px;flex:none" alt="">')+'<span class="lt"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:'+R[d.r].c+';margin-right:8px"></span>'+esc(d.n)+(sk?' <span class="muted">'+(o.v.startsWith('car')?'\u043c\u0430\u0448\u0438\u043d\u0430':'\u043f\u0438\u0442\u0431\u0430\u0439\u043a')+'</span>':'')+'<br><span class="muted" style="font-size:13px">'+R[d.r].n+' \u00b7 \u0446\u0435\u043d\u043d\u043e\u0441\u0442\u044c '+fmt(d.v)+'</span></span><span class="lv num">'+pctStr(o.p)+'</span></div>'}).join('')+'</div>'+
    '<p class="note">\u0421\u043a\u0443\u043f\u0449\u0438\u043a \u043f\u043b\u0430\u0442\u0438\u0442 70% \u0446\u0435\u043d\u043d\u043e\u0441\u0442\u0438, \u043d\u0430 \u0440\u044b\u043d\u043a\u0435 \u0446\u0435\u043d\u0443 \u043d\u0430\u0437\u043d\u0430\u0447\u0430\u0435\u0442\u0435 \u0432\u044b.</p>'});
};
function renderMine(){
  const el=$('cs-mine');if(!el)return;
  const prevSl=(el.querySelector('.shelf')||{}).scrollLeft||0;
  const list=S.box.slice().sort((a,b)=>b.t-a.t).slice(0,12);
  const fp=S.free.p.map((n,i)=>n>0?'<span class="badge" style="background:var(--green);color:#fff">'+esc(TIERS[i].name)+' \u00d7'+n+'</span>':'').join('')+(S.free.sc?'<span class="badge" style="background:var(--purple);color:#fff">\u0421\u043a\u0438\u043d\u044b \u00d7'+S.free.sc+'</span>':'')+(S.free.tc?'<span class="badge" style="background:var(--pink);color:#fff">\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 \u00d7'+S.free.tc+'</span>':'');
  el.innerHTML=(fp?secH('\u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0435 \u043a\u0435\u0439\u0441\u044b')+'<div class="pad" style="display:flex;gap:6px;flex-wrap:wrap">'+fp+'</div><p class="note">\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043a\u0435\u0439\u0441 \u0432\u044b\u0448\u0435 \u0438 \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e\u00bb.</p>':'')+
    secH('\u041c\u043e\u0438 \u043d\u043e\u043c\u0435\u0440\u0430','inventory')+(list.length?'<div class="shelf">'+list.map(it=>'<button class="mat" data-act="insp" data-id="'+it.id+'" style="width:190px;display:grid;gap:8px;padding:12px;text-align:left;background:var(--card)">'+plateHTML(it)+'<span style="display:grid;gap:6px;justify-items:start;font:600 15px var(--f-ui)"><span style="white-space:nowrap">'+COIN(it.price)+'</span><span class="matb" style="'+mc(it)+';height:20px;font-size:11px">'+matOf(it).n+'</span></span></button>').join('')+'</div><p class="note">\u0412\u0441\u0435\u0433\u043e '+S.box.length+' \u0438\u0437 '+L.BOX_CAP+' \u043d\u0430 \u0441\u0443\u043c\u043c\u0443 '+fmt(L.worth(S))+'</p>':'<div class="empty">\u0417\u0434\u0435\u0441\u044c \u043f\u043e\u044f\u0432\u044f\u0442\u0441\u044f \u043d\u043e\u043c\u0435\u0440\u0430 \u0438\u0437 \u043a\u0435\u0439\u0441\u043e\u0432</div>');
  const shf=el.querySelector('.shelf');if(shf&&prevSl)shf.scrollLeft=prevSl;
}
RENDER.shopFeed=()=>{
  const el=$('cs-feed');if(!el)return;
  const f=(Net.feed||[]).slice(0,12);
  if(!f.length){el.innerHTML='';return}
  el.innerHTML=secH('\u0421\u0435\u0439\u0447\u0430\u0441 \u0432\u044b\u0431\u0438\u0432\u0430\u044e\u0442')+'<div class="rows">'+f.map(feedRow).join('')+'</div>';
  hydrateSkins(el);
};
function feedRow(x){
  let what='',vis='',val='';const p=x.cur==='gold'?x.p*50:x.p;
  if(x.k==='drop'||x.k==='up'){vis=plateHTML(x.it);what=(x.k==='up'?'\u0430\u043f\u0433\u0440\u0435\u0439\u0434, ':'')+matOf(x.it).n.toLowerCase();val=COIN(p)}
  else if(x.k==='sale'){if(x.kind==='plate'||!x.kind){vis=plateHTML(x.it||{pl:x.pl});what='\u043a\u0443\u043f\u0438\u043b \u0443 '+esc(x.s)}else{vis=x.kind==='sticker'?'<img src="'+Draw.stickerURL(x.it.v,64)+'" width="44" height="44" alt="">':'<canvas data-skin="'+esc(x.it.v)+'" style="width:52px;height:34px"></canvas>';what='\u043a\u0443\u043f\u0438\u043b '+(x.kind==='skin'?'\u0441\u043a\u0438\u043d':'\u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0443')+' \u0443 '+esc(x.s)}val=x.cur==='blat'?BLAT(p):COIN(p)}
  else if(x.k==='run'){vis='<span class="ico" style="background:'+(x.g==='stunt'?'var(--blue)':'var(--orange)')+'">'+ic(x.g==='stunt'?'bike':'car')+'</span>';what='\u0440\u0435\u043a\u043e\u0440\u0434 \u0432 '+(x.g==='stunt'?'\u0421\u0442\u0430\u043d\u0442\u0435':'Rider');val=fmtN(x.sc)+' \u043e\u0447\u043a\u043e\u0432'}
  else if(x.k==='trk'){vis='<span class="ico" style="background:var(--accent);color:var(--on-accent)">'+ic('flag')+'</span>';what='\u0440\u0435\u043a\u043e\u0440\u0434 \u0442\u0440\u0430\u0441\u0441\u044b'+(x.rd&&L.TRK_ROADS[x.rd]?' \u00b7 '+L.TRK_ROADS[x.rd].n:'');val=L.fmtMs(x.ms)}
  else if(x.k==='skin'||x.k==='sticker'){vis='<span class="ico" style="background:var(--purple)">'+ic(x.k==='skin'?'car':'sticker')+'</span>';what='\u0432\u044b\u0431\u0438\u043b '+(x.k==='skin'?'\u0441\u043a\u0438\u043d \u00ab'+esc((SKINS[x.v]||{}).n||'')+'\u00bb':'\u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0443 \u00ab'+esc((STICKERS[x.v]||{}).n||'')+'\u00bb')}
  const plateVis=x.k==='drop'||x.k==='up'||(x.k==='sale'&&(x.kind==='plate'||!x.kind));
  return'<button class="row" data-act="profile" data-uid="'+esc(x.u||'')+'">'+(plateVis?'<div style="width:104px;flex:none">'+vis+'</div>':vis.startsWith('<span')?vis:'<span class="ico" style="background:var(--card2)">'+vis+'</span>')+
    '<div class="mid"><div class="tt">'+esc(x.n||'\u0418\u0433\u0440\u043e\u043a')+'</div><div class="ss" style="white-space:nowrap">'+what+'</div><div class="ey">'+ago(x.t)+'</div></div><div class="end"><span class="val">'+val+'</span></div></button>';
}

/* ---------- \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f \u0441 \u043d\u043e\u043c\u0435\u0440\u043e\u043c ---------- */
const boxItem=el=>S.box.find(b=>b.id===+el.dataset.id);
ACT.insp=el=>{
  const it=boxItem(el);if(!it)return;
  const mounted=S.veh.car.plate===it.id?'car':S.veh.bike.plate===it.id?'bike':'';const shown=S.show.includes(it.id);
  inspect(it,{actions:
    '<div class="rowf"><button class="btn md" data-act="quick" data-id="'+it.id+'" data-close="1">\u0421\u043a\u0443\u043f\u0449\u0438\u043a\u0443 \u00b7 '+fmtN(L.buyback(it))+'</button><button class="btn md" data-act="sell" data-id="'+it.id+'" data-k="plate">\u041d\u0430 \u0440\u044b\u043d\u043e\u043a</button></div>'+
    '<div class="rowf"><button class="btn md" data-act="mount" data-id="'+it.id+'" data-v="car">'+ic('car')+(mounted==='car'?'\u0421\u043d\u044f\u0442\u044c':'\u041d\u0430 \u043c\u0430\u0448\u0438\u043d\u0443')+'</button><button class="btn md" data-act="mount" data-id="'+it.id+'" data-v="bike">'+ic('bike')+(mounted==='bike'?'\u0421\u043d\u044f\u0442\u044c':'\u041d\u0430 \u043f\u0438\u0442\u0431\u0430\u0439\u043a')+'</button></div>'+
    '<div class="rowf"><button class="btn md" data-act="showTog" data-id="'+it.id+'">'+ic('star')+(shown?'\u0423\u0431\u0440\u0430\u0442\u044c \u0441 \u0432\u0438\u0442\u0440\u0438\u043d\u044b':'\u041d\u0430 \u0432\u0438\u0442\u0440\u0438\u043d\u0443')+'</button><button class="btn md" data-act="upWith" data-id="'+it.id+'">'+ic('up')+'\u0410\u043f\u0433\u0440\u0435\u0439\u0434</button></div>'+
    '<button class="btn md wide" data-act="pin" data-id="'+it.id+'" data-close="1">'+ic('pin')+(it.pin?'\u041e\u0442\u043a\u0440\u0435\u043f\u0438\u0442\u044c':'\u0417\u0430\u043a\u0440\u0435\u043f\u0438\u0442\u044c, \u0447\u0442\u043e\u0431\u044b \u043d\u0435 \u043f\u0440\u043e\u0434\u0430\u0442\u044c \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u043e')+'</button>'});
};
ACT.pin=el=>{run('pin',{id:+el.dataset.id},{quiet:true});if(el.dataset.close)Sheet.close();Haptic.tap()};
ACT.quick=el=>{
  const it=boxItem(el);if(!it)return;
  if(it.pin){toast('\u041d\u043e\u043c\u0435\u0440 \u0437\u0430\u043a\u0440\u0435\u043f\u043b\u0451\u043d. \u041e\u0442\u043a\u0440\u0435\u043f\u0438\u0442\u0435, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u043e\u0434\u0430\u0442\u044c','err');return}
  const pay=L.buyback(it);
  dealSheet({title:'\u041f\u0440\u043e\u0434\u0430\u0442\u044c \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0443?',top:'<div class="pad" style="margin-bottom:10px">'+plateHTML(it)+'</div>',rows:[['\u041e\u0446\u0435\u043d\u043a\u0430',fmt(it.price)],['\u0421\u043a\u0443\u043f\u0449\u0438\u043a \u043f\u043b\u0430\u0442\u0438\u0442 70%','+'+fmt(pay),'var(--green)']],note:'\u041d\u0430 \u0440\u044b\u043d\u043a\u0435 \u043c\u043e\u0436\u043d\u043e \u0432\u044b\u0440\u0443\u0447\u0438\u0442\u044c \u0431\u043e\u043b\u044c\u0448\u0435, \u043d\u043e \u043f\u0440\u0438\u0434\u0451\u0442\u0441\u044f \u0436\u0434\u0430\u0442\u044c \u043f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044f.',ok:'\u041f\u0440\u043e\u0434\u0430\u0442\u044c \u0437\u0430 '+fmt(pay),
    go:b=>run('quick',{id:it.id},{btn:b,key:'quick'+it.id,ok:()=>{Snd.coin();Sheet.close();if(lastDrop&&lastDrop.id===it.id)lastDrop=null}})});
};
ACT.mount=el=>{const id=+el.dataset.id,v=el.dataset.v;const cur=S.veh[v].plate===id;run('vset',{v,f:'plate',val:cur?0:id},{quiet:true,ok:()=>{toast(cur?'\u041d\u043e\u043c\u0435\u0440 \u0441\u043d\u044f\u0442':'\u041d\u043e\u043c\u0435\u0440 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d \u043d\u0430 '+(v==='car'?'\u043c\u0430\u0448\u0438\u043d\u0443':'\u043f\u0438\u0442\u0431\u0430\u0439\u043a'));Sheet.close()}})};
ACT.showTog=el=>{const id=+el.dataset.id;let l=S.show.slice();if(l.includes(id))l=l.filter(x=>x!==id);else{if(l.length>=3){toast('\u041d\u0430 \u0432\u0438\u0442\u0440\u0438\u043d\u0435 \u0434\u043e \u0442\u0440\u0451\u0445 \u043d\u043e\u043c\u0435\u0440\u043e\u0432. \u0423\u0431\u0435\u0440\u0438\u0442\u0435 \u043e\u0434\u0438\u043d \u0432 \u00ab\u0410\u043a\u043a\u0430\u0443\u043d\u0442\u0435\u00bb','err');return}l.push(id)}run('showSet',{ids:l},{quiet:true,ok:()=>{toast(l.includes(id)?'\u041d\u043e\u043c\u0435\u0440 \u043d\u0430 \u0432\u0438\u0442\u0440\u0438\u043d\u0435 \u0432 \u043f\u0440\u043e\u0444\u0438\u043b\u0435':'\u0423\u0431\u0440\u0430\u043d \u0441 \u0432\u0438\u0442\u0440\u0438\u043d\u044b');Sheet.close()}})};
ACT.skinCase=el=>openCos('skinCase',el.dataset.m,el);
ACT.stickerCase=el=>openCos('stickerCase',el.dataset.m,el,el.dataset.c);
async function openCos(a,m,btn,col){
  col=L.STK_CASES[col]?col:'emo';
  const C=a==='skinCase'?L.SKIN_CASE:L.STK_CASES[col];
  if(m==='coin'&&S.bal<C.price){toast('\u041d\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 '+fmt(C.price-S.bal),'err');return}
  if(m==='key'&&S.keys<C.keys){toast('\u041d\u0443\u0436\u043d\u043e '+keyN(C.keys),'err');return}
  if(CosReel.busy())return;
  // 2.2: \u043a\u0430\u043a \u0443 \u043d\u043e\u043c\u0435\u0440\u043d\u044b\u0445 \u043a\u0435\u0439\u0441\u043e\u0432 \u2014 \u043b\u0435\u043d\u0442\u0430 \u043d\u0430\u0447\u0438\u043d\u0430\u0435\u0442 \u043a\u0440\u0443\u0442\u0438\u0442\u044c\u0441\u044f \u0441\u0440\u0430\u0437\u0443, \u0432\u044b\u0438\u0433\u0440\u044b\u0448 \u043f\u043e\u0434\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u0442\u0441\u044f, \u043a\u043e\u0433\u0434\u0430 \u043e\u0442\u0432\u0435\u0442\u0438\u0442 \u0441\u0435\u0440\u0432\u0435\u0440
  const R=CosReel.open(a==='skinCase'?'skin':'sticker',col);
  const r=await run(a,{free:m==='free',key:m==='key',c:col},{btn,quiet:true});
  if(!r||!r.inv){R.abort();return}
  R.land(r.inv);
}
function invLook(x){const s=SKINS[x.v],t=STICKERS[x.v];return s?{n:s.n,r:L.SKIN_R[s.r],v:s.v,kind:x.v.startsWith('car')?'car':'bike'}:{n:t.n,r:L.STK_R[t.r],v:t.v,kind:'sticker'}}
function invPreview(x,w,h){
  const lk=invLook(x);
  if(lk.kind==='sticker')return'<img src="'+Draw.stickerURL(x.v,128)+'" width="'+Math.min(w,h)+'" height="'+Math.min(w,h)+'" alt="">';
  return'<canvas data-skin="'+esc(x.v)+'" style="width:'+w+'px;height:'+h+'px"></canvas>';
}
function hydrateSkins(root){qsa('canvas[data-skin]',root).forEach(cv=>{const v=cv.dataset.skin;const k=v.startsWith('car')?'car':'bike';const V=S.veh[k];Draw.preview(cv,k,{skin:v,c1:cv.dataset.c1||V.c1,c2:cv.dataset.c2||V.c2,wh:V.wh,kit:'none'},{floor:false})})}
const CosReel=(()=>{
  const W=150,GAP=10,STEP=W+GAP,PAD=10;
  let st=null;
  function tileHTML(v,kind){
    const d=kind==='sticker'?STICKERS[v]:SKINS[v];const R=(kind==='sticker'?L.STK_R:L.SKIN_R)[d.r];
    return'<div class="ri" style="--mc:'+R.c+'">'+(kind==='sticker'?'<img src="'+Draw.stickerURL(v,128)+'" width="88" height="88" alt="">':'<canvas data-skin="'+esc(v)+'" style="width:128px;height:82px"></canvas>')+'</div>';
  }
  function open(kind,col){
    const odds=(kind==='sticker'?L.stickerOdds(col):L.skinOdds());const tot=odds.reduce((s,o)=>s+o.p,0);
    const rnd=()=>{let r=Math.random()*tot;for(const o of odds){r-=o.p;if(r<0)return o.v}return odds[odds.length-1].v};
    const sh=Sheet.open({title:kind==='sticker'?'\u041a\u0435\u0439\u0441 \u00ab'+L.COLLECTIONS[col||'emo'].n+'\u00bb':'\u041a\u0435\u0439\u0441 \u0441\u043e \u0441\u043a\u0438\u043d\u0430\u043c\u0438',body:
      '<div class="reel cos" id="cos-reel"><div class="strip"></div><div class="fade l"></div><div class="fade r"></div><div class="mark"></div></div>'+
      '<div id="cos-res" style="opacity:0;transition:opacity .4s;display:grid;gap:8px;justify-items:center;text-align:center;padding:16px var(--g) 0;min-height:110px"></div>'+
      '<div class="foot" id="cos-acts" style="opacity:0;transition:opacity .4s"></div>',
      onClose:()=>{if(st&&st.sh===sh){st.dead=true;cancelAnimationFrame(st.raf);st=null}}});
    const box=sh.querySelector('#cos-reel'),strip=box.querySelector('.strip');
    const me={sh,box,strip,kind,rnd,n:0,x:0,v:0,phase:'spin',t0:0,x0:0,D:0,T:0,last:performance.now(),lastIdx:-1,lastTick:0,raf:0,dead:false,win:null,started:performance.now()};
    st=me;
    const fill=k=>{let h='';for(let i=0;i<k;i++)h+=tileHTML(rnd(),kind);strip.insertAdjacentHTML('beforeend',h);me.n+=k;if(kind!=='sticker')hydrateSkins(strip)};
    me.fill=fill;fill(30);
    const cw=()=>box.clientWidth||360;
    me.idxAt=px=>Math.floor((px+cw()/2-PAD)/STEP);me.cw=cw;
    me.x=PAD+4*STEP+W/2-cw()/2;
    const loop=ts=>{
      if(me.dead)return;me.raf=requestAnimationFrame(loop);
      const dt=Math.min(.05,(ts-me.last)/1000);me.last=ts;
      if(me.phase==='spin'){me.v=Math.min(2200,me.v+4400*dt);me.x+=me.v*dt;if(me.idxAt(me.x)+14>me.n)fill(20)}
      else if(me.phase==='stop'){const t=Math.min(1,(ts-me.t0)/1000/me.T);me.x=me.x0+me.D*(1-Math.pow(1-t,3));if(t>=1){me.phase='done';strip.style.transform='translate3d('+(-me.x).toFixed(1)+'px,0,0)';reveal(me);return}}
      strip.style.transform='translate3d('+(-me.x).toFixed(1)+'px,0,0)';
      const i=me.idxAt(me.x);if(i!==me.lastIdx){me.lastIdx=i;if(ts-me.lastTick>45){me.lastTick=ts;Snd.tick();Haptic.tick()}}
    };
    me.raf=requestAnimationFrame(loop);
    return{
      abort(){if(st===me){me.dead=true;cancelAnimationFrame(me.raf);st=null;Sheet.close()}},
      land(x){
        if(me.dead)return;me.win=x;
        // \u043a\u0440\u0443\u0442\u0438\u043c \u043d\u0435 \u043c\u0435\u043d\u044c\u0448\u0435 0,6 \u0441, \u043f\u043e\u0442\u043e\u043c \u043f\u043b\u0430\u0432\u043d\u043e \u0442\u043e\u0440\u043c\u043e\u0437\u0438\u043c \u0440\u043e\u0432\u043d\u043e \u043d\u0430 \u0432\u044b\u0438\u0433\u0440\u044b\u0448\u0435
        const go=()=>{
          if(me.dead)return;
          const v=Math.max(600,me.v),T=3.6;let k=me.idxAt(me.x+v*T/3);if(k<me.idxAt(me.x)+10)k=me.idxAt(me.x)+10;
          while(me.n<=k+4)me.fill(10);
          const el=strip.children[k];if(el){el.outerHTML=tileHTML(x.v,kind);if(kind!=='sticker')hydrateSkins(strip)}
          const target=PAD+k*STEP+W/2-cw()/2+(Math.random()-.5)*W*.6;
          me.x0=me.x;me.D=target-me.x;me.T=Math.max(1.2,3*me.D/v);me.t0=performance.now();me.phase='stop';
        };
        const wait=Math.max(0,600-(performance.now()-me.started));setTimeout(go,wait);
      }
    };
  }
  function reveal(me){
    const x=me.win,lk=invLook(x);if(st===me)st=null;
    const res=me.sh.querySelector('#cos-res'),acts=me.sh.querySelector('#cos-acts');if(!res)return;
    res.innerHTML='<span class="matb" style="--mc:'+lk.r.c+'">'+lk.r.n+'</span><div style="font:700 26px var(--f-ui)">'+esc(lk.n)+'</div><div class="muted">'+(lk.kind==='sticker'?'\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0430':lk.kind==='car'?'\u0421\u043a\u0438\u043d \u043c\u0430\u0448\u0438\u043d\u044b':'\u0421\u043a\u0438\u043d \u043f\u0438\u0442\u0431\u0430\u0439\u043a\u0430')+' \u00b7 \u0446\u0435\u043d\u043d\u043e\u0441\u0442\u044c '+fmt(lk.v)+'</div>';
    acts.innerHTML=(lk.kind==='sticker'?'<button class="btn pri wide" data-act="garage" data-v="car">\u041d\u0430\u043a\u043b\u0435\u0438\u0442\u044c \u0432 \u0433\u0430\u0440\u0430\u0436\u0435</button>':'<button class="btn pri wide" data-act="equip" data-id="'+x.id+'">\u041f\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u043d\u0430 '+(lk.kind==='car'?'\u043c\u0430\u0448\u0438\u043d\u0443':'\u043f\u0438\u0442\u0431\u0430\u0439\u043a')+'</button>')+'<button class="btn wide" data-act="sheetx">\u0413\u043e\u0442\u043e\u0432\u043e</button>';
    res.style.opacity=1;acts.style.opacity=1;
    const top=lk.r===L.SKIN_R[3]||lk.r===L.STK_R[3];Snd.win(top?4:2);Haptic.ok();
  }
  return{open,busy:()=>!!st};
})();
ACT.equip=el=>{const x=S.inv.find(i=>i.id===+el.dataset.id);if(!x)return;const v=x.v.startsWith('car')?'car':'bike';run('vset',{v,f:'skin',val:x.v,id:x.id},{quiet:true,ok:()=>{Sheet.close();toast('\u0421\u043a\u0438\u043d \u00ab'+SKINS[x.v].n+'\u00bb \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d')}})};

/* ================= \u0438\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c: \u043d\u043e\u043c\u0435\u0440\u0430, \u0441\u043a\u0438\u043d\u044b, \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 ================= */
let invT=lsGet('nomera21_invt')||'plate';if(!['plate','skin','sticker'].includes(invT))invT='plate';
let pF={c:'all',m:-1,sort:'price'},sF='all';
ACT.inventory=el=>{if(el&&el.dataset&&el.dataset.t)invT=el.dataset.t;Sheet.close();if(Page.is('inv'))return Page.renderTop();Page.push('inv','\u0418\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c',renderInv)};
ACT.plates=()=>{invT='plate';ACT.inventory()};
function renderInv(el){
  const nS=S.inv.filter(x=>x.k==='skin').length,nT=S.inv.length-nS;
  let body='';
  if(invT==='plate')body=invPlates();else if(invT==='skin')body=invSkins();else body=invStickers();
  el.innerHTML='<p class="lead">\u041d\u043e\u043c\u0435\u0440\u0430: '+S.box.length+' \u0438\u0437 '+L.BOX_CAP+' \u043d\u0430 '+fmt(L.worth(S))+' \u00b7 \u0441\u043a\u0438\u043d\u044b \u0438 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438: '+S.inv.length+' \u0438\u0437 '+L.INV_CAP+'</p>'+
    '<div class="pad" style="margin-bottom:10px"><div class="segbox big">'+[['plate','\u041d\u043e\u043c\u0435\u0440\u0430',S.box.length],['skin','\u0421\u043a\u0438\u043d\u044b',nS],['sticker','\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0438',nT]].map(s=>'<button class="'+(invT===s[0]?'on':'')+'" data-act="invTab" data-t="'+s[0]+'">'+s[1]+' <span class="muted">'+s[2]+'</span></button>').join('')+'</div></div>'+body;
  hydrateSkins(el);
}
ACT.invTab=el=>{invT=el.dataset.t;lsSet('nomera21_invt',invT);Haptic.tick();Page.renderTop()};
function invPlates(){
  let list=S.box.slice();
  if(pF.c!=='all')list=list.filter(x=>x.pl.c===pF.c);
  if(pF.m>=0)list=list.filter(x=>x.m===pF.m);
  const so={price:(a,b)=>b.price-a.price,cheap:(a,b)=>a.price-b.price,new:(a,b)=>b.t-a.t,float:(a,b)=>a.f-b.f}[pF.sort];list.sort(so);
  const cs=['all'].concat(COUNTRIES.concat(['sp']).filter(c=>S.box.some(x=>x.pl.c===c)));
  return'<div class="seg">'+cs.map(c=>'<button class="'+(pF.c===c?'on':'')+'" data-act="pfc" data-c="'+c+'">'+(c==='all'?'\u0412\u0441\u0435':c==='sp'?'\u041e\u0441\u043e\u0431\u044b\u0435':CN_SHORT[c])+'</button>').join('')+'</div>'+
    '<div class="seg"><button class="'+(pF.m<0?'on':'')+'" data-act="pfm" data-m="-1">\u041b\u044e\u0431\u043e\u0439 \u043c\u0430\u0442\u0435\u0440\u0438\u0430\u043b</button>'+MATS.map((m,i)=>'<button class="'+(pF.m===i?'on':'')+'" data-act="pfm" data-m="'+i+'">'+m.n+'</button>').join('')+'</div>'+
    '<div class="pad" style="margin:8px 0 12px"><div class="segbox">'+[['price','\u0414\u043e\u0440\u043e\u0436\u0435'],['cheap','\u0414\u0435\u0448\u0435\u0432\u043b\u0435'],['new','\u041d\u043e\u0432\u044b\u0435'],['float','\u041c\u0435\u043d\u044c\u0448\u0435 \u0438\u0437\u043d\u043e\u0441']].map(s=>'<button class="'+(pF.sort===s[0]?'on':'')+'" data-act="pfs" data-s="'+s[0]+'">'+s[1]+'</button>').join('')+'</div></div>'+
    (list.length?'<div class="grid2">'+list.map(it=>{
      const on=L.plateLocked(S,it.id),sh=S.show.includes(it.id);
      return'<button class="mat" data-act="insp" data-id="'+it.id+'" style="display:grid;gap:8px;padding:12px;text-align:left;background:var(--card);position:relative">'+plateHTML(it)+
      '<span style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span style="font:600 15px var(--f-ui)">'+COIN(it.price)+'</span><span style="display:flex;gap:4px;color:var(--accent)">'+(it.pin?'<span style="width:16px;height:16px">'+ic('pin')+'</span>':'')+(sh?'<span style="width:16px;height:16px;color:var(--yellow)">'+ic('star')+'</span>':'')+'</span></span>'+
      '<span style="display:flex;gap:4px;flex-wrap:wrap"><span class="matb" style="'+mc(it)+';height:20px;font-size:11px">'+matOf(it).n+'</span><span class="badge" style="height:20px;font-size:11px">'+appraise(it).wear.k+'</span>'+(on?'<span class="badge" style="height:20px;font-size:11px;background:var(--blue);color:#fff">\u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0435</span>':'')+'</span></button>'}).join('')+'</div>':'<div class="empty">\u041d\u0435\u0442 \u043d\u043e\u043c\u0435\u0440\u043e\u0432 \u0441 \u0442\u0430\u043a\u0438\u043c\u0438 \u0444\u0438\u043b\u044c\u0442\u0440\u0430\u043c\u0438<button class="pill" data-act="tab" data-id="shop">\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043a\u0435\u0439\u0441</button></div>')+
    '<div class="sec">\u0421\u0434\u0430\u0442\u044c \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0443</div><div class="group">'+
      '<button class="li" data-act="bulk" data-k="paper"><span class="lic" style="background:var(--card3)">'+ic('trash')+'</span><span class="lt">\u0412\u0441\u0435 \u0431\u0443\u043c\u0430\u0436\u043d\u044b\u0435</span>'+ic('chev','chev')+'</button>'+
      '<button class="li" data-act="bulk" data-k="cheap"><span class="lic" style="background:var(--orange)">'+ic('tag')+'</span><span class="lt">\u0414\u0435\u0448\u0435\u0432\u043b\u0435 1 000 \u043c\u043e\u043d\u0435\u0442</span>'+ic('chev','chev')+'</button>'+
      '<button class="li" data-act="bulk" data-k="all"><span class="lic" style="background:var(--red)">'+ic('trash')+'</span><span class="lt">\u0412\u0441\u0435 \u043d\u0435\u0437\u0430\u043a\u0440\u0435\u043f\u043b\u0451\u043d\u043d\u044b\u0435</span>'+ic('chev','chev')+'</button></div>'+
    '<p class="note">\u0417\u0430\u043a\u0440\u0435\u043f\u043b\u0451\u043d\u043d\u044b\u0435 \u0438 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044b\u0435 \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0443 \u043d\u043e\u043c\u0435\u0440\u0430 \u043d\u0435 \u043f\u0440\u043e\u0434\u0430\u044e\u0442\u0441\u044f. \u0421\u043a\u0443\u043f\u0449\u0438\u043a \u043f\u043b\u0430\u0442\u0438\u0442 '+Math.round(L.BUYBACK*100)+'% \u043e\u0446\u0435\u043d\u043a\u0438.</p>';
}
ACT.pfc=el=>{pF.c=el.dataset.c;Page.renderTop()};
ACT.pfm=el=>{pF.m=+el.dataset.m;Page.renderTop()};
ACT.pfs=el=>{pF.sort=el.dataset.s;Page.renderTop()};
ACT.bulk=el=>{
  const k=el.dataset.k;const l=S.box.filter(x=>!x.pin&&!L.plateLocked(S,x.id)&&(k==='all'||(k==='paper'?x.m===0:x.price<1000)));
  if(!l.length){toast('\u041d\u0435\u0447\u0435\u0433\u043e \u0441\u0434\u0430\u0432\u0430\u0442\u044c');return}
  const sum=l.reduce((s,x)=>s+L.buyback(x),0),val=l.reduce((s,x)=>s+x.price,0);
  dealSheet({title:'\u0421\u0434\u0430\u0442\u044c '+l.length+' \u0448\u0442.?',rows:[['\u041d\u043e\u043c\u0435\u0440\u043e\u0432',String(l.length)],['\u041e\u0446\u0435\u043d\u043a\u0430',fmt(val)],['\u0421\u043a\u0443\u043f\u0449\u0438\u043a \u0437\u0430\u043f\u043b\u0430\u0442\u0438\u0442','+'+fmt(sum),'var(--green)']],ok:'\u0421\u0434\u0430\u0442\u044c \u0437\u0430 '+fmt(sum),go:b=>run('bulk',{k},{btn:b,ok:()=>{Snd.coin();Sheet.close()}})});
};
function invSkins(){
  let list=S.inv.filter(x=>x.k==='skin');if(sF!=='all')list=list.filter(x=>x.v.startsWith(sF));
  list.sort((a,b)=>invLook(b).v-invLook(a).v||b.t-a.t);
  return'<div class="seg">'+[['all','\u0412\u0441\u0435'],['car','\u041c\u0430\u0448\u0438\u043d\u044b'],['bike','\u041f\u0438\u0442\u0431\u0430\u0439\u043a\u0438']].map(s=>'<button class="'+(sF===s[0]?'on':'')+'" data-act="invf" data-f="'+s[0]+'">'+s[1]+'</button>').join('')+'</div><div style="height:10px"></div>'+
    (list.length?'<div class="grid2">'+list.map(invCard).join('')+'</div>':'<div class="empty">\u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u043a\u0435\u0439\u0441 \u0441\u043e \u0441\u043a\u0438\u043d\u0430\u043c\u0438<button class="pill" data-act="tab" data-id="shop">\u0412 \u043c\u0430\u0433\u0430\u0437\u0438\u043d</button></div>');
}
function invStickers(){
  const list=S.inv.filter(x=>x.k==='sticker').sort((a,b)=>invLook(b).v-invLook(a).v||b.t-a.t);
  return list.length?'<div class="grid2">'+list.map(invCard).join('')+'</div>':'<div class="empty">\u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u043a\u0435\u0439\u0441 \u0441 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430\u043c\u0438<button class="pill" data-act="tab" data-id="shop">\u0412 \u043c\u0430\u0433\u0430\u0437\u0438\u043d</button></div>';
}
function invCard(x){
  const lk=invLook(x);const on=x.k==='skin'?L.skinLocked(S,x):!!x.on;
  return'<button class="mat" data-act="invItem" data-id="'+x.id+'" style="display:grid;gap:6px;justify-items:center;padding:12px;background:var(--card);position:relative"><span style="position:absolute;left:12px;right:12px;top:8px;height:3px;border-radius:3px;background:'+lk.r.c+'"></span>'+invPreview(x,140,80)+'<span style="font:600 15px var(--f-ui)">'+esc(lk.n)+(x.serial?' \u2116 '+x.serial+' \u0438\u0437 '+x.stock:'')+'</span><span class="muted" style="font-size:12px">'+lk.r.n+' \u00b7 '+fmtN(lk.v)+'</span>'+(on?'<span class="badge" style="background:var(--blue);color:#fff">'+(x.k==='skin'?'\u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d':'\u043d\u0430\u043a\u043b\u0435\u0435\u043d\u0430')+'</span>':'')+(x.k==='skin'&&L.stkOf(S,x).length?'<span class="badge">\u043d\u0430\u043a\u043b\u0435\u0435\u043a: '+L.stkOf(S,x).length+'</span>':'')+'</button>';
}
ACT.invf=el=>{sF=el.dataset.f;Page.renderTop()};
ACT.invItem=el=>{
  const x=S.inv.find(i=>i.id===+el.dataset.id);if(!x)return;const lk=invLook(x);
  const kind=x.k;const on=kind==='skin'&&L.skinLocked(S,x);const glued=kind==='sticker'&&!!x.on;const locked=L.skinLocked(S,x)||glued;
  const st=kind==='skin'?L.stkOf(S,x):[];const col=L.colOf(kind,x.v);
  const resLock=Math.max(x.lockUntil||0,...st.map(i=>i.lockUntil||0));
  Sheet.open({title:lk.n+(x.serial?' \u2116 '+x.serial+' \u0438\u0437 '+x.stock:''),lead:lk.r.n+' \u00b7 '+(lk.kind==='sticker'?'\u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430':lk.kind==='car'?'\u0441\u043a\u0438\u043d \u043c\u0430\u0448\u0438\u043d\u044b':'\u0441\u043a\u0438\u043d \u043f\u0438\u0442\u0431\u0430\u0439\u043a\u0430')+' \u00b7 \u0446\u0435\u043d\u043d\u043e\u0441\u0442\u044c '+fmt(lk.v)+(col?' \u00b7 \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u044f \u00ab'+L.COLLECTIONS[col].n+'\u00bb':''),body:
    '<div style="display:grid;place-items:center;padding:6px 0 10px">'+invPreview(x,280,160)+'</div>'+
    (st.length?'<div class="pad" style="display:flex;gap:8px;justify-content:center;align-items:center;margin-bottom:8px">'+st.map(i=>'<img src="'+Draw.stickerURL(i.v,96)+'" width="40" height="40" style="object-fit:contain" alt="">').join('')+'<span class="muted" style="font-size:13px">\u043f\u0440\u0438\u043a\u043b\u0435\u0435\u043d\u044b \u2014 \u0443\u0439\u0434\u0443\u0442 \u0432\u043c\u0435\u0441\u0442\u0435 \u0441\u043e \u0441\u043a\u0438\u043d\u043e\u043c</span></div>':'')+
    (resLock>now()?'<p class="note" style="text-align:center;margin-top:0">\u041f\u0435\u0440\u0435\u043f\u0440\u043e\u0434\u0430\u0436\u0430 \u043d\u0430 \u0440\u044b\u043d\u043a\u0435 \u043e\u0442\u043a\u0440\u043e\u0435\u0442\u0441\u044f \u0447\u0435\u0440\u0435\u0437 '+left(resLock-now())+'.</p>':'')+
    (glued?'<p class="note" style="text-align:center;margin-top:0">\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0430 \u043f\u0440\u0438\u043a\u043b\u0435\u0435\u043d\u0430 \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u041f\u0440\u043e\u0434\u0430\u0442\u044c \u0435\u0451 \u043c\u043e\u0436\u043d\u043e \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u043c\u0435\u0441\u0442\u0435 \u0441\u043e \u0441\u043a\u0438\u043d\u043e\u043c. \u0421\u043d\u044f\u0442\u044c \u2014 \u0432 \u0433\u0430\u0440\u0430\u0436\u0435, \u0442\u043e\u0433\u0434\u0430 \u043e\u043d\u0430 \u0438\u0441\u0447\u0435\u0437\u043d\u0435\u0442.</p>':locked?'<p class="note" style="text-align:center;margin-top:0">\u0421\u043a\u0438\u043d \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d. \u0427\u0442\u043e\u0431\u044b \u043f\u0440\u043e\u0434\u0430\u0442\u044c \u0438\u043b\u0438 \u043f\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u0432 \u0430\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440, \u043f\u043e\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0443 \u0434\u0440\u0443\u0433\u043e\u0439.</p>':'')+
    '<div class="foot">'+(kind==='skin'?'<button class="btn pri wide'+(on?' off':'')+'" data-act="equip" data-id="'+x.id+'">'+(on?'\u0423\u0436\u0435 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d':'\u041f\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u043d\u0430 '+(lk.kind==='car'?'\u043c\u0430\u0448\u0438\u043d\u0443':'\u043f\u0438\u0442\u0431\u0430\u0439\u043a'))+'</button>':'<button class="btn pri wide" data-act="garage" data-v="car">'+(glued?'\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0433\u0430\u0440\u0430\u0436':'\u041d\u0430\u043a\u043b\u0435\u0438\u0442\u044c \u0432 \u0433\u0430\u0440\u0430\u0436\u0435')+'</button>')+
    '<div class="rowf"><button class="btn md'+(locked||resLock>now()?' off':'')+'" data-act="sell" data-id="'+x.id+'" data-k="'+kind+'">\u041d\u0430 \u0440\u044b\u043d\u043e\u043a</button><button class="btn md'+(locked?' off':'')+'" data-act="sellInv" data-id="'+x.id+'">\u0421\u043a\u0443\u043f\u0449\u0438\u043a\u0443 \u00b7 '+fmtN(L.invBuyback(x))+'</button></div>'+(kind==='skin'?'<button class="btn md wide'+(locked?' off':'')+'" data-act="upFrom" data-k="inv" data-id="'+x.id+'">'+ic('up')+'\u0410\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440</button>':'')+'</div>'});
  hydrateSkins(Sheet.cur.el);
};
ACT.sellInv=el=>{
  const x=S.inv.find(i=>i.id===+el.dataset.id);if(!x)return;const st=x.k==='skin'?L.stkOf(S,x):[];const pay=L.invBuyback(x)+st.reduce((a,i)=>a+L.invBuyback(i),0);
  dealSheet({title:'\u041f\u0440\u043e\u0434\u0430\u0442\u044c \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0443?',rows:[['\u041f\u0440\u0435\u0434\u043c\u0435\u0442',esc(invLook(x).n)+(st.length?' + \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 ('+st.length+')':'')],['\u0426\u0435\u043d\u043d\u043e\u0441\u0442\u044c',fmt(invLook(x).v+L.stkValue(S,x))],['\u0421\u043a\u0443\u043f\u0449\u0438\u043a \u043f\u043b\u0430\u0442\u0438\u0442 70%','+'+fmt(pay),'var(--green)']],note:[x].concat(st).some(i=>i.k==='sticker'&&L.STICKERS[i.v].bb)?'\u00ab\u0420\u0432\u0430\u043d\u044b\u0435 \u043f\u0440\u0438\u043d\u0446\u0438\u043f\u044b\u00bb \u0441\u043a\u0443\u043f\u0449\u0438\u043a \u0431\u0435\u0440\u0451\u0442 \u043f\u043e \u0441\u0442\u0430\u0440\u043e\u0439 \u0446\u0435\u043d\u0435 \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u0438. \u041d\u0430 \u0440\u044b\u043d\u043a\u0435 \u0438\u0445 \u043c\u043e\u0436\u043d\u043e \u043f\u0440\u043e\u0434\u0430\u0442\u044c \u0434\u043e\u0440\u043e\u0436\u0435':'',ok:'\u041f\u0440\u043e\u0434\u0430\u0442\u044c \u0437\u0430 '+fmt(pay),go:b=>run('sellInv',{id:x.id},{btn:b,ok:()=>{Snd.coin();Sheet.close()}})});
};

const blatText=n=>fmtN(n)+' \u0431\u043b.';
const appraisalBlat=n=>Math.max(1,Math.round(n/200));
const mkFeePct=()=>Number((Net.cfg.guard||{}).fee??5);
const mkFeeOf=v=>Math.ceil(v*mkFeePct()/100);
function mkBoundsOf(kind,x,base){
  const g=Object.assign({low:.5,high:5,rare:20},Net.cfg.guard||{});
  const rare=kind==='plate'&&(x.m>=3||/^[0-9]{1,2}$/.test(x.pl.d));
  return[Math.max(1,Math.ceil(base*g.low)),Math.max(1,Math.floor(base*(rare?g.rare:g.high)))];
}
const dealPctOf=(ask,val)=>val>0?Math.round((1-ask/val)*100):0;
const dealBadge=(ask,val)=>{const d=dealPctOf(ask,val);return d>=5?'<span class="deal">\u043d\u0430 '+d+'% \u0434\u0435\u0448\u0435\u0432\u043b\u0435 \u043e\u0446\u0435\u043d\u043a\u0438</span>':''};

/* ---------- \u0436\u0438\u0432\u044b\u0435 SVG-\u0433\u0440\u0430\u0444\u0438\u043a\u0438 \u0441 \u043e\u0441\u044f\u043c\u0438, \u043f\u043e\u0434\u043f\u0438\u0441\u044f\u043c\u0438 \u0438 \u0432\u0435\u0434\u0435\u043d\u0438\u0435\u043c \u043f\u0430\u043b\u044c\u0446\u0435\u043c ---------- */
const chartReg=new Map();let chartSeq=0;
const MON_SH=['\u044f\u043d\u0432','\u0444\u0435\u0432','\u043c\u0430\u0440','\u0430\u043f\u0440','\u043c\u0430\u044f','\u0438\u044e\u043d','\u0438\u044e\u043b','\u0430\u0432\u0433','\u0441\u0435\u043d','\u043e\u043a\u0442','\u043d\u043e\u044f','\u0434\u0435\u043a'];
function fmtDayShort(iso){
  if(!iso||iso.length<10)return iso||'';
  return(+iso.slice(8,10))+' '+MON_SH[Math.max(0,Math.min(11,(+iso.slice(5,7))-1))];
}
function fmtHourShort(hr){
  if(!hr||hr.length<13)return hr||'';
  return hr.slice(11,13)+':00';
}
function fmtHourFull(hr){
  if(!hr||hr.length<13)return hr||'';
  return fmtDayShort(hr.slice(0,10))+', '+hr.slice(11,13)+':00 \u041c\u0421\u041a';
}
function lineChartHTML(cfg){
  const pts=cfg.pts||[];if(!pts.length)return'';
  const cid='ch'+(++chartSeq);if(chartReg.size>80)chartReg.clear();
  const X0=54,X1=312,PW=X1-X0,Y0=10,Y1=104,PH=Y1-Y0,N=pts.length;
  const ys=pts.map(p=>p.y),has2=!!cfg.c2,y2s=has2?pts.map(p=>p.y2||0):[];
  let yMin=0,yMax=1;
  if(has2){
    yMin=0;yMax=Math.max(1,Math.ceil(Math.max(...ys,...y2s)*1.1));
  }else{
    const mn=Math.min(...ys),mx=Math.max(...ys);
    if(mn===mx){yMin=Math.max(0,Math.floor(mn*.8));yMax=Math.max(yMin+2,Math.ceil(mx*1.2))}
    else{const pad=(mx-mn)*.12;yMin=Math.max(0,Math.floor(mn-pad));yMax=Math.max(yMin+2,Math.ceil(mx+pad))}
  }
  const px=i=>N===1?X0+PW/2:X0+(i/(N-1))*PW;
  const py=v=>Y1-((v-yMin)/Math.max(1,yMax-yMin))*PH;
  const coords1=pts.map((p,i)=>[px(i),py(p.y)]);
  const coords2=has2?pts.map((p,i)=>[px(i),py(p.y2||0)]):null;
  const pathOf=cs=>cs.length===1?'M'+(X0).toFixed(1)+' '+cs[0][1].toFixed(1)+' L'+(X1).toFixed(1)+' '+cs[0][1].toFixed(1):cs.map((c,i)=>(i?'L':'M')+c[0].toFixed(1)+' '+c[1].toFixed(1)).join(' ');
  const p1=pathOf(coords1),p2=coords2?pathOf(coords2):'';
  const area1=coords1.length===1?'M'+X0+' '+coords1[0][1].toFixed(1)+' L'+X1+' '+coords1[0][1].toFixed(1)+' L'+X1+' '+Y1+' L'+X0+' '+Y1+'Z':p1+' L'+coords1[N-1][0].toFixed(1)+' '+Y1+' L'+coords1[0][0].toFixed(1)+' '+Y1+'Z';
  const yf=cfg.yFmt||shortN;
  const yTicks=[[Y0,yMax],[(Y0+Y1)/2,Math.round((yMax+yMin)/2)],[Y1,yMin]];
  const tIdx=N===1?[0]:N<=4?pts.map((_,i)=>i):[0,Math.round((N-1)/3),Math.round((N-1)*2/3),N-1];
  const uniqT=[...new Set(tIdx)];
  chartReg.set(cid,{pts,coords1,coords2,X0,X1,PW,N,defL:cfg.defL,defR:cfg.defR});
  return'<div class="chart-box noswipe" data-cid="'+cid+'">'+
    '<div class="ch-head"><span class="ch-lbl">'+cfg.defL+'</span><span class="ch-val num">'+cfg.defR+'</span></div>'+
    '<svg class="ch-svg" viewBox="0 0 320 130" role="img" aria-label="'+esc(cfg.aria||'\u0413\u0440\u0430\u0444\u0438\u043a')+'">'+
      yTicks.map(([yy,vv])=>'<line x1="'+X0+'" y1="'+yy.toFixed(1)+'" x2="'+X1+'" y2="'+yy.toFixed(1)+'" stroke="var(--sep)" stroke-width=".7" stroke-dasharray="'+(yy===Y1?'none':'3 3')+'"/><text x="'+(X0-6)+'" y="'+(yy+3.5).toFixed(1)+'" font-size="9.5" fill="var(--text2)" text-anchor="end">'+esc(yf(vv))+'</text>').join('')+
      uniqT.map((idx,k)=>{const xx=px(idx),anc=N>1&&(k===0?'start':k===uniqT.length-1?'end':'middle');return'<text x="'+xx.toFixed(1)+'" y="122" font-size="9.5" fill="var(--text2)" text-anchor="'+(anc||'middle')+'">'+esc(pts[idx].xLabel)+'</text>'}).join('')+
      (cfg.fill1?'<path d="'+area1+'" fill="'+cfg.fill1+'"/>':'')+
      '<path d="'+p1+'" fill="none" stroke="'+(cfg.c1||'var(--blue)')+'" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>'+
      (has2?'<path d="'+p2+'" fill="none" stroke="'+cfg.c2+'" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/>':'')+
      (N<=12?coords1.map(c=>'<circle cx="'+c[0].toFixed(1)+'" cy="'+c[1].toFixed(1)+'" r="2.4" fill="'+(cfg.c1||'var(--blue)')+'"/>').join('')+(coords2?coords2.map(c=>'<circle cx="'+c[0].toFixed(1)+'" cy="'+c[1].toFixed(1)+'" r="2.2" fill="'+cfg.c2+'"/>').join(''):''):'')+
      '<line class="ch-cur hidden" x1="'+X0+'" y1="'+Y0+'" x2="'+X0+'" y2="'+Y1+'" stroke="var(--text2)" stroke-width="1" stroke-dasharray="2 2"/>'+
      '<circle class="ch-d1 hidden" cx="'+X0+'" cy="'+Y0+'" r="4.3" fill="'+(cfg.c1||'var(--blue)')+'" stroke="var(--card)" stroke-width="1.8"/>'+
      (has2?'<circle class="ch-d2 hidden" cx="'+X0+'" cy="'+Y0+'" r="4.3" fill="'+cfg.c2+'" stroke="var(--card)" stroke-width="1.8"/>':'')+
    '</svg>'+
    (cfg.legend?'<div class="ch-leg">'+cfg.legend+'</div>':'')+
    (cfg.foot?'<div class="ch-foot">'+cfg.foot+'</div>':'')+
  '</div>';
}
function bindCharts(root){
  qsa('.chart-box[data-cid]',root||document).forEach(box=>{
    if(box.dataset.bound)return;box.dataset.bound='1';
    const d=chartReg.get(box.dataset.cid);if(!d)return;
    const svg=box.querySelector('.ch-svg'),lbl=box.querySelector('.ch-lbl'),valEl=box.querySelector('.ch-val');
    const cur=box.querySelector('.ch-cur'),d1=box.querySelector('.ch-d1'),d2=box.querySelector('.ch-d2');
    let last=-1,active=false;
    const showAt=clientX=>{
      const r=svg.getBoundingClientRect();if(!(r.width>0))return;
      const rx=((clientX-r.left)/r.width)*320;
      const idx=d.N===1?0:Math.max(0,Math.min(d.N-1,Math.round(((rx-d.X0)/d.PW)*(d.N-1))));
      const pt=d.pts[idx],c1=d.coords1[idx],c2=d.coords2&&d.coords2[idx];
      lbl.textContent=pt.tipL;valEl.innerHTML=pt.tipR;
      cur.setAttribute('x1',c1[0].toFixed(1));cur.setAttribute('x2',c1[0].toFixed(1));cur.classList.remove('hidden');
      d1.setAttribute('cx',c1[0].toFixed(1));d1.setAttribute('cy',c1[1].toFixed(1));d1.classList.remove('hidden');
      if(d2&&c2){d2.setAttribute('cx',c2[0].toFixed(1));d2.setAttribute('cy',c2[1].toFixed(1));d2.classList.remove('hidden')}
      if(idx!==last){if(last!==-1)Haptic.tick();last=idx}
    };
    box.addEventListener('pointerdown',e=>{active=true;showAt(e.clientX);try{box.setPointerCapture(e.pointerId)}catch(_){}});
    box.addEventListener('pointermove',e=>{if(active||e.pointerType==='mouse')showAt(e.clientX)});
    ['pointerup','pointercancel'].forEach(ev=>box.addEventListener(ev,()=>{active=false}));
    box.addEventListener('touchstart',e=>{if(e.touches&&e.touches[0]){active=true;showAt(e.touches[0].clientX)}},{passive:true});
    box.addEventListener('touchmove',e=>{if(e.touches&&e.touches[0])showAt(e.touches[0].clientX)},{passive:true});
    box.addEventListener('touchend',()=>{active=false},{passive:true});
  });
}
function chartHTML(sales,base){
  const cap='<div class="ch-cap">\u0426\u0435\u043d\u0443 \u0437\u0430\u0434\u0430\u044e\u0442 \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u044b, \u0433\u0440\u0430\u0444\u0438\u043a \u2014 \u043c\u0435\u0434\u0438\u0430\u043d\u0430 \u0441\u0434\u0435\u043b\u043e\u043a \u0437\u0430 \u0434\u0435\u043d\u044c</div>';
  if(!sales||!sales.length)return'<div class="muted" style="font-size:14px">\u041f\u0440\u043e\u0434\u0430\u0436 \u0437\u0430 30 \u0434\u043d\u0435\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435 \u0431\u044b\u043b\u043e. \u041e\u0440\u0438\u0435\u043d\u0442\u0438\u0440 \u043e\u0446\u0435\u043d\u043a\u0438: '+blatText(base)+'</div>'+cap;
  const byDay={};
  sales.forEach(s=>{const d=L.mskDate(s.t);(byDay[d]=byDay[d]||[]).push(Number(s.price)||0)});
  const keys=Object.keys(byDay).sort();
  const pts=keys.map(d=>{
    const arr=byDay[d],m=L.median(arr),cnt=arr.length;
    return{
      xLabel:fmtDayShort(d),
      y:m,
      cnt,
      tipL:fmtDayShort(d),
      tipR:blatText(m)+' \u00b7 '+cnt+' '+plural(cnt,'\u043f\u0440\u043e\u0434\u0430\u0436\u0430','\u043f\u0440\u043e\u0434\u0430\u0436\u0438','\u043f\u0440\u043e\u0434\u0430\u0436')
    };
  });
  const med14=L.median(sales.filter(s=>s.t>now()-14*864e5).map(s=>s.price))||L.median(sales.map(s=>s.price));
  return lineChartHTML({
    pts,
    defL:'\u041c\u0435\u0434\u0438\u0430\u043d\u0430 14 \u0434\u043d\u0435\u0439',
    defR:med14?blatText(med14):'\u2014',
    c1:'var(--blue)',
    fill1:'rgba(10,132,255,.15)',
    yFmt:v=>shortN(v),
    aria:'\u0413\u0440\u0430\u0444\u0438\u043a \u043c\u0435\u0434\u0438\u0430\u043d\u043d\u043e\u0439 \u0446\u0435\u043d\u044b \u0441\u0434\u0435\u043b\u043e\u043a \u0437\u0430 \u0434\u0435\u043d\u044c',
    foot:'<span>'+sales.length+' '+plural(sales.length,'\u0441\u0434\u0435\u043b\u043a\u0430','\u0441\u0434\u0435\u043b\u043a\u0438','\u0441\u0434\u0435\u043b\u043e\u043a')+' \u0437\u0430 30 \u0434\u043d\u0435\u0439 \u00b7 \u0432\u0435\u0434\u0438\u0442\u0435 \u043f\u0430\u043b\u044c\u0446\u0435\u043c \u043f\u043e \u0433\u0440\u0430\u0444\u0438\u043a\u0443</span>'+cap
  });
}

/* ================= \u0440\u044b\u043d\u043e\u043a \u0432 \u0441\u0442\u0438\u043b\u0435 Standoff 2: \u0420\u044b\u043d\u043e\u043a \u00b7 \u041c\u043e\u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u044b \u00b7 \u0418\u0441\u0442\u043e\u0440\u0438\u044f ================= */
let mk={tab:'market',kind:'all',c:'all',m:-1,w:4,pMin:0,pMax:0,sort:'new',q:'',mine:'sell',hist:'sold',col:'all'};
const MK_SORT=[['new','\u041d\u043e\u0432\u044b\u0435'],['cheap','\u0414\u0435\u0448\u0435\u0432\u043b\u0435'],['exp','\u0414\u043e\u0440\u043e\u0436\u0435'],['deal','\u0412\u044b\u0433\u043e\u0434\u043d\u0435\u0435 \u043e\u0446\u0435\u043d\u043a\u0438'],['float','\u041c\u0435\u043d\u044c\u0448\u0435 \u0438\u0437\u043d\u043e\u0441']];
let histCache={t:0,list:null};
function myOpenLots(){
  if(Net.myLots&&Net.myLots.length)return Net.myLots.filter(l=>l.seller===Net.me.uid);
  return Net.open.filter(l=>l.seller===Net.me.uid);
}
function renderMarketIn(root){
  if(!root)return;
  const myL=myOpenLots().length,myO=Net.orders.filter(o=>o.uid===Net.me.uid).length;
  const tabs=[['market','\u0420\u044b\u043d\u043e\u043a'],['mine','\u041c\u043e\u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u044b'+(myL+myO?' \u00b7 '+(myL+myO):'')],['hist','\u0418\u0441\u0442\u043e\u0440\u0438\u044f']];
  let body='';
  if(mk.tab==='market')body=mkList();else if(mk.tab==='mine')body=mkMine();else body=mkHist();
  root.innerHTML='<div class="subtabs pad">'+tabs.map(t=>'<button class="'+(mk.tab===t[0]?'on':'')+'" data-act="mkTab" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'</div><p class="note">\u0420\u044b\u043d\u043e\u043a \u043f\u0435\u0440\u0435\u0448\u0451\u043b \u043d\u0430 \u0431\u043b\u0430\u0442. \u041f\u0440\u043e\u0434\u0430\u0436\u0430 \u0431\u043b\u0430\u0442\u0430 \u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u043e\u0432 \u0437\u0430 \u0440\u0443\u0431\u043b\u0438 \u0437\u0430\u043f\u0440\u0435\u0449\u0435\u043d\u0430. \u0421\u043f\u043e\u0440\u044b \u0432\u043d\u0435 \u0438\u0433\u0440\u044b \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u043d\u0435 \u0440\u0435\u0448\u0430\u0435\u0442.</p>'+body;
  hydrateSkins(root);hydrateAvas(root);bindCharts(root);
  if(mk.tab==='hist'&&(!histCache.list||now()-histCache.t>30000))loadHist();
}
const rerenderMk=()=>{if(Tabs.cur==='shop'&&shopSeg==='market'&&!Page.stack.length)renderMarketIn($('sh-market'));else Page.renderTop()};
ACT.mkTab=el=>{mk.tab=el.dataset.t;Haptic.tick();rerenderMk()};
function mkFilters(){
  let n=0;
  if(mk.c!=='all')n++;
  if(mk.m>=0)n++;
  if(mk.w<4)n++;
  if(mk.pMin>0||mk.pMax>0)n++;
  if(mk.col!=='all')n++;
  return n;
}
// \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u044f \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u0430 (\u0443 \u043d\u043e\u043c\u0435\u0440\u043e\u0432 \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u0438 \u043d\u0435\u0442)
const lotCol=l=>l.kind==='plate'?'':L.colOf(l.kind,l.it.v);
function lotVis(l,w,h){
  if(l.kind==='plate')return'<div class="lv-pl">'+plateHTML(l.it)+'</div>';
  if(l.kind==='sticker')return'<img src="'+Draw.stickerURL(l.it.v,128)+'" width="'+h+'" height="'+h+'" style="object-fit:contain" alt="">';
  const st=Array.isArray(l.it.stk)?l.it.stk:[];
  return'<canvas data-skin="'+esc(l.it.v)+'" style="width:'+w+'px;height:'+h+'px"></canvas>'+(st.length?'<span class="lv-stk">'+st.map(v=>'<img src="'+Draw.stickerURL(v,64)+'" width="22" height="22" alt="">').join('')+'</span>':'');
}
function groupVis(kind,key,cnt,w,h){
  const badge='<span class="lv-cnt num">'+fmtN(cnt)+' \u0448\u0442.</span>';
  if(kind==='sticker')return'<img src="'+Draw.stickerURL(key,128)+'" width="'+h+'" height="'+h+'" style="object-fit:contain" alt="">'+badge;
  return'<canvas data-skin="'+esc(key)+'" style="width:'+w+'px;height:'+h+'px"></canvas>'+badge;
}
function lotName(l){const ser=l.it&&l.it.meta&&l.it.meta.serial?' \u2116 '+l.it.meta.serial:'';return(l.kind==='plate'?plateText(l.it.pl):l.kind==='skin'?SKINS[l.it.v].n:STICKERS[l.it.v].n)+ser}
function lotSub(l){
  if(l.kind==='plate'){const a=appraise(l.it);return matOf(l.it).n+' \u00b7 '+a.wear.k}
  const n=l.it.stk&&l.it.stk.length,ser=l.it.meta&&l.it.meta.serial?' \u00b7 \u2116 '+l.it.meta.serial+' \u0438\u0437 '+l.it.meta.stock:'';
  return(l.kind==='skin'?L.SKIN_R[SKINS[l.it.v].r].n+' \u0441\u043a\u0438\u043d'+(n?' + \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 ('+n+')':''):L.STK_R[STICKERS[l.it.v].r].n+' \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430')+ser;
}
function lotValue(l){return appraisalBlat(l.kind==='plate'?appraise(l.it).price:(l.kind==='skin'?SKINS[l.it.v].v+(l.it.stk||[]).reduce((a,v)=>a+((STICKERS[v]||{}).v||0),0):STICKERS[l.it.v].v))}

function mkEntries(){
  const out=[];
  const groups=(Net.groups&&Net.groups.length)?Net.groups:deriveGroups(Net.open);
  for(const g of groups){
    if(!(g.cnt>0))continue;
    const def=(g.kind==='skin'?SKINS:STICKERS)[g.key];if(!def)continue;
    out.push({
      isGroup:true,kind:g.kind,key:g.key,def,cnt:g.cnt,
      ask:g.min_ask,t:g.max_t,col:L.colOf(g.kind,g.key),
      val:appraisalBlat(def.v),f:2
    });
  }
  for(const x of Net.open){
    if(x.kind!=='plate')continue;
    out.push({
      isGroup:false,kind:'plate',lot:x,id:x.id,
      ask:x.ask,t:x.t,c:x.c,m:x.m,f:x.f,pt:x.pt,col:'',
      val:lotValue(x)
    });
  }
  return out;
}
function mkMatchSearch(e,rawQ){
  const qn=L.normPlateSearch(rawQ),ql=rawQ.toLowerCase();
  const patM=/^#(\d{1,4})$/.exec(rawQ);
  if(patM)return!e.isGroup&&String(e.pt)===patM[1];
  if(!e.isGroup){
    const txt=plateText(e.lot.it.pl);
    if(qn&&L.normPlateSearch(txt).includes(qn))return true;
    if(String(e.pt)===rawQ)return true;
    if(COUNTRY[e.c]&&COUNTRY[e.c].n.toLowerCase().includes(ql))return true;
    return false;
  }
  if(e.def.n.toLowerCase().includes(ql))return true;
  if(qn&&L.normPlateSearch(e.def.n).includes(qn))return true;
  if(e.def.cap&&e.def.cap.toLowerCase().includes(ql))return true;
  return false;
}
function mkFilterChips(){
  const ch=[];
  if(mk.c!=='all')ch.push(['c','\u0421\u0442\u0440\u0430\u043d\u0430: '+CN_SHORT[mk.c]]);
  if(mk.m>=0)ch.push(['m','\u041c\u0430\u0442\u0435\u0440\u0438\u0430\u043b: '+MATS[mk.m].n]);
  if(mk.w<4)ch.push(['w','\u0418\u0437\u043d\u043e\u0441 \u2264 '+WEARS[mk.w].k]);
  if(mk.pMin>0||mk.pMax>0)ch.push(['p','\u0426\u0435\u043d\u0430: '+(mk.pMin>0?fmtN(mk.pMin):'0')+'\u2013'+(mk.pMax>0?fmtN(mk.pMax):'\u221e')+' \u0431\u043b.']);
  if(mk.col!=='all'&&L.COLLECTIONS[mk.col])ch.push(['col',L.COLLECTIONS[mk.col].n]);
  if(!ch.length)return'';
  return'<div class="pad mk-fbar">'+ch.map(x=>'<button class="pill sm" data-act="mkClr1" data-f="'+x[0]+'">'+esc(x[1])+' \u00d7</button>').join('')+'<button class="pill sm" data-act="mfReset" style="color:var(--red)">\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c</button></div>';
}
ACT.mkClr1=el=>{
  const f=el.dataset.f;
  if(f==='c')mk.c='all';else if(f==='m')mk.m=-1;else if(f==='w')mk.w=4;else if(f==='p'){mk.pMin=0;mk.pMax=0}else if(f==='col')mk.col='all';
  Haptic.tick();rerenderMk();
};
function mkList(){
  let l=mkEntries();
  if(mk.kind!=='all')l=l.filter(e=>e.kind===mk.kind);
  if(mk.col!=='all')l=l.filter(e=>e.col===mk.col);
  if(mk.c!=='all')l=l.filter(e=>!e.isGroup&&e.c===mk.c);
  if(mk.m>=0)l=l.filter(e=>!e.isGroup&&e.m===mk.m);
  if(mk.w<4)l=l.filter(e=>!e.isGroup&&e.f<WEARS[mk.w].max);
  if(mk.pMin>0)l=l.filter(e=>e.ask>=mk.pMin);
  if(mk.pMax>0)l=l.filter(e=>e.ask<=mk.pMax);
  if(mk.q)l=l.filter(e=>mkMatchSearch(e,mk.q));
  const so={
    cheap:(a,b)=>a.ask-b.ask,
    exp:(a,b)=>b.ask-a.ask,
    new:(a,b)=>b.t-a.t,
    float:(a,b)=>a.f-b.f||(a.ask-b.ask),
    deal:(a,b)=>a.ask/Math.max(1,a.val)-b.ask/Math.max(1,b.val)
  }[mk.sort];
  l.sort(so);
  // \u041f\u0440\u0438 \u00ab\u0412\u0441\u0451\u00bb \u0438 \u0441\u043e\u0440\u0442\u0438\u0440\u043e\u0432\u043a\u0435 \u00ab\u041d\u043e\u0432\u044b\u0435\u00bb \u0434\u0435\u0440\u0436\u0438\u043c \u0432\u0438\u0442\u0440\u0438\u043d\u0443 \u0441\u0431\u0430\u043b\u0430\u043d\u0441\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u043e\u0439: \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0441\u043a\u0438\u043d\u043e\u0432/\u043d\u0430\u043a\u043b\u0435\u0435\u043a \u0438 \u043d\u043e\u043c\u0435\u0440\u0430 \u0432\u0438\u0434\u043d\u044b \u0440\u044f\u0434\u043e\u043c, \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0432\u044b\u0442\u0435\u0441\u043d\u044f\u0435\u0442\u0441\u044f
  const nf=mkFilters();
  return'<div class="pad mk-tools"><input class="inp" placeholder="\u041f\u043e\u0438\u0441\u043a: \u0430777\u0430, 999, \u0410\u0410, \u0441\u043a\u0438\u043d, #\u043f\u0430\u0442\u0442\u0435\u0440\u043d" value="'+esc(mk.q)+'" data-on="mkq"><button class="btn md'+(nf?' blue':'')+'" data-act="mkFilter">'+ic('filter')+(nf?' '+nf:'')+'</button></div>'+
    '<div class="seg">'+[['all','\u0412\u0441\u0451'],['plate','\u041d\u043e\u043c\u0435\u0440\u0430'],['skin','\u0421\u043a\u0438\u043d\u044b'],['sticker','\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0438']].map(s=>'<button class="'+(mk.kind===s[0]?'on':'')+'" data-act="mkKind" data-k="'+s[0]+'">'+s[1]+'</button>').join('')+
      '<button data-act="mkSort" style="margin-left:auto">'+ic('chev','chev')+esc(MK_SORT.find(s=>s[0]===mk.sort)[1])+'</button></div>'+
    (mk.kind!=='plate'?'<div class="pad mk-col">'+[['all','\u0412\u0441\u0435 \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u0438']].concat(Object.keys(L.COLLECTIONS).map(k=>[k,L.COLLECTIONS[k].n])).map(c=>'<button class="pill'+(mk.col===c[0]?' on':'')+'" data-act="mkCol" data-c="'+c[0]+'">'+esc(c[1])+'</button>').join('')+'</div>':'')+
    mkFilterChips()+
    (l.length?'<div class="lots">'+l.slice(0,160).map(e=>{
      if(e.isGroup){
        const rc=e.kind==='skin'?L.SKIN_R[e.def.r].c:L.STK_R[e.def.r].c;
        const rName=e.kind==='skin'?L.SKIN_R[e.def.r].n+' \u0441\u043a\u0438\u043d':L.STK_R[e.def.r].n+' \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430';
        const db=dealBadge(e.ask,e.val);
        return'<button class="lot" data-act="mkGroup" data-k="'+e.kind+'" data-key="'+esc(e.key)+'" style="--mc:'+rc+'"><span class="lv-bar"></span>'+
          '<span class="lv-vis">'+groupVis(e.kind,e.key,e.cnt,120,64)+'</span>'+
          '<span class="lv-n">'+esc(e.def.n)+'</span>'+
          '<span class="lv-s">'+esc(rName)+' \u00b7 '+fmtN(e.cnt)+' \u0448\u0442.</span>'+
          '<span class="lv-p num">\u043e\u0442 '+blatText(e.ask)+'</span>'+
          (db||'<span class="lv-u">\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f \u2192</span>')+
        '</button>';
      }
      const x=e.lot,mine=x.seller===Net.me.uid,db=dealBadge(x.ask,e.val);
      return'<button class="lot" data-act="lot" data-id="'+esc(x.id)+'" style="'+mc(x.it)+'"><span class="lv-bar"></span>'+
        '<span class="lv-vis">'+lotVis(x,120,64)+'</span>'+
        '<span class="lv-n">'+esc(lotName(x))+'</span>'+
        '<span class="lv-s">'+esc(lotSub(x))+'</span>'+
        '<span class="lv-p num">'+blatText(x.ask)+'</span>'+
        db+
        '<span class="lv-u">'+(mine?'\u0412\u0430\u0448 \u043b\u043e\u0442':esc(x.nick))+admBadge(x.adm?'admin':'')+'</span>'+
      '</button>';
    }).join('')+'</div>'+(l.length>160?'<p class="note">\u041f\u043e\u043a\u0430\u0437\u0430\u043d\u044b \u043f\u0435\u0440\u0432\u044b\u0435 160 \u043f\u043e\u0437\u0438\u0446\u0438\u0439. \u0423\u0442\u043e\u0447\u043d\u0438\u0442\u0435 \u043f\u043e\u0438\u0441\u043a \u0438\u043b\u0438 \u0444\u0438\u043b\u044c\u0442\u0440.</p>':''):
      '<div class="empty">\u041f\u043e\u0437\u0438\u0446\u0438\u0439 \u0441 \u0442\u0430\u043a\u0438\u043c\u0438 \u0443\u0441\u043b\u043e\u0432\u0438\u044f\u043c\u0438 \u043d\u0435\u0442'+(nf||mk.q?'<button class="pill" data-act="mfResetAll">\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u0444\u0438\u043b\u044c\u0442\u0440\u044b \u0438 \u043f\u043e\u0438\u0441\u043a</button>':'')+'<button class="pill" data-act="newOrder" data-k="'+(mk.kind==='all'?'plate':mk.kind)+'">\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443</button></div>')+
    '<p class="note">\u041e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u044b\u0435 \u0441\u043a\u0438\u043d\u044b \u0438 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 \u0441\u043e\u0431\u0440\u0430\u043d\u044b \u0432 \u043e\u0431\u0449\u0438\u0435 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 (\u0434\u043e '+L.MAX_LIST+' \u043b\u043e\u0442\u043e\u0432 \u0443 \u0438\u0433\u0440\u043e\u043a\u0430). \u041a\u043e\u043c\u0438\u0441\u0441\u0438\u044f \u0440\u044b\u043d\u043a\u0430 '+mkFeePct()+'% \u043f\u043b\u0430\u0442\u0438\u0442 \u043f\u0440\u043e\u0434\u0430\u0432\u0435\u0446.</p>';
}
ACT.mkKind=el=>{mk.kind=el.dataset.k;Haptic.tick();rerenderMk()};
ACT.mkCol=el=>{mk.col=el.dataset.c;Haptic.tick();rerenderMk()};
ACT.mkSort=()=>Sheet.open({title:'\u0421\u043e\u0440\u0442\u0438\u0440\u043e\u0432\u043a\u0430',body:'<div class="group">'+MK_SORT.map(s=>'<button class="li noic" data-act="mkSortSet" data-s="'+s[0]+'"><span class="lt">'+s[1]+'</span>'+(mk.sort===s[0]?'<span style="width:20px;height:20px;color:var(--accent)">'+ic('check')+'</span>':'')+'</button>').join('')+'</div>'});
ACT.mkSortSet=el=>{mk.sort=el.dataset.s;Sheet.close();rerenderMk()};
let mkqT=0;ON.mkq=el=>{clearTimeout(mkqT);mkqT=setTimeout(()=>{mk.q=el.value.trim();const ae=document.activeElement;const pos=ae&&ae.selectionStart;rerenderMk();const inp=qs('[data-on=mkq]');if(inp){inp.focus();try{inp.setSelectionRange(pos,pos)}catch(e){}}},280)};
let mf={};
ACT.mkFilter=()=>{
  mf={c:mk.c,m:mk.m,w:mk.w,col:mk.col,pMin:mk.pMin,pMax:mk.pMax};
  Sheet.open({title:'\u0424\u0438\u043b\u044c\u0442\u0440\u044b \u0440\u044b\u043d\u043a\u0430',lead:'\u0426\u0435\u043d\u0430, \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u044f \u0438 \u043f\u0430\u0440\u0430\u043c\u0435\u0442\u0440\u044b \u043d\u043e\u043c\u0435\u0440\u0430 \u0440\u0430\u0431\u043e\u0442\u0430\u044e\u0442 \u0432\u043c\u0435\u0441\u0442\u0435, \u043d\u0435 \u0441\u0431\u0440\u0430\u0441\u044b\u0432\u0430\u044f \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0439 \u0440\u0430\u0437\u0434\u0435\u043b.',body:
    '<div class="rowf" style="margin:0 var(--g) 12px"><div class="field" style="margin:0"><label for="mf-pmin">\u0426\u0435\u043d\u0430 \u043e\u0442, \u0431\u043b.</label><input class="inp num" id="mf-pmin" inputmode="numeric" placeholder="0" value="'+(mk.pMin||'')+'" data-on="mfPMin"></div><div class="field" style="margin:0"><label for="mf-pmax">\u0426\u0435\u043d\u0430 \u0434\u043e, \u0431\u043b.</label><input class="inp num" id="mf-pmax" inputmode="numeric" placeholder="\u041b\u044e\u0431\u0430\u044f" value="'+(mk.pMax||'')+'" data-on="mfPMax"></div></div>'+
    '<div class="field"><label>\u041a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u044f (\u0434\u043b\u044f \u0441\u043a\u0438\u043d\u043e\u0432 \u0438 \u043d\u0430\u043a\u043b\u0435\u0435\u043a)</label><select class="inp" data-on="mfCol"><option value="all">\u041b\u044e\u0431\u0430\u044f \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u044f</option>'+Object.keys(L.COLLECTIONS).map(k=>'<option value="'+k+'"'+(mk.col===k?' selected':'')+'>'+esc(L.COLLECTIONS[k].n)+'</option>').join('')+'</select></div>'+
    '<div class="field"><label>\u0421\u0442\u0440\u0430\u043d\u0430 \u043d\u043e\u043c\u0435\u0440\u0430</label><select class="inp" data-on="mfC"><option value="all">\u041b\u044e\u0431\u0430\u044f</option>'+COUNTRIES.map(c=>'<option value="'+c+'"'+(mk.c===c?' selected':'')+'>'+CN_SHORT[c]+'</option>').join('')+'</select></div>'+
    '<div class="field"><label>\u041c\u0430\u0442\u0435\u0440\u0438\u0430\u043b \u043d\u043e\u043c\u0435\u0440\u0430</label><select class="inp" data-on="mfM"><option value="-1">\u041b\u044e\u0431\u043e\u0439</option>'+MATS.map((m,i)=>'<option value="'+i+'"'+(mk.m===i?' selected':'')+'>'+m.n+'</option>').join('')+'</select></div>'+
    '<div class="field"><label>\u0418\u0437\u043d\u043e\u0441 \u043d\u043e\u043c\u0435\u0440\u0430 \u043d\u0435 \u0445\u0443\u0436\u0435</label><select class="inp" data-on="mfW">'+WEARS.map((w,i)=>'<option value="'+i+'"'+(mk.w===i?' selected':'')+'>'+(i===4?'\u041b\u044e\u0431\u043e\u0439':w.n+' ('+w.k+')')+'</option>').join('')+'</select></div>'+
    '<div class="foot"><button class="btn pri wide" data-act="mfApply">\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c</button><button class="btn wide" data-act="mfReset">\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u0444\u0438\u043b\u044c\u0442\u0440\u044b</button></div>'});
};
ON.mfCChange=el=>mf.c=el.value;
ON.mfMChange=el=>mf.m=+el.value;
ON.mfWChange=el=>mf.w=+el.value;
ON.mfColChange=el=>mf.col=el.value;
ON.mfPMin=el=>mf.pMin=numIn(el.value);
ON.mfPMax=el=>mf.pMax=numIn(el.value);
ACT.mfApply=()=>{
  if(mf.pMin>0&&mf.pMax>0&&mf.pMin>mf.pMax){const t=mf.pMin;mf.pMin=mf.pMax;mf.pMax=t}
  Object.assign(mk,mf);mf={};Sheet.close();rerenderMk();
};
ACT.mfReset=()=>{mf={};mk.c='all';mk.m=-1;mk.w=4;mk.pMin=0;mk.pMax=0;mk.col='all';Sheet.close();rerenderMk()};
ACT.mfResetAll=()=>{mf={};mk.c='all';mk.m=-1;mk.w=4;mk.pMin=0;mk.pMax=0;mk.col='all';mk.q='';rerenderMk()};

/* ---------- \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u0442\u043e\u0432\u0430\u0440\u0430 Standoff 2: \u0433\u0440\u0430\u0444\u0438\u043a + \u0432\u0441\u0435 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f \u043e\u0442 \u0434\u0435\u0448\u0451\u0432\u044b\u0445 \u043a \u0434\u043e\u0440\u043e\u0433\u0438\u043c ---------- */
function offerRowHTML(l){
  const mine=l.seller===Net.me.uid,val=lotValue(l),db=dealBadge(l.ask,val);
  const ser=l.it&&l.it.meta&&l.it.meta.serial?'\u2116 '+l.it.meta.serial+' \u0438\u0437 '+l.it.meta.stock:'';
  const stk=Array.isArray(l.it&&l.it.stk)&&l.it.stk.length?l.it.stk:[];
  return'<div class="row mk-offer">'+
    '<div class="mid">'+
      '<div class="tt num" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;white-space:normal">'+blatText(l.ask)+(ser?' <span class="badge">'+esc(ser)+'</span>':'')+db+'</div>'+
      '<div class="ss" style="white-space:normal"><button class="muted" data-act="profile" data-uid="'+esc(l.seller)+'" style="text-decoration:underline">'+(mine?'\u0412\u044b ('+esc(l.nick)+')':esc(l.nick))+'</button>'+(l.snum?' \u00b7 ID '+pad8(l.snum):'')+admBadge(l.adm?'admin':'')+' \u00b7 '+ago(l.t)+'</div>'+
      (stk.length?'<div class="ey" style="display:flex;align-items:center;gap:4px;margin-top:4px;flex-wrap:wrap">\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0438: '+stk.map(v=>'<img src="'+Draw.stickerURL(v,48)+'" width="20" height="20" alt="">').join('')+'</div>':'')+
    '</div>'+
    '<div class="end" style="flex-wrap:wrap;justify-content:flex-end">'+
      (mine?'<button class="pill" data-act="cancelLot" data-id="'+esc(l.id)+'">\u0421\u043d\u044f\u0442\u044c</button>':'<button class="pill" style="background:var(--accent);color:var(--on-accent)" data-act="buyLot" data-id="'+esc(l.id)+'">\u041a\u0443\u043f\u0438\u0442\u044c</button>')+
      (Net.me.role&&!mine?'<button class="pill" style="color:var(--red)" data-act="admMod" data-id="'+esc(l.id)+'">\u041c\u043e\u0434.</button>':'')+
    '</div>'+
  '</div>';
}
ACT.mkGroup=el=>{
  const kind=el.dataset.k==='skin'?'skin':'sticker',key=el.dataset.key;
  const d=(kind==='skin'?SKINS:STICKERS)[key];if(!d)return;
  const base=appraisalBlat(d.v),col=L.colOf(kind,key),colN=L.COLLECTIONS[col]?L.COLLECTIONS[col].n:'';
  const rName=kind==='skin'?L.SKIN_R[d.r].n+' \u0441\u043a\u0438\u043d':L.STK_R[d.r].n+' \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430';
  const bestOrd=(Net.orders||[]).filter(o=>o.kind===kind&&o.key===key).sort((a,b)=>b.price-a.price)[0]||null;
  const sh=Sheet.open({
    title:d.n,
    lead:rName+(colN?' \u00b7 \u00ab'+esc(colN)+'\u00bb':'')+' \u00b7 \u043e\u0446\u0435\u043d\u043a\u0430 '+blatText(base),
    cls:'tall',
    body:
      '<div style="display:grid;place-items:center;padding:4px 0">'+invPreview({v:key,k:kind},240,126)+'</div>'+
      '<div class="pad" style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:6px">'+
        '<div class="muted" style="font-size:13px">'+(bestOrd?'\u041b\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u043f\u0440\u043e\u0441 \u043f\u043e\u043a\u0443\u043f\u043a\u0438: <b style="color:var(--text)">'+blatText(bestOrd.price)+'</b>':'\u0417\u0430\u043f\u0440\u043e\u0441\u043e\u0432 \u043d\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442')+'</div>'+
        '<button class="pill" data-act="newOrder" data-k="'+kind+'" data-v="'+esc(key)+'">\u0417\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443</button>'+
      '</div>'+
      '<div class="sec" style="font-size:18px;margin-top:14px">\u0414\u0438\u043d\u0430\u043c\u0438\u043a\u0430 \u0446\u0435\u043d</div>'+
      '<div class="card p" id="grp-chart">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c \u0433\u0440\u0430\u0444\u0438\u043a\u2026</div>'+
      '<div class="sec" style="font-size:18px;margin-top:16px">\u041f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u043e\u0432 <small id="grp-cnt"></small></div>'+
      '<div id="grp-lots"><div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f\u2026</div></div>'
  });
  if(!sh)return;
  hydrateSkins(sh);
  salesOf(key).then(s=>{const c=sh.querySelector('#grp-chart');if(c){c.innerHTML=chartHTML(s,base);bindCharts(c)}});
  lotsOfGroup(kind,key).then(list=>{
    let rows=list;
    if(!rows.length)rows=Net.open.filter(x=>x.kind===kind&&x.key===key).sort((a,b)=>(a.ask-b.ask)||(a.t-b.t));
    const cntEl=sh.querySelector('#grp-cnt'),box=sh.querySelector('#grp-lots');
    if(cntEl)cntEl.textContent=rows.length?'\u043e\u0442 '+blatText(rows[0].ask)+' \u00b7 '+rows.length+' \u0448\u0442.':'';
    if(box)box.innerHTML=rows.length?'<div class="rows">'+rows.map(offerRowHTML).join('')+'</div>':'<div class="empty">\u0412\u0441\u0435 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f \u0443\u0436\u0435 \u0440\u0430\u0441\u043a\u0443\u043f\u0438\u043b\u0438</div>';
  });
};

/* ---------- \u043b\u043e\u0442 \u043d\u043e\u043c\u0435\u0440\u0430: \u043e\u0441\u043c\u043e\u0442\u0440, \u0433\u0440\u0430\u0444\u0438\u043a \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438 \u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0430 \u0441 \u0438\u0442\u043e\u0433\u043e\u0432\u043e\u0439 \u0441\u0443\u043c\u043c\u043e\u0439 ---------- */
ACT.lot=el=>{
  const l=findLot(el.dataset.id);if(!l){toast('\u041b\u043e\u0442 \u0443\u0436\u0435 \u043f\u0440\u043e\u0434\u0430\u043d','err');return}
  const mine=l.seller===Net.me.uid;const val=lotValue(l);const db=dealBadge(l.ask,val);
  const actions='<div class="row" style="background:var(--fill3);min-height:0;margin:0"><div class="mid"><div class="tt num" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;white-space:normal">'+blatText(l.ask)+db+'</div><div class="ss" style="white-space:normal">\u041f\u0440\u043e\u0434\u0430\u0432\u0435\u0446 '+esc(l.nick)+(l.snum?' \u00b7 ID '+pad8(l.snum):'')+' \u00b7 \u043e\u0446\u0435\u043d\u043a\u0430 '+blatText(val)+'</div></div></div>'+
    (mine?'<button class="btn wide" data-act="cancelLot" data-id="'+esc(l.id)+'">\u0421\u043d\u044f\u0442\u044c \u0441 \u043f\u0440\u043e\u0434\u0430\u0436\u0438</button>':'<button class="btn pri wide" data-act="buyLot" data-id="'+esc(l.id)+'">\u041a\u0443\u043f\u0438\u0442\u044c \u0437\u0430 '+blatText(l.ask)+'</button>')+
    '<button class="btn md wide" data-act="profile" data-uid="'+esc(l.seller)+'">\u041f\u0440\u043e\u0444\u0438\u043b\u044c \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u0430</button>'+
    (Net.me.role&&!mine?'<button class="btn md wide danger" data-act="admMod" data-id="'+esc(l.id)+'">\u0421\u043d\u044f\u0442\u044c \u043a\u0430\u043a \u043c\u043e\u0434\u0435\u0440\u0430\u0442\u043e\u0440</button>':'');
  if(l.kind==='plate'){
    const extra='<div class="sec" style="font-size:18px;margin-top:14px">\u0414\u0438\u043d\u0430\u043c\u0438\u043a\u0430 \u0446\u0435\u043d \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438</div><div class="card p" id="lot-chart">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c \u0433\u0440\u0430\u0444\u0438\u043a\u2026</div>';
    const sh=inspect(Object.assign({},l.it),{title:plateText(l.it.pl),extra,actions});
    if(sh)salesOf(l.key).then(s=>{const c=sh.querySelector('#lot-chart');if(c){c.innerHTML=chartHTML(s,val);bindCharts(c)}});
    return;
  }
  ACT.mkGroup({dataset:{k:l.kind,key:l.key}});
};
ACT.buyLot=el=>{
  const l=findLot(el.dataset.id);if(!l)return toast('\u041b\u043e\u0442 \u0443\u0436\u0435 \u043f\u0440\u043e\u0434\u0430\u043d','err');
  if(L.marketFunds(S,now())<l.ask){toast('\u041d\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 '+blatText(l.ask-L.marketFunds(S,now())),'err');return}
  dealSheet({title:'\u041f\u043e\u043a\u0443\u043f\u043a\u0430',lead:esc(lotName(l))+' \u0443 '+esc(l.nick),top:l.kind==='plate'?'<div class="pad" style="margin-bottom:10px">'+plateHTML(l.it)+'</div>':'',
    rows:[['\u0426\u0435\u043d\u0430 \u043b\u043e\u0442\u0430',blatText(l.ask)],['\u041a\u043e\u043c\u0438\u0441\u0441\u0438\u044f \u0434\u043b\u044f \u043f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044f','\u043d\u0435\u0442'],['\u0418\u0442\u043e\u0433\u043e \u043a \u043e\u043f\u043b\u0430\u0442\u0435',blatText(l.ask),'var(--red)'],['\u041e\u0441\u0442\u0430\u043d\u0435\u0442\u0441\u044f \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u043e',blatText(L.marketFunds(S,now())-l.ask)]],ok:'\u041a\u0443\u043f\u0438\u0442\u044c \u0437\u0430 '+blatText(l.ask),
    go:b=>run('buy',{lid:l.id,ask:l.ask},{btn:b,key:'buy'+l.id,ok:()=>{Snd.coin();Sheet.close();dropLotLocal(l.id);histCache.t=0;loadPub('market')}})});
};
ACT.cancelLot=el=>run('cancel',{lid:el.dataset.id},{btn:el,ok:()=>{Sheet.close();dropLotLocal(el.dataset.id);loadPub('market')}});
ACT.admMod=el=>run('adm.mod',{lid:el.dataset.id},{btn:el,ok:()=>{Sheet.close();dropLotLocal(el.dataset.id);loadPub('market')}});

/* ---------- \u043c\u043e\u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u044b: \u043f\u0440\u043e\u0434\u0430\u0436\u0430 \u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0430 ---------- */
function orderTitle(o){if(o.kind!=='plate')return(o.kind==='skin'?'\u0421\u043a\u0438\u043d':'\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0430')+' \u00ab'+(((o.kind==='skin'?SKINS:STICKERS)[o.key])||{}).n+'\u00bb';const sp=o.spec||{};return(sp.c==='*'?'\u041b\u044e\u0431\u0430\u044f \u0441\u0442\u0440\u0430\u043d\u0430':CN_SHORT[sp.c])+', '+MATS[sp.m].n.toLowerCase()+(sp.w<4?', \u0434\u043e '+WEARS[sp.w].k:'')}
function mkMine(){
  const myL=myOpenLots(),myO=Net.orders.filter(o=>o.uid===Net.me.uid);
  let b='<div class="pad" style="margin:4px 0 12px"><div class="segbox"><button class="'+(mk.mine==='sell'?'on':'')+'" data-act="mkMine" data-s="sell">\u0417\u0430\u043f\u0440\u043e\u0441\u044b \u043d\u0430 \u043f\u0440\u043e\u0434\u0430\u0436\u0443 \u00b7 '+myL.length+'</button><button class="'+(mk.mine==='buy'?'on':'')+'" data-act="mkMine" data-s="buy">\u041d\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443 \u00b7 '+myO.length+'</button></div></div>';
  if(mk.mine==='sell'){
    b+='<p class="note" style="margin:0 var(--g) 10px">'+myL.length+' \u0438\u0437 '+L.MAX_LIST+' \u043b\u043e\u0442\u043e\u0432. \u041a\u043e\u043c\u0438\u0441\u0441\u0438\u044f '+mkFeePct()+'% \u0441\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043e\u0434\u0438\u043d \u0440\u0430\u0437, \u043f\u0440\u0438 \u043f\u0440\u043e\u0434\u0430\u0436\u0435.</p>'+
      (myL.length?'<div class="rows">'+myL.map(x=>'<div class="row">'+(x.kind==='plate'?'<div style="width:110px;flex:none">'+plateHTML(x.it)+'</div>':'<span class="ico" style="background:var(--card2);width:76px">'+lotVis(x,76,52)+'</span>')+'<div class="mid"><div class="tt">'+esc(lotName(x))+' \u00b7 '+blatText(x.ask)+'</div><div class="ss">'+ago(x.t)+' \u00b7 \u0432\u0430\u043c '+blatText(x.ask-mkFeeOf(x.ask))+'</div></div><button class="pill" data-act="cancelLot" data-id="'+esc(x.id)+'">\u0421\u043d\u044f\u0442\u044c</button></div>').join('')+'</div>':
        '<div class="empty">\u0412\u044b \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u0440\u043e\u0434\u0430\u0451\u0442\u0435<button class="pill" data-act="inventory">\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0438\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c</button></div>');
  }else{
    const all=Net.orders.filter(o=>o.uid!==Net.me.uid).slice(0,30);
    const row=(o,own)=>'<div class="row"><span class="ico" style="background:'+(o.kind==='plate'?'var(--blue)':'var(--purple)')+'">'+ic(o.kind==='plate'?'tag':o.kind==='skin'?'car':'sticker')+'</span><div class="mid"><div class="tt" style="white-space:normal">'+esc(orderTitle(o))+'</div><div class="ss num">'+fmtN(o.price)+' \u00d7 '+o.qty+(own?' \u00b7 \u0437\u0430\u0440\u0435\u0437\u0435\u0440\u0432\u0438\u0440\u043e\u0432\u0430\u043d\u043e '+fmtN(o.price*o.qty):' \u00b7 '+esc(o.nick))+'</div></div>'+(own?'<button class="pill" data-act="cancelOrder" data-id="'+esc(o.id)+'">\u041e\u0442\u043c\u0435\u043d\u0438\u0442\u044c</button>':'')+'</div>';
    b+='<div class="pad" style="margin-bottom:12px"><button class="btn pri wide" data-act="newOrder" data-k="plate">'+ic('plus')+'\u041d\u043e\u0432\u044b\u0439 \u0437\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443</button></div>'+
      '<p class="note" style="margin:0 var(--g) 12px">\u0417\u0430\u043f\u0440\u043e\u0441 \u2014 \u043e\u0431\u0435\u0449\u0430\u043d\u0438\u0435 \u043a\u0443\u043f\u0438\u0442\u044c \u043f\u043e \u0432\u0430\u0448\u0435\u0439 \u0446\u0435\u043d\u0435. \u0411\u043b\u0430\u0442 \u0440\u0435\u0437\u0435\u0440\u0432\u0438\u0440\u0443\u0435\u0442\u0441\u044f \u0441\u0440\u0430\u0437\u0443, \u0430 \u043f\u0440\u0435\u0434\u043c\u0435\u0442 \u043f\u0440\u0438\u0434\u0451\u0442, \u043a\u0430\u043a \u0442\u043e\u043b\u044c\u043a\u043e \u043a\u0442\u043e-\u0442\u043e \u043f\u0440\u043e\u0434\u0430\u0441\u0442 \u043f\u043e\u0434\u0445\u043e\u0434\u044f\u0449\u0438\u0439.</p>'+
      (myO.length?'<div class="rows">'+myO.map(o=>row(o,true)).join('')+'</div>':'<div class="empty">\u0417\u0430\u043f\u0440\u043e\u0441\u043e\u0432 \u043d\u0435\u0442</div>')+
      '<div class="sec">\u0417\u0430\u043f\u0440\u043e\u0441\u044b \u0438\u0433\u0440\u043e\u043a\u043e\u0432</div>'+(all.length?'<div class="rows">'+all.map(o=>row(o,false)).join('')+'</div>':'<div class="empty">\u041f\u043e\u043a\u0430 \u043d\u0438\u043a\u0442\u043e \u043d\u0435 \u043f\u043e\u043a\u0443\u043f\u0430\u0435\u0442</div>');
  }
  return b;
}
ACT.mkMine=el=>{mk.mine=el.dataset.s;rerenderMk()};
ACT.cancelOrder=el=>run('orderCancel',{id:el.dataset.id},{btn:el,ok:()=>loadPub('orders')});

/* ---------- \u0438\u0441\u0442\u043e\u0440\u0438\u044f \u0441\u0434\u0435\u043b\u043e\u043a ---------- */
async function loadHist(){try{histCache={t:now(),list:await salesHistory(Net.me.uid)};rerenderMk()}catch(e){}}
function mkHist(){
  const l=histCache.list;const sold=mk.hist==='sold';
  const seg='<div class="pad" style="margin:4px 0 12px"><div class="segbox"><button class="'+(sold?'on':'')+'" data-act="mkHist" data-s="sold">\u0418\u0441\u0442\u043e\u0440\u0438\u044f \u043f\u0440\u043e\u0434\u0430\u0436</button><button class="'+(!sold?'on':'')+'" data-act="mkHist" data-s="bought">\u0418\u0441\u0442\u043e\u0440\u0438\u044f \u043f\u043e\u043a\u0443\u043f\u043e\u043a</button></div></div>';
  if(!l)return seg+'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>';
  const list=l.filter(x=>sold?x.seller===Net.me.uid:x.buyer===Net.me.uid);
  if(!list.length)return seg+'<div class="empty">'+(sold?'\u041f\u0440\u043e\u0434\u0430\u0436 \u043f\u043e\u043a\u0430 \u043d\u0435 \u0431\u044b\u043b\u043e':'\u041f\u043e\u043a\u0443\u043f\u043e\u043a \u043f\u043e\u043a\u0430 \u043d\u0435 \u0431\u044b\u043b\u043e')+'</div>';
  return seg+'<div class="rows">'+list.map(x=>{
    const it=x.it||{};const vis=x.kind==='plate'&&it.pl?'<div style="width:104px;flex:none">'+plateHTML(it)+'</div>':'<span class="ico" style="background:var(--card2);width:64px">'+(it.v?lotVis({kind:x.kind,it},64,44):ic('tag'))+'</span>';
    const name=x.kind==='plate'&&it.pl?plateText(it.pl):it.v?((x.kind==='skin'?SKINS:STICKERS)[it.v]||{}).n||'':'';
    return'<div class="row">'+vis+'<div class="mid"><div class="tt">'+esc(name)+'</div><div class="ss">'+(sold?'\u041a\u0443\u043f\u0438\u043b '+esc(x.bnick||'\u0438\u0433\u0440\u043e\u043a')+' \u00b7 \u0432\u0430\u043c '+(x.cur==='coin'?fmt:blatText)(x.price-x.fee)+' (\u043a\u043e\u043c\u0438\u0441\u0441\u0438\u044f '+fmtN(x.fee)+')':'\u041f\u0440\u043e\u0434\u0430\u0432\u0435\u0446 '+esc(x.snick||'\u0438\u0433\u0440\u043e\u043a'))+'</div><div class="ey">'+dateRu(x.t)+'</div></div><div class="end"><span class="val" style="color:'+(sold?'var(--green)':'var(--text)')+'">'+(sold?'+':'\u2212')+(x.cur==='coin'?fmt:blatText)(sold?x.price-x.fee:x.price)+'</span></div></div>'}).join('')+'</div>';
}
ACT.mkHist=el=>{mk.hist=el.dataset.s;rerenderMk()};

/* ---------- \u0432\u044b\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u043d\u0430 \u0440\u044b\u043d\u043e\u043a (\u0438\u0437 \u0438\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044f) ---------- */
ACT.sell=el=>{
  const k=el.dataset.k||'plate',id=+el.dataset.id;
  const x=k==='plate'?S.box.find(b=>b.id===id):S.inv.find(b=>b.id===id);if(!x)return;
  if(k==='plate'&&x.pin){toast('\u041d\u043e\u043c\u0435\u0440 \u0437\u0430\u043a\u0440\u0435\u043f\u043b\u0451\u043d. \u041e\u0442\u043a\u0440\u0435\u043f\u0438\u0442\u0435, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u043e\u0434\u0430\u0442\u044c','err');return}
  if(k==='skin'&&L.skinLocked(S,x)){toast('\u042d\u0442\u043e\u0442 \u0441\u043a\u0438\u043d \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d. \u041f\u043e\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0434\u0440\u0443\u0433\u043e\u0439, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u043e\u0434\u0430\u0442\u044c','err');return}
  if(Net.me.mute&&Net.me.mute.m){toast('\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0438\u043b \u0432\u0430\u043c \u0440\u044b\u043d\u043e\u043a','err');return}
  const att=k==='skin'?L.stkOf(S,x):[];const lock=Math.max(x.lockUntil||0,...att.map(i=>i.lockUntil||0));
  if(lock>now()){toast('\u041f\u0435\u0440\u0435\u043f\u0440\u043e\u0434\u0430\u0436\u0430 \u043e\u0442\u043a\u0440\u043e\u0435\u0442\u0441\u044f \u0447\u0435\u0440\u0435\u0437 '+left(lock-now()),'err');return}
  const inv=k!=='plate';const base=appraisalBlat(inv?invLook(x).v+L.stkValue(S,x):x.price);
  const [min,max]=mkBoundsOf(k,x,base);
  const best=bestOrderFor(k,x);
  const name=(inv?esc(invLook(x).n):esc(plateText(x.pl)))+(x.serial?' \u2116 '+x.serial+' \u0438\u0437 '+x.stock:'');
  const sug=[...new Set([Math.max(min,Math.round(base*.9)),base,Math.min(max,Math.round(base*1.25))])];
  Sheet.open({title:'\u041f\u0440\u043e\u0434\u0430\u0442\u044c \u043d\u0430 \u0440\u044b\u043d\u043a\u0435',lead:name+' \u00b7 \u043e\u0446\u0435\u043d\u043a\u0430 '+blatText(base)+' \u00b7 \u043a\u043e\u0440\u0438\u0434\u043e\u0440 '+fmtN(min)+'\u2013'+blatText(max),body:
    (inv?'<div style="display:grid;place-items:center">'+invPreview(x,240,130)+'</div>':'<div class="pad" style="margin-bottom:12px">'+plateHTML(x)+'</div>')+
    (best&&best.price>=min&&best.price<=max?'<div class="row" style="margin:0 var(--g) 12px;width:auto;background:rgba(48,209,88,.14)"><div class="mid"><div class="tt" style="font-size:16px">\u0415\u0441\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 '+blatText(best.price)+'</div><div class="ss">\u041f\u043e\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0446\u0435\u043d\u0443 \u043d\u0435 \u0432\u044b\u0448\u0435 \u2014 \u043f\u0440\u043e\u0434\u0430\u0441\u0442\u0441\u044f \u0441\u0440\u0430\u0437\u0443</div></div><button class="pill" data-act="sellAt" data-p="'+best.price+'">\u0412\u0437\u044f\u0442\u044c</button></div>':'')+
    '<div class="field"><label for="ask">\u0426\u0435\u043d\u0430 \u0434\u043b\u044f \u043f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044f, \u0431\u043b\u0430\u0442\u0430 ('+fmtN(min)+'\u2013'+fmtN(max)+')</label><input class="inp num" id="ask" inputmode="numeric" value="'+base+'" data-on="ask"></div>'+
    '<div class="pad" style="display:flex;gap:8px;flex-wrap:wrap">'+sug.map(v=>'<button class="pill" data-act="sellAt" data-p="'+v+'">'+blatText(v)+'</button>').join('')+'</div>'+
    '<div class="group" style="margin-top:12px" id="ask-sum"></div>'+
    '<div class="foot"><button class="btn pri wide" data-act="doList" data-k="'+k+'" data-id="'+id+'">\u0412\u044b\u0441\u0442\u0430\u0432\u0438\u0442\u044c</button><button class="btn wide" data-act="sheetx">\u041e\u0442\u043c\u0435\u043d\u0430</button></div>'});
  ON.ask();
};
ON.ask=()=>{const i=$('ask');const n=$('ask-sum');if(!i||!n)return;const v=numIn(i.value);const fee=v>0?mkFeeOf(v):0;
  n.innerHTML='<div class="li noic"><span class="lt">\u041f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044c \u0437\u0430\u043f\u043b\u0430\u0442\u0438\u0442</span><span class="lv num">'+blatText(v)+'</span></div><div class="li noic"><span class="lt">\u041a\u043e\u043c\u0438\u0441\u0441\u0438\u044f \u0440\u044b\u043d\u043a\u0430 '+mkFeePct()+'%</span><span class="lv num">\u2212'+fmtN(fee)+'</span></div><div class="li noic"><span class="lt"><b>\u0412\u044b \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435</b></span><span class="lv num" style="color:var(--green);font-weight:700">'+blatText(Math.max(0,v-fee))+'</span></div>'};
ACT.sellAt=el=>{const i=$('ask');if(i){i.value=el.dataset.p;ON.ask()}};
ACT.doList=el=>{const ask=numIn($('ask').value);if(!(ask>=1)){toast('\u0426\u0435\u043d\u0430 \u043e\u0442 '+blatText(1),'err');return}run('list',{kind:el.dataset.k,id:+el.dataset.id,ask},{btn:el,ok:()=>{Sheet.close();if(lastDrop&&lastDrop.id===+el.dataset.id)lastDrop=null;loadPub('market');loadPub('orders')}})};
function bestOrderFor(k,x){
  const key=k==='plate'?'p:'+x.pl.c+':'+x.m:x.v;
  return(Net.orders||[]).filter(o=>o.uid!==Net.me.uid&&o.kind===k&&(k==='plate'?((o.spec.c==='*'||o.spec.c===x.pl.c)&&o.spec.m===x.m&&x.f<WEARS[o.spec.w].max):o.key===key)).sort((a,b)=>b.price-a.price)[0]||null;
}

/* ---------- \u0437\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443 ---------- */
let ordF={kind:'plate',c:'*',m:1,w:4,v:''};
ACT.newOrder=el=>{ordF.kind=el.dataset.k||'plate';if(el.dataset.v)ordF.v=el.dataset.v;showOrderSheet()};
function showOrderSheet(){
  const k=ordF.kind;const inv=k!=='plate';
  const defs=k==='skin'?SKINS:STICKERS;
  if(inv&&!defs[ordF.v])ordF.v=Object.keys(defs).find(x=>!defs[x].free);
  Sheet.open({title:'\u0417\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443',body:
    '<div class="pad" style="margin-bottom:12px"><div class="segbox">'+[['plate','\u041d\u043e\u043c\u0435\u0440'],['skin','\u0421\u043a\u0438\u043d'],['sticker','\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0430']].map(s=>'<button class="'+(k===s[0]?'on':'')+'" data-act="ordKind" data-k="'+s[0]+'">'+s[1]+'</button>').join('')+'</div></div>'+
    (k==='plate'?
      '<div class="field"><label>\u0421\u0442\u0440\u0430\u043d\u0430</label><select class="inp" data-on="ordC"><option value="*">\u041b\u044e\u0431\u0430\u044f</option>'+COUNTRIES.map(c=>'<option value="'+c+'"'+(ordF.c===c?' selected':'')+'>'+CN_SHORT[c]+'</option>').join('')+'</select></div>'+
      '<div class="field"><label>\u041c\u0430\u0442\u0435\u0440\u0438\u0430\u043b</label><select class="inp" data-on="ordM">'+MATS.map((m,i)=>'<option value="'+i+'"'+(ordF.m===i?' selected':'')+'>'+m.n+'</option>').join('')+'</select></div>'+
      '<div class="field"><label>\u0418\u0437\u043d\u043e\u0441 \u043d\u0435 \u0445\u0443\u0436\u0435</label><select class="inp" data-on="ordW">'+WEARS.map((w,i)=>'<option value="'+i+'"'+(ordF.w===i?' selected':'')+'>'+(i===4?'\u041b\u044e\u0431\u043e\u0439':w.n+' ('+w.k+')')+'</option>').join('')+'</select></div>'
    :'<div class="field"><label>\u041f\u0440\u0435\u0434\u043c\u0435\u0442</label><select class="inp" data-on="ordV">'+Object.keys(defs).filter(x=>!defs[x].free).map(x=>'<option value="'+x+'"'+(ordF.v===x?' selected':'')+'>'+esc(defs[x].n)+(k==='skin'?' ('+(x.startsWith('car')?'\u043c\u0430\u0448\u0438\u043d\u0430':'\u043f\u0438\u0442\u0431\u0430\u0439\u043a')+')':'')+' \u00b7 \u043e\u0446\u0435\u043d\u043a\u0430 '+blatText(appraisalBlat(defs[x].v))+'</option>').join('')+'</select></div>')+
    '<div class="rowf" style="margin:0 var(--g)"><div class="field" style="margin:0"><label>\u0426\u0435\u043d\u0430 \u0437\u0430 \u0448\u0442\u0443\u043a\u0443, \u0431\u043b\u0430\u0442\u0430</label><input class="inp num" id="ordP" inputmode="numeric" placeholder="25" data-on="ordSum"></div><div class="field" style="margin:0;flex:.5"><label>\u0421\u043a\u043e\u043b\u044c\u043a\u043e</label><input class="inp num" id="ordQ" inputmode="numeric" value="1" data-on="ordSum"></div></div>'+
    '<p class="note" id="ord-sum">\u0421\u0443\u043c\u043c\u0430 \u0440\u0435\u0437\u0435\u0440\u0432\u0438\u0440\u0443\u0435\u0442\u0441\u044f \u0441\u0440\u0430\u0437\u0443. \u041e\u0442\u043c\u0435\u043d\u0438\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441 \u043c\u043e\u0436\u043d\u043e \u0432 \u043b\u044e\u0431\u043e\u0439 \u043c\u043e\u043c\u0435\u043d\u0442 \u2014 \u0431\u043b\u0430\u0442 \u0432\u0435\u0440\u043d\u0451\u0442\u0441\u044f.</p>'+
    '<div class="foot"><button class="btn pri wide" data-act="ordGo">\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441</button></div>'});
}
ON.ordSum=()=>{const p=numIn(($('ordP')||{}).value),q=Math.max(1,numIn(($('ordQ')||{}).value));const n=$('ord-sum');if(n)n.textContent='\u0411\u0443\u0434\u0435\u0442 \u0437\u0430\u0440\u0435\u0437\u0435\u0440\u0432\u0438\u0440\u043e\u0432\u0430\u043d\u043e '+blatText(p*q)+'. \u041e\u0441\u0442\u0430\u043d\u0435\u0442\u0441\u044f '+blatText(Math.max(0,L.marketFunds(S,now())-p*q))+'. \u041e\u0442\u043c\u0435\u043d\u0438\u0442\u044c \u043c\u043e\u0436\u043d\u043e \u0432 \u043b\u044e\u0431\u043e\u0439 \u043c\u043e\u043c\u0435\u043d\u0442.'};
ACT.ordKind=el=>{ordF.kind=el.dataset.k;showOrderSheet()};
ON.ordCChange=el=>ordF.c=el.value;ON.ordMChange=el=>ordF.m=+el.value;ON.ordWChange=el=>ordF.w=+el.value;ON.ordVChange=el=>ordF.v=el.value;
ACT.ordGo=el=>{
  const price=numIn($('ordP').value),qty=Math.max(1,numIn($('ordQ').value));
  if(price*qty>L.marketFunds(S,now())){toast('\u041d\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 '+blatText(price*qty-L.marketFunds(S,now())),'err');return}
  const p={kind:ordF.kind,price,qty};if(ordF.kind==='plate')Object.assign(p,{c:ordF.c,m:ordF.m,w:ordF.w});else p.v=ordF.v;
  run('order',p,{btn:el,ok:()=>{Sheet.close();loadPub('orders');loadPub('market')}});
};

/* ================= \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u00ab\u0418\u0433\u0440\u044b\u00bb (2.7.3) ================= */
// \u0421\u0432\u0435\u0440\u0445\u0443 \u2014 \u0436\u0438\u0432\u0430\u044f \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u00ab\u0422\u0440\u0430\u0441\u0441\u0430\u00bb \u043f\u043e\u0447\u0442\u0438 \u043d\u0430 \u0432\u0435\u0441\u044c \u044d\u043a\u0440\u0430\u043d. \u041d\u0438\u0436\u0435 \u2014 \u0436\u0438\u0432\u0430\u044f \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u00ab\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b\u00bb: \u043f\u043e \u043d\u0435\u0439 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043a\u0430\u0442\u0430\u043b\u043e\u0433,
// \u0432 \u043a\u0430\u0442\u0430\u043b\u043e\u0433\u0435 \u2014 \u043e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0441 \u0436\u0438\u0432\u044b\u043c \u043f\u0440\u0435\u0432\u044c\u044e \u0438 \u043a\u043d\u043e\u043f\u043a\u0430 \u00ab\u0418\u0433\u0440\u0430\u0442\u044c\u00bb. \u041b\u0438\u043c\u0438\u0442\u044b: \u0442\u0440\u0430\u0441\u0441\u0430 \u0434\u043e 40 000 \u0437\u0430 12 \u0447, \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b \u2014 \u0435\u0449\u0451 \u0434\u043e 60 000.
const MINIS=[
  {id:'rider',n:'Rider',s:'\u0424\u043b\u0438\u043f\u044b, \u0442\u0440\u0430\u043c\u043f\u043b\u0438\u043d\u044b \u0438 \u043a\u0430\u043d\u0438\u0441\u0442\u0440\u044b \u0441 \u0442\u043e\u043f\u043b\u0438\u0432\u043e\u043c',d:'\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0433\u0430\u0437, \u043f\u0440\u044b\u0433\u0430\u0439\u0442\u0435 \u0441 \u0442\u0440\u0430\u043c\u043f\u043b\u0438\u043d\u043e\u0432 \u0438 \u043a\u0440\u0443\u0442\u0438\u0442\u0435 \u0441\u0430\u043b\u044c\u0442\u043e \u0432 \u0432\u043e\u0437\u0434\u0443\u0445\u0435: \u0433\u0430\u0437 \u2014 \u0432\u043f\u0435\u0440\u0451\u0434, \u0442\u043e\u0440\u043c\u043e\u0437 \u2014 \u043d\u0430\u0437\u0430\u0434. \u0427\u0438\u0441\u0442\u043e\u0435 \u043f\u0440\u0438\u0437\u0435\u043c\u043b\u0435\u043d\u0438\u0435 \u0434\u0430\u0451\u0442 \u043a\u043e\u043c\u0431\u043e.',gi:'linear-gradient(145deg,#ff9f0a,#ff6b00)',i:'car',pay:1},
  {id:'stunt',n:'\u0421\u0442\u0430\u043d\u0442',s:'\u0412\u0438\u043b\u043b\u0438, \u0442\u0440\u044e\u043a\u0438 \u0438 \u043a\u043e\u043c\u0431\u043e \u043d\u0430 \u043f\u0438\u0442\u0431\u0430\u0439\u043a\u0435',d:'\u041f\u043e\u0434\u043d\u0438\u043c\u0438\u0442\u0435 \u043f\u0435\u0440\u0435\u0434\u043d\u0435\u0435 \u043a\u043e\u043b\u0435\u0441\u043e \u0438 \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u0431\u0430\u043b\u0430\u043d\u0441: \u0433\u0430\u0437 \u2014 \u0432\u044b\u0448\u0435, \u0442\u043e\u0440\u043c\u043e\u0437 \u2014 \u043d\u0438\u0436\u0435. \u0427\u0435\u043c \u0434\u043e\u043b\u044c\u0448\u0435 \u0432\u0438\u043b\u043b\u0438, \u0442\u0435\u043c \u0431\u043e\u043b\u044c\u0448\u0435 \u043e\u0447\u043a\u043e\u0432.',gi:'linear-gradient(145deg,#0a84ff,#0050c8)',i:'bike',pay:1},
  {id:'gas',n:'\u0413\u0430\u0437 \u0432 \u043f\u043e\u043b',s:'\u041a\u0442\u043e \u0431\u044b\u0441\u0442\u0440\u0435\u0435 \u0436\u043c\u0451\u0442 \u0433\u0430\u0437: \u043f\u0440\u043e\u0442\u0438\u0432 \u0431\u043e\u0442\u0430 \u0438\u043b\u0438 \u0441 \u0434\u0440\u0443\u0437\u044c\u044f\u043c\u0438',d:'\u0416\u043c\u0438\u0442\u0435 \u043a\u0430\u043a \u043c\u043e\u0436\u043d\u043e \u0447\u0430\u0449\u0435. \u041c\u043e\u0436\u043d\u043e \u043f\u0440\u043e\u0442\u0438\u0432 \u0431\u043e\u0442\u0430 \u0438\u043b\u0438 \u0441 \u0434\u0440\u0443\u0437\u044c\u044f\u043c\u0438 \u043d\u0430 \u043e\u0434\u043d\u043e\u043c \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0435 \u2014 \u043e\u0442 1 \u0434\u043e 4 \u0438\u0433\u0440\u043e\u043a\u043e\u0432.',gi:'linear-gradient(145deg,#ff453a,#b3150d)',i:'speed',pl:'\u043e\u0442 1 \u0434\u043e 4 \u0438\u0433\u0440\u043e\u043a\u043e\u0432'},
  {id:'tote',n:'\u0422\u043e\u0442\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440',s:'\u0428\u0435\u0441\u0442\u044c \u043c\u0430\u0448\u0438\u043d, \u0447\u0435\u0441\u0442\u043d\u044b\u0435 \u043a\u043e\u044d\u0444\u0444\u0438\u0446\u0438\u0435\u043d\u0442\u044b \u043e\u0442 \u00d72 \u0434\u043e \u00d720',d:'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043c\u0430\u0448\u0438\u043d\u0443 \u0438 \u0441\u0442\u0430\u0432\u043a\u0443. \u041a\u043e\u044d\u0444\u0444\u0438\u0446\u0438\u0435\u043d\u0442\u044b \u0447\u0435\u0441\u0442\u043d\u044b\u0435 \u0438 \u0432\u0438\u0434\u043d\u044b \u0437\u0430\u0440\u0430\u043d\u0435\u0435, \u0433\u043e\u043d\u043a\u0443 \u0432\u0438\u0434\u043d\u043e \u0446\u0435\u043b\u0438\u043a\u043e\u043c.',gi:'linear-gradient(145deg,#30d158,#0f7a2b)',i:'flag',pl:'\u0441\u0442\u0430\u0432\u043a\u0430 \u043e\u0442 100'},
  {id:'clicker',n:'\u041a\u043b\u0438\u043a\u0435\u0440',s:'\u041c\u0438\u043d\u0443\u0442\u0430 \u043a\u043b\u0438\u043a\u043e\u0432: \u043a\u0430\u0436\u0434\u044b\u0439 \u043a\u043b\u0438\u043a \u2014 10 \u043c\u043e\u043d\u0435\u0442',d:'\u041c\u0438\u043d\u0443\u0442\u0430 \u043d\u0430 \u0442\u043e, \u0447\u0442\u043e\u0431\u044b \u043d\u0430\u0436\u0430\u0442\u044c \u043a\u0430\u043a \u043c\u043e\u0436\u043d\u043e \u0431\u043e\u043b\u044c\u0448\u0435 \u0440\u0430\u0437. \u041a\u0430\u0436\u0434\u044b\u0439 \u043a\u043b\u0438\u043a \u2014 10 \u043c\u043e\u043d\u0435\u0442. \u0412\u0445\u043e\u0434 \u2014 5 \u043a\u043b\u044e\u0447\u0435\u0439.',gi:'linear-gradient(145deg,#ffd60a,#d99a00)',i:'tap',pl:'5 \u043a\u043b\u044e\u0447\u0435\u0439'}
];
const GAMES=MINIS.filter(g=>g.id==='rider'||g.id==='stunt'||g.id==='gas');
RENDER.games=()=>{
  const el=$('t-games');const t=now();
  const caps=L.gameCaps(S),earned=L.gameEarned(S,t),tEarn=L.trkEarned(S,t),rs=L.gameReset(S,t);
  const keyP=S.games.acc/L.KEY_EVERY;
  const ge=g=>L.winFresh(S,t)?0:(+S.games.w.e[g]||0);
  const trk=S.track||{att:0,bestPct:0,bestMs:0,sec:{}};
  const trkStat=trk.bestMs>0?'\u041b\u0443\u0447\u0448\u0435\u0435 \u0432\u0440\u0435\u043c\u044f '+L.fmtMs(trk.bestMs):(trk.att>0?'\u041b\u0443\u0447\u0448\u0438\u0439 \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441 '+(trk.bestPct||0)+'%':'4 \u0443\u0447\u0430\u0441\u0442\u043a\u0430 \u00b7 3 \u0434\u043e\u0440\u043e\u0433\u0438');
  const bar=(v,c,col)=>'<div class="bar" style="margin-top:8px"><i style="width:'+(c?Math.min(100,v/c*100):0).toFixed(1)+'%'+(col?';background:'+col:'')+'"></i></div>';
  el.innerHTML=topHTML('\u0418\u0433\u0440\u044b')+
    '<div class="gx-hero">'+
      '<canvas data-live="track"></canvas>'+
      '<span class="badge gx-badge">'+ic('flag')+esc(trkStat)+'</span>'+
      '<div class="gx-tx">'+
        '<h2>\u0422\u0440\u0430\u0441\u0441\u0430</h2>'+
        '<div class="gx-sub">Rider \u2192 \u0414\u0440\u0430\u0433 \u2192 \u0421\u0442\u0430\u043d\u0442 \u2192 \u0413\u0430\u0437 \u0432 \u043f\u043e\u043b</div>'+
        '<button class="btn pri wide gx-play" data-act="trkPlay">'+ic('play')+'\u0418\u0433\u0440\u0430\u0442\u044c</button>'+
        '<div class="gx-row">'+
          '<button class="btn md" data-act="trkTut">'+(trk.tut?'':ic('gift'))+'\u041e\u0431\u0443\u0447\u0435\u043d\u0438\u0435</button>'+
          '<button class="btn md" data-act="trkPracSheet">\u041f\u0440\u0430\u043a\u0442\u0438\u043a\u0430</button>'+
          '<button class="btn md" data-act="trkBoard">'+ic('crown')+'\u0420\u0435\u043a\u043e\u0440\u0434\u044b</button>'+
        '</div>'+
      '</div>'+
    '</div>'+
    (trk.tut?'':'<p class="note" style="margin-top:8px">\u041e\u0431\u0443\u0447\u0435\u043d\u0438\u0435: 2 \u043c\u0438\u043d\u0443\u0442\u044b, \u0438\u0433\u0440\u0430 \u043f\u043e\u0434\u0441\u043a\u0430\u0436\u0435\u0442 \u043a\u0430\u0436\u0434\u043e\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435. \u041d\u0430\u0433\u0440\u0430\u0434\u0430 '+fmt(L.TRK_TUT.reward)+' \u043e\u0434\u0438\u043d \u0440\u0430\u0437.</p>')+
    '<button class="gx-mini" data-act="miniCat" aria-label="\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b">'+
      '<canvas data-live="mini"></canvas>'+
      '<div class="gx-tx"><h2>\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b</h2><div class="gx-sub"><span data-live-name>Rider</span> \u00b7 \u0435\u0449\u0451 '+(MINIS.length-1)+' \u2014 \u043d\u0430\u0436\u043c\u0438\u0442\u0435, \u0447\u0442\u043e\u0431\u044b \u0432\u044b\u0431\u0440\u0430\u0442\u044c</div></div>'+
    '</button>'+
    secH('\u0417\u0430\u0440\u0430\u0431\u043e\u0442\u043e\u043a \u0437\u0430 12 \u0447\u0430\u0441\u043e\u0432')+
    '<div class="rows">'+
      '<div class="row"><span class="ico" style="background:var(--accent);color:var(--on-accent)">'+ic('flag')+'</span><div class="mid"><div class="tt">\u0422\u0440\u0430\u0441\u0441\u0430</div><div class="ss num">'+fmtN(tEarn)+' \u0438\u0437 '+fmtN(L.TRK_CAP)+'</div>'+bar(tEarn,L.TRK_CAP)+'</div></div>'+
      '<div class="row"><span class="ico" style="background:var(--green)">'+ic('coin')+'</span><div class="mid"><div class="tt">\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b</div><div class="ss num">'+fmtN(earned)+' \u0438\u0437 '+fmtN(L.GAME_TOTAL)+(rs?' \u00b7 \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u0441\u044f \u0447\u0435\u0440\u0435\u0437 <span data-left="'+rs+'">'+left(rs-t)+'</span>':'')+'</div>'+bar(earned,L.GAME_TOTAL,'linear-gradient(90deg,#7fe26a,var(--green))')+'</div></div>'+
      L.PAY_GAMES.map(id=>{const g=MINIS.find(x=>x.id===id);const e=ge(id),c=caps[id];return'<div class="row"><span class="ico" style="background:'+g.gi+'">'+ic(g.i)+'</span><div class="mid"><div class="tt">'+g.n+(S.fav.includes(id)?' <span style="color:var(--pink);width:16px;height:16px;display:inline-block;vertical-align:-2px">'+ic('heart')+'</span>':'')+'</div><div class="ss num">'+fmtN(e)+' \u0438\u0437 '+fmtN(c)+'</div>'+bar(e,c)+'</div></div>'}).join('')+
      '<div class="row"><span class="ico" style="background:var(--teal)">'+ic('key')+'</span><div class="mid"><div class="tt">\u041a\u043b\u044e\u0447 \u0437\u0430 \u043a\u0430\u0436\u0434\u044b\u0435 '+fmtN(L.KEY_EVERY)+' \u043c\u043e\u043d\u0435\u0442</div><div class="ss num">\u0414\u043e \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0433\u043e \u043a\u043b\u044e\u0447\u0430 '+fmtN(L.KEY_EVERY-S.games.acc)+'</div>'+bar(keyP,1,'linear-gradient(90deg,#6fe6ef,var(--teal))')+'</div></div>'+
    '</div>'+
    '<p class="note">\u0422\u0440\u0430\u0441\u0441\u0430 \u2014 \u0434\u043e '+fmt(L.TRK_CAP)+' \u0437\u0430 12 \u0447\u0430\u0441\u043e\u0432, \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b \u2014 \u0435\u0449\u0451 \u0434\u043e '+fmt(L.GAME_TOTAL)+' \u0441\u0432\u0435\u0440\u0445\u0443. \u0421\u0435\u0440\u0434\u0435\u0447\u043a\u043e \u0432 \u043a\u0430\u0442\u0430\u043b\u043e\u0433\u0435 \u0443\u0432\u0435\u043b\u0438\u0447\u0438\u0432\u0430\u0435\u0442 \u0434\u043e\u043b\u044e \u043b\u044e\u0431\u0438\u043c\u043e\u0439 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b.</p>'+
    secH('\u0420\u0435\u043a\u043e\u0440\u0434\u044b')+
    '<div class="pad" style="margin-bottom:10px"><button class="gc g-purple" data-act="trkBoard" style="width:100%;min-height:106px;text-align:left;cursor:pointer"><span class="k">\u0422\u0440\u0430\u0441\u0441\u0430 \u00b7 \u0420\u0430\u0439\u043e\u043d (\u0447\u0438\u0441\u0442\u044b\u0439 \u043f\u0440\u043e\u0435\u0437\u0434)</span><span class="t num" style="font-size:28px;font-weight:800">'+(trk.bestMs>0?L.fmtMs(trk.bestMs):(trk.bestPct||0)+'%')+'</span><span class="s">'+(trk.bestMs>0?'\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0442\u0430\u0431\u043b\u0438\u0446\u0443 \u0440\u0435\u043a\u043e\u0440\u0434\u043e\u0432 \u0438 \u043f\u0440\u0438\u0437\u0440\u0430\u043a\u043e\u0432 \u2192':'\u041f\u043e\u043f\u044b\u0442\u043e\u043a: '+fmtN(trk.att||0)+' \u00b7 \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u0434\u043b\u044f \u0442\u0430\u0431\u043b\u0438\u0446\u044b \u043b\u0438\u0434\u0435\u0440\u043e\u0432')+'</span></button></div>'+
    '<div class="grid2">'+[['rider','Rider','g-orange'],['stunt','\u0421\u0442\u0430\u043d\u0442','g-blue']].map(([id,n,g])=>'<div class="gc '+g+'" style="height:120px"><span class="k">'+n+'</span><span class="t num" style="font-size:28px;font-weight:800">'+fmtN(S.games[id].best)+'</span><span class="s">\u043b\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u0435\u0437\u0434</span></div>').join('')+'</div>'+
    secH('\u0421\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430','music')+
    '<div class="rows"><button class="row" data-act="music"><span class="ico" style="background:var(--pink)">'+ic('music')+'</span><div class="mid"><div class="tt">'+(Music.count()?Music.count()+' '+plural(Music.count(),'\u0442\u0440\u0435\u043a','\u0442\u0440\u0435\u043a\u0430','\u0442\u0440\u0435\u043a\u043e\u0432'):'\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0442\u0440\u0435\u043a\u0438')+'</div><div class="ss">\u0421\u0432\u043e\u0438 \u0442\u0440\u0435\u043a\u0438 \u0432 \u0437\u0430\u0435\u0437\u0434\u0430\u0445 \u0438 \u0432 \u043c\u0435\u043d\u044e. \u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043c\u043e\u0436\u043d\u043e \u0447\u0435\u0440\u0435\u0437 \u0431\u043e\u0442\u0430</div></div>'+ic('chev','chev')+'</button></div>';
  hydrateAvas(el);
  // \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u0442\u0440\u0430\u0441\u0441\u044b \u2014 \u0434\u043e \u043d\u0438\u0437\u0430 \u044d\u043a\u0440\u0430\u043d\u0430 \u043d\u0430\u0434 \u043f\u0430\u043d\u0435\u043b\u044c\u044e \u0432\u043a\u043b\u0430\u0434\u043e\u043a, \u0447\u0442\u043e\u0431\u044b \u00ab\u0418\u0433\u0440\u0430\u0442\u044c\u00bb \u0431\u044b\u043b\u043e \u0432\u0438\u0434\u043d\u043e \u0441\u0440\u0430\u0437\u0443
  const fitHero=()=>{const h=el.querySelector('.gx-hero'),d=$('dock');if(!h)return;const top=h.getBoundingClientRect().top+window.scrollY;const dh=d?d.getBoundingClientRect().height:80;h.style.height=Math.max(400,Math.min(760,Math.round(window.innerHeight-top-dh-26)))+'px'};
  requestAnimationFrame(()=>{fitHero();Live.attach(el)});
};
// \u043a\u0430\u0442\u0430\u043b\u043e\u0433 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440: \u043f\u043b\u0438\u0442\u043a\u0438-\u0438\u043a\u043e\u043d\u043a\u0438; \u043f\u043e \u043f\u043b\u0438\u0442\u043a\u0435 \u2014 \u043e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0441 \u0436\u0438\u0432\u044b\u043c \u043f\u0440\u0435\u0432\u044c\u044e \u0438 \u043a\u043d\u043e\u043f\u043a\u043e\u0439 \u00ab\u0418\u0433\u0440\u0430\u0442\u044c\u00bb
function renderMinis(el){
  el.innerHTML='<div class="gx-grid">'+MINIS.map(g=>'<button class="gx-tile" data-act="miniOpen" data-g="'+g.id+'"><span class="gx-ic" style="background:'+g.gi+'">'+ic(g.i)+'</span><span class="gx-nm">'+g.n+'</span></button>').join('')+'</div>'+
    '<p class="note">\u0421\u043a\u043e\u0440\u043e \u2014 \u0441\u0432\u043e\u0439 \u0440\u0435\u0434\u0430\u043a\u0442\u043e\u0440 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440.</p>';
}
ACT.miniCat=()=>{Page.push('minis','\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b',renderMinis)};
ACT.miniOpen=el=>{
  const g=MINIS.find(x=>x.id===el.dataset.g);if(!g)return;
  const fav=S.fav.includes(g.id);
  Sheet.open({title:g.n,
    body:'<div class="pad"><div class="gx-prev"><canvas data-live="'+g.id+'"></canvas></div>'+
      '<p style="font:500 16px/1.4 var(--f-ui);margin:12px 2px 6px">'+esc(g.d)+'</p>'+
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 14px">'+
        (g.pay?'<span class="pill">'+ic('star')+'1 \u043e\u0447\u043a\u043e = 1 \u043c\u043e\u043d\u0435\u0442\u0430</span><span class="pill">\u0434\u043e '+fmtN(L.gameCaps(S)[g.id])+' \u0437\u0430 12 \u0447</span>':'<span class="pill">'+ic('person2')+esc(g.pl||'')+'</span>')+
        (g.pay?'<button class="pill'+(fav?' on':'')+'" data-act="fav" data-g="'+g.id+'">'+ic(fav?'heart':'heartO')+(fav?'\u041b\u044e\u0431\u0438\u043c\u0430\u044f':'\u0412 \u043b\u044e\u0431\u0438\u043c\u044b\u0435')+'</button>':'')+
      '</div>'+
      '<button class="btn pri wide" data-act="miniPlay" data-g="'+g.id+'">'+ic('play')+'\u0418\u0433\u0440\u0430\u0442\u044c</button></div>'});
  requestAnimationFrame(()=>Live.attach(document.querySelector('.sheet')||document));
};
ACT.miniPlay=el=>{
  const g=el.dataset.g;Sheet.close&&Sheet.close();
  if(g==='tote'){ACT.inv_tote();return}
  if(g==='clicker'){ACT.inv_clicker();return}
  if(g==='gas'){Games.gas();return}
  if(Net.status!=='on'){toast('\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c. \u0417\u0430\u0435\u0437\u0434 \u043d\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f','err')}
  Games.open(g);
};
ACT.fav=el=>{const g=el.dataset.g;const on=S.fav.includes(g);if(!on&&S.fav.length>=L.FAV_MAX){toast('\u041b\u044e\u0431\u0438\u043c\u044b\u0445 \u0440\u0435\u0436\u0438\u043c\u043e\u0432 \u043d\u0435 \u0431\u043e\u043b\u044c\u0448\u0435 \u0434\u0432\u0443\u0445. \u0421\u043d\u0438\u043c\u0438\u0442\u0435 \u0441\u0435\u0440\u0434\u0435\u0447\u043a\u043e \u0441 \u0434\u0440\u0443\u0433\u043e\u0433\u043e','err');return}run('fav',{g},{quiet:true,ok:()=>{toast(on?'\u0423\u0431\u0440\u0430\u043d\u043e \u0438\u0437 \u043b\u044e\u0431\u0438\u043c\u044b\u0445':'\u041b\u044e\u0431\u0438\u043c\u0430\u044f \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u0430: \u0435\u0451 \u0434\u043e\u043b\u044f \u043b\u0438\u043c\u0438\u0442\u0430 \u0431\u043e\u043b\u044c\u0448\u0435');Haptic.tick();if(document.querySelector('.sheet [data-act=miniPlay]'))ACT.miniOpen({dataset:{g}})}})};
ACT.play=el=>{const g=el.dataset.g;ACT.miniPlay({dataset:{g}})};
// 2.7.2: \u043f\u0435\u0440\u0432\u044b\u0439 \u0440\u0430\u0437 \u043d\u0430 \u0442\u0440\u0430\u0441\u0441\u0435 \u2014 \u043f\u0440\u0435\u0434\u043b\u0430\u0433\u0430\u0435\u043c \u043e\u0431\u0443\u0447\u0435\u043d\u0438\u0435 (\u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u043d\u0430 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435), \u0432\u044b\u0431\u043e\u0440 \u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u0437\u0430 \u0438\u0433\u0440\u043e\u043a\u043e\u043c
ACT.trkPlay=()=>{
  const trk=S.track||{};
  let asked=false;try{asked=localStorage.getItem('nomera272_tutask')==='1'}catch(e){}
  if(!trk.tut&&!(trk.att>0)&&!asked){
    try{localStorage.setItem('nomera272_tutask','1')}catch(e){}
    Sheet.open({title:'\u041f\u0435\u0440\u0432\u044b\u0439 \u0440\u0430\u0437 \u043d\u0430 \u0442\u0440\u0430\u0441\u0441\u0435?',lead:'\u041a\u043e\u0440\u043e\u0442\u043a\u043e\u0435 \u043e\u0431\u0443\u0447\u0435\u043d\u0438\u0435: \u0438\u0433\u0440\u0430 \u0437\u0430\u043c\u0438\u0440\u0430\u0435\u0442 \u0438 \u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442, \u043a\u0443\u0434\u0430 \u043d\u0430\u0436\u0430\u0442\u044c, \u2014 \u043d\u0430 \u043a\u0430\u0436\u0434\u043e\u043c \u0438\u0437 4 \u0443\u0447\u0430\u0441\u0442\u043a\u043e\u0432. \u041e\u0448\u0438\u0431\u043a\u0438 \u043d\u0435 \u0441\u0442\u0440\u0430\u0448\u043d\u044b.',
      body:'<div class="pad" style="display:grid;gap:10px"><button class="btn pri wide" data-act="trkTut">'+ic('gift')+'\u041f\u0440\u043e\u0439\u0442\u0438 \u043e\u0431\u0443\u0447\u0435\u043d\u0438\u0435 \u00b7 +'+fmt(L.TRK_TUT.reward)+'</button><button class="btn wide" data-act="trkPlayNow">\u0421\u0440\u0430\u0437\u0443 \u0432 \u0437\u0430\u0435\u0437\u0434</button></div>'});
    return;
  }
  ACT.trkPlayNow();
};
ACT.trkPlayNow=()=>{
  Sheet.close&&Sheet.close();
  if(Net.status!=='on')toast('\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c. \u0420\u0435\u043a\u043e\u0440\u0434 \u043d\u0435 \u0437\u0430\u043f\u0438\u0448\u0435\u0442\u0441\u044f','err');
  Games.track({mode:'normal'});
};
ACT.trkTut=()=>{
  Sheet.close&&Sheet.close();
  Games.tut();
};
let trkPracRoad='r1';
function trkPracBody(){
  const trk=S.track||{sec:{}};
  const roads='<div class="pad" style="margin-bottom:10px"><div class="ey" style="margin:0 2px 6px">\u0414\u043e\u0440\u043e\u0433\u0430 \u0434\u043b\u044f Rider \u0438 \u0421\u0442\u0430\u043d\u0442\u0430</div><div class="segbox">'+
    L.TRK_ROAD_IDS.map(r=>'<button class="'+(trkPracRoad===r?'on':'')+'" data-act="trkPracRoad" data-r="'+r+'">'+esc(L.TRK_ROADS[r].n)+'</button>').join('')+'</div></div>';
  const list=L.TRK_MAIN.secs.map(sid=>{
    const m=L.TRK_SECS[sid];
    const key=L.trkSecKey(sid,trkPracRoad);
    const bms=trk.sec&&trk.sec[key]&&trk.sec[key].bestMs;
    const bg=sid==='rider'?'var(--orange)':sid==='drag'?'var(--red)':sid==='tap'?'var(--pink)':'var(--blue)';
    const icon=sid==='stunt'?'bike':sid==='drag'?'flag':sid==='tap'?'tap':'car';
    return '<button class="row" data-act="trkPracGo" data-sec="'+sid+'">'+
      '<span class="ico" style="background:'+bg+'">'+ic(icon)+'</span>'+
      '<div class="mid"><div class="tt">'+esc(m.n)+'</div>'+
      '<div class="ss">'+(m.road?esc(L.TRK_ROADS[trkPracRoad].n)+' \u00b7 ':'')+(bms?'\u0440\u0435\u043a\u043e\u0440\u0434 '+L.fmtMs(bms):'\u0435\u0449\u0451 \u0431\u0435\u0437 \u0432\u0440\u0435\u043c\u0435\u043d\u0438')+'</div></div>'+
      '<span class="pill">\u0421\u0442\u0430\u0440\u0442</span></button>';
  }).join('');
  return roads+'<div class="rows">'+list+'</div>';
}
ACT.trkPracSheet=()=>{
  Sheet.open({
    title:'\u041f\u0440\u0430\u043a\u0442\u0438\u043a\u0430 \u0443\u0447\u0430\u0441\u0442\u043a\u043e\u0432',
    lead:'\u041e\u0442\u0440\u0430\u0431\u043e\u0442\u0430\u0439\u0442\u0435 \u043b\u044e\u0431\u043e\u0439 \u0443\u0447\u0430\u0441\u0442\u043e\u043a \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e. \u0414\u043e\u0440\u043e\u0433\u0443 \u0434\u043b\u044f Rider \u0438 \u0421\u0442\u0430\u043d\u0442\u0430 \u0437\u0434\u0435\u0441\u044c \u043c\u043e\u0436\u043d\u043e \u0432\u044b\u0431\u0440\u0430\u0442\u044c, \u0432 \u0437\u0430\u0435\u0437\u0434\u0435 \u0435\u0451 \u0432\u044b\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u043b\u0443\u0447\u0430\u0439.',
    body:'<div id="trk-prac-box">'+trkPracBody()+'</div>'
  });
};
ACT.trkPracRoad=el=>{trkPracRoad=L.trkRoad(el.dataset.r);const b=$('trk-prac-box');if(b)b.innerHTML=trkPracBody()};
ACT.trkPracGo=el=>{
  const sec=el.dataset.sec||'rider';
  Sheet.close();
  Games.track({mode:'practice',sec,road:trkPracRoad});
};

// 2.7.2: \u0442\u0430\u0431\u043b\u0438\u0446\u044b \u043f\u043e \u0434\u043e\u0440\u043e\u0433\u0430\u043c. \u0422\u0440\u0430\u0441\u0441\u0430, Rider \u0438 \u0421\u0442\u0430\u043d\u0442 \u2014 \u0441\u0432\u043e\u044f \u0442\u0430\u0431\u043b\u0438\u0446\u0430 \u0443 \u043a\u0430\u0436\u0434\u043e\u0439 \u0434\u043e\u0440\u043e\u0433\u0438; \u0414\u0440\u0430\u0433 \u0438 \u00ab\u0413\u0430\u0437 \u0432 \u043f\u043e\u043b\u00bb \u043e\u0431\u0449\u0438\u0435
let trkLbTab='track',trkLbData=null,trkLbRoad='r1';
function trkBotBoard(road){
  const bots=L.trkBots(road);
  const sec={};for(const sid of L.TRK_MAIN.secs)sec[sid]=bots.map(b=>({uid:String(b.uid),nick:b.nick,bot:true,timeMs:b.sec[sid].timeMs,veh:b.veh}));
  return{road,track:bots.map(b=>({uid:String(b.uid),nick:b.nick,bot:true,timeMs:b.timeMs,splits:b.splits,veh:b.veh})),sec};
}
function renderTrkBoardBody(){
  const tabs=[['track','\u0422\u0440\u0430\u0441\u0441\u0430'],['rider','Rider'],['drag','\u0414\u0440\u0430\u0433'],['stunt','\u0421\u0442\u0430\u043d\u0442'],['tap','\u0413\u0430\u0437']];
  const d=trkLbData&&trkLbData.road===trkLbRoad?trkLbData:null;
  const rows=!d?[]:trkLbTab==='track'?(d.track||[]):((d.sec&&d.sec[trkLbTab])||[]);
  const byRoad=trkLbTab==='track'||(L.TRK_SECS[trkLbTab]&&L.TRK_SECS[trkLbTab].road);
  const scope=trkLbTab==='track'?L.trkScopeTrack(trkLbRoad,L.TRK_MAIN.diff):L.trkScopeSec(trkLbTab,L.TRK_MAIN.diff,L.TRK_MAIN.len,trkLbRoad);
  let listHtml='';
  if(!d){
    listHtml='<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c \u0442\u0430\u0431\u043b\u0438\u0446\u0443 \u0440\u0435\u043a\u043e\u0440\u0434\u043e\u0432\u2026</div>';
  }else if(!rows.length){
    listHtml='<div class="empty">\u041f\u043e\u043a\u0430 \u043d\u0435\u0442 \u0437\u0430\u043f\u0438\u0441\u0435\u0439</div>';
  }else{
    listHtml='<div class="rows">'+rows.slice(0,25).map((r,idx)=>{
      const isMe=Net.me&&r.uid===Net.me.uid;
      const plIt=r.veh&&r.veh.plateItem&&r.veh.plateItem.pl?r.veh.plateItem:null;
      const plTxt=(r.veh&&r.veh.plate)||'';
      return '<div class="row trk-lb-row"'+(isMe?' style="box-shadow:inset 0 0 0 1.5px var(--accent)"':'')+'>'+
        '<span class="trk-rk num'+(idx<3?' top'+(idx+1):'')+'">'+(idx+1)+'</span>'+
        '<div class="mid">'+
          '<div class="tt">'+esc(r.nick||'\u0418\u0433\u0440\u043e\u043a')+
            (r.bot?' <span class="trk-bot">\u0431\u043e\u0442</span>':'')+
            (isMe?' <span class="trk-me">\u0432\u044b</span>':'')+
          '</div>'+
          (plIt?'<div class="trk-plw">'+plateHTML(plIt)+'</div>':(plTxt?'<div class="ss">'+esc(plTxt)+'</div>':''))+
        '</div>'+
        '<div class="end" style="display:grid;justify-items:end;gap:5px">'+
          '<b class="num" style="font-size:15px">'+L.fmtMs(r.timeMs)+'</b>'+
          '<button class="pill sm" data-act="trkGhostPlay" data-uid="'+esc(r.uid)+'" data-scope="'+esc(scope)+'" data-sec="'+esc(trkLbTab)+'" data-road="'+trkLbRoad+'">\u041f\u0440\u0438\u0437\u0440\u0430\u043a</button>'+
        '</div>'+
      '</div>';
    }).join('')+'</div>';
  }
  return '<div class="pad" style="margin-bottom:10px"><div class="segbox">'+
    tabs.map(([k,n])=>'<button class="'+(trkLbTab===k?'on':'')+'" data-act="trkLbSw" data-k="'+k+'">'+n+'</button>').join('')+
    '</div>'+
    (byRoad?'<div class="segbox" style="margin-top:8px">'+L.TRK_ROAD_IDS.map(r=>'<button class="'+(trkLbRoad===r?'on':'')+'" data-act="trkLbRoad" data-r="'+r+'">'+esc(L.TRK_ROADS[r].n)+'</button>').join('')+'</div>'
      :'<p class="note" style="margin:8px 2px 0">'+(trkLbTab==='drag'?'\u0414\u0440\u0430\u0433':'\u00ab\u0413\u0430\u0437 \u0432 \u043f\u043e\u043b\u00bb')+' \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432 \u043d\u0430 \u0432\u0441\u0435\u0445 \u0434\u043e\u0440\u043e\u0433\u0430\u0445 \u2014 \u0442\u0430\u0431\u043b\u0438\u0446\u0430 \u043e\u0431\u0449\u0430\u044f.</p>')+
    '</div>'+
    listHtml+
    '<p class="note">\u0412\u0441\u0435 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u044b \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u044e\u0442\u0441\u044f \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c \u043f\u043e \u0437\u0430\u043f\u0438\u0441\u0438 \u043d\u0430\u0436\u0430\u0442\u0438\u0439. \u0421\u043e\u043f\u0435\u0440\u043d\u0438\u043a\u0438 \u0441 \u043f\u043e\u043c\u0435\u0442\u043a\u043e\u0439 \u00ab\u0431\u043e\u0442\u00bb \u0435\u0434\u0443\u0442 \u043f\u043e \u0442\u0435\u043c \u0436\u0435 \u043f\u0440\u0430\u0432\u0438\u043b\u0430\u043c \u0444\u0438\u0437\u0438\u043a\u0438 \u0431\u0435\u0437 \u043f\u043e\u0434\u043a\u0440\u0443\u0442\u043a\u0438 \u0438 \u0443\u0441\u0442\u0443\u043f\u0430\u044e\u0442 \u043c\u0435\u0441\u0442\u0430 \u0436\u0438\u0432\u044b\u043c \u0438\u0433\u0440\u043e\u043a\u0430\u043c \u043f\u043e \u043c\u0435\u0440\u0435 \u0440\u043e\u0441\u0442\u0430 \u043e\u043d\u043b\u0430\u0439\u043d\u0430.</p>';
}
async function trkLbLoad(){
  const rd=trkLbRoad;
  try{trkLbData=await call('pub.track',{diff:L.TRK_MAIN.diff,len:L.TRK_MAIN.len,road:rd});if(!trkLbData.road)trkLbData.road=rd}
  catch(e){trkLbData=trkBotBoard(rd)}
  if(rd!==trkLbRoad)return;
  const box=$('trk-lb-box');if(box)box.innerHTML=renderTrkBoardBody();
}
ACT.trkBoard=async()=>{
  trkLbTab='track';
  Sheet.open({title:'\u0420\u0435\u043a\u043e\u0440\u0434\u044b \u00b7 \u0420\u0430\u0439\u043e\u043d',lead:'\u0412\u0440\u0435\u043c\u044f \u0434\u043e \u0442\u044b\u0441\u044f\u0447\u043d\u044b\u0445 \u0434\u043e\u043b\u0435\u0439 \u0441\u0435\u043a\u0443\u043d\u0434\u044b. \u0423 \u043a\u0430\u0436\u0434\u043e\u0439 \u0434\u043e\u0440\u043e\u0433\u0438 \u0441\u0432\u043e\u044f \u0442\u0430\u0431\u043b\u0438\u0446\u0430. \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u041f\u0440\u0438\u0437\u0440\u0430\u043a\u00bb, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u043e\u0435\u0445\u0430\u0442\u044c \u0440\u044f\u0434\u043e\u043c \u0441 \u043c\u0430\u0448\u0438\u043d\u043e\u0439 \u043b\u044e\u0431\u043e\u0433\u043e \u0438\u0433\u0440\u043e\u043a\u0430.',body:'<div id="trk-lb-box">'+renderTrkBoardBody()+'</div>'});
  trkLbLoad();
};
ACT.trkLbSw=el=>{
  trkLbTab=el.dataset.k||'track';
  const box=$('trk-lb-box');if(box)box.innerHTML=renderTrkBoardBody();
};
ACT.trkLbRoad=el=>{
  trkLbRoad=L.trkRoad(el.dataset.r);
  const box=$('trk-lb-box');if(box)box.innerHTML=renderTrkBoardBody();
  trkLbLoad();
};
ACT.trkGhostPlay=async el=>{
  const uid=el.dataset.uid,scope=el.dataset.scope,sec=el.dataset.sec,road=L.trkRoad(el.dataset.road);
  el.disabled=true;
  let ghost=null;
  try{
    const r=await call('pub.track',{ghostUid:uid,scope,road});
    ghost=r&&r.ghost||null;
  }catch(e){
    const b=L.trkBots(road).find(x=>String(x.uid)===String(uid));
    if(b)ghost=sec==='track'?{uid:String(b.uid),nick:b.nick,bot:true,timeMs:b.timeMs,splits:b.splits,replays:b.replays,veh:b.veh}:{uid:String(b.uid),nick:b.nick,bot:true,timeMs:b.sec[sec].timeMs,splits:[b.sec[sec].timeMs],replays:[b.sec[sec].replay],veh:b.veh};
  }
  el.disabled=false;
  if(!ghost||!ghost.replays||!ghost.replays.length){toast('\u0417\u0430\u043f\u0438\u0441\u044c \u043f\u0440\u0438\u0437\u0440\u0430\u043a\u0430 \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u0430','err');return}
  Sheet.close();
  if(sec==='track')Games.track({mode:'normal',ghost,road});
  else Games.track({mode:'practice',sec,ghost,road});
};

/* ---------- \u0441\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430: \u0444\u0430\u0439\u043b\u044b \u043d\u0430 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435 (IndexedDB), \u0442\u0440\u0435\u043a\u0438 \u0438\u0437 \u0431\u043e\u0442\u0430 \u0441\u043a\u0430\u0447\u0438\u0432\u0430\u044e\u0442\u0441\u044f \u0441\u044e\u0434\u0430 \u0436\u0435 ---------- */
// \u041e\u0431\u043b\u043e\u0436\u043a\u0430, \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u0438 \u0438\u0441\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c \u0431\u0435\u0440\u0443\u0442\u0441\u044f \u0438\u0437 \u0442\u0435\u0433\u043e\u0432 mp3 (ID3). \u0415\u0441\u043b\u0438 \u0442\u0435\u0433\u043e\u0432 \u043d\u0435\u0442 \u2014 \u0438\u0437 \u0438\u043c\u0435\u043d\u0438 \u0444\u0430\u0439\u043b\u0430 \u00ab\u0418\u0441\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c \u2014 \u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435\u00bb.
function parseID3(buf){
  try{
    const u=new Uint8Array(buf);if(u.length<10||u[0]!==73||u[1]!==68||u[2]!==51)return null;
    const ver=u[3],ss=(o)=>(u[o]&127)<<21|(u[o+1]&127)<<14|(u[o+2]&127)<<7|(u[o+3]&127);
    const tagEnd=Math.min(u.length,10+ss(6));let o=10;
    if(u[5]&64){o+=ver===4?ss(10):((u[10]<<24|u[11]<<16|u[12]<<8|u[13])+4)}
    const dec=(enc,a,b)=>{const sl=u.subarray(a,b);try{
      if(enc===0)return new TextDecoder('latin1').decode(sl);
      if(enc===3)return new TextDecoder('utf-8').decode(sl);
      if(enc===2)return new TextDecoder('utf-16be').decode(sl);
      return new TextDecoder(sl[0]===0xFE?'utf-16be':'utf-16le').decode(sl[0]===0xFF||sl[0]===0xFE?sl.subarray(2):sl);
    }catch(e){return''}};
    const clean=t=>String(t||'').replace(/\u0000+/g,' ').trim();
    const out={};
    while(o+10<=tagEnd){
      const id=String.fromCharCode(u[o],u[o+1],u[o+2],u[o+3]);if(!/^[A-Z0-9]{4}$/.test(id))break;
      const sz=ver===4?ss(o+4):(u[o+4]<<24|u[o+5]<<16|u[o+6]<<8|u[o+7])>>>0;const a=o+10,e=Math.min(tagEnd,a+sz);
      if(id==='TIT2')out.t=clean(dec(u[a],a+1,e));
      else if(id==='TPE1')out.a=clean(dec(u[a],a+1,e));
      else if(id==='APIC'&&!out.pic){
        const enc=u[a];let q=a+1;while(q<e&&u[q]!==0)q++;const mime=new TextDecoder('latin1').decode(u.subarray(a+1,q))||'image/jpeg';q+=2;
        if(enc===1||enc===2){while(q+1<e&&!(u[q]===0&&u[q+1]===0))q+=2;q+=2}else{while(q<e&&u[q]!==0)q++;q++}
        if(q<e)out.pic=new Blob([u.slice(q,e)],{type:/image\//.test(mime)?mime:'image/jpeg'});
      }
      o=e;
    }
    return out;
  }catch(e){return null}
}
function splitName(n){const m=String(n||'').split(/\s+[\u2014\u2013-]\s+/);return m.length>1?{a:m[0].trim(),t:m.slice(1).join(' \u2014 ').trim()}:{a:'',t:String(n||'').trim()}}
const Music=(()=>{
  let db=null,list=[],audio=null,curId='',ready=null,syncing=null,manual=false;
  const subs=[];const changed=()=>subs.forEach(f=>{try{f()}catch(e){}});
  const arts=new Map();   // id \u2192 objectURL \u043e\u0431\u043b\u043e\u0436\u043a\u0438
  const tone=new Map();   // id \u2192 \u0446\u0432\u0435\u0442 \u0432\u043e\u043b\u043d\u044b \u0438\u0437 \u043e\u0431\u043b\u043e\u0436\u043a\u0438
  const meta=x=>({id:x.id,name:x.name,size:x.size,srv:x.srv||0,t:x.t||'',a:x.a||'',art:!!x.art});
  function open(){
    if(ready)return ready;
    ready=new Promise(res=>{try{const r=indexedDB.open('nomera_music',1);r.onupgradeneeded=()=>r.result.createObjectStore('t',{keyPath:'id'});r.onsuccess=()=>{db=r.result;const tx=db.transaction('t').objectStore('t').getAll();tx.onsuccess=()=>{const all=tx.result||[];list=all.map(meta);all.forEach(x=>{if(x.art)arts.set(x.id,URL.createObjectURL(x.art))});res();changed();list.filter(x=>x.t===''&&!x.tagged).forEach(x=>tagLater(x.id))};tx.onerror=()=>res()};r.onerror=()=>res()}catch(e){res()}});
    return ready;
  }
  open();
  const put=rec=>new Promise((res,rej)=>{const tx=db.transaction('t','readwrite');tx.objectStore('t').put(rec);tx.oncomplete=res;tx.onerror=()=>rej(tx.error||new Error('\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0442\u0440\u0435\u043a'))});
  const drop=id=>new Promise(res=>{const tx=db.transaction('t','readwrite');tx.objectStore('t').delete(id);tx.oncomplete=res;tx.onerror=res});
  const getRec=id=>new Promise(res=>{const tx=db.transaction('t').objectStore('t').get(id);tx.onsuccess=()=>res(tx.result);tx.onerror=()=>res(null)});
  // \u0442\u0435\u0433\u0438 \u0447\u0438\u0442\u0430\u044e\u0442\u0441\u044f \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f \u0432\u043c\u0435\u0441\u0442\u0435 \u0441 \u0442\u0440\u0435\u043a\u043e\u043c
  async function tagRec(rec){
    let t='',a='',art=null;
    try{const head=await rec.blob.slice(0,Math.min(rec.blob.size,3e6)).arrayBuffer();const m=parseID3(head);if(m){t=m.t||'';a=m.a||'';art=m.pic||null}}catch(e){}
    const sp=splitName(rec.name);if(!t)t=sp.t;if(!a)a=sp.a;
    rec.t=t;rec.a=a;rec.tagged=1;if(art&&art.size<3e6)rec.art=art;return rec;
  }
  async function tagLater(id){
    const rec=await getRec(id);if(!rec||rec.tagged)return;await tagRec(rec);try{await put(rec)}catch(e){}
    const x=list.find(y=>y.id===id);if(x){x.t=rec.t;x.a=rec.a;x.art=!!rec.art}if(rec.art&&!arts.has(id))arts.set(id,URL.createObjectURL(rec.art));changed();
  }
  function toneOf(id){
    if(tone.has(id))return tone.get(id);const u=arts.get(id);if(!u){tone.set(id,'');return''}
    tone.set(id,'');const img=new Image();img.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=12;const g=c.getContext('2d');g.drawImage(img,0,0,12,12);const d=g.getImageData(0,0,12,12).data;
      let best=null,bs=-1;for(let i=0;i<d.length;i+=4){const r=d[i],gg=d[i+1],b=d[i+2];const mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);const sat=mx?(mx-mn)/mx:0;const sc=sat*(mx/255);if(sc>bs){bs=sc;best=[r,gg,b]}}
      if(best&&bs>.12){const k=255/Math.max(...best);tone.set(id,'rgb('+best.map(v=>Math.min(255,Math.round(v*Math.min(k,1.35)))).join(',')+')')}changed()}catch(e){}};img.src=u;return'';
  }
  const on=()=>lsGet('nomera2_music')!=='0';
  const menu=()=>lsGet('nomera22_music_menu')==='1';
  const shuffle=()=>lsGet('nomera24_shuffle')==='1';
  // 2.6.1: \u043f\u043e\u0432\u0442\u043e\u0440 \u2014 \u0432\u044b\u043a\u043b / \u0432\u0435\u0441\u044c \u0441\u043f\u0438\u0441\u043e\u043a / \u043e\u0434\u0438\u043d \u0442\u0440\u0435\u043a (\u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e \u0432\u0435\u0441\u044c \u0441\u043f\u0438\u0441\u043e\u043a, \u043a\u0430\u043a \u0431\u044b\u043b\u043e)
  const REP=['off','all','one'];const repeat=()=>{const v=lsGet('nomera26_repeat');return REP.includes(v)?v:'all'};
  let played=new Set();
  const keep=()=>menu()||manual;
  function release(){if(audio){try{audio.pause();audio.removeAttribute('src');audio.load()}catch(e){}audio=null}}
  let srcURL='';
  // Lock screen \u0438 \u0448\u0442\u043e\u0440\u043a\u0430 \u0443\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u0439: \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435, \u043e\u0431\u043b\u043e\u0436\u043a\u0430 \u0438 \u043a\u043d\u043e\u043f\u043a\u0438 (\u0433\u0434\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u044d\u0442\u043e \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442)
  function session(){
    const ms=navigator.mediaSession;if(!ms)return;const c=M.current();if(!c)return;
    try{ms.metadata=new MediaMetadata({title:c.t||c.name,artist:c.a||'\u0412\u044b\u0431\u0438\u0432\u0430\u043d\u0438\u0435 \u043d\u043e\u043c\u0435\u0440\u043e\u0432',album:'\u0421\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430',artwork:arts.get(c.id)?[{src:arts.get(c.id),sizes:'512x512'}]:[]})}catch(e){}
    try{ms.playbackState=M.playing()?'playing':'paused'}catch(e){}
  }
  if(navigator.mediaSession){
    const h=(k,f)=>{try{navigator.mediaSession.setActionHandler(k,f)}catch(e){}};
    h('play',()=>M.toggle());h('pause',()=>M.toggle());h('nexttrack',()=>M.next(true));h('previoustrack',()=>M.prev(true));
    h('seekto',d=>{if(audio&&d&&d.seekTime!=null)audio.currentTime=d.seekTime});
  }
  async function start(id,user){
    await open();if(!db)return;const rec=await getRec(id);if(!rec||!rec.blob)return;
    if(!rec.tagged){await tagRec(rec);try{await put(rec)}catch(e){}const x=list.find(y=>y.id===id);if(x){x.t=rec.t;x.a=rec.a;x.art=!!rec.art}if(rec.art&&!arts.has(id))arts.set(id,URL.createObjectURL(rec.art))}
    release();if(srcURL){URL.revokeObjectURL(srcURL);srcURL=''}
    curId=id;lsSet('nomera25_last',id);played.add(id);srcURL=URL.createObjectURL(rec.blob);audio=new Audio(srcURL);audio.volume=.7;audio.preload='auto';
    audio.setAttribute('playsinline','');
    audio.onended=()=>{M.ended()};audio.onplay=()=>{session();changed()};audio.onpause=()=>{session();changed()};
    audio.ontimeupdate=()=>Island.tick();audio.onloadedmetadata=()=>Island.tick();
    audio.play().catch(()=>{});toneOf(id);session();Island.refresh();changed();
  }
  const idx=()=>list.findIndex(x=>x.id===curId);
  const M={
    count:()=>list.length,list:()=>list,on,menu,shuffle,repeat,sub:f=>subs.push(f),
    setRepeat(v){lsSet('nomera26_repeat',REP.includes(v)?v:'all');changed()},
    // \u043a\u043e\u043d\u0435\u0446 \u0442\u0440\u0435\u043a\u0430: \u00ab\u043e\u0434\u0438\u043d \u0442\u0440\u0435\u043a\u00bb \u2014 \u0437\u0430\u043d\u043e\u0432\u043e, \u00ab\u0432\u0435\u0441\u044c \u0441\u043f\u0438\u0441\u043e\u043a\u00bb \u2014 \u0434\u0430\u043b\u044c\u0448\u0435 \u043f\u043e \u043a\u0440\u0443\u0433\u0443, \u00ab\u0432\u044b\u043a\u043b\u00bb \u2014 \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u043f\u0438\u0441\u043a\u0430 \u0438 \u043f\u0430\u0443\u0437\u0430
    async ended(){
      const r=repeat();
      if(r==='one'&&audio){audio.currentTime=0;audio.play().catch(()=>{});return}
      if(r==='off'){
        const i=idx();let nx=null;
        if(shuffle()){const left=list.filter(x=>!played.has(x.id));nx=left.length?left[Math.floor(Math.random()*left.length)]:null}
        else nx=i>=0&&i<list.length-1?list[i+1]:null;
        if(!nx){played=new Set();if(audio){try{audio.currentTime=0}catch(e){}}session();changed();return}
        await start(nx.id,false);return;
      }
      await M.next(false);
    },
    current:()=>list.find(x=>x.id===curId)||null,
    art:id=>arts.get(id)||'',tone:id=>toneOf(id),
    playing:()=>!!audio&&!audio.paused,
    active:()=>!!audio,
    // 2.5.1: \u043f\u043e\u0434\u0433\u043e\u0442\u043e\u0432\u0438\u0442\u044c \u0442\u0440\u0435\u043a \u0434\u043b\u044f \u043e\u0441\u0442\u0440\u043e\u0432\u043a\u0430 \u0431\u0435\u0437 \u0437\u0432\u0443\u043a\u0430 (\u043f\u043e\u0441\u043b\u0435 \u0437\u0430\u0435\u0437\u0434\u0430 \u043f\u043b\u0435\u0435\u0440 \u0432\u044b\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044f, \u0430 \u0442\u0440\u0435\u043a\u0438 \u043e\u0441\u0442\u0430\u044e\u0442\u0441\u044f)
    async cue(){await open();if(!list.length)return false;if(!M.current()){const l=lsGet('nomera25_last');curId=list.some(x=>x.id===l)?l:list[0].id}return true},
    pos:()=>audio?{t:audio.currentTime||0,d:isFinite(audio.duration)?audio.duration:0}:{t:0,d:0},
    seek(f){if(audio&&isFinite(audio.duration))audio.currentTime=Math.max(0,Math.min(audio.duration-.2,f*audio.duration))},
    set(v){lsSet('nomera2_music',v?'1':'0');if(!v){manual=false;release();changed();Island.refresh()}},
    setMenu(v){lsSet('nomera22_music_menu',v?'1':'0');if(v&&on()&&!audio)M.play();changed()},
    setShuffle(v){lsSet('nomera24_shuffle',v?'1':'0');changed()},
    async add(files){
      await open();if(!db)throw new Error('\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043d\u0435 \u0434\u0430\u0451\u0442 \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0444\u0430\u0439\u043b\u044b');
      let n=0;
      for(const f of files){if(!/^audio\//.test(f.type)&&!/\.(mp3|m4a|aac|wav)$/i.test(f.name)){toast('\u00ab'+f.name+'\u00bb \u2014 \u043d\u0435 \u0430\u0443\u0434\u0438\u043e\u0444\u0430\u0439\u043b','err');continue}if(f.size>40e6){toast('\u00ab'+f.name+'\u00bb \u0431\u043e\u043b\u044c\u0448\u0435 40 \u041c\u0411','err');continue}
        const id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);const name=f.name.replace(/\.[^.]+$/,'');
        const rec=await tagRec({id,name,size:f.size,blob:f});await put(rec);list.push(meta(rec));if(rec.art)arts.set(id,URL.createObjectURL(rec.art));n++;
      }
      changed();return n;
    },
    sync(onStep){
      if(syncing)return syncing;
      syncing=(async()=>{
        await open();if(!db||Net.status!=='on')return{added:0};
        const r=await act('musicList',{});const srv=(r&&r.list)||[];let added=0;
        const ids=new Set(srv.map(t=>t.id));
        for(const x of list.slice())if(x.srv&&!ids.has(x.srv)){await drop(x.id);list=list.filter(y=>y.id!==x.id)}
        for(const t of srv){
          if(list.some(x=>x.srv===t.id))continue;
          if(onStep)onStep(t);
          const blob=await callBlob('musicFile',{id:t.id});
          const id='b'+t.id;const rec=await tagRec({id,name:t.title,size:blob.size,blob,srv:t.id});await put(rec);list.push(meta(rec));if(rec.art)arts.set(id,URL.createObjectURL(rec.art));added++;changed();
        }
        return{added};
      })();
      syncing.finally(()=>{syncing=null;changed()}).catch(()=>{});
      return syncing;
    },
    async del(id){
      await open();if(!db)return;const x=list.find(t=>t.id===id);if(!x)return;
      if(x.srv)await act('musicDel',{id:x.srv});
      if(curId===id){release();curId='';manual=false}
      await drop(id);list=list.filter(t=>t.id!==id);if(arts.has(id)){URL.revokeObjectURL(arts.get(id));arts.delete(id)}changed();Island.refresh();
    },
    async toggle(id){
      if(!on())lsSet('nomera2_music','1');
      if(id&&id!==curId){manual=true;await start(id,true);return}
      if(!audio){if(list.length){manual=true;await start(curId&&M.current()?curId:list[0].id,true)}return}
      if(audio.paused){manual=true;audio.play().catch(()=>{})}else audio.pause();
      changed();
    },
    async next(user){if(!list.length)return;if(user)played=new Set([curId]);const i=idx();let j=(i+1)%list.length;if(shuffle()&&list.length>2){do{j=Math.floor(Math.random()*list.length)}while(j===i)}if(user)manual=true;await start(list[j].id,user)},
    async prev(user){if(!list.length)return;if(audio&&audio.currentTime>4){audio.currentTime=0;return}const i=idx();const pv=list[(i-1+list.length)%list.length].id;if(user)manual=true;await start(pv,user)},
    async play(){
      if(!on()||!list.length)return;await open();if(!db||!list.length)return;
      if(audio&&keep()){if(audio.paused&&!manual)audio.play().catch(()=>{});return}
      await M.next(false);
    },
    stop(force){if(!force&&keep()&&on())return;release();curId=force?'':curId;changed();Island.refresh()}
  };
  // 2.4: \u043c\u0443\u0437\u044b\u043a\u0430 \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u0441\u0442\u0430\u0432\u0438\u0442\u0441\u044f \u043d\u0430 \u043f\u0430\u0443\u0437\u0443, \u043a\u043e\u0433\u0434\u0430 \u0438\u0433\u0440\u0430 \u0441\u0432\u0451\u0440\u043d\u0443\u0442\u0430 \u2014 \u0434\u0430\u043b\u044c\u0448\u0435 \u0440\u0435\u0448\u0430\u0435\u0442 Telegram \u0438 \u0441\u0438\u0441\u0442\u0435\u043c\u0430
  document.addEventListener('pointerdown',()=>{if(menu()&&on()&&!audio&&list.length)M.play()},{passive:true});
  return M;
})();

/* ---------- \u043e\u0441\u0442\u0440\u043e\u0432\u043e\u043a \u0432 \u0441\u0442\u0438\u043b\u0435 Dynamic Island ---------- */
// 2.6.1: \u043e\u0441\u0442\u0440\u043e\u0432\u043e\u043a \u0432\u0441\u0435\u0433\u0434\u0430 \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0435 \u2014 \u0432 \u0440\u044f\u0434\u0443 \u043a\u043d\u043e\u043f\u043e\u043a Telegram \u043c\u0435\u0436\u0434\u0443 \u00ab\u0417\u0430\u043a\u0440\u044b\u0442\u044c\u00bb \u0438 \u00ab\u2304 \u22ef\u00bb (\u043f\u043e\u043b\u043d\u043e\u044d\u043a\u0440\u0430\u043d\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c),
// \u0438\u043d\u0430\u0447\u0435 \u0432\u0432\u0435\u0440\u0445\u0443 \u043f\u043e \u0446\u0435\u043d\u0442\u0440\u0443. \u0411\u0435\u0437 \u043c\u0443\u0437\u044b\u043a\u0438 \u2014 \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u0442\u0440\u0435\u043a \u043d\u0430 \u043f\u0430\u0443\u0437\u0435, \u0431\u0435\u0437 \u0442\u0440\u0435\u043a\u043e\u0432 \u2014 \u00ab\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043c\u0443\u0437\u044b\u043a\u0443\u00bb. \u0412 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u0430\u0445 \u0441\u043a\u0440\u044b\u0442.
// \u041d\u0430\u0436\u0430\u0442\u0438\u0435 \u2014 \u0440\u0430\u0441\u043a\u0440\u044b\u0442\u044c/\u0441\u0432\u0435\u0440\u043d\u0443\u0442\u044c, \u0443\u0434\u0435\u0440\u0436\u0430\u043d\u0438\u0435 \u2014 \u0440\u0430\u0441\u043a\u0440\u044b\u0442\u044c. \u0412\u043e \u0432\u043a\u043b\u0430\u0434\u043a\u0443 \u00ab\u0418\u0433\u0440\u044b\u00bb \u043e\u043d \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u0443\u043b\u0435\u0442\u0430\u0435\u0442.
const Island=(()=>{
  let el=null,state='hide',lp=0,drag=null,seeking=false,mode='';
  const fmtT=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
  const wave=n=>'<span class="di-wave">'+Array.from({length:n},(_,i)=>'<i style="animation-delay:'+(-i*.17).toFixed(2)+'s"></i>').join('')+'</span>';
  const REP_IC={off:'repeat',all:'repeat',one:'repeat1'},REP_N={off:'\u041f\u043e\u0432\u0442\u043e\u0440 \u0432\u044b\u043a\u043b\u044e\u0447\u0435\u043d',all:'\u041f\u043e\u0432\u0442\u043e\u0440: \u0432\u0435\u0441\u044c \u0441\u043f\u0438\u0441\u043e\u043a',one:'\u041f\u043e\u0432\u0442\u043e\u0440: \u043e\u0434\u0438\u043d \u0442\u0440\u0435\u043a'};
  // \u0440\u044f\u0434 \u043a\u043d\u043e\u043f\u043e\u043a Telegram: \u043e\u0442 safeAreaInset.top \u0434\u043e safeAreaInset.top + contentSafeAreaInset.top; \u043e\u0441\u0442\u0440\u043e\u0432\u043e\u043a \u043f\u043e \u0446\u0435\u043d\u0442\u0440\u0443 \u0440\u044f\u0434\u0430, \u0432\u044b\u0441\u043e\u0442\u043e\u0439 \u0441 \u043a\u043d\u043e\u043f\u043a\u0438
  function geo(){
    const tg=window.Telegram&&Telegram.WebApp;const fs=!!(tg&&tg.isFullscreen);
    const st=fs&&tg.safeAreaInset?tg.safeAreaInset.top||0:0,ct=fs&&tg.contentSafeAreaInset?tg.contentSafeAreaInset.top||0:0;
    const H=30;
    if(fs&&ct>=H)return{top:Math.round(st+(ct-H)/2),row:true};
    return{top:6,row:false};
  }
  const gameOn=()=>{const g=$('game');return!!(g&&g.classList.contains('on'))};
  function build(){
    if(el)return el;el=document.createElement('div');el.id='island';el.className='di';
    el.innerHTML=
      '<div class="di-c"><span class="di-art s"></span><span class="di-mid"></span>'+wave(5)+'</div>'+
      '<div class="di-add">'+ic('plus')+'<span>\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043c\u0443\u0437\u044b\u043a\u0443</span></div>'+
      '<div class="di-x">'+
        '<div class="di-top"><span class="di-art l"></span><div class="di-tt"><b></b><small></small></div>'+wave(6)+'</div>'+
        '<div class="di-bar"><span class="di-t0 num">0:00</span><div class="di-pr"><i></i></div><span class="di-t1 num">-0:00</span></div>'+
        '<div class="di-ctl"><button data-act="music" aria-label="\u0421\u043f\u0438\u0441\u043e\u043a \u0442\u0440\u0435\u043a\u043e\u0432">'+ic('music')+'</button><button data-act="musPrev" data-rapid aria-label="\u041d\u0430\u0437\u0430\u0434">'+ic('skipb')+'</button><button class="di-pp" data-act="musToggle" aria-label="\u041f\u0430\u0443\u0437\u0430">'+ic('pause')+'</button><button data-act="musNext" data-rapid aria-label="\u0412\u043f\u0435\u0440\u0451\u0434">'+ic('skipf')+'</button><button class="di-sh" data-act="musShuf" aria-label="\u041f\u0435\u0440\u0435\u043c\u0435\u0448\u0430\u0442\u044c">'+ic('shuffle')+'</button><button class="di-rp" data-act="musRep" aria-label="\u041f\u043e\u0432\u0442\u043e\u0440">'+ic('repeat')+'</button></div>'+
      '</div>';
    document.body.appendChild(el);
    el.addEventListener('pointerdown',down);
    el.addEventListener('contextmenu',e=>e.preventDefault());
    ['touchmove','gesturestart'].forEach(t=>el.addEventListener(t,e=>{if(e.cancelable)e.preventDefault()},{passive:false}));
    document.addEventListener('pointerdown',e=>{if(state==='x'&&el&&!el.contains(e.target))setState('c')},true);
    // \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b: \u043e\u0441\u0442\u0440\u043e\u0432\u043e\u043a \u043f\u0440\u044f\u0447\u0435\u0442\u0441\u044f, \u043f\u043e\u043a\u0430 \u043e\u0442\u043a\u0440\u044b\u0442 \u044d\u043a\u0440\u0430\u043d \u0438\u0433\u0440\u044b
    const g=$('game');if(g&&window.MutationObserver)new MutationObserver(()=>refresh()).observe(g,{attributes:true,attributeFilter:['class']});
    const tg=window.Telegram&&Telegram.WebApp;
    if(tg&&tg.onEvent)['fullscreenChanged','safeAreaChanged','contentSafeAreaChanged','viewportChanged'].forEach(ev=>{try{tg.onEvent(ev,()=>place())}catch(e){}});
    window.addEventListener('resize',()=>place());
    return el;
  }
  function place(){if(!el)return;const g=geo();el.style.top=g.top+'px';el.classList.toggle('tgrow',g.row);document.documentElement.classList.toggle('di-pad',!g.row&&state!=='hide')}
  function paint(){
    if(!el)return;const c=Music.current();
    mode=c?'track':'add';el.classList.toggle('add',!c);
    el.classList.toggle('paused',!Music.playing());
    const r=Music.repeat();const rp=el.querySelector('.di-rp');rp.innerHTML=ic(REP_IC[r]);rp.classList.toggle('on',r!=='off');rp.setAttribute('aria-label',REP_N[r]);
    el.querySelector('.di-sh').classList.toggle('on',Music.shuffle());
    if(!c)return;
    const art=Music.art(c.id);const col=Music.tone(c.id)||'#ff375f';
    el.style.setProperty('--di',col);
    el.querySelectorAll('.di-art').forEach(a=>{a.style.backgroundImage=art?'url("'+art+'")':'';a.classList.toggle('none',!art);a.innerHTML=art?'':ic('music')});
    el.querySelector('.di-tt b').textContent=c.t||c.name;el.querySelector('.di-tt small').textContent=c.a||'\u0421\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430';
    el.querySelector('.di-pp').innerHTML=ic(Music.playing()?'pause':'play');
    tick();
  }
  function tick(){
    if(!el||state!=='x'||seeking)return;const p=Music.pos();
    el.querySelector('.di-pr i').style.width=(p.d?p.t/p.d*100:0).toFixed(2)+'%';
    el.querySelector('.di-t0').textContent=fmtT(p.t);el.querySelector('.di-t1').textContent='-'+fmtT(p.d-p.t);
  }
  function setState(s){
    build();if(s==='x'&&mode==='add')s='c';state=s;
    el.classList.remove('c','x');if(s!=='hide')el.classList.add(s);
    el.classList.toggle('show',s!=='hide');
    place();paint();
  }
  // \u043f\u043e\u043a\u0430\u0437\u0430\u0442\u044c \u0438\u043b\u0438 \u0441\u043f\u0440\u044f\u0442\u0430\u0442\u044c \u043f\u043e \u043e\u0431\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0435: \u0432 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u0435 \u2014 \u0441\u043f\u0440\u044f\u0442\u0430\u043d, \u0438\u043d\u0430\u0447\u0435 \u0432\u0441\u0435\u0433\u0434\u0430 \u0432\u0438\u0434\u0435\u043d
  let busy=false;
  async function refresh(){
    if(busy)return;busy=true;
    try{if(!Music.current())await Music.cue()}catch(e){}
    busy=false;build();
    if(gameOn()){if(state!=='hide')setState('hide');return}
    setState(state==='x'?'x':'c');
  }
  function show(){refresh();if(Music.current()&&!gameOn())setState('x')}
  function hide(){setState('hide')}
  // \u0436\u0435\u0441\u0442\u044b: \u0443\u0434\u0435\u0440\u0436\u0430\u043d\u0438\u0435 \u2014 \u0440\u0430\u0441\u043a\u0440\u044b\u0442\u044c, \u043d\u0430\u0436\u0430\u0442\u0438\u0435 \u2014 \u0440\u0430\u0441\u043a\u0440\u044b\u0442\u044c/\u0441\u0432\u0435\u0440\u043d\u0443\u0442\u044c, \u0441\u043c\u0430\u0445\u043d\u0443\u0442\u044c \u2014 \u0441\u0432\u0435\u0440\u043d\u0443\u0442\u044c
  function down(e){
    const pr=e.target.closest('.di-pr');
    if(pr&&state==='x'){seeking=true;seekTo(e,pr);const mv=ev=>seekTo(ev,pr),up=()=>{seeking=false;window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);tick()};window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);return}
    if(e.target.closest('button'))return;
    drag={x:e.clientX,y:e.clientY,moved:false,long:false};clearTimeout(lp);
    lp=setTimeout(()=>{if(drag&&!drag.moved&&mode==='track'){drag.long=true;Haptic.heavy();setState('x')}},380);
    const mv=ev=>{if(!drag)return;const dy=ev.clientY-drag.y,dx=ev.clientX-drag.x;if(Math.hypot(dx,dy)>10){drag.moved=true;clearTimeout(lp)}if(drag.moved)el.style.translate='0 '+Math.max(-24,Math.min(24,dy*.4))+'px'};
    const up=ev=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);clearTimeout(lp);
      const d=drag;drag=null;el.style.translate='';if(!d)return;const dy=ev.clientY-d.y;
      if(d.moved&&Math.abs(dy)>28){if(state==='x')setState('c');return}
      if(!d.moved&&!d.long){if(mode==='add'){ACT.music();return}setState(state==='x'?'c':'x');Haptic.tick()}};
    window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  }
  function seekTo(e,pr){const r=pr.getBoundingClientRect();const f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));Music.seek(f);el.querySelector('.di-pr i').style.width=(f*100).toFixed(1)+'%'}
  Music.sub(()=>{if(el&&state!=='hide')paint();const t=$('tb-games');if(t)t.classList.toggle('mus',Music.playing())});
  return{show,hide,refresh,tick,collapse(){if(el&&state==='x')setState('c')},toTab(){if(el&&state==='x')setState('c')},get state(){return state}};
})();
ACT.musToggle=()=>{Music.toggle();Haptic.tick()};
ACT.musNext=()=>{Music.next(true);Haptic.tick()};
ACT.musPrev=()=>{Music.prev(true);Haptic.tick()};
ACT.musRep=()=>{const o=['off','all','one'];const r=o[(o.indexOf(Music.repeat())+1)%3];Music.setRepeat(r);toast({off:'\u041f\u043e\u0432\u0442\u043e\u0440 \u0432\u044b\u043a\u043b\u044e\u0447\u0435\u043d',all:'\u041f\u043e\u0432\u0442\u043e\u0440: \u0432\u0435\u0441\u044c \u0441\u043f\u0438\u0441\u043e\u043a',one:'\u041f\u043e\u0432\u0442\u043e\u0440: \u043e\u0434\u0438\u043d \u0442\u0440\u0435\u043a'}[r]);Haptic.tick();if(Page.is('music'))Page.renderTop()};
ACT.musShuf=()=>{Music.setShuffle(!Music.shuffle());toast(Music.shuffle()?'\u041f\u0435\u0440\u0435\u043c\u0435\u0448\u0438\u0432\u0430\u043d\u0438\u0435 \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u043e':'\u041f\u043e \u043f\u043e\u0440\u044f\u0434\u043a\u0443');Haptic.tick();if(Page.is('music'))Page.renderTop()};
// \u0414\u043e\u043b\u0433\u043e\u0435 \u043d\u0430\u0436\u0430\u0442\u0438\u0435 \u043d\u0430 \u0432\u043a\u043b\u0430\u0434\u043a\u0443 \u00ab\u0418\u0433\u0440\u044b\u00bb \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043e\u0441\u0442\u0440\u043e\u0432\u043e\u043a. \u041d\u0430 Android \u0434\u043e\u043b\u0433\u043e\u0435 \u043d\u0430\u0436\u0430\u0442\u0438\u0435 \u0447\u0430\u0441\u0442\u043e \u043f\u0440\u0438\u0445\u043e\u0434\u0438\u0442 \u043a\u0430\u043a contextmenu \u2014 \u043b\u043e\u0432\u0438\u043c \u0438 \u0435\u0433\u043e.
(()=>{
  let t=0,long=false,x0=0,y0=0;
  // 2.5.1: \u0440\u0430\u043d\u044c\u0448\u0435 \u0441\u0440\u0430\u0431\u0430\u0442\u044b\u0432\u0430\u043b\u043e, \u0442\u043e\u043b\u044c\u043a\u043e \u0435\u0441\u043b\u0438 \u043f\u043b\u0435\u0435\u0440 \u0443\u0436\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043d. \u0422\u0435\u043f\u0435\u0440\u044c \u2014 \u0435\u0441\u043b\u0438 \u0432 \u0441\u043f\u0438\u0441\u043a\u0435 \u0435\u0441\u0442\u044c \u0445\u043e\u0442\u044c \u043e\u0434\u0438\u043d \u0442\u0440\u0435\u043a
  const fire=async()=>{if(long)return;long=true;Haptic.heavy();if(await Music.cue())Island.show();else ACT.music()};
  document.addEventListener('pointerdown',e=>{const b=e.target.closest('#tb-games');if(!b)return;long=false;x0=e.clientX;y0=e.clientY;clearTimeout(t);t=setTimeout(fire,450)},{passive:true});
  document.addEventListener('pointermove',e=>{if(t&&Math.hypot(e.clientX-x0,e.clientY-y0)>12){clearTimeout(t);t=0}},{passive:true});
  document.addEventListener('pointerup',()=>{clearTimeout(t);t=0},{passive:true});
  document.addEventListener('contextmenu',e=>{if(e.target.closest('#tb-games')){e.preventDefault();clearTimeout(t);t=0;fire()}});
  document.addEventListener('click',e=>{if(long&&e.target.closest('#tb-games')){e.stopPropagation();e.preventDefault();long=false}},true);
})();
// 2.5.1: \u043a\u043d\u043e\u043f\u043a\u0430 \u266b \u0432 \u043e\u0441\u0442\u0440\u043e\u0432\u043a\u0435 \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443 \u00ab\u0421\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430\u00bb \u043f\u043e\u0432\u0435\u0440\u0445 \u0442\u0430\u043a\u043e\u0439 \u0436\u0435
let musicSyncAt=0;
ACT.music=()=>{Island.collapse();if(Page.stack.some(p=>p.id==='music')){while(Page.stack.length&&!Page.is('music'))Page.pop();return}Page.push('music','\u0421\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430',renderMusic);if(Date.now()-musicSyncAt>20000)musicSync(true)};
let musicSt={busy:false,step:'',err:''};
async function musicSync(quiet){
  if(musicSt.busy||Net.status!=='on')return;musicSyncAt=Date.now();musicSt={busy:true,step:'',err:''};Page.renderTop();
  try{const r=await Music.sync(t=>{musicSt.step='\u0421\u043a\u0430\u0447\u0438\u0432\u0430\u044e \u00ab'+t.title+'\u00bb\u2026';const e=$('mu-step');if(e)e.textContent=musicSt.step});if(r.added)toast(r.added+' '+plural(r.added,'\u0442\u0440\u0435\u043a','\u0442\u0440\u0435\u043a\u0430','\u0442\u0440\u0435\u043a\u043e\u0432')+' \u0438\u0437 \u0431\u043e\u0442\u0430 \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u043e');else if(!quiet)toast('\u041d\u043e\u0432\u044b\u0445 \u0442\u0440\u0435\u043a\u043e\u0432 \u0432 \u0431\u043e\u0442\u0435 \u043d\u0435\u0442')}
  catch(e){musicSt.err=e.message||'\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043a\u0430\u0447\u0430\u0442\u044c \u0442\u0440\u0435\u043a\u0438';if(!quiet)toast(musicSt.err,'err')}
  musicSt.busy=false;musicSt.step='';Page.renderTop();
}
let musicSig='',musicRaf=0;
Music.sub(()=>{if(musicRaf||!Page.is('music'))return;musicRaf=requestAnimationFrame(()=>{musicRaf=0;if(!Page.is('music'))return;const c=Music.current();
  const sig=Music.list().map(t=>t.id+(Music.art(t.id)?'a':'')+(t.t||'')).join(',')+'|'+(c?c.id:'')+'|'+Music.playing()+'|'+Music.on()+Music.menu()+'|'+musicSt.busy+musicSt.err;
  if(sig!==musicSig){musicSig=sig;Page.renderTop()}})});
function renderMusic(el){
  const l=Music.list();const cur=Music.current();const pl=Music.playing();
  el.innerHTML='<p class="lead">\u0421\u0432\u043e\u0438 \u0442\u0440\u0435\u043a\u0438 \u0432 \u0437\u0430\u0435\u0437\u0434\u0430\u0445 \u0438 \u0432 \u043c\u0435\u043d\u044e. \u0424\u0430\u0439\u043b\u044b \u0445\u0440\u0430\u043d\u044f\u0442\u0441\u044f \u043d\u0430 \u044d\u0442\u043e\u043c \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435.</p>'+
    '<div class="pad" style="display:flex;gap:8px;margin-bottom:6px"><button class="btn pri" style="flex:1" data-act="musicAddBot">'+ic('chat')+'\u0427\u0435\u0440\u0435\u0437 \u0431\u043e\u0442\u0430</button><label class="btn" style="flex:1;cursor:pointer">'+ic('plus')+'\u0424\u0430\u0439\u043b\u043e\u043c<input type="file" accept=".mp3,.m4a,.aac,.wav,audio/mpeg,audio/mp4,audio/x-m4a,audio/aac,audio/wav" multiple hidden data-on="musicFile"></label></div>'+
    (musicSt.busy?'<p class="note" id="mu-step">'+esc(musicSt.step||'\u041f\u0440\u043e\u0432\u0435\u0440\u044f\u044e \u043d\u043e\u0432\u044b\u0435 \u0442\u0440\u0435\u043a\u0438 \u0432 \u0431\u043e\u0442\u0435\u2026')+'</p>':musicSt.err?'<p class="note" style="color:var(--red)">'+esc(musicSt.err)+'</p>':'')+
    '<div class="sec">\u0422\u0440\u0435\u043a\u0438 <small>'+l.length+'</small></div>'+
    (l.length?'<div class="group tracks">'+l.map((t,i)=>{const on=cur&&cur.id===t.id;return'<div class="li trk'+(on?' on':'')+'"><button class="tk-pp'+(on&&pl?' pl':'')+(Music.art(t.id)?' art':'')+'" data-act="musPlay" data-id="'+esc(t.id)+'" aria-label="'+(on&&pl?'\u041f\u0430\u0443\u0437\u0430':'\u0418\u0433\u0440\u0430\u0442\u044c')+'"'+(Music.art(t.id)?' style="background-image:url(&quot;'+Music.art(t.id)+'&quot;)"':'')+'><span class="tk-ic">'+(on&&pl?'<span class="eq"><i></i><i></i><i></i></span>':ic('play'))+'</span></button><button class="lt tk-n" data-act="musPlay" data-id="'+esc(t.id)+'"><b>'+esc(t.t||t.name)+'</b><small>'+esc(t.a||(t.srv?'\u0438\u0437 \u0431\u043e\u0442\u0430':'\u0441 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430'))+' \u00b7 '+(t.size/1e6).toFixed(1).replace('.',',')+' \u041c\u0411</small></button><button class="iconbtn" data-act="musicDel" data-id="'+esc(t.id)+'" aria-label="\u0423\u0434\u0430\u043b\u0438\u0442\u044c">'+ic('trash')+'</button></div>'}).join('')+'</div>':
      '<div class="empty">\u041f\u043e\u043a\u0430 \u043d\u0435\u0442 \u0442\u0440\u0435\u043a\u043e\u0432. \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u0427\u0435\u0440\u0435\u0437 \u0431\u043e\u0442\u0430\u00bb \u2014 \u044d\u0442\u043e \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u0438 \u043d\u0430 iPhone, \u0438 \u043d\u0430 Android</div>')+
    '<div class="sec">\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u043c\u0443\u0437\u044b\u043a\u0438</div>'+
    '<div class="group">'+
      '<button class="li noic" data-act="musicOn"><span class="lt">\u041c\u0443\u0437\u044b\u043a\u0430</span><span class="tgl'+(Music.on()?' on':'')+'"><i></i></span></button>'+
      '<button class="li noic" data-act="musicMenu"><span class="lt">\u0418\u0433\u0440\u0430\u0442\u044c \u0438 \u0432 \u043c\u0435\u043d\u044e<br><span class="muted" style="font-size:13px">\u0412\u044b\u043a\u043b\u044e\u0447\u0435\u043d\u043e \u2014 \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u0437\u0430\u0435\u0437\u0434\u043e\u0432</span></span><span class="tgl'+(Music.menu()?' on':'')+'"><i></i></span></button>'+
      '<button class="li noic" data-act="musRep"><span class="lt">\u041f\u043e\u0432\u0442\u043e\u0440</span><span class="lv">'+{off:'\u0412\u044b\u043a\u043b',all:'\u0412\u0435\u0441\u044c \u0441\u043f\u0438\u0441\u043e\u043a',one:'\u041e\u0434\u0438\u043d \u0442\u0440\u0435\u043a'}[Music.repeat()]+'</span></button>'+
      '<button class="li noic" data-act="musShuf"><span class="lt">\u041f\u0435\u0440\u0435\u043c\u0435\u0448\u0438\u0432\u0430\u0442\u044c</span><span class="tgl'+(Music.shuffle()?' on':'')+'"><i></i></span></button>'+
      '<button class="li noic" data-act="musicSync"><span class="lt">\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u043d\u043e\u0432\u044b\u0435 \u0442\u0440\u0435\u043a\u0438 \u0432 \u0431\u043e\u0442\u0435</span>'+ic('chev','chev')+'</button>'+
    '</div>'+
    '<p class="note">\u041e\u0441\u0442\u0440\u043e\u0432\u043e\u043a \u0432\u0441\u0435\u0433\u0434\u0430 \u0441\u0432\u0435\u0440\u0445\u0443: \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u043d\u0430 \u043d\u0435\u0433\u043e, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u043b\u0435\u0435\u0440. \u0412 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u0430\u0445 \u043e\u043d \u043f\u0440\u044f\u0447\u0435\u0442\u0441\u044f.</p>';
}
ACT.musPlay=el=>{Music.toggle(el.dataset.id);Haptic.tick()};
ACT.musicAddBot=()=>{
  const bot=Net.cfg.bot||'';
  Sheet.open({title:'\u0422\u0440\u0435\u043a \u0447\u0435\u0440\u0435\u0437 \u0431\u043e\u0442\u0430',lead:'\u0421\u0430\u043c\u044b\u0439 \u043d\u0430\u0434\u0451\u0436\u043d\u044b\u0439 \u0441\u043f\u043e\u0441\u043e\u0431 \u2014 \u0438 \u043d\u0430 iPhone, \u0438 \u043d\u0430 Android.',body:
    '<div class="rows">'+[['chat','var(--blue)','\u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0447\u0430\u0442 \u0441 \u0431\u043e\u0442\u043e\u043c','\u041a\u043d\u043e\u043f\u043a\u0430 \u043d\u0438\u0436\u0435'],['share','var(--green)','\u041f\u0440\u0438\u0448\u043b\u0438\u0442\u0435 \u0438\u043b\u0438 \u043f\u0435\u0440\u0435\u0448\u043b\u0438\u0442\u0435 \u0442\u0440\u0435\u043a','\u0424\u0430\u0439\u043b\u043e\u043c \u0441 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430, \u0438\u0437 iCloud Drive \u0438\u043b\u0438 Google \u0414\u0438\u0441\u043a\u0430 \u2014 \u0438\u043b\u0438 \u043f\u0435\u0440\u0435\u0441\u043b\u0430\u043d\u043d\u044b\u0439 \u0438\u0437 \u043b\u044e\u0431\u043e\u0433\u043e \u043a\u0430\u043d\u0430\u043b\u0430 \u0438 \u0447\u0430\u0442\u0430. mp3 \u0438\u043b\u0438 m4a, \u0434\u043e 20 \u041c\u0411'],['music','var(--pink)','\u0412\u0435\u0440\u043d\u0438\u0442\u0435\u0441\u044c \u0432 \u0438\u0433\u0440\u0443','\u0422\u0440\u0435\u043a \u0441\u043a\u0430\u0447\u0430\u0435\u0442\u0441\u044f \u0441\u0430\u043c \u0438 \u043f\u043e\u044f\u0432\u0438\u0442\u0441\u044f \u0432 \u0441\u043f\u0438\u0441\u043a\u0435']].map((r,i)=>'<div class="row" style="min-height:0"><span class="ico" style="background:'+r[1]+';width:40px;height:40px">'+ic(r[0])+'</span><div class="mid"><div class="tt" style="font-size:16px">'+(i+1)+'. '+r[2]+'</div><div class="ss" style="white-space:normal">'+r[3]+'</div></div></div>').join('')+'</div>'+
    '<div class="foot"><button class="btn pri wide" data-act="musicBot"'+(bot?'':' disabled')+'>'+ic('chat')+'\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0447\u0430\u0442 \u0441 \u0431\u043e\u0442\u043e\u043c</button><button class="btn wide" data-act="sheetx">\u0413\u043e\u0442\u043e\u0432\u043e</button></div>'});
};
ACT.musicOn=()=>{Music.set(!Music.on());Page.renderTop()};
ACT.musicMenu=()=>{Music.setMenu(!Music.menu());Page.renderTop()};
ACT.musicBot=()=>{const bot=Net.cfg.bot||'';if(!bot){toast('\u0411\u043e\u0442 \u0435\u0449\u0451 \u043d\u0435 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0451\u043d','err');return}Sheet.close();openLink('https://t.me/'+bot)};
ACT.musicSync=()=>musicSync(false);
ACT.musicDel=el=>{const t=Music.list().find(x=>x.id===el.dataset.id);if(!t)return;confirmSheet('\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0442\u0440\u0435\u043a?','\u00ab'+t.name+'\u00bb \u0443\u0434\u0430\u043b\u0438\u0442\u0441\u044f \u0441 \u044d\u0442\u043e\u0433\u043e \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430'+(t.srv?' \u0438 \u0438\u0437 \u0431\u043e\u0442\u0430':'')+'.','\u0423\u0434\u0430\u043b\u0438\u0442\u044c',async()=>{try{await Music.del(t.id)}catch(e){toast(e.message,'err')}Page.renderTop()},true)};
ON.musicFileChange=async el=>{try{const n=await Music.add([...el.files]);if(n)toast(n+' '+plural(n,'\u0442\u0440\u0435\u043a \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d','\u0442\u0440\u0435\u043a\u0430 \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u043e','\u0442\u0440\u0435\u043a\u043e\u0432 \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u043e'))}catch(e){toast(e.message,'err')}el.value='';Page.renderTop()};

/* ================= 2.7.3: \u0436\u0438\u0432\u044b\u0435 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0438 \u0432\u043a\u043b\u0430\u0434\u043a\u0438 \u00ab\u0418\u0433\u0440\u044b\u00bb ================= */
// \u041a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u0442\u0440\u0430\u0441\u0441\u044b (\u043f\u043e \u0434\u043e\u0440\u043e\u0433\u0435 \u0435\u0434\u0435\u0442 \u043f\u0440\u0438\u0437\u0440\u0430\u043a \u043b\u0438\u0434\u0435\u0440\u0430), \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u00ab\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b\u00bb (\u043f\u043e \u043e\u0447\u0435\u0440\u0435\u0434\u0438 \u0432\u0441\u0435 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b) \u0438 \u043f\u0440\u0435\u0432\u044c\u044e \u0432 \u043a\u0430\u0442\u0430\u043b\u043e\u0433\u0435.
// \u041e\u0434\u0438\u043d \u0446\u0438\u043a\u043b \u043d\u0430 \u0432\u0441\u0435 \u0445\u043e\u043b\u0441\u0442\u044b, 30 \u043a\u0430\u0434\u0440\u043e\u0432 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443, \u0442\u043e\u043b\u044c\u043a\u043e \u0434\u043b\u044f \u0445\u043e\u043b\u0441\u0442\u043e\u0432 \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0435, \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e\u043a\u0430 \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u0432\u0438\u0434\u043d\u0430.
// \u041d\u0430 \u0443\u0440\u043e\u0432\u043d\u0435 \u0441\u0442\u0435\u043a\u043b\u0430 Low \u0438 \u043f\u0440\u0438 \u00ab\u0443\u043c\u0435\u043d\u044c\u0448\u0435\u043d\u0438\u0438 \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u044f\u00bb \u2014 \u043e\u0434\u0438\u043d \u043d\u0435\u043f\u043e\u0434\u0432\u0438\u0436\u043d\u044b\u0439 \u043a\u0430\u0434\u0440. \u0412\u0440\u0435\u043c\u044f \u043e\u0431\u0449\u0435\u0435: \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u043a\u0430 \u0432\u043a\u043b\u0430\u0434\u043a\u0438 \u043d\u0435 \u0441\u0431\u0438\u0432\u0430\u0435\u0442 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u044e.
const Live=(()=>{
  const set=new Set();let raf=0,last=0,T0=performance.now();
  const H=document.documentElement;
  const RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  const still=()=>H.classList.contains('lite')||H.classList.contains('fx-off')||RM.matches;
  const KINDS=['rider','stunt','gas','tote','clicker'];
  function fitC(cv){
    const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);
    const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return{c,W:r.width,H:r.height};
  }
  const sky=(c,W,Hh,a,b)=>{const g=c.createLinearGradient(0,0,0,Hh);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,Hh)};
  function tag(c,x,y,t){
    c.save();c.font='700 12px -apple-system,sans-serif';const w=c.measureText(t).width+16;
    c.fillStyle='rgba(10,12,18,.66)';Draw.rr(c,x-w/2,y-11,w,22,11);c.fill();
    c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y+.5);c.restore();
  }
  let leader=null;
  function lead(){
    if(leader)return leader;
    try{const b=L.trkBots('r1').slice().sort((a,b)=>a.timeMs-b.timeMs)[0];leader={nick:b.nick+' \u00b7 \u0431\u043e\u0442',car:b.veh.car}}catch(e){leader={nick:'\u041b\u0438\u0434\u0435\u0440',car:vehLook('car')}}
    return leader;
  }
  // ---------- \u0442\u0440\u0430\u0441\u0441\u0430: \u0434\u043e\u0440\u043e\u0433\u0430 \u0441 \u0442\u0440\u0430\u043c\u043f\u043b\u0438\u043d\u0430\u043c\u0438, \u043f\u043e \u043d\u0435\u0439 \u0435\u0434\u0435\u0442 \u043f\u0440\u0438\u0437\u0440\u0430\u043a \u043b\u0438\u0434\u0435\u0440\u0430 ----------
  function track(c,W,Hh,t){
    const cam=t*190,gr=x=>Hh*.56+Math.sin(x*.012)*18+Math.sin(x*.031+1)*9+(((x%900)+900)%900<140?-Math.sin((((x%900)+900)%900)/140*Math.PI)*34:0);
    sky(c,W,Hh,'#120e33','#3b1654');
    const hz=c.createLinearGradient(0,Hh*.35,0,Hh*.75);hz.addColorStop(0,'rgba(255,98,46,0)');hz.addColorStop(1,'rgba(255,118,46,.45)');c.fillStyle=hz;c.fillRect(0,Hh*.35,W,Hh*.4);
    c.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<7;i++){const bx=((i*150-cam*.25)%(W+220)+W+220)%(W+220)-110;const bh=Hh*(.16+(i%3)*.07);c.fillRect(bx,Hh*.5-bh,62,bh+Hh*.1)}
    c.beginPath();c.moveTo(0,Hh);for(let x=0;x<=W+8;x+=8)c.lineTo(x,gr(x+cam));c.lineTo(W,Hh);c.closePath();
    const g2=c.createLinearGradient(0,Hh*.5,0,Hh);g2.addColorStop(0,'#2b2f3d');g2.addColorStop(1,'#101219');c.fillStyle=g2;c.fill();
    c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.setLineDash([16,14]);c.lineDashOffset=cam;c.beginPath();for(let x=0;x<=W;x+=8){const y=gr(x+cam)+10;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.setLineDash([]);c.lineDashOffset=0;
    const cx=W*.42,gy=gr(cx+cam),ang=Math.atan2(gr(cx+cam+30)-gy,30),sc=Math.max(.9,Math.min(1.5,W/300));
    const ld=lead();
    c.save();c.translate(cx,gy-2);c.rotate(ang);c.globalAlpha=.62;Draw.car(c,0,0,sc*.72,ld.car,{wheelRot:t*9,noShadow:true});c.restore();
    tag(c,cx,gy-58*sc,ld.nick);
    const sh=c.createLinearGradient(0,Hh*.42,0,Hh);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.78)');c.fillStyle=sh;c.fillRect(0,Hh*.42,W,Hh*.58);
  }
  // ---------- Rider: \u0445\u043e\u043b\u043c\u044b, \u0442\u0440\u0430\u043c\u043f\u043b\u0438\u043d \u0438 \u0441\u0430\u043b\u044c\u0442\u043e ----------
  function rider(c,W,Hh,t){
    sky(c,W,Hh,'#ff9a3c','#7a2c00');
    const cam=t*160,gr=x=>Hh*.7+Math.sin(x*.01)*14;
    c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.moveTo(0,Hh);for(let x=0;x<=W+10;x+=10)c.lineTo(x,Hh*.5-Math.sin((x+cam*.3)*.008)*22);c.lineTo(W,Hh);c.fill();
    c.fillStyle='#3b1a06';c.beginPath();c.moveTo(0,Hh);for(let x=0;x<=W+8;x+=8)c.lineTo(x,gr(x+cam));c.lineTo(W,Hh);c.fill();
    const ph=(t%3)/3,sc=Math.max(.7,Math.min(1.4,Hh/220)),cx=W*.45;
    let y=gr(cx+cam),a=Math.atan2(gr(cx+cam+30)-y,30);
    if(ph>.35&&ph<.85){const k=(ph-.35)/.5;y-=Math.sin(k*Math.PI)*Hh*.32;a=-k*Math.PI*2}
    c.save();c.translate(cx,y-2);c.rotate(a);Draw.car(c,0,0,sc*.72,vehLook('car'),{wheelRot:t*10,noShadow:true});c.restore();
  }
  // ---------- \u0421\u0442\u0430\u043d\u0442: \u0432\u0438\u043b\u043b\u0438 \u043d\u0430 \u0432\u043e\u043b\u043d\u0430\u0445 ----------
  function stunt(c,W,Hh,t){
    sky(c,W,Hh,'#2f7bff','#08306e');
    const cam=t*120,gr=x=>Hh*.72+Math.sin(x*.016)*10;
    c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<4;i++){const bx=((i*190-cam*.3)%(W+240)+W+240)%(W+240)-120;c.fillRect(bx,Hh*.35,90,Hh*.4)}
    c.fillStyle='#0b1b3a';c.beginPath();c.moveTo(0,Hh);for(let x=0;x<=W+8;x+=8)c.lineTo(x,gr(x+cam));c.lineTo(W,Hh);c.fill();
    const sc=Math.max(.7,Math.min(1.4,Hh/210)),cx=W*.46,y=gr(cx+cam);
    const pitch=-(.42+Math.sin(t*2.2)*.12);
    Draw.bike(c,cx,y-2,sc*.78,vehLook('bike'),{pitch,wheelRot:t*9,pose:'stand'});
  }
  // ---------- \u0413\u0430\u0437 \u0432 \u043f\u043e\u043b: \u0434\u0432\u0435 \u043c\u0430\u0448\u0438\u043d\u044b \u043d\u0430 \u043f\u0440\u044f\u043c\u043e\u0439 ----------
  function gas(c,W,Hh,t){
    sky(c,W,Hh,'#ff453a','#6e100c');
    c.fillStyle='#24131a';c.fillRect(0,Hh*.5,W,Hh*.5);
    c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.5;c.setLineDash([22,16]);c.lineDashOffset=t*260;c.beginPath();c.moveTo(0,Hh*.72);c.lineTo(W,Hh*.72);c.stroke();c.setLineDash([]);c.lineDashOffset=0;
    const sc=Math.max(.6,Math.min(1.2,Hh/250)),ph=(t%4)/4;
    const x1=W*(.18+ph*.62+Math.sin(t*7)*.01),x2=W*(.16+ph*.56);
    Draw.car(c,x2,Hh*.64,sc*.66,lead().car,{wheelRot:t*14,noShadow:true});
    Draw.car(c,x1,Hh*.88,sc*.72,vehLook('car'),{wheelRot:t*16,noShadow:true});
    const bw=Math.min(180,W*.5),k=.55+.45*Math.abs(Math.sin(t*6));
    c.fillStyle='rgba(0,0,0,.35)';Draw.rr(c,(W-bw)/2,Hh*.2,bw,10,5);c.fill();c.fillStyle='#30d158';Draw.rr(c,(W-bw)/2,Hh*.2,bw*k,10,5);c.fill();
  }
  // ---------- \u0422\u043e\u0442\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440: \u0448\u0435\u0441\u0442\u044c \u043c\u0430\u0448\u0438\u043d \u043d\u0430 \u043f\u043e\u043b\u043e\u0441\u0430\u0445 ----------
  const TC=['red','blue','yellow','green','purple','orange'];
  function tote(c,W,Hh,t){
    sky(c,W,Hh,'#36c25a','#13651f');
    const n=4,top=Hh*.3,lh=(Hh*.62)/n;
    for(let i=0;i<n;i++){c.fillStyle=i%2?'rgba(0,0,0,.18)':'rgba(255,255,255,.08)';c.fillRect(0,top+i*lh,W,lh)}
    for(let j=0;j<10;j++){c.fillStyle=j%2?'#fff':'#111';c.fillRect(W*.88,top+j*lh*n/10,8,lh*n/10);c.fillStyle=j%2?'#111':'#fff';c.fillRect(W*.88+8,top+j*lh*n/10,8,lh*n/10)}
    const ph=(t%5)/5,sc=Math.max(.45,Math.min(.9,Hh/330));
    for(let i=0;i<n;i++){const sp=.5+.12*Math.sin(i*2.1+1)+.08*Math.sin(t*1.3+i);const x=W*(.08+Math.min(.78,ph*sp*1.6));
      Draw.car(c,x,top+(i+.82)*lh,sc*.6,{skin:'car:sport',c1:TC[i],c2:'black',wh:'sport'},{wheelRot:t*12,noShadow:true})}
  }
  // ---------- \u041a\u043b\u0438\u043a\u0435\u0440: \u043a\u043d\u043e\u043f\u043a\u0430 \u00ab\u0416\u041c\u0418\u00bb \u0438 +10 ----------
  function clicker(c,W,Hh,t){
    sky(c,W,Hh,'#ffd426','#d99a00');
    const cx=W*.62,cy=Hh*.5,k=(t*2.4)%1,R=Math.min(W,Hh)*.18;
    for(let i=0;i<3;i++){c.strokeStyle='rgba(255,255,255,'+(.4-i*.12)*(1-k)+')';c.lineWidth=4;c.beginPath();c.arc(cx,cy,R*(1.1+i*.45+k*.4),0,7);c.stroke()}
    c.fillStyle='#fff';c.beginPath();c.arc(cx,cy,R*(1-.06*Math.abs(Math.sin(t*7.5))),0,7);c.fill();
    c.fillStyle='#a06c00';c.font='800 '+Math.round(R*.5)+'px -apple-system,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('\u0416\u041c\u0418',cx,cy+1);
    for(let i=0;i<4;i++){const q=((t*1.6+i*.25)%1);c.globalAlpha=1-q;c.fillStyle='#fff';c.font='800 '+Math.round(R*.45)+'px -apple-system,Arial';c.fillText('+10',W*.22+i*8,cy+R*.6-q*Hh*.4);c.globalAlpha=1}
  }
  const DRAW={track,rider,stunt,gas,tote,clicker};
  // \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u00ab\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b\u00bb: \u043f\u043e \u043e\u0447\u0435\u0440\u0435\u0434\u0438 \u0432\u0441\u0435 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b, \u043c\u044f\u0433\u043a\u0430\u044f \u0441\u043c\u0435\u043d\u0430 \u043a\u0430\u0436\u0434\u044b\u0435 3,5 \u0441
  function mini(c,W,Hh,t){
    const per=3.5,i=Math.floor(t/per)%KINDS.length,k=(t%per)/per;
    DRAW[KINDS[i]](c,W,Hh,t);
    if(k>.86){c.save();c.globalAlpha=(k-.86)/.14;DRAW[KINDS[(i+1)%KINDS.length]](c,W,Hh,t);c.restore()}
    const cv=c.canvas,lab=cv.parentNode&&cv.parentNode.querySelector('[data-live-name]');
    const name=MINIS.find(m=>m.id===KINDS[k>.93?(i+1)%KINDS.length:i]).n;
    if(lab&&lab.textContent!==name)lab.textContent=name;
    const sh=c.createLinearGradient(0,Hh*.45,0,Hh);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.72)');c.fillStyle=sh;c.fillRect(0,Hh*.45,W,Hh*.55);
  }
  DRAW.mini=mini;
  function paintOne(cv,t){
    const kind=cv.dataset.live,f=DRAW[kind];if(!f)return;
    const r=cv.getBoundingClientRect();if(r.width<2||r.bottom<0||r.top>innerHeight)return;
    const {c,W,H:Hh}=fitC(cv);c.save();f(c,W,Hh,t);c.restore();
  }
  // \u0438\u0433\u0440\u0430 \u043e\u0442\u043a\u0440\u044b\u0442\u0430 \u043f\u043e\u0432\u0435\u0440\u0445 \u2014 \u0436\u0438\u0432\u044b\u0435 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0438 \u043d\u0435 \u0440\u0438\u0441\u0443\u0435\u043c \u0432\u043e\u0432\u0441\u0435 (\u043f\u043e\u0441\u043b\u0435 \u0438\u0433\u0440\u044b \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u0443\u0435\u0442\u0441\u044f \u0438 \u0446\u0438\u043a\u043b \u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u0441\u044f \u0441\u043d\u043e\u0432\u0430)
  const gameOn=()=>{const g=document.getElementById('game');return !!(g&&g.classList.contains('on'))};
  function loop(ts){
    raf=0;
    if(gameOn())return;
    const t=(ts-T0)/1000;
    if(ts-last>=31){last=ts;
      const pg=document.querySelector('.page:last-of-type');
      for(const cv of set){if(!cv.isConnected){set.delete(cv);continue}
        if(document.hidden)continue;
        if(pg&&!cv.closest('.page')&&!cv.closest('.sheet'))continue; // \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u0437\u0430\u043a\u0440\u044b\u0442\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435\u0439 \u2014 \u0435\u0451 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0438 \u043d\u0435 \u0432\u0438\u0434\u043d\u044b
        paintOne(cv,t)}}
    if(set.size&&!still())raf=requestAnimationFrame(loop);
  }
  return{
    attach(root){
      (root||document).querySelectorAll('canvas[data-live]').forEach(cv=>{set.add(cv)});
      const t=(performance.now()-T0)/1000;
      set.forEach(cv=>{if(cv.isConnected)paintOne(cv,t)});
      if(!raf&&!still())raf=requestAnimationFrame(loop);
    },
    kinds:KINDS
  };
})();

/* ================= \u0431\u044b\u0432\u0448\u0430\u044f \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u00ab\u0412\u043b\u043e\u0436\u0435\u043d\u0438\u044f\u00bb (2.7.3: \u0432\u043a\u043b\u0430\u0434\u043a\u0438 \u043d\u0435\u0442, \u0440\u0430\u0437\u0434\u0435\u043b\u044b \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u044e\u0442\u0441\u044f \u0438\u0437 \u0434\u0440\u0443\u0433\u0438\u0445 \u0432\u043a\u043b\u0430\u0434\u043e\u043a) ================= */
const INV_FEAT=[
  {id:'upgr',n:'\u0410\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440',s:'\u041d\u043e\u043c\u0435\u0440 \u0438\u043b\u0438 \u0441\u043a\u0438\u043d \u0434\u043e\u0440\u043e\u0436\u0435: \u00d72, \u00d75, \u00d710 \u0438\u043b\u0438 \u043d\u0443\u0436\u043d\u044b\u0439 \u0448\u0430\u043d\u0441',fb:'#3d1478',gi:'var(--purple)',i:'up',tint:'#e1c4ff',lbl:'\u0434\u043e \u00d710'},
  {id:'tote',n:'\u0422\u043e\u0442\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440',s:'\u0428\u0435\u0441\u0442\u044c \u043c\u0430\u0448\u0438\u043d, \u0447\u0435\u0441\u0442\u043d\u044b\u0435 \u043a\u043e\u044d\u0444\u0444\u0438\u0446\u0438\u0435\u043d\u0442\u044b \u043e\u0442 \u00d72 \u0434\u043e \u00d720',fb:'#0f4a17',gi:'var(--green)',i:'flag',tint:'#c7f5b8',lbl:'\u00d72 \u2013 \u00d720'},
  {id:'clicker',n:'\u041a\u043b\u0438\u043a\u0435\u0440',s:'\u041c\u0438\u043d\u0443\u0442\u0430 \u043a\u043b\u0438\u043a\u043e\u0432: \u043a\u0430\u0436\u0434\u044b\u0439 \u043a\u043b\u0438\u043a \u2014 10 \u043c\u043e\u043d\u0435\u0442',fb:'#6b4b00',gi:'var(--yellow)',i:'tap',tint:'#fff3c0',lbl:'5 \u043a\u043b\u044e\u0447\u0435\u0439'}
];
function investArt(cv,k){
  const {c,W,H}=Draw.fit(cv);
  const sky=(a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)};
  if(k==='upgr'){
    sky('#8f4dff','#4a19a8');
    c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=18;c.beginPath();c.arc(W*.72,H*.52,H*.34,0,Math.PI*2);c.stroke();
    c.strokeStyle='#ffd60a';c.lineCap='round';c.beginPath();c.arc(W*.72,H*.52,H*.34,-Math.PI/2,-Math.PI/2+Math.PI*1.25);c.stroke();
    c.fillStyle='#fff';c.font='800 '+Math.round(H*.16)+'px -apple-system,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('62%',W*.72,H*.53);
    c.save();c.translate(W*.08,H*.3);c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=3;Draw.rr(c,0,0,W*.42,H*.17,8);c.fill();c.stroke();c.fillStyle='#111';c.font='700 '+Math.round(H*.1)+'px "Roboto Condensed",Arial';c.textAlign='left';c.fillText('\u0410777\u0410\u0410',10,H*.09);c.restore();
    c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.moveTo(W*.24,H*.62);c.lineTo(W*.32,H*.52);c.lineTo(W*.4,H*.62);c.lineTo(W*.35,H*.62);c.lineTo(W*.35,H*.78);c.lineTo(W*.29,H*.78);c.lineTo(W*.29,H*.62);c.fill();
  }else if(k==='tote'){
    sky('#36c25a','#13651f');
    for(let i=0;i<4;i++){c.fillStyle=i%2?'rgba(0,0,0,.18)':'rgba(255,255,255,.08)';c.fillRect(0,H*.35+i*H*.15,W,H*.15)}
    for(let j=0;j<8;j++){c.fillStyle=j%2?'#fff':'#111';c.fillRect(W*.86,H*.35+j*H*.075,10,H*.075);c.fillStyle=j%2?'#111':'#fff';c.fillRect(W*.86+10,H*.35+j*H*.075,10,H*.075)}
    const cars=[['car:sport','red',.62],['car:muscle','yellow',.48],['car:coupe','blue',.36],['car:buggy','white',.2]];
    cars.forEach((x,i)=>Draw.car(c,W*x[2]+40,H*.47+i*H*.15,H/230,{skin:x[0],c1:x[1],c2:'black',wh:'sport'},{noShadow:true}));
  }else{
    sky('#ffd426','#d99a00');
    c.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<3;i++){c.beginPath();c.arc(W*.7,H*.5,H*(.18+i*.12),0,Math.PI*2);c.lineWidth=4;c.strokeStyle='rgba(255,255,255,'+(.35-i*.1)+')';c.stroke()}
    c.fillStyle='#fff';c.beginPath();c.arc(W*.7,H*.5,H*.16,0,Math.PI*2);c.fill();c.fillStyle='#a06c00';c.font='800 '+Math.round(H*.1)+'px -apple-system,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('\u0416\u041c\u0418',W*.7,H*.51);
    c.fillStyle='#fff';c.font='800 '+Math.round(H*.2)+'px -apple-system,Arial';c.textAlign='left';c.fillText('+10',W*.1,H*.4);c.font='700 '+Math.round(H*.1)+'px -apple-system,Arial';c.fillText('\u0437\u0430 \u043a\u043b\u0438\u043a',W*.1,H*.56);
  }
}
const OPEN={};
// 2.7.3: \u0432 \u00ab\u041c\u0430\u0433\u0430\u0437\u0438\u043d\u0435\u00bb \u043f\u043e\u0434 \u043a\u0435\u0439\u0441\u0430\u043c\u0438 \u2014 \u0430\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440, \u043c\u0430\u0433\u0430\u0437\u0438\u043d \u0434\u043d\u044f \u0438 \u043e\u0431\u043c\u0435\u043d \u043a\u043b\u044e\u0447\u0435\u0439
function renderShopMore(){
  const el=$('cs-more');if(!el)return;
  const left2=S.shop.list.length-S.shop.got.length;
  el.innerHTML=secH('\u0415\u0449\u0451 \u0432 \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u0435')+'<div class="rows">'+
    '<button class="row" data-act="inv_upgr"><span class="ico" style="background:var(--purple)">'+ic('up')+'</span><div class="mid"><div class="tt">\u0410\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440</div><div class="ss">\u041d\u043e\u043c\u0435\u0440 \u0438\u043b\u0438 \u0441\u043a\u0438\u043d \u0434\u043e\u0440\u043e\u0436\u0435: \u00d72, \u00d75, \u00d710 \u0438\u043b\u0438 \u043d\u0443\u0436\u043d\u044b\u0439 \u0448\u0430\u043d\u0441</div></div>'+ic('chev','chev')+'</button>'+
    '<button class="row" data-act="inv_shop"><span class="ico" style="background:var(--red)">'+ic('bag')+'</span><div class="mid"><div class="tt">\u041c\u0430\u0433\u0430\u0437\u0438\u043d \u0434\u043d\u044f</div><div class="ss">'+(S.shop.list.length?left2+' '+plural(left2,'\u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u0435','\u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f','\u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u0439')+' \u0441\u0435\u0433\u043e\u0434\u043d\u044f':'\u041a\u0435\u0439\u0441\u044b \u0441\u043e \u0441\u043a\u0438\u0434\u043a\u043e\u0439 \u0438 \u0440\u0435\u0434\u043a\u0438\u0435 \u043d\u043e\u043c\u0435\u0440\u0430')+'</div></div>'+ic('chev','chev')+'</button>'+
    '<button class="row" data-act="inv_exch"><span class="ico" style="background:var(--indigo)">'+ic('swap')+'</span><div class="mid"><div class="tt">\u041e\u0431\u043c\u0435\u043d \u043a\u043b\u044e\u0447\u0435\u0439</div><div class="ss">1 \u043a\u043b\u044e\u0447 = '+fmt(L.KEY_COINS)+'</div></div>'+ic('chev','chev')+'</button>'+
  '</div>';
}
['upgr','tote','clicker','shop','bank','exch'].forEach(id=>{ACT['inv_'+id]=()=>OPEN[id]()});

/* ---------- \u043c\u0430\u0433\u0430\u0437\u0438\u043d \u0434\u043d\u044f ---------- */
OPEN.shop=()=>{Page.push('shop','\u041c\u0430\u0433\u0430\u0437\u0438\u043d \u0434\u043d\u044f',renderDayShop);refreshState(true)};
function renderDayShop(el){
  const sh=S.shop;const end=L.shopEnds(S);
  if(!sh.list.length){el.innerHTML='<div class="empty">\u0413\u043e\u0442\u043e\u0432\u0438\u043c \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f\u2026</div>';return}
  el.innerHTML='<p class="lead">\u0421\u0432\u043e\u0438 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f \u0434\u043b\u044f \u0432\u0430\u0441, \u043e\u0431\u043d\u043e\u0432\u043b\u044f\u044e\u0442\u0441\u044f \u0440\u0430\u0437 \u0432 24 \u0447\u0430\u0441\u0430. \u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0435 \u2014 \u0447\u0435\u0440\u0435\u0437 <b data-left="'+end+'">'+left(end-now())+'</b>. \u041a\u0430\u0436\u0434\u043e\u0435 \u043c\u043e\u0436\u043d\u043e \u043a\u0443\u043f\u0438\u0442\u044c \u043e\u0434\u0438\u043d \u0440\u0430\u0437.</p><div class="rows">'+sh.list.map((o,i)=>{
    const bought=sh.got.includes(i);let vis='',name='',sub='',old=0;
    if(o.k==='case'){const t=TIERS[o.t];vis='<span class="ico" style="background:var(--card2)">'+caseArt(o.t).replace('width="74" height="74"','width="44" height="44"')+'</span>';name='\u041a\u0435\u0439\u0441 \u00ab'+t.name+'\u00bb \u00d7'+o.n;sub='\u041e\u0442\u043a\u0440\u043e\u0435\u0442\u0435 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e, \u043b\u044e\u0431\u0430\u044f \u0441\u0442\u0440\u0430\u043d\u0430';old=t.price*o.n}
    else if(o.k==='skinc'){vis='<span class="ico" style="background:var(--purple)">'+ic('car')+'</span>';name='\u041a\u0435\u0439\u0441 \u0441\u043e \u0441\u043a\u0438\u043d\u0430\u043c\u0438 \u00d7'+o.n;sub='\u041e\u0442\u043a\u0440\u043e\u0435\u0442\u0435 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e';old=L.SKIN_CASE.price*o.n}
    else if(o.k==='stkc'){vis='<span class="ico" style="background:var(--pink)">'+ic('sticker')+'</span>';name='\u041a\u0435\u0439\u0441 \u0441 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430\u043c\u0438 \u00d7'+o.n;sub='\u041e\u0442\u043a\u0440\u043e\u0435\u0442\u0435 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e';old=L.STICKER_CASE.price*o.n}
    else if(o.k==='plate'){const it=Object.assign({id:0},o.it);vis='<div style="width:120px;flex:none">'+plateHTML(it)+'</div>';name=plateText(o.it.pl);sub=matOf(o.it).n+' \u00b7 \u043e\u0446\u0435\u043d\u043a\u0430 '+fmt(appraise(o.it).price)}
    else{vis='<span class="ico" style="background:'+COLORS[o.v].c+'"></span>';name='\u0426\u0432\u0435\u0442 \u00ab'+COLORS[o.v].n+'\u00bb';sub='\u041a\u0440\u0430\u0441\u043a\u0430 \u0434\u043b\u044f \u043c\u0430\u0448\u0438\u043d\u044b \u0438 \u043f\u0438\u0442\u0431\u0430\u0439\u043a\u0430';old=COLORS[o.v].cost}
    const off=old>o.price?Math.round((1-o.price/old)*100):0;
    return'<div class="row"'+(o.k==='plate'?' data-act="shopInsp" data-i="'+i+'"':'')+'>'+vis+'<div class="mid"><div class="tt" style="white-space:normal">'+esc(name)+'</div><div class="ss">'+esc(sub)+'</div>'+(off?'<div class="ey"><s class="num">'+fmtN(old)+'</s> <span class="badge" style="background:var(--red);color:#fff">\u2212'+off+'%</span></div>':'')+'</div>'+
      (bought?'<span class="pill" style="opacity:.5">\u041a\u0443\u043f\u043b\u0435\u043d\u043e</span>':'<button class="pill" data-act="shopBuy" data-i="'+i+'">'+COIN(o.price)+'</button>')+'</div>';
  }).join('')+'</div>';
}
ACT.shopInsp=(el,e)=>{if(e&&e.target.closest('[data-act=shopBuy]'))return;const o=S.shop.list[+el.dataset.i];if(o&&o.k==='plate')inspect(Object.assign({id:0},o.it),{title:plateText(o.it.pl)})};
ACT.shopBuy=el=>{const i=+el.dataset.i;const o=S.shop.list[i];if(!o)return;if(S.bal<o.price){toast('\u041d\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 '+fmt(o.price-S.bal),'err');return}run('shopBuy',{i},{btn:el,key:'shop'+i,ok:()=>Snd.coin()})};

/* ---------- \u0442\u043e\u0442\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440 ---------- */
// tote.race \u0434\u0435\u0440\u0436\u0438\u0442 \u0441\u043d\u0438\u043c\u043e\u043a \u0437\u0430\u0431\u0435\u0433\u0430: \u043f\u043e\u043a\u0430 \u0438\u0434\u0451\u0442 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u044f \u0438 \u043f\u043e\u043a\u0430 \u0438\u0433\u0440\u043e\u043a \u0441\u043c\u043e\u0442\u0440\u0438\u0442 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442, \u044d\u043a\u0440\u0430\u043d \u043d\u0435 \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043d\u0430 \u043d\u043e\u0432\u044b\u0439 \u0437\u0430\u0431\u0435\u0433
let tote={pick:-1,amt:1000,race:null};
OPEN.tote=()=>{if(!S.tote.card)run('toteNew',{},{quiet:true});Page.push('tote','\u0422\u043e\u0442\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440',renderTote,{onClose:()=>{tote.race=null;tote.pick=-1}})};
function renderTote(el){
  const R=tote.race;const card=R?R.card:S.tote.card;const d=L.mskDate(now());const n=S.tote.d===d?S.tote.n:0;
  if(!card){el.innerHTML='<div class="empty">\u0413\u043e\u0442\u043e\u0432\u0438\u043c \u0437\u0430\u0431\u0435\u0433\u2026</div>';return}
  const pick=R?R.pick:tote.pick;
  const pr=L.toteProbs(card.o);const win=pick>=0?Math.floor((R?R.amt:tote.amt)*card.o[pick]):0;
  let foot;
  if(R&&!R.done)foot='<button class="btn pri wide off" id="tote-go">\u0417\u0430\u0431\u0435\u0433 \u0438\u0434\u0451\u0442\u2026</button>';
  else if(R)foot='<button class="btn pri wide" data-act="toteNext" id="tote-go">\u041d\u043e\u0432\u044b\u0439 \u0437\u0430\u0431\u0435\u0433</button>';
  else foot='<button class="btn pri wide'+(tote.pick<0?' off':'')+'" data-act="toteGo" id="tote-go">'+(tote.pick<0?'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043c\u0430\u0448\u0438\u043d\u0443':'\u041f\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u043d\u0430 \u2116'+(tote.pick+1)+' \u00b7 \u0432\u044b\u0438\u0433\u0440\u044b\u0448 '+fmtN(win))+'</button>';
  const res=R&&R.done?'<div class="card p" style="margin:12px var(--g) 0;display:flex;gap:12px;align-items:center"><span class="ico" style="background:'+(R.pay?'var(--green)':'var(--card2)')+'">'+ic(R.pay?'medal':'flag')+'</span><div style="flex:1;min-width:0"><div style="font:600 16px var(--f-ui)">'+(R.pay?'\u041f\u043e\u0431\u0435\u0434\u0430! +'+fmt(R.pay):'\u041f\u0435\u0440\u0432\u044b\u043c \u043f\u0440\u0438\u0448\u0451\u043b \u2116'+(R.win+1))+'</div><div class="muted" style="font-size:13px">'+(R.pay?'\u2116'+(R.win+1)+' \u00ab'+esc(SKINS[card.sk[R.win]].n)+'\u00bb \u043f\u0440\u0438\u0448\u0451\u043b \u043f\u0435\u0440\u0432\u044b\u043c':'\u0412\u0430\u0448\u0430 \u0441\u0442\u0430\u0432\u043a\u0430 \u043d\u0430 \u2116'+(R.pick+1)+' \u043d\u0435 \u0441\u044b\u0433\u0440\u0430\u043b\u0430')+'</div></div></div>':'';
  el.innerHTML='<p class="lead">\u0428\u0435\u0441\u0442\u044c \u043c\u0430\u0448\u0438\u043d, \u0443 \u043a\u0430\u0436\u0434\u043e\u0439 \u0441\u0432\u043e\u0439 \u043a\u043e\u044d\u0444\u0444\u0438\u0446\u0438\u0435\u043d\u0442. \u0428\u0430\u043d\u0441 \u043f\u043e\u0431\u0435\u0434\u044b \u0447\u0435\u0441\u0442\u043d\u044b\u0439 \u0438 \u043f\u043e\u043a\u0430\u0437\u0430\u043d \u0443 \u043a\u0430\u0436\u0434\u043e\u0439 \u043c\u0430\u0448\u0438\u043d\u044b, \u043c\u0430\u0440\u0436\u0430 \u043e\u043a\u043e\u043b\u043e 6%. \u0421\u0442\u0430\u0432\u043e\u043a \u0441\u0435\u0433\u043e\u0434\u043d\u044f: '+n+' \u0438\u0437 '+L.TOTE.perDay+'.</p>'+
    '<div class="card" style="overflow:hidden"><canvas id="tote-cv" style="width:100%;height:240px;display:block"></canvas></div>'+res+
    '<div class="rows" style="margin-top:12px">'+card.o.map((o,i)=>{const w=R&&R.done&&R.win===i;return'<button class="row" data-act="totePick" data-i="'+i+'" style="min-height:62px;'+(pick===i?'box-shadow:inset 0 0 0 2px var(--accent)':'')+'"><span class="ico" style="background:var(--card2);width:70px;height:44px"><canvas data-skin="'+card.sk[i]+'" data-c1="'+TOTE_C[i]+'" data-c2="white" style="width:70px;height:44px"></canvas></span><div class="mid"><div class="tt">'+(i+1)+'. '+esc(SKINS[card.sk[i]].n)+(w?' <span class="badge" style="background:var(--yellow);color:#3a2600">1-\u0435 \u043c\u0435\u0441\u0442\u043e</span>':'')+'</div><div class="ss">\u0448\u0430\u043d\u0441 '+(pr[i]*100).toFixed(1).replace('.',',')+'%</div></div><span class="val" style="font-size:20px">\u00d7'+String(o).replace('.',',')+'</span></button>'}).join('')+'</div>'+
    (R?'':'<div class="field" style="margin-top:14px"><label>\u0421\u0442\u0430\u0432\u043a\u0430, \u043c\u043e\u043d\u0435\u0442 (\u043e\u0442 '+fmtN(L.TOTE.min)+' \u0434\u043e '+fmtN(L.TOTE.max)+')</label><input class="inp num" id="tote-amt" inputmode="numeric" value="'+tote.amt+'" data-on="toteAmt"></div>'+
    '<div class="pad" style="display:flex;gap:8px;flex-wrap:wrap">'+[500,1000,5000,20000,50000].map(v=>'<button class="pill" data-act="toteSet" data-v="'+v+'">'+fmtN(v)+'</button>').join('')+'</div>')+
    '<div class="foot" style="padding-inline:var(--g)">'+foot+'</div>';
  hydrateSkins(el);
  if(!R)ToteRace.idle($('tote-cv'),card);else if(R.done)ToteRace.still($('tote-cv'),card,R.pos,R.win);
}
const TOTE_C=['red','blue','yellow','green','purple','orange'];
ACT.totePick=el=>{if(tote.race)return;tote.pick=+el.dataset.i;Haptic.tick();Page.renderTop()};
ACT.toteSet=el=>{if(tote.race)return;tote.amt=+el.dataset.v;Page.renderTop()};
ACT.toteNext=()=>{tote.race=null;tote.pick=-1;if(!S.tote.card)run('toteNew',{},{quiet:true});Page.renderTop();const pg=[...document.querySelectorAll('.page')].pop();if(pg)pg.scrollTop=0};
ON.toteAmt=el=>{tote.amt=numIn(el.value);const b=$('tote-go');const card=S.tote.card;if(b&&tote.pick>=0&&card&&!tote.race)b.textContent='\u041f\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u043d\u0430 \u2116'+(tote.pick+1)+' \u00b7 \u0432\u044b\u0438\u0433\u0440\u044b\u0448 '+fmtN(Math.floor(tote.amt*card.o[tote.pick]))};
ACT.toteGo=async el=>{
  if(tote.pick<0||tote.race)return;const card=S.tote.card;if(!card)return;
  if(tote.amt<L.TOTE.min||tote.amt>L.TOTE.max){toast('\u0421\u0442\u0430\u0432\u043a\u0430 \u043e\u0442 '+fmt(L.TOTE.min)+' \u0434\u043e '+fmt(L.TOTE.max),'err');return}
  if(S.bal<tote.amt){toast('\u041d\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 '+fmt(tote.amt-S.bal),'err');return}
  const cardSnap={id:card.id,o:card.o.slice(),sk:card.sk.slice()};const pick=tote.pick,amt=tote.amt;
  // \u0441\u043d\u0438\u043c\u043e\u043a \u0441\u0442\u0430\u0432\u0438\u043c \u0434\u043e \u043e\u0442\u0432\u0435\u0442\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u043a\u0430 \u043f\u043e\u0441\u043b\u0435 \u043e\u0442\u0432\u0435\u0442\u0430 \u043f\u043e\u043a\u0430\u0436\u0435\u0442 \u044d\u0442\u043e\u0442 \u0437\u0430\u0431\u0435\u0433, \u0430 \u043d\u0435 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0439
  tote.race={card:cardSnap,pick,amt,win:-1,pay:0,done:false,pos:null};
  const r=await run('tote',{card:card.id,pick,amt},{btn:el,quiet:true});
  if(!r){tote.race=null;Page.renderTop();return}
  const R=tote.race;if(!R)return;R.win=r.win;R.pay=r.pay||0;
  Page.renderTop();
  ToteRace.race(()=>$('tote-cv'),cardSnap,r.win,pick,pos=>{
    R.pos=pos;R.done=true;
    if(r.pay){Snd.win(3);Haptic.ok()}else{Snd.bad()}
    if(tote.race===R)Page.renderTop();
    else toast(r.pay?'\u0422\u043e\u0442\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440: \u043f\u043e\u0431\u0435\u0434\u0430, +'+fmt(r.pay):'\u0422\u043e\u0442\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440: \u043f\u0435\u0440\u0432\u044b\u043c \u043f\u0440\u0438\u0448\u0451\u043b \u2116'+(r.win+1)+', \u0441\u0442\u0430\u0432\u043a\u0430 \u043d\u0435 \u0441\u044b\u0433\u0440\u0430\u043b\u0430');
  });
};
// \u0410\u043d\u0438\u043c\u0430\u0446\u0438\u044f \u0437\u0430\u0431\u0435\u0433\u0430. \u0418\u0441\u0445\u043e\u0434 \u0443\u0436\u0435 \u0440\u0435\u0448\u0451\u043d \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c \u043f\u043e \u043f\u043e\u043a\u0430\u0437\u0430\u043d\u043d\u044b\u043c \u0448\u0430\u043d\u0441\u0430\u043c \u2014 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u044f \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442 \u0435\u0433\u043e.
// 2.6.1: \u0443 \u043a\u0430\u0436\u0434\u043e\u0439 \u043c\u0430\u0448\u0438\u043d\u044b \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u044b\u0439 \u0445\u0430\u0440\u0430\u043a\u0442\u0435\u0440 \u0437\u0430\u0435\u0437\u0434\u0430 \u2014 \u0431\u044b\u0441\u0442\u0440\u044b\u0439 \u0441\u0442\u0430\u0440\u0442 \u0438 \u0443\u0441\u0442\u0430\u043b\u043e\u0441\u0442\u044c, \u0440\u044b\u0432\u043e\u043a \u0432 \u043a\u043e\u043d\u0446\u0435 \u0438\u043b\u0438 \u0440\u043e\u0432\u043d\u044b\u0439 \u0442\u0435\u043c\u043f.
// \u0425\u0430\u0440\u0430\u043a\u0442\u0435\u0440 \u043d\u0435 \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043d\u0438 \u043e\u0442 \u043f\u043e\u0431\u0435\u0434\u0438\u0442\u0435\u043b\u044f, \u043d\u0438 \u043e\u0442 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0439 \u043c\u0430\u0448\u0438\u043d\u044b, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043f\u043e \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u044e \u0438\u0441\u0445\u043e\u0434 \u043d\u0435 \u0443\u0433\u0430\u0434\u0430\u0442\u044c.
const ToteRace=(()=>{
  let raf=0;
  function lanes(c,W,H,card,pos,lead){
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1c3d1f');g.addColorStop(1,'#123015');c.fillStyle=g;c.fillRect(0,0,W,H);
    const lh=(H-20)/6;
    for(let i=0;i<6;i++){const y=10+i*lh;c.fillStyle=i===lead?'#3b4450':i%2?'#2a2f36':'#323840';c.fillRect(0,y,W,lh-2);c.fillStyle='rgba(255,255,255,.55)';c.font='600 11px -apple-system,Arial';c.fillText(String(i+1),6,y+lh/2+4)}
    const fx=W-40;for(let j=0;j<Math.ceil((H-20)/8);j++){c.fillStyle=j%2?'#fff':'#111';c.fillRect(fx,10+j*8,8,8);c.fillStyle=j%2?'#111':'#fff';c.fillRect(fx+8,10+j*8,8,8)}
    for(let i=0;i<6;i++){const y=10+i*lh+lh-6;const x=20+pos[i]*(fx-80);Draw.car(c,x+30,y,lh/80,{skin:card.sk[i],c1:TOTE_C[i],c2:'white',wh:'sport'},{wheelRot:pos[i]*60});
      if(i===lead){c.fillStyle='rgba(255,214,10,.9)';c.beginPath();c.moveTo(x+4,y-lh*.55);c.lineTo(x+14,y-lh*.55);c.lineTo(x+9,y-lh*.38);c.fill()}}
  }
  const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  return{
    idle(cv,card){if(!cv)return;const {c,W,H}=Draw.fit(cv);lanes(c,W,H,card,[0,0,0,0,0,0],-1)},
    still(cv,card,pos,win){if(!cv||!pos)return;const {c,W,H}=Draw.fit(cv);lanes(c,W,H,card,pos,win)},
    // getCv: \u0445\u043e\u043b\u0441\u0442 \u0438\u0449\u0435\u0442\u0441\u044f \u0437\u0430\u043d\u043e\u0432\u043e \u043a\u0430\u0436\u0434\u044b\u0439 \u043a\u0430\u0434\u0440 \u2014 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043c\u043e\u0436\u0435\u0442 \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u0430\u0442\u044c\u0441\u044f \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u0437\u0430\u0431\u0435\u0433\u0430
    race(getCv,card,win,pick,done){
      cancelAnimationFrame(raf);
      const T=6.2,t0=performance.now(),R=Math.random;
      // \u0444\u0438\u043d\u0438\u0448: \u043f\u043e\u0431\u0435\u0434\u0438\u0442\u0435\u043b\u044c \u043d\u0430 \u043b\u0438\u043d\u0438\u0438, \u0432\u0442\u043e\u0440\u043e\u0435 \u043c\u0435\u0441\u0442\u043e \u2014 \u043b\u044e\u0431\u0430\u044f \u0438\u0437 \u043f\u0440\u043e\u0438\u0433\u0440\u0430\u0432\u0448\u0438\u0445 \u043c\u0430\u0448\u0438\u043d, \u043e\u0441\u0442\u0430\u043b\u044c\u043d\u044b\u0435 \u043f\u043e\u0437\u0430\u0434\u0438
      const lose=card.o.map((o,i)=>i).filter(i=>i!==win);const second=lose[Math.floor(R()*lose.length)];
      const fin=card.o.map((o,i)=>i===win?1:i===second?.955+R()*.03:.8+R()*.14);
      // \u0445\u0430\u0440\u0430\u043a\u0442\u0435\u0440: 0 \u2014 \u0431\u044b\u0441\u0442\u0440\u044b\u0439 \u0441\u0442\u0430\u0440\u0442 \u0438 \u0443\u0441\u0442\u0430\u043b\u043e\u0441\u0442\u044c, 1 \u2014 \u0440\u044b\u0432\u043e\u043a \u0432 \u043a\u043e\u043d\u0446\u0435, 2 \u2014 \u0440\u043e\u0432\u043d\u044b\u0439 \u0442\u0435\u043c\u043f
      const kind=card.o.map(()=>Math.floor(R()*3)),pw=card.o.map(()=>1.8+R()*1.4),mix=card.o.map(()=>.55+R()*.35),at=card.o.map(()=>.45+R()*.3);
      const wig=card.o.map(()=>R()*10);
      const shape=(i,t)=>{
        if(kind[i]===0)return mix[i]*(1-Math.pow(1-t,pw[i]))+(1-mix[i])*t;
        if(kind[i]===1){const a=at[i];return t<a?t*.62/a*(1-mix[i]*.3):(.62*(1-mix[i]*.3))+(1-.62*(1-mix[i]*.3))*Math.pow((t-a)/(1-a),1.35)}
        return t*.85+ease(t)*.15;
      };
      let cv=null,ctx=null,pos=fin.map(()=>0),buzz=false;
      const step=ts=>{
        const t=Math.min(1,(ts-t0)/1000/T);
        pos=fin.map((f,i)=>Math.max(0,Math.min(1,f*shape(i,t)+Math.sin(t*10+wig[i])*.006*(1-t)*t*4)));
        let lead=0;pos.forEach((p,i)=>{if(p>pos[lead])lead=i});
        const now=getCv();if(now&&now!==cv){cv=now;ctx=Draw.fit(cv)}
        if(ctx&&cv.isConnected)lanes(ctx.c,ctx.W,ctx.H,card,pos,t<1?lead:win);
        if(!buzz&&t>.9&&pick>=0){buzz=true;Haptic.heavy()}
        if(t<1)raf=requestAnimationFrame(step);else done(pos);
      };raf=requestAnimationFrame(step);
    }
  };
})();

/* ---------- \u0430\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440: \u043a\u0430\u043a UPGRADER \u2014 \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c \u0438\u043b\u0438 \u0448\u0430\u043d\u0441, \u0446\u0435\u043b\u0438 \u043f\u043e\u0434\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440 ---------- */
let upg={kind:'box',ids:[],mode:'',target:null,anim:false};
OPEN.upgr=()=>{upg={kind:'box',ids:[],mode:'',target:null,anim:false};Page.push('upgr','\u0410\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440',renderUpg)};
ACT.upFrom=el=>{upg={kind:el.dataset.k==='inv'?'inv':'box',ids:el.dataset.id?[+el.dataset.id]:[],mode:'',target:null,anim:false};Sheet.close();Page.push('upgr','\u0410\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440',renderUpg)};
ACT.upWith=el=>{upg={kind:'box',ids:[+el.dataset.id],mode:'',target:null,anim:false};Sheet.close();Page.push('upgr','\u0410\u043f\u0433\u0440\u0435\u0439\u0434\u0435\u0440',renderUpg)};
function upInV(){return upg.ids.reduce((s,id)=>{if(upg.kind==='box'){const x=S.box.find(b=>b.id===id);return s+(x?x.price:0)}const x=S.inv.find(b=>b.id===id);return s+(x?SKINS[x.v].v:0)},0)}
function upTargets(inV){
  if(upg.kind==='box'){const o=S.upo;if(!o||o.mode!==upg.mode||o.ids.length!==upg.ids.length||o.ids.some(id=>!upg.ids.includes(id)))return null;return o.list.map(p=>({id:p.id,v:p.price,it:p}))}
  if(!upg.mode)return null;return L.upSkinTargets(inV,upg.mode).slice(0,12).map(k=>({id:k,v:SKINS[k].v}));
}
function renderUpg(el){
  // \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u043c \u0441\u043d\u0438\u043c\u043e\u043a \u0441\u0442\u0430\u0432\u043a\u0438 \u0438 \u0446\u0435\u043b\u0438: \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u044b \u0443\u0436\u0435 \u0441\u043f\u0438\u0441\u0430\u043d\u044b \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c, \u043d\u043e \u0438\u0433\u0440\u043e\u043a \u0434\u043e\u043b\u0436\u0435\u043d \u0432\u0438\u0434\u0435\u0442\u044c, \u043d\u0430 \u0447\u0442\u043e \u0438\u0433\u0440\u0430\u0435\u0442
  const sp=upg.anim&&upg.spin;
  const inV=sp?sp.inV:upInV();const tg=sp?sp.tg:upTargets(inV);const t=sp?sp.t:(tg&&tg.find(x=>x.id===upg.target)||null);
  const ch=sp?sp.ch:(t&&inV?L.upChance(inV,t.v):0);const valid=t&&inV&&t.v>=inV*L.UP.minX&&!upg.anim;
  const stakeItems=sp?sp.items:upg.ids.map(id=>upg.kind==='box'?S.box.find(b=>b.id===id):S.inv.find(b=>b.id===id)).filter(Boolean);
  const mine=upg.kind==='box'?S.box.slice().sort((a,b)=>b.price-a.price):S.inv.filter(x=>x.k==='skin').sort((a,b)=>SKINS[b.v].v-SKINS[a.v].v);
  const lockWhy=x=>upg.kind==='box'?(x.pin?'\u0437\u0430\u043a\u0440\u0435\u043f\u043b\u0451\u043d':L.plateLocked(S,x.id)?'\u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0435':''):(L.skinLocked(S,x)?'\u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d':'');
  el.innerHTML='<p class="lead">\u041f\u043e\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0434\u043e \u043f\u044f\u0442\u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u043e\u0432 \u0438 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c \u2014 \u0441\u0435\u0440\u0432\u0435\u0440 \u043f\u043e\u0434\u0431\u0435\u0440\u0451\u0442 \u0446\u0435\u043b\u0438 \u043d\u0443\u0436\u043d\u043e\u0439 \u0446\u0435\u043d\u044b. \u0428\u0430\u043d\u0441 = \u0441\u0442\u0430\u0432\u043a\u0430 / \u0446\u0435\u043b\u044c \u00d7 0,9, \u043d\u0435 \u0431\u043e\u043b\u044c\u0448\u0435 75%. \u041f\u0440\u0438 \u043d\u0435\u0443\u0434\u0430\u0447\u0435 \u0441\u0442\u0430\u0432\u043a\u0430 \u0441\u0433\u043e\u0440\u0430\u0435\u0442.</p>'+
    '<div class="pad" style="margin-bottom:12px"><div class="segbox"><button class="'+(upg.kind==='box'?'on':'')+'" data-act="upKind" data-k="box">\u041d\u043e\u043c\u0435\u0440\u0430</button><button class="'+(upg.kind==='inv'?'on':'')+'" data-act="upKind" data-k="inv">\u0421\u043a\u0438\u043d\u044b</button></div></div>'+
    '<div class="upg">'+
      '<div class="upc"><div class="muted">\u0421\u0442\u0430\u0432\u043a\u0430</div><div class="upv">'+(stakeItems.length?(upg.kind==='box'?plateHTML(stakeItems[0]):invPreview(stakeItems[0],110,60))+(stakeItems.length>1?'<span class="badge">+'+(stakeItems.length-1)+'</span>':''):'<span class="muted" style="font-size:13px">\u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043d\u0438\u0436\u0435</span>')+'</div><div class="upp">'+(inV?COIN(inV):'\u2014')+'</div></div>'+
      '<div class="upring"><canvas id="up-cv"></canvas><div class="upct"><b class="num" id="up-pct">'+(ch?(ch*100).toFixed(2).replace('.',',')+'%':'\u2014')+'</b><small>\u0448\u0430\u043d\u0441</small></div></div>'+
      '<div class="upc"><div class="muted">\u0426\u0435\u043b\u044c</div><div class="upv">'+(t?(upg.kind==='box'?plateHTML(t.it):invPreview({v:t.id,k:'skin'},110,60)):'<span class="muted" style="font-size:13px">'+(upg.mode?'\u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043d\u0438\u0436\u0435':'\u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c')+'</span>')+'</div><div class="upp">'+(t?COIN(t.v)+'<span class="muted" style="font-size:12px"> \u00d7'+(t.v/Math.max(1,inV)).toFixed(1).replace('.',',')+'</span>':'\u2014')+'</div></div>'+
    '</div>'+
    '<div class="pad upmodes">'+Object.keys(L.UP.modes).map(m=>'<button class="'+(upg.mode===m?'on':'')+(inV?'':' off')+'" data-act="upMode" data-m="'+m+'">'+L.UP.modes[m].n+'</button>').join('')+'<button data-act="upShuf" class="'+(tg&&tg.length?'':'off')+'" aria-label="\u0421\u043b\u0443\u0447\u0430\u0439\u043d\u0430\u044f \u0446\u0435\u043b\u044c">'+ic('shuffle')+'</button></div>'+
    '<div class="pad" style="margin-top:12px"><button class="btn pri wide'+(valid?'':' off')+'" data-act="upGo">'+ic('up')+(upg.anim?'\u041a\u0440\u0443\u0442\u0438\u043c\u2026':valid?'\u041f\u0440\u043e\u043a\u0430\u0447\u0430\u0442\u044c \u00b7 \u0448\u0430\u043d\u0441 '+(ch*100).toFixed(1).replace('.',',')+'%':!inV?'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u0430\u0432\u043a\u0443':!upg.mode?'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c':!t?'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0446\u0435\u043b\u044c':'\u041f\u0440\u043e\u043a\u0430\u0447\u0430\u0442\u044c')+'</button></div>'+
    (tg?'<div class="sec">\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0446\u0435\u043b\u044c <small>'+tg.length+'</small></div>'+(tg.length?'<div class="grid2">'+tg.map(x=>'<button class="mat" data-act="upT" data-id="'+x.id+'" style="display:grid;gap:6px;padding:10px;background:var(--card);'+(upg.target===x.id?'box-shadow:inset 0 0 0 2px var(--accent);':'')+'">'+(upg.kind==='box'?plateHTML(x.it):invPreview({v:x.id,k:'skin'},110,60)+'<span style="font:600 13px var(--f-ui)">'+esc(SKINS[x.id].n)+'</span>')+'<span style="display:flex;justify-content:space-between;align-items:center"><span style="font:600 14px var(--f-ui)">'+COIN(x.v)+'</span><span class="badge">'+(L.upChance(inV,x.v)*100).toFixed(1).replace('.',',')+'%</span></span></button>').join('')+'</div>':'<div class="empty">\u0426\u0435\u043b\u0435\u0439 \u0442\u0430\u043a\u043e\u0439 \u0446\u0435\u043d\u044b \u043d\u0435\u0442. \u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043e\u0439 \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c</div>'):'')+
    '<div class="sec">\u041c\u043e\u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u044b <small>'+upg.ids.length+' \u0438\u0437 '+L.UP.max+'</small></div>'+(mine.length?'<div class="grid2">'+mine.slice(0,80).map(x=>{const on=upg.ids.includes(x.id);const why=lockWhy(x);return'<button class="mat'+(why?' dis':'')+'" data-act="upPick" data-id="'+x.id+'" style="display:grid;gap:6px;padding:10px;background:var(--card);position:relative;'+(on?'box-shadow:inset 0 0 0 2px var(--accent)':'')+'">'+(upg.kind==='box'?plateHTML(x):invPreview(x,110,60))+'<span style="font:600 14px var(--f-ui)">'+COIN(upg.kind==='box'?x.price:SKINS[x.v].v)+'</span>'+(why?'<span class="lockb">'+ic('lock')+'\u043d\u0435\u043b\u044c\u0437\u044f \u043f\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c: '+why+'</span>':'')+'</button>'}).join('')+'</div>':'<div class="empty">\u041d\u0435\u0447\u0435\u0433\u043e \u043f\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c</div>')+
    (S.up.length?'<div class="sec">\u0418\u0441\u0442\u043e\u0440\u0438\u044f</div><div class="group">'+S.up.slice().reverse().map(h=>'<div class="li noic"><span class="lt">'+(h.win?'\u0423\u0441\u043f\u0435\u0445':'\u041d\u0435\u0443\u0434\u0430\u0447\u0430')+' \u00b7 \u0448\u0430\u043d\u0441 '+String(h.ch).replace('.',',')+'%</span><span class="lv num" style="color:'+(h.win?'var(--green)':'var(--red)')+'">'+(h.win?'+'+fmtN(h.out):'\u2212'+fmtN(h.in))+'</span></div>').join('')+'</div>':'');
  hydrateSkins(el);upGauge(ch,sp?sp.at:null);upKeep();
}
// 2.6.1: \u043f\u0440\u0438 \u0432\u044b\u0431\u043e\u0440\u0435 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u0430 \u0441\u043f\u0438\u0441\u043e\u043a \u0446\u0435\u043b\u0435\u0439 \u0432\u044b\u0448\u0435 \u043f\u0440\u043e\u043f\u0430\u0434\u0430\u0435\u0442 \u0438 \u043f\u043e\u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u0437\u0430\u043d\u043e\u0432\u043e (\u0441\u0435\u0440\u0432\u0435\u0440 \u043f\u043e\u0434\u0431\u0438\u0440\u0430\u0435\u0442 \u0446\u0435\u043b\u0438), \u0438 \u0432\u0441\u0451 \u0443\u0435\u0437\u0436\u0430\u043b\u043e.
// \u0422\u0435\u043f\u0435\u0440\u044c \u043d\u0430\u0436\u0430\u0442\u044b\u0439 \u043f\u0440\u0435\u0434\u043c\u0435\u0442 \u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u043d\u0430 \u0442\u043e\u043c \u0436\u0435 \u043c\u0435\u0441\u0442\u0435 \u044d\u043a\u0440\u0430\u043d\u0430, \u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0431\u044b \u0440\u0430\u0437 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043d\u0438 \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u0430\u043b\u0430\u0441\u044c \u0437\u0430 2 \u0441\u0435\u043a\u0443\u043d\u0434\u044b
function upKeep(){
  const a=upg.anchor;if(!a||Date.now()>a.until)return;const p=Page.top();if(!p||p.id!=='upgr')return;
  const n=p.el.querySelector('[data-act="'+a.act+'"][data-id="'+a.id+'"]');if(!n)return;
  const d=n.getBoundingClientRect().top-a.y;if(Math.abs(d)>1)p.el.scrollTop+=d;
}
function upGauge(ch,roll){
  const cv=$('up-cv');if(!cv)return;const {c,W,H}=Draw.fit(cv);const cx=W/2,cy=H/2,r=Math.min(W,H)/2-10;
  c.lineWidth=12;c.lineCap='round';c.strokeStyle='rgba(118,118,128,.3)';c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.stroke();
  if(ch>0){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ffd60a');g.addColorStop(1,'#ff8a00');c.strokeStyle=g;c.beginPath();c.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+ch*Math.PI*2);c.stroke()}
  if(roll!=null){const a=-Math.PI/2+roll*Math.PI*2;c.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--text')||'#fff';c.beginPath();c.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,8,0,Math.PI*2);c.fill()}
}
ACT.upKind=el=>{upg={kind:el.dataset.k,ids:[],mode:'',target:null,anim:false};Page.renderTop()};
ACT.upPick=el=>{
  if(upg.anim)return;const id=+el.dataset.id;upg.anchor={act:'upPick',id:String(id),y:el.getBoundingClientRect().top,until:Date.now()+2000};
  if(el.classList.contains('dis')){toast(upg.kind==='box'?'\u0417\u0430\u043a\u0440\u0435\u043f\u043b\u0451\u043d\u043d\u044b\u0435 \u0438 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044b\u0435 \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0443 \u043d\u043e\u043c\u0435\u0440\u0430 \u043d\u0435\u043b\u044c\u0437\u044f \u0441\u0442\u0430\u0432\u0438\u0442\u044c':'\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044b\u0439 \u0441\u043a\u0438\u043d \u043d\u0435\u043b\u044c\u0437\u044f \u043f\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c. \u041f\u043e\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0443 \u0434\u0440\u0443\u0433\u043e\u0439','err');return}
  if(upg.ids.includes(id))upg.ids=upg.ids.filter(x=>x!==id);else if(upg.ids.length<L.UP.max)upg.ids.push(id);else{toast('\u041d\u0435 \u0431\u043e\u043b\u044c\u0448\u0435 \u043f\u044f\u0442\u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u043e\u0432');return}
  upg.target=null;Haptic.tick();
  if(upg.mode&&upg.ids.length)upLoad();else Page.renderTop();
};
ACT.upMode=el=>{if(upg.anim)return;if(!upg.ids.length){toast('\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u044b \u0434\u043b\u044f \u0441\u0442\u0430\u0432\u043a\u0438','err');return}upg.mode=el.dataset.m;upg.target=null;Haptic.tick();upLoad()};
async function upLoad(){
  if(upg.kind==='inv'){Page.renderTop();return}
  Page.renderTop();
  const r=await run('upOffer',{kind:'box',ids:upg.ids,mode:upg.mode},{quiet:true,key:'upOffer'});
  if(r&&S.upo&&S.upo.list.length){const inV=upInV();const want=L.upGoal(inV,upg.mode);let best=S.upo.list[0];S.upo.list.forEach(p=>{if(Math.abs(p.price-want)<Math.abs(best.price-want))best=p});upg.target=best.id}
  Page.renderTop();
}
ACT.upT=el=>{if(upg.anim)return;const id=el.dataset.id;upg.anchor={act:'upT',id:String(id),y:el.getBoundingClientRect().top,until:Date.now()+1000};upg.target=upg.kind==='box'?+id:id;Haptic.tick();Page.renderTop()};
ACT.upShuf=()=>{const tg=upTargets(upInV());if(!tg||!tg.length)return;upg.target=L.pick(tg).id;Haptic.tick();Page.renderTop()};
ACT.upGo=async el=>{
  if(upg.anim)return;
  const inV=upInV();const tg=upTargets(inV);const tt=tg&&tg.find(x=>x.id===upg.target);if(!tt)return;
  const items=upg.ids.map(id=>upg.kind==='box'?S.box.find(b=>b.id===id):S.inv.find(b=>b.id===id)).filter(Boolean).map(x=>Object.assign({},x));
  upg.spin={inV,tg,t:tt,ch:L.upChance(inV,tt.v),items,at:null};upg.anim=true;
  const r=await run('up',{kind:upg.kind,ids:upg.ids,target:upg.target},{btn:el,quiet:true});
  if(!r){upg.anim=false;upg.spin=null;Page.renderTop();return}
  upg.spin.ch=r.ch;Page.renderTop();
  const T=3.2,t0=performance.now();const turns=4;
  const step=ts=>{const t=Math.min(1,(ts-t0)/1000/T);const k=1-Math.pow(1-t,3.2);const v=(turns+r.roll)*k;if(upg.spin)upg.spin.at=v%1;upGauge(r.ch,v%1);if(Math.floor(v*12)!==Math.floor(((turns+r.roll)*(1-Math.pow(1-Math.max(0,t-.016),3.2)))*12))Snd.tick();
    if(t<1)requestAnimationFrame(step);else{
      upg.anim=false;upg.spin=null;
      if(r.win){toast('\u0410\u043f\u0433\u0440\u0435\u0439\u0434 \u0443\u0434\u0430\u043b\u0441\u044f! +'+fmt(r.tv));Snd.win(4);Haptic.ok()}else{toast('\u041d\u0435 \u043f\u043e\u0432\u0435\u0437\u043b\u043e. \u0421\u0442\u0430\u0432\u043a\u0430 \u0441\u0433\u043e\u0440\u0435\u043b\u0430');Snd.bad();Haptic.err()}
      upg.ids=[];upg.target=null;setTimeout(()=>Page.renderTop(),900);
    }};requestAnimationFrame(step);
};

/* ---------- \u043a\u043b\u0438\u043a\u0435\u0440 ---------- */
// 2.2: \u0441\u0435\u0441\u0441\u0438\u044f \u0438\u0434\u0451\u0442 \u043d\u0430 \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e\u043c \u043f\u043e\u043b\u043d\u043e\u044d\u043a\u0440\u0430\u043d\u043d\u043e\u043c \u0441\u043b\u043e\u0435 \u2014 \u0431\u0435\u0437 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438, \u0432\u044b\u0434\u0435\u043b\u0435\u043d\u0438\u044f, \u043c\u0435\u043d\u044e \u0434\u043e\u043b\u0433\u043e\u0433\u043e \u043d\u0430\u0436\u0430\u0442\u0438\u044f,
// \u043c\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u044f \u0434\u0432\u0443\u043c\u044f \u043f\u0430\u043b\u044c\u0446\u0430\u043c\u0438 \u0438 \u0441\u0432\u0430\u0439\u043f\u043e\u0432 Telegram. \u041a\u0430\u0436\u0434\u044b\u0439 \u043f\u0430\u043b\u0435\u0446 \u2014 \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e\u0435 \u043d\u0430\u0436\u0430\u0442\u0438\u0435.
let clk=null;
OPEN.clicker=()=>Page.push('clicker','\u041a\u043b\u0438\u043a\u0435\u0440',renderClicker);
function renderClicker(el){
  const max=L.CLICK.sec*L.CLICK.cps*L.CLICK.pay;
  el.innerHTML='<p class="lead">\u041e\u0434\u043d\u0430 \u043c\u0438\u043d\u0443\u0442\u0430 \u043a\u043b\u0438\u043a\u043e\u0432 \u0441\u0442\u043e\u0438\u0442 '+keyN(L.CLICK.keys)+' ('+fmt(L.CLICK.keys*L.KEY_COINS)+'). \u0414\u043e '+L.CLICK.cps+' \u043d\u0430\u0436\u0430\u0442\u0438\u0439 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443, \u043a\u0430\u0436\u0434\u043e\u0435 \u043f\u0440\u0438\u043d\u043e\u0441\u0438\u0442 '+fmt(L.CLICK.pay)+'. \u041c\u0430\u043a\u0441\u0438\u043c\u0443\u043c \u0437\u0430 \u0441\u0435\u0441\u0441\u0438\u044e \u2014 '+fmt(max)+'. \u041c\u043e\u0436\u043d\u043e \u0436\u0430\u0442\u044c \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u0438\u043c\u0438 \u043f\u0430\u043b\u044c\u0446\u0430\u043c\u0438.</p>'+
    '<div class="gc g-yellow" style="margin:0 var(--g);height:200px"><span class="art" style="right:14px;top:14px;width:90px;height:90px;color:rgba(255,255,255,.55)">'+ic('tap')+'</span><span class="k">\u0423 \u0432\u0430\u0441 '+keyN(S.keys)+'</span><span class="t" style="font-size:24px">\u041a\u043b\u0438\u043a\u0435\u0440</span><span class="s">60 \u0441\u0435\u043a\u0443\u043d\u0434, \u0447\u0442\u043e\u0431\u044b \u043d\u0430\u0431\u0440\u0430\u0442\u044c \u043a\u0430\u043a \u043c\u043e\u0436\u043d\u043e \u0431\u043e\u043b\u044c\u0448\u0435</span><span class="act"><button class="pill on-card" data-act="clickStart">'+ic('key')+'\u041d\u0430\u0447\u0430\u0442\u044c \u0437\u0430 '+keyN(L.CLICK.keys)+'</button></span></div>';
}
ACT.clickStart=async el=>{
  if(clk)return;
  if(S.keys<L.CLICK.keys){toast('\u041d\u0443\u0436\u043d\u043e '+keyN(L.CLICK.keys)+'. \u041a\u043b\u044e\u0447\u0438 \u0434\u0430\u044e\u0442 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b, \u0437\u0430\u0434\u0430\u043d\u0438\u044f, \u043e\u0433\u043e\u043d\u0451\u043a \u0438 \u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u043d\u0435\u0434\u0435\u043b\u0438','err');return}
  const r=await run('clickStart',{},{btn:el,quiet:true});if(!r)return;
  clk={id:r.click,n:0,t0:performance.now(),left:L.CLICK.sec,on:true,stamps:[],tm:0};
  clickOverlay();
  const tick=()=>{if(!clk||!clk.on)return;clk.left=L.CLICK.sec-(performance.now()-clk.t0)/1000;const t=$('clk-t');if(t)t.textContent=Math.max(0,Math.ceil(clk.left))+' \u0441';if(clk.left<=0)clickEnd()};
  clk.tm=setInterval(tick,200);
};
const clkBlock=e=>{if(e.cancelable)e.preventDefault()};
function clickOverlay(){
  const ov=document.createElement('div');ov.id='clk-ov';ov.className='clk-ov';
  ov.innerHTML='<div class="clk-top"><div><div class="num" id="clk-n">0</div><div class="clk-sub num" id="clk-m">'+fmt(0)+'</div></div><div class="clk-time num" id="clk-t">'+L.CLICK.sec+' \u0441</div></div>'+
    '<div class="clk-zone" id="clk-zone"><div class="clk-btn" id="clk-btn">\u0416\u041c\u0418</div><div class="clk-hint">\u0416\u043c\u0438\u0442\u0435 \u0432 \u043b\u044e\u0431\u043e\u043c \u043c\u0435\u0441\u0442\u0435 \u044d\u0442\u043e\u0439 \u0437\u043e\u043d\u044b, \u043c\u043e\u0436\u043d\u043e \u0434\u0432\u0443\u043c\u044f \u0440\u0443\u043a\u0430\u043c\u0438</div></div>';
  document.body.appendChild(ov);document.body.classList.add('clk-on');
  ['touchstart','touchmove','touchend','gesturestart','gesturechange','gestureend','contextmenu','selectstart','dblclick'].forEach(t=>ov.addEventListener(t,clkBlock,{passive:false}));
  $('clk-zone').addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();clickTap()},{passive:false});
  try{if(TG){if(TG.disableVerticalSwipes)TG.disableVerticalSwipes();if(TG.enableClosingConfirmation)TG.enableClosingConfirmation()}}catch(e){}
}
function clickOverlayOff(){
  const ov=$('clk-ov');if(ov)ov.remove();document.body.classList.remove('clk-on');
  try{if(TG&&TG.disableClosingConfirmation)TG.disableClosingConfirmation()}catch(e){}
}
function clickTap(){
  if(!clk||!clk.on)return;const t=performance.now();clk.stamps=clk.stamps.filter(x=>t-x<1000);
  if(clk.stamps.length>=L.CLICK.cps)return;clk.stamps.push(t);clk.n++;
  const n=$('clk-n'),m=$('clk-m'),b=$('clk-btn');if(n)n.textContent=clk.n;if(m)m.textContent=fmt(clk.n*L.CLICK.pay);
  if(b){b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')}
  Haptic.tick();if(clk.n%5===0)Snd.tick();
}
async function clickEnd(){
  if(!clk||!clk.on)return;clk.on=false;clearInterval(clk.tm);const c=clk;
  clickOverlayOff();
  try{const r=await act('clickEnd',{id:c.id,n:c.n});toast(r.msg);Snd.coin()}catch(e){toast(e.message,e.pending?'':'err')}
  clk=null;render();
}

/* ---------- \u0431\u0430\u043d\u043a ---------- */
let bk={a:10000,d:7};
OPEN.bank=()=>Page.push('bank','\u0411\u0430\u043d\u043a',renderBank);
function renderBank(el){
  const t=now();const tot=S.bank.reduce((s,b)=>s+b.a,0);
  el.innerHTML='<p class="lead">1% \u0432 \u0434\u0435\u043d\u044c, \u0441\u0440\u043e\u043a \u0434\u043e '+L.BANK.maxDays+' \u0434\u043d\u0435\u0439, \u0432\u043e \u0432\u043a\u043b\u0430\u0434\u0430\u0445 \u0434\u043e '+fmt(L.BANK.cap)+'. \u0415\u0441\u043b\u0438 \u0437\u0430\u0431\u0440\u0430\u0442\u044c \u0440\u0430\u043d\u044c\u0448\u0435 \u0441\u0440\u043e\u043a\u0430 \u2014 \u0432\u0435\u0440\u043d\u0451\u0442\u0441\u044f \u0441\u0443\u043c\u043c\u0430 \u043c\u0438\u043d\u0443\u0441 '+Math.round(L.BANK.pen*100)+'%, \u0431\u0435\u0437 \u043f\u0440\u043e\u0446\u0435\u043d\u0442\u043e\u0432.</p>'+
    (S.bank.length?'<div class="rows">'+S.bank.map(b=>{const end=b.t+b.d*864e5,ready=t>=end,p=Math.min(1,(t-b.t)/(end-b.t));return'<div class="row"><span class="ico" style="background:var(--teal)">'+ic('bank')+'</span><div class="mid"><div class="tt num">'+fmtN(b.a)+' \u2192 '+fmtN(Math.floor(b.a*(1+L.BANK.rate*b.d)))+'</div><div class="ss">'+(ready?'\u0413\u043e\u0442\u043e\u0432\u043e \u043a \u0432\u044b\u0434\u0430\u0447\u0435':'\u041e\u0441\u0442\u0430\u043b\u043e\u0441\u044c '+left(end-t))+'</div><div class="bar" style="margin-top:8px"><i style="width:'+(p*100).toFixed(1)+'%;background:linear-gradient(90deg,#6fe6ef,var(--teal))"></i></div></div><button class="pill" data-act="bankTake" data-id="'+b.id+'" data-r="'+(ready?1:0)+'">'+(ready?'\u0417\u0430\u0431\u0440\u0430\u0442\u044c':'\u0414\u043e\u0441\u0440\u043e\u0447\u043d\u043e')+'</button></div>'}).join('')+'</div>':'')+
    '<div class="sec">\u041d\u043e\u0432\u044b\u0439 \u0432\u043a\u043b\u0430\u0434</div>'+
    '<div class="field"><label>\u0421\u0443\u043c\u043c\u0430, \u043c\u043e\u043d\u0435\u0442</label><input class="inp num" id="bk-a" inputmode="numeric" value="'+bk.a+'" data-on="bkA"></div>'+
    '<div class="field"><label>\u0421\u0440\u043e\u043a: <b id="bk-dl">'+bk.d+' '+plural(bk.d,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439')+'</b></label><input type="range" min="1" max="'+L.BANK.maxDays+'" value="'+bk.d+'" data-on="bkD" style="width:100%;accent-color:var(--teal)"></div>'+
    '<div class="card p" style="display:flex;justify-content:space-between"><span class="muted">\u041f\u043e\u043b\u0443\u0447\u0438\u0442\u0435</span><b class="num" id="bk-res">'+fmt(Math.floor(bk.a*(1+L.BANK.rate*bk.d)))+'</b></div>'+
    '<div class="pad" style="margin-top:12px"><button class="btn pri wide'+(S.bank.length>=L.BANK.maxN?' off':'')+'" data-act="bankPut">'+(S.bank.length>=L.BANK.maxN?'\u041d\u0435 \u0431\u043e\u043b\u044c\u0448\u0435 '+L.BANK.maxN+' \u0432\u043a\u043b\u0430\u0434\u043e\u0432':'\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0432\u043a\u043b\u0430\u0434')+'</button></div><p class="note">\u0421\u0435\u0439\u0447\u0430\u0441 \u0432\u043e \u0432\u043a\u043b\u0430\u0434\u0430\u0445 '+fmt(tot)+'.</p>';
}
ON.bkA=el=>{bk.a=numIn(el.value);const r=$('bk-res');if(r)r.textContent=fmt(Math.floor(bk.a*(1+L.BANK.rate*bk.d)))};
ON.bkD=el=>{bk.d=+el.value;const l=$('bk-dl');if(l)l.textContent=bk.d+' '+plural(bk.d,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439');ON.bkA({value:String(bk.a)})};
ACT.bankPut=el=>run('bankPut',{a:bk.a,d:bk.d},{btn:el});
ACT.bankTake=el=>{const go=()=>run('bankTake',{id:el.dataset.id},{btn:el,ok:()=>Snd.coin()});if(el.dataset.r==='1')go();else confirmSheet('\u0417\u0430\u0431\u0440\u0430\u0442\u044c \u0434\u043e\u0441\u0440\u043e\u0447\u043d\u043e?','\u041f\u0440\u043e\u0446\u0435\u043d\u0442\u044b \u0441\u0433\u043e\u0440\u044f\u0442, \u0430 \u0441\u043e \u0432\u043a\u043b\u0430\u0434\u0430 \u0441\u043f\u0438\u0448\u0435\u0442\u0441\u044f '+Math.round(L.BANK.pen*100)+'%.','\u0417\u0430\u0431\u0440\u0430\u0442\u044c',go,true)};

/* ---------- \u043e\u0431\u043c\u0435\u043d: \u043a\u043b\u044e\u0447\u0438 \u0432 \u043c\u043e\u043d\u0435\u0442\u044b ---------- */
let ex={n:10};
OPEN.exch=()=>Page.push('exch','\u041e\u0431\u043c\u0435\u043d \u043a\u043b\u044e\u0447\u0435\u0439',renderExch);
function renderExch(el){
  ex.n=Math.max(1,Math.min(ex.n,Math.max(1,S.keys)));
  el.innerHTML='<p class="lead">1 \u043a\u043b\u044e\u0447 = '+fmt(L.KEY_COINS)+'. \u041e\u0431\u043c\u0435\u043d \u0432 \u043e\u0434\u043d\u0443 \u0441\u0442\u043e\u0440\u043e\u043d\u0443: \u043c\u043e\u043d\u0435\u0442\u044b \u0432 \u043a\u043b\u044e\u0447\u0438 \u043d\u0435 \u043e\u0431\u043c\u0435\u043d\u0438\u0432\u0430\u044e\u0442\u0441\u044f. \u041a\u043b\u044e\u0447\u0438 \u043c\u043e\u0436\u043d\u043e \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u0432 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u0430\u0445, \u0437\u0430\u0434\u0430\u043d\u0438\u044f\u0445, \u0437\u0430 \u043e\u0433\u043e\u043d\u0451\u043a \u0438 \u0432 \u043d\u0430\u0433\u0440\u0430\u0434\u0435 \u043d\u0435\u0434\u0435\u043b\u0438.</p>'+
    '<div class="card p" style="display:grid;gap:14px"><div style="display:flex;align-items:center;justify-content:space-between"><span class="muted">\u041e\u0442\u0434\u0430\u0451\u0442\u0435</span><b class="num" style="font-size:20px">'+keyN(ex.n)+'</b></div><div style="display:flex;align-items:center;justify-content:space-between"><span class="muted">\u041f\u043e\u043b\u0443\u0447\u0430\u0435\u0442\u0435</span><b class="num" style="font-size:20px">'+fmt(ex.n*L.KEY_COINS)+'</b></div>'+
    '<div style="display:flex;gap:8px;align-items:center"><button class="iconbtn" data-act="exN" data-d="-1" aria-label="\u041c\u0435\u043d\u044c\u0448\u0435">\u2212</button><input class="inp num" style="text-align:center" inputmode="numeric" value="'+ex.n+'" data-on="exN"><button class="iconbtn" data-act="exN" data-d="1" aria-label="\u0411\u043e\u043b\u044c\u0448\u0435">'+ic('plus')+'</button></div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap">'+[1,10,50,100].map(v=>'<button class="pill" data-act="exSet" data-v="'+v+'">'+v+'</button>').join('')+'<button class="pill" data-act="exMax">\u0412\u0441\u0435 ('+fmtN(S.keys)+')</button></div></div>'+
    '<div class="pad" style="margin-top:12px"><button class="btn pri wide'+(S.keys<1?' off':'')+'" data-act="exGo">\u041e\u0431\u043c\u0435\u043d\u044f\u0442\u044c</button></div>';
}
ACT.exN=el=>{ex.n=Math.max(1,ex.n+(+el.dataset.d));Page.renderTop()};
ACT.exSet=el=>{ex.n=+el.dataset.v;Page.renderTop()};
ACT.exMax=()=>{ex.n=Math.max(1,S.keys);Page.renderTop()};
ON.exNChange=el=>{ex.n=Math.max(1,numIn(el.value)||1);Page.renderTop()};
ACT.exGo=el=>{if(ex.n>S.keys){toast('\u041d\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043a\u043b\u044e\u0447\u0435\u0439','err');return}confirmSheet('\u041e\u0431\u043c\u0435\u043d\u044f\u0442\u044c?',keyN(ex.n)+' \u2192 '+fmt(ex.n*L.KEY_COINS)+'. \u041e\u0431\u0440\u0430\u0442\u043d\u043e \u043c\u043e\u043d\u0435\u0442\u044b \u0432 \u043a\u043b\u044e\u0447\u0438 \u043d\u0435 \u043e\u0431\u043c\u0435\u043d\u0438\u0432\u0430\u044e\u0442\u0441\u044f.','\u041e\u0431\u043c\u0435\u043d\u044f\u0442\u044c',()=>run('k2c',{n:ex.n},{ok:()=>Snd.coin()}))};
const shortN=n=>n>=1e9?(n/1e9).toFixed(1).replace('.',',')+' \u043c\u043b\u0440\u0434':n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' \u043c\u043b\u043d':n>=1e4?Math.round(n/1e3)+' \u0442\u044b\u0441':fmtN(n);

/* ================= \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u00ab\u0421\u0435\u0437\u043e\u043d\u00bb: \u0435\u0436\u0435\u0434\u043d\u0435\u0432\u043d\u0430\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u0430, \u043e\u0433\u043e\u043d\u0451\u043a, \u043d\u0435\u0434\u0435\u043b\u044f, \u0437\u0430\u0434\u0430\u043d\u0438\u044f, \u043f\u0440\u043e\u043f\u0443\u0441\u043a ================= */
function rewardIcon(r){
  if(!r)return'';
  if(r.blat)return'<span style="color:var(--purple);width:26px;height:26px;display:grid;place-items:center">'+ic('blat')+'</span>';
  if(r.m)return'<span style="color:var(--gold);width:30px;height:30px;display:grid;place-items:center"><i class="coin" style="width:26px;height:26px"></i></span>';
  if(r.k)return'<span style="color:var(--teal)">'+ic('key')+'</span>';
  if(r.sc)return'<span style="color:var(--purple)">'+ic('car')+'</span>';
  if(r.tc)return'<span style="color:var(--pink)">'+ic('sticker')+'</span>';
  if(r.pv)return'<span>'+caseArt(r.pv.t).replace('width="74" height="74"','width="32" height="32"')+'</span>';
  if(r.skin)return'<canvas data-skin="'+r.skin+'" style="width:76px;height:40px"></canvas>';
  if(r.plate)return plateHTML(L.SPECIAL[r.plate]);
  return'';
}
function rwShort(r){if(r.blat)return{a:fmtN(r.blat),b:'\u0431\u043b\u0430\u0442\u0430'};if(r.m)return{a:shortN(r.m),b:'\u043c\u043e\u043d\u0435\u0442'};if(r.k)return{a:keyN(r.k),b:'\u043a\u043b\u044e\u0447\u0438'};if(r.sc)return{a:'\u041a\u0435\u0439\u0441'+(r.sc>1?' \u00d7'+r.sc:''),b:'\u0441\u043e \u0441\u043a\u0438\u043d\u0430\u043c\u0438'};if(r.tc)return{a:'\u041a\u0435\u0439\u0441'+(r.tc>1?' \u00d7'+r.tc:''),b:'\u0441 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430\u043c\u0438'};if(r.pv)return{a:TIERS[r.pv.t].name+' \u00d7'+r.pv.n,b:'\u043a\u0435\u0439\u0441\u044b \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e'};if(r.skin)return{a:SKINS[r.skin].n,b:'\u0443\u043d\u0438\u043a\u0430\u043b\u044c\u043d\u044b\u0439 \u0441\u043a\u0438\u043d'};if(r.plate)return{a:'\u041d\u043e\u043c\u0435\u0440',b:'\u0443\u043d\u0438\u043a\u0430\u043b\u044c\u043d\u044b\u0439'};return L.rewardText(r)}
function dailyCard(t){
  const F=S.fire;const ready=L.dayReady(S,t);const alive=L.fireAlive(S,t);const n=alive?F.n:0;
  const mid=L.mskMidnight(t);const toNext=L.FIRE.every-(n%L.FIRE.every);
  const fix=L.fireCanFix(S,t);const fixAt=L.fireFixAt(S);
  return'<div class="card p daily"><div style="display:flex;align-items:center;gap:14px">'+
    '<div class="flame'+(alive&&!ready?' lit':alive?' warm':'')+'">'+ic('fire')+'<b class="num">'+n+'</b></div>'+
    '<div style="flex:1;min-width:0"><div style="font:700 18px var(--f-ui)">'+(ready?'\u0415\u0436\u0435\u0434\u043d\u0435\u0432\u043d\u0430\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u0430':'\u041d\u0430\u0433\u0440\u0430\u0434\u0430 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0430')+'</div>'+
      '<div class="muted" style="font-size:14px">'+(ready?fmt(L.DAILY_M)+(n?' \u00b7 \u043e\u0433\u043e\u043d\u0451\u043a '+n+' '+plural(n,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439'):' \u00b7 \u0437\u0430\u0436\u0433\u0438\u0442\u0435 \u043e\u0433\u043e\u043d\u0451\u043a'):'\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0430\u044f \u0447\u0435\u0440\u0435\u0437 <span data-left="'+mid+'">'+left(mid-t)+'</span>')+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+(n?'\u0415\u0449\u0451 '+toNext+' '+plural(toNext,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439')+' \u0434\u043e +'+keyN(L.FIRE.keys)+' \u00b7 \u0440\u0435\u043a\u043e\u0440\u0434 '+F.best:'\u041a\u0430\u0436\u0434\u044b\u0435 '+L.FIRE.every+' \u0434\u043d\u0435\u0439 \u043f\u043e\u0434\u0440\u044f\u0434 \u2014 +'+keyN(L.FIRE.keys))+'</div></div></div>'+
    (ready?'<button class="btn pri wide" style="margin-top:14px" data-act="dayClaim">'+ic('gift')+'\u0417\u0430\u0431\u0440\u0430\u0442\u044c '+fmt(L.DAILY_M)+'</button>':'')+
    (fix?'<div class="row" style="margin-top:12px;background:rgba(10,132,255,.12);min-height:0"><div class="mid"><div class="tt" style="white-space:normal;font-size:16px">\u041e\u0433\u043e\u043d\u0451\u043a \u043f\u043e\u0433\u0430\u0441 \u043f\u043e\u0441\u043b\u0435 '+F.lost.n+' '+plural(F.lost.n,'\u0434\u043d\u044f','\u0434\u043d\u0435\u0439','\u0434\u043d\u0435\u0439')+'</div><div class="ss" style="white-space:normal">\u0420\u0430\u0437\u043c\u043e\u0440\u043e\u0437\u0438\u0442\u044c \u043c\u043e\u0436\u043d\u043e \u0440\u0430\u0437 \u0432 3 \u043c\u0435\u0441\u044f\u0446\u0430 \u2014 \u0441\u0435\u0440\u0438\u044f \u043f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u0441\u044f</div></div><button class="pill" data-act="fireFix" style="background:var(--blue);color:#fff">\u0420\u0430\u0437\u043c\u043e\u0440\u043e\u0437\u0438\u0442\u044c</button></div>':
      F.lost&&F.d===L.mskDate(t)&&fixAt>t?'<p class="note" style="margin:10px 0 0">\u041e\u0433\u043e\u043d\u0451\u043a \u043f\u043e\u0433\u0430\u0441. \u0420\u0430\u0437\u043c\u043e\u0440\u043e\u0437\u043a\u0430 \u0441\u043d\u043e\u0432\u0430 \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0430 '+dateRu(fixAt)+'.</p>':'')+
  '</div>';
}
function rbCard(t){
  const r=S.rb;if(!r||r.st==='done')return'';
  if(r.st==='wait'){const need=L.REF_LVL*L.SEASON.lvlXp;const p=Math.min(1,S.xp/need);
    return'<div class="card p" style="margin-top:12px"><div style="display:flex;align-items:center;gap:12px">'+ring(p,'var(--orange)')+'<div style="flex:1"><div style="font:600 16px var(--f-ui)">\u041f\u043e\u0434\u0430\u0440\u043e\u043a \u043e\u0442 \u0434\u0440\u0443\u0433\u0430 '+esc(r.by)+'</div><div class="muted" style="font-size:14px">\u0414\u043e\u0439\u0434\u0438\u0442\u0435 \u0434\u043e '+L.REF_LVL+' \u0443\u0440\u043e\u0432\u043d\u044f \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430 \u2014 \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 '+fmt(r.tot)+(r.blatTot?' \u0438 '+r.blatTot+' \u0431\u043b\u0430\u0442\u0430':'')+' \u0437\u0430 '+L.INV_DAYS+' \u0434\u043d\u0435\u0439. \u0421\u0435\u0439\u0447\u0430\u0441 \u0443\u0440\u043e\u0432\u0435\u043d\u044c '+L.level(S)+'.</div></div></div></div>'}
  const ready=L.rbReady(S,t);const part=L.rbPart(r),bpart=L.rbPart({tot:r.blatTot||0,got:r.got});
  return'<div class="card p" style="margin-top:12px"><div style="display:flex;align-items:center;gap:12px">'+ring(r.got/L.INV_DAYS,'var(--orange)')+'<div style="flex:1"><div style="font:600 16px var(--f-ui)">\u0411\u043e\u043d\u0443\u0441 \u043e\u0442 \u0434\u0440\u0443\u0433\u0430 '+esc(r.by)+'</div><div class="muted" style="font-size:14px">\u0414\u0435\u043d\u044c '+Math.min(L.INV_DAYS,r.got+(ready?1:0))+' \u0438\u0437 '+L.INV_DAYS+' \u00b7 \u0432\u0441\u0435\u0433\u043e '+fmt(r.tot)+(r.blatTot?' \u0438 '+r.blatTot+' \u0431\u043b\u0430\u0442\u0430':'')+'</div></div>'+(ready?'<button class="pill" data-act="rbClaim" style="background:var(--accent);color:var(--on-accent)">+'+fmtN(part)+(bpart?' \u00b7 +'+bpart+' \u0431\u043b.':'')+'</button>':'<span class="muted" style="font-size:13px">\u0437\u0430\u0432\u0442\u0440\u0430</span>')+'</div></div>';
}
RENDER.season=()=>{
  const el=$('t-season');const t=now();const lv=L.level(S),pct=L.lvlPct(S),prem=L.isPrem(S,t),on=L.seasonOn(t);
  L.ensureDaily(S,t);L.weekTick(S,t,false);
  const days=Math.max(0,Math.ceil((L.SEASON.end-t)/864e5));
  const cl=L.claimable(S,t);
  // \u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0430\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u0430
  const W=S.week;const wReady=true;const wDone=W.got.length>=2;
  const wEnd=L.weekEnd(t);
  const weekCard='<div class="card p" style="margin-top:0"><div style="display:flex;align-items:center;gap:12px"><span class="ico" style="background:'+(wDone?'var(--card2)':'var(--teal)')+'">'+ic(wDone?'check':'gift')+'</span><div style="flex:1"><div style="font:600 17px var(--f-ui)">'+(wDone?'\u041d\u0430\u0433\u0440\u0430\u0434\u0430 \u043d\u0435\u0434\u0435\u043b\u0438 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0430':W.got.length?'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0435\u0449\u0451 \u043e\u0434\u043d\u0443 \u043d\u0430\u0433\u0440\u0430\u0434\u0443':'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 2 \u043d\u0430\u0433\u0440\u0430\u0434\u044b \u0438\u0437 4')+'</div><div class="muted num" style="font-size:14px">'+(wDone?'\u041d\u043e\u0432\u044b\u0435 \u043d\u0430\u0433\u0440\u0430\u0434\u044b':'\u041c\u043e\u0436\u043d\u043e \u0437\u0430\u0431\u0440\u0430\u0442\u044c \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u043d\u0435\u0434\u0435\u043b\u0438')+' \u00b7 \u043d\u043e\u0432\u0430\u044f \u043d\u0435\u0434\u0435\u043b\u044f \u0447\u0435\u0440\u0435\u0437 <span data-left="'+wEnd+'">'+left(wEnd-t)+'</span></div></div></div>'+
    '<div class="grid2" style="padding:0;margin-top:14px">'+W.opts.map((o,i)=>{const got=W.got.includes(i);const tx=rwShort(o);return'<button class="rw'+(got?' ready':'')+'" data-act="weekPick" data-i="'+i+'" style="height:96px;background:var(--card2);'+(!wReady||wDone&&!got?'opacity:.55;':'')+(got?'box-shadow:inset 0 0 0 2px var(--green)':'')+'">'+(o.k===100?'<span style="color:var(--teal)">'+ic('key')+'</span><b>100 \u043a\u043b\u044e\u0447\u0435\u0439</b><small>\u0432\u0441\u0435\u0433\u0434\u0430 \u0432 \u0432\u044b\u0431\u043e\u0440\u0435</small>':rewardIcon(o)+'<b>'+esc(tx.a)+'</b><small>'+esc(tx.b)+'</small>')+(got?'<span class="lk" style="position:absolute;top:6px;right:6px;width:16px;height:16px;color:var(--green)">'+ic('check')+'</span>':'')+'</button>'}).join('')+'</div></div>';
  // \u0437\u0430\u0434\u0430\u043d\u0438\u044f
  const quests='<div class="rows">'+S.daily.q.map(q=>{const Q=L.QUESTS[q],p=Math.min(Q.g,+S.daily.p[q]||0),done=S.daily.done.includes(q),ready=p>=Q.g&&!done;
    return'<div class="row">'+ring(p/Q.g,done?'var(--green)':'var(--accent)')+'<div class="mid"><div class="tt" style="white-space:normal;font-size:16px">'+esc(Q.t)+'</div><div class="ss num">'+(done?'\u0412\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043e':fmtN(p)+' \u0438\u0437 '+fmtN(Q.g))+' \u00b7 \u043d\u0430\u0433\u0440\u0430\u0434\u0430: '+esc(L.rewardText(Q.r).a)+' \u0438 '+L.QUEST_XP+' \u043e\u043f\u044b\u0442\u0430</div></div>'+(ready?'<button class="pill" data-act="questClaim" data-id="'+q+'" style="background:var(--accent);color:var(--on-accent)">\u0417\u0430\u0431\u0440\u0430\u0442\u044c</button>':done?'<span style="width:22px;height:22px;color:var(--green)">'+ic('check')+'</span>':'')+'</div>'}).join('')+'</div>';
  // \u0442\u0440\u0435\u043a \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430
  const cols=[];
  for(let i=1;i<=L.SEASON.max;i++){
    const f=L.FREE[i],p=L.PREM[i];const fGot=S.cf.includes(i),pGot=S.cp.includes(i);const reach=i<=lv;
    const cell=(r,got,pre)=>{const tx=rwShort(r);const ready=reach&&!got&&(!pre||prem);return'<button class="rw'+(pre?' prem':'')+(ready?' ready':'')+(got?' got':'')+(pre&&!prem?' lock':'')+'" data-act="claim" data-t="'+(pre?'p':'f')+'" data-l="'+i+'">'+rewardIcon(r)+'<b>'+esc(tx.a)+'</b><small>'+esc(tx.b)+'</small>'+(pre&&!prem?'<span class="lk">'+ic('lock')+'</span>':'')+'</button>'};
    cols.push('<div class="pcol'+(i===lv+1?' cur':'')+'" id="lv-'+i+'"><div class="n">'+(i===30||i===100?'\u2605 ':'')+i+'</div>'+cell(f,fGot,false)+cell(p,pGot,true)+'</div>');
  }
  const top=(Net.top||[]).slice(0,30);
  el.innerHTML=topHTML('\u0421\u0435\u0437\u043e\u043d')+
    '<div class="hero g-red" style="margin-top:14px;background:var(--gc);min-height:330px"><canvas id="ssn-art"></canvas>'+
      '<div style="position:absolute;left:16px;top:6px;font:800 120px/1 var(--f-ui);letter-spacing:-.06em;color:var(--num);z-index:-1" class="num">'+lv+'</div>'+
      '<p style="margin:0 0 4px;color:var(--tint)">\u0421\u0435\u0437\u043e\u043d 1, '+(on?'\u0435\u0449\u0451 '+days+' '+plural(days,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439'):'\u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043d')+'</p><h3>\u00ab'+esc(L.SEASON.name)+'\u00bb</h3><p>\u0423\u0440\u043e\u0432\u0435\u043d\u044c '+lv+' \u0438\u0437 '+L.SEASON.max+(lv<L.SEASON.max?' \u00b7 '+pct+'% \u0434\u043e \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0433\u043e':'')+'</p>'+
      '<div class="bar on-card" style="margin-top:12px"><i style="width:'+(lv>=L.SEASON.max?100:pct)+'%"></i></div>'+
      '<div class="acts">'+(prem?'<span class="badge b-prem" style="height:30px;padding:0 12px;font-size:14px">'+ic('crown')+'Premium \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430</span>':'<button class="pill on-card" data-act="premInfo">'+ic('crown')+'\u041e\u0442\u043a\u0440\u044b\u0442\u044c Premium</button>')+(cl?'<button class="pill on-card" data-act="claimAll" style="background:#fff;color:#c4261d">\u0417\u0430\u0431\u0440\u0430\u0442\u044c \u0432\u0441\u0451 \u00b7 '+cl+'</button>':'')+'</div></div>'+
    secH('\u041a\u0430\u0436\u0434\u044b\u0439 \u0434\u0435\u043d\u044c')+dailyCard(t)+rbCard(t)+
    secH('\u041d\u0435\u0434\u0435\u043b\u044f')+weekCard+
    secH('\u0417\u0430\u0434\u0430\u043d\u0438\u044f \u043d\u0430 \u0441\u0435\u0433\u043e\u0434\u043d\u044f')+quests+
    secH('\u041f\u0440\u043e\u043f\u0443\u0441\u043a')+'<p class="sub">\u0421\u0432\u0435\u0440\u0445\u0443 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u0430\u044f \u043b\u0438\u043d\u0438\u044f, \u0441\u043d\u0438\u0437\u0443 Premium (\u0431\u043b\u0430\u0442, \u043a\u0435\u0439\u0441\u044b, \u0443\u043d\u0438\u043a\u0430\u043b\u044c\u043d\u044b\u0439 \u0441\u043a\u0438\u043d \u0438 \u043d\u043e\u043c\u0435\u0440). \u0417\u0432\u0430\u043d\u0438\u044f \u00ab\u041c\u043e\u0442\u043e\u0431\u0440\u0430\u0442\u0438\u043a\u00bb \u043d\u0430 30 \u0443\u0440\u043e\u0432\u043d\u0435 \u0438 \u00ab\u041a\u043e\u0440\u043e\u043b\u044c \u0441\u0442\u0430\u043d\u0442\u0430\u00bb \u043d\u0430 100-\u043c.</p><div class="pass" id="pass">'+cols.join('')+'</div>'+
    secH('\u0422\u043e\u043f \u0441\u0435\u0437\u043e\u043d\u0430')+(top.length?'<div class="rows">'+top.map((p,i)=>{const prz=(Net.cfg.rankPrizes||[])[i];const hasNick=Array.isArray(p.styles)&&p.styles.includes('nick');return'<button class="row" data-act="profile" data-uid="'+esc(p.uid)+'"><span style="width:26px;text-align:center;font:800 18px var(--f-ui);color:'+(i<3?['#ffd60a','#c7c7cc','#d0894a'][i]:'var(--text2)')+'">'+(i+1)+'</span>'+avaHTML(p.uid,p.nick,'md',p.ava)+'<div class="mid"><div class="tt'+(hasNick?' bl-nick':'')+'">'+esc(p.nick)+admBadge(p.role)+(p.uid===Net.me.uid?' <span class="muted" style="font-weight:400">(\u0432\u044b)</span>':'')+'</div><div class="ss">'+(p.title&&L.TITLES[p.title]?L.TITLES[p.title]+' \u00b7 ':'')+fmtN(p.xp)+' \u043e\u043f\u044b\u0442\u0430 \u00b7 \u0443\u0440. '+p.lvl+(p.num?' \u00b7 ID '+pad8(p.num):'')+'</div></div><div class="end">'+(prz>0?'<span class="badge" style="color:var(--purple)">+'+fmtN(prz)+' \u0431\u043b.</span>':'')+plusBadge(p.plus,true)+'</div></button>'}).join('')+'</div>':'<div class="empty">\u0421\u043a\u043e\u0440\u043e \u0437\u0434\u0435\u0441\u044c \u043f\u043e\u044f\u0432\u044f\u0442\u0441\u044f \u043b\u0443\u0447\u0448\u0438\u0435 \u0438\u0433\u0440\u043e\u043a\u0438 \u0441\u0435\u0437\u043e\u043d\u0430</div>');
  hydrateAvas(el);hydrateSkins(el);
  const cv=$('ssn-art');if(cv)seasonArt(cv);
  const pass=$('pass'),cur=$('lv-'+Math.max(1,lv));if(pass&&cur&&!pass.dataset.sc){pass.scrollLeft=cur.offsetLeft-40;pass.dataset.sc='1'}
};
function seasonArt(cv){
  const {c,W,H}=Draw.fit(cv);
  for(let i=0;i<26;i++){const x=(i*97)%W,y=(i*53)%H,r=2+((i*7)%5);c.fillStyle='rgba(255,255,255,'+(.05+(i%4)*.03)+')';c.beginPath();c.arc(x,y,r*3,0,Math.PI*2);c.fill()}
  Draw.bike(c,W-150,H*.36,H/400,{skin:'bike:emo',c1:'white',c2:'yellow',wh:'neon'},{pitch:.5,noShadow:true});
}
ACT.claim=el=>{
  const t=el.dataset.t,l=+el.dataset.l;
  if(l>L.level(S)){toast('\u041e\u0442\u043a\u0440\u043e\u0435\u0442\u0441\u044f \u043d\u0430 '+l+' \u0443\u0440\u043e\u0432\u043d\u0435');return}
  if(t==='p'&&!L.isPrem(S,now())){ACT.premInfo();return}
  if((t==='f'?S.cf:S.cp).includes(l))return;
  run('claim',{t,l},{ok:()=>{Snd.coin();Haptic.ok()}});
};
ACT.claimAll=el=>run('claimAll',{},{btn:el,ok:()=>{Snd.win(3);Haptic.ok()}});
ACT.questClaim=el=>run('questClaim',{id:el.dataset.id},{ok:()=>Snd.coin()});
ACT.dayClaim=el=>run('dayClaim',{},{btn:el,ok:r=>{Snd.win(r.keys?4:2);Haptic.ok();if(r.lost&&L.fireCanFix(S,now()))setTimeout(()=>toast('\u041e\u0433\u043e\u043d\u0451\u043a \u043f\u043e\u0433\u0430\u0441 \u043f\u043e\u0441\u043b\u0435 '+r.lost+' \u0434\u043d. \u0415\u0433\u043e \u043c\u043e\u0436\u043d\u043e \u0440\u0430\u0437\u043c\u043e\u0440\u043e\u0437\u0438\u0442\u044c'),600)}});
ACT.fireFix=el=>confirmSheet('\u0420\u0430\u0437\u043c\u043e\u0440\u043e\u0437\u0438\u0442\u044c \u043e\u0433\u043e\u043d\u0451\u043a?','\u0421\u0435\u0440\u0438\u044f \u043f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u0441\u044f \u0441 '+(S.fire.lost?S.fire.lost.n+S.fire.n:0)+' \u0434\u043d\u0435\u0439. \u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0430\u044f \u0440\u0430\u0437\u043c\u043e\u0440\u043e\u0437\u043a\u0430 \u2014 \u0447\u0435\u0440\u0435\u0437 3 \u043c\u0435\u0441\u044f\u0446\u0430.','\u0420\u0430\u0437\u043c\u043e\u0440\u043e\u0437\u0438\u0442\u044c',()=>run('fireFix',{},{ok:()=>{Snd.win(3);Haptic.ok()}}));
ACT.rbClaim=el=>run('rbClaim',{},{btn:el,ok:()=>{Snd.coin();Haptic.ok()}});
ACT.weekPick=el=>{
  const W=S.week;
  if(W.got.length>=2||W.got.includes(+el.dataset.i))return;
  const tx=W.opts[+el.dataset.i];
  confirmSheet('\u0417\u0430\u0431\u0440\u0430\u0442\u044c \u00ab'+L.rewardText(tx).a+'\u00bb?',W.got.length?'\u042d\u0442\u043e \u0432\u0442\u043e\u0440\u0430\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u043d\u0435\u0434\u0435\u043b\u0438.':'\u041c\u043e\u0436\u043d\u043e \u0432\u044b\u0431\u0440\u0430\u0442\u044c \u0434\u0432\u0435 \u043d\u0430\u0433\u0440\u0430\u0434\u044b \u0438\u0437 \u0447\u0435\u0442\u044b\u0440\u0451\u0445.','\u0417\u0430\u0431\u0440\u0430\u0442\u044c',()=>run('weekPick',{i:+el.dataset.i},{ok:()=>{Snd.win(3);Haptic.ok()}}));
};
function plusBadge(t,short){if(t==null||t<0)return'';return'<span class="badge b-plus">'+ic('star')+(short?'':'Plus \u00b7 ')+L.PLUS[t].n+'</span>'}

/* ================= \u0432\u043a\u043b\u0430\u0434\u043a\u0430 \u00ab\u0410\u043a\u043a\u0430\u0443\u043d\u0442\u00bb ================= */
const Me={avaData:null};
let gV='car';
function myBadges(){
  const t=now();const b=[];
  const pt=L.plusTier(S.don);if(pt>=0)b.push(plusBadge(pt));
  if(L.isPrem(S,t))b.push('<span class="badge b-prem">'+ic('crown')+'Premium</span>');
  if(Net.me.role==='owner')b.push('<span class="badge b-own">'+ic('shield')+'\u0412\u043b\u0430\u0434\u0435\u043b\u0435\u0446</span>');else if(Net.me.role==='senior')b.push('<span class="badge b-adm">'+ic('shield')+'\u0421\u0442\u0430\u0440\u0448\u0438\u0439 \u0430\u0434\u043c\u0438\u043d</span>');else if(Net.me.role==='admin')b.push('<span class="badge b-adm">'+ic('shield')+'\u0410\u0434\u043c\u0438\u043d</span>');
  if(S.title&&L.TITLES[S.title])b.push('<span class="badge b-title">'+ic('medal')+L.TITLES[S.title]+'</span>');
  L.badges(S).forEach(x=>b.push(seasonBadge(x)));
  return b.join('');
}
function seasonBadge(x){const c={10:'#30d158',30:'#0a84ff',50:'#bf5af2',100:'#ff9f0a'}[x];return'<span class="badge" style="background:'+c+';color:#fff">'+ic('star')+x+'</span>'}
function badgesFor(p){
  const b=[];if(p.plus>=0)b.push(plusBadge(p.plus));if(p.prem>now())b.push('<span class="badge b-prem">'+ic('crown')+'Premium</span>');
  if(p.role==='owner'||p.role==='admin'||p.role==='senior')b.push('<span class="badge b-adm">'+ic('shield')+'\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f</span>');
  if(p.title&&L.TITLES[p.title])b.push('<span class="badge b-title">'+ic('medal')+L.TITLES[p.title]+'</span>');
  [10,30,50,100].filter(x=>p.lvl>=x).forEach(x=>b.push(seasonBadge(x)));return b.join('');
}
function vehLook(k){const V=S.veh[k];const st=V.st.map(id=>{const x=S.inv.find(i=>i.id===id);return x?x.v:null}).filter(Boolean);const pl=V.plate&&S.box.find(b=>b.id===V.plate);return Object.assign({},V,{st,plateText:pl?plateText(pl.pl):'',plateItem:pl?{pl:pl.pl,m:pl.m,f:pl.f,pt:pl.pt,w:pl.w}:null})}
function showcaseHTML(items,own){
  const slots=[0,1,2].map(i=>{const it=items[i];
    if(it)return'<button class="mat sc" data-act="'+(own?'showPick':'pubInsp')+'" data-i="'+i+'" style="padding:10px;background:var(--card);display:grid;gap:6px">'+plateHTML(it)+'<span style="font:600 13px var(--f-ui)">'+COIN(it.price||appraise(it).price)+'</span></button>';
    return own?'<button class="mat sc empty-s" data-act="showPick" data-i="'+i+'">'+ic('plus')+'<span>\u041d\u043e\u043c\u0435\u0440</span></button>':'';
  }).join('');
  return'<div class="showcase">'+slots+'</div>';
}
RENDER.account=()=>{
  const el=$('t-account');
  const fr=[['\u0410','#ff9f0a'],['\u0414','#0a84ff'],['\u041c','#30d158'],['\u041a','#bf5af2'],['\u0421','#ff375f']];
  const showItems=S.show.map(id=>S.box.find(b=>b.id===id)).filter(Boolean);
  el.innerHTML=topHTML('\u0410\u043a\u043a\u0430\u0443\u043d\u0442')+
    '<div class="prof '+(L.hasLook(S,'profile')?'bl-profile':'')+'"><button data-act="avaPick" aria-label="\u0421\u043c\u0435\u043d\u0438\u0442\u044c \u0430\u0432\u0430\u0442\u0430\u0440" style="border-radius:50%;position:relative">'+avaHTML(Net.me.uid,S.nick,'lg',Net.me.ava)+'<span style="position:absolute;right:0;bottom:0;width:28px;height:28px;border-radius:50%;background:var(--card3);display:grid;place-items:center;box-shadow:0 0 0 3px var(--bg)"><span style="width:15px;height:15px">'+ic('pencil')+'</span></span></button>'+
      '<button class="nick '+(L.hasLook(S,'nick')?'bl-nick':'')+'" data-act="nickEdit" >'+esc(S.nick||'\u0418\u0433\u0440\u043e\u043a')+admBadge(Net.me.role)+'</button>'+
      '<button class="idline num" data-act="myId">ID '+idStr(Net.me.num)+' '+ic('copy')+'</button>'+
      '<div class="bdg">'+myBadges()+'</div>'+(S.titles.length?'<button class="pill" data-act="titlePick" style="margin-top:4px">'+ic('medal')+(S.title?'\u0421\u043c\u0435\u043d\u0438\u0442\u044c \u0437\u0432\u0430\u043d\u0438\u0435':'\u0412\u044b\u0431\u0440\u0430\u0442\u044c \u0437\u0432\u0430\u043d\u0438\u0435')+'</button>':'')+'</div>'+
    '<div class="stats3" style="margin-top:18px"><div class="stat"><b>'+fmtN(S.opened)+'</b><span>\u043a\u0435\u0439\u0441\u043e\u0432</span></div><div class="stat"><b>'+shortN(L.worth(S))+'</b><span>\u0433\u0430\u0440\u0430\u0436 \u0432 \u043c\u043e\u043d\u0435\u0442\u0430\u0445</span></div><div class="stat"><b>'+(L.fireAlive(S,now())?S.fire.n:0)+'</b><span>\u043e\u0433\u043e\u043d\u0451\u043a</span></div></div>'+
    secH('\u0412\u0438\u0442\u0440\u0438\u043d\u0430')+'<p class="sub">\u0414\u043e \u0442\u0440\u0451\u0445 \u043d\u043e\u043c\u0435\u0440\u043e\u0432, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u0432\u0438\u0434\u044f\u0442 \u0432\u0441\u0435 \u0432 \u0432\u0430\u0448\u0435\u043c \u043f\u0440\u043e\u0444\u0438\u043b\u0435. \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u043d\u0430 \u044f\u0447\u0435\u0439\u043a\u0443, \u0447\u0442\u043e\u0431\u044b \u0432\u044b\u0431\u0440\u0430\u0442\u044c.</p>'+showcaseHTML(showItems,true)+
    secH('\u0413\u0430\u0440\u0430\u0436','garage')+
    '<div class="pad" style="margin-bottom:10px"><div class="segbox"><button class="'+(gV==='car'?'on':'')+'" data-act="gv" data-v="car">\u041c\u0430\u0448\u0438\u043d\u0430</button><button class="'+(gV==='bike'?'on':'')+'" data-act="gv" data-v="bike">\u041f\u0438\u0442\u0431\u0430\u0439\u043a</button></div></div>'+
    '<button class="garage-view'+(L.hasLook(S,'garage')?' bl-garage':'')+(L.hasLook(S,'effect')?' bl-effect':'')+'" data-act="garage" style="display:block;width:calc(100% - 2*var(--g))"><canvas id="acc-veh"></canvas><span class="pill on-card" style="position:absolute;right:12px;top:12px;background:rgba(0,0,0,.35)">\u041d\u0430\u0441\u0442\u0440\u043e\u0438\u0442\u044c</span>'+(S.veh[gV].plate&&S.box.find(b=>b.id===S.veh[gV].plate)?'<span class="'+(L.hasLook(S,'frame')?'bl-frame':'')+'" style="position:absolute;left:12px;bottom:12px;width:120px">'+plateHTML(S.box.find(b=>b.id===S.veh[gV].plate))+'</span>':'')+'</button>'+
    '<div class="rows" style="margin-top:12px">'+
      '<button class="row" data-act="inventory"><span class="ico" style="background:var(--orange)">'+ic('bag')+'</span><div class="mid"><div class="tt">\u0418\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c</div><div class="ss">'+S.box.length+' '+plural(S.box.length,'\u043d\u043e\u043c\u0435\u0440','\u043d\u043e\u043c\u0435\u0440\u0430','\u043d\u043e\u043c\u0435\u0440\u043e\u0432')+', '+S.inv.length+' '+plural(S.inv.length,'\u0441\u043a\u0438\u043d \u0438\u043b\u0438 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430','\u0441\u043a\u0438\u043d\u0430 \u0438 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438','\u0441\u043a\u0438\u043d\u043e\u0432 \u0438 \u043d\u0430\u043a\u043b\u0435\u0435\u043a')+'</div></div>'+ic('chev','chev')+'</button>'+
      // 2.7.3: \u0431\u0430\u043d\u043a \u043f\u0435\u0440\u0435\u0435\u0445\u0430\u043b \u0441\u044e\u0434\u0430 \u0438\u0437 \u0443\u043f\u0440\u0430\u0437\u0434\u043d\u0451\u043d\u043d\u044b\u0445 \u00ab\u0412\u043b\u043e\u0436\u0435\u043d\u0438\u0439\u00bb
      (()=>{const dep=S.bank.reduce((s,b)=>s+b.a,0);return '<button class="row" data-act="inv_bank"><span class="ico" style="background:var(--teal)">'+ic('bank')+'</span><div class="mid"><div class="tt">\u0411\u0430\u043d\u043a</div><div class="ss num">'+(dep?fmt(dep)+' \u0432\u043e \u0432\u043a\u043b\u0430\u0434\u0430\u0445':'1% \u0432 \u0434\u0435\u043d\u044c, \u0441\u0440\u043e\u043a \u0434\u043e 30 \u0434\u043d\u0435\u0439')+'</div></div>'+ic('chev','chev')+'</button>'})()+'</div>'+
    secH('\u0417\u043e\u0432\u0438\u0442\u0435 \u0434\u0440\u0443\u0437\u0435\u0439')+
    '<div class="card p" style="text-align:center"><div class="friends">'+fr.map((f,i)=>{const pos=[[-70,10,44],[-34,-18,40],[0,8,64],[38,-20,42],[72,12,38]][i];return'<span class="f" style="width:'+pos[2]+'px;height:'+pos[2]+'px;left:calc(50% + '+(pos[0]-pos[2]/2)+'px);top:'+(30+pos[1]-pos[2]/2+16)+'px;background:linear-gradient(160deg,'+f[1]+','+Draw.shade(f[1],-.3)+')">'+f[0]+'</span>'}).join('')+'</div>'+
      '<div style="font:500 16px/1.35 var(--f-ui);margin:4px 0 14px">\u0412\u044b \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 '+fmt(L.refCoinsFor(L.isPrem(S,now())))+(L.refBlatFor(S.don)?' \u0438 '+fmtN(L.refBlatFor(S.don))+' \u0431\u043b\u0430\u0442\u0430':'')+' \u0437\u0430 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u0434\u0440\u0443\u0433\u0430,<br>\u0430 \u0434\u0440\u0443\u0433 \u2014 '+fmt(L.invCoinsFor(L.isPrem(S,now())))+(L.invBlatFor(S.don)?' \u0438 '+fmtN(L.invBlatFor(S.don))+' \u0431\u043b\u0430\u0442\u0430':'')+' \u0437\u0430 \u043f\u0435\u0440\u0432\u044b\u0435 10 \u0434\u043d\u0435\u0439</div><button class="btn md" data-act="referral">'+ic('plus')+'\u041f\u0440\u0438\u0433\u043b\u0430\u0441\u0438\u0442\u044c \u0434\u0440\u0443\u0437\u0435\u0439</button></div>'+
    '<div class="rows" style="margin-top:12px">'+
      '<button class="row" data-act="media"><span class="ico" style="background:var(--red)">'+ic('mega')+'</span><div class="mid"><div class="tt">\u041c\u0435\u0434\u0438\u0430</div><div class="ss">\u041a\u043e\u0434 \u0430\u0432\u0442\u043e\u0440\u0430 \u0438 \u043a\u0430\u0431\u0438\u043d\u0435\u0442 \u0431\u043b\u043e\u0433\u0435\u0440\u0430</div></div>'+ic('chev','chev')+'</button>'+
      '<button class="row" data-act="support"><span class="ico" style="background:var(--blue)">'+ic('chat')+'</span><div class="mid"><div class="tt">\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 \u0438 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f</div><div class="ss">\u0412\u043e\u043f\u0440\u043e\u0441\u044b, \u0438\u0434\u0435\u0438, \u043e\u0431\u0436\u0430\u043b\u043e\u0432\u0430\u043d\u0438\u044f \u2014 \u043e\u0442\u0432\u0435\u0442\u0438\u043c \u0437\u0434\u0435\u0441\u044c \u0436\u0435</div></div>'+ic('chev','chev')+'</button>'+
    '</div>'+
    secH('\u0421\u0442\u0435\u043d\u0430','myWall')+'<div id="acc-wall"><div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div></div>'+
    secH('\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438')+
    '<div class="group">'+
      '<button class="li" data-act="tour"><span class="lic" style="background:var(--green)">'+ic('info')+'</span><span class="lt">\u041a\u0430\u043a \u0438\u0433\u0440\u0430\u0442\u044c</span>'+ic('chev','chev')+'</button>'+
      '<button class="li" data-act="findId"><span class="lic" style="background:var(--indigo)">'+ic('search')+'</span><span class="lt">\u041d\u0430\u0439\u0442\u0438 \u043f\u043e ID</span>'+ic('chev','chev')+'</button>'+
      '<button class="li" data-act="myComments"><span class="lic" style="background:var(--teal)">'+ic('chat')+'</span><span class="lt">\u041c\u043e\u0438 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438</span>'+ic('chev','chev')+'</button>'+
      '<button class="li" data-act="privacy"><span class="lic" style="background:var(--card3)">'+ic('lock')+'</span><span class="lt">\u041a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u044c</span>'+ic('chev','chev')+'</button>'+
      '<div class="li"><span class="lic" style="background:var(--indigo)">'+ic('sun')+'</span><span class="lt">\u0422\u0435\u043c\u0430</span><select class="inp" style="height:34px;width:auto;padding:0 10px;font-size:15px" data-on="theme">'+[['system','\u041a\u0430\u043a \u0432 Telegram'],['light','\u0421\u0432\u0435\u0442\u043b\u0430\u044f'],['dark','\u0422\u0451\u043c\u043d\u0430\u044f']].map(o=>'<option value="'+o[0]+'"'+(Theme.get()===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select></div>'+
      '<button class="li" data-act="styleMode"><span class="lic" style="background:var(--teal)">'+ic('palette')+'</span><span class="lt">\u041e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435<br><span class="muted" style="font-size:13px">'+styleSub()+'</span></span><span class="lv">'+Style.label()+'</span></button>'+
      '<button class="li" data-act="seedMode"><span class="lic" style="background:var(--accent);color:var(--on-accent)">'+ic('palette')+'</span><span class="lt">\u0426\u0432\u0435\u0442 \u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430</span><span class="lv">'+seedLabel()+'</span>'+ic('chev','chev')+'</button>'+
      (Style.on?'':'<button class="li" data-act="liquid"><span class="lic" style="background:var(--blue)">'+ic('sparkle')+'</span><span class="lt">\u0421\u0442\u0435\u043a\u043b\u043e<br><span class="muted" style="font-size:13px">'+liquidSub()+'</span></span><span class="lv">'+Glass.liquid.label()+'</span>'+ic('chev','chev')+'</button>')+
      '<button class="li" data-act="fxMode"><span class="lic" style="background:var(--purple)">'+ic('sparkle')+'</span><span class="lt">\u042d\u0444\u0444\u0435\u043a\u0442\u044b<br><span class="muted" style="font-size:13px">'+fxSub()+'</span></span><span class="lv">'+fxLabel()+'</span></button>'+
      (Full.can()?'<button class="li" data-act="fullToggle"><span class="lic" style="background:var(--blue)">'+ic('eye')+'</span><span class="lt">\u041f\u043e\u043b\u043d\u043e\u044d\u043a\u0440\u0430\u043d\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c</span><span class="lv">'+(Full.want()?'\u0412\u043a\u043b':'\u0412\u044b\u043a\u043b')+'</span></button>':'')+
      '<button class="li" data-act="sndToggle"><span class="lic" style="background:var(--green)">'+ic('sound')+'</span><span class="lt">\u0417\u0432\u0443\u043a\u0438</span><span class="lv">'+(Snd.on()?'\u0412\u043a\u043b':'\u0412\u044b\u043a\u043b')+'</span></button>'+
      '<button class="li" data-act="music"><span class="lic" style="background:var(--pink)">'+ic('music')+'</span><span class="lt">\u0421\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430</span><span class="lv">'+Music.count()+'</span>'+ic('chev','chev')+'</button>'+
      '<button class="li" data-act="promo"><span class="lic" style="background:var(--orange)">'+ic('ticket')+'</span><span class="lt">\u041f\u0440\u043e\u043c\u043e\u043a\u043e\u0434</span>'+ic('chev','chev')+'</button>'+
      '<button class="li" data-act="history"><span class="lic" style="background:var(--stars)">'+ic('star')+'</span><span class="lt">\u041c\u043e\u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0438</span>'+ic('chev','chev')+'</button>'+
      (Net.me.role?'<button class="li" data-act="admin"><span class="lic" style="background:var(--red)">'+ic('shield')+'</span><span class="lt">\u0410\u0434\u043c\u0438\u043d-\u043f\u0430\u043d\u0435\u043b\u044c</span>'+(Net.me.role==='owner'&&!Net.me.elev?'<span class="lv">'+ic('lock')+'</span>':'')+ic('chev','chev')+'</button>':'')+
    '</div>'+
    '<div class="pad" style="margin-top:22px;text-align:center">'+(Net.me.role==='admin'||Net.me.role==='senior'?'':'<button class="muted" data-act="ownerLogin" style="font-size:13px">'+(Net.me.role==='owner'?'\u0421\u0435\u0441\u0441\u0438\u044f \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430':'\u0412\u0445\u043e\u0434 \u0434\u043b\u044f \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430')+'</button>')+'<div class="muted" style="font-size:12px;margin-top:6px">\u0412\u044b\u0431\u0438\u0432\u0430\u043d\u0438\u0435 \u043d\u043e\u043c\u0435\u0440\u043e\u0432 2.7.3</div></div>';
  hydrateAvas(el);
  requestAnimationFrame(()=>{const cv=$('acc-veh');if(cv)Draw.preview(cv,gV,vehLook(gV),{k:gV==='bike'?.82:.86})});
  loadWall(Net.me.uid,$('acc-wall'));
};
ACT.gv=el=>{gV=el.dataset.v;render()};
ON.themeChange=el=>{Theme.set(el.value);render()};
ACT.sndToggle=()=>{Snd.set(!Snd.on());render()};
ACT.fullToggle=()=>{Full.set(!Full.want());render()};
// 2.5.1: \u044d\u0444\u0444\u0435\u043a\u0442\u044b \u2014 \u0430\u0432\u0442\u043e / \u043f\u043e\u043b\u043d\u044b\u0435 / \u043e\u0431\u043b\u0435\u0433\u0447\u0451\u043d\u043d\u044b\u0435
// 2.6.1 (\u0432\u0442\u043e\u0440\u0430\u044f \u043f\u0440\u0430\u0432\u043a\u0430): \u043f\u044f\u0442\u044c \u0443\u0440\u043e\u0432\u043d\u0435\u0439 \u044d\u0444\u0444\u0435\u043a\u0442\u043e\u0432
const FX_N={auto:'Auto',low:'Low',medium:'Medium',high:'High',max:'Max'};
const FX_D={auto:'\u0418\u0433\u0440\u0430 \u0441\u0430\u043c\u0430 \u0432\u044b\u0431\u0435\u0440\u0435\u0442 Low, Medium \u0438\u043b\u0438 High \u043f\u043e \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u0438 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430',low:'\u0411\u0435\u0437 \u0441\u0442\u0435\u043a\u043b\u0430 \u0438 \u0443\u043a\u0440\u0430\u0448\u0430\u044e\u0449\u0438\u0445 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u0439. \u0421\u0430\u043c\u044b\u0439 \u043f\u043b\u0430\u0432\u043d\u044b\u0439 \u0438 \u0445\u043e\u043b\u043e\u0434\u043d\u044b\u0439',medium:'\u0421\u0442\u0435\u043a\u043b\u043e \u0442\u043e\u043b\u044c\u043a\u043e \u043d\u0430 \u043d\u0438\u0436\u043d\u0435\u0439 \u043f\u0430\u043d\u0435\u043b\u0438 \u0438 \u043a\u0440\u0443\u0433\u043b\u044b\u0445 \u043a\u043d\u043e\u043f\u043a\u0430\u0445, \u043e\u0441\u0442\u0430\u043b\u044c\u043d\u043e\u0435 \u043f\u043b\u043e\u0442\u043d\u043e\u0435',high:'\u0421\u0442\u0435\u043a\u043b\u043e \u0432\u0435\u0437\u0434\u0435, \u043a\u0430\u043f\u043b\u044f \u0441 \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u0438\u0435\u043c \u0438 \u0438\u0437\u0433\u0438\u0431\u043e\u043c \u043f\u043e\u0434 \u043f\u0430\u043b\u044c\u0446\u0435\u043c, \u0441\u0432\u0435\u0442 \u043f\u043e \u043d\u0430\u043a\u043b\u043e\u043d\u0443 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430',max:'\u041a\u0430\u043a High, \u043f\u043b\u044e\u0441 \u00d710 \u0431\u0435\u0437 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f \u043a\u0430\u0434\u0440\u043e\u0432. \u0422\u0435\u043b\u0435\u0444\u043e\u043d \u0433\u0440\u0435\u0435\u0442\u0441\u044f \u0441\u0438\u043b\u044c\u043d\u0435\u0435'};
// 2.6.2: \u0432 Material You (Android) \u0441\u0442\u0435\u043a\u043b\u0430 \u043d\u0435\u0442, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 Medium = High, \u0438 \u043e\u043f\u0438\u0441\u0430\u043d\u0438\u044f \u0443\u0440\u043e\u0432\u043d\u0435\u0439 \u0434\u0440\u0443\u0433\u0438\u0435
const FX_MD={auto:'\u0418\u0433\u0440\u0430 \u0441\u0430\u043c\u0430 \u0432\u044b\u0431\u0435\u0440\u0435\u0442 Low \u0438\u043b\u0438 High \u043f\u043e \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u0438 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430',low:'\u0411\u0435\u0437 \u0443\u043a\u0440\u0430\u0448\u0430\u044e\u0449\u0438\u0445 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u0439: \u0431\u043b\u0451\u0441\u0442\u043a\u0438, \u043f\u0435\u0440\u0435\u043b\u0438\u0432, \u0432\u043e\u043b\u043d\u0430 \u043c\u0443\u0437\u044b\u043a\u0438. \u0421\u0430\u043c\u044b\u0439 \u043f\u043b\u0430\u0432\u043d\u044b\u0439 \u0438 \u0445\u043e\u043b\u043e\u0434\u043d\u044b\u0439',high:'\u0412\u0441\u0435 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u0438. \u0411\u0435\u0437 \u0441\u0442\u0435\u043a\u043b\u0430 \u0438 \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u044f \u2014 \u044d\u0442\u043e \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435 Android',max:'\u041a\u0430\u043a High, \u043f\u043b\u044e\u0441 \u00d710 \u0431\u0435\u0437 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f \u043a\u0430\u0434\u0440\u043e\u0432. \u0422\u0435\u043b\u0435\u0444\u043e\u043d \u0433\u0440\u0435\u0435\u0442\u0441\u044f \u0441\u0438\u043b\u044c\u043d\u0435\u0435'};
const fxKey=k=>Style.on&&k==='medium'?'high':k;
const fxD=k=>Style.on?FX_MD[fxKey(k)]:FX_D[k];
const fxLabel=()=>FX_N[fxKey(Glass.mode())];
const fxSub=()=>Glass.mode()==='auto'?'\u0421\u0435\u0439\u0447\u0430\u0441: '+FX_N[fxKey(Glass.level())]:fxD(Glass.mode()).split('.')[0];
ACT.fxMode=()=>{const cur=fxKey(Glass.mode());
  Sheet.open({title:'\u042d\u0444\u0444\u0435\u043a\u0442\u044b',body:'<div class="group">'+(Style.on?['auto','low','high','max']:['auto','low','medium','high','max']).map(k=>'<button class="li noic" data-act="fxSet" data-k="'+k+'"><span class="lt">'+FX_N[k]+'<br><span class="muted" style="font-size:13px;white-space:normal">'+fxD(k)+'</span></span>'+(cur===k?ic('check','chev'):'')+'</button>').join('')+'</div>'});
  Haptic.tick()};
ACT.fxSet=el=>{const k=el.dataset.k;Glass.setMode(k);Sheet.close();render();toast('\u042d\u0444\u0444\u0435\u043a\u0442\u044b: '+FX_N[k]+(k==='auto'?' \u2014 \u0441\u0435\u0439\u0447\u0430\u0441 '+FX_N[fxKey(Glass.level())]:''));Haptic.tick()};
// 2.6.2: \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435 \u2014 \u0410\u0432\u0442\u043e (Android: Material You, iPhone: Liquid Glass) / Material You / Liquid Glass
const STYLE_D={auto:'\u041f\u043e \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0443: \u043d\u0430 Android \u2014 Material You, \u043d\u0430 iPhone \u2014 Liquid Glass',md:'\u041a\u0430\u043a \u043d\u0430 Google Pixel: \u043f\u043b\u043e\u0442\u043d\u044b\u0435 \u0446\u0432\u0435\u0442\u043d\u044b\u0435 \u043f\u043e\u0432\u0435\u0440\u0445\u043d\u043e\u0441\u0442\u0438, \u0432\u043e\u043b\u043d\u0430 \u043f\u0440\u0438 \u043d\u0430\u0436\u0430\u0442\u0438\u0438. \u0426\u0432\u0435\u0442\u0430 \u2014 \u0438\u0437 \u0442\u0435\u043c\u044b Telegram',glass:'\u041a\u0430\u043a \u0432 iOS 26: \u0441\u0442\u0435\u043a\u043b\u043e, \u043a\u0430\u043f\u043b\u044f \u043f\u043e\u0434 \u043f\u0430\u043b\u044c\u0446\u0435\u043c, \u0431\u043b\u0438\u043a\u0438'};
const styleSub=()=>Style.get()==='auto'?'\u0421\u0435\u0439\u0447\u0430\u0441: '+Style.now():STYLE_D[Style.get()].split(':')[0];
ACT.styleMode=()=>{const cur=Style.get();
  Sheet.open({title:'\u041e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435',body:'<div class="group">'+[['auto','\u0410\u0432\u0442\u043e'],['md','Material You'],['glass','Liquid Glass']].map(o=>'<button class="li noic" data-act="styleSet" data-k="'+o[0]+'"><span class="lt">'+o[1]+'<br><span class="muted" style="font-size:13px;white-space:normal">'+STYLE_D[o[0]]+'</span></span>'+(cur===o[0]?ic('check','chev'):'')+'</button>').join('')+'</div>'+
    '<p class="note">Liquid Glass \u043d\u0430 Android \u0442\u044f\u0436\u0435\u043b\u0435\u0435 \u0434\u043b\u044f \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430: \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u0435 \u0438 \u0441\u0442\u0435\u043a\u043b\u043e \u0433\u0440\u0435\u044e\u0442 \u0441\u043b\u0430\u0431\u044b\u0435 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430.</p>'});
  Haptic.tick()};
// 2.6.2: \u0446\u0432\u0435\u0442 \u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430 Material \u2014 \u043a\u0430\u043a \u0432 Telegram, \u0433\u043e\u0442\u043e\u0432\u044b\u0439 \u0438\u043b\u0438 \u0441\u0432\u043e\u0439
const SEEDS=[['#ff8a00','\u041e\u0440\u0430\u043d\u0436\u0435\u0432\u044b\u0439'],['#2f7de1','\u0421\u0438\u043d\u0438\u0439'],['#1fa67a','\u0417\u0435\u043b\u0451\u043d\u044b\u0439'],['#8a5cf6','\u0424\u0438\u043e\u043b\u0435\u0442\u043e\u0432\u044b\u0439'],['#e5484d','\u041a\u0440\u0430\u0441\u043d\u044b\u0439'],['#0fa5b8','\u0411\u0438\u0440\u044e\u0437\u043e\u0432\u044b\u0439'],['#d6409f','\u0420\u043e\u0437\u043e\u0432\u044b\u0439'],['#7a7f87','\u0413\u0440\u0430\u0444\u0438\u0442']];
const seedLabel=()=>{const v=Style.seedGet();if(v==='tg')return'\u041a\u0430\u043a \u0432 Telegram';const k=SEEDS.find(x=>x[0]===v);return k?k[1]:'\u0421\u0432\u043e\u0439'};
ACT.seedMode=()=>{const v=Style.seedGet();
  const sw=(c,n)=>'<button class="seedsw'+(v===c?' on':'')+'" data-act="seedSet" data-k="'+c+'" aria-label="'+n+'" style="--sw:'+c+'">'+(v===c?ic('check'):'')+'</button>';
  Sheet.open({title:'\u0426\u0432\u0435\u0442 \u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430',lead:'\u0412\u043a\u043b\u0430\u0434\u043a\u0438, \u043a\u0430\u043f\u043b\u044f, \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0442\u0435\u043b\u0438, \u0433\u043b\u0430\u0432\u043d\u044b\u0435 \u043a\u043d\u043e\u043f\u043a\u0438, \u043f\u043e\u043b\u043e\u0441\u043a\u0438 \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441\u0430'+(Style.on?', \u0444\u043e\u043d \u0438 \u043f\u043e\u0432\u0435\u0440\u0445\u043d\u043e\u0441\u0442\u0438':', \u043b\u0451\u0433\u043a\u0438\u0439 \u043e\u0442\u0442\u0435\u043d\u043e\u043a \u0441\u0442\u0435\u043a\u043b\u0430')+'. \u041c\u043e\u043d\u0435\u0442\u044b, Stars, \u0440\u0435\u0434\u043a\u043e\u0441\u0442\u0438, \u043e\u0448\u0438\u0431\u043a\u0438 \u0438 \u043d\u043e\u043c\u0435\u0440\u0430 \u043d\u0435 \u043c\u0435\u043d\u044f\u044e\u0442\u0441\u044f.',
    body:'<div class="group"><button class="li noic" data-act="seedSet" data-k="tg"><span class="lt">\u041a\u0430\u043a \u0432 Telegram<br><span class="muted" style="font-size:13px;white-space:normal">\u0426\u0432\u0435\u0442 \u043a\u043d\u043e\u043f\u043e\u043a \u0432\u0430\u0448\u0435\u0439 \u0442\u0435\u043c\u044b Telegram</span></span>'+(v==='tg'?ic('check','chev'):'')+'</button></div>'+
      '<div class="seedgrid">'+SEEDS.map(x=>sw(x[0],x[1])).join('')+'</div>'+
      '<label class="li noic seedown"><span class="lt">\u0421\u0432\u043e\u0439 \u0446\u0432\u0435\u0442</span><input type="color" data-on="seedOwn" value="'+(v==='tg'?'#ff8a00':v)+'"></label>'});
  Haptic.tick()};
ACT.seedSet=el=>{Style.setSeed(el.dataset.k);Sheet.close(true);Haptic.tick()};
ON.seedOwnChange=el=>{Style.setSeed(el.value);Sheet.close(true);Haptic.tick()};
// 2.6.3: \u043f\u043e\u043b\u0437\u0443\u043d\u043e\u043a \u00ab\u0436\u0438\u0434\u043a\u043e\u0441\u0442\u0438\u00bb \u0441\u0442\u0435\u043a\u043b\u0430 (\u0442\u043e\u043b\u044c\u043a\u043e Liquid Glass). \u041f\u0440\u0430\u0432\u0438\u043b\u0430: \u0440\u0430\u0437\u0434\u0435\u043b 5 \u0438 4.1
const liquidSub=()=>Glass.level()==='low'?'\u041d\u0430 Low \u0441\u0442\u0435\u043a\u043b\u0430 \u043d\u0435\u0442 \u2014 \u0441\u043d\u0430\u0447\u0430\u043b\u0430 \u0441\u043c\u0435\u043d\u0438\u0442\u0435 \u00ab\u042d\u0444\u0444\u0435\u043a\u0442\u044b\u00bb':Glass.liquid.value===0?'\u041f\u043b\u043e\u0442\u043d\u044b\u0435 \u043f\u043e\u0432\u0435\u0440\u0445\u043d\u043e\u0441\u0442\u0438 \u0431\u0435\u0437 \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u044f':'\u041f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u043e\u0441\u0442\u044c, \u0431\u043b\u0438\u043a\u0438 \u0438 \u00ab\u0434\u0440\u043e\u0436\u044c\u00bb \u043a\u0430\u043f\u043b\u0438';
ACT.liquid=()=>{const v=Glass.liquid.value;
  Sheet.open({title:'\u0421\u0442\u0435\u043a\u043b\u043e',cls:'lq-sheet',lead:'\u041e\u0442 \u00ab\u041c\u043e\u043d\u043e\u043b\u0438\u0442\u0430\u00bb \u0434\u043e \u00ab\u041e\u0447\u0435\u043d\u044c \u0436\u0438\u0434\u043a\u043e\u0433\u043e\u00bb. \u041f\u043e\u043a\u0430 \u0442\u044f\u043d\u0435\u0442\u0435 \u2014 \u043c\u0435\u043d\u044f\u044e\u0442\u0441\u044f \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u043e\u0441\u0442\u044c \u0438 \u0431\u043b\u0438\u043a\u0438, \u0440\u0430\u0437\u043c\u044b\u0442\u0438\u0435 \u2014 \u043a\u043e\u0433\u0434\u0430 \u043e\u0442\u043f\u0443\u0441\u0442\u0438\u0442\u0435.',
    body:'<div class="lq-demo" aria-hidden="true"><span class="lq-b1"></span><span class="lq-b2"></span><span class="lq-b3"></span><div class="glass lq-pane"><b>\u041c\u0430\u0433\u0430\u0437\u0438\u043d</b><span class="pill">\u041e\u0442\u043a\u0440\u044b\u0442\u044c</span></div></div>'+
      '<div class="lq-row"><span class="muted">\u041c\u043e\u043d\u043e\u043b\u0438\u0442</span><b id="lq-val">'+Glass.liquid.label(v)+'</b><span class="muted">\u041e\u0447\u0435\u043d\u044c \u0436\u0438\u0434\u043a\u043e\u0435</span></div>'+
      '<div class="lq" role="slider" tabindex="0" aria-label="\u0416\u0438\u0434\u043a\u043e\u0441\u0442\u044c \u0441\u0442\u0435\u043a\u043b\u0430" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+v+'" style="--v:'+v+'">'+
        '<div class="lq-track"><i class="lq-fill"></i></div>'+
        '<div class="lq-thumb"><div class="lq-mag"><div class="lq-mt"><i class="lq-mf"></i></div></div></div></div>'+
      (Glass.level()==='low'?'<p class="note">\u0421\u0435\u0439\u0447\u0430\u0441 \u00ab\u042d\u0444\u0444\u0435\u043a\u0442\u044b: Low\u00bb \u2014 \u0441\u0442\u0435\u043a\u043b\u0430 \u043d\u0435\u0442, \u0433\u0434\u0435 \u0431\u044b \u043d\u0438 \u0441\u0442\u043e\u044f\u043b \u043f\u043e\u043b\u0437\u0443\u043d\u043e\u043a. Low \u0433\u043b\u0430\u0432\u043d\u0435\u0435.</p>':'')});
  Lq.place(qs('.sheet .lq'),v);Haptic.tick()};
// \u043f\u043e\u043b\u0437\u0443\u043d\u043e\u043a \u0432 \u0441\u0442\u0438\u043b\u0435 iOS 26: \u043f\u0440\u0438 \u043f\u0435\u0440\u0435\u0442\u0430\u0441\u043a\u0438\u0432\u0430\u043d\u0438\u0438 \u0440\u0443\u0447\u043a\u0430 \u2014 \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u0430\u044f \u043a\u0430\u043f\u043b\u044f, \u043f\u043e\u0434 \u043d\u0435\u0439 \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u043d\u0430\u044f \u0434\u043e\u0440\u043e\u0436\u043a\u0430; \u0443 \u043a\u0440\u0430\u0451\u0432 \u043f\u0440\u0443\u0436\u0438\u043d\u0438\u0442.
// \u0412 \u043c\u043e\u043c\u0435\u043d\u0442 \u043a\u0430\u0441\u0430\u043d\u0438\u044f \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u043e\u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f (\u0443\u0440\u043e\u043a 2.6.1): \u043a\u0430\u043f\u043b\u044f \u0432\u043a\u043b\u044e\u0447\u0430\u0435\u0442\u0441\u044f, \u0442\u043e\u043b\u044c\u043a\u043e \u043a\u043e\u0433\u0434\u0430 \u043f\u0430\u043b\u0435\u0446 \u043f\u043e\u0432\u0451\u043b
const Lq=(()=>{
  const PAD=19,MAG=1.45;let st=null;
  const geo=el=>{const r=el.getBoundingClientRect();return{r,w:r.width-PAD*2}};
  function paint(el,v,over,drag){
    const g=geo(el),x=PAD+g.w*v/100+(over||0);const th=el.querySelector('.lq-thumb'),mt=el.querySelector('.lq-mt');
    el.style.setProperty('--v',v);el.setAttribute('aria-valuenow',v);
    const sx=drag?1.55:1,sy=drag?1.3:1;
    th.style.transform='translate3d('+(x-19).toFixed(1)+'px,0,0) scale('+sx+','+sy+')';
    // \u043a\u043e\u043f\u0438\u044f \u0434\u043e\u0440\u043e\u0436\u043a\u0438 \u0432\u043d\u0443\u0442\u0440\u0438 \u0440\u0443\u0447\u043a\u0438: \u0443\u0432\u0435\u043b\u0438\u0447\u0435\u043d\u0430 \u0432 MAG \u0440\u0430\u0437 \u0432\u043e\u043a\u0440\u0443\u0433 \u0446\u0435\u043d\u0442\u0440\u0430 \u0440\u0443\u0447\u043a\u0438
    mt.style.width=g.r.width+'px';
    mt.style.transform='translate('+(19-MAG/sx*x).toFixed(1)+'px,0) scale('+(MAG/sx).toFixed(3)+','+(MAG/sy).toFixed(3)+')';
  }
  function place(el,v){if(el)paint(el,v,0,false)}
  function valAt(el,cx){const g=geo(el);const raw=(cx-g.r.left-PAD)/g.w*100;const v=Math.max(0,Math.min(100,raw));
    const over=raw<0?Math.max(-14,raw*g.w/100*.3):raw>100?Math.min(14,(raw-100)*g.w/100*.3):0;return{v:Math.round(v),over}}
  document.addEventListener('pointerdown',e=>{
    const el=e.target.closest&&e.target.closest('.lq');if(!el||e.button>0)return;
    st={el,id:e.pointerId,x0:e.clientX,moved:false,v:Glass.liquid.value};try{el.setPointerCapture(e.pointerId)}catch(_){}
  });
  document.addEventListener('pointermove',e=>{
    if(!st||e.pointerId!==st.id)return;
    if(!st.moved){if(Math.abs(e.clientX-st.x0)<4)return;st.moved=true;st.el.classList.add('drag')}
    const r=valAt(st.el,e.clientX);if(r.v!==st.v){st.v=r.v;Glass.liquid.preview(r.v);const l=qs('#lq-val');if(l)l.textContent=Glass.liquid.label(r.v);if(r.v===0||r.v===100)Haptic.tick()}
    paint(st.el,r.v,r.over,true);e.preventDefault();
  },{passive:false});
  const end=e=>{
    if(!st||e.pointerId!==st.id)return;const s0=st;st=null;
    if(!s0.moved){const r=valAt(s0.el,e.clientX);s0.v=r.v;Glass.liquid.preview(r.v);const l=qs('#lq-val');if(l)l.textContent=Glass.liquid.label(r.v)}
    s0.el.classList.remove('drag');paint(s0.el,s0.v,0,false);Glass.liquid.commit(s0.v);Haptic.tick();
    const row=qs('[data-act="liquid"] .lv');if(row)row.textContent=Glass.liquid.label(s0.v);
  };
  document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
  document.addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('.lq');if(!el)return;const d=e.key==='ArrowRight'||e.key==='ArrowUp'?5:e.key==='ArrowLeft'||e.key==='ArrowDown'?-5:0;if(!d)return;
    e.preventDefault();const v=Math.max(0,Math.min(100,Glass.liquid.value+d));Glass.liquid.commit(v);place(el,v);const l=qs('#lq-val');if(l)l.textContent=Glass.liquid.label(v)});
  return{place};
})();
ACT.styleSet=el=>{const k=el.dataset.k;Sheet.close(true);Style.set(k);toast('\u041e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435: '+Style.now());Haptic.tick()};
ACT.me=()=>Tabs.go('account');

/* ---------- \u0432\u0438\u0442\u0440\u0438\u043d\u0430 \u0438 \u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u044c ---------- */
let showSlot=0;
ACT.showPick=el=>{
  showSlot=+el.dataset.i;const cur=S.show[showSlot];
  const l=S.box.slice().sort((a,b)=>b.price-a.price).slice(0,60);
  Sheet.open({title:'\u041d\u043e\u043c\u0435\u0440 \u043d\u0430 \u0432\u0438\u0442\u0440\u0438\u043d\u0443',lead:'\u0412\u0438\u0434\u044f\u0442 \u0432\u0441\u0435, \u043a\u0442\u043e \u043e\u0442\u043a\u0440\u043e\u0435\u0442 \u0432\u0430\u0448 \u043f\u0440\u043e\u0444\u0438\u043b\u044c.',body:(cur?'<div class="pad" style="margin-bottom:12px"><button class="btn wide" data-act="showSet" data-id="0">\u0423\u0431\u0440\u0430\u0442\u044c \u0441 \u0432\u0438\u0442\u0440\u0438\u043d\u044b</button></div>':'')+(l.length?'<div class="grid2">'+l.map(x=>'<button class="mat" data-act="showSet" data-id="'+x.id+'" style="display:grid;gap:6px;padding:10px;'+(S.show.includes(x.id)?'opacity:.45':'')+'">'+plateHTML(x)+'<span class="num" style="font:600 13px var(--f-ui)">'+COIN(x.price)+'</span></button>').join('')+'</div>':'<div class="empty">\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0432\u044b\u0431\u0435\u0439\u0442\u0435 \u043d\u043e\u043c\u0435\u0440 \u0432 \u00ab\u041c\u0430\u0433\u0430\u0437\u0438\u043d\u0435\u00bb</div>')});
};
ACT.showSet=el=>{
  const id=+el.dataset.id;let l=S.show.slice();
  if(!id)l.splice(showSlot,1);else{l=l.filter(x=>x!==id);if(showSlot<l.length)l.splice(showSlot,1,id);else l.push(id)}
  run('showSet',{ids:l.slice(0,3)},{quiet:true,ok:()=>{Sheet.close();toast('\u0412\u0438\u0442\u0440\u0438\u043d\u0430 \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0430')}});
};
ACT.privacy=()=>Page.push('priv','\u041a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u044c',el=>{
  const row=(k,n,s)=>'<button class="li" data-act="privTog" data-k="'+k+'"><span class="lt">'+n+'<br><span class="muted" style="font-size:13px">'+s+'</span></span><span class="tgl'+(S.priv[k]?' on':'')+'"><i></i></span></button>';
  el.innerHTML='<p class="lead">\u0427\u0442\u043e \u0441\u043a\u0440\u044b\u0442\u044c \u0432 \u0432\u0430\u0448\u0435\u043c \u043f\u0440\u043e\u0444\u0438\u043b\u0435 \u043e\u0442 \u0434\u0440\u0443\u0433\u0438\u0445 \u0438\u0433\u0440\u043e\u043a\u043e\u0432. \u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438 \u043d\u0430 \u0441\u0442\u0435\u043d\u0435 \u0432\u0438\u0434\u043d\u044b \u0432\u0441\u0435\u0433\u0434\u0430 \u2014 \u0438\u0445 \u043d\u0435\u043b\u044c\u0437\u044f \u0441\u043a\u0440\u044b\u0442\u044c.</p><div class="group">'+
    row('worth','\u0421\u043a\u0440\u044b\u0442\u044c \u0441\u0442\u043e\u0438\u043c\u043e\u0441\u0442\u044c \u0433\u0430\u0440\u0430\u0436\u0430','\u0412\u043c\u0435\u0441\u0442\u043e \u0441\u0443\u043c\u043c\u044b \u0431\u0443\u0434\u0435\u0442 \u00ab\u0441\u043a\u0440\u044b\u0442\u043e\u00bb')+row('best','\u0421\u043a\u0440\u044b\u0442\u044c \u043b\u0443\u0447\u0448\u0438\u0439 \u043d\u043e\u043c\u0435\u0440','\u0412\u0438\u0442\u0440\u0438\u043d\u0443 \u0432\u044b \u043d\u0430\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0435 \u0441\u0430\u043c\u0438')+row('veh','\u0421\u043a\u0440\u044b\u0442\u044c \u043c\u0430\u0448\u0438\u043d\u0443 \u0438 \u043f\u0438\u0442\u0431\u0430\u0439\u043a','\u0421\u043a\u0438\u043d\u044b, \u043a\u0440\u0430\u0441\u043a\u0443 \u0438 \u043d\u043e\u043c\u0435\u0440\u0430 \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0435')+'</div>'+
    '<p class="note">\u0417\u0430\u0449\u0438\u0442\u0430 \u043e\u0442 \u043c\u043e\u0448\u0435\u043d\u043d\u0438\u043a\u043e\u0432: \u043d\u0438\u043a\u0442\u043e \u043d\u0435 \u0443\u0437\u043d\u0430\u0435\u0442, \u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0441\u0442\u043e\u0438\u0442 \u0432\u0430\u0448 \u0433\u0430\u0440\u0430\u0436, \u0435\u0441\u043b\u0438 \u0432\u044b \u044d\u0442\u043e\u0433\u043e \u043d\u0435 \u0445\u043e\u0442\u0438\u0442\u0435. \u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u043d\u0438\u043a\u043e\u0433\u0434\u0430 \u043d\u0435 \u043f\u0440\u043e\u0441\u0438\u0442 \u043f\u0435\u0440\u0435\u0434\u0430\u0442\u044c \u043d\u043e\u043c\u0435\u0440\u0430 \u0438\u043b\u0438 \u043c\u043e\u043d\u0435\u0442\u044b.</p>';
});
ACT.privTog=el=>{const k=el.dataset.k;run('privSet',{k,on:!S.priv[k]},{quiet:true,ok:()=>Page.renderTop()})};

/* ---------- \u043d\u0438\u043a, \u0437\u0432\u0430\u043d\u0438\u0435, \u0430\u0432\u0430\u0442\u0430\u0440 \u0441 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u043e\u0439 \u0442\u0435\u043a\u0441\u0442\u0430 ---------- */
ACT.nickEdit=()=>{
  Sheet.open({title:'\u041d\u0438\u043a',body:'<div class="field"><input class="inp" id="nick-i" maxlength="20" value="'+esc(S.nick)+'"></div><p class="note">\u041e\u0442 2 \u0434\u043e 20 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432. \u0412\u0438\u0434\u0435\u043d \u0432 \u0442\u043e\u043f\u0435, \u043d\u0430 \u0440\u044b\u043d\u043a\u0435 \u0438 \u0432 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u044f\u0445.</p><div class="foot"><button class="btn pri wide" data-act="nickSave">\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c</button></div>'});
  setTimeout(()=>{const i=$('nick-i');if(i)i.focus()},300);
};
ACT.nickSave=el=>run('nick',{nick:$('nick-i').value},{btn:el,ok:()=>Sheet.close()});
ACT.titlePick=()=>Sheet.open({title:'\u0417\u0432\u0430\u043d\u0438\u0435',lead:'\u041f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0432 \u043f\u0440\u043e\u0444\u0438\u043b\u0435, \u043d\u0430 \u0440\u044b\u043d\u043a\u0435 \u0438 \u0432 \u0442\u043e\u043f\u0435.',body:'<div class="group">'+['',...S.titles].map(t=>'<button class="li noic" data-act="titleSet" data-t="'+t+'"><span class="lt">'+(t?L.TITLES[t]:'\u0411\u0435\u0437 \u0437\u0432\u0430\u043d\u0438\u044f')+'</span>'+(S.title===t?'<span style="width:20px;height:20px;color:var(--accent)">'+ic('check')+'</span>':'')+'</button>').join('')+'</div>'});
ACT.titleSet=el=>{run('title',{t:el.dataset.t},{quiet:true});Sheet.close()};
ACT.avaPick=()=>{
  if(Net.me.mute&&Net.me.mute.a){toast('\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0438\u043b \u0432\u0430\u043c \u0441\u043c\u0435\u043d\u0443 \u0430\u0432\u0430\u0442\u0430\u0440\u0430','err');return}
  Sheet.open({title:'\u0410\u0432\u0430\u0442\u0430\u0440',body:'<div class="foot"><label class="btn pri wide" style="cursor:pointer">'+ic('plus')+'\u0412\u044b\u0431\u0440\u0430\u0442\u044c \u0444\u043e\u0442\u043e<input type="file" accept="image/*" hidden data-on="avaFile"></label>'+(Net.me.ava?'<button class="btn wide danger" data-act="avaDel">\u0423\u0431\u0440\u0430\u0442\u044c \u0430\u0432\u0430\u0442\u0430\u0440</button>':'')+'</div><p class="note">\u0424\u043e\u0442\u043e \u043e\u0431\u0440\u0435\u0436\u0435\u0442\u0441\u044f \u0434\u043e \u043a\u0432\u0430\u0434\u0440\u0430\u0442\u0430 256 \u00d7 256. \u041a\u0430\u0440\u0442\u0438\u043d\u043a\u0438 \u0441 \u0442\u0435\u043a\u0441\u0442\u043e\u043c \u0438 \u0441\u0441\u044b\u043b\u043a\u0430\u043c\u0438 \u043d\u0435 \u043f\u0443\u0431\u043b\u0438\u043a\u0443\u044e\u0442\u0441\u044f \u2014 \u0438\u0445 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 \u043c\u043e\u0434\u0435\u0440\u0430\u0442\u043e\u0440.</p>'});
};
let avaPending=null;
ON.avaFileChange=async el=>{
  const f=el.files&&el.files[0];if(!f)return;
  let data;
  try{data=await squareImage(f,256)}catch(e){toast(e.message||'\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u0442\u044c \u0444\u043e\u0442\u043e','err');return}
  Sheet.body('<div style="display:grid;justify-items:center;gap:12px;padding:12px var(--g)"><img src="'+data+'" width="120" height="120" style="border-radius:50%" alt=""><div class="muted" id="ocr-st">\u041f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u043c \u0444\u043e\u0442\u043e \u043d\u0430 \u0442\u0435\u043a\u0441\u0442 \u0438 \u0441\u0441\u044b\u043b\u043a\u0438\u2026</div></div>');
  const res=await TextCheck.check(data,p=>{const s=$('ocr-st');if(s)s.textContent=p});
  if(res.found){
    avaPending=data;
    Sheet.body('<div style="display:grid;justify-items:center;gap:10px;padding:8px var(--g) 0;text-align:center"><img src="'+data+'" width="110" height="110" style="border-radius:50%" alt=""><div style="font:600 17px var(--f-ui)">\u041d\u0430 \u0444\u043e\u0442\u043e \u043d\u0430\u0439\u0434\u0435\u043d \u0442\u0435\u043a\u0441\u0442</div><div class="muted" style="font-size:14px">\u00ab'+esc(res.text.slice(0,80))+'\u00bb. \u0410\u0432\u0430\u0442\u0430\u0440\u044b \u0441 \u0442\u0435\u043a\u0441\u0442\u043e\u043c \u0438 \u0441\u0441\u044b\u043b\u043a\u0430\u043c\u0438 \u043d\u0435 \u043f\u0443\u0431\u043b\u0438\u043a\u0443\u044e\u0442\u0441\u044f.</div></div><div class="foot"><label class="btn pri wide" style="cursor:pointer">\u0412\u044b\u0431\u0440\u0430\u0442\u044c \u0434\u0440\u0443\u0433\u043e\u0435 \u0444\u043e\u0442\u043e<input type="file" accept="image/*" hidden data-on="avaFile"></label><button class="btn wide" data-act="avaAppeal">\u042d\u0442\u043e \u043e\u0448\u0438\u0431\u043a\u0430 \u2014 \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u043d\u0430 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0443</button></div>');
    return;
  }
  await run('avatar',{data,chk:res.ok?'ok':'skip'},{ok:r=>{Me.avaData=data;avaCache.set(Net.me.uid,Promise.resolve(r.ok?data:null));Sheet.close();qsa('[data-ava="'+Net.me.uid+'"]').forEach(e=>{e.dataset.done=''});render()}});
};
ACT.avaAppeal=el=>{if(!avaPending)return;run('ticketNew',{kind:'avatar',text:'\u041f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435, \u043f\u043e\u0436\u0430\u043b\u0443\u0439\u0441\u0442\u0430, \u0430\u0432\u0430\u0442\u0430\u0440: \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u043d\u0430\u0448\u043b\u0430 \u0442\u0435\u043a\u0441\u0442',data:avaPending},{btn:el,ok:()=>{Sheet.close();avaPending=null}})};
ACT.avaDel=el=>run('avatar',{data:''},{btn:el,ok:()=>{Me.avaData=null;avaCache.delete(Net.me.uid);Sheet.close();render()}});
function squareImage(file,size){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file);const img=new Image();
    img.onload=()=>{const s=Math.min(img.width,img.height);const cv=document.createElement('canvas');cv.width=cv.height=size;const c=cv.getContext('2d');c.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,size,size);URL.revokeObjectURL(url);
      let d=cv.toDataURL('image/webp',.82);if(!/^data:image\/webp/.test(d))d=cv.toDataURL('image/jpeg',.82);
      let q=.75;while(d.length>88000&&q>.3){d=cv.toDataURL('image/jpeg',q);q-=.1}
      if(d.length>88000)return rej(new Error('\u0424\u043e\u0442\u043e \u0441\u043b\u0438\u0448\u043a\u043e\u043c \u0431\u043e\u043b\u044c\u0448\u043e\u0435'));res(d)};
    img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('\u042d\u0442\u043e \u043d\u0435 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0430'))};img.src=url;
  });
}
// \u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0442\u0435\u043a\u0441\u0442\u0430 \u043d\u0430 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0435: \u0440\u0430\u0441\u043f\u043e\u0437\u043d\u0430\u0432\u0430\u043d\u0438\u0435 \u043f\u0440\u044f\u043c\u043e \u0432 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0435 (Tesseract.js \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044f \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u0440\u0438 \u0441\u043c\u0435\u043d\u0435 \u0430\u0432\u0430\u0442\u0430\u0440\u0430)
const TextCheck=(()=>{
  let worker=null,loading=null;
  function load(){
    if(loading)return loading;
    loading=new Promise((res,rej)=>{if(window.Tesseract)return res();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';s.onload=()=>res();s.onerror=()=>rej(new Error('ocr'));document.head.appendChild(s)})
      .then(()=>window.Tesseract.createWorker('rus+eng')).then(w=>{worker=w;return w});
    loading.catch(()=>{loading=null});
    return loading;
  }
  const LINK=/(https?:|www\.|t\.me|\.(ru|com|net|org|io|me|su|\u0440\u0444)\b|@[a-z0-9_]{4,})/i;
  return{
    async check(data,progress){
      try{
        if(progress)progress('\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0443 \u0442\u0435\u043a\u0441\u0442\u0430\u2026 \u044d\u0442\u043e \u043e\u0434\u0438\u043d \u0440\u0430\u0437');
        const w=await Promise.race([load(),new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),25000))]);
        if(progress)progress('\u0418\u0449\u0435\u043c \u0442\u0435\u043a\u0441\u0442 \u0438 \u0441\u0441\u044b\u043b\u043a\u0438\u2026');
        const r=await Promise.race([w.recognize(data),new Promise((_,rj)=>setTimeout(()=>rj(new Error('timeout')),20000))]);
        const words=((r.data&&r.data.words)||[]).filter(x=>x.confidence>=72&&/[A-Za-z\u0410-\u042f\u0430-\u044f\u0401\u04510-9]{3,}/.test(x.text));
        const letters=words.reduce((n,x)=>n+(x.text.match(/[A-Za-z\u0410-\u042f\u0430-\u044f\u0401\u04510-9]/g)||[]).length,0);
        const all=(r.data&&r.data.text||'').trim();
        const found=letters>=6||(LINK.test(all)&&((r.data&&r.data.confidence)||0)>55);
        return{ok:true,found,text:words.map(x=>x.text).join(' ')||all};
      }catch(e){return{ok:false,found:false,text:''}}
    }
  };
})();

/* ---------- \u0433\u0430\u0440\u0430\u0436 ---------- */
ACT.garage=el=>{if(el&&el.dataset&&el.dataset.v)gV=el.dataset.v;Sheet.close();Page.push('garage','\u0413\u0430\u0440\u0430\u0436',renderGarage)};
function renderGarage(el){
  const V=S.veh[gV];const kinds=gV;
  const skins=Object.keys(SKINS).filter(k=>k.startsWith(kinds+':')&&(SKINS[k].free||S.inv.some(i=>i.k==='skin'&&i.v===k)));
  const pl=V.plate&&S.box.find(b=>b.id===V.plate);
  const sw=(slot)=>Object.keys(COLORS).map(id=>{const own=S.colors.includes(id);return'<button class="sw'+(V[slot]===id?' on':'')+'" data-act="paint" data-s="'+slot+'" data-c="'+id+'" style="background:'+COLORS[id].c+'" aria-label="'+COLORS[id].n+'">'+(own?'':'<span class="lk">'+shortN(COLORS[id].cost)+'</span>')+'</button>'}).join('');
  const freeSt=S.inv.filter(i=>i.k==='sticker'&&!i.on);
  el.innerHTML='<div class="pad" style="margin-bottom:10px"><div class="segbox"><button class="'+(gV==='car'?'on':'')+'" data-act="gvp" data-v="car">\u041c\u0430\u0448\u0438\u043d\u0430</button><button class="'+(gV==='bike'?'on':'')+'" data-act="gvp" data-v="bike">\u041f\u0438\u0442\u0431\u0430\u0439\u043a</button></div></div>'+
    '<div class="garage-view '+(L.hasLook(S,'garage')?'bl-garage ':'')+(L.hasLook(S,'effect')?'bl-effect':'')+'" style="height:240px" ><canvas id="gar-cv"></canvas></div>'+
    '<div class="card p" style="margin-top:12px;display:flex;align-items:center;gap:12px">'+(pl?'<div class="'+(L.hasLook(S,'frame')?'bl-frame':'')+'" style="width:130px;flex:none">'+plateHTML(pl)+'</div>':'<span class="ico" style="width:52px;height:52px;border-radius:13px;background:var(--fill);display:grid;place-items:center">'+ic('tag')+'</span>')+'<div style="flex:1"><div style="font:600 16px var(--f-ui)">'+(pl?esc(plateText(pl.pl)):'\u041d\u043e\u043c\u0435\u0440 \u043d\u0435 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d')+'</div><div class="muted" style="font-size:13px">'+(pl?'\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d \u043d\u0430 '+(gV==='car'?'\u043c\u0430\u0448\u0438\u043d\u0443':'\u043f\u0438\u0442\u0431\u0430\u0439\u043a'):'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043d\u043e\u043c\u0435\u0440 \u0438\u0437 \u0438\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044f')+'</div></div><button class="pill" data-act="platePick">'+(pl?'\u0421\u043c\u0435\u043d\u0438\u0442\u044c':'\u0412\u044b\u0431\u0440\u0430\u0442\u044c')+'</button></div>'+
    '<div class="sec">\u0421\u043a\u0438\u043d</div><div class="opts">'+skins.map(k=>'<button class="opt'+(V.skin===k?' on':'')+'" data-act="vskin" data-v="'+k+'"><span class="rar" style="background:'+L.SKIN_R[SKINS[k].r].c+'"></span><canvas data-skin="'+k+'" style="width:84px;height:46px"></canvas>'+esc(SKINS[k].n)+'</button>').join('')+'<button class="opt" data-act="skinCase" data-m="'+(S.free.sc>0?'free':'coin')+'"><span style="width:46px;height:46px;display:grid;place-items:center;color:var(--purple)">'+ic('plus')+'</span>\u041a\u0435\u0439\u0441<small>'+(S.free.sc>0?'\u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e':fmtN(L.SKIN_CASE.price))+'</small></button></div>'+
    '<div class="sec">\u041e\u0441\u043d\u043e\u0432\u043d\u043e\u0439 \u0446\u0432\u0435\u0442</div><div class="swatches">'+sw('c1')+'</div>'+
    '<div class="sec">\u0412\u0442\u043e\u0440\u043e\u0439 \u0446\u0432\u0435\u0442</div><div class="swatches">'+sw('c2')+'</div>'+
    '<div class="sec">\u041a\u043e\u043b\u0451\u0441\u0430</div><div class="opts">'+Object.keys(WHEELS).map(k=>{const own=S.wheels.includes(k);return'<button class="opt'+(V.wh===k?' on':'')+'" data-act="vwh" data-v="'+k+'">'+wheelIcon(k)+WHEELS[k].n+'<small>'+(own?(V.wh===k?'\u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u044b':'\u0435\u0441\u0442\u044c'):fmtN(WHEELS[k].cost)+' \u043c\u043e\u043d.')+'</small></button>'}).join('')+'</div>'+
    '<div class="sec">\u041e\u0431\u0432\u0435\u0441</div><div class="opts">'+Object.keys(KITS[gV]).map(k=>{const own=S.kits.includes(k);return'<button class="opt'+(V.kit===k?' on':'')+'" data-act="vkit" data-v="'+k+'">'+KITS[gV][k].n+'<small>'+(own?(V.kit===k?'\u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d':'\u0435\u0441\u0442\u044c'):fmtN(KITS[gV][k].cost)+' \u043c\u043e\u043d.')+'</small></button>'}).join('')+'</div>'+
    // 2.5.3: \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430 \u043a\u043b\u0435\u0438\u0442\u0441\u044f \u043a \u0441\u043a\u0438\u043d\u0443 \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u0421\u043d\u044f\u0442\u044c \u2014 \u0437\u043d\u0430\u0447\u0438\u0442 \u0443\u043d\u0438\u0447\u0442\u043e\u0436\u0438\u0442\u044c
    '<div class="sec">\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 <small>'+V.st.length+' \u0438\u0437 3 \u00b7 \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430</small></div>'+
      (V.st.length?'<div class="opts">'+V.st.map(id=>{const x=S.inv.find(i=>i.id===id);if(!x)return'';return'<button class="opt on" data-act="vpeel" data-id="'+x.id+'"><img src="'+Draw.stickerURL(x.v,96)+'" width="44" height="44" style="object-fit:contain" alt="">'+esc(STICKERS[x.v].n)+'<small>\u0441\u043d\u044f\u0442\u044c</small></button>'}).join('')+'</div>':'')+
      (freeSt.length?'<p class="note" style="margin:6px 4px 4px">\u041d\u0430\u0436\u043c\u0438\u0442\u0435, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u0438\u043a\u043b\u0435\u0438\u0442\u044c \u043a '+(SKINS[V.skin].free?'\u044d\u0442\u043e\u043c\u0443 \u043a\u0443\u0437\u043e\u0432\u0443':'\u0441\u043a\u0438\u043d\u0443 \u00ab'+esc(SKINS[V.skin].n)+'\u00bb')+'. \u0421\u043d\u044f\u0442\u044c \u043f\u043e\u0442\u043e\u043c \u043c\u043e\u0436\u043d\u043e, \u043d\u043e \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430 \u0438\u0441\u0447\u0435\u0437\u043d\u0435\u0442. \u0421\u043a\u0438\u043d \u043f\u0440\u043e\u0434\u0430\u0451\u0442\u0441\u044f \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u043c\u0435\u0441\u0442\u0435 \u0441 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430\u043c\u0438.</p><div class="opts">'+freeSt.map(x=>'<button class="opt" data-act="vglue" data-id="'+x.id+'"><img src="'+Draw.stickerURL(x.v,96)+'" width="44" height="44" style="object-fit:contain" alt="">'+esc(STICKERS[x.v].n)+'<small>\u043f\u0440\u0438\u043a\u043b\u0435\u0438\u0442\u044c</small></button>').join('')+'</div>':
      (V.st.length?'':'<div class="empty">\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 \u0432\u044b\u043f\u0430\u0434\u0430\u044e\u0442 \u0438\u0437 \u043a\u0435\u0439\u0441\u043e\u0432 \u0441 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430\u043c\u0438<button class="pill" data-act="tab" data-id="shop">\u0412 \u043c\u0430\u0433\u0430\u0437\u0438\u043d</button></div>'))+
    '<p class="note">\u0421\u043a\u0438\u043d\u044b, \u043a\u0440\u0430\u0441\u043a\u0430, \u043a\u043e\u043b\u0451\u0441\u0430, \u043e\u0431\u0432\u0435\u0441 \u0438 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 \u043d\u0435 \u0432\u043b\u0438\u044f\u044e\u0442 \u043d\u0430 \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u044c \u2014 \u0442\u043e\u043b\u044c\u043a\u043e \u043d\u0430 \u0432\u043d\u0435\u0448\u043d\u0438\u0439 \u0432\u0438\u0434.</p>';
  hydrateSkins(el);
  requestAnimationFrame(()=>{const cv=$('gar-cv');if(cv)Draw.preview(cv,gV,vehLook(gV),{k:gV==='bike'?.84:.9})});
}
function wheelIcon(k){const cv=document.createElement('canvas');cv.width=cv.height=92;const c=cv.getContext('2d');Draw.wheel(c,46,46,30,k,.3,COLORS[S.veh[gV].c2].c);return'<img src="'+cv.toDataURL()+'" width="46" height="46" alt="">'}
ACT.gvp=el=>{gV=el.dataset.v;Page.renderTop()};
ACT.paint=el=>{
  const id=el.dataset.c,slot=el.dataset.s;
  if(!S.colors.includes(id)){const c=COLORS[id];confirmSheet('\u0426\u0432\u0435\u0442 \u00ab'+c.n+'\u00bb','\u041a\u0443\u043f\u0438\u0442\u044c \u0437\u0430 '+fmt(c.cost)+'? \u0426\u0432\u0435\u0442 \u0441\u0442\u0430\u043d\u0435\u0442 \u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d \u0434\u043b\u044f \u043c\u0430\u0448\u0438\u043d\u044b \u0438 \u043f\u0438\u0442\u0431\u0430\u0439\u043a\u0430.','\u041a\u0443\u043f\u0438\u0442\u044c \u0437\u0430 '+fmt(c.cost),()=>run('buyColor',{id},{ok:()=>run('vset',{v:gV,f:slot,val:id},{quiet:true})}));return}
  run('vset',{v:gV,f:slot,val:id},{quiet:true});Haptic.tick();
};
ACT.vskin=el=>{run('vset',{v:gV,f:'skin',val:el.dataset.v},{quiet:true});Haptic.tick()};
ACT.vwh=el=>{const k=el.dataset.v;if(!S.wheels.includes(k)){confirmSheet(WHEELS[k].n+' \u043a\u043e\u043b\u0451\u0441\u0430','\u041a\u0443\u043f\u0438\u0442\u044c \u0437\u0430 '+fmt(WHEELS[k].cost)+'? \u041f\u043e\u0434\u043e\u0439\u0434\u0443\u0442 \u0438 \u043c\u0430\u0448\u0438\u043d\u0435, \u0438 \u043f\u0438\u0442\u0431\u0430\u0439\u043a\u0443.','\u041a\u0443\u043f\u0438\u0442\u044c',()=>run('buyWheel',{id:k},{ok:()=>run('vset',{v:gV,f:'wh',val:k},{quiet:true})}));return}run('vset',{v:gV,f:'wh',val:k},{quiet:true});Haptic.tick()};
ACT.vkit=el=>{const k=el.dataset.v;if(!S.kits.includes(k)){confirmSheet('\u00ab'+KITS[gV][k].n+'\u00bb','\u041a\u0443\u043f\u0438\u0442\u044c \u0437\u0430 '+fmt(KITS[gV][k].cost)+'?','\u041a\u0443\u043f\u0438\u0442\u044c',()=>run('buyKit',{v:gV,id:k},{ok:()=>run('vset',{v:gV,f:'kit',val:k},{quiet:true})}));return}run('vset',{v:gV,f:'kit',val:k},{quiet:true});Haptic.tick()};
ACT.vglue=el=>{const id=+el.dataset.id;const x=S.inv.find(i=>i.id===id);if(!x)return;if(S.veh[gV].st.length>=3){toast('\u041d\u0430 \u0441\u043a\u0438\u043d\u0435 \u0443\u0436\u0435 3 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438. \u0421\u043d\u0438\u043c\u0438\u0442\u0435 \u043e\u0434\u043d\u0443, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u0438\u043a\u043b\u0435\u0438\u0442\u044c \u043d\u043e\u0432\u0443\u044e','err');return}
  const V=S.veh[gV];confirmSheet('\u041f\u0440\u0438\u043a\u043b\u0435\u0438\u0442\u044c \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430?','\u00ab'+STICKERS[x.v].n+'\u00bb \u043f\u0440\u0438\u043a\u043b\u0435\u0438\u0442\u0441\u044f \u043a '+(SKINS[V.skin].free?'\u044d\u0442\u043e\u043c\u0443 \u043a\u0443\u0437\u043e\u0432\u0443':'\u0441\u043a\u0438\u043d\u0443 \u00ab'+SKINS[V.skin].n+'\u00bb')+'. \u0421\u043d\u044f\u0442\u044c \u0435\u0451 \u043f\u043e\u0442\u043e\u043c \u043c\u043e\u0436\u043d\u043e, \u043d\u043e \u043e\u043d\u0430 \u0438\u0441\u0447\u0435\u0437\u043d\u0435\u0442. \u0415\u0441\u043b\u0438 \u043f\u0440\u043e\u0434\u0430\u0434\u0438\u0442\u0435 \u0441\u043a\u0438\u043d, \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430 \u0443\u0439\u0434\u0451\u0442 \u0432\u043c\u0435\u0441\u0442\u0435 \u0441 \u043d\u0438\u043c.','\u041f\u0440\u0438\u043a\u043b\u0435\u0438\u0442\u044c',()=>run('stkGlue',{v:gV,id}))};
ACT.vpeel=el=>{const id=+el.dataset.id;const x=S.inv.find(i=>i.id===id);if(!x)return;confirmSheet('\u0421\u043d\u044f\u0442\u044c \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0443?','\u00ab'+STICKERS[x.v].n+'\u00bb \u0438\u0441\u0447\u0435\u0437\u043d\u0435\u0442 \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u0412\u0435\u0440\u043d\u0443\u0442\u044c \u0435\u0451 \u0431\u0443\u0434\u0435\u0442 \u043d\u0435\u043b\u044c\u0437\u044f.','\u0421\u043d\u044f\u0442\u044c \u0438 \u0443\u043d\u0438\u0447\u0442\u043e\u0436\u0438\u0442\u044c',()=>run('stkPeel',{id}),true)};
ACT.platePick=()=>{
  const l=S.box.slice().sort((a,b)=>b.price-a.price).slice(0,60);
  Sheet.open({title:'\u041d\u043e\u043c\u0435\u0440 \u043d\u0430 '+(gV==='car'?'\u043c\u0430\u0448\u0438\u043d\u0443':'\u043f\u0438\u0442\u0431\u0430\u0439\u043a'),body:(S.veh[gV].plate?'<div class="pad" style="margin-bottom:12px"><button class="btn wide" data-act="plateSet" data-id="0">\u0421\u043d\u044f\u0442\u044c \u043d\u043e\u043c\u0435\u0440</button></div>':'')+(l.length?'<div class="grid2">'+l.map(x=>'<button class="mat" data-act="plateSet" data-id="'+x.id+'" style="display:grid;gap:6px;padding:10px">'+plateHTML(x)+'<span class="num" style="font:600 13px var(--f-ui)">'+COIN(x.price)+'</span></button>').join('')+'</div>':'<div class="empty">\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0432\u044b\u0431\u0435\u0439\u0442\u0435 \u043d\u043e\u043c\u0435\u0440 \u0432 \u00ab\u041c\u0430\u0433\u0430\u0437\u0438\u043d\u0435\u00bb</div>')});
};
ACT.plateSet=el=>{run('vset',{v:gV,f:'plate',val:+el.dataset.id},{quiet:true});Sheet.close()};

/* ---------- \u0441\u0442\u0435\u043d\u0430: \u0432\u0435\u0442\u043a\u0438 \u043e\u0442\u0432\u0435\u0442\u043e\u0432 \u043a\u0430\u043a \u0432\u043e \u0412\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u0435 ---------- */
const Wall={reply:{}};
async function loadWall(uid,box){
  if(!box)return;
  try{const j=await pubProfile(uid);if(!document.body.contains(box))return;box.innerHTML=wallHTML(uid,j.comments);hydrateAvas(box)}
  catch(e){box.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}
}
function cmtHTML(c,uid,isReply){
  const own=uid===Net.me.uid;const adm=!!Net.me.role;const mine=c.author===Net.me.uid;
  return'<div class="cmt'+(isReply?' reply':'')+'" id="cm-'+esc(c.id)+'"><button data-act="profile" data-uid="'+esc(c.author)+'">'+avaHTML(c.author,c.nick,'sm',true)+'</button><div class="body"><div class="who">'+esc(c.nick)+(c.adm?'<span class="adm">\u0410\u0434\u043c\u0438\u043d</span>':'')+'<small>'+ago(c.t)+'</small></div>'+
    '<p>'+(c.reply_to&&isReply?'<span class="to">'+esc(c.reply_to)+', </span>':'')+esc(c.text)+'</p><div class="ops"><button data-act="cmReply" data-id="'+esc(c.id)+'" data-uid="'+esc(uid)+'" data-n="'+esc(c.nick)+'">\u041e\u0442\u0432\u0435\u0442\u0438\u0442\u044c</button>'+((own||adm||mine)?'<button data-act="cmDel" data-id="'+esc(c.id)+'" data-uid="'+esc(uid)+'">\u0423\u0434\u0430\u043b\u0438\u0442\u044c</button>':'')+(!mine?'<button data-act="cmRep" data-id="'+esc(c.id)+'">\u041f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c\u0441\u044f</button>':'')+'<button class="cid num" data-act="cmCopy" data-n="'+c.num+'">C'+pad8(c.num)+'</button></div></div></div>';
}
function wallHTML(uid,list){
  const roots=list.filter(c=>!c.parent).sort((a,b)=>b.t-a.t);
  const reps={};list.filter(c=>c.parent).forEach(c=>{(reps[c.parent]=reps[c.parent]||[]).push(c)});
  const rt=Wall.reply[uid];
  const muted=Net.me.mute&&Net.me.mute.c;
  return'<div class="card" style="overflow:hidden">'+(muted?'<div class="cmt"><div class="body muted" style="font-size:14px">\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0438\u043b \u0432\u0430\u043c \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438</div></div>':'<div style="padding:12px 14px 0">'+(rt?'<div class="replyto">\u041e\u0442\u0432\u0435\u0442 '+esc(rt.n)+'<button data-act="cmReplyX" data-uid="'+esc(uid)+'" aria-label="\u041e\u0442\u043c\u0435\u043d\u0438\u0442\u044c \u043e\u0442\u0432\u0435\u0442">'+ic('close')+'</button></div>':'')+'</div><div style="padding:8px 14px 12px;display:flex;gap:8px;align-items:flex-end"><textarea class="inp" id="cm-'+esc(uid)+'-in" maxlength="200" rows="1" placeholder="'+(rt?'\u0412\u0430\u0448 \u043e\u0442\u0432\u0435\u0442':'\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439')+'" style="min-height:44px;height:44px;resize:none;padding-top:11px" data-on="cmLen"></textarea><button class="btn md blue" data-act="cmSend" data-uid="'+esc(uid)+'" style="height:44px">\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c</button></div>')+
    (roots.length?roots.map(c=>cmtHTML(c,uid,false)+((reps[c.id]||[]).sort((a,b)=>a.t-b.t).map(r=>cmtHTML(r,uid,true)).join(''))).join(''):'<div class="cmt"><div class="body muted" style="font-size:15px">\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0435\u0432 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442</div></div>')+'</div>'+
    '<p class="note">\u0414\u043e 200 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432, \u043d\u0435 \u0447\u0430\u0449\u0435 \u0440\u0430\u0437\u0430 \u0432 20 \u0441\u0435\u043a\u0443\u043d\u0434. \u041c\u0430\u0442 \u0438 \u0441\u0441\u044b\u043b\u043a\u0438 \u043d\u0435 \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430\u044e\u0442\u0441\u044f. \u0423 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u044f \u0441\u0432\u043e\u0439 \u043d\u043e\u043c\u0435\u0440 C00000000 \u2014 \u043f\u043e \u043d\u0435\u043c\u0443 \u0435\u0433\u043e \u043b\u0435\u0433\u043a\u043e \u043d\u0430\u0439\u0442\u0438.</p>';
}
ON.cmLen=el=>{el.style.height='44px';el.style.height=Math.min(140,el.scrollHeight)+'px'};
ACT.cmReply=el=>{const uid=el.dataset.uid;Wall.reply[uid]={id:el.dataset.id,n:el.dataset.n};
  if(!$('cm-'+uid+'-in')){Sheet.close();if(uid===Net.me.uid){Tabs.go('account');setTimeout(()=>{reloadWall(uid);setTimeout(()=>{const i=$('cm-'+uid+'-in');if(i){i.focus();i.scrollIntoView({block:'center'})}},400)},200)}else ACT.profile({dataset:{uid}});return}
  reloadWall(uid);setTimeout(()=>{const i=$('cm-'+uid+'-in');if(i){i.focus();i.scrollIntoView({block:'center',behavior:'smooth'})}},250)};
ACT.cmReplyX=el=>{delete Wall.reply[el.dataset.uid];reloadWall(el.dataset.uid)};
ACT.cmCopy=async el=>{await copyText('C'+pad8(el.dataset.n));toast('ID \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u044f \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d')};
ACT.cmSend=el=>{
  const uid=el.dataset.uid;const ta=$('cm-'+uid+'-in');const txt=(ta&&ta.value||'').trim();
  const chk=L.checkComment(txt);if(!chk.ok){toast(chk.err,'err');Haptic.err();return}
  const rt=Wall.reply[uid];
  run('comment',{wall:uid,text:txt,parent:rt?rt.id:''},{btn:el,quiet:true,ok:()=>{ta.value='';delete Wall.reply[uid];toast(rt?'\u041e\u0442\u0432\u0435\u0442 \u043e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d':'\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439 \u043e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d');reloadWall(uid)}});
};
ACT.cmDel=el=>confirmSheet('\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439?','\u041e\u0442\u0432\u0435\u0442\u044b \u043d\u0430 \u043d\u0435\u0433\u043e \u0442\u043e\u0436\u0435 \u0443\u0434\u0430\u043b\u044f\u0442\u0441\u044f.','\u0423\u0434\u0430\u043b\u0438\u0442\u044c',()=>run(Net.me.role&&el.dataset.uid!==Net.me.uid?'adm.cdel':'commentDel',{id:el.dataset.id},{quiet:true,ok:()=>{toast('\u0423\u0434\u0430\u043b\u0435\u043d\u043e');reloadWall(el.dataset.uid)}}),true);
ACT.cmRep=el=>confirmSheet('\u041f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c\u0441\u044f?','\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439 \u0438 \u0443\u0434\u0430\u043b\u0438\u0442 \u0435\u0433\u043e, \u0435\u0441\u043b\u0438 \u043e\u043d \u043d\u0430\u0440\u0443\u0448\u0430\u0435\u0442 \u043f\u0440\u0430\u0432\u0438\u043b\u0430.','\u041f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c\u0441\u044f',()=>run('report',{id:el.dataset.id}),true);
function reloadWall(uid){if(uid===Net.me.uid&&Tabs.cur==='account'&&!Page.stack.length)loadWall(uid,$('acc-wall'));if(Prof.cur===uid)Prof.reload()}
ACT.myWall=()=>ACT.profile({dataset:{uid:Net.me.uid}});

/* ---------- \u043c\u043e\u0438 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438 \u0438 \u043f\u043e\u0438\u0441\u043a \u043f\u043e ID ---------- */
let myCm=null;
ACT.myComments=()=>{myCm=null;Page.push('mycm','\u041c\u043e\u0438 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438',renderMyCm);commentsBy(Net.me.uid).then(l=>{myCm=l;if(Page.is('mycm'))Page.renderTop()}).catch(()=>{myCm=[];Page.renderTop()})};
function renderMyCm(el){
  if(!myCm){el.innerHTML='<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>';return}
  el.innerHTML='<p class="lead">\u0412\u0441\u0435 \u0432\u0430\u0448\u0438 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438 \u2014 \u043d\u0430 \u0441\u0432\u043e\u0435\u0439 \u0441\u0442\u0435\u043d\u0435 \u0438 \u0432 \u0447\u0443\u0436\u0438\u0445 \u043f\u0440\u043e\u0444\u0438\u043b\u044f\u0445.</p>'+(myCm.length?'<div class="rows">'+myCm.map(c=>'<button class="row" data-act="profile" data-uid="'+esc(c.wall)+'" data-c="'+esc(c.id)+'" style="align-items:flex-start"><div class="mid"><div class="ss" style="color:var(--text);white-space:normal;margin:0;font-size:15px">'+(c.reply_to?'<span class="muted">'+esc(c.reply_to)+', </span>':'')+esc(c.text)+'</div><div class="ey" style="margin-top:6px">'+(c.wall===Net.me.uid?'\u041d\u0430 \u0432\u0430\u0448\u0435\u0439 \u0441\u0442\u0435\u043d\u0435':'\u0412 \u0447\u0443\u0436\u043e\u043c \u043f\u0440\u043e\u0444\u0438\u043b\u0435')+' \u00b7 '+ago(c.t)+' \u00b7 C'+pad8(c.num)+'</div></div>'+ic('chev','chev')+'</button>').join('')+'</div>':'<div class="empty">\u0412\u044b \u0435\u0449\u0451 \u043d\u0435 \u043f\u0438\u0441\u0430\u043b\u0438 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0435\u0432</div>');
}
ACT.findId=()=>{
  Sheet.open({title:'\u041d\u0430\u0439\u0442\u0438 \u043f\u043e ID',lead:'\u0418\u0433\u0440\u043e\u043a \u2014 8 \u0446\u0438\u0444\u0440, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 00000001. \u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439 \u2014 \u0441 \u0431\u0443\u043a\u0432\u043e\u0439 C, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 C00000012.',body:'<div class="field"><input class="inp num" id="fid" placeholder="00000001 \u0438\u043b\u0438 C00000012" autocomplete="off" autocapitalize="characters"></div><div class="foot"><button class="btn pri wide" data-act="findGo">\u041d\u0430\u0439\u0442\u0438</button></div><div id="fid-res"></div>'});
  setTimeout(()=>{const i=$('fid');if(i)i.focus()},300);
};
ACT.findGo=async el=>{
  const q=String($('fid').value||'').trim().toUpperCase().replace(/\s/g,'');const box=$('fid-res');
  try{
    el.classList.add('busy');
    if(/^[C\u0421]\d{1,9}$/.test(q)){
      const c=await commentByNum(+q.slice(1));if(!c){box.innerHTML='<div class="empty">\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439 \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d</div>';return}
      box.innerHTML='<div class="sec" style="font-size:18px">\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439 C'+pad8(c.num)+'</div><div class="card">'+cmtHTML(c,c.wall,false)+'</div><div class="foot"><button class="btn wide" data-act="profile" data-uid="'+esc(c.wall)+'">\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0441\u0442\u0435\u043d\u0443</button></div>';hydrateAvas(box);
    }else if(/^\d{1,9}$/.test(q)){
      const p=await profileByNum(+q);if(!p){box.innerHTML='<div class="empty">\u0418\u0433\u0440\u043e\u043a \u0441 \u0442\u0430\u043a\u0438\u043c ID \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d</div>';return}
      ACT.profile({dataset:{uid:p.uid}});
    }else box.innerHTML='<div class="empty">\u0412\u0432\u0435\u0434\u0438\u0442\u0435 8 \u0446\u0438\u0444\u0440 \u0438\u043b\u0438 C \u0438 \u0446\u0438\u0444\u0440\u044b</div>';
  }catch(e){box.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}
  finally{el.classList.remove('busy')}
};

/* ---------- \u043f\u0440\u043e\u0444\u0438\u043b\u044c \u0438\u0433\u0440\u043e\u043a\u0430 ---------- */
const Prof={cur:null,data:null,tab:'wall',theirs:null,reload(){if(Page.is('profile'))loadProfile(Prof.cur)}};
ACT.profile=el=>{
  const uid=el.dataset.uid;if(!uid)return;Sheet.close();
  Prof.cur=uid;Prof.data=null;Prof.tab='wall';Prof.theirs=null;
  Page.push('profile','\u041f\u0440\u043e\u0444\u0438\u043b\u044c',renderProfile,{noTitle:true,onClose:()=>{Prof.cur=null}});
  loadProfile(uid);
};
async function loadProfile(uid){try{Prof.data=await pubProfile(uid);if(Prof.cur===uid&&Page.is('profile'))Page.renderTop()}catch(e){toast(e.message,'err')}}
function renderProfile(el){
  const d=Prof.data;if(!d){el.innerHTML='<div class="empty" style="margin-top:40px">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c \u043f\u0440\u043e\u0444\u0438\u043b\u044c\u2026</div>';return}
  const p=d.p;const veh=p.veh;const own=p.uid===Net.me.uid;const show=Array.isArray(p.show)?p.show:[];
  const pst=Array.isArray(p.styles)?p.styles:[];const hasS=k=>own?L.hasLook(S,k):pst.includes(k);
  const gvCls='garage-view'+(hasS('garage')?' bl-garage':'')+(hasS('effect')?' bl-effect':'');
  const pfCls=hasS('frame')?' class="bl-frame"':'';
  el.innerHTML='<div class="prof'+(hasS('profile')?' bl-profile':'')+'">'+avaHTML(p.uid,p.nick,'lg',p.ava)+'<div class="nick'+(hasS('nick')?' bl-nick':'')+'">'+esc(p.nick)+admBadge(p.role)+'</div><button class="idline num" data-act="copyId" data-n="'+p.num+'">ID '+idStr(p.num)+' '+ic('copy')+'</button><div class="bdg">'+badgesFor(p)+'</div><div class="muted" style="font-size:13px">\u0412 \u0438\u0433\u0440\u0435 \u0441 '+dateRu(Number(p.created))+'</div></div>'+
    '<div class="stats3" style="margin-top:16px"><div class="stat"><b>'+p.lvl+'</b><span>\u0443\u0440\u043e\u0432\u0435\u043d\u044c</span></div><div class="stat"><b>'+(p.worth==null?'\u0441\u043a\u0440\u044b\u0442\u043e':shortN(Number(p.worth)))+'</b><span>\u0433\u0430\u0440\u0430\u0436 \u0432 \u043c\u043e\u043d\u0435\u0442\u0430\u0445</span></div><div class="stat"><b>'+fmtN(p.xp)+'</b><span>\u043e\u043f\u044b\u0442</span></div></div>'+
    (show.length?'<div class="sec">\u0412\u0438\u0442\u0440\u0438\u043d\u0430</div>'+showcaseHTML(show,false):'')+
    (p.best?'<div class="sec">\u041b\u0443\u0447\u0448\u0438\u0439 \u043d\u043e\u043c\u0435\u0440</div><button class="card p" data-act="pinsp" style="display:block;width:calc(100% - 2*var(--g))"><div'+(hasS('frame')?' class="bl-frame"':'')+' style="max-width:320px;margin:0 auto">'+plateHTML(p.best)+'</div><div style="display:flex;justify-content:center;gap:6px;margin-top:10px;flex-wrap:wrap">'+itemMeta(p.best)+'</div></button>':'')+
    (veh&&veh.car?'<div class="sec">\u0413\u0430\u0440\u0430\u0436</div><div class="grid2"><div class="'+gvCls+'" style="margin:0;height:150px"><canvas id="pv-car"></canvas>'+(veh.plates&&veh.plates.car?'<span'+pfCls+' style="position:absolute;left:8px;bottom:8px;width:84px">'+plateHTML(veh.plates.car)+'</span>':'')+'</div><div class="'+gvCls+'" style="margin:0;height:150px"><canvas id="pv-bike"></canvas>'+(veh.plates&&veh.plates.bike?'<span'+pfCls+' style="position:absolute;left:8px;bottom:8px;width:84px">'+plateHTML(veh.plates.bike)+'</span>':'')+'</div></div>':'')+
    '<div class="pad" style="margin-top:22px"><div class="segbox"><button class="'+(Prof.tab==='wall'?'on':'')+'" data-act="profTab" data-t="wall">\u0421\u0442\u0435\u043d\u0430</button><button class="'+(Prof.tab==='theirs'?'on':'')+'" data-act="profTab" data-t="theirs">\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438 \u0438\u0433\u0440\u043e\u043a\u0430</button></div></div><div style="height:12px"></div>'+
    (Prof.tab==='wall'?wallHTML(p.uid,d.comments):theirsHTML())+
    (Net.me.role&&!own?'<div class="sec">\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f</div><div class="group">'+
      '<button class="li" data-act="admMuteP" data-uid="'+esc(p.uid)+'" data-n="'+esc(p.nick)+'"><span class="lic" style="background:var(--orange)">'+ic('clock')+'</span><span class="lt">\u041e\u0433\u0440\u0430\u043d\u0438\u0447\u0438\u0442\u044c</span></button>'+
      '<button class="li" data-act="admBanP" data-uid="'+esc(p.uid)+'" data-on="'+(p.banned?0:1)+'"><span class="lic" style="background:var(--red)">'+ic('lock')+'</span><span class="lt">'+(p.banned?'\u0420\u0430\u0437\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c':'\u0417\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442')+'</span></button>'+
      (p.ava?'<button class="li" data-act="admAvaP" data-uid="'+esc(p.uid)+'"><span class="lic" style="background:var(--orange)">'+ic('trash')+'</span><span class="lt">\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0430\u0432\u0430\u0442\u0430\u0440</span></button>':'')+
      '<button class="li" data-act="admGiftP" data-uid="'+esc(String(p.num||p.uid))+'"><span class="lic" style="background:var(--green)">'+ic('gift')+'</span><span class="lt">\u041f\u043e\u0434\u0430\u0440\u043e\u043a</span></button></div>':'');
  hydrateAvas(el);
  requestAnimationFrame(()=>{
    if(!veh)return;const mk=k=>{const v=veh[k];if(!v)return null;return Object.assign({},v,{st:(veh.st&&veh.st[k])||[]})};
    const a=$('pv-car'),b=$('pv-bike');if(a&&veh.car)Draw.preview(a,'car',mk('car'),{k:.8});if(b&&veh.bike)Draw.preview(b,'bike',mk('bike'),{k:.76});
  });
}
function theirsHTML(){
  if(!Prof.theirs)return'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>';
  return Prof.theirs.length?'<div class="rows">'+Prof.theirs.map(c=>'<button class="row" data-act="profile" data-uid="'+esc(c.wall)+'" style="align-items:flex-start"><div class="mid"><div class="ss" style="color:var(--text);white-space:normal;margin:0;font-size:15px">'+(c.reply_to?'<span class="muted">'+esc(c.reply_to)+', </span>':'')+esc(c.text)+'</div><div class="ey" style="margin-top:6px">'+ago(c.t)+' \u00b7 C'+pad8(c.num)+'</div></div></button>').join('')+'</div>':'<div class="empty">\u0418\u0433\u0440\u043e\u043a \u0435\u0449\u0451 \u043d\u0435 \u043f\u0438\u0441\u0430\u043b \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0435\u0432</div>';
}
ACT.profTab=el=>{Prof.tab=el.dataset.t;if(Prof.tab==='theirs'&&!Prof.theirs){commentsBy(Prof.cur).then(l=>{Prof.theirs=l;Page.renderTop()}).catch(()=>{Prof.theirs=[];Page.renderTop()})}Page.renderTop()};
ACT.copyId=async el=>{await copyText(pad8(el.dataset.n));toast('ID \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d')};
ACT.pinsp=()=>{const p=Prof.data&&Prof.data.p;if(p&&p.best)inspect(Object.assign({},p.best),{title:plateText(p.best.pl)})};
ACT.pubInsp=el=>{const p=Prof.data&&Prof.data.p;const it=p&&p.show&&p.show[+el.dataset.i];if(it)inspect(Object.assign({},it),{title:plateText(it.pl)})};

/* ---------- \u0440\u0435\u0444\u0435\u0440\u0430\u043b\u044b ---------- */
function refLink(){const bot=Net.cfg.bot;if(!bot)return'';return'https://t.me/'+bot+'/'+(Net.cfg.app||'play')+'?startapp=r_'+Net.me.uid}
ACT.referral=()=>{Page.push('ref','\u0414\u0440\u0443\u0437\u044c\u044f',renderRef);loadRefInfo()};
let refInfo=null;
async function loadRefInfo(){try{const r=await act('refInfo');refInfo=r.refs;if(Page.is('ref'))Page.renderTop()}catch(e){}}
function renderRef(el){
  const link=refLink();const t=L.plusTier(S.don);const prem=L.isPrem(S,now());
  const myM=L.refCoinsFor(prem),myB=L.refBlatFor(S.don),frM=L.invCoinsFor(prem),frB=L.invBlatFor(S.don),cap=L.refCapFor(S.don);
  const myTxt=fmt(myM)+(myB?' \u0438 '+fmtN(myB)+' \u0431\u043b\u0430\u0442\u0430':''),frTxt=fmt(frM)+(frB?' \u0438 '+fmtN(frB)+' \u0431\u043b\u0430\u0442\u0430':'');
  const ri=refInfo||{all:0,active:0,paid:0,queued:0,week:0,cap,last:[]};
  el.innerHTML='<div class="hero g-orange" style="background:var(--gc);min-height:180px"><p style="margin:0;color:var(--tint)">'+(t>=0?'\u0421\u0442\u0430\u0442\u0443\u0441 Plus \u00b7 '+L.PLUS[t].n:'\u0411\u0435\u0437 Plus')+(prem?' + Premium':'')+'</p><h3 class="num">\u0412\u0430\u043c '+myTxt+'<br>\u0414\u0440\u0443\u0433\u0443 '+frTxt+'</h3><p>\u0437\u0430 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u043f\u0440\u0438\u0433\u043b\u0430\u0448\u0451\u043d\u043d\u043e\u0433\u043e</p></div>'+
    '<div class="card p" style="margin-top:12px"><div style="font:600 16px var(--f-ui);margin-bottom:6px">\u0423\u0441\u043b\u043e\u0432\u0438\u044f \u0434\u043b\u044f \u043e\u0431\u043e\u0438\u0445</div><div class="muted" style="font-size:14px;line-height:1.45">1. \u0414\u0440\u0443\u0433 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442 \u0438\u0433\u0440\u0443 \u043f\u043e \u0432\u0430\u0448\u0435\u0439 \u0441\u0441\u044b\u043b\u043a\u0435.<br>2. \u0414\u0440\u0443\u0433 \u0434\u043e\u0445\u043e\u0434\u0438\u0442 \u0434\u043e '+L.REF_LVL+' \u0443\u0440\u043e\u0432\u043d\u044f \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430 (\u043a\u0435\u0439\u0441\u044b, \u0437\u0430\u0434\u0430\u043d\u0438\u044f, \u043c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b).<br>3. \u0412\u044b \u043f\u043e\u043b\u0443\u0447\u0430\u0435\u0442\u0435 '+myTxt+', \u0434\u0440\u0443\u0433 \u2014 '+frTxt+' \u0447\u0430\u0441\u0442\u044f\u043c\u0438 \u0437\u0430 '+L.INV_DAYS+' \u0434\u043d\u0435\u0439.<br>\u0412 \u043d\u0435\u0434\u0435\u043b\u044e \u043e\u043f\u043b\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0434\u043e '+cap+' \u0434\u0440\u0443\u0437\u0435\u0439. \u041e\u0441\u0442\u0430\u043b\u044c\u043d\u044b\u0435 \u043f\u0435\u0440\u0435\u043d\u043e\u0441\u044f\u0442\u0441\u044f \u043d\u0430 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0435 \u043d\u0435\u0434\u0435\u043b\u0438, \u043d\u043e \u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u0437\u0430 \u043a\u0430\u0436\u0434\u0443\u044e \u043d\u0435\u0434\u0435\u043b\u044e \u043f\u0435\u0440\u0435\u043d\u043e\u0441\u0430 \u0434\u0435\u043b\u0438\u0442\u0441\u044f \u043d\u0430 2. \u0411\u043e\u043d\u0443\u0441 \u0434\u0440\u0443\u0433\u0430 \u043e\u0442 \u043b\u0438\u043c\u0438\u0442\u0430 \u043d\u0435 \u0437\u0430\u0432\u0438\u0441\u0438\u0442.</div></div>'+
    '<div class="card p" style="margin-top:12px;display:grid;gap:10px">'+(link?'<div class="inp num" style="display:flex;align-items:center;font-size:14px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;height:44px">'+esc(link)+'</div><div class="rowf"><button class="btn md" data-act="copyRef">'+ic('copy')+'\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c</button><button class="btn md pri" data-act="shareRef">'+ic('share')+'\u041f\u043e\u0434\u0435\u043b\u0438\u0442\u044c\u0441\u044f</button></div>':'<div class="muted">\u0421\u0441\u044b\u043b\u043a\u0430 \u043f\u043e\u044f\u0432\u0438\u0442\u0441\u044f, \u043a\u043e\u0433\u0434\u0430 \u0432\u043b\u0430\u0434\u0435\u043b\u0435\u0446 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442 \u0431\u043e\u0442\u0430 \u0432 \u0430\u0434\u043c\u0438\u043d\u043a\u0435.</div>')+'</div>'+
    (S.hint.ref<now()&&t<0?'<div class="row" style="margin:12px var(--g) 0;width:auto;background:rgba(255,200,61,.14)"><div class="mid"><div class="tt" style="font-size:16px;white-space:normal">\u0421 Plus \u043a \u043c\u043e\u043d\u0435\u0442\u0430\u043c \u0434\u043e\u0431\u0430\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u0431\u043b\u0430\u0442</div><div class="ss" style="white-space:normal">Plus \u043f\u043e\u043b\u0443\u0447\u0430\u0435\u0442 \u043a\u0430\u0436\u0434\u044b\u0439, \u043a\u0442\u043e \u0445\u043e\u0442\u044c \u0440\u0430\u0437 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u0430\u043b \u0438\u0433\u0440\u0443</div></div><button class="iconbtn" data-act="refHintX" aria-label="\u0421\u043a\u0440\u044b\u0442\u044c \u043d\u0430 \u043d\u0435\u0434\u0435\u043b\u044e">'+ic('close')+'</button></div>':'')+
    '<div class="stats3" style="margin-top:12px"><div class="stat"><b>'+ri.all+'</b><span>\u043f\u0440\u0438\u0448\u043b\u0438</span></div><div class="stat"><b>'+ri.active+'</b><span>\u0434\u043e\u0448\u043b\u0438 \u0434\u043e '+L.REF_LVL+' \u0443\u0440.</span></div><div class="stat"><b>'+ri.week+' / '+ri.cap+'</b><span>\u043d\u0430 \u044d\u0442\u043e\u0439 \u043d\u0435\u0434\u0435\u043b\u0435</span></div></div>'+
    (ri.queued?'<p class="note">'+ri.queued+' '+plural(ri.queued,'\u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u0436\u0434\u0451\u0442','\u043d\u0430\u0433\u0440\u0430\u0434\u044b \u0436\u0434\u0443\u0442','\u043d\u0430\u0433\u0440\u0430\u0434 \u0436\u0434\u0443\u0442')+' \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0445 \u043d\u0435\u0434\u0435\u043b\u044c.</p>':'')+
    '<div class="sec">\u0421\u043a\u043e\u043b\u044c\u043a\u043e \u0434\u0430\u044e\u0442</div><div class="rtab"><div class="rh"><span>\u0421\u0442\u0430\u0442\u0443\u0441</span><span>\u0412\u0430\u043c</span><span>\u0414\u0440\u0443\u0433\u0443</span><span>\u0412 \u043d\u0435\u0434\u0435\u043b\u044e</span></div>'+L.STATUS_N.map((n,i)=>{const rb=Math.floor((L.REF_REW[i]-L.REF_REW[0])/200),ib=Math.floor((L.INV_REW[i]-L.INV_REW[0])/200);return'<div class="rr'+(i===t+1?' me':'')+'"><span>'+n+(i===t+1?' <small>(\u0432\u044b)</small>':'')+'</span><b class="num">'+shortN(L.REF_REW[0])+(rb?'<small style="display:block;color:var(--purple)">+'+fmtN(rb)+' \u0431\u043b.</small>':'')+'</b><b class="num">'+shortN(L.INV_REW[0])+(ib?'<small style="display:block;color:var(--purple)">+'+fmtN(ib)+' \u0431\u043b.</small>':'')+'</b><b class="num">\u0434\u043e '+L.REF_CAP[i]+'</b></div>'}).join('')+'<div class="rr"><span>Premium \u0441\u0432\u0435\u0440\u0445\u0443</span><b class="num">+'+shortN(L.REF_PREM)+'</b><b class="num">+'+shortN(L.INV_PREM)+'</b><b></b></div></div><p class="note">\u0411\u0430\u0437\u043e\u0432\u0430\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u0438 \u043d\u0430\u0434\u0431\u0430\u0432\u043a\u0430 Premium \u043f\u0440\u0438\u0445\u043e\u0434\u044f\u0442 \u0432 \u043c\u043e\u043d\u0435\u0442\u0430\u0445, \u0431\u043e\u043d\u0443\u0441 Plus \u2014 \u0432 \u0431\u043b\u0430\u0442\u0435. \u0411\u043e\u043d\u0443\u0441 \u0434\u0440\u0443\u0433\u0430 \u0432\u044b\u0434\u0430\u0451\u0442\u0441\u044f \u0440\u0430\u0432\u043d\u044b\u043c\u0438 \u0447\u0430\u0441\u0442\u044f\u043c\u0438 \u0437\u0430 '+L.INV_DAYS+' \u0434\u043d\u0435\u0439.</p>'+
    (ri.last.length?'<div class="sec">\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435</div><div class="group">'+ri.last.map(r=>'<div class="li noic"><span class="lt">'+esc(r.nick)+'</span><span class="lv">'+(r.state==='paid'?'\u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0430':r.state==='ready'?(r.dw?'\u043f\u0435\u0440\u0435\u043d\u043e\u0441 \u043d\u0430 '+r.dw+' \u043d\u0435\u0434.':'\u043d\u0430\u0433\u0440\u0430\u0434\u0430 \u0432 \u043f\u0443\u0442\u0438'):'\u0435\u0449\u0451 \u043d\u0435 '+L.REF_LVL+' \u0443\u0440\u043e\u0432\u0435\u043d\u044c')+'</span></div>').join('')+'</div>':'');
}
ACT.copyRef=async()=>{const l=refLink();if(!l)return;await copyText(l);toast('\u0421\u0441\u044b\u043b\u043a\u0430 \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0430');Haptic.ok();if(S.hint.ref<now()&&L.plusTier(S.don)<0)setTimeout(()=>toast('\u041f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0430: \u0441\u043e \u0441\u0442\u0430\u0442\u0443\u0441\u043e\u043c Plus \u0437\u0430 \u0434\u0440\u0443\u0437\u0435\u0439 \u043d\u0430\u0447\u0438\u0441\u043b\u044f\u0435\u0442\u0441\u044f \u0435\u0449\u0451 \u0438 \u0431\u043b\u0430\u0442'),900)};
ACT.shareRef=el=>{
  const l=refLink();if(!l){toast('\u0421\u0441\u044b\u043b\u043a\u0430 \u043f\u043e\u044f\u0432\u0438\u0442\u0441\u044f \u043f\u043e\u0441\u043b\u0435 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f \u0431\u043e\u0442\u0430');return}
  if(el&&el.dataset&&el.dataset.src==='drop')run('hint',{k:'share'},{quiet:true});
  const fb=L.invBlatFor(S.don);
  const text='\u0412\u044b\u0431\u0438\u0432\u0430\u044e \u043d\u043e\u043c\u0435\u0440\u0430 \u0432 Telegram. \u0417\u0430\u043b\u0435\u0442\u0430\u0439 \u2014 \u043f\u043e \u043c\u043e\u0435\u0439 \u0441\u0441\u044b\u043b\u043a\u0435 \u0434\u0430\u0434\u0443\u0442 '+fmt(L.invCoinsFor(L.isPrem(S,now())))+(fb?' \u0438 '+fmtN(fb)+' \u0431\u043b\u0430\u0442\u0430':'')+'!';
  openLink('https://t.me/share/url?url='+encodeURIComponent(l)+'&text='+encodeURIComponent(text));
};
ACT.refHintX=()=>{run('hint',{k:'ref'},{quiet:true});Page.renderTop()};

/* ---------- \u043c\u0435\u0434\u0438\u0430 ---------- */
let mediaInfo=null;
ACT.media=()=>{mediaInfo=null;Page.push('media','\u041c\u0435\u0434\u0438\u0430',renderMedia);act('mediaInfo').then(r=>{mediaInfo=r;if(Page.is('media'))Page.renderTop()}).catch(e=>toast(e.message,'err'))};
function renderMedia(el){
  if(!mediaInfo){el.innerHTML='<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>';return}
  const m=mediaInfo.media;
  if(!m||m.status==='rejected'){
    el.innerHTML='<p class="lead">\u0414\u043b\u044f \u0431\u043b\u043e\u0433\u0435\u0440\u043e\u0432 \u0438 \u0430\u0432\u0442\u043e\u0440\u043e\u0432 \u043a\u0430\u043d\u0430\u043b\u043e\u0432. \u041f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 \u0441\u0432\u043e\u0439 \u043a\u043e\u0434 \u0430\u0432\u0442\u043e\u0440\u0430: \u0438\u0433\u0440\u043e\u043a\u0438, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u0435\u0433\u043e \u0443\u043a\u0430\u0436\u0443\u0442, \u043f\u043e\u043b\u0443\u0447\u0430\u044e\u0442 +5% \u043c\u043e\u043d\u0435\u0442\u0430\u043c\u0438 \u043a \u043f\u043e\u043a\u0443\u043f\u043a\u0430\u043c, \u0430 \u0432\u0430\u043c \u0438\u0434\u0451\u0442 10% \u043e\u0442 \u0441\u0443\u043c\u043c\u044b \u0438\u0445 \u043f\u043e\u043a\u0443\u043f\u043e\u043a \u0432 \u043c\u043e\u043d\u0435\u0442\u0430\u0445.</p>'+
      (m&&m.status==='rejected'?'<div class="netbar">\u041f\u0440\u043e\u0448\u043b\u0430\u044f \u0437\u0430\u044f\u0432\u043a\u0430 \u043e\u0442\u043a\u043b\u043e\u043d\u0435\u043d\u0430. \u041c\u043e\u0436\u043d\u043e \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0441\u043d\u043e\u0432\u0430.</div>':'')+
      '<div class="field" style="margin-top:12px"><label>\u0421\u0441\u044b\u043b\u043a\u0430 \u043d\u0430 \u043a\u0430\u043d\u0430\u043b</label><input class="inp" id="md-ch" placeholder="https://t.me/\u0432\u0430\u0448_\u043a\u0430\u043d\u0430\u043b"></div><div class="field"><label>\u0416\u0435\u043b\u0430\u0435\u043c\u044b\u0439 \u043a\u043e\u0434 (\u043b\u0430\u0442\u0438\u043d\u0438\u0446\u0430 \u0438\u043b\u0438 \u043a\u0438\u0440\u0438\u043b\u043b\u0438\u0446\u0430)</label><input class="inp" id="md-code" maxlength="16" placeholder="\u041d\u0430\u043f\u0440\u0438\u043c\u0435\u0440, NOMERA"></div>'+
      '<div class="pad"><button class="btn pri wide" data-act="mediaApply">\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0437\u0430\u044f\u0432\u043a\u0443</button></div><p class="note">\u0417\u0430\u044f\u0432\u043a\u0443 \u043e\u0434\u043e\u0431\u0440\u044f\u0435\u0442 \u0432\u043b\u0430\u0434\u0435\u043b\u0435\u0446, \u0430 \u043f\u043e\u0441\u043b\u0435 20 \u0430\u043a\u0442\u0438\u0432\u043d\u044b\u0445 \u043f\u0440\u0438\u0433\u043b\u0430\u0448\u0451\u043d\u043d\u044b\u0445 \u2014 \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438.</p>';
    return;
  }
  if(m.status==='pending'){el.innerHTML='<div class="empty">'+ic('clock')+'\u0417\u0430\u044f\u0432\u043a\u0430 \u043d\u0430 \u0440\u0430\u0441\u0441\u043c\u043e\u0442\u0440\u0435\u043d\u0438\u0438<span class="num">\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0445 \u043f\u0440\u0438\u0433\u043b\u0430\u0448\u0451\u043d\u043d\u044b\u0445: '+m.active+' \u0438\u0437 20</span></div>';return}
  el.innerHTML='<div class="hero g-red" style="background:var(--gc);min-height:160px"><p style="margin:0;color:var(--tint)">\u0412\u0430\u0448 \u043a\u043e\u0434 \u0430\u0432\u0442\u043e\u0440\u0430</p><h3 style="font-size:34px">'+esc(m.code)+'</h3><p>\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 7 \u0434\u043d\u0435\u0439 \u043f\u043e\u0441\u043b\u0435 \u0432\u0432\u043e\u0434\u0430. \u0421\u0432\u043e\u0439 \u043a\u043e\u0434 \u0443\u043a\u0430\u0437\u0430\u0442\u044c \u043d\u0435\u043b\u044c\u0437\u044f.</p></div>'+
    '<div class="stats3" style="margin-top:12px"><div class="stat"><b>'+m.invites+'</b><span>\u043f\u043e \u0441\u0441\u044b\u043b\u043a\u0435</span></div><div class="stat"><b>'+m.active+'</b><span>\u0430\u043a\u0442\u0438\u0432\u043d\u044b\u0435</span></div><div class="stat"><b>'+m.buys+'</b><span>\u043f\u043e\u043a\u0443\u043f\u043e\u043a</span></div></div>'+
    '<div class="card p" style="margin-top:12px;display:flex;align-items:center;gap:12px"><div style="flex:1"><div class="muted" style="font-size:13px">\u041d\u0430\u0447\u0438\u0441\u043b\u0435\u043d\u043e</div><div style="font:700 26px var(--f-ui)" class="num">'+COIN(m.earned)+'</div><div class="muted" style="font-size:13px">\u0412\u0441\u0435\u0433\u043e \u0437\u0430\u0440\u0430\u0431\u043e\u0442\u0430\u043d\u043e '+fmt(m.total)+'</div></div><button class="btn md pri'+(m.earned>0?'':' off')+'" data-act="mediaClaim">\u0417\u0430\u0431\u0440\u0430\u0442\u044c \u043d\u0430 \u0431\u0430\u043b\u0430\u043d\u0441</button></div>'+
    '<div class="pad" style="margin-top:12px;display:grid;gap:10px"><button class="btn md" data-act="copyCode" data-c="'+esc(m.code)+'">'+ic('copy')+'\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043a\u043e\u0434</button><button class="btn md" data-act="copyRef">'+ic('copy')+'\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0441\u0441\u044b\u043b\u043a\u0443</button></div>';
}
ACT.mediaApply=el=>run('mediaApply',{channel:$('md-ch').value,code:$('md-code').value},{btn:el,ok:()=>ACT.back()});
ACT.mediaClaim=el=>run('mediaClaim',{},{btn:el,ok:()=>{Snd.coin();act('mediaInfo').then(r=>{mediaInfo=r;Page.renderTop()})}});
ACT.copyCode=async el=>{await copyText(el.dataset.c);toast('\u041a\u043e\u0434 \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d')};

/* ---------- \u043f\u0440\u043e\u043c\u043e\u043a\u043e\u0434 \u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0438 ---------- */
ACT.promo=()=>{Sheet.open({title:'\u041f\u0440\u043e\u043c\u043e\u043a\u043e\u0434',body:'<div class="field"><input class="inp" id="promo-i" placeholder="\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043a\u043e\u0434" autocapitalize="characters" autocomplete="off"></div><div class="foot"><button class="btn pri wide" data-act="promoGo">\u0410\u043a\u0442\u0438\u0432\u0438\u0440\u043e\u0432\u0430\u0442\u044c</button></div>'});setTimeout(()=>{const i=$('promo-i');if(i)i.focus()},300)};
ACT.promoGo=el=>run('redeem',{code:$('promo-i').value},{btn:el,ok:()=>{Sheet.close();Snd.win(3)}});
ACT.history=async()=>{
  Sheet.open({title:'\u041c\u043e\u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0438',body:'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>'});
  try{const r=await act('payments');Sheet.body(r.list.length?'<div class="group">'+r.list.map(x=>'<div class="li noic"><span class="lt">'+esc(productName(x.pid))+'<br><span class="muted" style="font-size:13px">'+dateRu(x.t)+(x.status==='refunded'?' \u00b7 \u0432\u043e\u0437\u0432\u0440\u0430\u0442':'')+'</span></span><span class="lv num">'+STAR(x.stars)+'</span></div>').join('')+'</div><p class="note">\u0415\u0441\u043b\u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0430 \u043d\u0435 \u043f\u0440\u0438\u0448\u043b\u0430 \u2014 \u043d\u0430\u043f\u0438\u0448\u0438\u0442\u0435 \u0432 \u00ab\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0443\u00bb, \u043e\u0442\u0432\u0435\u0442\u0438\u043c \u0432 \u0442\u0435\u0447\u0435\u043d\u0438\u0435 \u0441\u0443\u0442\u043e\u043a.</p>':'<div class="empty">\u041f\u043e\u043a\u0443\u043f\u043e\u043a \u043f\u043e\u043a\u0430 \u043d\u0435 \u0431\u044b\u043b\u043e</div>')}catch(e){Sheet.body('<div class="empty">'+esc(e.message)+'</div>')}
};

/* ---------- \u0432\u0445\u043e\u0434 \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430: Telegram + \u043a\u043b\u044e\u0447 \u0438\u043b\u0438 Face ID ---------- */
const Bio=(()=>{
  const BM=()=>TG&&TG.BiometricManager;
  let inited=false;
  function init(){return new Promise(res=>{const bm=BM();if(!bm||!tgVer('7.2'))return res(null);if(inited)return res(bm);try{bm.init(()=>{inited=true;res(bm)})}catch(e){res(null)}})}
  return{
    async available(){const bm=await init();return!!(bm&&bm.isBiometricAvailable)},
    async saved(){const bm=await init();return!!(bm&&bm.isBiometricTokenSaved)},
    async type(){const bm=await init();return bm&&bm.biometricType==='face'?'Face ID':'\u043e\u0442\u043f\u0435\u0447\u0430\u0442\u043e\u043a'},
    async save(ds){const bm=await init();if(!bm)throw new Error('\u0411\u0438\u043e\u043c\u0435\u0442\u0440\u0438\u044f \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0430');
      if(!bm.isAccessGranted){const ok=await new Promise(r=>bm.requestAccess({reason:'\u0412\u0445\u043e\u0434 \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430 \u0432 \u00ab\u0412\u044b\u0431\u0438\u0432\u0430\u043d\u0438\u0435 \u043d\u043e\u043c\u0435\u0440\u043e\u0432\u00bb'},r));if(!ok)throw new Error('\u0414\u043e\u0441\u0442\u0443\u043f \u043a \u0431\u0438\u043e\u043c\u0435\u0442\u0440\u0438\u0438 \u043d\u0435 \u0432\u044b\u0434\u0430\u043d')}
      const ok=await new Promise(r=>bm.updateBiometricToken(ds,r));if(!ok)throw new Error('\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043a\u043b\u044e\u0447 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430');lsSet('nomera21_bio','1')},
    async read(){const bm=await init();if(!bm)throw new Error('\u0411\u0438\u043e\u043c\u0435\u0442\u0440\u0438\u044f \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0430');
      return new Promise((res,rej)=>bm.authenticate({reason:'\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u0432\u0445\u043e\u0434 \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430'},(ok,tok)=>ok&&tok?res(tok):rej(new Error('\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u043d\u0435 \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u0430'))))}
  };
})();
const Owner={
  after:null,
  done(){Sheet.close();render();const f=Owner.after;Owner.after=null;if(f&&Net.me.elev)setTimeout(f,350)},
  async unlock(){
    const canBio=(await Bio.available())&&(await Bio.saved());const tp=await Bio.type();
    Sheet.open({title:'\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u0432\u0445\u043e\u0434',lead:'\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044f \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430 \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u044b 30 \u043c\u0438\u043d\u0443\u0442 \u043f\u043e\u0441\u043b\u0435 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044f.',body:
      (canBio?'<div class="foot" style="padding-top:0"><button class="btn pri wide" data-act="bioGo">'+ic('faceid')+'\u0412\u043e\u0439\u0442\u0438: '+tp+'</button></div><div class="sec" style="font-size:16px;margin-top:16px">\u0418\u043b\u0438 \u043a\u043b\u044e\u0447\u043e\u043c</div>':'')+
      '<div class="field"><input class="inp" id="own-k" type="password" autocomplete="off" placeholder="ADMIN_KEY"></div><div class="foot"><button class="btn '+(canBio?'':'pri ')+'wide" data-act="ownerGo">\u0412\u043e\u0439\u0442\u0438 \u043f\u043e \u043a\u043b\u044e\u0447\u0443</button></div>'});
  }
};
ACT.ownerLogin=()=>{if(Net.me.role==='owner'&&Net.me.elev){toast('\u0412\u044b \u0443\u0436\u0435 \u0432\u043e\u0448\u043b\u0438 \u043a\u0430\u043a \u0432\u043b\u0430\u0434\u0435\u043b\u0435\u0446');return}if(Net.me.role==='owner')return Owner.unlock();Sheet.open({title:'\u0412\u0445\u043e\u0434 \u0434\u043b\u044f \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430',lead:'\u0412\u0432\u0435\u0434\u0438\u0442\u0435 ADMIN_KEY. \u0412\u0445\u043e\u0434 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u0441 Telegram-\u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430 \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430.',body:'<div class="field"><input class="inp" id="own-k" type="password" autocomplete="off"></div><div class="foot"><button class="btn pri wide" data-act="ownerGo">\u0412\u043e\u0439\u0442\u0438</button></div>'})};
ACT.ownerGo=el=>run('admin',{key:$('own-k').value},{btn:el,ok:async r=>{
  if(r&&r.strict){Sheet.close();setTimeout(()=>Owner.unlock(),300);return}
  Owner.done();
  if(await Bio.available()&&!(await Bio.saved()))setTimeout(()=>confirmSheet('\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u044c '+'Face ID?','\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0435 \u0432\u0445\u043e\u0434\u044b \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430 \u2014 \u043f\u043e \u043b\u0438\u0446\u0443 \u0438\u043b\u0438 \u043e\u0442\u043f\u0435\u0447\u0430\u0442\u043a\u0443, \u0431\u0435\u0437 \u0432\u0432\u043e\u0434\u0430 \u043a\u043b\u044e\u0447\u0430. \u041a\u043b\u044e\u0447 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430 \u0445\u0440\u0430\u043d\u0438\u0442\u0441\u044f \u0432 \u0437\u0430\u0449\u0438\u0449\u0451\u043d\u043d\u043e\u043c \u0445\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435 Telegram.','\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u044c',bioSetup),500);
}});
async function bioSetup(){try{const r=await act('bioReg');await Bio.save(r.ds);toast('\u0413\u043e\u0442\u043e\u0432\u043e: \u0432\u0445\u043e\u0434 \u043f\u043e \u0431\u0438\u043e\u043c\u0435\u0442\u0440\u0438\u0438 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0451\u043d');Haptic.ok()}catch(e){toast(e.message,'err')}}
ACT.bioGo=async el=>{try{el.classList.add('busy');const ds=await Bio.read();await run('bioUnlock',{ds},{btn:el,ok:()=>Owner.done()})}catch(e){toast(e.message,'err')}finally{el.classList.remove('busy')}};

/* ---------- \u043f\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 ---------- */
function welcome(){
  Sheet.open({title:'\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c!',body:'<div class="rows" style="margin-top:6px">'+
    [['case','var(--orange)','\u041e\u0442\u043a\u0440\u044b\u0432\u0430\u0439\u0442\u0435 \u043a\u0435\u0439\u0441\u044b','\u041d\u043e\u043c\u0435\u0440\u0430 \u0448\u0435\u0441\u0442\u0438 \u0441\u0442\u0440\u0430\u043d: \u043c\u0430\u0442\u0435\u0440\u0438\u0430\u043b, \u0438\u0437\u043d\u043e\u0441 \u0438 \u043f\u0430\u0442\u0442\u0435\u0440\u043d \u0434\u0435\u043b\u0430\u044e\u0442 \u043a\u0430\u0436\u0434\u044b\u0439 \u0443\u043d\u0438\u043a\u0430\u043b\u044c\u043d\u044b\u043c'],['games','var(--blue)','\u0417\u0430\u0440\u0430\u0431\u0430\u0442\u044b\u0432\u0430\u0439\u0442\u0435 \u0432 \u0438\u0433\u0440\u0430\u0445','Rider \u0438 \u0421\u0442\u0430\u043d\u0442: \u043e\u0434\u043d\u043e \u043e\u0447\u043a\u043e \u2014 \u043e\u0434\u043d\u0430 \u043c\u043e\u043d\u0435\u0442\u0430, \u043f\u043b\u044e\u0441 \u043a\u043b\u044e\u0447\u0438'],['fire','var(--red)','\u0417\u0430\u0445\u043e\u0434\u0438\u0442\u0435 \u043a\u0430\u0436\u0434\u044b\u0439 \u0434\u0435\u043d\u044c','40 000 \u043c\u043e\u043d\u0435\u0442 \u0432 \u0434\u0435\u043d\u044c \u0438 \u043e\u0433\u043e\u043d\u0451\u043a: \u043a\u0430\u0436\u0434\u044b\u0435 7 \u0434\u043d\u0435\u0439 \u043f\u043e\u0434\u0440\u044f\u0434 \u2014 \u043a\u043b\u044e\u0447\u0438'],['cart','var(--green)','\u0422\u043e\u0440\u0433\u0443\u0439\u0442\u0435','\u0420\u044b\u043d\u043e\u043a \u043a\u0430\u043a \u0432 Standoff 2: \u043f\u0440\u043e\u0434\u0430\u0436\u0430, \u0437\u0430\u043f\u0440\u043e\u0441\u044b \u043d\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443 \u0438 \u0438\u0441\u0442\u043e\u0440\u0438\u044f']]
    .map(r=>'<div class="row" style="min-height:0"><span class="ico" style="background:'+r[1]+';width:44px;height:44px">'+ic(r[0])+'</span><div class="mid"><div class="tt" style="font-size:16px">'+r[2]+'</div><div class="ss" style="white-space:normal">'+r[3]+'</div></div></div>').join('')+
    '</div><div class="foot"><button class="btn pri wide" data-act="welcomeGo">\u041d\u0430\u0447\u0430\u0442\u044c \u0441 '+fmt(S.bal)+'</button></div>',onClose:()=>{if(S.welcome)run('welcome',{},{quiet:true});if(lsGet('nomera23_tour')!=='1')setTimeout(()=>Tour.start(),450)}});
}
ACT.welcomeGo=()=>Sheet.close();
/* ---------- 2.3: \u043e\u0431\u0443\u0447\u0435\u043d\u0438\u0435 \u2014 \u043f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0438 \u043f\u043e\u0432\u0435\u0440\u0445 \u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430, \u043c\u043e\u0436\u043d\u043e \u043f\u0440\u043e\u043f\u0443\u0441\u0442\u0438\u0442\u044c ---------- */
const Tour=(()=>{
  // sel \u2014 \u043e\u0434\u0438\u043d \u044d\u043b\u0435\u043c\u0435\u043d\u0442 \u0438\u043b\u0438 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e (\u043f\u043e\u0434\u0441\u0432\u0435\u0442\u043a\u0430 \u043e\u0445\u0432\u0430\u0442\u044b\u0432\u0430\u0435\u0442 \u0438\u0445 \u0432\u043c\u0435\u0441\u0442\u0435)
  const STEPS=[
    {sel:['#reel'],t:'\u041a\u0435\u0439\u0441\u044b',x:'\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043d\u0443 \u0438 \u043a\u0435\u0439\u0441, \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u041e\u0442\u043a\u0440\u044b\u0442\u044c\u00bb \u2014 \u043b\u0435\u043d\u0442\u0430 \u043e\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u0441\u044f \u043d\u0430 \u0432\u0430\u0448\u0435\u043c \u043d\u043e\u043c\u0435\u0440\u0435, \u0438 \u043e\u043d \u0441\u0440\u0430\u0437\u0443 \u043f\u043e\u043f\u0430\u0434\u0451\u0442 \u0432 \u0433\u0430\u0440\u0430\u0436.'},
    {sel:['#opener .nsel'],t:'\u041d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0441\u0440\u0430\u0437\u0443',x:'\u00d72, \u00d75, \u00d710 \u2014 \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0430\u0447\u043a\u0443 \u043a\u0435\u0439\u0441\u043e\u0432 \u043e\u0434\u043d\u0438\u043c \u043d\u0430\u0436\u0430\u0442\u0438\u0435\u043c. \u0428\u0430\u043d\u0441\u044b \u0442\u0435 \u0436\u0435, \u0430 \u0447\u0442\u043e \u0441\u0434\u0430\u0442\u044c \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0443 \u2014 \u0432\u044b\u0431\u0438\u0440\u0430\u0435\u0442\u0435 \u0441\u0430\u043c\u0438.'},
    {sel:['.w-bal','.w-blat','.w-keys'],t:'\u041c\u043e\u043d\u0435\u0442\u044b, \u0431\u043b\u0430\u0442 \u0438 \u043a\u043b\u044e\u0447\u0438',x:'\u041a\u0435\u0439\u0441\u044b \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u044e\u0442\u0441\u044f \u0437\u0430 \u043c\u043e\u043d\u0435\u0442\u044b, \u0430 \u0431\u043b\u0430\u0442 \u043d\u0443\u0436\u0435\u043d \u0434\u043b\u044f \u0440\u044b\u043d\u043a\u0430, \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u044f \u0438 \u043b\u0438\u043c\u0438\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0445 \u0441\u0435\u0440\u0438\u0439. \u041a\u043b\u044e\u0447\u0438 \u043c\u043e\u0436\u043d\u043e \u043e\u0431\u043c\u0435\u043d\u044f\u0442\u044c \u043d\u0430 \u043c\u043e\u043d\u0435\u0442\u044b (1 \u043a\u043b\u044e\u0447 = 500 \u043c\u043e\u043d\u0435\u0442).'},
    {sel:['.firechip'],t:'\u041e\u0433\u043e\u043d\u0451\u043a',x:'\u0417\u0430\u0445\u043e\u0434\u0438\u0442\u0435 \u043a\u0430\u0436\u0434\u044b\u0439 \u0434\u0435\u043d\u044c: 40 000 \u043c\u043e\u043d\u0435\u0442, \u0430 \u043a\u0430\u0436\u0434\u044b\u0435 7 \u0434\u043d\u0435\u0439 \u043f\u043e\u0434\u0440\u044f\u0434 \u2014 \u0435\u0449\u0451 5 \u043a\u043b\u044e\u0447\u0435\u0439.'},
    {sel:['#tb-games'],t:'\u0418\u0433\u0440\u044b',x:'\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b \u043f\u043b\u0430\u0442\u044f\u0442 \u043c\u043e\u043d\u0435\u0442\u0430\u043c\u0438 \u2014 \u0434\u043e 60 000 \u0437\u0430 12 \u0447\u0430\u0441\u043e\u0432. \u0421\u0435\u0440\u0434\u0435\u0447\u043a\u043e\u043c \u043e\u0442\u043c\u0435\u0442\u044c\u0442\u0435 \u043b\u044e\u0431\u0438\u043c\u044b\u0435: \u043d\u0430 \u043d\u0438\u0445 \u043b\u0438\u043c\u0438\u0442 \u0431\u043e\u043b\u044c\u0448\u0435.'},
    {sel:['#tb-games'],t:'\u0421\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430',x:'\u0412 \u00ab\u0418\u0433\u0440\u0430\u0445\u00bb \u2192 \u00ab\u0421\u0432\u043e\u044f \u043c\u0443\u0437\u044b\u043a\u0430\u00bb \u0434\u043e\u0431\u0430\u0432\u044c\u0442\u0435 \u0442\u0440\u0435\u043a\u0438: \u043f\u0435\u0440\u0435\u0448\u043b\u0438\u0442\u0435 \u0438\u0445 \u043d\u0430\u0448\u0435\u043c\u0443 \u0431\u043e\u0442\u0443 \u0438\u0437 \u043b\u044e\u0431\u043e\u0433\u043e \u0447\u0430\u0442\u0430 \u0438\u043b\u0438 \u043a\u0430\u043d\u0430\u043b\u0430. \u0421\u0432\u0435\u0440\u0445\u0443 \u043f\u043e\u044f\u0432\u0438\u0442\u0441\u044f \u043e\u0441\u0442\u0440\u043e\u0432\u043e\u043a \u0441 \u043f\u0430\u0443\u0437\u043e\u0439 \u0438 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0435\u043c. \u0427\u0442\u043e\u0431\u044b \u0432\u044b\u0437\u0432\u0430\u0442\u044c \u0435\u0433\u043e \u0441\u043d\u043e\u0432\u0430 \u2014 \u0437\u0430\u0436\u043c\u0438\u0442\u0435 \u0432\u043a\u043b\u0430\u0434\u043a\u0443 \u00ab\u0418\u0433\u0440\u044b\u00bb.'},
    {sel:['[data-act=shopSeg][data-s=market]'],t:'\u0420\u044b\u043d\u043e\u043a',x:'\u041d\u043e\u043c\u0435\u0440\u0430, \u0441\u043a\u0438\u043d\u044b \u0438 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0438 \u043c\u043e\u0436\u043d\u043e \u0441\u0434\u0430\u0442\u044c \u0441\u043a\u0443\u043f\u0449\u0438\u043a\u0443 \u0437\u0430 \u043c\u043e\u043d\u0435\u0442\u044b (70% \u043e\u0446\u0435\u043d\u043a\u0438) \u0438\u043b\u0438 \u043f\u0440\u043e\u0434\u0430\u0442\u044c \u0434\u0440\u0443\u0433\u0438\u043c \u0438\u0433\u0440\u043e\u043a\u0430\u043c \u043d\u0430 \u0440\u044b\u043d\u043a\u0435 \u0437\u0430 \u0431\u043b\u0430\u0442.'}
  ];
  let i=0,ov=null,sy=0;
  const block=e=>{if(e.cancelable)e.preventDefault()};
  function lock(){
    // \u044d\u043a\u0440\u0430\u043d \u043f\u043e\u0434 \u043e\u0431\u0443\u0447\u0435\u043d\u0438\u0435\u043c \u043d\u0435 \u0434\u043e\u043b\u0436\u0435\u043d \u0434\u0432\u0438\u0433\u0430\u0442\u044c\u0441\u044f: \u0444\u0438\u043a\u0441\u0438\u0440\u0443\u0435\u043c \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443 \u043d\u0430 \u043c\u0435\u0441\u0442\u0435
    sy=window.scrollY;document.documentElement.classList.add('tour-lock');
    document.body.style.top=(-sy)+'px';
  }
  function unlock(){
    document.documentElement.classList.remove('tour-lock');document.body.style.top='';window.scrollTo(0,sy);
  }
  function rectOf(s){
    const els=s.sel.map(q=>document.querySelector(q)).filter(e=>e&&e.getClientRects().length);if(!els.length)return null;
    let l=1e9,t=1e9,r=-1e9,b=-1e9;els.forEach(e=>{const q=e.getBoundingClientRect();l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)});
    const rad=parseFloat(getComputedStyle(els[0]).borderTopLeftRadius)||14;
    return{l,t,r,b,w:r-l,h:b-t,rad,el:els[0]};
  }
  // \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0430 \u043a \u044d\u043b\u0435\u043c\u0435\u043d\u0442\u0443 \u043f\u0440\u0438 \u0437\u0430\u0444\u0438\u043a\u0441\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435: \u0441\u0434\u0432\u0438\u0433\u0430\u0435\u043c \u00ab\u0437\u0430\u043c\u043e\u0440\u043e\u0436\u0435\u043d\u043d\u044b\u0439\u00bb \u0441\u043a\u0440\u043e\u043b\u043b
  function bring(el){
    const q=el.getBoundingClientRect();const vh=window.innerHeight;const fixed=getComputedStyle(el).position==='fixed'||el.closest('#dock');
    if(fixed)return;
    const want=q.top+q.height/2-vh*.38;if(Math.abs(want)<8)return;
    const max=Math.max(0,document.body.scrollHeight-vh);sy=Math.max(0,Math.min(max,sy+want));document.body.style.top=(-sy)+'px';
  }
  function place(){
    const s=STEPS[i];if(!ov)return;let R=rectOf(s);
    if(!R){next();return}
    bring(R.el);
    requestAnimationFrame(()=>{
      R=rectOf(s);if(!R)return;
      const pad=6;const hole=ov.querySelector('.tr-hole'),card=ov.querySelector('.tr-card');
      const rad=Math.min(R.rad+pad,(R.h+pad*2)/2);
      hole.style.cssText='left:'+(R.l-pad)+'px;top:'+(R.t-pad)+'px;width:'+(R.w+pad*2)+'px;height:'+(R.h+pad*2)+'px;border-radius:'+rad+'px';
      card.innerHTML='<div class="tr-n">'+(i+1)+' \u0438\u0437 '+STEPS.length+'</div><b>'+s.t+'</b><p>'+s.x+'</p><div class="tr-a"><button class="btn" data-act="tourSkip">\u041f\u0440\u043e\u043f\u0443\u0441\u0442\u0438\u0442\u044c</button><button class="btn pri" data-act="tourNext">'+(i===STEPS.length-1?'\u041f\u043e\u043d\u044f\u0442\u043d\u043e':'\u0414\u0430\u043b\u0435\u0435')+'</button></div>';
      const vh=window.innerHeight,ch=card.offsetHeight,gap=14;
      let top;
      if(R.b+pad+gap+ch<vh-12)top=R.b+pad+gap;else if(R.t-pad-gap-ch>12)top=R.t-pad-gap-ch;else top=Math.max(12,vh-ch-12);
      card.style.top=top+'px';
    });
  }
  function start(){
    if(ov)return;i=0;Sheet.close(true);Page.clear();Tabs.go('shop');window.scrollTo(0,0);
    lock();
    ov=document.createElement('div');ov.className='tour';ov.innerHTML='<div class="tr-hole"></div><div class="tr-card"></div>';document.body.appendChild(ov);
    ['touchmove','wheel','gesturestart','gesturechange'].forEach(t=>ov.addEventListener(t,block,{passive:false}));
    setTimeout(place,250);
  }
  function next(){i++;if(i>=STEPS.length){end();return}place()}
  function end(){if(ov){ov.remove();ov=null;unlock()}lsSet('nomera23_tour','1');window.scrollTo({top:0,behavior:'smooth'})}
  window.addEventListener('resize',()=>{if(ov)place()});
  return{start,next,end,get on(){return!!ov}};
})();
ACT.tour=()=>Tour.start();
ACT.tourNext=()=>{Haptic.tick();Tour.next()};
ACT.tourSkip=()=>Tour.end();

/* ================= \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 \u0438 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f ================= */
const TK_N={help:'\u0412\u043e\u043f\u0440\u043e\u0441',idea:'\u041f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u0435',bug:'\u041e\u0448\u0438\u0431\u043a\u0430',avatar:'\u0410\u0432\u0430\u0442\u0430\u0440',appeal:'\u041e\u0431\u0436\u0430\u043b\u043e\u0432\u0430\u043d\u0438\u0435'};
const TK_ST={open:['\u0416\u0434\u0451\u0442 \u043e\u0442\u0432\u0435\u0442\u0430','var(--orange)'],answered:['\u0415\u0441\u0442\u044c \u043e\u0442\u0432\u0435\u0442','var(--green)'],closed:['\u0417\u0430\u043a\u0440\u044b\u0442\u043e','var(--text3)']};
let sup={list:null,kind:'help',cur:null,msgs:null};
ACT.support=()=>{sup.list=null;Page.push('support','\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430',renderSupport);loadTickets()};
async function loadTickets(){try{const r=await act('tickets');sup.list=r.list;if(Page.is('support'))Page.renderTop()}catch(e){toast(e.message,'err')}}
function renderSupport(el){
  const l=sup.list;
  el.innerHTML='<p class="lead">\u0417\u0430\u0434\u0430\u0439\u0442\u0435 \u0432\u043e\u043f\u0440\u043e\u0441, \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0438\u0442\u0435 \u0438\u0434\u0435\u044e \u0438\u043b\u0438 \u043e\u0431\u0436\u0430\u043b\u0443\u0439\u0442\u0435 \u0440\u0435\u0448\u0435\u043d\u0438\u0435 \u043c\u043e\u0434\u0435\u0440\u0430\u0442\u043e\u0440\u0430. \u041e\u0442\u0432\u0435\u0442 \u043f\u0440\u0438\u0434\u0451\u0442 \u0441\u044e\u0434\u0430 \u0438 \u0443\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u0435\u043c \u0432 \u0438\u0433\u0440\u0435.</p>'+
    '<div class="card p"><div class="segbox" style="margin-bottom:12px">'+['help','idea','bug','appeal'].map(k=>'<button class="'+(sup.kind===k?'on':'')+'" data-act="tkKind" data-k="'+k+'">'+TK_N[k]+'</button>').join('')+'</div>'+
      '<textarea class="inp" id="tk-t" maxlength="1000" rows="4" placeholder="'+({help:'\u041e\u043f\u0438\u0448\u0438\u0442\u0435 \u0432\u043e\u043f\u0440\u043e\u0441 \u0438\u043b\u0438 \u043f\u0440\u043e\u0431\u043b\u0435\u043c\u0443',idea:'\u0427\u0442\u043e \u0434\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0438\u043b\u0438 \u0443\u043b\u0443\u0447\u0448\u0438\u0442\u044c?',bug:'\u0427\u0442\u043e \u0441\u043b\u043e\u043c\u0430\u043b\u043e\u0441\u044c \u0438 \u043a\u0430\u043a \u044d\u0442\u043e \u043f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u044c?',appeal:'\u041a\u0430\u043a\u043e\u0435 \u0440\u0435\u0448\u0435\u043d\u0438\u0435 \u043e\u0431\u0436\u0430\u043b\u0443\u0435\u0442\u0435 \u0438 \u043f\u043e\u0447\u0435\u043c\u0443?'})[sup.kind]+'"></textarea>'+
      '<button class="btn pri wide" style="margin-top:12px" data-act="tkSend">\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c</button></div>'+
    '<div class="sec">\u041c\u043e\u0438 \u043e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u044f</div>'+(!l?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':l.length?'<div class="rows">'+l.map(t=>'<button class="row" data-act="tkOpen" data-id="'+esc(t.id)+'"><span class="ico" style="background:var(--blue)">'+ic('chat')+'</span><div class="mid"><div class="tt">'+esc(TK_N[t.kind]||'\u041e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0435')+(t.unread?' <span class="badge" style="background:var(--red);color:#fff">\u043d\u043e\u0432\u043e\u0435</span>':'')+'</div><div class="ss">'+esc(t.subj)+'</div><div class="ey"><span style="color:'+TK_ST[t.status][1]+'">'+TK_ST[t.status][0]+'</span> \u00b7 '+ago(t.upd)+'</div></div>'+ic('chev','chev')+'</button>').join('')+'</div>':'<div class="empty">\u041e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442</div>')+
    '<p class="note">\u041f\u043e \u043e\u043f\u043b\u0430\u0442\u0435 Telegram Stars \u043c\u043e\u0436\u043d\u043e \u0442\u0430\u043a\u0436\u0435 \u043d\u0430\u043f\u0438\u0441\u0430\u0442\u044c \u0431\u043e\u0442\u0443 \u043a\u043e\u043c\u0430\u043d\u0434\u0443 /paysupport.</p>';
}
ACT.tkKind=el=>{sup.kind=el.dataset.k;Page.renderTop()};
ACT.tkSend=el=>{const text=$('tk-t').value.trim();if(text.length<3){toast('\u041e\u043f\u0438\u0448\u0438\u0442\u0435 \u043f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435','err');return}run('ticketNew',{kind:sup.kind,text},{btn:el,ok:()=>{$('tk-t').value='';loadTickets()}})};
ACT.tkOpen=el=>{sup.cur=el.dataset.id;sup.msgs=null;Page.push('ticket','\u041e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0435',renderTicket);loadTicket()};
async function loadTicket(){try{const r=await act('ticket',{id:sup.cur});sup.msgs=r;if(Page.is('ticket'))Page.renderTop()}catch(e){toast(e.message,'err')}}
function renderTicket(el){
  const d=sup.msgs;if(!d){el.innerHTML='<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>';return}
  const t=d.t;
  el.innerHTML='<p class="lead">'+esc(TK_N[t.kind]||'\u041e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0435')+' \u00b7 <span style="color:'+TK_ST[t.status][1]+'">'+TK_ST[t.status][0]+'</span></p>'+
    '<div class="thread">'+d.msgs.map(m=>'<div class="msg'+(m.adm?' adm':' me')+'"><div class="mh">'+(m.adm?'\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430':'\u0412\u044b')+' \u00b7 '+ago(m.t)+'</div><div class="mb">'+esc(m.text).replace(/\n/g,'<br>')+'</div>'+(m.data?'<img src="'+m.data+'" alt="" width="96" height="96" style="border-radius:12px;margin-top:8px">':'')+'</div>').join('')+'</div>'+
    (t.status!=='closed'?'<div class="card p" style="margin-top:12px"><textarea class="inp" id="tk-r" maxlength="1000" rows="3" placeholder="\u0421\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435"></textarea><button class="btn pri wide" style="margin-top:10px" data-act="tkReply">\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c</button></div>':'<p class="note">\u041e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0435 \u0437\u0430\u043a\u0440\u044b\u0442\u043e. \u0415\u0441\u043b\u0438 \u0432\u043e\u043f\u0440\u043e\u0441 \u043e\u0441\u0442\u0430\u043b\u0441\u044f \u2014 \u0441\u043e\u0437\u0434\u0430\u0439\u0442\u0435 \u043d\u043e\u0432\u043e\u0435.</p>');
}
ACT.tkReply=el=>{const text=$('tk-r').value.trim();if(!text)return;run('ticketMsg',{id:sup.cur,text},{btn:el,quiet:true,ok:()=>{loadTicket();toast('\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043e')}})};

/* ================= \u0434\u043e\u043d\u0430\u0442 \u0447\u0435\u0440\u0435\u0437 Telegram Stars \u0438 \u0432\u0438\u0442\u0440\u0438\u043d\u0430 \u0431\u043b\u0430\u0442\u0430 ================= */
const rubOf=st=>Math.round(st*(Net.cfg.rate||1.8));
function packs(){return Net.cfg.packs||{c:[100000,350000,800000,1800000],k:[200,700,1600,3600]}}
function packN(t,i){return packs()[t][i]*((Net.cfg.mult||{})[t]||1)}
function setsCfg(){return Net.cfg.sets&&Net.cfg.sets.length?Net.cfg.sets:[{n:'\u0421\u0442\u0430\u0440\u0442\u043e\u0432\u044b\u0439',give:{k:150,m:150000,sc:1}},{n:'\u0413\u043e\u043d\u0449\u0438\u043a',give:{k:500,m:500000,sc:3,tc:3}},{n:'\u041c\u0438\u043b\u043b\u0438\u0430\u0440\u0434\u0435\u0440',give:{k:1500,m:1500000,p:[0,0,0,0,10]}}]}
function productName(pid){
  if(/^collection[0-2]$/.test(pid))return'\u041d\u0430\u0431\u043e\u0440 \u00ab'+L.BLAT_SETS[+pid.slice(-1)].n+'\u00bb';
  if(/^b[0-3]$/.test(pid))return fmtN(L.BLAT_PACKS[+pid[1]].n)+' \u0431\u043b\u0430\u0442\u0430';
  let m=/^([ckg])([0-3])$/.exec(pid);if(m)return m[1]==='k'?keyN(packN('k',+m[2])):m[1]==='c'?fmt(packN('c',+m[2])):'\u0413\u043e\u043b\u0434\u0430 (2.0)';
  m=/^s(\d)$/.exec(pid);if(m){const s=setsCfg()[+m[1]];return s?'\u041d\u0430\u0431\u043e\u0440 \u00ab'+s.n+'\u00bb':'\u041d\u0430\u0431\u043e\u0440'}
  if(pid==='prem')return'Premium \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430';
  m=/^promo:(\w+)$/.exec(pid);if(m){const p=(Net.cfg.promos||[]).find(x=>x.id===m[1]);return p?p.title:'\u0410\u043a\u0446\u0438\u044f'}
  return pid;
}
function giveLine(g){
  g=g||{};const p=[];
  if(g.blat)p.push(fmtN(g.blat)+' \u0431\u043b\u0430\u0442\u0430');
  if(g.look&&L.BLAT_STYLES[g.look])p.push(L.BLAT_STYLES[g.look].n);
  if(g.m)p.push(fmt(g.m));if(g.g)p.push(fmt(g.g*50));if(g.k)p.push(keyN(g.k));
  if(g.sc)p.push('\u043a\u0435\u0439\u0441 \u0441\u043e \u0441\u043a\u0438\u043d\u0430\u043c\u0438 \u00d7'+g.sc);if(g.tc)p.push('\u043a\u0435\u0439\u0441 \u0441 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430\u043c\u0438 \u00d7'+g.tc);
  if(g.lv)p.push('+'+g.lv+' \u0443\u0440. \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430');
  if(Array.isArray(g.p))g.p.forEach((n,i)=>{if(n>0&&TIERS[i])p.push('\u043a\u0435\u0439\u0441 \u00ab'+TIERS[i].name+'\u00bb \u00d7'+n)});
  if(g.prem)p.push('Premium \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430');
  return p.join(' + ');
}
function openDonate(sec){
  // 2.6.1: \u0432 \u00ab\u041c\u0430\u0433\u0430\u0437\u0438\u043d\u0435\u00bb \u0434\u043e\u043d\u0430\u0442 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0441\u0432\u043e\u0435\u0439 \u0432\u043a\u043b\u0430\u0434\u043a\u043e\u0439, \u043d\u0430 \u0434\u0440\u0443\u0433\u0438\u0445 \u044d\u043a\u0440\u0430\u043d\u0430\u0445 \u2014 \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435\u0439
  if(Tabs.cur==='shop'&&!Page.stack.length&&!Page.is('donate')){
    Sheet.close();if(shopSeg!=='donate'){shopSeg='donate';lsSet('nomera21_seg',shopSeg);window.scrollTo(0,0);RENDER.shop()}
    if(sec)setTimeout(()=>{const e=$('dn-'+sec);if(e)window.scrollTo({top:e.getBoundingClientRect().top+window.scrollY-70,behavior:'smooth'})},200);
    return;
  }
  // \u043e\u0434\u043d\u0430 \u0438 \u0442\u0430 \u0436\u0435 \u0440\u0430\u0437\u043c\u0435\u0442\u043a\u0430 \u043d\u0435 \u0434\u043e\u043b\u0436\u043d\u0430 \u0431\u044b\u0442\u044c \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0435 \u0434\u0432\u0430\u0436\u0434\u044b
  const sd=$('sh-donate');if(sd)sd.innerHTML='';
  if(!Page.is('donate')){Sheet.close();Page.push('donate','\u0414\u043e\u043d\u0430\u0442',renderDonate,{onClose:()=>{$('donate-btn').classList.remove('on');if(Tabs.cur==='shop'&&shopSeg==='donate')RENDER.shop()}});$('donate-btn').classList.add('on')}
  if(sec)setTimeout(()=>{const e=$('dn-'+sec);const pg=Page.top();if(e&&pg)pg.el.scrollTo({top:e.offsetTop-70,behavior:'smooth'})},450);
}
ACT.donate=()=>openDonate();
const STYLE_META={
  nick:['sparkle','var(--purple)','\u0424\u0438\u043e\u043b\u0435\u0442\u043e\u0432\u043e\u0435 \u0441\u0432\u0435\u0447\u0435\u043d\u0438\u0435 \u043d\u0438\u043a\u0430 \u0432 \u043f\u0440\u043e\u0444\u0438\u043b\u0435, \u0442\u043e\u043f\u0435 \u0438 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u044f\u0445'],
  profile:['account','var(--indigo)','\u041f\u0435\u0440\u043b\u0430\u043c\u0443\u0442\u0440\u043e\u0432\u0430\u044f \u043f\u043b\u0430\u0448\u043a\u0430 \u0432 \u0448\u0430\u043f\u043a\u0435 \u0432\u0430\u0448\u0435\u0433\u043e \u043f\u0440\u043e\u0444\u0438\u043b\u044f'],
  garage:['car','var(--teal)','\u0424\u043e\u043d \u0441\u0435\u0432\u0435\u0440\u043d\u043e\u0433\u043e \u0441\u0438\u044f\u043d\u0438\u044f \u0432 \u0433\u0430\u0440\u0430\u0436\u0435 \u0438 \u043f\u0443\u0431\u043b\u0438\u0447\u043d\u043e\u043c \u043f\u0440\u043e\u0444\u0438\u043b\u0435'],
  frame:['idc','#7a7f87','\u0425\u0440\u043e\u043c\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u0430\u044f \u0440\u0430\u043c\u043a\u0430 \u043d\u0430 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u043e\u043c \u0438 \u043b\u0443\u0447\u0448\u0435\u043c \u043d\u043e\u043c\u0435\u0440\u0435'],
  effect:['bolt','var(--blue)','\u041d\u0435\u043e\u043d\u043e\u0432\u0430\u044f \u043f\u043e\u0434\u0441\u0432\u0435\u0442\u043a\u0430 \u043f\u043e\u0434 \u043c\u0430\u0448\u0438\u043d\u043e\u0439 \u0438 \u043f\u0438\u0442\u0431\u0430\u0439\u043a\u043e\u043c \u0432 \u0433\u0430\u0440\u0430\u0436\u0435']
};
function renderDonate(el){
  const t=now(),cfg=Net.cfg;
  const promos=(cfg.promos||[]).filter(p=>!p.until||p.until>t);
  const tier=L.plusTier(S.don),next=L.PLUS[tier+1];
  const prem=L.isPrem(S,t),premFull=S.prem>=L.SEASON.end;
  const holdDays=cfg.guard?.hold??3;
  const avail=L.marketFunds(S,t),held=Math.max(0,(S.blat||0)-avail);
  const G=['g-purple','g-indigo','g-teal','g-red','g-blue'];
  const heroes=[];
  promos.forEach((p,i)=>{const lim=p.limit?Math.max(0,p.limit-(S.promo[p.id]||0)):null;
    heroes.push('<div class="hero '+G[(i+3)%5]+'" style="background:var(--gc);width:min(86vw,470px);margin:0;flex:none;scroll-snap-align:center"><p style="margin:0;color:var(--tint)">\u0410\u043a\u0446\u0438\u044f'+(p.until?' \u0434\u043e '+dateRu(p.until):'')+'</p><h3>'+esc(p.title)+'</h3><p>'+esc(giveLine(p.give))+(p.desc?'. '+esc(p.desc):'')+'</p><div class="acts">'+(lim===0?'<span class="pill on-card" style="opacity:.6">\u041a\u0443\u043f\u043b\u0435\u043d\u043e</span>':'<button class="pill on-card" data-act="buy" data-pid="promo:'+esc(p.id)+'">'+STAR(p.stars)+'</button>')+(lim?'<span class="pill on-card" style="background:transparent">\u043e\u0441\u0442\u0430\u043b\u043e\u0441\u044c '+lim+'</span>':'')+'</div></div>')});
  L.BLAT_SETS.forEach((s,i)=>{const owned=L.ownLook(S,s.look);
    heroes.push('<div class="hero '+G[i]+'" style="background:var(--gc);width:min(86vw,470px);margin:0;flex:none;scroll-snap-align:center"><p style="margin:0;color:var(--tint)">\u041d\u0430\u0431\u043e\u0440 \u00b7 \u044d\u043a\u043e\u043d\u043e\u043c\u0438\u044f Stars</p><h3>\u00ab'+esc(s.n)+'\u00bb</h3><p>'+fmtN(s.blat)+' \u0431\u043b\u0430\u0442\u0430 + '+esc(L.BLAT_STYLES[s.look].n)+(owned?' (\u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435 \u0443\u0436\u0435 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u043e)':'')+'</p><div class="acts"><button class="pill on-card" data-act="buy" data-pid="collection'+i+'">'+STAR(s.stars)+'</button><span class="pill on-card" style="background:transparent">\u2248 '+fmtN(rubOf(s.stars))+' \u20bd</span></div></div>')});
  heroes.push('<div class="hero g-orange" style="background:var(--gc);width:min(86vw,470px);margin:0;flex:none;scroll-snap-align:center"><p style="margin:0;color:var(--tint)">'+(prem?'\u0410\u043a\u0442\u0438\u0432\u0435\u043d \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430':'\u0414\u043e '+dateRu(L.SEASON.end))+'</p><h3>Premium</h3><p>\u041f\u0440\u0435\u043c\u0438\u0443\u043c-\u043b\u0438\u043d\u0438\u044f \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430 \u0441 \u0431\u043b\u0430\u0442\u043e\u043c, \u0443\u043d\u0438\u043a\u0430\u043b\u044c\u043d\u044b\u043c \u0441\u043a\u0438\u043d\u043e\u043c \u0438 \u043d\u043e\u043c\u0435\u0440\u043e\u043c, +'+shortN(L.REF_PREM)+' \u043c\u043e\u043d\u0435\u0442 \u0432\u0430\u043c \u0438 +'+shortN(L.INV_PREM)+' \u0434\u0440\u0443\u0433\u0443</p><div class="acts"><button class="pill on-card" data-act="premInfo">\u041f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435</button></div></div>');
  const packBonus=['\u0411\u0430\u0437\u043e\u0432\u044b\u0439 \u043a\u0443\u0440\u0441 1 \u2605 = 10 \u0431\u043b.','\u0411\u043e\u043d\u0443\u0441 +5%','\u0411\u043e\u043d\u0443\u0441 +10%','\u0411\u043e\u043d\u0443\u0441 +20%'];
  const hasPlate=L.hasBlatPlate(S);
  const polPlate={pl:{c:'sp',t:'\u041f\u041e\u041b\u042f\u0420\u0418\u0421',b:3500},m:2,f:.016,pt:264,w:1};
  el.innerHTML='<p class="lead">\u041f\u043e\u043a\u0443\u043f\u043a\u0438 \u0438\u0434\u0443\u0442 \u0447\u0435\u0440\u0435\u0437 Telegram Stars. \u0411\u043b\u0430\u0442, \u043c\u043e\u043d\u0435\u0442\u044b, \u043a\u043b\u044e\u0447\u0438 \u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u044b \u043e\u0441\u0442\u0430\u044e\u0442\u0441\u044f \u0432 \u0438\u0433\u0440\u0435: \u0438\u0445 \u043d\u0435\u043b\u044c\u0437\u044f \u0432\u044b\u0432\u0435\u0441\u0442\u0438 \u0438\u043b\u0438 \u043e\u0431\u043c\u0435\u043d\u044f\u0442\u044c \u043d\u0430 \u0434\u0435\u043d\u044c\u0433\u0438. \u0421\u043e\u0441\u0442\u0430\u0432 \u043f\u043e\u043a\u0443\u043f\u043a\u0438 \u0432\u0438\u0434\u0435\u043d \u0434\u043e \u043e\u043f\u043b\u0430\u0442\u044b.</p>'+
    '<div class="shelf" id="dn-hero" style="scroll-snap-type:x mandatory">'+heroes.join('')+'</div><div class="dots" id="dn-dots">'+heroes.map((_,i)=>'<i class="'+(i?'':'on')+'"></i>').join('')+'</div>'+
    '<div id="dn-blat"></div>'+secH('\u0411\u043b\u0430\u0442')+
    (held>0||S.blat<0?'<p class="sub">'+(S.blat<0?'\u0414\u043e\u043b\u0433 \u043f\u043e \u0432\u043e\u0437\u0432\u0440\u0430\u0442\u0443: '+fmtN(S.blat)+' \u0431\u043b. \u0422\u043e\u0440\u0433\u043e\u0432\u043b\u044f \u0437\u0430\u043c\u043e\u0440\u043e\u0436\u0435\u043d\u0430 \u0434\u043e \u043f\u043e\u0433\u0430\u0448\u0435\u043d\u0438\u044f.':'\u041d\u0430 \u0441\u0447\u0451\u0442\u0435 '+fmtN(S.blat)+' \u0431\u043b. \u00b7 \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u043e \u043d\u0430 \u0440\u044b\u043d\u043a\u0435 '+fmtN(avail)+' \u0431\u043b. (\u0432 \u0443\u0434\u0435\u0440\u0436\u0430\u043d\u0438\u0438 '+fmtN(held)+' \u0431\u043b.)')+'</p>':'<p class="sub">\u0412\u0430\u043b\u044e\u0442\u0430 \u0434\u043b\u044f \u0440\u044b\u043d\u043a\u0430 \u0438\u0433\u0440\u043e\u043a\u043e\u0432, \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u044f, \u043b\u0438\u043c\u0438\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0445 \u0441\u0435\u0440\u0438\u0439 \u0438 Premium.</p>')+
    '<div class="grid2">'+L.BLAT_PACKS.map((p,i)=>'<button class="gc '+['g-indigo','g-blue','g-purple','g-orange'][i]+'" data-act="buy" data-pid="b'+i+'" style="height:166px;text-align:left"><span class="art" style="right:12px;top:12px;width:'+(44+i*6)+'px;height:'+(44+i*6)+'px;color:rgba(255,255,255,.35)">'+ic('blat')+'</span><span class="k">'+packBonus[i]+'</span><span class="t num" style="font-size:22px;font-weight:800">'+fmtN(p.n)+'</span><span class="s">\u0431\u043b\u0430\u0442\u0430 \u00b7 \u2248 '+fmtN(rubOf(p.stars))+' \u20bd</span><span class="act"><span class="pill on-card">'+STAR(p.stars)+'</span></span></button>').join('')+'</div>'+
    '<p class="note">\u041a\u0443\u043f\u043b\u0435\u043d\u043d\u044b\u0439 \u0437\u0430 Stars \u0431\u043b\u0430\u0442 \u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u0441\u044f \u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d \u0434\u043b\u044f \u043f\u043e\u043a\u0443\u043f\u043e\u043a \u043d\u0430 \u0440\u044b\u043d\u043a\u0435 \u0447\u0435\u0440\u0435\u0437 '+holdDays+' '+plural(holdDays,'\u0434\u0435\u043d\u044c','\u0434\u043d\u044f','\u0434\u043d\u0435\u0439')+' (\u043d\u0430 \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435, \u0442\u0438\u0440\u0430\u0436\u0438 \u0438 Premium \u0442\u0440\u0430\u0442\u0438\u0442\u0441\u044f \u0441\u0440\u0430\u0437\u0443). \u041f\u0440\u043e\u0434\u0430\u0436\u0430 \u0431\u043b\u0430\u0442\u0430 \u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u043e\u0432 \u0437\u0430 \u0440\u0443\u0431\u043b\u0438 \u0437\u0430\u043f\u0440\u0435\u0449\u0435\u043d\u0430. \u0421\u043f\u043e\u0440\u044b \u0432\u043d\u0435 \u0438\u0433\u0440\u044b \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u043d\u0435 \u0440\u0435\u0448\u0430\u0435\u0442.</p>'+
    secH('\u041b\u0438\u043c\u0438\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0435 \u0441\u0435\u0440\u0438\u0438')+'<p class="sub">\u041e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u043d\u044b\u0439 \u0442\u0438\u0440\u0430\u0436: \u0443 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u044d\u043a\u0437\u0435\u043c\u043f\u043b\u044f\u0440\u0430 \u0441\u0432\u043e\u0439 \u043f\u043e\u0440\u044f\u0434\u043a\u043e\u0432\u044b\u0439 \u043d\u043e\u043c\u0435\u0440 \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430.</p>'+
    '<div class="rows" data-editions><div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c \u0442\u0438\u0440\u0430\u0436\u0438\u2026</div></div>'+
    secH('\u041e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435 \u0438 \u044d\u043a\u0441\u043a\u043b\u044e\u0437\u0438\u0432\u044b')+'<p class="sub">\u041e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u0443 \u0432\u0430\u0441 \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u041a\u0443\u043f\u043b\u0435\u043d\u043d\u043e\u0435 \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435 \u043c\u043e\u0436\u043d\u043e \u0432\u043a\u043b\u044e\u0447\u0430\u0442\u044c \u0438 \u0432\u044b\u043a\u043b\u044e\u0447\u0430\u0442\u044c \u043d\u0430\u0436\u0430\u0442\u0438\u0435\u043c.</p>'+
    '<div class="rows">'+
      Object.entries(L.BLAT_STYLES).map(([id,st])=>{
        const m=STYLE_META[id]||['sparkle','var(--purple)',''];const own=L.ownLook(S,id),on=L.hasLook(S,id);
        return'<button class="row" data-act="'+(own?'blStyleUse':'blStyle')+'" data-pid="'+id+'"><span class="ico" style="background:'+m[1]+'">'+ic(m[0])+'</span><div class="mid"><div class="tt">'+esc(st.n)+'</div><div class="ss" style="white-space:normal">'+esc(m[2])+'</div></div><span class="pill"'+(own&&on?' style="background:var(--accent);color:var(--on-accent)"':'')+'>'+(own?(on?'\u0412\u043a\u043b':'\u0412\u044b\u043a\u043b'):BLAT(st.price))+'</span></button>';
      }).join('')+
      '<button class="row'+(hasPlate?' off':'')+'" data-act="blPlate" style="'+(hasPlate?'opacity:.72':'')+'"><div style="width:108px;flex:none">'+plateHTML(polPlate)+'</div><div class="mid"><div class="tt">\u041d\u043e\u043c\u0435\u0440 \u00ab\u041f\u043e\u043b\u044f\u0440\u0438\u0441\u00bb</div><div class="ss" style="white-space:normal">\u042d\u043a\u0441\u043a\u043b\u044e\u0437\u0438\u0432\u043d\u044b\u0439 \u0433\u043e\u043b\u043e\u0433\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u043d\u043e\u043c\u0435\u0440 \u0432 \u0433\u0430\u0440\u0430\u0436</div></div><span class="pill">'+(hasPlate?'\u0412 \u0433\u0430\u0440\u0430\u0436\u0435':BLAT(1200))+'</span></button>'+
    '</div>'+
    secH('Premium')+
    '<div class="card p"><div style="display:flex;align-items:center;gap:12px"><span class="ico" style="width:52px;height:52px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(180deg,#b86bff,#7a2fe0);color:#fff;flex:none">'+ic('crown')+'</span><div style="flex:1;min-width:0"><div style="font:600 17px var(--f-ui)">'+(premFull?'Premium \u0430\u043a\u0442\u0438\u0432\u0435\u043d':'Premium \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430')+'</div><div class="muted" style="font-size:14px">\u0414\u043e '+dateRu(L.SEASON.end)+' \u00b7 \u0432\u0442\u043e\u0440\u0430\u044f \u043b\u0438\u043d\u0438\u044f \u043d\u0430\u0433\u0440\u0430\u0434 \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430 \u0438 \u0443\u0441\u0438\u043b\u0435\u043d\u043d\u044b\u0439 \u0431\u043e\u043d\u0443\u0441 \u0437\u0430 \u0434\u0440\u0443\u0437\u0435\u0439</div></div></div>'+
      (premFull||!L.seasonOn(t)?'':'<div class="rowf" style="margin-top:12px"><button class="btn md pri" data-act="buy" data-pid="prem">'+STAR(277)+'</button><button class="btn md" data-act="premBlat">'+BLAT(2500)+'</button></div>')+'</div>'+
    secH('\u0421\u0442\u0430\u0442\u0443\u0441 Plus')+
    '<div class="card p"><div style="display:flex;align-items:center;gap:12px"><span class="ico" style="width:52px;height:52px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(180deg,#ffd76a,#f0a800);color:#3a2600;flex:none">'+ic('star')+'</span><div style="flex:1;min-width:0"><div style="font:600 17px var(--f-ui)">'+(tier>=0?'Plus \u00b7 '+L.PLUS[tier].n:'\u041f\u043e\u043a\u0430 \u0431\u0435\u0437 Plus')+'</div><div class="muted" style="font-size:14px">'+(next?'\u0414\u043e \u00ab'+next.n+'\u00bb \u0435\u0449\u0451 '+STAR(next.min-S.don):'\u0412\u044b\u0441\u0448\u0438\u0439 \u0443\u0440\u043e\u0432\u0435\u043d\u044c')+'</div></div></div>'+
      (next?'<div class="bar" style="margin-top:12px"><i style="width:'+Math.min(100,(S.don-(tier>=0?L.PLUS[tier].min:0))/(next.min-(tier>=0?L.PLUS[tier].min:0))*100).toFixed(1)+'%;background:linear-gradient(90deg,#ffd76a,#f0a800)"></i></div>':'')+
      '<div class="muted" style="font-size:13px;margin-top:10px">Plus \u043f\u043e\u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u043f\u043e\u0441\u043b\u0435 \u043f\u0435\u0440\u0432\u043e\u0439 \u043f\u043e\u043a\u0443\u043f\u043a\u0438 \u0437\u0430 Stars \u0438 \u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u0427\u0435\u043c \u0432\u044b\u0448\u0435 \u0443\u0440\u043e\u0432\u0435\u043d\u044c Plus, \u0442\u0435\u043c \u0431\u043e\u043b\u044c\u0448\u0435 \u0434\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c\u043d\u043e\u0433\u043e \u0431\u043b\u0430\u0442\u0430 \u043f\u043e\u043b\u0443\u0447\u0430\u0435\u0442\u0435 \u0432\u044b \u0438 \u043f\u0440\u0438\u0433\u043b\u0430\u0448\u0451\u043d\u043d\u044b\u0435 \u0434\u0440\u0443\u0437\u044c\u044f.</div></div>'+
    secH('\u041a\u043e\u0434 \u0430\u0432\u0442\u043e\u0440\u0430')+
    '<div class="card p">'+(S.author&&S.author.until>t?'<div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><div style="font:600 17px var(--f-ui)">\u00ab'+esc(S.author.code)+'\u00bb</div><div class="muted" style="font-size:14px">+5% \u043c\u043e\u043d\u0435\u0442\u0430\u043c\u0438 \u043a \u043f\u043e\u043a\u0443\u043f\u043a\u0430\u043c \u0435\u0449\u0451 '+left(S.author.until-t)+'</div></div><button class="pill" data-act="authorClear">\u0423\u0431\u0440\u0430\u0442\u044c</button></div>':'<div class="rowf"><input class="inp" id="auth-i" placeholder="\u041a\u043e\u0434 \u0431\u043b\u043e\u0433\u0435\u0440\u0430" autocapitalize="characters" autocomplete="off"><button class="btn md" data-act="authorSet" style="flex:none">\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c</button></div><div class="muted" style="font-size:13px;margin-top:8px">\u041a\u043e\u0434 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 7 \u0434\u043d\u0435\u0439: \u0432\u044b \u043f\u043e\u043b\u0443\u0447\u0430\u0435\u0442\u0435 +5% \u043e\u0442 \u0446\u0435\u043d\u043d\u043e\u0441\u0442\u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0438 \u043c\u043e\u043d\u0435\u0442\u0430\u043c\u0438, \u0430\u0432\u0442\u043e\u0440 \u2014 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0443 \u043e\u0442 \u0438\u0433\u0440\u044b.</div>')+'</div>'+
    '<div class="group" style="margin-top:22px"><button class="li" data-act="inv_exch"><span class="lic" style="background:var(--indigo)">'+ic('swap')+'</span><span class="lt">\u041e\u0431\u043c\u0435\u043d \u043a\u043b\u044e\u0447\u0435\u0439 \u043d\u0430 \u043c\u043e\u043d\u0435\u0442\u044b</span>'+ic('chev','chev')+'</button><button class="li" data-act="promo"><span class="lic" style="background:var(--orange)">'+ic('ticket')+'</span><span class="lt">\u041f\u0440\u043e\u043c\u043e\u043a\u043e\u0434</span>'+ic('chev','chev')+'</button><button class="li" data-act="history"><span class="lic" style="background:var(--stars)">'+ic('star')+'</span><span class="lt">\u041c\u043e\u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0438</span>'+ic('chev','chev')+'</button><button class="li" data-act="support"><span class="lic" style="background:var(--blue)">'+ic('chat')+'</span><span class="lt">\u041f\u043e\u043c\u043e\u0449\u044c \u0441 \u043e\u043f\u043b\u0430\u0442\u043e\u0439</span>'+ic('chev','chev')+'</button></div>';
  const h=el.querySelector('#dn-hero'),d=el.querySelector('#dn-dots');
  if(h&&d)h.addEventListener('scroll',()=>{const i=Math.round(h.scrollLeft/((h.firstChild?h.firstChild.offsetWidth:300)+12));qsa('i',d).forEach((x,k)=>x.classList.toggle('on',k===i))},{passive:true});
  const catalog=el.querySelector('[data-editions]');
  act('editions',{}).then(r=>{
    if(!catalog.isConnected)return;
    const list=r&&Array.isArray(r.list)?r.list:[];
    catalog.innerHTML=list.length?list.map(ed=>{
      const def=STICKERS[ed.item]||{n:ed.item,r:3};const leftN=Math.max(0,ed.stock-ed.sold);
      return'<button class="row'+(leftN?'':' off')+'" data-act="editionBuy" data-pid="'+esc(ed.id)+'" style="'+(leftN?'':'opacity:.65')+'"><span class="ico" style="background:var(--card2);width:56px;height:56px"><img src="'+Draw.stickerURL(ed.item,96)+'" width="44" height="44" style="object-fit:contain" alt=""></span><div class="mid"><div class="tt">'+esc(def.n)+'</div><div class="ss">'+(leftN?'\u041e\u0441\u0442\u0430\u043b\u043e\u0441\u044c '+fmtN(leftN)+' \u0438\u0437 '+fmtN(ed.stock)+' \u00b7 \u2116\u00a0'+(ed.sold+1):'\u0422\u0438\u0440\u0430\u0436 '+fmtN(ed.stock)+' \u0448\u0442. \u0440\u0430\u0441\u043a\u0443\u043f\u043b\u0435\u043d')+'</div></div><span class="pill">'+(leftN?BLAT(ed.price):'\u0420\u0430\u0441\u043a\u0443\u043f\u043b\u0435\u043d\u043e')+'</span></button>';
    }).join(''):'<div class="empty">\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0445 \u0442\u0438\u0440\u0430\u0436\u0435\u0439 \u0441\u0435\u0439\u0447\u0430\u0441 \u043d\u0435\u0442</div>';
  }).catch(()=>{if(catalog.isConnected)catalog.innerHTML='<div class="empty">\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044c \u0442\u0438\u0440\u0430\u0436\u0438</div>'});
}
ACT.blStyle=el=>run('blatStyle',{id:el.dataset.pid},{btn:el,ok:()=>render()});
ACT.blStyleUse=el=>run('blatStyleUse',{id:el.dataset.pid},{quiet:true,ok:r=>{if(r&&r.msg)toast(r.msg);render()}});
ACT.blPlate=el=>run('blatPlate',{},{btn:el,ok:()=>render()});
ACT.editionBuy=el=>run('editionBuy',{id:el.dataset.pid},{btn:el,ok:()=>render()});
ACT.premBlat=el=>run('blatPremium',{},{btn:el,ok:()=>{Sheet.close();render()}});
ACT.premInfo=()=>{
  const t=now();const st=277;const full=S.prem>=L.SEASON.end;
  Sheet.open({title:'Premium',lead:'\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430 \u2014 '+dateRu(L.SEASON.end)+'. \u041f\u043e\u043a\u0443\u043f\u0430\u0435\u0442\u0441\u044f \u0437\u0430 277 Stars \u0438\u043b\u0438 2 500 \u0431\u043b\u0430\u0442\u0430.',body:
    '<div class="rows">'+[['season','var(--purple)','\u041f\u0440\u0435\u043c\u0438\u0443\u043c-\u043b\u0438\u043d\u0438\u044f \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430','\u0411\u043b\u0430\u0442, \u043a\u0435\u0439\u0441\u044b, \u0443\u043d\u0438\u043a\u0430\u043b\u044c\u043d\u044b\u0439 \u0441\u043a\u0438\u043d \u0438 \u043d\u043e\u043c\u0435\u0440 \u043d\u0430 100 \u0443\u0440\u043e\u0432\u043d\u044f\u0445 \u0441\u0435\u0437\u043e\u043d\u0430'],['userplus','var(--orange)','\u0411\u043e\u043b\u044c\u0448\u0435 \u0437\u0430 \u0434\u0440\u0443\u0437\u0435\u0439','+'+fmt(L.REF_PREM)+' \u0432\u0430\u043c \u0438 +'+fmt(L.INV_PREM)+' \u0434\u0440\u0443\u0433\u0443 \u0437\u0430 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u043f\u0440\u0438\u0433\u043b\u0430\u0448\u0451\u043d\u043d\u043e\u0433\u043e'],['crown','var(--yellow)','\u0417\u043d\u0430\u0447\u043e\u043a \u0432 \u043f\u0440\u043e\u0444\u0438\u043b\u0435','\u0412\u0438\u0434\u0435\u043d \u0432 \u0441\u0435\u0437\u043e\u043d\u043d\u043e\u043c \u0442\u043e\u043f\u0435, \u043d\u0430 \u0440\u044b\u043d\u043a\u0435 \u0438 \u043d\u0430 \u0441\u0442\u0435\u043d\u0435']].map(r=>'<div class="row" style="min-height:0"><span class="ico" style="background:'+r[1]+';width:44px;height:44px">'+ic(r[0])+'</span><div class="mid"><div class="tt" style="font-size:16px">'+r[2]+'</div><div class="ss" style="white-space:normal">'+r[3]+'</div></div></div>').join('')+'</div>'+
    '<div class="foot">'+(full||!L.seasonOn(t)?'<button class="btn wide off">'+(full?'Premium \u0430\u043a\u0442\u0438\u0432\u0435\u043d \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430':'\u0421\u0435\u0437\u043e\u043d \u0437\u0430\u043a\u043e\u043d\u0447\u0438\u043b\u0441\u044f')+'</button>':'<button class="btn pri wide" data-act="buy" data-pid="prem">'+STAR(st)+'<span>\u2248 '+fmtN(rubOf(st))+' \u20bd</span></button><button class="btn wide" data-act="premBlat">'+BLAT(2500)+'</button>')+'</div>'});
};
ACT.authorSet=el=>run('author',{code:$('auth-i').value},{btn:el});
ACT.authorClear=el=>run('author',{code:''},{btn:el});
ACT.buy=async el=>{
  const pid=el.dataset.pid;
  if(!TG||!TG.openInvoice){toast('\u041e\u043f\u043b\u0430\u0442\u0430 Stars \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u0432 Telegram. \u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0438\u0433\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 \u0431\u043e\u0442\u0430','err');return}
  const r=await run('pay',{pid},{btn:el,key:'pay',quiet:true});if(!r||!r.link)return;
  try{
    TG.openInvoice(r.link,status=>{
      if(status==='paid'){toast('\u041e\u043f\u043b\u0430\u0442\u0430 \u043f\u0440\u043e\u0448\u043b\u0430. \u041d\u0430\u0447\u0438\u0441\u043b\u044f\u0435\u043c\u2026');Haptic.ok();Snd.win(4);setTimeout(()=>refreshState(true),1500);setTimeout(()=>refreshState(true),5000)}
      else if(status==='failed')toast('\u041e\u043f\u043b\u0430\u0442\u0430 \u043d\u0435 \u043f\u0440\u043e\u0448\u043b\u0430. \u0417\u0432\u0451\u0437\u0434\u044b \u043d\u0435 \u0441\u043f\u0438\u0441\u0430\u043d\u044b','err');
      else if(status==='cancelled')toast('\u041e\u043f\u043b\u0430\u0442\u0430 \u043e\u0442\u043c\u0435\u043d\u0435\u043d\u0430');
    });
  }catch(e){toast('\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043e\u043f\u043b\u0430\u0442\u0443','err')}
};

/* ================= \u0430\u0434\u043c\u0438\u043d-\u043f\u0430\u043d\u0435\u043b\u044c ================= */
let adm={tab:'players',players:null,q:'',reports:null,codes:null,media:null,pay:null,lastCode:'',tickets:null,tst:'active',tk:null,avas:null,econ:null,econAll:null,erange:'7d',sec:null,cfound:null,giftTo:''};
const isOwner=()=>Net.me.role==='owner';
// 2.6.1: \u0441\u0442\u0430\u0440\u0448\u0438\u0439 \u0430\u0434\u043c\u0438\u043d \u2014 \u0432\u044b\u0434\u0430\u0447\u0430 (\u0432 \u0442. \u0447. \u0441\u0435\u0431\u0435), \u043f\u0440\u043e\u043c\u043e\u043a\u043e\u0434\u044b, \u0446\u0435\u043d\u044b \u043d\u043e\u043c\u0435\u0440\u043e\u0432, \u0431\u0430\u043d, \u043d\u0430\u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0435 \u043e\u0431\u044b\u0447\u043d\u044b\u0445 \u0430\u0434\u043c\u0438\u043d\u043e\u0432
const isSenior=()=>Net.me.role==='owner'||Net.me.role==='senior';
const ROLE_LBL={owner:'\u0432\u043b\u0430\u0434\u0435\u043b\u0435\u0446',senior:'\u0441\u0442\u0430\u0440\u0448\u0438\u0439 \u0430\u0434\u043c\u0438\u043d',admin:'\u0430\u0434\u043c\u0438\u043d'};
ACT.admin=()=>{if(!Net.me.role){toast('\u0422\u043e\u043b\u044c\u043a\u043e \u0434\u043b\u044f \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0430','err');return}if(isOwner()&&!Net.me.elev){Owner.after=()=>ACT.admin();Owner.unlock();return}Page.push('admin','\u0410\u0434\u043c\u0438\u043d\u043a\u0430',renderAdmin);admLoad()};
async function admLoad(){
  try{
    if(adm.tab==='players'){const r=await act('adm.players',{q:adm.q});adm.players=r.list}
    if(adm.tab==='support'){const r=await act('adm.tickets',{st:adm.tst});adm.tickets=r.list}
    if(adm.tab==='avatars'){const r=await act('adm.avatars');adm.avas=r.list}
    if(adm.tab==='comments'){const r=await act('adm.reports');adm.reports=r.list}
    if(adm.tab==='econ'){const r=await act('adm.econ',adm.erange==='all'?{range:'all'}:{});adm.econ=r;if(adm.erange==='all')adm.econAll=r}
    if(adm.tab==='codes'){const r=await act('adm.codes');adm.codes=r.list}
    if(adm.tab==='media'){const r=await act('adm.media');adm.media=r.list}
    if(adm.tab==='blat')adm.blat=await act('adm.blatReport',{});
    if(adm.tab==='shop'){const r=await act('adm.pay');adm.pay=r.list}
    if(adm.tab==='sec'){const r=await act('adm.sec',{});adm.sec=r}
    if(adm.tab==='log'){const r=await act('adm.log');adm.log=r.list}
  }catch(e){toast(e.message,'err')}
  if(Page.is('admin'))Page.renderTop();
}
function renderAdmin(el){
  const tabs=[['players','\u0418\u0433\u0440\u043e\u043a\u0438'],['support','\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430'],['avatars','\u0410\u0432\u0430\u0442\u0430\u0440\u044b'],['comments','\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438'],['econ','\u042d\u043a\u043e\u043d\u043e\u043c\u0438\u043a\u0430'],['news','\u041e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u0435']];
  if(isSenior())tabs.push(['self','\u0421\u0435\u0431\u0435'],['gift','\u041f\u043e\u0434\u0430\u0440\u043a\u0438'],['codes','\u041f\u0440\u043e\u043c\u043e\u043a\u043e\u0434\u044b'],['plates','\u041d\u043e\u043c\u0435\u0440\u0430']);
  if(isOwner())tabs.push(['blat','\u0411\u043b\u0430\u0442'],['log','\u0416\u0443\u0440\u043d\u0430\u043b \u0432\u044b\u0434\u0430\u0447'],['shop','\u041c\u0430\u0433\u0430\u0437\u0438\u043d'],['media','\u041c\u0435\u0434\u0438\u0430'],['bot','\u0411\u043e\u0442'],['sec','\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e\u0441\u0442\u044c']);
  if(!tabs.some(t=>t[0]===adm.tab))adm.tab='players';
  let b='';
  switch(adm.tab){
    case'players':b=admPlayers();break;case'support':b=admSupport();break;case'avatars':b=admAvas();break;case'comments':b=admComments();break;case'econ':b=admEcon();break;
    case'self':b=admSelf();break;case'gift':b=admGift();break;case'news':b=admNews();break;
    case'blat':b=blatAdmin();break;case'shop':b=admShop();break;case'codes':b=admCodes();break;case'plates':b=admPlates();break;case'media':b=admMedia();break;case'bot':b=admBot();break;case'sec':b=admSec();break;case'log':b=admLog();break;
  }
  el.innerHTML='<p class="lead">'+(isOwner()?'\u0412\u044b \u0432\u043b\u0430\u0434\u0435\u043b\u0435\u0446'+(Net.me.elevT?' \u00b7 \u0441\u0435\u0441\u0441\u0438\u044f \u0434\u043e '+new Date(Net.me.elevT).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}):'')+'.':Net.me.role==='senior'?'\u0412\u044b \u0441\u0442\u0430\u0440\u0448\u0438\u0439 \u0430\u0434\u043c\u0438\u043d: \u0432\u044b\u0434\u0430\u0447\u0430 \u043c\u043e\u043d\u0435\u0442 \u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u043e\u0432, \u043f\u0440\u043e\u043c\u043e\u043a\u043e\u0434\u044b, \u0446\u0435\u043d\u044b \u043d\u043e\u043c\u0435\u0440\u043e\u0432, \u0431\u0430\u043d, \u043d\u0430\u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0435 \u0430\u0434\u043c\u0438\u043d\u043e\u0432. \u0412\u0441\u0435 \u0432\u044b\u0434\u0430\u0447\u0438 \u0432\u0438\u0434\u0438\u0442 \u0432\u043b\u0430\u0434\u0435\u043b\u0435\u0446.':'\u0412\u044b \u0430\u0434\u043c\u0438\u043d: \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430, \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438, \u0430\u0432\u0430\u0442\u0430\u0440\u044b, \u043e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u044f, \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f.')+'</p><div class="seg">'+tabs.map(t=>'<button class="'+(adm.tab===t[0]?'on':'')+'" data-act="admTab" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'</div><div style="height:12px"></div>'+b;
  hydrateAvas(el);bindCharts(el);
  if(adm.tab==='self')apRefresh();
}
ACT.admTab=el=>{adm.tab=el.dataset.t;Page.renderTop();admLoad()};
const fld=(id,label,ph,v,type)=>'<div class="field"><label for="'+id+'">'+label+'</label><input class="inp" id="'+id+'" '+(type==='num'?'inputmode="numeric"':'')+' placeholder="'+esc(ph||'')+'" value="'+esc(v==null?'':v)+'" autocomplete="off"></div>';
const val=id=>{const e=$(id);return e?e.value.trim():''};
const nval=id=>Math.round(+String(val(id)).replace(/\s/g,'').replace(',','.'))||0;
const muteStr=m=>{const k=Object.keys(m||{}).filter(x=>m[x]>now());return k.length?k.map(x=>({c:'\u043a\u043e\u043c\u043c.',m:'\u0440\u044b\u043d\u043e\u043a',a:'\u0430\u0432\u0430\u0442\u0430\u0440',t:'\u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430'})[x]).join(', '):''};

/* ---------- \u0438\u0433\u0440\u043e\u043a\u0438 ---------- */
function admPlayers(){
  const l=adm.players;
  return'<div class="pad" style="display:flex;gap:8px;margin-bottom:12px"><input class="inp" id="adm-q" placeholder="\u041d\u0438\u043a, ID 00000001 \u0438\u043b\u0438 uid" value="'+esc(adm.q)+'"><button class="btn md" data-act="admFind" style="flex:none">'+ic('search')+'</button></div>'+
    (!l?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':l.length?'<div class="rows">'+l.map(p=>{const ms=muteStr(p.mute);return'<div class="row" style="align-items:flex-start"><button data-act="profile" data-uid="'+esc(p.uid)+'">'+avaHTML(p.uid,p.nick,'md',p.ava)+'</button><div class="mid"><div class="tt">'+esc(p.nick)+(p.role?' <span class="badge '+(p.role==='owner'?'b-own':'b-adm')+'">'+(ROLE_LBL[p.role]||'\u0430\u0434\u043c\u0438\u043d')+'</span>':'')+(p.banned?' <span class="badge" style="background:var(--red);color:#fff">\u0431\u0430\u043d</span>':'')+'</div><div class="ss">ID '+pad8(p.num)+' \u00b7 \u0443\u0440. '+p.lvl+' \u00b7 '+shortN(p.worth)+' \u00b7 '+ago(p.t)+(p.don?' \u00b7 '+p.don+' \u2605':'')+'</div>'+(ms?'<div class="ey" style="color:var(--orange)">\u041e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u043e: '+ms+'</div>':'')+
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">'+(p.uid===Net.me.uid||p.role==='owner'?'':'<button class="pill" data-act="admMuteP" data-uid="'+esc(p.uid)+'" data-n="'+esc(p.nick)+'">\u041e\u0433\u0440\u0430\u043d\u0438\u0447\u0438\u0442\u044c</button>'+(isSenior()?'<button class="pill" data-act="admBanP" data-uid="'+esc(p.uid)+'" data-on="'+(p.banned?0:1)+'">'+(p.banned?'\u0420\u0430\u0437\u0431\u0430\u043d\u0438\u0442\u044c':'\u0411\u0430\u043d')+'</button>':''))+(isSenior()?'<button class="pill" data-act="admGiftP" data-uid="'+esc(String(p.num))+'">\u041f\u043e\u0434\u0430\u0440\u043e\u043a</button>':'')+(p.ava?'<button class="pill" data-act="admAvaP" data-uid="'+esc(p.uid)+'">\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0430\u0432\u0430\u0442\u0430\u0440</button>':'')+
      admRoleBtns(p)+'</div></div></div>'}).join('')+'</div>':'<div class="empty">\u041d\u0438\u043a\u043e\u0433\u043e \u043d\u0435 \u043d\u0430\u0448\u043b\u0438</div>');
}
ACT.admFind=()=>{adm.q=val('adm-q');adm.players=null;Page.renderTop();admLoad()};
ACT.admBanP=el=>{const on=el.dataset.on==='1';confirmSheet(on?'\u0417\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442?':'\u0421\u043d\u044f\u0442\u044c \u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u043a\u0443?',on?'\u0418\u0433\u0440\u043e\u043a \u043d\u0435 \u0441\u043c\u043e\u0436\u0435\u0442 \u043d\u0438\u0447\u0435\u0433\u043e \u0434\u0435\u043b\u0430\u0442\u044c \u0432 \u0438\u0433\u0440\u0435, \u043a\u0440\u043e\u043c\u0435 \u043e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u044f \u0432 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0443. \u0415\u0433\u043e \u043b\u043e\u0442\u044b \u0441\u043d\u0438\u043c\u0443\u0442\u0441\u044f.':'','\u0414\u0430',()=>run('adm.ban',{uid:el.dataset.uid,on},{ok:()=>{admLoad();Prof.reload()}}),on)};
ACT.admAvaP=el=>run('adm.avaDel',{uid:el.dataset.uid},{ok:()=>{avaCache.delete(el.dataset.uid);admLoad();Prof.reload()}});
// \u043a\u043d\u043e\u043f\u043a\u0438 \u0440\u043e\u043b\u0435\u0439: \u0432\u043b\u0430\u0434\u0435\u043b\u0435\u0446 \u043d\u0430\u0437\u043d\u0430\u0447\u0430\u0435\u0442 \u0441\u0442\u0430\u0440\u0448\u0438\u0445 \u0438 \u043e\u0431\u044b\u0447\u043d\u044b\u0445 \u0430\u0434\u043c\u0438\u043d\u043e\u0432, \u0441\u0442\u0430\u0440\u0448\u0438\u0439 \u2014 \u0442\u043e\u043b\u044c\u043a\u043e \u043e\u0431\u044b\u0447\u043d\u044b\u0445
function admRoleBtns(p){
  if(!isSenior()||p.role==='owner'||p.uid===Net.me.uid)return'';if(!isOwner()&&p.role==='senior')return'';
  const b=(r,t,hi)=>'<button class="pill" data-act="admRole" data-uid="'+esc(p.uid)+'" data-r="'+r+'" style="'+(hi?'background:var(--blue);color:#fff':'')+'">'+t+'</button>';
  let h='';
  if(p.role!=='admin')h+=b('admin',p.role==='senior'?'\u041f\u043e\u043d\u0438\u0437\u0438\u0442\u044c \u0434\u043e \u0430\u0434\u043c\u0438\u043d\u0430':'\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0430\u0434\u043c\u0438\u043d\u043e\u043c',!p.role);
  if(isOwner()&&p.role!=='senior')h+=b('senior','\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0441\u0442\u0430\u0440\u0448\u0438\u043c',false);
  if(p.role)h+=b('','\u0421\u043d\u044f\u0442\u044c \u043f\u0440\u0430\u0432\u0430',false);
  return h;
}
const ROLE_CAN={admin:'\u0410\u0434\u043c\u0438\u043d \u0441\u043c\u043e\u0436\u0435\u0442: \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0443, \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438, \u0430\u0432\u0430\u0442\u0430\u0440\u044b, \u043e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u044f \u0438 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f. \u0412\u044b\u0434\u0430\u0432\u0430\u0442\u044c \u043c\u043e\u043d\u0435\u0442\u044b \u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u044b \u043d\u0435 \u0441\u043c\u043e\u0436\u0435\u0442.',senior:'\u0421\u0442\u0430\u0440\u0448\u0438\u0439 \u0430\u0434\u043c\u0438\u043d \u0441\u043c\u043e\u0436\u0435\u0442: \u0432\u044b\u0434\u0430\u0432\u0430\u0442\u044c \u043c\u043e\u043d\u0435\u0442\u044b \u0438 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u044b (\u0432 \u0442\u043e\u043c \u0447\u0438\u0441\u043b\u0435 \u0441\u0435\u0431\u0435), \u043f\u0440\u043e\u043c\u043e\u043a\u043e\u0434\u044b, \u0446\u0435\u043d\u044b \u043d\u043e\u043c\u0435\u0440\u043e\u0432, \u0431\u0430\u043d, \u043d\u0430\u0437\u043d\u0430\u0447\u0430\u0442\u044c \u0438 \u0441\u043d\u0438\u043c\u0430\u0442\u044c \u043e\u0431\u044b\u0447\u043d\u044b\u0445 \u0430\u0434\u043c\u0438\u043d\u043e\u0432. \u0412\u0441\u0435 \u0432\u044b\u0434\u0430\u0447\u0438 \u043f\u043e\u043f\u0430\u0434\u0443\u0442 \u0432 \u0436\u0443\u0440\u043d\u0430\u043b.'};
ACT.admRole=el=>{const r=el.dataset.r;confirmSheet(r?'\u041d\u0430\u0437\u043d\u0430\u0447\u0438\u0442\u044c: '+ROLE_LBL[r]+'?':'\u0421\u043d\u044f\u0442\u044c \u043f\u0440\u0430\u0432\u0430?',r?ROLE_CAN[r]:'','\u0414\u0430',()=>run('adm.role',{uid:el.dataset.uid,role:r},{ok:admLoad}))};
// \u0436\u0443\u0440\u043d\u0430\u043b \u0432\u044b\u0434\u0430\u0447 \u2014 \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0443
function admLog(){
  const l=adm.log;if(!l)return'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>';if(!l.length)return'<div class="empty">\u0412\u044b\u0434\u0430\u0447 \u043f\u043e\u043a\u0430 \u043d\u0435 \u0431\u044b\u043b\u043e</div>';
  return'<div class="rows">'+l.map(x=>'<div class="row" style="align-items:flex-start"><div class="mid"><div class="tt">'+esc(x.bn)+' <span class="badge b-adm">'+(ROLE_LBL[x.br]||'')+'</span></div><div class="ss" style="white-space:normal;color:var(--text)">'+esc(LOG_N[x.what]||x.what)+(x.to&&x.to!==x.by?' \u2192 '+esc(x.tn||x.to):' (\u0441\u0435\u0431\u0435)')+'</div>'+(x.g?'<div class="ss" style="white-space:normal;overflow-wrap:anywhere">'+(x.g.p?esc(logArg(x.g.p)):giveTxt(x.g))+'</div>':'')+'<div class="ey">'+ago(x.t)+'</div></div></div>').join('')+'</div>';
}
const LOG_N={admCoin:'\u043c\u043e\u043d\u0435\u0442\u044b',admKey:'\u043a\u043b\u044e\u0447\u0438',admSkin:'\u043f\u0440\u0435\u0434\u043c\u0435\u0442',admLvl:'\u0443\u0440\u043e\u0432\u0435\u043d\u044c \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430',admPrem:'Premium',admPlate:'\u043d\u043e\u043c\u0435\u0440','\u0431\u043b\u0430\u0442':'\u0431\u043b\u0430\u0442'};
// \u043f\u0430\u0440\u0430\u043c\u0435\u0442\u0440\u044b \u0432\u044b\u0434\u0430\u0447\u0438 \u0441\u0435\u0431\u0435: \u043c\u043e\u043d\u0435\u0442\u044b, \u043a\u043b\u044e\u0447\u0438, \u043f\u0440\u0435\u0434\u043c\u0435\u0442 \u2014 \u043f\u043e-\u0440\u0443\u0441\u0441\u043a\u0438, \u0430 \u043d\u0435 JSON
function logArg(t){try{const p=JSON.parse(t);if(p.n)return fmtN(p.n);if(p.v)return(SKINS[p.v]&&SKINS[p.v].n)||(L.STICKERS[p.v]&&L.STICKERS[p.v].n)||p.v;if(p.l!=null)return'\u0443\u0440\u043e\u0432\u0435\u043d\u044c '+p.l;return t}catch(e){return t}}
function giveTxt(g){const a=[];if(g.blat)a.push(fmtN(g.blat)+' \u0431\u043b\u0430\u0442\u0430');if(g.m)a.push(fmtN(g.m)+' \u043c\u043e\u043d\u0435\u0442');if(g.k)a.push(g.k+' \u043a\u043b\u044e\u0447\u0435\u0439');if(g.sc)a.push(g.sc+' \u043a\u0435\u0439\u0441\u043e\u0432 \u0441\u043a\u0438\u043d\u043e\u0432');if(g.tc)a.push(g.tc+' \u043a\u0435\u0439\u0441\u043e\u0432 \u043d\u0430\u043a\u043b\u0435\u0435\u043a');return a.join(', ')}
ACT.admGiftP=el=>{adm.giftTo=el.dataset.uid;adm.tab='gift';if(!Page.is('admin'))ACT.admin();else Page.renderTop()};
let muteF={uid:'',scope:'c'};
ACT.admMuteP=el=>{
  muteF={uid:el.dataset.uid,scope:'c'};
  Sheet.open({title:'\u041e\u0433\u0440\u0430\u043d\u0438\u0447\u0438\u0442\u044c '+(el.dataset.n||''),lead:'\u0427\u0442\u043e \u0437\u0430\u043a\u0440\u044b\u0442\u044c \u0438 \u043d\u0430 \u0441\u043a\u043e\u043b\u044c\u043a\u043e. \u0418\u0433\u0440\u043e\u043a \u043f\u043e\u043b\u0443\u0447\u0438\u0442 \u0443\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u0435.',body:
    '<div class="pad" style="margin-bottom:12px"><div class="segbox">'+[['c','\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438'],['m','\u0420\u044b\u043d\u043e\u043a'],['a','\u0410\u0432\u0430\u0442\u0430\u0440'],['t','\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430'],['all','\u0412\u0441\u0451']].map(s=>'<button class="'+(muteF.scope===s[0]?'on':'')+'" data-act="muteScope" data-s="'+s[0]+'">'+s[1]+'</button>').join('')+'</div></div>'+
    '<div class="group">'+[[60,'1 \u0447\u0430\u0441'],[1440,'1 \u0434\u0435\u043d\u044c'],[10080,'7 \u0434\u043d\u0435\u0439'],[43200,'30 \u0434\u043d\u0435\u0439'],[1e7,'\u041d\u0430\u0432\u0441\u0435\u0433\u0434\u0430'],[0,'\u0421\u043d\u044f\u0442\u044c \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u0435']].map(d=>'<button class="li noic" data-act="muteGo" data-m="'+d[0]+'"><span class="lt"'+(d[0]===0?' style="color:var(--green)"':'')+'>'+d[1]+'</span>'+ic('chev','chev')+'</button>').join('')+'</div>'});
};
ACT.muteScope=el=>{muteF.scope=el.dataset.s;qsa('[data-act=muteScope]').forEach(b=>b.classList.toggle('on',b===el))};
ACT.muteGo=el=>run('adm.mute',{uid:muteF.uid,scope:muteF.scope,min:+el.dataset.m},{ok:()=>{Sheet.close();admLoad();Prof.reload()}});

/* ---------- \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 ---------- */
function admSupport(){
  const l=adm.tickets;
  return'<div class="pad" style="margin-bottom:12px"><div class="segbox"><button class="'+(adm.tst==='active'?'on':'')+'" data-act="tkSt" data-s="active">\u041e\u0442\u043a\u0440\u044b\u0442\u044b\u0435</button><button class="'+(adm.tst==='closed'?'on':'')+'" data-act="tkSt" data-s="closed">\u0417\u0430\u043a\u0440\u044b\u0442\u044b\u0435</button></div></div>'+
    (!l?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':l.length?'<div class="rows">'+l.map(t=>'<button class="row" data-act="admTk" data-id="'+esc(t.id)+'"><span class="ico" style="background:'+(t.kind==='idea'?'var(--yellow)':t.kind==='avatar'||t.kind==='appeal'?'var(--orange)':t.kind==='bug'?'var(--red)':'var(--blue)')+'">'+ic(t.kind==='idea'?'sparkle':'chat')+'</span><div class="mid"><div class="tt">'+esc(TK_N[t.kind]||'\u041e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0435')+' \u00b7 '+esc(t.nick)+'</div><div class="ss">'+esc(t.subj)+'</div><div class="ey"><span style="color:'+TK_ST[t.status][1]+'">'+TK_ST[t.status][0]+'</span> \u00b7 ID '+pad8(t.num)+' \u00b7 '+ago(t.upd)+'</div></div>'+ic('chev','chev')+'</button>').join('')+'</div>':'<div class="empty">\u041e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0439 \u043d\u0435\u0442</div>');
}
ACT.tkSt=el=>{adm.tst=el.dataset.s;adm.tickets=null;Page.renderTop();admLoad()};
ACT.admTk=async el=>{
  const id=el.dataset.id;Sheet.open({title:'\u041e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0435',body:'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>',cls:'tall'});
  try{const r=await act('ticket',{id});adm.tk=r;renderAdmTk()}catch(e){Sheet.body('<div class="empty">'+esc(e.message)+'</div>')}
};
function renderAdmTk(){
  const d=adm.tk;const t=d.t;const img=d.msgs.find(m=>m.data);
  Sheet.body('<p class="lead" style="margin-top:0">'+esc(TK_N[t.kind]||'')+' \u043e\u0442 <button class="muted" data-act="profile" data-uid="'+esc(t.uid)+'" style="text-decoration:underline">'+esc(t.nick)+' \u00b7 ID '+pad8(t.num)+'</button></p>'+
    '<div class="thread">'+d.msgs.map(m=>'<div class="msg'+(m.adm?' adm':' me')+'"><div class="mh">'+(m.adm?'\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430':esc(m.nick))+' \u00b7 '+ago(m.t)+'</div><div class="mb">'+esc(m.text).replace(/\n/g,'<br>')+'</div>'+(m.data?'<img src="'+m.data+'" alt="" width="120" height="120" style="border-radius:12px;margin-top:8px">':'')+'</div>').join('')+'</div>'+
    (img&&t.status!=='closed'?'<div class="foot"><button class="btn green wide" data-act="admAvaAppeal" data-tid="'+esc(t.id)+'">\u041e\u0434\u043e\u0431\u0440\u0438\u0442\u044c \u0430\u0432\u0430\u0442\u0430\u0440 \u0438 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c</button></div>':'')+
    '<div class="field" style="margin-top:12px"><textarea class="inp" id="adm-tk-r" rows="3" maxlength="1000" placeholder="\u041e\u0442\u0432\u0435\u0442 \u0438\u0433\u0440\u043e\u043a\u0443"></textarea></div>'+
    '<div class="foot"><button class="btn pri wide" data-act="admTkReply" data-id="'+esc(t.id)+'">\u041e\u0442\u0432\u0435\u0442\u0438\u0442\u044c</button><button class="btn wide" data-act="admTkReply" data-id="'+esc(t.id)+'" data-close="1">\u041e\u0442\u0432\u0435\u0442\u0438\u0442\u044c \u0438 \u0437\u0430\u043a\u0440\u044b\u0442\u044c</button>'+(t.status!=='closed'?'<button class="btn wide" data-act="admTkClose" data-id="'+esc(t.id)+'">\u0417\u0430\u043a\u0440\u044b\u0442\u044c \u0431\u0435\u0437 \u043e\u0442\u0432\u0435\u0442\u0430</button>':'')+'</div>');
}
ACT.admTkReply=el=>{const text=val('adm-tk-r');if(!text){toast('\u041d\u0430\u043f\u0438\u0448\u0438\u0442\u0435 \u043e\u0442\u0432\u0435\u0442','err');return}run('adm.ticketMsg',{id:el.dataset.id,text,close:!!el.dataset.close},{btn:el,ok:()=>{Sheet.close();admLoad()}})};
ACT.admTkClose=el=>run('adm.ticketClose',{id:el.dataset.id},{btn:el,ok:()=>{Sheet.close();admLoad()}});
ACT.admAvaAppeal=el=>run('adm.avaOk',{tid:el.dataset.tid},{btn:el,ok:()=>{Sheet.close();admLoad()}});

/* ---------- \u0430\u0432\u0430\u0442\u0430\u0440\u044b ---------- */
function admAvas(){
  const l=adm.avas;
  return'<p class="note" style="margin:0 var(--g) 12px">\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u2014 \u0436\u0434\u0443\u0449\u0438\u0435 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438 (\u0438\u0445 \u043d\u0435 \u0432\u0438\u0434\u044f\u0442 \u0434\u0440\u0443\u0433\u0438\u0435 \u0438\u0433\u0440\u043e\u043a\u0438), \u043f\u043e\u0442\u043e\u043c \u043d\u043e\u0432\u044b\u0435 \u0437\u0430 3 \u0434\u043d\u044f.</p>'+(!l?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':l.length?'<div class="grid2">'+l.map(a=>'<div class="card p" style="margin:0;display:grid;gap:8px;justify-items:center;text-align:center"><img src="'+a.data+'" alt="" width="96" height="96" style="border-radius:50%"><div style="font:600 14px var(--f-ui)">'+esc(a.nick||'\u0418\u0433\u0440\u043e\u043a')+'</div><div class="muted" style="font-size:12px">ID '+pad8(a.num)+' \u00b7 '+ago(a.t)+'</div>'+(a.ok?'<span class="badge" style="background:var(--green);color:#fff">\u043e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d</span>':'<span class="badge" style="background:var(--orange);color:#fff">\u0436\u0434\u0451\u0442 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438</span>')+'<div style="display:flex;gap:6px">'+(a.ok?'':'<button class="pill" data-act="admAvaOk" data-uid="'+esc(a.uid)+'" style="background:var(--green);color:#fff">\u041e\u0434\u043e\u0431\u0440\u0438\u0442\u044c</button>')+'<button class="pill" data-act="admAvaP" data-uid="'+esc(a.uid)+'">\u0423\u0434\u0430\u043b\u0438\u0442\u044c</button></div></div>').join('')+'</div>':'<div class="empty">\u041e\u0447\u0435\u0440\u0435\u0434\u044c \u043f\u0443\u0441\u0442\u0430</div>');
}
ACT.admAvaOk=el=>run('adm.avaOk',{uid:el.dataset.uid},{ok:admLoad});

/* ---------- \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0438: \u043f\u043e\u0438\u0441\u043a \u043f\u043e ID \u0438 \u0436\u0430\u043b\u043e\u0431\u044b ---------- */
function admComments(){
  const r=adm.reports,f=adm.cfound;
  return'<div class="pad" style="display:flex;gap:8px;margin-bottom:12px"><input class="inp" id="adm-cq" placeholder="ID \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u044f, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 C00000012" autocapitalize="characters"><button class="btn md" data-act="admCFind" style="flex:none">'+ic('search')+'</button></div>'+
    (f?'<div class="card">'+cmtHTML(f,f.wall,!!f.parent)+'</div><div class="pad rowf" style="margin-top:8px"><button class="btn md" data-act="profile" data-uid="'+esc(f.wall)+'">\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0441\u0442\u0435\u043d\u0443</button><button class="btn md danger" data-act="admCDel" data-id="'+esc(f.id)+'">\u0423\u0434\u0430\u043b\u0438\u0442\u044c</button></div>':'')+
    '<div class="sec">\u0416\u0430\u043b\u043e\u0431\u044b</div>'+(!r?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':r.length?'<div class="rows">'+r.map(c=>'<div class="row" style="align-items:flex-start"><div class="mid"><div class="tt">'+esc(c.nick)+' <span class="badge" style="background:var(--red);color:#fff">'+c.n+'</span></div><div class="ss" style="white-space:normal;color:var(--text)">'+esc(c.text)+'</div><div class="ey">C'+pad8(c.num)+' \u00b7 '+ago(c.t)+'</div><div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><button class="pill" data-act="admCDel" data-id="'+esc(c.id)+'" style="background:var(--red);color:#fff">\u0423\u0434\u0430\u043b\u0438\u0442\u044c</button><button class="pill" data-act="admCOk" data-id="'+esc(c.id)+'">\u041e\u0441\u0442\u0430\u0432\u0438\u0442\u044c</button><button class="pill" data-act="profile" data-uid="'+esc(c.author)+'">\u0410\u0432\u0442\u043e\u0440</button><button class="pill" data-act="admMuteP" data-uid="'+esc(c.author)+'" data-n="'+esc(c.nick)+'">\u041e\u0433\u0440\u0430\u043d\u0438\u0447\u0438\u0442\u044c</button></div></div></div>').join('')+'</div>':'<div class="empty">\u0416\u0430\u043b\u043e\u0431 \u043d\u0435\u0442</div>')+
    '<div class="sec">\u0420\u044b\u043d\u043e\u043a</div><div class="group"><button class="li" data-act="admOpenMk"><span class="lic" style="background:var(--blue)">'+ic('cart')+'</span><span class="lt">\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0440\u044b\u043d\u043e\u043a: \u0441\u043d\u044f\u0442\u044c \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u044b\u0439 \u043b\u043e\u0442</span>'+ic('chev','chev')+'</button>'+(isOwner()?'<button class="li" data-act="admWipe"><span class="lic" style="background:var(--red)">'+ic('trash')+'</span><span class="lt">\u0421\u043d\u044f\u0442\u044c \u0432\u0441\u0435 \u043b\u043e\u0442\u044b ('+(Net.open.length+(Net.groups||[]).reduce((s,g)=>s+(g.cnt||0),0))+')</span></button>':'')+'</div>';
}
ACT.admCFind=async el=>{try{const r=await act('adm.comment',{q:val('adm-cq')});adm.cfound=Object.assign(r.c,{reply_to:null});Page.renderTop()}catch(e){toast(e.message,'err')}};
ACT.admCDel=el=>run('adm.cdel',{id:el.dataset.id},{ok:()=>{adm.cfound=null;admLoad()}});
ACT.admCOk=el=>run('adm.clearRep',{id:el.dataset.id},{ok:admLoad});
ACT.admOpenMk=()=>{Page.clear();shopSeg='market';mk.tab='market';Tabs.go('shop');RENDER.shop()};
ACT.admWipe=()=>confirmSheet('\u0421\u043d\u044f\u0442\u044c \u0432\u0441\u0435 \u043b\u043e\u0442\u044b?','\u0412\u0441\u0435 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u044b \u0432\u0435\u0440\u043d\u0443\u0442\u0441\u044f \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u0430\u043c.','\u0421\u043d\u044f\u0442\u044c \u0432\u0441\u0451',()=>run('adm.wipe',{},{ok:()=>loadPub('market')}),true);

/* ---------- \u044d\u043a\u043e\u043d\u043e\u043c\u0438\u043a\u0430 (2.6.5 + \u041e\u0441\u043d\u043e\u0432\u0430 Economy 2.0) ---------- */
const sumK=(v,p)=>Object.keys(v||{}).filter(k=>k.startsWith(p)).reduce((s,k)=>s+(Number(v[k])||0),0);
const ECON_RANGES=[['24h','24 \u0447'],['7d','7 \u0434\u043d\u0435\u0439'],['30d','\u041c\u0435\u0441\u044f\u0446'],['all','\u0412\u0441\u0451 \u0432\u0440\u0435\u043c\u044f']];
ACT.admERange=el=>{
  const r=el.dataset.r||'7d';adm.erange=r;Haptic.tick();
  if(r==='all'&&!adm.econAll){Page.renderTop();admLoad();return}
  Page.renderTop();
};
function netSpan(n,sfx){
  const col=n>0?'var(--green)':n<0?'var(--red)':'var(--text2)';
  return'<b style="color:'+col+'">'+(n>0?'+':'')+fmtN(n)+(sfx||'')+'</b>';
}
function econBuckets(e){
  if(adm.erange==='24h'){
    const hrs=e.hours||[];
    return hrs.map(h=>({xLabel:fmtHourShort(h.h),tipL:fmtHourFull(h.h),v:h.v||{}}));
  }
  const src=adm.erange==='all'?(adm.econAll||e):e;
  const ser=(src.series&&src.series.length)?src.series:(e.days||[]).slice().reverse();
  const cut=adm.erange==='7d'?ser.slice(-7):adm.erange==='30d'?ser.slice(-30):ser;
  return cut.map(d=>({xLabel:fmtDayShort(d.d),tipL:fmtDayShort(d.d)+' '+d.d.slice(0,4),v:d.v||{}}));
}
function admEcon(){
  const e=adm.econ;if(!e)return'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>';
  const bks=econBuckets(e);
  let cIn=0,cOut=0,bIn=0,bOut=0,bStars=0,bFree=0,starsN=0,refundsN=0,depPut=0,depTake=0,bankInt=0,bankPen=0,bVol=0,bTrans=0,bFee=0,bResLock=0,bResUnlock=0,trN=0;
  const coinPts=bks.map(b=>{
    const v=b.v,yi=sumK(v,'in:'),yo=sumK(v,'out:')+(v.fee||0),net=yi-yo;
    cIn+=yi;cOut+=yo;
    depPut+=v['dep:put']||0;depTake+=v['dep:take']||0;bankInt+=v['in:bankInt']||0;bankPen+=v['out:bankPen']||0;
    return{xLabel:b.xLabel,y:yi,y2:yo,tipL:b.tipL,tipR:'<span style="color:var(--green)">+'+shortN(yi)+'</span> / <span style="color:var(--red)">\u2212'+shortN(yo)+'</span> \u00b7 '+netSpan(net)};
  });
  const blatPts=bks.map(b=>{
    const v=b.v,yi=sumK(v,'bin:'),yo=sumK(v,'bout:')+(v.bfee||0),net=yi-yo;
    const bs=v['bin:donate']||0,bf=Math.max(0,yi-bs);
    bIn+=yi;bOut+=yo;bStars+=bs;bFree+=bf;starsN+=v.stars||0;refundsN+=v.refunds||0;
    bVol+=v['btrade:vol']||0;bTrans+=v.btransfer||0;bFee+=v.bfee||0;bResLock+=v['bres:lock']||0;bResUnlock+=v['bres:unlock']||0;trN+=v['trade:n']||0;
    return{xLabel:b.xLabel,y:yi,y2:yo,tipL:b.tipL,tipR:'<span style="color:var(--green)">+'+fmtN(yi)+'</span> / <span style="color:var(--red)">\u2212'+fmtN(yo)+'</span> \u00b7 '+netSpan(net,' \u0431\u043b.')};
  });
  const cChart=lineChartHTML({
    pts:coinPts,
    defL:'\u0418\u0442\u043e\u0433 \u0437\u0430 \u043f\u0435\u0440\u0438\u043e\u0434',
    defR:'<span style="color:var(--green)">+'+shortN(cIn)+'</span> / <span style="color:var(--red)">\u2212'+shortN(cOut)+'</span> \u00b7 '+netSpan(cIn-cOut),
    c1:'var(--green)',fill1:'rgba(48,209,88,.11)',c2:'var(--red)',
    yFmt:shortN,aria:'\u0413\u0440\u0430\u0444\u0438\u043a \u043c\u043e\u043d\u0435\u0442: \u0441\u043e\u0437\u0434\u0430\u043d\u043e \u0438 \u0441\u043e\u0436\u0436\u0435\u043d\u043e',
    legend:'<span style="color:var(--green)">\u25cf \u0441\u043e\u0437\u0434\u0430\u043d\u043e</span> \u00b7 <span style="color:var(--red)">\u25cf \u0441\u043e\u0436\u0436\u0435\u043d\u043e</span> \u00b7 \u0432\u0435\u0434\u0438\u0442\u0435 \u043f\u0430\u043b\u044c\u0446\u0435\u043c \u043f\u043e \u0433\u0440\u0430\u0444\u0438\u043a\u0443'
  });
  const bChart=lineChartHTML({
    pts:blatPts,
    defL:'\u0418\u0442\u043e\u0433 \u0437\u0430 \u043f\u0435\u0440\u0438\u043e\u0434',
    defR:'<span style="color:var(--green)">+'+fmtN(bIn)+'</span> / <span style="color:var(--red)">\u2212'+fmtN(bOut)+'</span> \u00b7 '+netSpan(bIn-bOut,' \u0431\u043b.'),
    c1:'var(--green)',fill1:'rgba(48,209,88,.11)',c2:'var(--red)',
    yFmt:shortN,aria:'\u0413\u0440\u0430\u0444\u0438\u043a \u0431\u043b\u0430\u0442\u0430: \u0441\u043e\u0437\u0434\u0430\u043d\u043e \u0438 \u0441\u043e\u0436\u0436\u0435\u043d\u043e',
    legend:'<span style="color:var(--green)">\u25cf \u0441\u043e\u0437\u0434\u0430\u043d\u043e</span> \u00b7 <span style="color:var(--red)">\u25cf \u0441\u043e\u0436\u0436\u0435\u043d\u043e (\u0432\u0438\u0442\u0440\u0438\u043d\u0430, \u043a\u043e\u043c\u0438\u0441\u0441\u0438\u0438, \u0432\u043e\u0437\u0432\u0440\u0430\u0442\u044b)</span>'
  });
  const t0=(e.days&&e.days[0]&&e.days[0].v)||{};
  const tIn=sumK(t0,'in:'),tOut=sumK(t0,'out:'),tFee=t0.fee||0,tBb=(t0['in:quick']||0)+(t0['in:bulk']||0)+(t0['in:sellInv']||0);
  const sup=e.supply||null;
  const flags=Array.isArray(e.flags)?e.flags:[];
  const sales=Array.isArray(e.sales)?e.sales:[];
  const li=(n,v,c)=>'<div class="li noic"><span class="lt">'+n+'</span><span class="lv num"'+(c?' style="color:'+c+'"':'')+'>'+v+'</span></div>';
  return'<div class="stats3"><div class="stat"><b>'+e.active.day+'</b><span>\u0441\u0435\u0433\u043e\u0434\u043d\u044f</span></div><div class="stat"><b>'+e.active.week+'</b><span>\u0437\u0430 7 \u0434\u043d\u0435\u0439</span></div><div class="stat"><b>'+e.active.all+'</b><span>\u0432\u0441\u0435\u0433\u043e \u0438\u0433\u0440\u043e\u043a\u043e\u0432</span></div></div>'+
    '<div class="pad" style="margin-top:14px"><div class="segbox">'+ECON_RANGES.map(r=>'<button class="'+(adm.erange===r[0]?'on':'')+'" data-act="admERange" data-r="'+r[0]+'">'+r[1]+'</button>').join('')+'</div></div>'+
    '<p class="note" style="margin-top:6px">\u041f\u043e\u0447\u0430\u0441\u043e\u0432\u044b\u0435 \u0434\u0430\u043d\u043d\u044b\u0435 \u0441\u043e\u0431\u0438\u0440\u0430\u044e\u0442\u0441\u044f \u043d\u0430\u0447\u0438\u043d\u0430\u044f \u0441 \u0432\u044b\u0445\u043e\u0434\u0430 2.6.5. \u0412\u0435\u0434\u0438\u0442\u0435 \u043f\u0430\u043b\u044c\u0446\u0435\u043c \u043f\u043e \u043b\u044e\u0431\u043e\u043c\u0443 \u0433\u0440\u0430\u0444\u0438\u043a\u0443 \u0434\u043b\u044f \u0442\u043e\u0447\u043d\u044b\u0445 \u0446\u0438\u0444\u0440.</p>'+
    '<div class="sec">\u041c\u043e\u043d\u0435\u0442\u044b: \u0441\u043e\u0437\u0434\u0430\u043d\u043e \u0438 \u0441\u043e\u0436\u0436\u0435\u043d\u043e</div><div class="card p">'+cChart+'</div>'+
    '<div class="sec">\u0411\u043b\u0430\u0442: \u0441\u043e\u0437\u0434\u0430\u043d\u043e \u0438 \u0441\u043e\u0436\u0436\u0435\u043d\u043e</div><div class="card p">'+bChart+'</div>'+
    '<div class="sec">\u0411\u043b\u0430\u0442: Stars \u0438 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0435 \u0432\u044b\u0434\u0430\u0447\u0438</div><div class="group">'+
      li('\u041f\u0440\u043e\u0434\u0430\u043d\u043e \u0437\u0430 Stars / \u0432\u044b\u0434\u0430\u043d\u043e \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e','<b style="color:var(--stars)">'+fmtN(bStars)+' \u0431\u043b.</b>'+(starsN?' ('+fmtN(starsN)+' \u2605)':'')+' / <b style="color:var(--teal)">'+fmtN(bFree)+' \u0431\u043b.</b>')+
      li('\u041f\u0440\u043e\u0434\u0430\u043d\u043e \u0431\u043b\u0430\u0442\u0430 \u0437\u0430 Stars',fmtN(bStars)+' \u0431\u043b.'+(starsN?' \u00b7 '+fmtN(starsN)+' \u2605':''),'var(--green)')+
      li('\u0412\u044b\u0434\u0430\u043d\u043e \u0431\u043b\u0430\u0442\u0430 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e (\u0430\u0434\u043c\u0438\u043d\u043a\u0430, \u0440\u0435\u0444\u0435\u0440\u0430\u043b\u044b, \u0441\u0435\u0437\u043e\u043d)',fmtN(bFree)+' \u0431\u043b.','var(--teal)')+
      (refundsN?li('\u0412\u043e\u0437\u0432\u0440\u0430\u0442\u044b Stars \u0437\u0430 \u043f\u0435\u0440\u0438\u043e\u0434',fmtN(refundsN)+' \u2605','var(--red)'):'')+
    '</div>'+
    (sup?'<div class="sec">\u041e\u0441\u043d\u043e\u0432\u0430 Economy 2.0 \u00b7 \u0421\u0432\u0435\u0440\u043a\u0430 \u043c\u0430\u0441\u0441\u044b</div><div class="group">'+
      li('\u0421\u0432\u0435\u0440\u043a\u0430 \u0434\u0435\u043d\u0435\u0436\u043d\u043e\u0439 \u043c\u0430\u0441\u0441\u044b',sup.ok?'<span style="color:var(--green);font-weight:700">\u0421\u0445\u043e\u0434\u0438\u0442\u0441\u044f (0 / 0)</span>':'<span style="color:var(--orange);font-weight:700">\u0394 \u043c\u043e\u043d\u0435\u0442 '+fmtN(sup.coinDiff)+' \u00b7 \u0394 \u0431\u043b. '+fmtN(sup.blatDiff)+'</span>')+
      li('\u041c\u043e\u043d\u0435\u0442\u044b \u0432 \u043e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0438 (\u0432\u0441\u0435\u0433\u043e)',fmtN(sup.coinsSupply))+
      li('\u2014 \u043d\u0430 \u0431\u0430\u043b\u0430\u043d\u0441\u0430\u0445 / \u0432\u043e \u0432\u043a\u043b\u0430\u0434\u0430\u0445 \u0431\u0430\u043d\u043a\u0430',shortN(sup.coinsBal)+' / '+shortN(sup.coinsBank))+
      (sup.coinsDebt?li('\u2014 \u0434\u043e\u043b\u0433\u0438 \u043f\u043e \u0432\u043e\u0437\u0432\u0440\u0430\u0442\u0430\u043c Stars','\u2212'+fmtN(sup.coinsDebt),'var(--red)'):'')+
      li('\u0422\u0435\u043b\u043e \u0432\u043a\u043b\u0430\u0434\u043e\u0432 \u0437\u0430 \u043f\u0435\u0440\u0438\u043e\u0434 (\u043d\u0435 \u0441\u0436\u0438\u0433\u0430\u043d\u0438\u0435)','\u0432\u043b\u043e\u0436\u0435\u043d\u043e '+shortN(depPut)+' \u00b7 \u0441\u043d\u044f\u0442\u043e '+shortN(depTake))+
      li('\u041f\u0440\u043e\u0446\u0435\u043d\u0442\u044b / \u0448\u0442\u0440\u0430\u0444\u044b \u0431\u0430\u043d\u043a\u0430 \u0437\u0430 \u043f\u0435\u0440\u0438\u043e\u0434','+'+fmtN(bankInt)+' / \u2212'+fmtN(bankPen))+
      li('\u0411\u043b\u0430\u0442 \u0432 \u043e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0438 (\u0432\u0441\u0435\u0433\u043e)',fmtN(sup.blatSupply)+' \u0431\u043b.')+
      li('\u2014 \u043d\u0430 \u0440\u0443\u043a\u0430\u0445 (\u0443\u0434\u0435\u0440\u0436\u0430\u043d\u043e Stars) / \u0432 \u0437\u0430\u044f\u0432\u043a\u0430\u0445',fmtN(sup.blatBal)+' ('+fmtN(sup.blatHolds)+') / '+fmtN(sup.blatOrders)+' \u0431\u043b.')+
      li('\u0420\u044b\u043d\u043e\u043a: \u043e\u0431\u043e\u0440\u043e\u0442 P2P / \u043a\u043e\u043c\u0438\u0441\u0441\u0438\u044f \u0441\u043e\u0436\u0436\u0435\u043d\u0430',fmtN(bVol)+' \u0431\u043b. ('+trN+' \u0441\u0434.) / \u2212'+fmtN(bFee)+' \u0431\u043b.')+
      li('\u0420\u0435\u0437\u0435\u0440\u0432\u044b \u0437\u0430\u044f\u0432\u043e\u043a (\u0431\u043b\u043e\u043a / \u0432\u043e\u0437\u0432\u0440\u0430\u0442)',fmtN(bResLock)+' / '+fmtN(bResUnlock)+' \u0431\u043b.')+
    '</div>':'')+
    '<div class="sec">\u041c\u043e\u043d\u0435\u0442\u044b \u0438 \u043a\u043b\u044e\u0447\u0438 \u0441\u0435\u0433\u043e\u0434\u043d\u044f</div><div class="group">'+
      li('\u0421\u043e\u0437\u0434\u0430\u043d\u043e \u043c\u043e\u043d\u0435\u0442',fmtN(tIn),'var(--green)')+li('\u0421\u043e\u0436\u0436\u0435\u043d\u043e (\u043f\u043e\u043a\u0443\u043f\u043a\u0438, \u043a\u0435\u0439\u0441\u044b, \u0441\u0442\u0430\u0432\u043a\u0438)',fmtN(tOut+tFee),'var(--red)')+li('\u0411\u0430\u043b\u0430\u043d\u0441 \u0434\u043d\u044f',(tIn-tOut-tFee>=0?'+':'')+fmtN(tIn-tOut-tFee))+
      li('\u0421\u043a\u0443\u043f\u0449\u0438\u043a \u0432\u044b\u043f\u043b\u0430\u0442\u0438\u043b',fmtN(tBb))+li('\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b \u0432\u044b\u043f\u043b\u0430\u0442\u0438\u043b\u0438',fmtN(t0['in:runEnd']||0))+li('\u0415\u0436\u0435\u0434\u043d\u0435\u0432\u043d\u044b\u0435 \u043d\u0430\u0433\u0440\u0430\u0434\u044b',fmtN(t0['in:dayClaim']||0))+li('\u041f\u043e\u0442\u0440\u0430\u0447\u0435\u043d\u043e \u043d\u0430 \u043a\u0435\u0439\u0441\u044b',fmtN(t0['out:open']||0))+li('\u041e\u0442\u043a\u0440\u044b\u0442\u043e \u043a\u0435\u0439\u0441\u043e\u0432',fmtN(t0['n:open']||0))+li('\u0420\u0435\u0434\u043a\u0438\u0435 \u0432\u044b\u043f\u0430\u0434\u0435\u043d\u0438\u044f',fmtN(t0.rare||0))+
      li('\u0411\u043e\u043d\u0443\u0441\u044b \u043f\u043e \u043a\u043e\u0434\u0443 \u0430\u0432\u0442\u043e\u0440\u0430',fmtN(t0['in:donate']||0))+li('\u041a\u043b\u044e\u0447\u0438: \u0432\u044b\u0434\u0430\u043d\u043e / \u043f\u043e\u0442\u0440\u0430\u0447\u0435\u043d\u043e',fmtN(sumK(t0,'kin:'))+' / '+fmtN(sumK(t0,'kout:')))+'</div>'+
    '<div class="sec">\u041f\u043e\u0434\u043e\u0437\u0440\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u0441\u0434\u0435\u043b\u043a\u0438 <small>'+flags.length+'</small></div>'+
      (flags.length?'<div class="rows">'+flags.slice(0,25).map(x=>'<div class="row" style="align-items:flex-start"><div class="mid"><div class="tt" style="white-space:normal">'+esc(flagItemName(x))+' \u00b7 '+BLAT(x.price)+'</div><div class="ss" style="white-space:normal">\u041f\u0440\u043e\u0434\u0430\u0432\u0435\u0446: '+esc(x.snick||x.seller)+' \u2192 \u041f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044c: '+esc(x.bnick||x.buyer)+'</div><div class="ey">'+(x.t?ago(Number(x.t)):'')+' \u00b7 \u0433\u0440\u0430\u043d\u0438\u0446\u0430 \u043a\u043e\u0440\u0438\u0434\u043e\u0440\u0430 \u0438\u043b\u0438 \u0447\u0430\u0441\u0442\u044b\u0435 \u0441\u0434\u0435\u043b\u043a\u0438 \u043f\u0430\u0440\u044b \u00b7 \u0438\u0441\u043a\u043b\u044e\u0447\u0435\u043d\u0430 \u0438\u0437 \u0433\u0440\u0430\u0444\u0438\u043a\u043e\u0432 \u0446\u0435\u043d</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="pill" data-act="profile" data-uid="'+esc(x.seller)+'">\u041f\u0440\u043e\u0434\u0430\u0432\u0435\u0446</button><button class="pill" data-act="profile" data-uid="'+esc(x.buyer)+'">\u041f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044c</button></div></div></div>').join('')+'</div>':'<div class="empty">\u041f\u043e\u0434\u043e\u0437\u0440\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u0441\u0434\u0435\u043b\u043e\u043a \u043d\u0435\u0442</div>')+
    '<div class="sec">\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043d\u043d\u044b\u0435 \u0441\u0434\u0435\u043b\u043a\u0438 <small>'+sales.length+'</small></div>'+
      (sales.length?'<div class="rows">'+sales.slice(0,15).map(x=>'<div class="row" style="align-items:flex-start"><div class="mid"><div class="tt" style="white-space:normal">'+esc(flagItemName(x))+' \u00b7 '+BLAT(x.price)+(x.flagged?' <span class="badge" style="background:rgba(255,159,10,.2);color:var(--orange)">\u0432\u043d\u0435 \u0433\u0440\u0430\u0444\u0438\u043a\u0430</span>':'')+'</div><div class="ss" style="white-space:normal">\u041f\u0440\u043e\u0434\u0430\u0432\u0435\u0446 '+esc(x.snick||x.seller)+' \u2192 \u041f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044c '+esc(x.bnick||x.buyer)+' \u00b7 \u043a\u043e\u043c\u0438\u0441\u0441\u0438\u044f \u2212'+fmtN(x.fee)+' \u0431\u043b.</div><div class="ey">'+ago(x.t)+'</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="pill" data-act="profile" data-uid="'+esc(x.seller)+'">\u041f\u0440\u043e\u0434\u0430\u0432\u0435\u0446</button><button class="pill" data-act="profile" data-uid="'+esc(x.buyer)+'">\u041f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044c</button></div></div></div>').join('')+'</div>':'<div class="empty">\u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043d\u043d\u044b\u0445 \u0441\u0434\u0435\u043b\u043e\u043a \u043d\u0430 \u0431\u043b\u0430\u0442\u0435 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442</div>')+
    '<p class="note">\u041f\u0435\u0440\u0435\u0432\u043e\u0434\u044b \u043c\u0435\u0436\u0434\u0443 \u0438\u0433\u0440\u043e\u043a\u0430\u043c\u0438 \u0438 \u0442\u0435\u043b\u043e \u0431\u0430\u043d\u043a\u043e\u0432\u0441\u043a\u0438\u0445 \u0432\u043a\u043b\u0430\u0434\u043e\u0432 \u0443\u0447\u0438\u0442\u044b\u0432\u0430\u044e\u0442\u0441\u044f \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e \u043e\u0442 \u044d\u043c\u0438\u0441\u0441\u0438\u0438 \u0438 \u0441\u0436\u0438\u0433\u0430\u043d\u0438\u044f. \u041f\u043e\u0434\u043e\u0437\u0440\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u0441\u0434\u0435\u043b\u043a\u0438 (flagged) \u043d\u0435 \u0432\u043b\u0438\u044f\u044e\u0442 \u043d\u0430 \u043c\u0435\u0434\u0438\u0430\u043d\u043d\u044b\u0435 \u0433\u0440\u0430\u0444\u0438\u043a\u0438 \u0440\u044b\u043d\u043a\u0430.</p>';
}

/* ---------- \u0432\u044b\u0434\u0430\u0447\u0430 \u0441\u0435\u0431\u0435 + \u00ab\u041d\u043e\u043c\u0435\u0440 \u0441\u0435\u0431\u0435\u00bb 2.6.5 ---------- */
let apF={c:'ru',text:'',b:'',eu:'D',city:'B',letters:'',digits:'',m:0,w:1,f:'',pt:''};
const AP_HINTS={
  ru:'\u0424\u043e\u0440\u043c\u0430\u0442 \u0420\u0424: \u0431\u0443\u043a\u0432\u0430, 3 \u0446\u0438\u0444\u0440\u044b, 2 \u0431\u0443\u043a\u0432\u044b \u0438 \u0440\u0435\u0433\u0438\u043e\u043d (2\u20133 \u0446\u0438\u0444\u0440\u044b). \u0414\u043e\u043f\u0443\u0441\u0442\u0438\u043c\u044b \u0431\u0443\u043a\u0432\u044b \u0410 \u0412 \u0415 \u041a \u041c \u041d \u041e \u0420 \u0421 \u0422 \u0423 \u0425 \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: \u0410 777 \u0410\u0410 777',
  ua:'\u0424\u043e\u0440\u043c\u0430\u0442 \u0423\u043a\u0440\u0430\u0438\u043d\u044b: 2 \u0431\u0443\u043a\u0432\u044b \u043e\u0431\u043b\u0430\u0441\u0442\u0438, 4 \u0446\u0438\u0444\u0440\u044b, 2 \u0431\u0443\u043a\u0432\u044b \u0441\u0435\u0440\u0438\u0438 \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: AA 7777 AA',
  kz:'\u0424\u043e\u0440\u043c\u0430\u0442 \u041a\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043d\u0430: 3 \u0446\u0438\u0444\u0440\u044b, 3 \u0431\u0443\u043a\u0432\u044b (\u0431\u0435\u0437 I, J, Q, W) \u0438 \u0440\u0435\u0433\u0438\u043e\u043d 01\u201320 \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: 777 AAA 01',
  us:'\u0424\u043e\u0440\u043c\u0430\u0442 \u0421\u0428\u0410: 3 \u0431\u0443\u043a\u0432\u044b (\u0431\u0435\u0437 I, O, Q), 4 \u0446\u0438\u0444\u0440\u044b \u0438 \u043a\u043e\u0434 \u0448\u0442\u0430\u0442\u0430 \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: ABC 1234 CA',
  ae:'\u0424\u043e\u0440\u043c\u0430\u0442 \u0414\u0443\u0431\u0430\u044f: 1\u20132 \u043b\u0430\u0442\u0438\u043d\u0441\u043a\u0438\u0435 \u0431\u0443\u043a\u0432\u044b \u043a\u043e\u0434\u0430 \u0438 1\u20135 \u0446\u0438\u0444\u0440 (\u043f\u0435\u0440\u0432\u0430\u044f \u043d\u0435 0) \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: A 777',
  sp:'\u041e\u0441\u043e\u0431\u044b\u0439 \u043d\u043e\u043c\u0435\u0440: \u043f\u0440\u043e\u0438\u0437\u0432\u043e\u043b\u044c\u043d\u044b\u0439 \u0442\u0435\u043a\u0441\u0442 \u0434\u043e 12 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432 \u0438 \u0431\u0430\u0437\u043e\u0432\u0430\u044f \u0446\u0435\u043d\u0430 \u0432 \u043c\u043e\u043d\u0435\u0442\u0430\u0445',
  'eu:D':'\u0413\u0435\u0440\u043c\u0430\u043d\u0438\u044f (D): \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0433\u043e\u0440\u043e\u0434, \u0432\u0432\u0435\u0434\u0438\u0442\u0435 1\u20132 \u0431\u0443\u043a\u0432\u044b \u0441\u0435\u0440\u0438\u0438 (\u0431\u0435\u0437 Q) \u0438 1\u20134 \u0446\u0438\u0444\u0440\u044b \u0431\u0435\u0437 \u0432\u0435\u0434\u0443\u0449\u0435\u0433\u043e \u043d\u0443\u043b\u044f \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: B \u00b7 AB \u00b7 777',
  'eu:F':'\u0424\u0440\u0430\u043d\u0446\u0438\u044f (F): 4 \u0431\u0443\u043a\u0432\u044b (2 \u0434\u043e \u0438 2 \u043f\u043e\u0441\u043b\u0435 \u0446\u0438\u0444\u0440, \u0431\u0435\u0437 I, O, U) \u0438 3 \u0446\u0438\u0444\u0440\u044b \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: ABCD \u0438 777 \u2192 AB-777-CD',
  'eu:I':'\u0418\u0442\u0430\u043b\u0438\u044f (I): 4 \u0431\u0443\u043a\u0432\u044b (2 \u0434\u043e \u0438 2 \u043f\u043e\u0441\u043b\u0435 \u0446\u0438\u0444\u0440, \u0431\u0435\u0437 I, O, U) \u0438 3 \u0446\u0438\u0444\u0440\u044b \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: AB777CD',
  'eu:E':'\u0418\u0441\u043f\u0430\u043d\u0438\u044f (E): 4 \u0446\u0438\u0444\u0440\u044b \u0438 3 \u0441\u043e\u0433\u043b\u0430\u0441\u043d\u044b\u0435 \u0431\u0443\u043a\u0432\u044b (\u0431\u0435\u0437 \u0433\u043b\u0430\u0441\u043d\u044b\u0445 A, E, I, O, U \u0438 Q) \u00b7 \u043f\u0440\u0438\u043c\u0435\u0440: 7777 \u0438 BCD'
};
const AP_PH={ru:'\u0410 777 \u0410\u0410 777',ua:'AA 7777 AA',kz:'777 AAA 01',us:'ABC 1234 CA',ae:'A 777',sp:'\u042d\u041c\u041e\u0426\u0418\u0418 777'};
const RU_CYR_MAP={A:'\u0410',B:'\u0412',E:'\u0415',K:'\u041a',M:'\u041c',H:'\u041d',O:'\u041e',P:'\u0420',C:'\u0421',T:'\u0422',Y:'\u0423',X:'\u0425'};
function maskPlateText(c,raw){
  if(c==='sp')return String(raw||'').toUpperCase().replace(/[^0-9A-Z\u0410-\u042f\u0401\- ]/gi,'').slice(0,12);
  const s=String(raw||'').toUpperCase().replace(/[\s\-\u00b7.]+/g,'');
  if(c==='ru'){
    const u=s.replace(/[ABEKMHOPCTYX]/g,ch=>RU_CYR_MAP[ch]).slice(0,9);
    const m=u.match(/^([\u0410\u0412\u0415\u041a\u041c\u041d\u041e\u0420\u0421\u0422\u0423\u0425])(\d{0,3})([\u0410\u0412\u0415\u041a\u041c\u041d\u041e\u0420\u0421\u0422\u0423\u0425]{0,2})(\d{0,3})$/);
    if(!m)return u;
    return[m[1],m[2],m[3],m[4]].filter(Boolean).join(' ');
  }
  const lat=s.replace(/[\u0410\u0412\u0415\u041a\u041c\u041d\u041e\u0420\u0421\u0422\u0423\u0425\u0418\u0406]/g,ch=>L.LOOK_LAT[ch]||ch);
  if(c==='ua'){
    const u=lat.slice(0,8),m=u.match(/^([A-Z]{0,2})(\d{0,4})([A-Z]{0,2})$/);
    return m?[m[1],m[2],m[3]].filter(Boolean).join(' '):u;
  }
  if(c==='kz'){
    const u=lat.slice(0,8),m=u.match(/^(\d{0,3})([A-Z]{0,3})(\d{0,2})$/);
    return m?[m[1],m[2],m[3]].filter(Boolean).join(' '):u;
  }
  if(c==='us'){
    const u=lat.slice(0,9),m=u.match(/^([A-Z]{0,3})(\d{0,4})([A-Z]{0,2})$/);
    return m?[m[1],m[2],m[3]].filter(Boolean).join(' '):u;
  }
  if(c==='ae'){
    const u=lat.slice(0,7),m=u.match(/^([A-Z]{0,2})(\d{0,5})$/);
    return m?[m[1],m[2]].filter(Boolean).join(' '):u;
  }
  return lat.slice(0,12);
}
function admSelf(){
  const isEu=apF.c==='eu',isSp=apF.c==='sp',isDe=isEu&&apF.eu==='D';
  const hint=AP_HINTS[isEu?'eu:'+apF.eu:apF.c]||AP_HINTS.ru;
  const letMax=apF.eu==='D'?2:apF.eu==='E'?3:4,digMax=apF.eu==='D'||apF.eu==='E'?4:3;
  const letPh=apF.eu==='D'?'AB (1\u20132 \u0431\u0443\u043a\u0432\u044b)':apF.eu==='E'?'BCD (3 \u0441\u043e\u0433\u043b.)':'ABCD (4 \u0431\u0443\u043a\u0432\u044b)';
  const digPh=apF.eu==='D'?'777 (1\u20134 \u0446\u0438\u0444\u0440\u044b)':apF.eu==='E'?'7777 (4 \u0446\u0438\u0444\u0440\u044b)':'777 (3 \u0446\u0438\u0444\u0440\u044b)';
  return'<div class="card p" style="display:grid;gap:10px">'+
    '<div class="rowf"><input class="inp num" id="as-coin" inputmode="numeric" placeholder="\u041c\u043e\u043d\u0435\u0442\u044b"><button class="btn md" data-act="admSelf" data-a="admCoin" data-i="as-coin" style="flex:none">\u0412\u044b\u0434\u0430\u0442\u044c</button></div>'+
    '<div class="rowf"><input class="inp num" id="as-key" inputmode="numeric" placeholder="\u041a\u043b\u044e\u0447\u0438"><button class="btn md" data-act="admSelf" data-a="admKey" data-i="as-key" style="flex:none">\u0412\u044b\u0434\u0430\u0442\u044c</button></div>'+
    '<div class="rowf"><input class="inp num" id="as-lvl" inputmode="numeric" placeholder="\u0423\u0440\u043e\u0432\u0435\u043d\u044c \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430 0\u2013100"><button class="btn md" data-act="admLvl" style="flex:none">\u0417\u0430\u0434\u0430\u0442\u044c</button></div>'+
    '<button class="btn md wide" data-act="admPrem">'+(L.isPrem(S,now())?'\u0412\u044b\u043a\u043b\u044e\u0447\u0438\u0442\u044c Premium':'\u0412\u043a\u043b\u044e\u0447\u0438\u0442\u044c Premium \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430')+'</button></div>'+
    '<div class="sec">\u041d\u043e\u043c\u0435\u0440 \u0441\u0435\u0431\u0435</div><div class="card p" style="display:grid;gap:10px">'+
      '<div class="rowf">'+
        '<select class="inp" id="ap-c" data-on="apCountry">'+COUNTRIES.map(c=>'<option value="'+c+'"'+(apF.c===c?' selected':'')+'>'+COUNTRY[c].n+' ('+CN_SHORT[c]+')</option>').join('')+'<option value="sp"'+(isSp?' selected':'')+'>\u041e\u0441\u043e\u0431\u044b\u0439 \u043d\u043e\u043c\u0435\u0440</option></select>'+
        (isEu?'<select class="inp" id="ap-eu" data-on="apEu">'+L.EU_REG.map(r=>'<option value="'+r[0]+'"'+(apF.eu===r[0]?' selected':'')+'>'+r[0]+' \u2014 '+r[1]+'</option>').join('')+'</select>':'')+
      '</div>'+
      '<div id="ap-hint" class="ap-hint">'+esc(hint)+'</div>'+
      (isEu?
        (isDe?'<div class="field" style="margin:0"><label for="ap-city">\u0413\u043e\u0440\u043e\u0434 \u0413\u0435\u0440\u043c\u0430\u043d\u0438\u0438</label><select class="inp" id="ap-city" data-on="apEuField">'+L.DE_CITY.map(ct=>'<option value="'+ct[0]+'"'+(apF.city===ct[0]?' selected':'')+'>'+ct[0]+' \u2014 '+ct[1]+'</option>').join('')+'</select></div>':'')+
        '<div class="rowf">'+
          '<div class="field" style="margin:0"><label for="ap-let">\u0411\u0443\u043a\u0432\u044b</label><input class="inp" id="ap-let" maxlength="'+letMax+'" autocapitalize="characters" placeholder="'+esc(letPh)+'" value="'+esc(apF.letters)+'" data-on="apEuLet"></div>'+
          '<div class="field" style="margin:0"><label for="ap-dig">\u0426\u0438\u0444\u0440\u044b</label><input class="inp num" id="ap-dig" maxlength="'+digMax+'" inputmode="numeric" placeholder="'+esc(digPh)+'" value="'+esc(apF.digits)+'" data-on="apEuDig"></div>'+
        '</div>'
      :
        '<input class="inp" id="ap-t" autocapitalize="characters" placeholder="'+esc(AP_PH[apF.c]||'')+'" value="'+esc(apF.text)+'" data-on="apMask">'
      )+
      (isSp?'<input class="inp num" id="ap-b" inputmode="numeric" placeholder="\u0411\u0430\u0437\u043e\u0432\u0430\u044f \u0446\u0435\u043d\u0430 \u043e\u0441\u043e\u0431\u043e\u0433\u043e \u043d\u043e\u043c\u0435\u0440\u0430, \u043c\u043e\u043d\u0435\u0442" value="'+esc(apF.b)+'" data-on="apField">':'')+
      '<div class="rowf"><select class="inp" id="ap-m" data-on="apField">'+MATS.map((m,i)=>'<option value="'+i+'"'+(apF.m===i?' selected':'')+'>'+m.n+'</option>').join('')+'</select><select class="inp" id="ap-w" data-on="apField">'+FONTS.map((f,i)=>'<option value="'+i+'"'+(apF.w===i?' selected':'')+'>'+f.n+'</option>').join('')+'</select></div>'+
      '<div class="rowf"><input class="inp num" id="ap-f" inputmode="decimal" placeholder="\u0418\u0437\u043d\u043e\u0441 0\u20131" value="'+esc(apF.f)+'" data-on="apField"><input class="inp num" id="ap-pt" inputmode="numeric" placeholder="\u041f\u0430\u0442\u0442\u0435\u0440\u043d 0\u2013999" value="'+esc(apF.pt)+'" data-on="apField"></div>'+
      '<div id="ap-err" class="ap-err hidden" role="alert"></div>'+
      '<div id="ap-prev" class="ap-prev"></div>'+
      '<button class="btn pri md wide" id="ap-go" data-act="admPlate">\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0432 \u0438\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c</button>'+
    '</div>'+
    '<div class="sec">\u0421\u043a\u0438\u043d \u0438\u043b\u0438 \u043d\u0430\u043a\u043b\u0435\u0439\u043a\u0430 \u0441\u0435\u0431\u0435</div><div class="card p rowf"><select class="inp" id="ask-v">'+Object.keys(SKINS).filter(k=>!SKINS[k].free).map(k=>'<option value="'+k+'">\u0421\u043a\u0438\u043d: '+esc(SKINS[k].n)+' ('+(k.startsWith('car')?'\u043c\u0430\u0448\u0438\u043d\u0430':'\u043f\u0438\u0442\u0431\u0430\u0439\u043a')+')</option>').join('')+Object.keys(STICKERS).filter(k=>STICKERS[k].col!=='limited').map(k=>'<option value="'+k+'">\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0430: '+esc(STICKERS[k].n)+'</option>').join('')+'</select><button class="btn md" data-act="admSkin" style="flex:none">\u0412\u044b\u0434\u0430\u0442\u044c</button></div>';
}
ACT.admSelf=el=>run(el.dataset.a,{n:nval(el.dataset.i)},{btn:el});
ACT.admLvl=el=>run('admLvl',{l:nval('as-lvl')},{btn:el});
ACT.admPrem=el=>run('admPrem',{},{btn:el});
ACT.admSkin=el=>run('admSkin',{v:val('ask-v')},{btn:el});

function apSyncFields(){
  if($('ap-m'))apF.m=+$('ap-m').value;
  if($('ap-w'))apF.w=+$('ap-w').value;
  if($('ap-f'))apF.f=$('ap-f').value.trim();
  if($('ap-pt'))apF.pt=$('ap-pt').value.trim();
  if($('ap-b'))apF.b=$('ap-b').value.trim();
  if($('ap-city'))apF.city=$('ap-city').value;
}
function apValidate(){
  apSyncFields();
  const chk=L.checkPlateInput(apF.c,{text:apF.text,b:numIn(apF.b),eu:apF.eu,city:apF.city,letters:apF.letters,digits:apF.digits});
  if(apF.f!==''){
    const fv=+apF.f.replace(',','.');
    if(!Number.isFinite(fv)||fv<0||fv>1)return{ok:false,err:'\u0418\u0437\u043d\u043e\u0441 \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u0447\u0438\u0441\u043b\u043e\u043c \u043e\u0442 0 \u0434\u043e 1 (\u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440, 0,02)'};
  }
  if(apF.pt!==''){
    const pv=+apF.pt;
    if(!Number.isInteger(pv)||pv<0||pv>1000)return{ok:false,err:'\u041f\u0430\u0442\u0442\u0435\u0440\u043d \u2014 \u0446\u0435\u043b\u043e\u0435 \u0447\u0438\u0441\u043b\u043e \u043e\u0442 0 \u0434\u043e 1000'};
  }
  if(!chk.ok)return chk;
  const fv=apF.f===''?.05:+apF.f.replace(',','.');
  const pv=apF.pt===''?0:+apF.pt;
  const it=Object.assign({pl:chk.pl},L.cleanItemFields({m:apF.m,f:fv,pt:pv,w:apF.w}));
  return{ok:true,it,chk};
}
function apRefresh(){
  const res=apValidate();
  const errEl=$('ap-err'),prevEl=$('ap-prev'),btn=$('ap-go');
  if(!errEl||!prevEl)return;
  if(!res.ok){
    if(res.err){errEl.textContent=res.err;errEl.classList.remove('hidden')}
    else errEl.classList.add('hidden');
    prevEl.innerHTML='<span class="muted">\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043d\u043e\u043c\u0435\u0440 \u043f\u043e \u043f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0435 \u0432\u044b\u0448\u0435 \u2014 \u0437\u0434\u0435\u0441\u044c \u0441\u0440\u0430\u0437\u0443 \u043f\u043e\u044f\u0432\u044f\u0442\u0441\u044f \u0437\u043d\u0430\u043a \u0438 \u0435\u0433\u043e \u043e\u0446\u0435\u043d\u043a\u0430</span>';
    if(btn)btn.classList.toggle('off',!!res.err);
    return;
  }
  errEl.classList.add('hidden');
  if(btn)btn.classList.remove('off');
  const pr=appraise(res.it).price,bl=Math.max(1,Math.round(pr/200));
  prevEl.innerHTML='<div style="max-width:268px">'+plateHTML(res.it)+'</div><div style="margin-top:8px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap"><b class="num" style="font-size:17px;color:var(--text)">'+fmt(pr)+'</b><span class="muted num" style="font-size:13px">\u00b7 \u043e\u0446\u0435\u043d\u043a\u0430 \u0440\u044b\u043d\u043a\u0430 \u2248 '+fmtN(bl)+' \u0431\u043b.</span></div>';
}
ON.apCountryChange=el=>{apF.c=el.value;apF.text='';Page.renderTop()};
ON.apEuChange=el=>{apF.eu=el.value;apF.letters='';apF.digits='';Page.renderTop()};
ON.apEuFieldChange=()=>{apRefresh()};
ON.apMask=el=>{
  const masked=maskPlateText(apF.c,el.value);
  apF.text=masked;
  if(el.value!==masked)el.value=masked;
  apRefresh();
};
ON.apEuLet=el=>{
  const s=String(el.value||'').toUpperCase().replace(/[\u0410\u0412\u0415\u041a\u041c\u041d\u041e\u0420\u0421\u0422\u0423\u0425\u0418\u0406]/g,ch=>L.LOOK_LAT[ch]||ch).replace(/[^A-Z]/g,'').slice(0,apF.eu==='D'?2:apF.eu==='E'?3:4);
  apF.letters=s;if(el.value!==s)el.value=s;
  apRefresh();
};
ON.apEuDig=el=>{
  const s=String(el.value||'').replace(/\D/g,'').slice(0,apF.eu==='D'||apF.eu==='E'?4:3);
  apF.digits=s;if(el.value!==s)el.value=s;
  apRefresh();
};
ON.apField=()=>apRefresh();
ON.apFieldChange=()=>apRefresh();
ACT.admPlate=el=>{
  const res=apValidate();
  if(!res.ok){
    const msg=res.err||'\u0417\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u043d\u043e\u043c\u0435\u0440 \u043f\u043e \u043f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0435 \u0444\u043e\u0440\u043c\u0430\u0442\u0430';
    const errEl=$('ap-err');if(errEl){errEl.textContent=msg;errEl.classList.remove('hidden')}
    toast(msg,'err');Haptic.err();return;
  }
  const fv=apF.f===''?'':+apF.f.replace(',','.');
  const pv=apF.pt===''?0:+apF.pt;
  const payload={c:apF.c,m:apF.m,w:apF.w,f:fv,pt:pv};
  if(apF.c==='eu')Object.assign(payload,{eu:apF.eu,city:apF.city,letters:apF.letters,digits:apF.digits,text:res.chk.text});
  else if(apF.c==='sp')Object.assign(payload,{text:apF.text,b:numIn(apF.b)});
  else payload.text=res.chk.text||apF.text;
  run('admPlate',payload,{btn:el});
};

/* ---------- \u043f\u043e\u0434\u0430\u0440\u043a\u0438 ---------- */
function admGift(){
  return'<div class="card p" style="display:grid;gap:4px"><div class="field" style="margin:0 0 8px"><label>\u041a\u043e\u043c\u0443: ID \u0438\u0433\u0440\u043e\u043a\u0430 (00000001)'+(isOwner()?' \u0438\u043b\u0438 * \u2014 \u0432\u0441\u0435\u043c':'')+'</label><input class="inp" id="ag-to" value="'+esc(adm.giftTo||(isOwner()?'*':''))+'"></div>'+
    '<div class="rowf"><input class="inp num" id="ag-m" inputmode="numeric" placeholder="\u041c\u043e\u043d\u0435\u0442\u044b"><input class="inp num" id="ag-k" inputmode="numeric" placeholder="\u041a\u043b\u044e\u0447\u0438"></div><div style="height:8px"></div>'+
    '<div class="rowf"><input class="inp num" id="ag-sc" inputmode="numeric" placeholder="\u041a\u0435\u0439\u0441\u044b \u0441\u043a\u0438\u043d\u043e\u0432"><input class="inp num" id="ag-tc" inputmode="numeric" placeholder="\u041a\u0435\u0439\u0441\u044b \u043d\u0430\u043a\u043b\u0435\u0435\u043a"></div><div style="height:8px"></div>'+
    '<input class="inp" id="ag-note" maxlength="80" placeholder="\u041f\u043e\u0434\u043f\u0438\u0441\u044c \u043a \u043f\u043e\u0434\u0430\u0440\u043a\u0443"><div style="height:10px"></div><button class="btn pri md wide" data-act="admGiftGo">\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c</button></div><p class="note">\u041f\u043e\u0434\u0430\u0440\u043e\u043a \u00ab\u0432\u0441\u0435\u043c\u00bb \u043f\u043e\u043b\u0443\u0447\u0438\u0442 \u043a\u0430\u0436\u0434\u044b\u0439, \u043a\u0442\u043e \u043e\u0442\u043a\u0440\u043e\u0435\u0442 \u0438\u0433\u0440\u0443 \u0432 \u0431\u043b\u0438\u0436\u0430\u0439\u0448\u0438\u0435 7 \u0434\u043d\u0435\u0439.</p>';
}
ACT.admGiftGo=el=>run('adm.gift',{to:val('ag-to'),m:nval('ag-m'),k:nval('ag-k'),sc:nval('ag-sc'),tc:nval('ag-tc'),note:val('ag-note')},{btn:el,ok:()=>{adm.giftTo=''}});

function admNews(){return'<div class="field"><label>\u041e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u0435 (\u0432\u0438\u0434\u043d\u043e \u0432\u0441\u0435\u043c \u0432 \u00ab\u041c\u0430\u0433\u0430\u0437\u0438\u043d\u0435\u00bb)</label><textarea class="inp" id="an-t" maxlength="300">'+esc(Net.cfg.news||'')+'</textarea></div><div class="pad rowf"><button class="btn pri md" data-act="admNews">\u041e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u0442\u044c</button><button class="btn md" data-act="admNewsClr">\u0423\u0431\u0440\u0430\u0442\u044c</button></div>'}
ACT.admNews=el=>run('adm.news',{text:val('an-t')},{btn:el,ok:()=>loadPub('kv')});
ACT.admNewsClr=el=>run('adm.news',{text:''},{btn:el,ok:()=>loadPub('kv')});

/* ---------- \u043c\u0430\u0433\u0430\u0437\u0438\u043d (Stars) ---------- */
function admShop(){
  const c=Net.cfg;
  const li=(n,v)=>'<div class="li noic"><span class="lt">'+n+'</span><span class="lv num">'+v+'</span></div>';
  return'<div class="sec" style="margin-top:0">\u0412\u0438\u0442\u0440\u0438\u043d\u0430 Stars (2.6.4)</div><div class="group">'+
    L.BLAT_PACKS.map(p=>li(fmtN(p.n)+' \u0431\u043b\u0430\u0442\u0430',p.stars+' \u2605 \u00b7 \u2248 '+fmtN(rubOf(p.stars))+' \u20bd')).join('')+
    L.BLAT_SETS.map(s=>li('\u041d\u0430\u0431\u043e\u0440 \u00ab'+esc(s.n)+'\u00bb ('+fmtN(s.blat)+' \u0431\u043b. + \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435)',s.stars+' \u2605 \u00b7 \u2248 '+fmtN(rubOf(s.stars))+' \u20bd')).join('')+
    li('Premium \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430','277 \u2605 \u0438\u043b\u0438 2 500 \u0431\u043b.')+
    '</div><p class="note">\u041a\u0443\u0440\u0441 \u043e\u0442\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u044f: 1 \u2605 \u2248 '+String(c.rate||1.8).replace('.',',')+' \u20bd. \u041c\u043e\u043d\u0435\u0442\u044b \u0438 \u043a\u043b\u044e\u0447\u0438 \u0437\u0430 Stars \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u043f\u0440\u043e\u0434\u0430\u044e\u0442\u0441\u044f (\u0412\u0430\u0440\u0438\u0430\u043d\u0442 \u0411).</p>'+
    '<div class="sec">\u0410\u043a\u0446\u0438\u0438</div>'+((c.promos||[]).length?'<div class="rows">'+c.promos.map(x=>'<div class="row"><div class="mid"><div class="tt">'+esc(x.title)+'</div><div class="ss">'+esc(giveLine(x.give))+' \u00b7 '+x.stars+' \u2605'+(x.until?' \u00b7 \u0434\u043e '+dateRu(x.until):'')+(x.limit?' \u00b7 '+x.limit+' \u043d\u0430 \u0430\u043a\u043a\u0430\u0443\u043d\u0442':'')+'</div></div><button class="pill" data-act="admPromoDel" data-id="'+x.id+'">\u0423\u0434\u0430\u043b\u0438\u0442\u044c</button></div>').join('')+'</div>':'<div class="empty">\u0410\u043a\u0446\u0438\u0439 \u043d\u0435\u0442</div>')+
    '<div class="card p" style="margin-top:12px;display:grid;gap:8px"><input class="inp" id="pr-t" maxlength="40" placeholder="\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 \u00ab\u041f\u0440\u0430\u0437\u0434\u043d\u0438\u0447\u043d\u044b\u0439 \u0431\u043b\u0430\u0442\u00bb"><input class="inp" id="pr-d" maxlength="120" placeholder="\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 (\u043d\u0435\u043e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u043e)">'+
    '<input class="inp num" id="pr-blat" inputmode="numeric" placeholder="\u0411\u043b\u0430\u0442 (\u0435\u0441\u043b\u0438 \u0430\u043a\u0446\u0438\u044f \u0441 \u0431\u043b\u0430\u0442\u043e\u043c \u2014 \u043e\u0441\u0442\u0430\u043b\u044c\u043d\u044b\u0435 \u043f\u043e\u043b\u044f \u043e\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u043f\u0443\u0441\u0442\u044b\u043c\u0438)">'+
    '<div class="rowf"><input class="inp num" id="pr-sc" inputmode="numeric" placeholder="\u041a\u0435\u0439\u0441\u044b \u0441\u043a\u0438\u043d\u043e\u0432"><input class="inp num" id="pr-tc" inputmode="numeric" placeholder="\u041a\u0435\u0439\u0441\u044b \u043d\u0430\u043a\u043b\u0435\u0435\u043a"><label class="pill" style="flex:none"><input type="checkbox" id="pr-prem"> Premium</label></div>'+
    '<div class="rowf"><input class="inp num" id="pr-s" inputmode="numeric" placeholder="\u0426\u0435\u043d\u0430, \u2605"><input class="inp num" id="pr-days" inputmode="numeric" placeholder="\u0414\u043d\u0435\u0439 (0 \u2014 \u0431\u0435\u0441\u0441\u0440\u043e\u0447\u043d\u043e)"><input class="inp num" id="pr-l" inputmode="numeric" placeholder="\u041b\u0438\u043c\u0438\u0442 \u043d\u0430 \u0430\u043a\u043a\u0430\u0443\u043d\u0442"></div>'+
    '<button class="btn pri md wide" data-act="admPromo">\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u0446\u0438\u044e</button></div>'+
    '<div class="sec">\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u043f\u043b\u0430\u0442\u0435\u0436\u0438</div>'+(!adm.pay?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':adm.pay.length?'<div class="group">'+adm.pay.map(x=>'<button class="li noic" data-act="profile" data-uid="'+esc(x.uid)+'"><span class="lt">'+esc(productName(x.pid))+'<br><span class="muted" style="font-size:12px">'+esc(x.uid)+' \u00b7 '+ago(x.t)+(x.status==='refunded'?' \u00b7 \u0432\u043e\u0437\u0432\u0440\u0430\u0442':x.status==='paying'?' \u00b7 \u043d\u0430\u0447\u0438\u0441\u043b\u044f\u0435\u0442\u0441\u044f':'')+'</span></span><span class="lv num">'+x.stars+' \u2605</span></button>').join('')+'</div>':'<div class="empty">\u041f\u043b\u0430\u0442\u0435\u0436\u0435\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442</div>');
}
ACT.admPromo=el=>run('adm.promo',{title:val('pr-t'),desc:val('pr-d'),blat:nval('pr-blat'),sc:nval('pr-sc'),tc:nval('pr-tc'),prem:!!($('pr-prem')&&$('pr-prem').checked),stars:nval('pr-s'),days:nval('pr-days'),limit:nval('pr-l')},{btn:el,ok:()=>Page.renderTop()});
ACT.admPromoDel=el=>run('adm.promo',{del:el.dataset.id},{btn:el,ok:()=>Page.renderTop()});

function admCodes(){
  const l=adm.codes;
  return'<div class="card p" style="display:grid;gap:8px"><div class="rowf"><input class="inp" id="cd-c" maxlength="24" placeholder="\u041a\u043e\u0434 (\u043f\u0443\u0441\u0442\u043e \u2014 \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u044b\u0439)" autocapitalize="characters"><input class="inp num" id="cd-max" inputmode="numeric" placeholder="\u0410\u043a\u0442\u0438\u0432\u0430\u0446\u0438\u0439" value="100"></div>'+
    '<input class="inp" id="cd-t" maxlength="120" placeholder="\u0422\u0435\u043a\u0441\u0442 \u043f\u0440\u0438 \u0430\u043a\u0442\u0438\u0432\u0430\u0446\u0438\u0438, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 \u00ab\u0421 \u041d\u043e\u0432\u044b\u043c \u0433\u043e\u0434\u043e\u043c!\u00bb">'+
    '<div class="rowf"><input class="inp num" id="cd-m" inputmode="numeric" placeholder="\u041c\u043e\u043d\u0435\u0442\u044b"><input class="inp num" id="cd-k" inputmode="numeric" placeholder="\u041a\u043b\u044e\u0447\u0438"></div>'+
    '<div class="rowf"><input class="inp num" id="cd-sc" inputmode="numeric" placeholder="\u041a\u0435\u0439\u0441\u044b \u0441\u043a\u0438\u043d\u043e\u0432"><input class="inp num" id="cd-tc" inputmode="numeric" placeholder="\u041a\u0435\u0439\u0441\u044b \u043d\u0430\u043a\u043b\u0435\u0435\u043a"><input class="inp num" id="cd-days" inputmode="numeric" placeholder="\u0414\u043d\u0435\u0439 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442"></div>'+
    '<div class="rowf"><input class="inp num" id="cd-lv" inputmode="numeric" placeholder="+ \u0443\u0440\u043e\u0432\u043d\u0438 \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0430"></div><label class="pill" style="justify-self:start"><input type="checkbox" id="cd-prem"> Premium \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0441\u0435\u0437\u043e\u043d\u0430</label>'+
    '<button class="btn pri md wide" data-act="admCode">\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043f\u0440\u043e\u043c\u043e\u043a\u043e\u0434</button>'+(adm.lastCode?'<button class="btn md wide" data-act="copyCode" data-c="'+esc(adm.lastCode)+'">'+ic('copy')+esc(adm.lastCode)+'</button>':'')+'</div>'+
    '<div class="sec">\u041f\u0440\u043e\u043c\u043e\u043a\u043e\u0434\u044b</div>'+(!l?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':l.length?'<div class="rows">'+l.map(c=>'<div class="row"><div class="mid"><div class="tt" style="user-select:all">'+esc(c.code)+'</div><div class="ss">'+esc(giveLine(c.give))+' \u00b7 '+c.uses+' \u0438\u0437 '+c.max+(c.until?' \u00b7 \u0434\u043e '+dateRu(c.until):'')+'</div></div><button class="pill" data-act="admCodeDel" data-c="'+esc(c.code)+'">\u0423\u0434\u0430\u043b\u0438\u0442\u044c</button></div>').join('')+'</div>':'<div class="empty">\u041a\u043e\u0434\u043e\u0432 \u043d\u0435\u0442</div>');
}
ACT.admCode=el=>run('adm.code',{code:val('cd-c'),max:nval('cd-max'),text:val('cd-t'),m:nval('cd-m'),k:nval('cd-k'),sc:nval('cd-sc'),tc:nval('cd-tc'),lv:nval('cd-lv'),prem:!!($('cd-prem')&&$('cd-prem').checked),days:nval('cd-days')},{btn:el,ok:r=>{adm.lastCode=r.code;admLoad()}});
ACT.admCodeDel=el=>confirmSheet('\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u043a\u043e\u0434?','','\u0423\u0434\u0430\u043b\u0438\u0442\u044c',()=>run('adm.codeDel',{code:el.dataset.c},{ok:admLoad}),true);

function admPlates(){
  const ov=Net.cfg.ov||{};const pl=Object.entries(ov.plates||{});const se=Object.entries(ov.series||{});const pa=ov.pats||[];
  return'<div class="sec" style="margin-top:0">\u0420\u0443\u0447\u043d\u0430\u044f \u0446\u0435\u043d\u0430 \u0441\u043e\u0447\u0435\u0442\u0430\u043d\u0438\u044f</div><div class="card p" style="display:grid;gap:8px"><div class="rowf"><select class="inp" id="ov-c">'+COUNTRIES.map(c=>'<option value="'+c+'">'+CN_SHORT[c]+'</option>').join('')+'</select><input class="inp" id="ov-t" placeholder="\u0410001\u0410\u041077"></div><div class="rowf"><input class="inp num" id="ov-p" inputmode="numeric" placeholder="\u0426\u0435\u043d\u0430, \u043c\u043e\u043d\u0435\u0442 (0 \u2014 \u0443\u0431\u0440\u0430\u0442\u044c)"><button class="btn md" data-act="admOvPlate" style="flex:none">\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c</button></div>'+
    (pl.length?'<div class="group" style="margin:0">'+pl.map(([k,v])=>'<div class="li noic"><span class="lt">'+esc(k.replace(/^\w+:/,'').replace(/\|/g,' '))+'</span><span class="lv num">'+fmt(v)+'</span></div>').join('')+'</div>':'')+'</div>'+
    '<div class="sec">\u0411\u043b\u0430\u0442\u043d\u044b\u0435 \u0441\u0435\u0440\u0438\u0438 \u0420\u0424</div><div class="card p" style="display:grid;gap:8px"><div class="rowf"><input class="inp" id="ov-sl" maxlength="3" placeholder="\u0410\u041c\u0420"><input class="inp num" id="ov-sm" inputmode="decimal" placeholder="\u041c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c (0 \u2014 \u0443\u0431\u0440\u0430\u0442\u044c)"></div><input class="inp" id="ov-sn" maxlength="40" placeholder="\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 \u00ab\u0411\u043b\u0430\u0442\u043d\u0430\u044f \u0441\u0435\u0440\u0438\u044f \u0410\u041c\u0420\u00bb"><button class="btn md wide" data-act="admOvSeries">\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0441\u0435\u0440\u0438\u044e</button>'+
    (se.length?'<div class="group" style="margin:0">'+se.map(([k,v])=>'<div class="li noic"><span class="lt">'+esc(k)+' \u00b7 '+esc(v[1])+'</span><span class="lv">\u00d7'+v[0]+'</span></div>').join('')+'</div>':'')+'<div class="muted" style="font-size:13px">\u0412\u0441\u0442\u0440\u043e\u0435\u043d\u043d\u044b\u0435: '+Object.keys(L.SERIES_RU).join(', ')+'. \u041a\u0440\u044b\u043b\u0430\u0442\u044b\u0435 \u0446\u0438\u0444\u0440\u044b (911, 707, 1337 \u0438 \u0434\u0440\u0443\u0433\u0438\u0435) \u0438 \u0431\u0443\u043a\u0432\u044b (USA, GTR, AMG\u2026) \u0443\u0436\u0435 \u0441 \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044f\u043c\u0438 \u0432\u043e \u0432\u0441\u0435\u0445 \u0441\u0442\u0440\u0430\u043d\u0430\u0445.</div></div>'+
    '<div class="sec">\u0420\u0435\u0434\u043a\u0438\u0435 \u043f\u0430\u0442\u0442\u0435\u0440\u043d\u044b</div><div class="card p" style="display:grid;gap:8px"><div class="rowf"><input class="inp num" id="ov-pt" inputmode="numeric" placeholder="\u041f\u0430\u0442\u0442\u0435\u0440\u043d 0\u20131000"><select class="inp" id="ov-pm"><option value="-1">\u041b\u044e\u0431\u043e\u0439 \u043c\u0430\u0442\u0435\u0440\u0438\u0430\u043b</option>'+MATS.map((m,i)=>'<option value="'+i+'">'+m.n+'</option>').join('')+'</select></div><div class="rowf"><input class="inp" id="ov-pn" maxlength="30" placeholder="\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 \u00ab\u0421\u0438\u043d\u0438\u0439 \u0433\u0435\u043c\u00bb"><input class="inp num" id="ov-px" inputmode="decimal" placeholder="\u041c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c"></div><button class="btn md wide" data-act="admOvPat">\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043f\u0430\u0442\u0442\u0435\u0440\u043d</button>'+
    (pa.length?'<div class="group" style="margin:0">'+pa.map(x=>'<div class="li noic"><span class="lt">#'+x.pt+' '+esc(x.n)+' \u00b7 '+(x.m<0?'\u043b\u044e\u0431\u043e\u0439':MATS[x.m].n.toLowerCase())+'</span><span class="lv">\u00d7'+x.mult+'</span></div>').join('')+'</div>':'')+'</div>'+
    '<div class="sec">\u041e\u0441\u043e\u0431\u044b\u0439 \u043d\u043e\u043c\u0435\u0440</div><div class="card p" style="display:grid;gap:8px"><div class="rowf"><input class="inp" id="sp-t" maxlength="12" placeholder="\u042d\u041c\u041e\u0426\u0418\u04181"><input class="inp num" id="sp-b" inputmode="numeric" placeholder="\u0426\u0435\u043d\u0430, \u043c\u043e\u043d\u0435\u0442"></div><div class="rowf"><select class="inp" id="sp-m">'+MATS.map((m,i)=>'<option value="'+i+'"'+(i===4?' selected':'')+'>'+m.n+'</option>').join('')+'</select><input class="inp" id="sp-to" placeholder="ID \u0438\u0433\u0440\u043e\u043a\u0430 (\u043f\u0443\u0441\u0442\u043e \u2014 \u0441\u0435\u0431\u0435)"></div><button class="btn pri md wide" data-act="admSpecial">\u0412\u044b\u0434\u0430\u0442\u044c \u043e\u0441\u043e\u0431\u044b\u0439 \u043d\u043e\u043c\u0435\u0440</button></div>';
}
ACT.admOvPlate=el=>run('adm.ov',{k:'plate',c:val('ov-c'),text:val('ov-t'),price:nval('ov-p')},{btn:el,ok:()=>Page.renderTop()});
ACT.admOvSeries=el=>run('adm.ov',{k:'series',letters:val('ov-sl'),mult:+String(val('ov-sm')).replace(',','.'),name:val('ov-sn')},{btn:el,ok:()=>Page.renderTop()});
ACT.admOvPat=el=>run('adm.ov',{k:'pat',pt:nval('ov-pt'),m:+val('ov-pm'),name:val('ov-pn'),mult:+String(val('ov-px')).replace(',','.')},{btn:el,ok:()=>Page.renderTop()});
ACT.admSpecial=el=>run('adm.special',{text:val('sp-t'),b:nval('sp-b'),m:+val('sp-m'),to:val('sp-to')},{btn:el});

function admMedia(){
  const l=adm.media;
  return!l?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':l.length?'<div class="rows">'+l.map(m=>'<div class="row" style="align-items:flex-start"><div class="mid"><div class="tt">'+esc(m.nick||m.uid)+' <span class="badge" style="'+(m.status==='ok'?'background:var(--green);color:#fff':m.status==='pending'?'background:var(--orange);color:#fff':'')+'">'+({ok:'\u043e\u0434\u043e\u0431\u0440\u0435\u043d',pending:'\u0437\u0430\u044f\u0432\u043a\u0430',rejected:'\u043e\u0442\u043a\u043b\u043e\u043d\u0451\u043d'})[m.status]+'</span></div><div class="ss" style="white-space:normal"><a href="#" data-act="openUrl" data-u="'+esc(m.channel||'')+'">'+esc(m.channel||'')+'</a></div><div class="ey">\u041a\u043e\u0434 '+esc(m.code||'\u2014')+' \u00b7 \u043f\u0440\u0438\u0448\u043b\u0438 '+m.invites+' \u00b7 \u0430\u043a\u0442\u0438\u0432\u043d\u044b\u0435 '+m.active+' \u00b7 \u0437\u0430\u0440\u0430\u0431\u043e\u0442\u0430\u043b '+fmtN(m.total)+'</div>'+
    '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">'+(m.status!=='ok'?'<button class="pill" data-act="admMediaOk" data-uid="'+esc(m.uid)+'" data-c="'+esc(m.code||'')+'" style="background:var(--green);color:#fff">\u041e\u0434\u043e\u0431\u0440\u0438\u0442\u044c</button>':'')+(m.status!=='rejected'?'<button class="pill" data-act="admMediaNo" data-uid="'+esc(m.uid)+'">\u041e\u0442\u043a\u043b\u043e\u043d\u0438\u0442\u044c</button>':'')+'<button class="pill" data-act="profile" data-uid="'+esc(m.uid)+'">\u041f\u0440\u043e\u0444\u0438\u043b\u044c</button></div></div></div>').join('')+'</div>':'<div class="empty">\u0417\u0430\u044f\u0432\u043e\u043a \u043d\u0435\u0442</div>';
}
ACT.admMediaOk=el=>run('adm.mediaSet',{uid:el.dataset.uid,status:'ok',code:el.dataset.c},{ok:admLoad});
ACT.admMediaNo=el=>run('adm.mediaSet',{uid:el.dataset.uid,status:'rejected'},{ok:admLoad});
ACT.openUrl=el=>{const u=el.dataset.u;if(/^https:\/\//.test(u))openLink(u)};

function admBot(){return'<div class="card p" style="display:grid;gap:10px"><div>\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u0435\u0442 \u0432\u0435\u0431\u0445\u0443\u043a, \u043a\u043d\u043e\u043f\u043a\u0443 \u00ab\u0418\u0433\u0440\u0430\u0442\u044c\u00bb, \u043e\u0442\u0432\u0435\u0442 \u043d\u0430 /start \u0438 /paysupport, \u043f\u0440\u0438\u0451\u043c \u043e\u043f\u043b\u0430\u0442\u044b \u0438 \u0432\u043e\u0437\u0432\u0440\u0430\u0442\u043e\u0432 Stars. \u041d\u0430\u0436\u0438\u043c\u0430\u0439\u0442\u0435 \u043f\u043e\u0441\u043b\u0435 \u0441\u043c\u0435\u043d\u044b BOT_TOKEN, GAME_URL \u0438\u043b\u0438 \u0432\u0435\u0440\u0441\u0438\u0438.</div><div class="muted" style="font-size:14px">\u0411\u043e\u0442: '+(Net.cfg.bot?'@'+esc(Net.cfg.bot):'\u0435\u0449\u0451 \u043d\u0435 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0451\u043d')+'</div><button class="btn pri md wide" data-act="admBot">\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u0431\u043e\u0442\u0430</button></div>'}
ACT.admBot=el=>run('adm.bot',{},{btn:el,ok:()=>Page.renderTop()});

/* ---------- \u0431\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e\u0441\u0442\u044c \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430 ---------- */
function admSec(){
  const s=adm.sec;if(!s)return'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>';
  return'<div class="card p" style="display:grid;gap:10px"><div style="font:600 17px var(--f-ui)">\u0412\u0445\u043e\u0434 \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430</div><div class="muted" style="font-size:14px;line-height:1.45">\u041a\u043b\u044e\u0447 ADMIN_KEY \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u0441 \u0432\u0430\u0448\u0435\u0433\u043e Telegram-\u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430'+(s.tg?'':' (\u043f\u0440\u0438\u0432\u044f\u0436\u0435\u0442\u0441\u044f \u043f\u0440\u0438 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u043c \u0432\u0445\u043e\u0434\u0435 \u043f\u043e \u043a\u043b\u044e\u0447\u0443)')+'. \u041f\u043e\u0441\u043b\u0435 5 \u043e\u0448\u0438\u0431\u043e\u043a \u0432\u0445\u043e\u0434 \u0431\u043b\u043e\u043a\u0438\u0440\u0443\u0435\u0442\u0441\u044f \u043d\u0430 15 \u043c\u0438\u043d\u0443\u0442, \u0430 \u0432\u0430\u043c \u043f\u0440\u0438\u0445\u043e\u0434\u0438\u0442 \u0443\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u0435.</div>'+
    '<div class="li noic" style="padding:0;display:flex;justify-content:space-between;gap:10px"><span class="lt">\u0423\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432 \u0441 Face ID / \u043e\u0442\u043f\u0435\u0447\u0430\u0442\u043a\u043e\u043c</span><span class="lv num">'+s.devs+'</span></div>'+
    '<button class="btn md wide" data-act="bioAdd">'+ic('faceid')+'\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u044d\u0442\u043e \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u043e</button>'+
    '<button class="li" data-act="secStrict" style="padding:8px 0;display:flex;align-items:center;gap:12px;width:100%;text-align:left"><span class="lt">\u0422\u043e\u043b\u044c\u043a\u043e \u043f\u043e Face ID<br><span class="muted" style="font-size:13px">\u041a\u043b\u044e\u0447 \u0431\u0435\u0437 \u0431\u0438\u043e\u043c\u0435\u0442\u0440\u0438\u0438 \u043d\u0435 \u0434\u0430\u0441\u0442 \u0434\u043e\u0441\u0442\u0443\u043f \u043a \u0430\u0434\u043c\u0438\u043d\u043a\u0435</span></span><span class="tgl'+(s.strict?' on':'')+'"><i></i></span></button>'+
    (s.devs?'<button class="btn md wide danger" data-act="secClear">\u041e\u0442\u0432\u044f\u0437\u0430\u0442\u044c \u0432\u0441\u0435 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430</button>':'')+
    '<button class="btn md wide" data-act="ownerLockGo">\u0417\u0430\u043a\u0440\u044b\u0442\u044c \u0441\u0435\u0441\u0441\u0438\u044e \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430</button></div>'+
    '<p class="note">\u0415\u0441\u043b\u0438 \u043f\u043e\u0442\u0435\u0440\u044f\u0435\u0442\u0435 \u0442\u0435\u043b\u0435\u0444\u043e\u043d: \u0437\u0430\u0439\u0434\u0438\u0442\u0435 \u043f\u043e \u043a\u043b\u044e\u0447\u0443 \u0441 Telegram-\u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430 \u0438 \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u041e\u0442\u0432\u044f\u0437\u0430\u0442\u044c \u0432\u0441\u0435 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430\u00bb. \u0415\u0441\u043b\u0438 \u043f\u043e\u0442\u0435\u0440\u044f\u0435\u0442\u0435 \u0438 Telegram-\u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u2014 \u0432 Supabase \u0432\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u0435 SQL: delete from kv where key = \'owner\';</p>';
}
ACT.bioAdd=async()=>{if(!(await Bio.available())){toast('\u041d\u0430 \u044d\u0442\u043e\u043c \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435 \u043d\u0435\u0442 Face ID \u0438\u043b\u0438 \u043e\u0442\u043f\u0435\u0447\u0430\u0442\u043a\u0430 \u0432 Telegram','err');return}await bioSetup();admLoad()};
ACT.secStrict=()=>{if(!adm.sec.devs){toast('\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u0435 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u043e \u0441 Face ID','err');return}run('adm.sec',{strict:!adm.sec.strict},{quiet:true,ok:r=>{adm.sec=r;Page.renderTop()}})};
ACT.secClear=()=>confirmSheet('\u041e\u0442\u0432\u044f\u0437\u0430\u0442\u044c \u0432\u0441\u0435 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430?','\u0412\u0445\u043e\u0434 \u0431\u0443\u0434\u0435\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e \u043a\u043b\u044e\u0447\u0443, \u043f\u043e\u043a\u0430 \u0441\u043d\u043e\u0432\u0430 \u043d\u0435 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u0435 Face ID.','\u041e\u0442\u0432\u044f\u0437\u0430\u0442\u044c',()=>run('adm.sec',{clear:true},{quiet:true,ok:r=>{adm.sec=r;lsDel('nomera21_bio');Page.renderTop()}}),true);
ACT.ownerLockGo=()=>run('ownerLock',{},{ok:()=>{Page.clear();render()}});

const guardLabels={age:'\u0414\u043d\u0435\u0439 \u0434\u043e \u0442\u043e\u0440\u0433\u043e\u0432\u043b\u0438',hold:'\u0414\u043d\u0435\u0439 \u0443\u0434\u0435\u0440\u0436\u0430\u043d\u0438\u044f \u0431\u043b\u0430\u0442\u0430 \u0437\u0430 Stars',resale:'\u0414\u043d\u0435\u0439 \u0434\u043e \u043f\u0435\u0440\u0435\u043f\u0440\u043e\u0434\u0430\u0436\u0438',daily:'\u041b\u043e\u0442\u043e\u0432 \u0432 \u0434\u0435\u043d\u044c \u043d\u0430 \u0438\u0433\u0440\u043e\u043a\u0430',fee:'\u041a\u043e\u043c\u0438\u0441\u0441\u0438\u044f \u0440\u044b\u043d\u043a\u0430, %',low:'\u041d\u0438\u0436\u043d\u044f\u044f \u0433\u0440\u0430\u043d\u0438\u0446\u0430 \u043e\u0446\u0435\u043d\u043a\u0438 (\u00d7)',high:'\u0412\u0435\u0440\u0445\u043d\u044f\u044f \u0433\u0440\u0430\u043d\u0438\u0446\u0430 \u043e\u0446\u0435\u043d\u043a\u0438 (\u00d7)',rare:'\u0412\u0435\u0440\u0445\u043d\u044f\u044f \u0433\u0440\u0430\u043d\u0438\u0446\u0430 \u0434\u043b\u044f \u0440\u0435\u0434\u043a\u0438\u0445 \u043d\u043e\u043c\u0435\u0440\u043e\u0432 (\u00d7)'};
function flagItemName(x){
  const it=x.it||{};
  if(x.kind==='plate'&&it.pl)return plateText(it.pl);
  if(x.kind==='skin'&&SKINS[it.v])return'\u0421\u043a\u0438\u043d \u00ab'+SKINS[it.v].n+'\u00bb';
  if(x.kind==='sticker'&&STICKERS[it.v])return'\u041d\u0430\u043a\u043b\u0435\u0439\u043a\u0430 \u00ab'+STICKERS[it.v].n+'\u00bb';
  return x.key||'\u041f\u0440\u0435\u0434\u043c\u0435\u0442';
}
function blatAdmin(){
  const data=adm.blat,g=Object.assign({age:3,hold:3,resale:7,daily:20,fee:5,low:.5,high:5,rare:20},Net.cfg.guard||{});
  const cands=(fid,label,ph,v)=>'<div><label style="display:block;font-size:13px;color:var(--text2);margin-bottom:4px" for="'+fid+'">'+label+'</label><input class="inp num" id="'+fid+'" inputmode="decimal" placeholder="'+esc(ph||'')+'" value="'+esc(v==null?'':v)+'"></div>';
  const flags=data&&Array.isArray(data.flags)?data.flags:null;
  const grants=data&&Array.isArray(data.grants)?data.grants:null;
  return'<div class="sec" style="margin-top:0">\u0412\u044b\u0434\u0430\u0447\u0430 \u0431\u043b\u0430\u0442\u0430</div><div class="card p" style="display:grid;grid-template-columns:minmax(0,1fr);gap:8px">'+
      '<div class="rowf"><input class="inp" id="bl-to" placeholder="ID \u0438\u0433\u0440\u043e\u043a\u0430 (00000001) \u0438\u043b\u0438 uid"><input class="inp num" id="bl-n" inputmode="numeric" placeholder="\u041a\u043e\u043b\u0438\u0447\u0435\u0441\u0442\u0432\u043e \u0431\u043b\u0430\u0442\u0430"></div>'+
      '<button class="btn pri md wide" data-act="blGrant">\u041d\u0430\u0447\u0438\u0441\u043b\u0438\u0442\u044c \u0431\u043b\u0430\u0442</button></div>'+
    '<div class="sec">\u041d\u043e\u0432\u044b\u0439 \u043b\u0438\u043c\u0438\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0439 \u0442\u0438\u0440\u0430\u0436</div><div class="card p" style="display:grid;grid-template-columns:minmax(0,1fr);gap:8px">'+
      '<select id="ed-item" class="inp">'+Object.entries(STICKERS).filter(([,d])=>d.col!=='limited').map(([id,d])=>'<option value="'+esc(id)+'">'+esc(d.n)+' ('+L.STK_R[d.r].n+')</option>').join('')+'</select>'+
      '<div class="rowf"><input class="inp num" id="ed-stock" inputmode="numeric" placeholder="\u0422\u0438\u0440\u0430\u0436, \u0448\u0442."><input class="inp num" id="ed-price" inputmode="numeric" placeholder="\u0426\u0435\u043d\u0430, \u0431\u043b\u0430\u0442\u0430"></div>'+
      '<button class="btn pri md wide" data-act="blEdition">\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0442\u0438\u0440\u0430\u0436</button></div>'+
    '<div class="sec">\u041e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f \u0440\u044b\u043d\u043a\u0430</div><div class="card p" style="display:grid;grid-template-columns:minmax(0,1fr);gap:10px">'+
      Object.entries(guardLabels).map(([k,n])=>cands('guard-'+k,n,'',g[k])).join('')+
      '<button class="btn pri md wide" data-act="blLimits">\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f</button></div>'+
    '<div class="sec">\u041d\u0430\u0433\u0440\u0430\u0434\u044b \u0441\u0435\u0437\u043e\u043d\u043d\u043e\u0433\u043e \u0440\u0435\u0439\u0442\u0438\u043d\u0433\u0430</div><div class="card p" style="display:grid;grid-template-columns:minmax(0,1fr);gap:8px">'+
      '<label style="font-size:13px;color:var(--text2)" for="rank-prizes">\u0411\u043b\u0430\u0442 \u0437\u0430 \u043c\u0435\u0441\u0442\u0430 \u0441 1-\u0433\u043e \u043f\u043e \u043f\u043e\u0440\u044f\u0434\u043a\u0443 (\u0434\u043e 50 \u0441\u0443\u043c\u043c \u0447\u0435\u0440\u0435\u0437 \u043f\u0440\u043e\u0431\u0435\u043b)</label>'+
      '<input class="inp num" id="rank-prizes" placeholder="\u041d\u0430\u043f\u0440\u0438\u043c\u0435\u0440: 5000 3000 2000 1000 500" value="'+esc((Net.cfg.rankPrizes||[]).join(' '))+'">'+
      '<button class="btn pri md wide" data-act="blPrizes">\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043d\u0430\u0433\u0440\u0430\u0434\u044b</button>'+
      '<div class="muted" style="font-size:13px">\u041d\u0430\u0447\u0438\u0441\u043b\u044f\u044e\u0442\u0441\u044f \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438 \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u043f\u043e\u0441\u043b\u0435 \u043e\u043a\u043e\u043d\u0447\u0430\u043d\u0438\u044f \u0441\u0435\u0437\u043e\u043d\u0430 \u043f\u043e \u0441\u0435\u0437\u043e\u043d\u043d\u043e\u043c\u0443 \u043e\u043f\u044b\u0442\u0443.</div></div>'+
    '<div class="sec">\u041f\u043e\u0434\u043e\u0437\u0440\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u0441\u0434\u0435\u043b\u043a\u0438</div>'+
      (!flags?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':flags.length?'<div class="rows">'+flags.map(x=>'<div class="row" style="align-items:flex-start"><div class="mid"><div class="tt">'+esc(flagItemName(x))+' \u00b7 '+BLAT(x.price)+'</div><div class="ss" style="white-space:normal">\u041f\u0440\u043e\u0434\u0430\u0432\u0435\u0446: '+esc(x.snick||x.seller)+' \u2192 \u041f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044c: '+esc(x.bnick||x.buyer)+'</div><div class="ey">'+(x.t?ago(Number(x.t)):'')+' \u00b7 \u0433\u0440\u0430\u043d\u0438\u0446\u0430 \u043a\u043e\u0440\u0438\u0434\u043e\u0440\u0430 \u0438\u043b\u0438 \u0447\u0430\u0441\u0442\u044b\u0435 \u0441\u0434\u0435\u043b\u043a\u0438 \u043f\u0430\u0440\u044b</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="pill" data-act="profile" data-uid="'+esc(x.seller)+'">\u041f\u0440\u043e\u0434\u0430\u0432\u0435\u0446</button><button class="pill" data-act="profile" data-uid="'+esc(x.buyer)+'">\u041f\u043e\u043a\u0443\u043f\u0430\u0442\u0435\u043b\u044c</button></div></div></div>').join('')+'</div>':'<div class="empty">\u041f\u043e\u043c\u0435\u0447\u0435\u043d\u043d\u044b\u0445 \u0441\u0434\u0435\u043b\u043e\u043a \u043d\u0435\u0442</div>')+
    '<div class="sec">\u0412\u044b\u0434\u0430\u0447\u0438 \u0431\u043b\u0430\u0442\u0430</div>'+
      (!grants?'<div class="empty">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043c\u2026</div>':grants.length?'<div class="rows">'+grants.map(x=>{const d=x.data||{};return'<div class="row"><div class="mid"><div class="tt">+'+fmtN(d.n)+' \u0431\u043b\u0430\u0442\u0430 \u2192 '+esc(d.toNick||d.to)+(d.toNum?' (ID '+pad8(d.toNum)+')':'')+'</div><div class="ss">\u0412\u044b\u0434\u0430\u043b: '+esc(d.byNick||d.by||'\u0432\u043b\u0430\u0434\u0435\u043b\u0435\u0446')+(d.t?' \u00b7 '+ago(Number(d.t)):'')+'</div></div><button class="pill" data-act="profile" data-uid="'+esc(d.to||'')+'">\u041f\u0440\u043e\u0444\u0438\u043b\u044c</button></div>'}).join('')+'</div>':'<div class="empty">\u0420\u0443\u0447\u043d\u044b\u0445 \u0432\u044b\u0434\u0430\u0447 \u0431\u043b\u0430\u0442\u0430 \u043f\u043e\u043a\u0430 \u043d\u0435 \u0431\u044b\u043b\u043e</div>');
}
ACT.blGrant=el=>run('adm.blat',{to:val('bl-to'),amount:nval('bl-n')},{btn:el,ok:admLoad});
ACT.blEdition=el=>run('adm.edition',{item:val('ed-item'),stock:nval('ed-stock'),price:nval('ed-price')},{btn:el,ok:admLoad});
ACT.blLimits=el=>run('adm.guard',Object.fromEntries(Object.keys(guardLabels).map(k=>[k,Number(val('guard-'+k).replace(',','.'))])),{btn:el,ok:admLoad});
ACT.blPrizes=el=>run('adm.prizes',{amounts:val('rank-prizes').split(/[ ,]+/).filter(Boolean).map(Number)},{btn:el,ok:admLoad});

/* ================= \u0437\u0430\u043f\u0443\u0441\u043a ================= */
function gameColors(){const cs=getComputedStyle(document.documentElement);const g=(n,f)=>(cs.getPropertyValue(n)||'').trim()||f;return{sky1:g('--sky1','#0d1b33'),sky2:g('--sky2','#2b4a78'),hill1:g('--hill1','#16243a'),hill2:g('--hill2','#1d3150'),ground:g('--ground','#1b222c'),groundTop:g('--ground-top','#5d6b80'),road:g('--road','#e9edf2')}}
const Games=window.makeGames({
  esc,ic,fmt,fmtN,Draw,rr:Draw.rr,Music,Haptic,Snd,toast,
  act:(a,p)=>act(a,p),
  call:(a,p)=>call(a,p),
  getS:()=>S,
  me:()=>Net.me,
  online:()=>Net.status==='on',
  look:k=>vehLook(k),
  pending:()=>Pend.list().length,
  limitWarned:{v:false},
  colors:gameColors,
  after:()=>{render();showInbox()}
});
window.__app={get S(){return S},Net,Games,Reel,render,act,run,L,Page,Sheet,Tabs,Music,Island,Multi,Glass,Full,Lq,Style,Ripple,toast,parseID3Test:b=>{const m=parseID3(b);return m?{t:m.t,a:m.a,pic:m.pic?m.pic.type+":"+m.pic.size:null}:null}};
document.addEventListener('themechange',()=>{if(shopBuilt)render()});
// 2.5.3: \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u0438 \u043d\u0430\u043a\u043b\u0435\u0435\u043a \u0434\u0435\u043a\u043e\u0434\u0438\u0440\u043e\u0432\u0430\u043b\u0438\u0441\u044c \u2014 \u043f\u0435\u0440\u0435\u0440\u0438\u0441\u043e\u0432\u0430\u0442\u044c \u0442\u043e, \u0447\u0442\u043e \u0443\u0436\u0435 \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0435
document.addEventListener('stickers',()=>{try{render();if(Page.stack.length)Page.renderTop()}catch(e){}});
Glass.init();
Full.init();
Tabs.init();
RENDER.shop();Reel.pauseIdle(); // \u043c\u0430\u0433\u0430\u0437\u0438\u043d \u0441\u043e\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044f \u0437\u0430\u0440\u0430\u043d\u0435\u0435, \u043d\u043e \u043f\u0440\u0438 \u0432\u0445\u043e\u0434\u0435 \u043e\u0442\u043a\u0440\u044b\u0442\u044b \u00ab\u0418\u0433\u0440\u044b\u00bb (2.7.3)
RENDER.games();
connect();
// 2.6.1: \u043e\u0441\u0442\u0440\u043e\u0432\u043e\u043a \u0432\u0441\u0435\u0433\u0434\u0430 \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0435 \u2014 \u043f\u043e\u043a\u0430\u0437\u0430\u0442\u044c \u043f\u043e\u0441\u043b\u0435 \u0437\u0430\u043f\u0443\u0441\u043a\u0430 (\u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u0442\u0440\u0435\u043a \u043d\u0430 \u043f\u0430\u0443\u0437\u0435 \u0438\u043b\u0438 \u00ab\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043c\u0443\u0437\u044b\u043a\u0443\u00bb)
window.__app&&(window.__app.openerFit=openerFit,window.__app.Drop=Drop,window.__app.Jelly=Jelly);
setTimeout(()=>{try{Island.refresh()}catch(e){console.error(e)}},600);

})();
