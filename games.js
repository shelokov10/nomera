/* \u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b 2.2: Rider, \u0421\u0442\u0430\u043d\u0442 (\u0432 \u0434\u0443\u0445\u0435 Wheelie Life), \u00ab\u0413\u0430\u0437 \u0432 \u043f\u043e\u043b\u00bb. \u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u044e\u0442\u0441\u044f \u043a \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u044e \u0447\u0435\u0440\u0435\u0437 makeGames(api). */
window.makeGames=function(api){
  const root=document.getElementById('game');
  // 2.2: \u0432 \u0438\u0433\u0440\u0430\u0445 \u043d\u0435\u043b\u044c\u0437\u044f \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u043e \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u0438\u0442\u044c, \u043c\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0434\u0432\u0443\u043c\u044f \u043f\u0430\u043b\u044c\u0446\u0430\u043c\u0438 \u0438\u043b\u0438 \u0432\u044b\u0437\u0432\u0430\u0442\u044c \u043c\u0435\u043d\u044e \u0434\u043e\u043b\u0433\u0438\u043c \u043d\u0430\u0436\u0430\u0442\u0438\u0435\u043c
  const block=e=>{if(e.cancelable)e.preventDefault()};
  ['touchmove','gesturestart','gesturechange','gestureend','contextmenu','selectstart'].forEach(t=>root.addEventListener(t,block,{passive:false}));
  const TAU=Math.PI*2;
  const esc=api.esc,ic=api.ic,fmtN=api.fmtN,fmt=api.fmt;
  let cur=null; // \u0442\u0435\u043a\u0443\u0449\u0430\u044f \u0438\u0433\u0440\u0430
  const warned=api.limitWarned||{v:false}; // \u043f\u0440\u0435\u0434\u0443\u043f\u0440\u0435\u0436\u0434\u0435\u043d\u0438\u0435 \u043e \u043b\u0438\u043c\u0438\u0442\u0435 \u2014 \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u0437\u0430 \u0441\u0435\u0441\u0441\u0438\u044e

  // Rider: \u0440\u0435\u0437\u043a\u043e\u0441\u0442\u044c \u043f\u043e\u0432\u043e\u0440\u043e\u0442\u0430 \u0432 \u0432\u043e\u0437\u0434\u0443\u0445\u0435 (\u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u0438\u0433\u0440\u043e\u043a\u0430)
  const riderSoft=()=>{try{return localStorage.getItem('rider_soft')==='1'}catch(e){return false}};
  const riderSoftSet=v=>{try{localStorage.setItem('rider_soft',v?'1':'0')}catch(e){}};
  const steerLabel=()=>'\u0423\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435: '+(riderSoft()?'\u043c\u044f\u0433\u043a\u043e\u0435':'\u0440\u0435\u0437\u043a\u043e\u0435');

  /* ---------- \u043e\u0431\u0449\u0438\u0439 \u043a\u0430\u0440\u043a\u0430\u0441 \u044d\u043a\u0440\u0430\u043d\u0430 ---------- */
  function shell(html){
    root.innerHTML='<canvas id="g-cv"></canvas>'+html;root.classList.add('on');
    document.body.style.overflow='hidden';
    return root.querySelector('#g-cv');
  }
  function close(){
    if(cur&&cur.stop)cur.stop();cur=null;root.classList.remove('on');root.innerHTML='';document.body.style.overflow='';api.Music.stop();api.after();
  }
  function fitCv(cv){const r=cv.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);return{c,W:r.width,H:r.height,dpr}}
  function overlay(html){let o=root.querySelector('.gover');if(html==null){if(o)o.remove();return}if(!o){o=document.createElement('div');o.className='gover';root.appendChild(o)}o.innerHTML='<div class="box">'+html+'</div>'}
  let warnT=0;
  function warn(text,sec){let w=root.querySelector('.gwarn');if(text==null){if(w)w.remove();return}if(!w){w=document.createElement('div');w.className='gwarn';root.appendChild(w)}w.textContent=text;clearTimeout(warnT);if(sec)warnT=setTimeout(()=>warn(null),sec*1000)}
  let popT=0;
  function pop(a,b){const el=root.querySelector('.gpop');if(!el)return;el.innerHTML=esc(a)+(b?'<small>'+esc(b)+'</small>':'');el.classList.add('show');popT=1.4}
  function tickPop(dt){if(popT>0){popT-=dt;if(popT<=0){const el=root.querySelector('.gpop');if(el)el.classList.remove('show')}}}
  // \u043f\u0435\u0434\u0430\u043b\u0438: \u0433\u0430\u0437 \u0441\u043f\u0440\u0430\u0432\u0430, \u0442\u043e\u0440\u043c\u043e\u0437 \u0441\u043b\u0435\u0432\u0430; \u043f\u043b\u044e\u0441 \u043a\u0430\u0441\u0430\u043d\u0438\u044f \u043f\u043e \u043f\u043e\u043b\u043e\u0432\u0438\u043d\u0430\u043c \u044d\u043a\u0440\u0430\u043d\u0430 \u0438 \u043a\u043b\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430
  function controls(opt){
    opt=opt||{};
    const inp={g:false,b:false,ptr:new Map(),kg:false,kb:false,tg:false,tb:false};
    const gas=()=>inp.g||inp.kg||[...inp.ptr.values()].includes('g');
    const brake=()=>inp.b||inp.kb||[...inp.ptr.values()].includes('b');
    const pg=root.querySelector('#p-gas'),pb=root.querySelector('#p-brake');
    const ui=()=>{if(pg)pg.classList.toggle('on',gas());if(pb)pb.classList.toggle('on',brake())};
    const bind=(el,k)=>{if(!el)return;el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}inp[k]=true;inp['t'+k]=true;ui();api.Haptic.tap()});['pointerup','pointercancel','lostpointercapture'].forEach(t=>el.addEventListener(t,()=>{inp[k]=false;ui()}));el.addEventListener('contextmenu',e=>e.preventDefault())};
    bind(pg,'g');bind(pb,'b');
    const cv=root.querySelector('#g-cv');
    if(!opt.noCanvas){
      cv.addEventListener('pointerdown',e=>{e.preventDefault();const k=e.clientX<window.innerWidth/2?'b':'g';inp.ptr.set(e.pointerId,k);inp['t'+k]=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}ui()});
      ['pointerup','pointercancel','lostpointercapture'].forEach(t=>cv.addEventListener(t,e=>{inp.ptr.delete(e.pointerId);ui()}));
    }
    const GK=['ArrowRight','KeyD','ArrowUp','KeyW'],BK=['ArrowLeft','KeyA','ArrowDown','KeyS'];
    const kd=e=>{if(GK.includes(e.code)){if(!e.repeat)inp.tg=true;inp.kg=true;e.preventDefault()}else if(BK.includes(e.code)){if(!e.repeat)inp.tb=true;inp.kb=true;e.preventDefault()}else if(e.code==='Space'&&opt.onTrick){e.preventDefault();opt.onTrick()}ui()};
    const ku=e=>{if(GK.includes(e.code))inp.kg=false;if(BK.includes(e.code))inp.kb=false;ui()};
    window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);
    // 2.7.2: latch() \u2014 \u0431\u044b\u043b\u043e \u043b\u0438 \u043d\u043e\u0432\u043e\u0435 \u043a\u0430\u0441\u0430\u043d\u0438\u0435 \u0441 \u043f\u0440\u043e\u0448\u043b\u043e\u0433\u043e \u0432\u044b\u0437\u043e\u0432\u0430 (\u0431\u044b\u0441\u0442\u0440\u044b\u0439 \u0442\u0430\u043f \u043a\u043e\u0440\u043e\u0447\u0435 \u043a\u0430\u0434\u0440\u0430 \u043d\u0435 \u0442\u0435\u0440\u044f\u0435\u0442\u0441\u044f)
    return{gas,brake,latch(){const r={g:inp.tg,b:inp.tb};inp.tg=inp.tb=false;return r},clear(){inp.g=inp.b=inp.kg=inp.kb=inp.tg=inp.tb=false;inp.ptr.clear();ui()},off(){window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku)}};
  }
  const hudHTML=(extra)=>'<div class="hud"><div class="grow"><div class="sc" id="h-sc">0</div><div id="h-sub" style="color:#fff;font:600 14px -apple-system,sans-serif;opacity:.9;text-shadow:0 1px 6px rgba(0,0,0,.5)"></div>'+(extra||'')+'</div><button class="glass" data-g="pause" style="width:44px;height:44px;padding:0;display:grid;place-items:center;border-radius:50%">'+ic('pause')+'</button></div><div class="gpop"></div>';
  const pedalsHTML='<div class="pedals"><button class="pedal glass" id="p-brake" aria-label="\u0422\u043e\u0440\u043c\u043e\u0437">'+ic('brake')+'</button><button class="pedal glass" id="p-gas" aria-label="\u0413\u0430\u0437">'+ic('gas')+'</button></div>';
  root.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;e.preventDefault();const k=b.dataset.g;if(cur&&cur.cmd)cur.cmd(k,b)});

  /* ---------- \u0441\u0435\u0440\u0432\u0435\u0440: \u043d\u0430\u0447\u0430\u043b\u043e \u0438 \u043a\u043e\u043d\u0435\u0446 \u0437\u0430\u0435\u0437\u0434\u0430 ---------- */
  async function serverStart(g){
    if(!api.online())return{run:null,left:0};
    try{const r=await api.act('runStart',{g});return{run:r.run,left:r.left,reset:r.reset,cap:r.cap,paid:r.left>0}}catch(e){api.toast(e.message,'err');return{run:null,left:0}}
  }
  async function serverEnd(run,payload){
    if(!run)return null;
    try{const r=await api.act('runEnd',Object.assign({run},payload));
      // 2.6.1: \u0441\u0435\u0440\u0432\u0435\u0440 \u0443\u0440\u0435\u0437\u0430\u043b \u043e\u0447\u043a\u0438 \u2014 \u0433\u043e\u0432\u043e\u0440\u0438\u043c \u043e\u0431 \u044d\u0442\u043e\u043c \u043f\u0440\u044f\u043c\u043e, \u0430 \u043d\u0435 \u043c\u043e\u043b\u0447\u0430
      if(r&&r.cut)api.toast('\u0417\u0430\u0441\u0447\u0438\u0442\u0430\u043d\u043e '+api.fmtN(r.score)+' \u0438\u0437 '+api.fmtN(r.sent)+' \u043e\u0447\u043a\u043e\u0432: \u043e\u0447\u043a\u0438 \u043d\u0430\u0431\u0438\u0440\u0430\u043b\u0438\u0441\u044c \u0431\u044b\u0441\u0442\u0440\u0435\u0435, \u0447\u0435\u043c \u043f\u043e\u0437\u0432\u043e\u043b\u044f\u0435\u0442 \u0438\u0433\u0440\u0430. \u0415\u0441\u043b\u0438 \u044d\u0442\u043e \u043e\u0448\u0438\u0431\u043a\u0430 \u2014 \u043d\u0430\u043f\u0438\u0448\u0438\u0442\u0435 \u0432 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0443','err');
      return r}catch(e){if(e.pending)return{pending:true};api.toast(e.message,'err');return null}
  }
  // \u041b\u0438\u043c\u0438\u0442: \u0438\u0433\u0440\u0430\u0442\u044c \u043c\u043e\u0436\u043d\u043e \u0438 \u0434\u0430\u043b\u044c\u0448\u0435, \u043d\u043e \u0431\u0435\u0437 \u0432\u044b\u043f\u043b\u0430\u0442\u044b. \u0421\u043e\u043e\u0431\u0449\u0430\u0435\u043c \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u0437\u0430 \u0441\u0435\u0441\u0441\u0438\u044e.
  function limitCheck(sv,score){
    if(!sv||!sv.run||sv.over)return;
    if(score>=sv.left){sv.over=true;if(!warned.v){warned.v=true;warn('\u041b\u0438\u043c\u0438\u0442 \u043c\u0438\u043d\u0438-\u0438\u0433\u0440 \u043d\u0430 12 \u0447\u0430\u0441\u043e\u0432 \u043d\u0430\u0431\u0440\u0430\u043d. \u0418\u0433\u0440\u0430\u0439\u0442\u0435 \u0434\u0430\u043b\u044c\u0448\u0435 \u2014 \u0431\u0435\u0437 \u0432\u044b\u043f\u043b\u0430\u0442\u044b',4.5);api.Haptic.heavy()}}
  }
  function endHTML(title,sub,score,rows,res,offline){
    let money='';
    if(res&&res.pending)money='<p style="margin-top:8px">\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438. \u0420\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442 \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d \u0438 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f, \u043a\u043e\u0433\u0434\u0430 \u0441\u0432\u044f\u0437\u044c \u0432\u0435\u0440\u043d\u0451\u0442\u0441\u044f.</p>';
    else if(res){money='<dl class="kv" style="margin-top:6px"><dt>\u0417\u0430\u0440\u0430\u0431\u043e\u0442\u0430\u043d\u043e</dt><dd>'+fmt(res.money)+(res.capped?' \u00b7 \u043b\u0438\u043c\u0438\u0442':'')+'</dd>'+(res.keys?'<dt>\u041a\u043b\u044e\u0447\u0438</dt><dd>+'+res.keys+'</dd>':'')+'<dt>\u041e\u043f\u044b\u0442</dt><dd>+'+fmtN(res.xp)+'</dd><dt>\u0415\u0449\u0451 \u043c\u043e\u0436\u043d\u043e \u0437\u0430 12 \u0447\u0430\u0441\u043e\u0432</dt><dd>'+fmt(res.total!=null?res.total:res.left)+'</dd></dl>'}
    else if(offline)money='<p style="margin-top:8px">\u0411\u0435\u0437 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c \u0437\u0430\u0435\u0437\u0434 \u043d\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0435\u0442\u0441\u044f.</p>';
    return'<h3>'+esc(title)+'</h3><p>'+esc(sub)+'</p><div class="big num">'+fmtN(score)+'</div>'+(res&&res.rec?'<span class="badge" style="background:#ffd60a;color:#3a2600">'+ic('star')+'\u041d\u043e\u0432\u044b\u0439 \u0440\u0435\u043a\u043e\u0440\u0434</span>':'')+
      '<dl class="kv">'+rows.map(r=>'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>').join('')+'</dl>'+money+
      '<div class="acts"><button class="btn pri wide" data-g="again">\u0415\u0449\u0451 \u0437\u0430\u0435\u0437\u0434</button><button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button></div>';
  }
  function limitIntro(sv,name){
    return'<h3>\u041b\u0438\u043c\u0438\u0442 \u043d\u0430\u0431\u0440\u0430\u043d</h3><p>\u041c\u0438\u043d\u0438-\u0438\u0433\u0440\u044b \u0432\u043c\u0435\u0441\u0442\u0435 \u043f\u043b\u0430\u0442\u044f\u0442 \u0434\u043e '+fmt(60000)+' \u0437\u0430 12 \u0447\u0430\u0441\u043e\u0432. \u0412 \u00ab'+name+'\u00bb \u043c\u043e\u0436\u043d\u043e \u043a\u0430\u0442\u0430\u0442\u044c\u0441\u044f \u0434\u0430\u043b\u044c\u0448\u0435: \u043e\u043f\u044b\u0442, \u0440\u0435\u043a\u043e\u0440\u0434\u044b \u0438 \u0437\u0430\u0434\u0430\u043d\u0438\u044f \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u044e\u0442\u0441\u044f, \u043c\u043e\u043d\u0435\u0442\u044b \u2014 \u043d\u0435\u0442.</p><div class="acts"><button class="btn pri wide" data-g="go">\u041a\u0430\u0442\u0430\u0442\u044c\u0441\u044f</button><button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button></div>';
  }

  /* =================================================================== */
  /* RIDER: \u0442\u0440\u0430\u043c\u043f\u043b\u0438\u043d\u044b, \u0444\u043b\u0438\u043f\u044b, \u043a\u0430\u043d\u0438\u0441\u0442\u0440\u044b. \u041f\u0440\u0438 \u0430\u0432\u0430\u0440\u0438\u0438 \u043c\u0430\u0448\u0438\u043d\u0430 \u0433\u043e\u0440\u0438\u0442 \u043d\u0430 \u043c\u0435\u0441\u0442\u0435  */
  /* =================================================================== */
  function rider(){
    const cv=shell(hudHTML('<div class="fuel" id="h-fuel"><i style="width:100%"></i></div>')+pedalsHTML);
    let {c,W,H}=fitCv(cv);
    const G=1300,DT=1/120;const scOf=()=>Math.max(.5,Math.min(1,Math.min(W/560,H/620)));let SC=scOf();
    let xs=[],ys=[],kicks=[],cans=[],genX=0,genY=0,segN=0,seed=1,nextCan=1800;
    let run=null,raf=0,last=0,acc=0,camX=0,camY=0,parts=[],flash=0;
    const look=api.look('car');
    const ctl=controls();
    let sv=null;
    const col=api.colors();
    const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
    const addPt=(x,y)=>{xs.push(x);ys.push(y)};
    const clampY=y=>Math.max(-260,Math.min(260,y));
    // 2.2: \u043a\u0430\u043d\u0438\u0441\u0442\u0440\u044b \u043d\u0435 \u0441\u0442\u0430\u0432\u044f\u0442\u0441\u044f \u0443 \u043f\u043e\u0434\u043d\u043e\u0436\u0438\u044f \u0442\u0440\u0430\u043c\u043f\u043b\u0438\u043d\u0430 \u0438 \u0432 \u0437\u043e\u043d\u0435 \u043f\u0440\u0438\u0437\u0435\u043c\u043b\u0435\u043d\u0438\u044f \u2014 \u0438\u0445 \u043c\u043e\u0436\u043d\u043e \u0432\u0437\u044f\u0442\u044c \u0438 \u043f\u043e\u0441\u043b\u0435 \u0441\u0430\u043b\u044c\u0442\u043e
    function flat(len){const n=Math.max(1,Math.round(len/60));for(let i=1;i<=n;i++)addPt(genX+len*i/n,genY);genX+=len}
    // \u043a\u0430\u043d\u0438\u0441\u0442\u0440\u044b \u0447\u0435\u0440\u0435\u0437 \u043a\u0430\u0436\u0434\u044b\u0435 2400\u20134300 \u043f\u043e \u0432\u0441\u0435\u0439 \u0442\u0440\u0430\u0441\u0441\u0435, \u043a\u0440\u043e\u043c\u0435 \u043f\u043e\u0434\u043d\u043e\u0436\u0438\u044f \u0442\u0440\u0430\u043c\u043f\u043b\u0438\u043d\u0430, \u0441\u0430\u043c\u043e\u0433\u043e \u0442\u0440\u0430\u043c\u043f\u043b\u0438\u043d\u0430 \u0438 \u0437\u043e\u043d\u044b \u043f\u0440\u0438\u0437\u0435\u043c\u043b\u0435\u043d\u0438\u044f
    function placeCans(){
      while(nextCan<genX-60){
        const z=kicks.find(([a,e])=>nextCan>a-150&&nextCan<e+22+700);
        if(z){nextCan=z[1]+22+700+40;continue}
        cans.push({x:nextCan,got:false});nextCan+=2400+rng()*1900;
      }
    }
    function kicker(){
      flat(160+rng()*160);
      const Lk=150+rng()*110,end=.8+rng()*.45,Hh=end*Lk/2,x0=genX,y0=genY;
      for(let i=1;i<=12;i++){const t=i/12;addPt(x0+Lk*t,y0+Hh*t*t)}
      genX=x0+Lk;const drop=rng()<.4?0:40+rng()*120,ny=clampY(y0-drop);
      addPt(genX+22,ny);kicks.push([x0,genX]);genX+=22;genY=ny;flat(500+rng()*260);
    }
    function hill(){const Lh=380+rng()*240,h=50+rng()*80,x0=genX,y0=genY;for(let i=1;i<=18;i++){const t=i/18;addPt(x0+Lh*t,y0+h*(1-Math.cos(TAU*t))/2)}genX+=Lh;flat(120)}
    function slope(dy,Ls){const x0=genX,y0=genY,ny=clampY(y0+dy);for(let i=1;i<=7;i++){const t=i/7;addPt(x0+Ls*t,y0+(ny-y0)*t*t*(3-2*t))}genX+=Ls;genY=ny;flat(160)}
    function gen(until){while(genX<until){const r=rng();segN++;if(segN<=1)flat(700);else if(r<.5)kicker();else if(r<.66)hill();else if(r<.82)slope(-(60+rng()*100),280+rng()*100);else if(r<.93)slope(40+rng()*100,330+rng()*120);else flat(220+rng()*200)}placeCans()}
    function segAt(x){let lo=0,hi=xs.length-2;if(hi<0)return 0;if(x<=xs[0])return 0;if(x>=xs[hi+1])return hi;while(lo<hi){const m=(lo+hi+1)>>1;if(xs[m]<=x)lo=m;else hi=m-1}return lo}
    const segAng=i=>Math.atan2(ys[i+1]-ys[i],xs[i+1]-xs[i]);
    const segLen=i=>Math.hypot(xs[i+1]-xs[i],ys[i+1]-ys[i]);
    function gy(x){const i=segAt(x);const t=Math.max(0,Math.min(1,(x-xs[i])/(xs[i+1]-xs[i])));return ys[i]+(ys[i+1]-ys[i])*t}
    const wrap=a=>{a=(a+Math.PI)%TAU;if(a<0)a+=TAU;return a-Math.PI};
    function newRun(){
      seed=((Date.now()&0x7fffffff)^Math.floor(Math.random()*1e9))>>>0||7;
      xs=[];ys=[];kicks=[];cans=[];genX=0;genY=0;segN=0;nextCan=1500;
      addPt(-800,0);addPt(0,0);gen(4400);
      run={x:90,y:0,s:0,vx:0,vy:0,ang:0,av:0,ground:true,air:0,rot:0,t:0,score:0,maxX:90,flips:0,combo:0,best:0,perfects:0,state:'ready',endT:0,wheel:0,fuel:100,dry:0,cans:0,why:''};
      parts=[];camX=run.x-W/SC*.3;camY=run.y-H/SC*.4;warn(null);
    }
    // \u0410\u0432\u0430\u0440\u0438\u044f: \u043c\u0430\u0448\u0438\u043d\u0430 \u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u043d\u0430 \u0437\u0435\u043c\u043b\u0435, \u0432\u0437\u0440\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0438 \u0433\u043e\u0440\u0438\u0442
    function crash(why){
      const r=run;r.state='crash';r.endT=0;r.why=why;r.ground=true;r.y=gy(r.x);r.vx=(r.ground?r.s:r.vx)*.25;r.av=0;
      explode(r.x,r.y+20);api.Haptic.heavy();api.Snd.bad();pop('\u0410\u0432\u0430\u0440\u0438\u044f!','');flash=1;
    }
    function step(dt){
      const r=run;
      if(r.state==='crash'){
        r.endT+=dt;r.x+=r.vx*dt;r.vx*=Math.max(0,1-3*dt);r.y=gy(r.x);
        if(Math.random()<dt*40)fire(r.x+(Math.random()-.5)*60,r.y+18+Math.random()*20);
        if(r.endT>1.8)finish();return;
      }
      if(r.state!=='run')return;
      r.t+=dt;
      if(xs[xs.length-1]<r.x+3400)gen(r.x+4600);
      const fuelOk=r.fuel>0;
      const gas=ctl.gas()&&fuelOk,brake=ctl.brake();
      r.fuel=Math.max(0,r.fuel-dt*(gas?6.2:3.2));
      if(r.ground){
        const i0=segAt(r.x),th=segAng(i0);let a=0;
        if(gas)a+=r.s<0?1800:980;if(brake)a-=r.s>30?1700:420;
        a-=G*Math.sin(th);a-=.00052*r.s*Math.abs(r.s);
        if(!gas&&!brake)a-=Math.sign(r.s)*Math.min(60,Math.abs(r.s)/dt);
        r.s=Math.max(-260,Math.min(1250,r.s+a*dt));
        const nx=r.x+r.s*Math.cos(th)*dt,i1=segAt(nx);
        if(i1>i0&&r.s>60){
          const thA=segAng(i1-1),thB=segAng(i1);const k=(thA-thB)/((segLen(i1-1)+segLen(i1))/2);
          if(k>0&&r.s*r.s*k>G*Math.cos(thA)){r.ground=false;r.vx=r.s*Math.cos(thA);r.vy=r.s*Math.sin(thA);r.ang=thA;r.av=0;r.air=0;r.rot=0;r.x=nx;r.y=Math.max(r.y+r.vy*dt,gy(nx)+.5);return}
          if(thB>thA)r.s*=Math.sqrt(Math.cos(Math.min(1.2,thB-thA)));
        }
        r.x=nx;r.y=gy(nx);r.ang=segAng(segAt(nx));r.wheel+=r.s*dt/13;
        if(!fuelOk){r.dry+=dt;if(Math.abs(r.s)<25||r.dry>6){r.why='\u0422\u043e\u043f\u043b\u0438\u0432\u043e \u0437\u0430\u043a\u043e\u043d\u0447\u0438\u043b\u043e\u0441\u044c';finish()}}
      }else{
        r.vy-=G*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;
        const tq=(ctl.gas()?1:0)-(brake?1:0);
        const soft=riderSoft();if(tq)r.av+=tq*(soft?17:26)*dt;else r.av*=Math.max(0,1-(soft?5.5:4.5)*dt);
        const avMax=soft?8:11;r.av=Math.max(-avMax,Math.min(avMax,r.av));r.ang+=r.av*dt;r.rot+=r.av*dt;r.air+=dt;r.wheel+=(ctl.gas()?30:6)*dt;
        const g=gy(r.x);if(r.y<=g)land(g);
      }
      for(const cn of cans){if(cn.got||Math.abs(cn.x-r.x)>36)continue;const cy=gy(cn.x)+28;const dy=r.y+24-cy;if(Math.abs(dy)<46||(!r.ground&&dy>0&&dy<170)){cn.got=true;r.fuel=Math.min(100,r.fuel+38);r.cans++;r.dry=0;pop('+\u0442\u043e\u043f\u043b\u0438\u0432\u043e','');burst(cn.x,cy,10,'can');api.Snd.coin();api.Haptic.tap()}}
      if(r.x>r.maxX){r.score+=(r.x-r.maxX)*.05;r.maxX=r.x}
      limitCheck(sv,r.score);
    }
    function land(g){
      const r=run,th=segAng(segAt(r.x)),diff=wrap(r.ang-th);
      if(Math.abs(diff)>1.05){r.y=g;r.s=r.vx;crash('\u0410\u0432\u0430\u0440\u0438\u044f');return}
      const flips=Math.floor((Math.abs(r.rot)+1.05)/TAU);const perfect=Math.abs(diff)<.2;let pts=0;const lab=[];
      if(r.air>.5)pts+=Math.round(r.air*250);
      if(flips>0){const front=r.rot<0;pts+=flips*(front?1900:1500);lab.push((flips>1?flips+'\u00d7 ':'')+(front?'\u0444\u0440\u043e\u043d\u0442\u0444\u043b\u0438\u043f':'\u0431\u044d\u043a\u0444\u043b\u0438\u043f'));r.flips+=flips;r.combo++}else if(Math.abs(diff)>.45)r.combo=0;
      let mult=1;if(pts>0&&perfect){mult*=1.5;lab.push('\u0438\u0434\u0435\u0430\u043b\u044c\u043d\u043e');r.perfects++}
      if(flips>0&&r.combo>1){const m=1+.25*(r.combo-1);mult*=m;lab.push('\u043a\u043e\u043c\u0431\u043e \u00d7'+String(+m.toFixed(2)).replace('.',','))}
      pts=Math.round(pts*mult);
      if(pts>0){r.score+=pts;r.best=Math.max(r.best,pts);pop('+'+fmtN(pts),lab.join(', ')||'\u043f\u043e\u043b\u0451\u0442');if(flips)api.Haptic.ok()}
      else if(Math.abs(diff)>.6)pop('\u0416\u0451\u0441\u0442\u043a\u043e!','');
      let s=r.vx*Math.cos(th)+r.vy*Math.sin(th);s*=1-.45*Math.abs(Math.sin(diff));r.s=s;r.y=g;r.ground=true;r.ang=th;r.av=0;
      burst(r.x,g,6+Math.min(16,Math.abs(r.vy)/80),'dust');
    }
    async function finish(){
      const r=run;if(!r||r.state==='done')return;r.state='done';ctl.clear();warn(null);
      const score=Math.round(r.score),pps=r.t>0?Math.round(score/r.t):0;
      overlay('<h3>\u0421\u0447\u0438\u0442\u0430\u0435\u043c\u2026</h3><div class="big num">'+fmtN(score)+'</div>');
      const res=await serverEnd(sv&&sv.run,{score,flips:r.flips,dur:Math.round(r.t*1000)/1000});
      overlay(endHTML(r.why||'\u0424\u0438\u043d\u0438\u0448','',score,[['\u0414\u0438\u0441\u0442\u0430\u043d\u0446\u0438\u044f',fmtN(Math.round(r.maxX/20))+' \u043c'],['\u0424\u043b\u0438\u043f\u044b',fmtN(r.flips)],['\u041b\u0443\u0447\u0448\u0438\u0439 \u0442\u0440\u044e\u043a',fmtN(r.best)],['\u041e\u0447\u043a\u043e\u0432 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443',fmtN(pps)],['\u041a\u0430\u043d\u0438\u0441\u0442\u0440\u044b',fmtN(r.cans)]],res,!(sv&&sv.run)));
      if(res&&res.rec)api.Snd.win(4);
    }
    function burst(x,y,n,kind){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.3)*(kind==='spark'?520:260),vy:Math.random()*(kind==='spark'?420:200),life:.6,max:.6,kind,s:1})}
    function explode(x,y){
      for(let i=0;i<46;i++){const a=Math.random()*Math.PI,v=180+Math.random()*520;parts.push({x,y,vx:Math.cos(a)*v*(Math.random()<.5?-1:1),vy:Math.sin(a)*v,life:.5+Math.random()*.5,max:1,kind:'boom',s:1+Math.random()*2})}
      for(let i=0;i<14;i++)parts.push({x:x+(Math.random()-.5)*40,y:y+Math.random()*20,vx:(Math.random()-.5)*90,vy:60+Math.random()*90,life:1.4+Math.random(),max:2.4,kind:'smoke',s:2+Math.random()*2});
      for(let i=0;i<10;i++)parts.push({x,y,vx:(Math.random()-.5)*600,vy:200+Math.random()*400,life:1.2,max:1.2,kind:'debris',s:1});
    }
    function fire(x,y){parts.push({x,y,vx:(Math.random()-.5)*40,vy:80+Math.random()*90,life:.5+Math.random()*.4,max:.9,kind:'fire',s:1+Math.random()*1.4,ng:1});if(Math.random()<.35)parts.push({x,y:y+20,vx:(Math.random()-.5)*30,vy:50+Math.random()*40,life:1.6,max:1.6,kind:'smoke',s:2+Math.random()*2,ng:1})}
    const sx=x=>(x-camX)*SC,sy=y=>H-(y-camY)*SC;
    function hills(par,color,base,amp,freq){c.beginPath();c.moveTo(0,H);for(let px=0;px<=W+24;px+=24){const wx=px/SC+camX*par;c.lineTo(px,base-(Math.sin(wx*freq)*amp+Math.sin(wx*freq*2.3+1.3)*amp*.45)*Math.max(.6,SC))}c.lineTo(W,H);c.closePath();c.fillStyle=color;c.fill()}
    // \u0421\u0434\u0432\u0438\u0433, \u0447\u0442\u043e\u0431\u044b \u043f\u0435\u0440\u0435\u0432\u0451\u0440\u043d\u0443\u0442\u0430\u044f \u043c\u0430\u0448\u0438\u043d\u0430 \u043b\u0435\u0436\u0430\u043b\u0430 \u043d\u0430 \u0437\u0435\u043c\u043b\u0435, \u0430 \u043d\u0435 \u0443\u0445\u043e\u0434\u0438\u043b\u0430 \u043f\u043e\u0434 \u043d\u0435\u0451
    function liftFor(ang){const s=Math.sin(-ang),co=Math.cos(-ang);let m=0;for(const [px,py] of [[-52,0],[52,0],[-52,-58],[52,-58],[0,-58]]){const y=px*s+py*co;if(y>m)m=y}return m}
    function draw(){
      const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,col.sky1);g.addColorStop(1,col.sky2);c.fillStyle=g;c.fillRect(0,0,W,H);
      hills(.2,col.hill1,H*.52,70,.0026);hills(.45,col.hill2,H*.68,48,.0052);
      if(!xs.length)return;
      const x0=camX-60,x1=camX+W/SC+60;let i0=segAt(x0),i1=i0;while(i1<xs.length-1&&xs[i1]<x1)i1++;
      c.beginPath();c.moveTo(sx(xs[i0]),H+20);for(let i=i0;i<=i1;i++)c.lineTo(sx(xs[i]),sy(ys[i]));c.lineTo(sx(xs[i1]),H+20);c.closePath();c.fillStyle=col.ground;c.fill();
      c.beginPath();for(let i=i0;i<=i1;i++){const X=sx(xs[i]),Y=sy(ys[i]);i===i0?c.moveTo(X,Y):c.lineTo(X,Y)}c.lineJoin='round';c.lineWidth=Math.max(3,6*SC);c.strokeStyle=col.groundTop;c.stroke();
      c.save();c.setLineDash([22*SC,26*SC]);c.lineWidth=Math.max(1.5,2.5*SC);c.strokeStyle=col.road;c.globalAlpha=.5;c.beginPath();for(let i=i0;i<=i1;i++){const X=sx(xs[i]),Y=sy(ys[i])+9*SC;i===i0?c.moveTo(X,Y):c.lineTo(X,Y)}c.stroke();c.restore();
      for(const k of kicks){if(k[1]<x0||k[0]>x1)continue;const a=segAt(k[0]),b=segAt(k[1]-1);c.save();c.lineWidth=Math.max(4,8*SC);for(let pass=0;pass<2;pass++){c.setLineDash(pass?[12*SC,12*SC]:[]);c.strokeStyle=pass?'#fff':'#ff8a00';c.beginPath();for(let i=a;i<=b+1;i++){const X=sx(xs[i]),Y=sy(ys[i]);i===a?c.moveTo(X,Y):c.lineTo(X,Y)}c.stroke()}c.restore()}
      for(const cn of cans){if(cn.got||cn.x<x0||cn.x>x1)continue;const X=sx(cn.x),Y=sy(gy(cn.x)+28+Math.sin(performance.now()/300+cn.x)*4);c.save();c.translate(X,Y);c.scale(SC,SC);c.fillStyle='#ff3b30';api.rr(c,-11,-15,22,30,4);c.fill();c.fillStyle='#c4261d';c.fillRect(-11,-4,22,5);c.fillStyle='#ffd60a';c.fillRect(-5,-21,10,6);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(-6,8);c.lineTo(6,-10);c.stroke();c.restore()}
      c.font='600 '+Math.max(10,13*SC)+'px -apple-system,Arial';c.textAlign='center';
      for(let m=Math.ceil(x0/2000)*2000;m<x1;m+=2000){if(m<=0)continue;const X=sx(m),Y=sy(gy(m));c.fillStyle=col.road;c.fillRect(X-2*SC,Y-46*SC,4*SC,46*SC);c.fillStyle='#ff8a00';api.rr(c,X-18*SC,Y-64*SC,36*SC,20*SC,5*SC);c.fill();c.fillStyle='#fff';c.fillText((m/20)+' \u043c',X,Y-50*SC)}
      if(run){
        const r=run;const crashed=r.state==='crash'||(r.state==='done'&&r.why==='\u0410\u0432\u0430\u0440\u0438\u044f');
        c.save();c.translate(sx(r.x),sy(r.y));c.rotate(-r.ang);
        if(crashed){c.restore();c.save();c.translate(sx(r.x),sy(r.y)-liftFor(r.ang)*SC);c.rotate(-r.ang)}
        api.Draw.car(c,0,0,SC,look,{wheelRot:r.wheel,noShadow:!r.ground||crashed});
        if(crashed){c.globalCompositeOperation='multiply';c.fillStyle='rgba(40,30,25,.55)';api.rr(c,-54*SC,-60*SC,108*SC,62*SC,10*SC);c.fill();c.globalCompositeOperation='source-over'}
        c.restore();
      }
      for(const p of parts){
        const a=Math.max(0,p.life/p.max);const X=sx(p.x),Y=sy(p.y);
        if(p.kind==='fire'||p.kind==='boom'){c.globalAlpha=Math.min(1,a*1.4);const rad=(p.kind==='boom'?6:8)*p.s*SC*(p.kind==='fire'?a+.3:1);const gr=c.createRadialGradient(X,Y,0,X,Y,rad);gr.addColorStop(0,'#fff6b0');gr.addColorStop(.4,'#ffb020');gr.addColorStop(1,'rgba(255,60,0,0)');c.fillStyle=gr;c.beginPath();c.arc(X,Y,rad,0,TAU);c.fill()}
        else if(p.kind==='smoke'){c.globalAlpha=a*.45;c.fillStyle='#3a3a3f';c.beginPath();c.arc(X,Y,(10+(1-a)*26)*p.s*SC,0,TAU);c.fill()}
        else{c.globalAlpha=a;c.fillStyle=p.kind==='spark'?(Math.random()<.5?'#ff8a00':'#ffd23f'):p.kind==='can'?'#ffd60a':p.kind==='debris'?'#22252b':col.road;const s=(p.kind==='spark'?3:p.kind==='debris'?6:5)*SC;c.fillRect(X-s/2,Y-s/2,s,s)}
      }
      c.globalAlpha=1;
      if(flash>0){c.fillStyle='rgba(255,220,150,'+(flash*.55)+')';c.fillRect(0,0,W,H)}
    }
    let lastHud='';
    function hud(){
      if(!run)return;const s=fmtN(Math.round(run.score));const sub=fmtN(Math.round(run.maxX/20))+' \u043c \u00b7 '+fmtN(run.t>1?Math.round(run.score/run.t):0)+' \u043e\u0447\u043a/\u0441'+(sv&&sv.over?' \u00b7 \u0431\u0435\u0437 \u0432\u044b\u043f\u043b\u0430\u0442\u044b':'');
      const k=s+'|'+sub+'|'+Math.round(run.fuel);if(k===lastHud)return;lastHud=k;
      root.querySelector('#h-sc').textContent=s;root.querySelector('#h-sub').textContent=sub;
      const f=root.querySelector('#h-fuel i');if(f)f.style.width=run.fuel.toFixed(0)+'%';
    }
    function loop(ts){
      raf=requestAnimationFrame(loop);const dt=Math.min(.05,Math.max(0,(ts-last)/1000));last=ts;
      if(run&&(run.state==='run'||run.state==='crash')){acc+=dt;let n=0;while(acc>=DT&&n<14){step(DT);acc-=DT;n++}}
      for(const p of parts){if(p.kind==='smoke'||p.kind==='fire'){p.vx*=.98;p.x+=p.vx*dt;p.y+=p.vy*dt}else{p.vy-=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.kind==='debris'){const g=gy(p.x);if(p.y<g){p.y=g;p.vy*=-.3;p.vx*=.6}}}p.life-=dt}parts=parts.filter(p=>p.life>0);
      if(flash>0)flash=Math.max(0,flash-dt*3);
      if(run){const r=run;const look2=(r.ground?r.s:r.vx)*.18;const tx=r.x-W/SC*.3+Math.max(-80,Math.min(220,look2)),ty=r.y-H/SC*.42;camX+=(tx-camX)*Math.min(1,dt*6);camY+=(ty-camY)*Math.min(1,dt*4)}
      if(run&&run.x-xs[0]>3000&&run.state==='run'){let cut=0;while(cut<xs.length-4&&xs[cut+1]<run.x-1600)cut++;if(cut>0){xs.splice(0,cut);ys.splice(0,cut);kicks=kicks.filter(k=>k[1]>run.x-1600);cans=cans.filter(k=>k.x>run.x-1600)}}
      draw();hud();tickPop(dt);
    }
    async function start(){
      newRun();overlay('<h3>\u0413\u043e\u0442\u043e\u0432\u0438\u043c\u0441\u044f\u2026</h3>');
      sv=await serverStart('rider');
      if(sv.run&&sv.left<=0){sv.over=true;if(!warned.v){warned.v=true;overlay(limitIntro(sv,'Rider'));return}}
      go();
    }
    function go(){overlay(null);run.state='run';ctl.clear();acc=0;last=performance.now();api.Music.play()}
    function intro(){newRun();overlay('<h3>Rider</h3><p>\u041f\u0440\u0430\u0432\u0430\u044f \u043f\u043e\u043b\u043e\u0432\u0438\u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0430 \u2014 \u0433\u0430\u0437, \u043b\u0435\u0432\u0430\u044f \u2014 \u0442\u043e\u0440\u043c\u043e\u0437. \u0412 \u0432\u043e\u0437\u0434\u0443\u0445\u0435 \u0433\u0430\u0437 \u043a\u0440\u0443\u0442\u0438\u0442 \u043d\u0430\u0437\u0430\u0434, \u0442\u043e\u0440\u043c\u043e\u0437 \u2014 \u0432\u043f\u0435\u0440\u0451\u0434. \u0421\u043e\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u043a\u0430\u043d\u0438\u0441\u0442\u0440\u044b: \u0442\u043e\u043f\u043b\u0438\u0432\u043e \u043a\u043e\u043d\u0447\u0430\u0435\u0442\u0441\u044f. \u041e\u0434\u043d\u043e \u043e\u0447\u043a\u043e \u2014 \u043e\u0434\u043d\u0430 \u043c\u043e\u043d\u0435\u0442\u0430.</p><div class="acts"><button class="btn pri wide" data-g="start">\u041f\u043e\u0435\u0445\u0430\u043b\u0438</button><button class="btn wide" data-g="steer">'+steerLabel()+'</button><button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button></div>')}
    const onResize=()=>{({c,W,H}=fitCv(cv));SC=scOf()};window.addEventListener('resize',onResize);
    intro();last=performance.now();raf=requestAnimationFrame(loop);
    const vis=()=>{if(document.hidden&&run&&run.state==='run')pause()};document.addEventListener('visibilitychange',vis);
    function pause(){if(run&&run.state==='run'){run.state='pause';ctl.clear();overlay('<h3>\u041f\u0430\u0443\u0437\u0430</h3><p>\u0417\u0430\u0435\u0437\u0434 \u043e\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d.</p><div class="acts"><button class="btn pri wide" data-g="resume">\u041f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u044c</button><button class="btn wide" data-g="quit">\u0417\u0430\u043a\u043e\u043d\u0447\u0438\u0442\u044c \u0437\u0430\u0435\u0437\u0434</button></div>')}}
    return{
      stop(){cancelAnimationFrame(raf);ctl.off();window.removeEventListener('resize',onResize);document.removeEventListener('visibilitychange',vis)},
      cmd(k){
        if(k==='start')start();else if(k==='go')go();else if(k==='pause')pause();
        else if(k==='steer'){riderSoftSet(!riderSoft());intro()}
        else if(k==='resume'){if(run&&run.state==='pause'){run.state='run';overlay(null);last=performance.now()}}
        else if(k==='quit'){if(run){run.why='\u0417\u0430\u0435\u0437\u0434 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043d';run.state='run';finish()}}
        else if(k==='again'){intro()}else if(k==='exit'){if(run&&run.state==='pause'){run.why='\u0417\u0430\u0435\u0437\u0434 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043d';run.state='run';finish().then(close)}else close()}
      },
      _t:{get r(){return run},crash,get cans(){return cans},get kicks(){return kicks},gen:x=>gen(x)}
    };
  }

  /* =================================================================== */
  /* \u0421\u0422\u0410\u041d\u0422 \u0432 \u0434\u0443\u0445\u0435 Wheelie Life: \u0441\u043d\u0438\u0437\u0443 \u0422\u041e\u0420\u041c\u041e\u0417 \u0438 \u0413\u0410\u0417, \u0432 \u0446\u0435\u043d\u0442\u0440\u0435 \u0437\u043e\u043d\u0430 \u0422\u0420\u042e\u041a    */
  /* =================================================================== */
  const TRICKS=[['nohands','\u0411\u0435\u0437 \u0440\u0443\u043a'],['stand','\u0421\u0442\u043e\u044f \u043d\u0430 \u043f\u043e\u0434\u043d\u043e\u0436\u043a\u0430\u0445'],['superman','\u0421\u0443\u043f\u0435\u0440\u043c\u0435\u043d'],['seat','\u041d\u0430 \u043a\u0440\u044b\u043b\u0435'],['leg','\u041d\u043e\u0433\u0430 \u0432\u043f\u0435\u0440\u0451\u0434']];
  function stunt(){
    const cv=shell(hudHTML('<div id="h-st" style="margin-top:6px;color:#fff;font:700 15px -apple-system,sans-serif;text-shadow:0 1px 6px rgba(0,0,0,.5)"></div>')+
      '<div class="wl"><button class="wl-trick" id="p-trick" aria-label="\u0422\u0440\u044e\u043a"><span>\u0422\u0420\u042e\u041a</span></button><div class="wl-ped"><button class="wl-btn" id="p-brake" aria-label="\u0422\u043e\u0440\u043c\u043e\u0437">\u0422\u041e\u0420\u041c\u041e\u0417</button><button class="wl-btn gas" id="p-gas" aria-label="\u0413\u0430\u0437">\u0413\u0410\u0417</button></div></div>');
    let {c,W,H}=fitCv(cv);
    const look=api.look('bike');const col=api.colors();
    const ctl=controls({noCanvas:true,onTrick:()=>trick()});
    const VMAX=700,LIFT=13,GRAV=7.6,BRK=11,DAMP=1.7,LOOP=1.9,BAL=[1.12,1.45];
    let b=null,raf=0,last=0,acc=0,sv=null;const DT=1/120;
    const scale=()=>Math.max(1,Math.min(1.6,Math.min(H/480,W/240)));
    function newRun(){b={x:0,v:0,th:0,w:0,t:0,score:0,ground:0,streak:0,best:0,state:'ready',why:'',wt:0,crashT:0,label:'',trick:null,tricks:0,tn:0,trickBest:0};warn(null)}
    function trick(){
      if(!b||b.state!=='run')return;
      if(b.trick){return}
      if(b.th<.55){pop('\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0432\u0438\u043b\u043b\u0438','\u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u0433\u0430\u0437, \u0447\u0442\u043e\u0431\u044b \u043f\u043e\u0434\u043d\u044f\u0442\u044c \u043a\u043e\u043b\u0435\u0441\u043e');return}
      const t=TRICKS[(b.tn+Math.floor(Math.random()*TRICKS.length))%TRICKS.length];b.tn++;
      b.trick={k:t[0],n:t[1],t:0,dur:1.1,wob:(Math.random()<.5?-1:1)*(1.2+Math.random())};api.Haptic.tap();
    }
    const tb=root.querySelector('#p-trick');tb.addEventListener('pointerdown',e=>{e.preventDefault();trick();tb.classList.add('on');setTimeout(()=>tb.classList.remove('on'),120)});
    function step(dt){
      if(b.state==='crash'){b.crashT+=dt;b.v=Math.max(0,b.v-600*dt);b.x+=b.v*dt;b.th+=b.w*dt;b.w*=.96;if(b.crashT>1.2)finish();return}
      if(b.state!=='run')return;
      b.t+=dt;const gas=ctl.gas(),brake=ctl.brake();
      // \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u044c
      let a=0;if(gas)a+=430*(1-b.v/VMAX);if(brake)a-=520;a-=b.v*.05;
      b.v=Math.max(0,Math.min(VMAX,b.v+a*dt));b.x+=b.v*dt;
      // \u043f\u043e\u0434\u044a\u0451\u043c \u043f\u0435\u0440\u0435\u0434\u043d\u0435\u0433\u043e \u043a\u043e\u043b\u0435\u0441\u0430: \u0433\u0430\u0437 \u043f\u043e\u0434\u043d\u0438\u043c\u0430\u0435\u0442 \u043d\u0430 \u043b\u044e\u0431\u043e\u0439 \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u0438 (\u043f\u043e\u0441\u043b\u0435 \u043f\u0440\u0438\u0437\u0435\u043c\u043b\u0435\u043d\u0438\u044f \u0442\u043e\u0436\u0435)
      const lift=gas?LIFT*(.6+.4*Math.min(1,b.v/220))*(1-.45*Math.min(1,b.th/1.6)):0;
      let al=lift-GRAV*Math.cos(b.th)-(brake&&b.th>0?BRK:0)-DAMP*b.w;
      if(b.trick)al+=b.trick.wob*Math.sin(b.trick.t*9);
      b.w+=al*dt;b.th+=b.w*dt;
      if(b.th<=0){if(b.w<-2.2&&b.streak>.3)api.Haptic.tap();b.th=0;b.w=Math.max(0,b.w);if(b.trick){pop('\u0422\u0440\u044e\u043a \u0441\u043e\u0440\u0432\u0430\u043d','');b.trick=null}}
      if(b.th>LOOP){crash('\u041f\u0435\u0440\u0435\u0432\u0435\u0440\u043d\u0443\u043b\u0441\u044f \u0447\u0435\u0440\u0435\u0437 \u0441\u043f\u0438\u043d\u0443');return}
      // \u043e\u0447\u043a\u0438: \u0431\u044b\u0441\u0442\u0440\u0435\u0435, \u0447\u0435\u043c \u0440\u0430\u043d\u044c\u0448\u0435; \u0431\u0430\u043b\u0430\u043d\u0441 \u00d71,5, \u0441\u0435\u0440\u0438\u044f \u0434\u043e \u00d72, \u0442\u0440\u044e\u043a\u0438 \u0441\u0432\u0435\u0440\u0445\u0443
      const kmh=b.v/20*3.6;let rate=0;b.label='';
      if(b.th>.35){
        b.streak+=dt;b.wt+=dt;
        const sweet=b.th>=BAL[0]&&b.th<=BAL[1];
        const mult=(sweet?1.5:1)*(1+Math.min(b.streak,20)*.05)*(b.trick?2:1);
        rate=(40+kmh*1.6)*mult;b.label=(b.trick?b.trick.n+' \u00d72':sweet?'\u0411\u0430\u043b\u0430\u043d\u0441 \u00d71,5':'\u0412\u0438\u043b\u043b\u0438')+' \u00b7 \u0441\u0435\u0440\u0438\u044f \u00d7'+(1+Math.min(b.streak,20)*.05).toFixed(2).replace('.',',');
        if(b.v<5)rate=0;
      }else{if(b.streak>b.best)b.best=b.streak;b.streak=0}
      b.score+=rate*dt;
      // \u0442\u0440\u044e\u043a
      if(b.trick){b.trick.t+=dt;if(b.trick.t>=b.trick.dur){if(b.th>.35){b.tricks++;const bonus=300+150*Math.min(10,b.tricks);b.score+=bonus;b.trickBest=Math.max(b.trickBest,bonus);pop(b.trick.n+'!','+'+fmtN(bonus));api.Haptic.ok();api.Snd.coin()}b.trick=null}}
      // \u0434\u043e\u043b\u0433\u043e \u043d\u0430 \u0434\u0432\u0443\u0445 \u043a\u043e\u043b\u0451\u0441\u0430\u0445 \u2014 \u043a\u043e\u043d\u0435\u0446 \u0437\u0430\u0435\u0437\u0434\u0430
      if(b.th<.06){b.ground+=dt;if(b.ground>3){b.why='\u0421\u043b\u0438\u0448\u043a\u043e\u043c \u0434\u043e\u043b\u0433\u043e \u043d\u0430 \u0434\u0432\u0443\u0445 \u043a\u043e\u043b\u0451\u0441\u0430\u0445';b.state='crash';b.crashT=.9;finish();return}}else b.ground=0;
      limitCheck(sv,b.score);
    }
    function crash(why){b.why=why;b.state='crash';b.crashT=0;b.w*=.5;b.trick=null;api.Haptic.heavy();api.Snd.bad();pop(why,'')}
    async function finish(){
      if(!b||b.state==='done')return;b.state='done';ctl.clear();warn(null);if(b.streak>b.best)b.best=b.streak;
      const score=Math.round(b.score);
      overlay('<h3>\u0421\u0447\u0438\u0442\u0430\u0435\u043c\u2026</h3><div class="big num">'+fmtN(score)+'</div>');
      const res=await serverEnd(sv&&sv.run,{score,wt:Math.round(b.wt),tricks:b.tricks,dur:Math.round(b.t*1000)/1000});
      const f1=x=>x.toFixed(1).replace('.',',')+' \u0441';
      overlay(endHTML(b.why||'\u0424\u0438\u043d\u0438\u0448','',score,[['\u0414\u0438\u0441\u0442\u0430\u043d\u0446\u0438\u044f',fmtN(Math.round(b.x/20))+' \u043c'],['\u041d\u0430 \u0437\u0430\u0434\u043d\u0435\u043c \u043a\u043e\u043b\u0435\u0441\u0435',f1(b.wt)],['\u041b\u0443\u0447\u0448\u0430\u044f \u0441\u0435\u0440\u0438\u044f',f1(b.best)],['\u0422\u0440\u044e\u043a\u0438',fmtN(b.tricks)],['\u041e\u0447\u043a\u043e\u0432 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443',fmtN(b.t>0?Math.round(score/b.t):0)]],res,!(sv&&sv.run)));
      if(res&&res.rec)api.Snd.win(4);
    }
    function draw(){
      const s=scale();const gy=H*.64;
      const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,col.sky1);g.addColorStop(1,col.sky2);c.fillStyle=g;c.fillRect(0,0,W,H);
      // \u043c\u043e\u0440\u0435 \u0438 \u043d\u0430\u0431\u0435\u0440\u0435\u0436\u043d\u0430\u044f, \u043a\u0430\u043a \u0432 Wheelie Life
      c.fillStyle='rgba(30,140,200,.55)';c.fillRect(0,gy-70,W,40);
      const off=b?b.x*.15:0;
      for(let i=-1;i<Math.ceil(W/70)+2;i++){const k=Math.floor(off/70)+i;const h=40+((k*7919)%9)*10;const x=i*70-(off%70);c.fillStyle=col.hill1;c.fillRect(x,gy-h-70,62,h)}
      c.fillStyle=col.hill2;c.fillRect(0,gy-30,W,30);
      // \u043e\u0433\u0440\u0430\u0436\u0434\u0435\u043d\u0438\u0435
      const off2=b?b.x*.9:0;c.fillStyle='#c9d0d8';c.fillRect(0,gy-26,W,5);for(let i=-1;i<Math.ceil(W/90)+2;i++){const x=i*90-(off2%90);c.fillRect(x,gy-26,5,26)}
      c.fillStyle=col.ground;c.fillRect(0,gy,W,H-gy);
      c.fillStyle='#ffd60a';c.fillRect(0,gy+4,W,4);
      c.strokeStyle=col.road;c.globalAlpha=.6;c.lineWidth=4;c.setLineDash([36,30]);c.lineDashOffset=b?b.x%66:0;c.beginPath();c.moveTo(0,gy+42);c.lineTo(W,gy+42);c.stroke();c.setLineDash([]);c.globalAlpha=1;
      if(b){c.fillStyle=col.road;c.font='600 12px -apple-system,Arial';c.textAlign='center';for(let m=Math.ceil((b.x-W)/400)*400;m<b.x+W;m+=400){const X=W*.46+(m-b.x);if(X<-20||X>W+20)continue;c.globalAlpha=.7;c.fillRect(X-1,gy+14,2,14);c.fillText((m/20)+' \u043c',X,gy+64);c.globalAlpha=1}}
      if(!b)return;
      const rx=W*.46;
      api.Draw.bike(c,rx,gy,s,look,{pitch:b.th,wheelRot:b.x/12,pose:b.trick?b.trick.k:'ride'});
      // \u0448\u043a\u0430\u043b\u0430 \u043d\u0430\u043a\u043b\u043e\u043d\u0430: \u0437\u0435\u043b\u0451\u043d\u0430\u044f \u0437\u043e\u043d\u0430 \u0431\u0430\u043b\u0430\u043d\u0441\u0430, \u043a\u0440\u0430\u0441\u043d\u0430\u044f \u2014 \u043e\u043f\u0440\u043e\u043a\u0438\u0434\u044b\u0432\u0430\u043d\u0438\u0435
      const bw=Math.min(260,W*.62),bx=(W-bw)/2,by=gy+78;
      c.fillStyle='rgba(0,0,0,.28)';api.rr(c,bx,by,bw,10,5);c.fill();
      const zone=v=>bx+bw*Math.max(0,Math.min(1,v/LOOP));
      c.fillStyle='rgba(48,209,88,.85)';c.fillRect(zone(BAL[0]),by,zone(BAL[1])-zone(BAL[0]),10);
      c.fillStyle='rgba(255,69,58,.85)';c.fillRect(zone(LOOP-.25),by,zone(LOOP)-zone(LOOP-.25),10);
      c.fillStyle='#fff';c.beginPath();c.arc(zone(b.th),by+5,8,0,TAU);c.fill();
      if(b.state==='run'&&b.th<.06&&b.ground>.6){c.fillStyle='rgba(255,69,58,.95)';c.font='700 15px -apple-system,Arial';c.textAlign='center';c.fillText('\u0416\u043c\u0438 \u0413\u0410\u0417 \u2014 \u043f\u043e\u0434\u043d\u0438\u043c\u0430\u0439 \u043a\u043e\u043b\u0435\u0441\u043e! '+(3-b.ground).toFixed(1).replace('.',',')+' \u0441',W/2,by+32)}
    }
    let lastHud='';
    function hud(){if(!b)return;const s=fmtN(Math.round(b.score));const kmh=Math.round(b.v/20*3.6);const sub=kmh+' \u043a\u043c/\u0447'+(sv&&sv.over?' \u00b7 \u0431\u0435\u0437 \u0432\u044b\u043f\u043b\u0430\u0442\u044b':'');const st=b.label||'';const k=s+sub+st;if(k===lastHud)return;lastHud=k;root.querySelector('#h-sc').textContent=s;root.querySelector('#h-sub').textContent=sub;root.querySelector('#h-st').textContent=st}
    function loop(ts){raf=requestAnimationFrame(loop);const dt=Math.min(.05,Math.max(0,(ts-last)/1000));last=ts;if(b&&(b.state==='run'||b.state==='crash')){acc+=dt;let n=0;while(acc>=DT&&n<14){step(DT);acc-=DT;n++}}draw();hud();tickPop(dt)}
    async function start(){newRun();overlay('<h3>\u0413\u043e\u0442\u043e\u0432\u0438\u043c\u0441\u044f\u2026</h3>');sv=await serverStart('stunt');if(sv.run&&sv.left<=0){sv.over=true;if(!warned.v){warned.v=true;overlay(limitIntro(sv,'\u0421\u0442\u0430\u043d\u0442'));return}}go()}
    function go(){overlay(null);b.state='run';ctl.clear();acc=0;last=performance.now();api.Music.play()}
    function intro(){newRun();overlay('<h3>\u0421\u0442\u0430\u043d\u0442</h3><p>\u0414\u0435\u0440\u0436\u0438\u0442\u0435 <b>\u0413\u0410\u0417</b> \u2014 \u043f\u0435\u0440\u0435\u0434\u043d\u0435\u0435 \u043a\u043e\u043b\u0435\u0441\u043e \u043f\u043e\u0434\u043d\u0438\u043c\u0430\u0435\u0442\u0441\u044f. <b>\u0422\u041e\u0420\u041c\u041e\u0417</b> \u043e\u043f\u0443\u0441\u043a\u0430\u0435\u0442 \u0435\u0433\u043e. \u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0442\u043e\u0447\u043a\u0443 \u0432 \u0437\u0435\u043b\u0451\u043d\u043e\u0439 \u0437\u043e\u043d\u0435 \u2014 \u043e\u0447\u043a\u0438 \u00d71,5, \u0430 \u0447\u0435\u043c \u0434\u043e\u043b\u044c\u0448\u0435 \u0432\u0438\u043b\u043b\u0438, \u0442\u0435\u043c \u0432\u044b\u0448\u0435 \u043c\u043d\u043e\u0436\u0438\u0442\u0435\u043b\u044c \u0441\u0435\u0440\u0438\u0438. \u041d\u0430\u0436\u043c\u0438\u0442\u0435 <b>\u0422\u0420\u042e\u041a</b> \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u0432\u0438\u043b\u043b\u0438 \u2014 \u0433\u043e\u043d\u0449\u0438\u043a \u0432\u044b\u043f\u043e\u043b\u043d\u0438\u0442 \u0442\u0440\u044e\u043a: \u043e\u0447\u043a\u0438 \u00d72 \u0438 \u0431\u043e\u043d\u0443\u0441. \u041f\u0435\u0440\u0435\u0432\u0435\u0440\u043d\u0443\u043b\u0441\u044f \u0438\u043b\u0438 3 \u0441\u0435\u043a\u0443\u043d\u0434\u044b \u043d\u0430 \u0434\u0432\u0443\u0445 \u043a\u043e\u043b\u0451\u0441\u0430\u0445 \u2014 \u043a\u043e\u043d\u0435\u0446 \u0437\u0430\u0435\u0437\u0434\u0430.</p><div class="acts"><button class="btn pri wide" data-g="start">\u041f\u043e\u0435\u0445\u0430\u043b\u0438</button><button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button></div>')}
    const onResize=()=>{({c,W,H}=fitCv(cv))};window.addEventListener('resize',onResize);
    intro();last=performance.now();raf=requestAnimationFrame(loop);
    const vis=()=>{if(document.hidden&&b&&b.state==='run')pause()};document.addEventListener('visibilitychange',vis);
    function pause(){if(b&&b.state==='run'){b.state='pause';ctl.clear();overlay('<h3>\u041f\u0430\u0443\u0437\u0430</h3><div class="acts"><button class="btn pri wide" data-g="resume">\u041f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u044c</button><button class="btn wide" data-g="quit">\u0417\u0430\u043a\u043e\u043d\u0447\u0438\u0442\u044c \u0437\u0430\u0435\u0437\u0434</button></div>')}}
    return{
      stop(){cancelAnimationFrame(raf);ctl.off();window.removeEventListener('resize',onResize);document.removeEventListener('visibilitychange',vis)},
      cmd(k){if(k==='start')start();else if(k==='go')go();else if(k==='pause')pause();else if(k==='resume'){if(b&&b.state==='pause'){b.state='run';overlay(null);last=performance.now()}}else if(k==='quit'){if(b){b.why='\u0417\u0430\u0435\u0437\u0434 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043d';b.state='run';finish()}}else if(k==='again')intro();else if(k==='exit'){if(b&&b.state==='pause'){b.why='\u0417\u0430\u0435\u0437\u0434 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043d';b.state='run';finish().then(close)}else close()}},
      _t:{get b(){return b},step,trick}
    };
  }

  /* =================================================================== */
  /* \u0413\u0410\u0417 \u0412 \u041f\u041e\u041b: \u043a\u0442\u043e \u0431\u044b\u0441\u0442\u0440\u0435\u0435 \u0436\u043c\u0451\u0442                                          */
  /* =================================================================== */
  const DIFF=['\u041b\u0435\u0433\u043a\u043e','\u041d\u043e\u0440\u043c\u0430\u043b\u044c\u043d\u043e','\u0421\u043b\u043e\u0436\u043d\u043e'];
  function gas(){
    const COLORS=['#ff453a','#0a84ff','#30d158','#ffd60a'];const GOAL=60;
    let mode=null,n=2,diff=+(sessionStorage.getItem('gas_diff')||0)||0,st=null,raf=0;
    root.innerHTML='';root.classList.add('on');document.body.style.overflow='hidden';
    const setDiff=v=>{diff=Math.max(0,Math.min(2,v));try{sessionStorage.setItem('gas_diff',diff)}catch(e){}};
    function menu(){
      cancelAnimationFrame(raf);st=null;
      root.innerHTML='<div class="gover" style="background:linear-gradient(180deg,#ff5145,#9e1b12)"><div class="box"><h3>\u0413\u0430\u0437 \u0432 \u043f\u043e\u043b</h3><p>\u0416\u043c\u0438\u0442\u0435 \u043d\u0430 \u0441\u0432\u043e\u044e \u0437\u043e\u043d\u0443 \u043a\u0430\u043a \u043c\u043e\u0436\u043d\u043e \u0431\u044b\u0441\u0442\u0440\u0435\u0435. \u041f\u0435\u0440\u0432\u044b\u0439, \u043a\u0442\u043e \u043f\u0440\u043e\u0435\u0434\u0435\u0442 \u0442\u0440\u0430\u0441\u0441\u0443, \u043f\u043e\u0431\u0435\u0436\u0434\u0430\u0435\u0442.</p>'+
        '<div style="text-align:left;font:600 15px -apple-system,sans-serif;margin:14px 2px 8px">\u041f\u0440\u043e\u0442\u0438\u0432 \u0431\u043e\u0442\u0430</div><div class="segbox" style="margin-bottom:10px">'+DIFF.map((t,i)=>'<button class="'+(diff===i?'on':'')+'" data-g="diff" data-v="'+i+'">'+t+'</button>').join('')+'</div><button class="btn pri wide" data-g="bot">\u0418\u0433\u0440\u0430\u0442\u044c \u0441 \u0431\u043e\u0442\u043e\u043c</button>'+
        '<div style="text-align:left;font:600 15px -apple-system,sans-serif;margin:18px 2px 8px">\u041d\u0430 \u043e\u0434\u043d\u043e\u043c \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0435</div><div class="segbox" style="margin-bottom:10px">'+[2,3,4].map(v=>'<button class="'+(n===v?'on':'')+'" data-g="num" data-v="'+v+'">'+v+' \u0438\u0433\u0440\u043e\u043a\u0430</button>').join('')+'</div><button class="btn wide" data-g="local">\u0418\u0433\u0440\u0430\u0442\u044c \u0432\u043c\u0435\u0441\u0442\u0435</button>'+
        '<div class="acts"><button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button></div></div></div>';
    }
    function startRace(m){
      mode=m;const players=m==='bot'?2:n;
      st={p:Array.from({length:players},(_,i)=>({c:0,t:0,bot:m==='bot'&&i===1})),go:0,state:'count',win:-1,t0:0};
      const grid=players===2?'grid-template-rows:1fr 1fr':players===3?'grid-template-rows:1fr 1fr 1fr':'grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr';
      // \u043f\u0440\u043e\u0442\u0438\u0432 \u0431\u043e\u0442\u0430: \u0431\u043e\u0442 \u0441\u0432\u0435\u0440\u0445\u0443, \u0432\u0430\u0448\u0430 \u0437\u043e\u043d\u0430 \u2014 \u0441\u043d\u0438\u0437\u0443, \u043f\u043e\u0434 \u0431\u043e\u043b\u044c\u0448\u0438\u043c \u043f\u0430\u043b\u044c\u0446\u0435\u043c
      const order=m==='bot'?[1,0]:st.p.map((_,i)=>i);
      root.innerHTML='<div class="tap-zones" style="'+grid+'">'+order.map(i=>{const p=st.p[i];const flip=m!=='bot'&&((players===2&&i===0)||(players===4&&i<2));return'<button class="tz" data-z="'+i+'" style="background:linear-gradient(180deg,'+COLORS[i]+','+shade(COLORS[i])+');'+(flip?'transform:rotate(180deg);':'')+(p.bot?'pointer-events:none;filter:saturate(.75);':'')+'"><div class="lane"><canvas></canvas></div><div class="cnt num">0</div><div style="font:600 15px -apple-system,sans-serif;opacity:.85">'+(p.bot?'\u0411\u043e\u0442 \u00b7 '+DIFF[diff]:m==='bot'?'\u0412\u044b \u2014 \u0436\u043c\u0438\u0442\u0435 \u0437\u0434\u0435\u0441\u044c':'\u0418\u0433\u0440\u043e\u043a '+(i+1))+'</div></button>'}).join('')+'</div><div class="gpop" style="top:42%"></div>';
      qsa('.tz').forEach(z=>z.addEventListener('pointerdown',e=>{e.preventDefault();tap(+z.dataset.z,z)}));
      st.go=performance.now()+3000;st.last=0;
      // \u043e\u0434\u0438\u043d \u0446\u0438\u043a\u043b \u043d\u0430 \u0433\u043e\u043d\u043a\u0443: \u043f\u0440\u043e\u0448\u043b\u044b\u0439 \u0446\u0438\u043a\u043b \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u043c, \u0438\u043d\u0430\u0447\u0435 \u043f\u0440\u0438 \u0440\u0435\u0432\u0430\u043d\u0448\u0435 \u0431\u043e\u0442 \u0443\u0441\u043a\u043e\u0440\u044f\u043b\u0441\u044f \u0441 \u043a\u0430\u0436\u0434\u043e\u0439 \u043f\u043e\u043f\u044b\u0442\u043a\u043e\u0439
      cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
    }
    function shade(h){const nn=parseInt(h.slice(1),16);const f=v=>Math.round(v*.62);return'rgb('+f(nn>>16)+','+f(nn>>8&255)+','+f(nn&255)+')'}
    const qsa=s=>[...root.querySelectorAll(s)];
    function tap(i,z){
      if(!st||st.state!=='race')return;const p=st.p[i];if(p.bot)return;
      p.c++;if(z){z.classList.add('flash');setTimeout(()=>z.classList.remove('flash'),60)}api.Haptic.tick();
      if(p.c>=GOAL)win(i);
    }
    function win(i){if(st.state!=='race')return;st.state='done';st.win=i;const t=((performance.now()-st.t0)/1000).toFixed(2).replace('.',',');const p=st.p[i];api.Snd.win(3);api.Haptic.ok();
      let acts;
      if(mode==='bot'){
        const won=!p.bot;
        // \u0441\u043b\u043e\u0436\u043d\u043e\u0441\u0442\u044c \u043c\u0435\u043d\u044f\u0435\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u0438\u0433\u0440\u043e\u043a: \u043f\u0440\u0435\u0434\u043b\u0430\u0433\u0430\u0435\u043c \u043e\u0441\u0442\u0430\u0442\u044c\u0441\u044f \u0438\u043b\u0438 \u043f\u0435\u0440\u0435\u0439\u0442\u0438
        acts=(won&&diff<2?'<button class="btn pri wide" data-g="harder">\u0421\u043b\u043e\u0436\u043d\u0435\u0435: \u00ab'+DIFF[diff+1]+'\u00bb</button><button class="btn wide" data-g="rematch">\u0415\u0449\u0451 \u0440\u0430\u0437 \u043d\u0430 \u00ab'+DIFF[diff]+'\u00bb</button>':
          won?'<button class="btn pri wide" data-g="rematch">\u0415\u0449\u0451 \u0440\u0430\u0437 \u043d\u0430 \u00ab'+DIFF[diff]+'\u00bb</button>':
          '<button class="btn pri wide" data-g="rematch">\u0420\u0435\u0432\u0430\u043d\u0448 \u043d\u0430 \u00ab'+DIFF[diff]+'\u00bb</button>'+(diff>0?'<button class="btn wide" data-g="easier">\u041f\u043e\u043b\u0435\u0433\u0447\u0435: \u00ab'+DIFF[diff-1]+'\u00bb</button>':''));
      }else acts='<button class="btn pri wide" data-g="rematch">\u0415\u0449\u0451 \u0440\u0430\u0437</button>';
      setTimeout(()=>{root.insertAdjacentHTML('beforeend','<div class="gover"><div class="box"><h3>'+(mode==='bot'?(p.bot?'\u0411\u043e\u0442 \u0431\u044b\u0441\u0442\u0440\u0435\u0435':'\u0412\u044b \u043f\u043e\u0431\u0435\u0434\u0438\u043b\u0438!'):'\u041f\u043e\u0431\u0435\u0434\u0438\u043b \u0438\u0433\u0440\u043e\u043a '+(i+1))+'</h3><p>\u0422\u0440\u0430\u0441\u0441\u0430 \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u0430 \u0437\u0430 '+t+' \u0441'+(mode==='bot'?' \u00b7 \u0443\u0440\u043e\u0432\u0435\u043d\u044c \u00ab'+DIFF[diff]+'\u00bb':'')+'</p><div class="acts">'+acts+'<button class="btn wide" data-g="menu">\u0414\u0440\u0443\u0433\u043e\u0439 \u0440\u0435\u0436\u0438\u043c</button><button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button></div></div></div>')},300)}
    function loop(ts){
      raf=requestAnimationFrame(loop);if(!st)return;
      const pop=root.querySelector('.gpop');
      if(st.state==='count'){const lf=Math.ceil((st.go-ts)/1000);if(pop){pop.innerHTML=lf>0?String(lf):'\u0413\u0430\u0437!';pop.classList.add('show')}if(ts>=st.go){st.state='race';st.t0=ts;api.Haptic.heavy();setTimeout(()=>{if(pop)pop.classList.remove('show')},500)}}
      // \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u044c \u0431\u043e\u0442\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f \u043f\u043e \u0440\u0435\u0430\u043b\u044c\u043d\u043e\u043c\u0443 \u0432\u0440\u0435\u043c\u0435\u043d\u0438, \u0430 \u043d\u0435 \u043f\u043e \u043a\u0430\u0434\u0440\u0430\u043c: \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0430\u0445 120 \u0413\u0446 \u043e\u043d \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u0436\u043c\u0451\u0442 \u0432\u0434\u0432\u043e\u0435 \u0431\u044b\u0441\u0442\u0440\u0435\u0435
      const dt=st.last?Math.min(.1,Math.max(0,(ts-st.last)/1000)):0;st.last=ts;
      if(st.state==='race'){for(const p of st.p)if(p.bot){const rate=[5.2,7.2,9.4][diff]*(0.85+Math.random()*.3);p.t+=rate*dt;while(p.t>=1){p.t-=1;p.c++;if(p.c>=GOAL){win(st.p.indexOf(p));break}}}}
      qsa('.tz').forEach(z=>{const i=+z.dataset.z;const p=st.p[i];z.querySelector('.cnt').textContent=Math.min(GOAL,p.c);const cv=z.querySelector('canvas');if(!cv._fit){const r=cv.getBoundingClientRect();cv.width=r.width*2;cv.height=r.height*2;cv._fit=1}const c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);const W=cv.width/2,H=cv.height/2;c.clearRect(0,0,W,H);
        for(let j=0;j<4;j++){c.fillStyle=j%2?'#111':'#fff';c.fillRect(W-14,j*H/4,7,H/4);c.fillStyle=j%2?'#fff':'#111';c.fillRect(W-7,j*H/4,7,H/4)}
        const x=12+(W-60)*Math.min(1,p.c/GOAL);api.Draw.car(c,x+20,H-6,H/70,{skin:['car:muscle','car:sport','car:coupe','car:buggy'][i],c1:'white',c2:'black',wh:'sport'},{wheelRot:p.c,noShadow:true})});
    }
    menu();
    cur={stop(){cancelAnimationFrame(raf)},cmd(k,el){
      if(k==='diff'){setDiff(+el.dataset.v);menu()}else if(k==='num'){n=+el.dataset.v;menu()}
      else if(k==='bot')startRace('bot');else if(k==='local')startRace('local');else if(k==='rematch')startRace(mode);
      else if(k==='harder'){setDiff(diff+1);startRace('bot')}else if(k==='easier'){setDiff(diff-1);startRace('bot')}
      else if(k==='menu')menu();else if(k==='exit')close();
    },_t:{get st(){return st},get diff(){return diff},tap}};
  }

  /* =================================================================== */
  /* \u0422\u0420\u0410\u0421\u0421\u0410 2.7.2: 4 \u0443\u0447\u0430\u0441\u0442\u043a\u0430 (Rider -> \u0414\u0440\u0430\u0433 -> \u0421\u0442\u0430\u043d\u0442 -> \u0413\u0430\u0437 \u0432 \u043f\u043e\u043b), 3 \u0434\u043e\u0440\u043e\u0433\u0438 */
  /* \u043f\u0440\u0438\u0437\u0440\u0430\u043a\u0438 \u0441 \u0440\u0435\u0430\u043b\u044c\u043d\u043e\u0439 \u043c\u0430\u0448\u0438\u043d\u043e\u0439/\u043d\u043e\u043c\u0435\u0440\u043e\u043c, \u0447\u0435\u043a\u043f\u043e\u0438\u043d\u0442\u044b, \u043c\u0433\u043d\u043e\u0432\u0435\u043d\u043d\u044b\u0439 \u0440\u0435\u0441\u0442\u0430\u0440\u0442   */
  /* =================================================================== */
  let trkWrCache=null; // 2.7.2: \u043b\u0438\u0434\u0435\u0440 \u0442\u0440\u0430\u0441\u0441\u044b \u043f\u043e \u0434\u043e\u0440\u043e\u0433\u0430\u043c {r1:\u2026, r2:\u2026, r3:\u2026}
  function track(opt){
    opt=opt||{};
    // 2.7.2: \u0440\u0435\u0436\u0438\u043c\u044b \u2014 \u043e\u0431\u044b\u0447\u043d\u044b\u0439 \u0437\u0430\u0435\u0437\u0434 (4 \u0443\u0447\u0430\u0441\u0442\u043a\u0430, \u0434\u043e\u0440\u043e\u0433\u0443 \u0432\u044b\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440), \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0430 \u0443\u0447\u0430\u0441\u0442\u043a\u0430 (\u0434\u043e\u0440\u043e\u0433\u0430 \u043d\u0430 \u0432\u044b\u0431\u043e\u0440) \u0438 \u043e\u0431\u0443\u0447\u0435\u043d\u0438\u0435
    const mode=opt.mode==='practice'?'practice':opt.mode==='tut'?'tut':'normal';
    const pracSec=L.TRK_SECS[opt.sec]?opt.sec:'rider';
    const order=mode==='practice'?[pracSec]:L.TRK_MAIN.secs.slice();
    const diff=mode==='tut'?L.TRK_TUT.diff:L.TRK_MAIN.diff,len=mode==='tut'?L.TRK_TUT.len:L.TRK_MAIN.len;
    const S0=api.getS?api.getS():null;
    const trkS=(S0&&S0.track)||{att:0,best:{},sec:{},tut:0};
    const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
    const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
    let ghostMode=opt.ghost?'rival':(lsGet('nomera27_ghost')||'auto');
    let road=L.trkRoad(opt.road||'r1');

    // \u0427\u0438\u0441\u0442\u044b\u0439 \u044d\u043a\u0440\u0430\u043d \u043a\u0430\u043a \u0432 Geometry Dash: \u0442\u043e\u043d\u043a\u0430\u044f \u043f\u043e\u043b\u043e\u0441\u0430 \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441\u0430, \u0432\u0440\u0435\u043c\u044f \u0438 \u043f\u0430\u0443\u0437\u0430. \u041f\u043e\u0434\u043f\u0438\u0441\u0438 \u043f\u0435\u0434\u0430\u043b\u0435\u0439 \u043d\u0435 \u043c\u0435\u043d\u044f\u044e\u0442\u0441\u044f
    const hud='<div class="trk-top">'+
        '<div class="trk-pb"><i id="tk-prog"></i>'+order.slice(1).map((_,i)=>'<b style="left:'+((i+1)*100/order.length).toFixed(2)+'%"></b>').join('')+'</div>'+
        '<div class="trk-tr"><span class="trk-tm num" id="tk-tm">0,000</span>'+
        '<button class="glass trk-ibtn" data-g="pause" aria-label="\u041f\u0430\u0443\u0437\u0430">'+ic('pause')+'</button></div>'+
      '</div>'+
      '<div class="trk-intro" id="tk-intro"></div>'+
      '<div class="trk-tut" id="tk-tut"></div>'+
      '<div class="gpop"></div>'+
      '<div class="pedals trk-peds">'+
        '<button class="pedal glass" id="p-brake" aria-label="\u041b\u0435\u0432\u0430\u044f \u043f\u043e\u043b\u043e\u0432\u0438\u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0430">'+ic('brake')+'</button>'+
        '<button class="pedal glass" id="p-gas" aria-label="\u041f\u0440\u0430\u0432\u0430\u044f \u043f\u043e\u043b\u043e\u0432\u0438\u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0430">'+ic('gas')+'</button>'+
      '</div>';

    const cv=shell(hud);
    root.classList.add('trk');
    let {c,W,H}=fitCv(cv);
    const ctl=controls();
    const myCar=api.look('car'),myBike=api.look('bike');
    const seedOf=()=>mode==='tut'?L.TRK_TUT.seed:L.TRK_ROADS[road].seed;
    let baseSpecs=[],specs=[];
    // \u0437\u0435\u043b\u0451\u043d\u044b\u0439 \u0441\u0432\u0435\u0442 \u0434\u0440\u0430\u0433\u0430 \u0432 \u043a\u0430\u0436\u0434\u043e\u043c \u0437\u0430\u0435\u0437\u0434\u0435 \u0437\u0430\u0433\u043e\u0440\u0430\u0435\u0442\u0441\u044f \u0432 \u043d\u043e\u0432\u044b\u0439 \u043c\u043e\u043c\u0435\u043d\u0442 \u2014 \u0435\u0433\u043e \u043d\u0435\u043b\u044c\u0437\u044f \u0432\u044b\u0443\u0447\u0438\u0442\u044c
    const rndGt=()=>{let r=0;try{const a=new Uint32Array(1);crypto.getRandomValues(a);r=a[0]}catch(e){r=Math.floor(Math.random()*4294967295)}return L.TRK_GT_MIN+(r%(L.TRK_GT_MAX-L.TRK_GT_MIN+1))};
    const gtOf=rep=>{const m=/^G(\d{2,3}):/.exec(rep||'');return m?parseInt(m[1],10):0};

    let sv=null,startingSv=null,waiting=false;
    let attSession=0,maxPctSession=0,maxSecSession=0;
    let secIdx=0,sec=null,curInp=[],doneReplays=[],doneMs=[],doneSummaries=[];
    let usedCp=false,paused=false,ended=false,crashed=false;
    let introT=0,acc=0,lastTs=0,raf=0,wheelPhase=0,lastPopTxt='';
    let ghostInfo=null,ghostFrames=order.map(()=>null);
    let tapTicks=[],tapSeen=0,swallow=false,tutWait=null,tutDone={},snaps=[],riderHint=lsGet('nomera272_rh')==='1';

    function setRoad(r){
      road=L.trkRoad(r);
      baseSpecs=order.map(sid=>L.trkBuildSectionSpec(sid,seedOf(),diff,len));
      specs=baseSpecs.slice();
      buildGhost();
    }

    function flushProg(){
      if(mode!=='tut'&&attSession>0&&api.online()){
        const sendAtt=attSession;attSession=0;
        api.act('trkProg',{att:sendAtt,pct:maxPctSession,sec:maxSecSession}).catch(()=>{});
      }
    }
    function startSession(){
      if(mode==='tut'||!api.online())return Promise.resolve(null);
      if(startingSv)return startingSv;
      const p={mode,sec:pracSec,diff,len};
      // \u0441\u0432\u043e\u044e \u0434\u043e\u0440\u043e\u0433\u0443 \u0432\u044b\u0431\u0438\u0440\u0430\u044e\u0442 \u0432 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0435 \u0438 \u0432 \u0433\u043e\u043d\u043a\u0435 \u0441 \u043f\u0440\u0438\u0437\u0440\u0430\u043a\u043e\u043c \u0438\u0437 \u0442\u0430\u0431\u043b\u0438\u0446\u044b \u0440\u0435\u043a\u043e\u0440\u0434\u043e\u0432; \u043e\u0431\u044b\u0447\u043d\u044b\u0439 \u0437\u0430\u0435\u0437\u0434 \u2014 \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u0430\u044f \u0434\u043e\u0440\u043e\u0433\u0430
      if(mode==='practice'||opt.ghost){p.road=road;p.vs=opt.ghost?1:0}
      startingSv=api.act('trkStart',p).then(r=>{sv=r;startingSv=null;return r}).catch(()=>{startingSv=null;return null});
      return startingSv;
    }

    const wrCache=trkWrCache||(trkWrCache={});
    function loadWr(){
      if(mode!=='normal'||opt.ghost||wrCache[road]||!api.call||!api.online())return;
      const rd=road;
      api.call('pub.track',{diff,len,road:rd}).then(r=>{if(r&&r.wr){wrCache[rd]=r.wr;if(rd===road&&(ghostMode==='auto'||ghostMode==='wr'))buildGhost()}}).catch(()=>{});
    }

    function pickGhostSource(){
      if(mode==='tut'||ghostMode==='off')return null;
      if(opt.ghost)return opt.ghost;
      const bots=L.trkBots(road);
      const key=L.trkSecKey(pracSec,road);
      const rb=trkS.best&&trkS.best[road];
      const selfHas=mode==='practice'
        ?!!(trkS.sec&&trkS.sec[key]&&trkS.sec[key].replay)
        :!!(rb&&rb.ms>0&&rb.replays&&rb.replays.length===order.length);
      const makeSelf=()=>({
        nick:'\u0412\u0430\u0448 \u0440\u0435\u043a\u043e\u0440\u0434',bot:false,isSelf:true,
        timeMs:mode==='practice'?trkS.sec[key].bestMs:rb.ms,
        splits:mode==='practice'?[trkS.sec[key].bestMs]:rb.splits,
        replays:mode==='practice'?[trkS.sec[key].replay]:rb.replays,
        veh:{car:myCar,bike:myBike}
      });
      const makeBot=idx=>{
        const b=bots[Math.min(bots.length-1,idx||0)];
        if(!b)return null;
        return mode==='practice'
          ?{nick:b.nick,bot:true,timeMs:b.sec[pracSec].timeMs,splits:[b.sec[pracSec].timeMs],replays:[b.sec[pracSec].replay],veh:b.veh}
          :{nick:b.nick,bot:true,timeMs:b.timeMs,splits:b.splits,replays:b.replays,veh:b.veh};
      };
      const wr=wrCache[road];
      if(ghostMode==='self')return selfHas?makeSelf():makeBot(1);
      if(ghostMode==='bot')return makeBot(1);
      if(ghostMode==='wr'&&wr&&mode==='normal')return wr;
      if(selfHas)return makeSelf();
      if(wr&&mode==='normal'&&!wr.bot)return wr;
      return makeBot(1);
    }

    function buildGhost(){
      ghostInfo=pickGhostSource();
      ghostFrames=order.map((sid,i)=>{
        if(!ghostInfo||!ghostInfo.replays||!ghostInfo.replays[i]||!baseSpecs[i])return null;
        const sim=L.trkSimSection(baseSpecs[i],ghostInfo.replays[i],true);
        return sim.ok?sim.frames:null;
      });
    }

    // \u041f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0430 \u0443\u0447\u0430\u0441\u0442\u043a\u0430 \u043d\u0430 0,5 \u0441: \u0437\u043d\u0430\u0447\u043e\u043a, \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u0438 \u0447\u0442\u043e \u0434\u0435\u043b\u0430\u044e\u0442 \u043f\u043e\u043b\u043e\u0432\u0438\u043d\u044b \u044d\u043a\u0440\u0430\u043d\u0430. \u0412\u0440\u0435\u043c\u044f \u0432 \u044d\u0442\u043e \u0432\u0440\u0435\u043c\u044f \u043d\u0435 \u0438\u0434\u0451\u0442
    const SEC_IC={rider:'car',drag:'flag',stunt:'bike',tap:'tap'};
    function showIntro(idx){
      const sid=order[idx],meta=L.TRK_SECS[sid];
      const el=root.querySelector('#tk-intro');if(!el)return;
      const one=sid==='drag'||sid==='tap';
      const step=mode==='practice'?'\u041f\u0440\u0430\u043a\u0442\u0438\u043a\u0430':mode==='tut'?'\u041e\u0431\u0443\u0447\u0435\u043d\u0438\u0435':(idx+1)+'/'+order.length;
      const rdTxt=mode==='tut'?'':(L.TRK_SECS[sid].road?' \u00b7 '+L.TRK_ROADS[road].n:'');
      el.innerHTML='<span class="ti-ic">'+ic(SEC_IC[sid]||'flag')+'</span>'+
        '<b>'+esc(meta.n)+'</b><small>'+esc(step+rdTxt)+'</small>'+
        (one?'<div class="ti-lr one"><span>'+(sid==='drag'?'\u0416\u043c\u0438\u0442\u0435 \u0432 \u043b\u044e\u0431\u043e\u043c \u043c\u0435\u0441\u0442\u0435':'\u0416\u043c\u0438\u0442\u0435 \u043f\u043e \u043e\u0447\u0435\u0440\u0435\u0434\u0438 \u0434\u0432\u0443\u043c\u044f \u0440\u0443\u043a\u0430\u043c\u0438')+'</span></div>'
            :'<div class="ti-lr"><span>\u25c0 '+esc(meta.lLbl)+'</span><span>'+esc(meta.rLbl)+' \u25b6</span></div>');
      el.classList.add('on');
      introT=mode==='tut'?0.9:0.5;
    }
    function hideIntro(){const el=root.querySelector('#tk-intro');if(el)el.classList.remove('on')}

    function startSection(idx,fromCp){
      secIdx=idx;
      if(order[idx]==='drag')specs[idx]=Object.assign({},baseSpecs[idx],{greenTick:rndGt()});
      sec=L.trkCreateSection(specs[idx]);
      curInp=[];tapTicks=[];tapSeen=0;snaps=[];
      crashed=false;ended=false;paused=false;lastPopTxt='';tutWait=null;
      swallow=ctl.gas()||ctl.brake(); // \u0443\u0434\u0435\u0440\u0436\u0430\u043d\u0438\u0435 \u0441 \u043f\u0440\u043e\u0448\u043b\u043e\u0433\u043e \u0443\u0447\u0430\u0441\u0442\u043a\u0430 \u043d\u0435 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f \u043d\u0430\u0436\u0430\u0442\u0438\u0435\u043c \u043d\u043e\u0432\u043e\u0433\u043e
      overlay(null);tutHide();
      if(idx===0&&!fromCp){
        doneReplays=[];doneMs=[];doneSummaries=[];usedCp=false;
        if(mode!=='tut')attSession++;
      }else if(fromCp){
        usedCp=true;
        attSession++;
      }
      showIntro(idx);
      updateHud();
    }

    // \u041f\u043e\u043b\u043d\u044b\u0439 \u0437\u0430\u0435\u0437\u0434 \u0441 \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u0443\u0447\u0430\u0441\u0442\u043a\u0430. \u041e\u0431\u044b\u0447\u043d\u044b\u0439 \u0437\u0430\u0435\u0437\u0434 \u0436\u0434\u0451\u0442 \u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0434\u043e\u0440\u043e\u0433\u0443 (\u043d\u0435 \u0434\u043e\u043b\u044c\u0448\u0435 3,5 \u0441, \u0431\u0435\u0437 \u0441\u0432\u044f\u0437\u0438 \u2014 \u0441\u0432\u043e\u044f \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u0430\u044f)
    function beginRun(){
      if(mode==='normal'&&!sv&&!opt.ghost){
        waiting=true;sec=null;overlay(null);ctl.clear();
        const el=root.querySelector('#tk-intro');
        if(el){el.innerHTML='<span class="ti-ic">'+ic('flag')+'</span><b>\u0412\u044b\u0431\u0438\u0440\u0430\u0435\u043c \u0434\u043e\u0440\u043e\u0433\u0443\u2026</b>';el.classList.add('on')}
        Promise.race([startSession(),new Promise(r=>setTimeout(()=>r(null),3500))]).then(r=>{
          if(!waiting)return;
          waiting=false;
          if(r&&r.road)setRoad(r.road);
          else{sv=null;setRoad(L.TRK_ROAD_IDS[Math.floor(Math.random()*L.TRK_ROAD_IDS.length)])}
          loadWr();
          startSection(0,false);
        });
        return;
      }
      if(mode!=='tut'&&!sv)startSession();
      startSection(0,false);
    }

    function totalLiveMs(){
      let sum=0;
      for(let i=0;i<doneMs.length;i++)sum+=doneMs[i];
      // \u0437\u0430\u043a\u043e\u043d\u0447\u0435\u043d\u043d\u044b\u0439 \u0443\u0447\u0430\u0441\u0442\u043e\u043a \u0443\u0436\u0435 \u043b\u0435\u0436\u0438\u0442 \u0432 doneMs \u2014 \u0432\u0442\u043e\u0440\u043e\u0439 \u0440\u0430\u0437 \u0435\u0433\u043e \u043d\u0435 \u043f\u0440\u0438\u0431\u0430\u0432\u043b\u044f\u0435\u043c
      if(sec&&doneMs.length<=secIdx){
        if(sec.done)sum+=sec.timeMs;
        else sum+=Math.round((sec.pose().raceTicks*1000)/L.TRK_HZ)+(sec.state.penMs||0);
      }
      return sum;
    }

    function updateHud(){
      const tmEl=root.querySelector('#tk-tm'),prEl=root.querySelector('#tk-prog');
      if(tmEl)tmEl.textContent=L.fmtMs(totalLiveMs()).replace(' \u0441','');
      const curPct=sec?sec.pct:0;
      const overallPct=Math.min(100,Math.round(((secIdx*100)+curPct)/order.length));
      if(mode!=='tut'){
        if(overallPct>maxPctSession)maxPctSession=overallPct;
        if(secIdx+1>maxSecSession)maxSecSession=secIdx+1;
      }
      if(prEl)prEl.style.width=overallPct+'%';
    }

    function tapRate(){
      if(!sec)return 0;
      const t=sec.ticks;
      while(tapTicks.length&&tapTicks[0]<=t-60)tapTicks.shift();
      return tapTicks.length;
    }

    /* ---------- \u043e\u0431\u0443\u0447\u0435\u043d\u0438\u0435: \u0438\u0433\u0440\u0430 \u0437\u0430\u043c\u0438\u0440\u0430\u0435\u0442 \u0438 \u0436\u0434\u0451\u0442 \u043d\u0443\u0436\u043d\u043e\u0433\u043e \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f ---------- */
    const TUT={
      rider:{start:{need:'g',side:'r',txt:'\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u043f\u0440\u0430\u0432\u0443\u044e \u043f\u043e\u043b\u043e\u0432\u0438\u043d\u0443 \u044d\u043a\u0440\u0430\u043d\u0430 \u2014 \u044d\u0442\u043e \u0433\u0430\u0437'},
             air:{need:'any',side:'both',txt:'\u0412\u044b \u0432 \u0432\u043e\u0437\u0434\u0443\u0445\u0435! \u0413\u0430\u0437 \u043a\u0440\u0443\u0442\u0438\u0442 \u043c\u0430\u0448\u0438\u043d\u0443 \u0432\u043f\u0435\u0440\u0451\u0434, \u0442\u043e\u0440\u043c\u043e\u0437 \u2014 \u043d\u0430\u0437\u0430\u0434. \u041f\u0440\u0438\u0437\u0435\u043c\u043b\u044f\u0439\u0442\u0435\u0441\u044c \u0440\u043e\u0432\u043d\u043e, \u043f\u0430\u0440\u0430\u043b\u043b\u0435\u043b\u044c\u043d\u043e \u0434\u043e\u0440\u043e\u0433\u0435'},
             fail:'\u041d\u0438\u0447\u0435\u0433\u043e \u0441\u0442\u0440\u0430\u0448\u043d\u043e\u0433\u043e. \u0412 \u0432\u043e\u0437\u0434\u0443\u0445\u0435 \u0432\u044b\u0440\u0430\u0432\u043d\u0438\u0432\u0430\u0439\u0442\u0435 \u043c\u0430\u0448\u0438\u043d\u0443: \u0433\u0430\u0437 \u2014 \u0432\u043f\u0435\u0440\u0451\u0434, \u0442\u043e\u0440\u043c\u043e\u0437 \u2014 \u043d\u0430\u0437\u0430\u0434'},
      drag:{start:{need:'any',side:'both',swallow:true,txt:'\u0414\u0440\u0430\u0433: \u0434\u043e\u0436\u0434\u0438\u0442\u0435\u0441\u044c \u0437\u0435\u043b\u0451\u043d\u043e\u0433\u043e \u0441\u0432\u0435\u0442\u0430 \u0438 \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u0432 \u043b\u044e\u0431\u043e\u043c \u043c\u0435\u0441\u0442\u0435. \u0420\u0430\u043d\u044c\u0448\u0435 \u0437\u0435\u043b\u0451\u043d\u043e\u0433\u043e \u2014 \u0444\u0430\u043b\u044c\u0441\u0442\u0430\u0440\u0442 +0,6 \u0441'},
            shift:{need:'any',side:'both',txt:'\u0421\u0442\u0440\u0435\u043b\u043a\u0430 \u0432 \u0437\u0435\u043b\u0451\u043d\u043e\u0439 \u0437\u043e\u043d\u0435 \u2014 \u0436\u043c\u0438\u0442\u0435! \u0422\u0430\u043a \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0430\u0435\u0442\u0441\u044f \u043a\u0430\u0436\u0434\u0430\u044f \u043f\u0435\u0440\u0435\u0434\u0430\u0447\u0430'}},
      stunt:{start:{need:'g',side:'r',txt:'\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0433\u0430\u0437 \u2014 \u043f\u0435\u0440\u0435\u0434\u043d\u0435\u0435 \u043a\u043e\u043b\u0435\u0441\u043e \u043f\u043e\u0434\u043d\u0438\u043c\u0435\u0442\u0441\u044f'},
             sweet:{need:'any',side:'both',txt:'\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0431\u0435\u043b\u0443\u044e \u043c\u0435\u0442\u043a\u0443 \u0432 \u0437\u0435\u043b\u0451\u043d\u043e\u0439 \u0437\u043e\u043d\u0435: \u0433\u0430\u0437 \u2014 \u0432\u044b\u0448\u0435, \u0442\u043e\u0440\u043c\u043e\u0437 \u2014 \u043d\u0438\u0436\u0435. \u041d\u0430 \u0434\u0432\u0443\u0445 \u043a\u043e\u043b\u0451\u0441\u0430\u0445 \u0431\u043e\u043b\u044c\u0448\u0435 3 \u0441 \u043d\u0435\u043b\u044c\u0437\u044f'},
             fail:'\u041d\u0438\u0447\u0435\u0433\u043e \u0441\u0442\u0440\u0430\u0448\u043d\u043e\u0433\u043e. \u0413\u0430\u0437 \u043f\u043e\u0434\u043d\u0438\u043c\u0430\u0435\u0442 \u043f\u0435\u0440\u0435\u0434\u043d\u0435\u0435 \u043a\u043e\u043b\u0435\u0441\u043e, \u0442\u043e\u0440\u043c\u043e\u0437 \u043e\u043f\u0443\u0441\u043a\u0430\u0435\u0442. \u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u043c\u0435\u0442\u043a\u0443 \u0432 \u0437\u0435\u043b\u0451\u043d\u043e\u0439 \u0437\u043e\u043d\u0435'},
      tap:{start:{need:'any',side:'both',txt:'\u0424\u0438\u043d\u0438\u0448\u043d\u044b\u0439 \u0440\u044b\u0432\u043e\u043a: \u0436\u043c\u0438\u0442\u0435 \u043a\u0430\u043a \u043c\u043e\u0436\u043d\u043e \u0447\u0430\u0449\u0435, \u043f\u043e \u043e\u0447\u0435\u0440\u0435\u0434\u0438 \u0434\u0432\u0443\u043c\u044f \u0440\u0443\u043a\u0430\u043c\u0438'}}
    };
    function tutShow(step){
      tutWait=step;ctl.clear();
      if(step.swallow)swallow=true;
      const el=root.querySelector('#tk-tut');if(!el)return;
      const fing=s=>'<i class="tt-f tt-'+s+'"></i>';
      el.innerHTML='<div class="tt-box">'+esc(step.txt)+'</div>'+(step.side==='both'?fing('l')+fing('r'):fing(step.side));
      el.classList.add('on');
    }
    function tutHide(){const el=root.querySelector('#tk-tut');if(el){el.classList.remove('on');el.innerHTML=''}}
    function tutCheck(){
      if(!tutWait)return;
      const g=ctl.gas(),b=ctl.brake();
      const okNow=tutWait.need==='g'?g:tutWait.need==='b'?b:(g||b);
      if(okNow){
        if(tutWait.swallow)swallow=true;
        tutWait=null;tutHide();api.Haptic.tap();
      }
    }
    function tutOnce(key,step){if(tutDone[key])return false;tutDone[key]=1;tutShow(step);return true}
    function tutTrigger(p){
      if(mode!=='tut'||tutWait)return;
      const sid=order[secIdx],T=TUT[sid];
      if(sec.ticks===0){tutOnce(sid+':start',T.start);return}
      if(sid==='rider'&&p.air)tutOnce('rider:air',T.air);
      else if(sid==='drag'&&p.launched&&p.gear===1&&sec.state.clutch===0){
        const tol=specs[secIdx].tol||100;
        if(p.rpm>=7050-Math.floor(260*tol/100))tutOnce('drag:shift',T.shift);
      }
      else if(sid==='stunt'&&p.ang>=520&&p.ang<=780)tutOnce('stunt:sweet',T.sweet);
    }
    // \u043e\u0448\u0438\u0431\u043a\u0430 \u0432 \u043e\u0431\u0443\u0447\u0435\u043d\u0438\u0438 \u2014 \u043d\u0435 \u0430\u0432\u0430\u0440\u0438\u044f, \u0430 \u043c\u044f\u0433\u043a\u0438\u0439 \u043e\u0442\u043a\u0430\u0442 \u043d\u0430 \u0441\u0435\u043a\u0443\u043d\u0434\u0443 \u043d\u0430\u0437\u0430\u0434 \u0441 \u043f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u043e\u0439
    function snapState(){const o={};const st=sec.state;for(const k in st)if(k!=='spec')o[k]=st[k];return JSON.stringify(o)}
    function tutRewind(){
      const sid=order[secIdx];
      const t=sec.ticks;
      let sn=null;for(const s of snaps)if(s.t<=t-60)sn=s;
      if(!sn)sn=snaps[0];
      if(sn)Object.assign(sec.state,JSON.parse(sn.s));
      else sec.start();
      snaps=snaps.filter(s=>!sn||s.t<=sn.t);
      lastPopTxt='';
      tutShow({need:'any',side:'both',swallow:true,txt:(TUT[sid]&&TUT[sid].fail)||'\u041d\u0438\u0447\u0435\u0433\u043e \u0441\u0442\u0440\u0430\u0448\u043d\u043e\u0433\u043e, \u043f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437'});
    }

    function onCrash(){
      if(mode==='tut'){tutRewind();return}
      crashed=true;
      ctl.clear();
      api.Snd.crash&&api.Snd.crash();
      api.Haptic.heavy();
      const sid=order[secIdx],meta=L.TRK_SECS[sid];
      const curPct=sec?sec.pct:0;
      const overallPct=Math.min(99,Math.round(((secIdx*100)+curPct)/order.length));
      if(overallPct>maxPctSession)maxPctSession=overallPct;
      if(secIdx+1>maxSecSession)maxSecSession=secIdx+1;
      const totAtt=(trkS.att||0)+attSession;
      let acts;
      if(mode==='normal'&&secIdx>0){
        acts='<button class="btn pri wide" data-g="cp">\u0421 \u0447\u0435\u043a\u043f\u043e\u0438\u043d\u0442\u0430 \u00b7 '+esc(meta.n)+'</button>'+
             '<button class="btn wide" data-g="full">\u0421 \u043d\u0430\u0447\u0430\u043b\u0430 (\u043d\u0430 \u0447\u0438\u0441\u0442\u044b\u0439 \u0440\u0435\u043a\u043e\u0440\u0434)</button>'+
             '<button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button>';
      }else{
        acts='<button class="btn pri wide" data-g="full">\u0415\u0449\u0451 \u043f\u043e\u043f\u044b\u0442\u043a\u0430</button>'+
             '<button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button>';
      }
      setTimeout(()=>{
        if(!crashed)return;
        overlay('<h3>'+esc(sec.why||'\u0410\u0432\u0430\u0440\u0438\u044f')+'</h3>'+
          '<p>'+esc(meta.n)+' \u00b7 \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u043e '+overallPct+'% \u00b7 \u043f\u043e\u043f\u044b\u0442\u043a\u0430 '+totAtt+'</p>'+
          (mode==='normal'&&secIdx>0?'<p class="trk-note">\u0421 \u0447\u0435\u043a\u043f\u043e\u0438\u043d\u0442\u0430 \u043e\u0431\u043d\u043e\u0432\u043b\u044f\u044e\u0442\u0441\u044f \u0440\u0435\u043a\u043e\u0440\u0434\u044b \u0443\u0447\u0430\u0441\u0442\u043a\u043e\u0432. \u0420\u0435\u043a\u043e\u0440\u0434 \u0442\u0440\u0430\u0441\u0441\u044b \u2014 \u0442\u043e\u043b\u044c\u043a\u043e \u0437\u0430 \u043f\u0440\u043e\u0435\u0437\u0434 \u0441 \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u0443\u0447\u0430\u0441\u0442\u043a\u0430.</p>':'')+
          '<div class="acts">'+acts+'</div>');
      },240);
    }

    function buildAdvice(summaries){
      const tips=[];
      for(let i=0;i<summaries.length;i++){
        const sm=summaries[i],sid=sm.id;
        if(sid==='drag'){
          if(sm.falseStarts>0)tips.push({loss:600*sm.falseStarts,txt:'\u0414\u0440\u0430\u0433: \u0444\u0430\u043b\u044c\u0441\u0442\u0430\u0440\u0442 +0,6 \u0441 \u2014 \u0436\u043c\u0438\u0442\u0435 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e\u0441\u043b\u0435 \u0437\u0435\u043b\u0451\u043d\u043e\u0433\u043e, \u043d\u043e \u043d\u0435 \u0431\u044b\u0441\u0442\u0440\u0435\u0435 0,1 \u0441'});
          if(sm.rtMs>250)tips.push({loss:sm.rtMs-180,txt:'\u0414\u0440\u0430\u0433: \u0441\u0442\u0430\u0440\u0442 \u0447\u0435\u0440\u0435\u0437 '+sm.rtMs+' \u043c\u0441 \u043f\u043e\u0441\u043b\u0435 \u0437\u0435\u043b\u0451\u043d\u043e\u0433\u043e \u2014 \u043c\u043e\u0436\u043d\u043e \u0441\u043d\u044f\u0442\u044c ~'+((sm.rtMs-180)/1000).toFixed(2).replace('.',',')+' \u0441 \u043d\u0430 \u0440\u0435\u0430\u043a\u0446\u0438\u0438'});
          const badSh=(sm.shifts||[]).filter(s=>s.grade!=='\u0418\u0434\u0435\u0430\u043b\u044c\u043d\u043e');
          if(badSh.length)tips.push({loss:badSh.length*150,txt:'\u0414\u0440\u0430\u0433: \u043f\u0435\u0440\u0435\u0434\u0430\u0447 \u043d\u0435 \u0432 \u0437\u0435\u043b\u0451\u043d\u043e\u0439 \u0437\u043e\u043d\u0435 \u2014 '+badSh.length+'. \u0416\u043c\u0438\u0442\u0435, \u043a\u043e\u0433\u0434\u0430 \u0441\u0442\u0440\u0435\u043b\u043a\u0430 \u0432 \u0437\u0435\u043b\u0451\u043d\u043e\u043c'});
        }else if(sid==='rider'){
          if(sm.flips===0)tips.push({loss:260,txt:'Rider: \u0441\u0430\u043b\u044c\u0442\u043e \u0432 \u0432\u043e\u0437\u0434\u0443\u0445\u0435 (\u0433\u0430\u0437 \u2014 \u0432\u043f\u0435\u0440\u0451\u0434, \u0442\u043e\u0440\u043c\u043e\u0437 \u2014 \u043d\u0430\u0437\u0430\u0434) \u0434\u0430\u0451\u0442 \u0440\u044b\u0432\u043e\u043a \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u0438 \u043f\u0440\u0438 \u043f\u0440\u0438\u0437\u0435\u043c\u043b\u0435\u043d\u0438\u0438'});
          if(sm.sloppyLands>0)tips.push({loss:sm.sloppyLands*240,txt:'Rider: \u0436\u0451\u0441\u0442\u043a\u0438\u0445 \u043f\u0440\u0438\u0437\u0435\u043c\u043b\u0435\u043d\u0438\u0439 \u2014 '+sm.sloppyLands+', \u0440\u043e\u0432\u043d\u044f\u0439\u0442\u0435 \u043c\u0430\u0448\u0438\u043d\u0443 \u043f\u0430\u0440\u0430\u043b\u043b\u0435\u043b\u044c\u043d\u043e \u0434\u043e\u0440\u043e\u0433\u0435'});
        }else if(sid==='stunt'){
          if(sm.sweetPct<35)tips.push({loss:300,txt:'\u0421\u0442\u0430\u043d\u0442: \u0432 \u0437\u0435\u043b\u0451\u043d\u043e\u0439 \u0437\u043e\u043d\u0435 \u0431\u0430\u043b\u0430\u043d\u0441\u0430 \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u043e '+sm.sweetPct+'% \u2014 \u0442\u0430\u043c \u043c\u043e\u0442\u043e\u0446\u0438\u043a\u043b \u0442\u044f\u043d\u0435\u0442 \u0431\u044b\u0441\u0442\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043e'});
        }else if(sid==='tap'){
          if(sm.rate<10)tips.push({loss:Math.round((12-sm.rate)*160),txt:'\u0413\u0430\u0437 \u0432 \u043f\u043e\u043b: \u0442\u0435\u043c\u043f '+String(sm.rate).replace('.',',')+' \u043d\u0430\u0436\u0430\u0442\u0438\u044f \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443. \u0416\u043c\u0438\u0442\u0435 \u043f\u043e \u043e\u0447\u0435\u0440\u0435\u0434\u0438 \u0434\u0432\u0443\u043c\u044f \u0440\u0443\u043a\u0430\u043c\u0438 \u2014 \u0437\u0430\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0434\u043e 12 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443'});
        }
      }
      tips.sort((a,b)=>b.loss-a.loss);
      return tips.length?tips[0].txt:'\u0427\u0438\u0441\u0442\u044b\u0439 \u0442\u0435\u043c\u043f! \u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u043f\u043e\u0431\u0438\u0442\u044c \u043f\u0440\u0438\u0437\u0440\u0430\u043a\u0430 \u043b\u0438\u0434\u0435\u0440\u0430 \u043f\u043e \u0443\u0447\u0430\u0441\u0442\u043a\u0430\u043c.';
    }

    async function onTutFinish(){
      ended=true;ctl.clear();tutHide();
      api.Snd.win(3);api.Haptic.ok();
      let got=0,msg='';
      if(!trkS.tut&&api.online()){
        try{const r=await api.act('trkTut',{stage:'end'});got=r&&r.money||0}catch(e){msg=e.message||''}
      }
      overlay('<h3>\u041e\u0431\u0443\u0447\u0435\u043d\u0438\u0435 \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u043e!</h3>'+
        '<p>Rider, \u0414\u0440\u0430\u0433, \u0421\u0442\u0430\u043d\u0442 \u0438 \u00ab\u0413\u0430\u0437 \u0432 \u043f\u043e\u043b\u00bb \u2014 \u0432\u044b \u0437\u043d\u0430\u0435\u0442\u0435 \u0432\u0441\u0451 \u0443\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435. \u0412 \u0437\u0430\u0435\u0437\u0434\u0435 \u0434\u043e\u0440\u043e\u0433\u0430 \u0432\u044b\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044f \u0441\u043b\u0443\u0447\u0430\u0439\u043d\u043e, \u0443 \u043a\u0430\u0436\u0434\u043e\u0439 \u0441\u0432\u043e\u0438 \u0440\u0435\u043a\u043e\u0440\u0434\u044b.</p>'+
        (got?'<dl class="kv"><dt>\u041d\u0430\u0433\u0440\u0430\u0434\u0430</dt><dd>+'+fmt(got)+'</dd></dl>':msg?'<p class="trk-note">'+esc(msg)+'</p>':'')+
        '<div class="acts"><button class="btn pri wide" data-g="first">\u041f\u0435\u0440\u0432\u044b\u0439 \u0437\u0430\u0435\u0437\u0434</button><button class="btn wide" data-g="exit">\u041a \u0441\u043f\u0438\u0441\u043a\u0443 \u0438\u0433\u0440</button></div>');
    }

    async function onFinish(){
      if(mode==='tut')return onTutFinish();
      ended=true;
      ctl.clear();
      api.Snd.win(3);
      api.Haptic.ok();
      const totalMs=doneMs.reduce((a,b)=>a+b,0);
      const sendAtt=Math.max(1,attSession);attSession=0;
      if(!sv&&api.online()&&(mode==='practice'||opt.ghost))await startSession();
      // \u0441\u0435\u0441\u0441\u0438\u044f \u043f\u0440\u0438\u0448\u043b\u0430 \u043f\u043e\u0437\u0436\u0435 \u0438 \u0441 \u0434\u0440\u0443\u0433\u043e\u0439 \u0434\u043e\u0440\u043e\u0433\u043e\u0439 \u2014 \u0442\u0430\u043a\u043e\u0439 \u0437\u0430\u0435\u0437\u0434 \u0441\u0435\u0440\u0432\u0435\u0440 \u043d\u0435 \u043f\u0440\u0438\u043c\u0435\u0442
      if(sv&&sv.road&&sv.road!==road)sv=null;
      let res=null;
      if(sv&&sv.run&&api.online()){
        try{
          res=await api.act('trkEnd',{run:sv.run,usedCp,replays:doneReplays,att:sendAtt});
          if(res&&res.worldRec&&wrCache)delete wrCache[road];
        }catch(e){
          if(e&&e.pending)res={pending:true};
          else api.toast(e.message||'\u041e\u0448\u0438\u0431\u043a\u0430 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438 \u0437\u0430\u0435\u0437\u0434\u0430','err');
        }
        sv=null;
      }else sv=null;

      const splitRows=order.map((sid,i)=>{
        const ms=doneMs[i],meta=L.TRK_SECS[sid],key=L.trkSecKey(sid,road);
        const prev=(res&&res.prevSecMs&&res.prevSecMs[sid])||(trkS.sec&&trkS.sec[key]&&trkS.sec[key].bestMs)||0;
        const isRec=res&&res.secRecs?res.secRecs[sid]:(!prev||ms<prev);
        let dHtml='';
        if(prev>0){
          const d=ms-prev;
          dHtml=' <small style="color:'+(d<=0?'#30d158':'var(--text2)')+'">('+L.fmtDeltaMs(d)+')</small>';
        }else if(isRec){
          dHtml=' <small style="color:#30d158">(\u0440\u0435\u043a\u043e\u0440\u0434)</small>';
        }
        return [meta.n,L.fmtMs(ms)+dHtml];
      });
      const dragSm=doneSummaries.find(s=>s.id==='drag');
      if(dragSm){
        const shTxt=(dragSm.shifts||[]).map(s=>s.grade==='\u0418\u0434\u0435\u0430\u043b\u044c\u043d\u043e'?'\u0418\u0434':s.grade==='\u0425\u043e\u0440\u043e\u0448\u043e'?'\u0425\u043e\u0440':s.grade).join(' \u00b7 ')||'\u2014';
        splitRows.push(['\u0421\u0442\u0430\u0440\u0442 \u0438 \u0440\u0435\u0430\u043a\u0446\u0438\u044f',(dragSm.launchGrade||'\u2014')+' \u00b7 '+(dragSm.rtMs>=0?dragSm.rtMs+' \u043c\u0441':'\u2014')]);
        splitRows.push(['\u041f\u0435\u0440\u0435\u0434\u0430\u0447\u0438',shTxt]);
      }
      const tapSm=doneSummaries.find(s=>s.id==='tap');
      if(tapSm)splitRows.push(['\u0422\u0435\u043c\u043f',String(tapSm.rate).replace('.',',')+' \u043d\u0430\u0436\u0430\u0442\u0438\u044f/\u0441']);

      const tip=buildAdvice(doneSummaries);
      let badges='';
      if(res&&res.worldRec)badges+='<span class="badge" style="background:#ff375f;color:#fff;margin:0 4px">'+ic('crown')+'\u041c\u0438\u0440\u043e\u0432\u043e\u0439 \u0440\u0435\u043a\u043e\u0440\u0434!</span>';
      else if(res&&res.trackRec)badges+='<span class="badge" style="background:#ffd60a;color:#3a2600;margin:0 4px">'+ic('star')+'\u041b\u0438\u0447\u043d\u044b\u0439 \u0440\u0435\u043a\u043e\u0440\u0434!</span>';
      if(mode==='normal'&&usedCp)badges+='<span class="badge" style="background:var(--fill2);color:var(--text2);margin:0 4px">\u0421 \u0447\u0435\u043a\u043f\u043e\u0438\u043d\u0442\u043e\u043c</span>';

      let rewardHtml='';
      if(res&&res.pending){
        rewardHtml='<p style="margin-top:8px">\u041d\u0435\u0442 \u0441\u0432\u044f\u0437\u0438. \u0417\u0430\u043f\u0438\u0441\u044c \u043d\u0430\u0436\u0430\u0442\u0438\u0439 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0430 \u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u0441\u044f \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c \u043f\u0440\u0438 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0438.</p>';
      }else if(res&&res.money!=null){
        rewardHtml='<dl class="kv" style="margin-top:8px">'+
          '<dt>\u041d\u0430\u0433\u0440\u0430\u0434\u0430</dt><dd>+'+fmt(res.money)+(res.capped?' \u00b7 \u043b\u0438\u043c\u0438\u0442':'')+'</dd>'+
          (res.keys?'<dt>\u041a\u043b\u044e\u0447\u0438</dt><dd>+'+res.keys+'</dd>':'')+
          '<dt>\u041e\u043f\u044b\u0442 \u0441\u0435\u0437\u043e\u043d\u0430</dt><dd>+'+fmtN(res.xp)+'</dd>'+
          '<dt>\u0414\u043e\u0441\u0442\u0443\u043f\u043d\u043e \u0437\u0430 12 \u0447</dt><dd>'+fmt(res.total!=null?res.total:res.left)+'</dd>'+
        '</dl>';
      }else if(!api.online()){
        rewardHtml='<p style="margin-top:8px">\u0411\u0435\u0437 \u0441\u0432\u044f\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c \u0432\u0440\u0435\u043c\u044f \u043d\u0435 \u0438\u0434\u0451\u0442 \u0432 \u0442\u0430\u0431\u043b\u0438\u0446\u0443 \u0440\u0435\u043a\u043e\u0440\u0434\u043e\u0432.</p>';
      }
      const rdName=(mode==='normal'||order.some(s=>L.TRK_SECS[s].road))?L.TRK_ROADS[road].n:'';

      overlay('<div class="trk-end">'+
        '<h3>'+(mode==='practice'?'\u0423\u0447\u0430\u0441\u0442\u043e\u043a \u043f\u0440\u043e\u0439\u0434\u0435\u043d!':'\u0424\u0438\u043d\u0438\u0448 \u0442\u0440\u0430\u0441\u0441\u044b!')+'</h3>'+
        '<div class="big num" style="font-size:40px;margin:4px 0 4px">'+L.fmtMs(totalMs)+'</div>'+
        (rdName?'<p style="margin:0 0 8px">\u0414\u043e\u0440\u043e\u0433\u0430: '+esc(rdName)+'</p>':'')+
        (badges?'<div style="margin-bottom:8px">'+badges+'</div>':'')+
        '<dl class="kv">'+splitRows.map(r=>'<dt>'+esc(r[0])+'</dt><dd>'+r[1]+'</dd>').join('')+'</dl>'+
        '<div class="trk-tip">'+esc(tip)+'</div>'+
        rewardHtml+
        '<div class="acts">'+
          '<button class="btn pri wide" data-g="full">'+(mode==='practice'?'\u0415\u0449\u0451 \u0440\u0430\u0437':'\u041d\u043e\u0432\u044b\u0439 \u0437\u0430\u0435\u0437\u0434')+'</button>'+
          '<button class="btn wide" data-g="exit">\u041a \u0441\u043f\u0438\u0441\u043a\u0443 \u0438\u0433\u0440</button>'+
        '</div>'+
      '</div>');
    }

    function openPause(){
      if(ended||crashed||waiting)return;
      paused=true;ctl.clear();
      const gModes=[['auto','\u0410\u0432\u0442\u043e'],['self','\u0421\u0432\u043e\u0439'],['wr','\u041b\u0438\u0434\u0435\u0440'],['bot','\u0411\u043e\u0442'],['off','\u0412\u044b\u043a\u043b']];
      const where=mode==='practice'?'\u041f\u0440\u0430\u043a\u0442\u0438\u043a\u0430 \u00b7 '+L.TRK_SECS[pracSec].n:mode==='tut'?'\u041e\u0431\u0443\u0447\u0435\u043d\u0438\u0435':'\u0420\u0430\u0439\u043e\u043d\u043d\u044b\u0439 \u0441\u043f\u0440\u0438\u043d\u0442 \u00b7 '+order.length+' \u0443\u0447\u0430\u0441\u0442\u043a\u0430';
      overlay('<h3>\u041f\u0430\u0443\u0437\u0430</h3>'+
        '<p>'+esc(where)+(mode!=='tut'&&order.some(s=>L.TRK_SECS[s].road)?' \u00b7 '+esc(L.TRK_ROADS[road].n):'')+'</p>'+
        (mode==='tut'?'':'<div style="text-align:left;font:600 13px var(--f-ui);color:var(--text2);margin:8px 2px 6px">\u041f\u0440\u0438\u0437\u0440\u0430\u043a \u0441\u043e\u043f\u0435\u0440\u043d\u0438\u043a\u0430</div>'+
        '<div class="segbox" style="margin-bottom:12px">'+gModes.map(m=>'<button class="'+(ghostMode===m[0]?'on':'')+'" data-g="gmode" data-v="'+m[0]+'">'+m[1]+'</button>').join('')+'</div>')+
        '<div class="acts">'+
          '<button class="btn pri wide" data-g="resume">\u041f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u044c</button>'+
          (mode==='normal'&&secIdx>0?'<button class="btn wide" data-g="cp">\u0417\u0430\u043d\u043e\u0432\u043e \u0443\u0447\u0430\u0441\u0442\u043e\u043a (\u0441 \u0447\u0435\u043a\u043f\u043e\u0438\u043d\u0442\u0430)</button>':'')+
          (mode==='tut'?'':'<button class="btn wide" data-g="full">\u0421 \u0441\u0430\u043c\u043e\u0433\u043e \u043d\u0430\u0447\u0430\u043b\u0430</button>')+
          '<button class="btn wide" data-g="exit">\u0412\u044b\u0439\u0442\u0438</button>'+
        '</div>');
    }

    function ghostFrameNow(){
      const gf=ghostFrames[secIdx];
      if(!gf||!gf.length||!sec)return null;
      let shift=0;
      if(order[secIdx]==='drag'&&ghostInfo&&ghostInfo.replays){const g=gtOf(ghostInfo.replays[secIdx]);if(g)shift=specs[secIdx].greenTick-g}
      const idx=Math.min(gf.length-1,Math.max(0,sec.ticks-1-shift));
      return gf[idx];
    }

    function drawFinishGate(wx,wy,camX,camY,sc){
      const sx=(wx-camX)*sc,sy=(wy-camY)*sc;
      if(sx<-80||sx>W+80)return;
      c.save();
      c.strokeStyle='#e5e9f0';c.lineWidth=3.5;
      c.beginPath();c.moveTo(sx,sy);c.lineTo(sx,sy-78*sc);c.stroke();
      for(let r=0;r<3;r++)for(let cl=0;cl<6;cl++){
        c.fillStyle=(r+cl)%2?'#111':'#fff';
        c.fillRect(sx+2+cl*7*sc,sy-76*sc+r*7*sc,7*sc,7*sc);
      }
      c.restore();
    }

    // 2.7.2: \u043d\u0430\u0434 \u043f\u0440\u0438\u0437\u0440\u0430\u043a\u043e\u043c \u0442\u043e\u043b\u044c\u043a\u043e \u043d\u0438\u043a (\u0431\u0435\u0437 \u043d\u043e\u043c\u0435\u0440\u0430) \u2014 \u0438 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e\u043a\u0430 \u0432\u0438\u0434\u043d\u0430 \u0435\u0433\u043e \u043c\u0430\u0448\u0438\u043d\u0430
    function ghostTag(x,y){
      if(!ghostInfo)return;
      const t=String(ghostInfo.nick||'\u041f\u0440\u0438\u0437\u0440\u0430\u043a').slice(0,16)+(ghostInfo.bot?' \u00b7 \u0431\u043e\u0442':'');
      c.save();c.font='700 12px -apple-system,sans-serif';
      const w=c.measureText(t).width+16;
      c.fillStyle='rgba(10,12,18,.66)';api.rr(c,x-w/2,y-11,w,22,11);c.fill();
      c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y+.5);
      c.restore();
    }

    function drawRider(p,gf){
      const sc=Math.max(.56,Math.min(1,Math.min(W/520,H/640)));
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,'#17113a');g.addColorStop(.58,'#431d5c');g.addColorStop(1,'#963d2f');
      c.fillStyle=g;c.fillRect(0,0,W,H);

      const px=p.x/1000,py=p.y/1000;
      const camX=px-W/(sc*3.3),camY=py-H/(sc*1.68);
      // \u0421\u0438\u043b\u0443\u044d\u0442\u044b \u0437\u0434\u0430\u043d\u0438\u0439 \u043d\u0430 \u0444\u043e\u043d\u0435 (\u043f\u0430\u0440\u0430\u043b\u043b\u0430\u043a\u0441)
      c.fillStyle='rgba(12,9,28,.45)';
      const bgShift=Math.floor(camX*0.18);
      for(let i=-1;i<12;i++){
        const bx=((i*92-(bgShift%92))+92)% (W+180)-90;
        const bh=48+((i*37)&63);
        c.fillRect(bx,H*0.66-bh,64,bh+H*0.35);
      }

      const pts=specs[secIdx].pts;
      c.save();
      c.fillStyle='#1b1929';
      c.beginPath();
      let started=false;
      for(let i=0;i<pts.length;i++){
        const sx=(pts[i].x/1000-camX)*sc,sy=(pts[i].y/1000-camY)*sc;
        if(sx<-260&&i<pts.length-1&&(pts[i+1].x/1000-camX)*sc<-260)continue;
        if(!started){const x0=i===0?Math.min(sx,-260):sx;c.moveTo(x0,H+40);c.lineTo(x0,sy);c.lineTo(sx,sy);started=true}
        else c.lineTo(sx,sy);
        if(sx>W+260)break;
      }
      c.lineTo(W+260,H+40);c.closePath();c.fill();

      // \u042f\u0440\u043a\u0430\u044f \u043a\u0440\u043e\u043c\u043a\u0430 \u0442\u0440\u0430\u0441\u0441\u044b
      c.strokeStyle='#ff8a2a';c.lineWidth=4*sc;c.beginPath();
      started=false;
      for(let i=0;i<pts.length;i++){
        const sx=(pts[i].x/1000-camX)*sc,sy=(pts[i].y/1000-camY)*sc;
        if(!started){c.moveTo(i===0?Math.min(sx,-260):sx,sy);c.lineTo(sx,sy);started=true}else c.lineTo(sx,sy);
        if(sx>W+260)break;
      }
      c.stroke();
      c.restore();

      drawFinishGate(specs[secIdx].endX/1000,0,camX,camY,sc);

      // \u041f\u0440\u0438\u0437\u0440\u0430\u043a \u0441\u043e\u043f\u0435\u0440\u043d\u0438\u043a\u0430
      if(gf&&ghostInfo){
        const gx=(gf[0]/1000-camX)*sc,gy=(gf[1]/1000-camY)*sc,gang=(gf[2]*TAU)/4096;
        if(gx>-120&&gx<W+120){
          c.save();c.globalAlpha=.46;c.translate(gx,gy);c.rotate(gang);
          api.Draw.car(c,0,0,sc*.72,ghostInfo.veh&&ghostInfo.veh.car||myCar,{wheelRot:wheelPhase,noShadow:true});
          c.restore();
          ghostTag(gx,gy-46*sc);
        }
      }

      // \u041c\u0430\u0448\u0438\u043d\u0430 \u0438\u0433\u0440\u043e\u043a\u0430
      const sx=(px-camX)*sc,sy=(py-camY)*sc,ang=(p.ang*TAU)/4096;
      c.save();c.translate(sx,sy);c.rotate(ang);
      api.Draw.car(c,0,0,sc*.72,myCar,{wheelRot:wheelPhase,noShadow:p.air});
      c.restore();
    }

    function drawDrag(p,gf){
      const sc=Math.max(.58,Math.min(1,Math.min(W/500,H/640)));
      const sky=c.createLinearGradient(0,0,0,H*.48);
      sky.addColorStop(0,'#0c1022');sky.addColorStop(1,'#1e2748');
      c.fillStyle=sky;c.fillRect(0,0,W,H*.48);

      // \u0414\u0432\u0435 \u043f\u043e\u043b\u043e\u0441\u044b \u0434\u0440\u044d\u0433-\u0441\u0442\u0440\u0438\u043f\u0430: \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043e\u043f\u0435\u0440\u043d\u0438\u043a/\u043f\u0440\u0438\u0437\u0440\u0430\u043a, \u0441\u043d\u0438\u0437\u0443 \u0438\u0433\u0440\u043e\u043a
      const roadTop=H*.44,roadH=H*.40;
      c.fillStyle='#1d212b';c.fillRect(0,roadTop,W,roadH);
      c.fillStyle='#141720';c.fillRect(0,roadTop+roadH,W,H-(roadTop+roadH));
      c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=2;
      c.beginPath();c.moveTo(0,roadTop);c.lineTo(W,roadTop);c.moveTo(0,roadTop+roadH);c.lineTo(W,roadTop+roadH);c.stroke();
      c.strokeStyle='rgba(255,214,10,.68)';c.lineWidth=2.5;c.setLineDash([22,16]);
      const pxM=p.x/1000,pxWorld=pxM*15;
      const camX=pxWorld-W*0.24;
      c.lineDashOffset=camX;
      c.beginPath();c.moveTo(0,roadTop+roadH*0.5);c.lineTo(W,roadTop+roadH*0.5);c.stroke();
      c.setLineDash([]);c.lineDashOffset=0;

      // \u041e\u0442\u043c\u0435\u0442\u043a\u0438 \u0434\u0438\u0441\u0442\u0430\u043d\u0446\u0438\u0438 0 / 100 / 200 / 300 / 402 \u043c
      c.font='700 12px -apple-system,sans-serif';c.textAlign='center';
      for(const m of [0,100,200,300,402]){
        const mx=m*15-camX;
        if(mx<-60||mx>W+60)continue;
        c.strokeStyle=m===402?'#fff':'rgba(255,255,255,.25)';
        c.lineWidth=m===402?4:1.5;
        c.beginPath();c.moveTo(mx,roadTop);c.lineTo(mx,roadTop+roadH);c.stroke();
        c.fillStyle='rgba(255,255,255,.78)';
        c.fillText(m===0?'\u0421\u0422\u0410\u0420\u0422':m+' \u043c',mx,roadTop-8);
      }

      const lane1Y=roadTop+roadH*0.34,lane2Y=roadTop+roadH*0.80;
      // \u0421\u043e\u043f\u0435\u0440\u043d\u0438\u043a (\u0432\u0435\u0440\u0445\u043d\u044f\u044f \u043f\u043e\u043b\u043e\u0441\u0430): \u043c\u0430\u0448\u0438\u043d\u0430 \u0438 \u043d\u0438\u043a \u0440\u0438\u0441\u0443\u044e\u0442\u0441\u044f, \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e\u043a\u0430 \u043c\u0430\u0448\u0438\u043d\u0430 \u043d\u0430 \u044d\u043a\u0440\u0430\u043d\u0435
      if(gf&&ghostInfo){
        const gx=(gf[0]/1000)*15-camX;
        if(gx>-90&&gx<W+90){
          c.save();c.globalAlpha=.56;
          api.Draw.car(c,gx,lane1Y,sc*.68,ghostInfo.veh&&ghostInfo.veh.car||myCar,{wheelRot:wheelPhase});
          c.restore();
          ghostTag(gx,lane1Y-42*sc);
        }
      }

      // \u041c\u0430\u0448\u0438\u043d\u0430 \u0438\u0433\u0440\u043e\u043a\u0430 (\u043d\u0438\u0436\u043d\u044f\u044f \u043f\u043e\u043b\u043e\u0441\u0430)
      const sx=pxWorld-camX;
      api.Draw.car(c,sx,lane2Y,sc*.72,myCar,{wheelRot:wheelPhase});

      // \u0414\u0440\u044d\u0433-\u0441\u0432\u0435\u0442\u043e\u0444\u043e\u0440 (\u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u043c \u043a\u0440\u0443\u043f\u043d\u043e \u043d\u0430 \u0441\u0442\u0430\u0440\u0442\u0435 \u0438 \u043a\u043e\u043c\u043f\u0430\u043a\u0442\u043d\u043e \u0432 \u043d\u0430\u0447\u0430\u043b\u0435 \u0440\u0430\u0437\u0433\u043e\u043d\u0430)
      if(!p.launched||p.raceTicks<36){
        const tx=W*0.2,ty=H*0.27;
        c.save();
        c.fillStyle='rgba(14,17,24,.92)';api.rr(c,tx-30,ty-44,60,96,14);c.fill();
        c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1.5;c.stroke();
        for(let i=0;i<4;i++){
          const on=(i<3&&p.light>=i+1&&p.light<4)||(i===3&&p.light===4);
          const colOn=i===3?'#30d158':'#ffd60a';
          c.fillStyle=on?colOn:'rgba(255,255,255,.12)';
          if(on){c.shadowColor=colOn;c.shadowBlur=14}
          c.beginPath();c.arc(tx,ty-28+i*20,7.5,0,TAU);c.fill();
          c.shadowBlur=0;
        }
        c.restore();
      }

      // \u0422\u0430\u0445\u043e\u043c\u0435\u0442\u0440 + \u043f\u0435\u0440\u0435\u0434\u0430\u0447\u0430 + \u0437\u0435\u043b\u0451\u043d\u0430\u044f \u0437\u043e\u043d\u0430 \u0441\u0442\u0430\u0440\u0442\u0430/\u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f \u0432\u0432\u0435\u0440\u0445\u0443 \u043f\u043e \u0446\u0435\u043d\u0442\u0440\u0443
      const gx=W*0.6,gy=H*0.28,gr=Math.min(62,W*0.16);
      const a0=Math.PI*0.82,aSpan=Math.PI*1.36;
      const rpmFrac=Math.max(0,Math.min(1,p.rpm/8500));
      c.save();
      c.fillStyle='rgba(12,15,22,.82)';c.beginPath();c.arc(gx,gy,gr+10,0,TAU);c.fill();
      c.lineWidth=9;c.lineCap='round';
      c.strokeStyle='rgba(255,255,255,.14)';c.beginPath();c.arc(gx,gy,gr,a0,a0+aSpan);c.stroke();
      // \u0417\u0435\u043b\u0451\u043d\u0430\u044f \u0437\u043e\u043d\u0430: \u043d\u0430 \u0441\u0432\u0435\u0442\u043e\u0444\u043e\u0440\u0435 5150..6650, \u0432 \u0433\u043e\u043d\u043a\u0435 6860..7860
      const tolD=(specs[secIdx]&&specs[secIdx].tol)||100;
      const zLo=(7050-Math.floor(260*tolD/100))/8500,zHi=(7550+Math.floor(260*tolD/100))/8500;
      if(p.launched){c.strokeStyle='#30d158';c.beginPath();c.arc(gx,gy,gr,a0+aSpan*zLo,a0+aSpan*zHi);c.stroke()}
      // \u041a\u0440\u0430\u0441\u043d\u0430\u044f \u0437\u043e\u043d\u0430 \u043e\u0442\u0441\u0435\u0447\u043a\u0438
      c.strokeStyle='#ff453a';c.beginPath();c.arc(gx,gy,gr,a0+aSpan*(7950/8500),a0+aSpan);c.stroke();
      // \u0422\u0435\u043a\u0443\u0449\u0430\u044f \u0434\u0443\u0433\u0430 \u043e\u0431\u043e\u0440\u043e\u0442\u043e\u0432
      const inGreen=p.launched&&rpmFrac>=zLo&&rpmFrac<=zHi;
      c.strokeStyle=inGreen?'#39ff88':rpmFrac>0.93?'#ff453a':'#ff9f0a';
      c.beginPath();c.arc(gx,gy,gr,a0,a0+Math.max(.02,aSpan*rpmFrac));c.stroke();

      c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';
      c.font='800 26px -apple-system,sans-serif';
      c.fillText(p.launched?String(p.gear):'N',gx,gy-4);
      const kmh=Math.round((p.vx*36)/10000);
      c.font='600 12px -apple-system,sans-serif';c.fillStyle='rgba(255,255,255,.78)';
      if(p.launched)c.fillText(kmh+' \u043a\u043c/\u0447',gx,gy+18);

      c.restore();
    }

    function drawStunt(p,gf){
      const sc=Math.max(.58,Math.min(1,Math.min(W/520,H/640)));
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,'#091d3a');g.addColorStop(.62,'#123c73');g.addColorStop(1,'#1a2436');
      c.fillStyle=g;c.fillRect(0,0,W,H);

      const px=p.x/1000,py=p.y/1000;
      const camX=px-W/(sc*3.4),camY=py-H/(sc*1.58);
      // \u041e\u0433\u043d\u0438 \u043d\u043e\u0447\u043d\u043e\u0433\u043e \u043f\u0440\u043e\u0441\u043f\u0435\u043a\u0442\u0430
      const bgShift=Math.floor(camX*0.22);
      for(let i=-1;i<10;i++){
        const lx=((i*110-(bgShift%110))+110)%(W+160)-60;
        c.fillStyle='rgba(255,220,140,.08)';
        c.beginPath();c.arc(lx,H*0.48,12,0,TAU);c.fill();
        c.fillStyle='rgba(120,140,170,.35)';c.fillRect(lx-1,H*0.48,2,H*0.14);
        c.fillStyle='rgba(255,235,180,.85)';
        c.beginPath();c.arc(lx,H*0.48,2.6,0,TAU);c.fill();
      }

      const pts=specs[secIdx].pts;
      c.save();
      c.fillStyle='#141b29';c.beginPath();
      let started=false;
      for(let i=0;i<pts.length;i++){
        const sx=(pts[i].x/1000-camX)*sc,sy=(pts[i].y/1000-camY)*sc;
        if(!started){const x0=i===0?Math.min(sx,-260):sx;c.moveTo(x0,H+40);c.lineTo(x0,sy);c.lineTo(sx,sy);started=true}else c.lineTo(sx,sy);
        if(sx>W+240)break;
      }
      c.lineTo(W+240,H+40);c.closePath();c.fill();
      c.strokeStyle='#38a3ff';c.lineWidth=3.5*sc;c.beginPath();
      started=false;
      for(let i=0;i<pts.length;i++){
        const sx=(pts[i].x/1000-camX)*sc,sy=(pts[i].y/1000-camY)*sc;
        if(!started){c.moveTo(i===0?Math.min(sx,-260):sx,sy);c.lineTo(sx,sy);started=true}else c.lineTo(sx,sy);
        if(sx>W+240)break;
      }
      c.stroke();
      c.restore();

      drawFinishGate(specs[secIdx].endX/1000,0,camX,camY,sc);

      if(gf&&ghostInfo){
        const gx=(gf[0]/1000-camX)*sc,gy=(gf[1]/1000-camY)*sc,gpitch=(gf[2]*TAU)/4096;
        if(gx>-120&&gx<W+120){
          c.save();c.globalAlpha=.46;
          api.Draw.bike(c,gx,gy,sc*.78,ghostInfo.veh&&ghostInfo.veh.bike||myBike,{pitch:gpitch,wheelRot:wheelPhase});
          c.restore();
          ghostTag(gx+10*sc,gy-62*sc);
        }
      }

      const sx=(px-camX)*sc,sy=(py-camY)*sc,pitch=(p.ang*TAU)/4096;
      api.Draw.bike(c,sx,sy,sc*.78,myBike,{pitch,wheelRot:wheelPhase,pose:p.ang>=500&&p.ang<=800?'stand':'ride'});

      // \u0428\u043a\u0430\u043b\u0430 \u0443\u0433\u043b\u0430 \u0432\u0438\u043b\u043b\u0438 \u0438 \u043f\u0440\u0435\u0434\u0443\u043f\u0440\u0435\u0436\u0434\u0435\u043d\u0438\u0435 3 \u0441\u0435\u043a\u0443\u043d\u0434 \u043d\u0430 \u0434\u0432\u0443\u0445 \u043a\u043e\u043b\u0451\u0441\u0430\u0445
      const bw=Math.min(220,W*0.58),bh=10,bx=(W-bw)/2,by=H*0.20;
      c.save();
      c.fillStyle='rgba(12,16,24,.78)';api.rr(c,bx-8,by-8,bw+16,bh+32,12);c.fill();
      c.fillStyle='rgba(255,255,255,.16)';api.rr(c,bx,by,bw,bh,5);c.fill();
      // \u0417\u0435\u043b\u0451\u043d\u0430\u044f \u0437\u043e\u043d\u0430 \u0431\u0430\u043b\u0430\u043d\u0441\u0430 500..800 \u0438\u0437 1240
      const g0=bx+(500/1240)*bw,gw=((800-500)/1240)*bw;
      c.fillStyle='#30d158';api.rr(c,g0,by,gw,bh,4);c.fill();
      // \u041a\u0440\u0430\u0441\u043d\u0430\u044f \u0437\u043e\u043d\u0430 \u043f\u0435\u0440\u0435\u0432\u043e\u0440\u043e\u0442\u0430
      const r0=bx+(1040/1240)*bw;
      c.fillStyle='#ff453a';api.rr(c,r0,by,bx+bw-r0,bh,4);c.fill();
      // \u0411\u0435\u0433\u0443\u043d\u043e\u043a \u0442\u0435\u043a\u0443\u0449\u0435\u0433\u043e \u0443\u0433\u043b\u0430
      const curX=bx+Math.max(0,Math.min(1,p.ang/1240))*bw;
      c.fillStyle='#fff';c.beginPath();c.arc(curX,by+bh/2,7,0,TAU);c.fill();

      c.font='600 11.5px -apple-system,sans-serif';c.textAlign='center';
      // 2.7.2: \u0442\u0435\u043a\u0441\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u043a\u043e\u0433\u0434\u0430 \u0433\u0440\u043e\u0437\u0438\u0442 \u043f\u0430\u0434\u0435\u043d\u0438\u0435 \u2014 \u043e\u0441\u0442\u0430\u043b\u044c\u043d\u043e\u0435 \u0432\u0440\u0435\u043c\u044f \u044d\u043a\u0440\u0430\u043d \u0447\u0438\u0441\u0442\u044b\u0439
      if(p.flatTicks>18){
        const rem=Math.max(0,(3-(p.flatTicks/60))).toFixed(1).replace('.',',');
        c.fillStyle='#ffd60a';
        c.fillText('\u0413\u0430\u0437 \u2014 \u043d\u0430 \u0437\u0430\u0434\u043d\u0435\u0435 \u043a\u043e\u043b\u0435\u0441\u043e! '+rem+' \u0441',W/2,by+bh+15);
      }
      c.restore();
    }


    // 2.7.2: \u00ab\u0413\u0430\u0437 \u0432 \u043f\u043e\u043b\u00bb \u2014 \u0444\u0438\u043d\u0438\u0448\u043d\u044b\u0439 \u0440\u044b\u0432\u043e\u043a 120 \u043c. \u0421\u0432\u0435\u0440\u0445\u0443 \u0441\u043e\u043f\u0435\u0440\u043d\u0438\u043a, \u0441\u043d\u0438\u0437\u0443 \u0432\u044b, \u043f\u043e \u0446\u0435\u043d\u0442\u0440\u0443 \u2014 \u0448\u043a\u0430\u043b\u0430 \u0442\u0435\u043c\u043f\u0430 (\u043c\u0430\u043a\u0441\u0438\u043c\u0443\u043c 12 \u043d\u0430\u0436\u0430\u0442\u0438\u0439 \u0432 \u0441\u0435\u043a\u0443\u043d\u0434\u0443)
    function drawTap(p,gf){
      const sc=Math.max(.58,Math.min(1,Math.min(W/500,H/640)));
      const sky=c.createLinearGradient(0,0,0,H*.48);
      sky.addColorStop(0,'#2a0f2e');sky.addColorStop(1,'#a43c2a');
      c.fillStyle=sky;c.fillRect(0,0,W,H*.48);
      const roadTop=H*.44,roadH=H*.40,PPM=13;
      c.fillStyle='#22202a';c.fillRect(0,roadTop,W,roadH);
      c.fillStyle='#15141b';c.fillRect(0,roadTop+roadH,W,H-(roadTop+roadH));
      const pxWorld=(p.x/1000)*PPM,camX=pxWorld-W*0.3;
      c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2.5;c.setLineDash([26,18]);c.lineDashOffset=camX;
      c.beginPath();c.moveTo(0,roadTop+roadH*0.5);c.lineTo(W,roadTop+roadH*0.5);c.stroke();
      c.setLineDash([]);c.lineDashOffset=0;
      const endM=specs[secIdx].endX/1000;
      c.font='700 12px -apple-system,sans-serif';c.textAlign='center';
      for(let m=0;m<=endM;m+=30){
        const mx=m*PPM-camX;if(mx<-40||mx>W+40)continue;
        c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=1.5;c.beginPath();c.moveTo(mx,roadTop);c.lineTo(mx,roadTop+roadH);c.stroke();
        c.fillStyle='rgba(255,255,255,.7)';c.fillText(m+' \u043c',mx,roadTop-8);
      }
      const fx=endM*PPM-camX;
      if(fx>-30&&fx<W+30){for(let r=0;r<Math.ceil(roadH/10);r++)for(let k=0;k<2;k++){c.fillStyle=(r+k)%2?'#111':'#fff';c.fillRect(fx+k*10,roadTop+r*10,10,Math.min(10,roadTop+roadH-(roadTop+r*10)))}}
      const lane1Y=roadTop+roadH*0.34,lane2Y=roadTop+roadH*0.80;
      if(gf&&ghostInfo){
        const gx=(gf[0]/1000)*PPM-camX;
        if(gx>-90&&gx<W+90){
          c.save();c.globalAlpha=.56;api.Draw.car(c,gx,lane1Y,sc*.68,ghostInfo.veh&&ghostInfo.veh.car||myCar,{wheelRot:wheelPhase});c.restore();
          ghostTag(gx,lane1Y-42*sc);
        }
      }
      const sx=pxWorld-camX;
      // \u043f\u043e\u043b\u043e\u0441\u044b \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u0438 \u0437\u0430 \u043c\u0430\u0448\u0438\u043d\u043e\u0439
      const kmh=Math.round((p.vx*36)/10000);
      if(kmh>40){c.strokeStyle='rgba(255,255,255,'+Math.min(.5,(kmh-40)/120)+')';c.lineWidth=2;for(let i=0;i<4;i++){const ly=lane2Y-30*sc+i*8*sc,ln=20+kmh*.5;c.beginPath();c.moveTo(sx-50*sc-i*6,ly);c.lineTo(sx-50*sc-i*6-ln,ly);c.stroke()}}
      api.Draw.car(c,sx,lane2Y,sc*.72,myCar,{wheelRot:wheelPhase});
      // \u0448\u043a\u0430\u043b\u0430 \u0442\u0435\u043c\u043f\u0430
      const rate=tapRate();
      const bw=Math.min(220,W*0.58),bh=10,bx=(W-bw)/2,by=H*0.22;
      c.save();
      c.fillStyle='rgba(12,16,24,.78)';api.rr(c,bx-8,by-8,bw+16,bh+32,12);c.fill();
      c.fillStyle='rgba(255,255,255,.16)';api.rr(c,bx,by,bw,bh,5);c.fill();
      const fr=Math.max(0,Math.min(1,rate/12));
      c.fillStyle=fr>=.8?'#30d158':fr>=.55?'#ffd60a':'#ff9f0a';api.rr(c,bx,by,Math.max(bh,bw*fr),bh,5);c.fill();
      c.font='600 11.5px -apple-system,sans-serif';c.textAlign='center';c.fillStyle='rgba(255,255,255,.85)';
      c.fillText(kmh+' \u043a\u043c/\u0447',W/2,by+bh+15);
      c.restore();
    }

    function stepOneTick(){
      if(!sec||paused||ended||crashed||tutWait)return;
      const sid=order[secIdx];
      if(mode==='tut'){
        tutTrigger(sec.pose());
        if(tutWait)return;
        if(sec.ticks%30===0){snaps.push({t:sec.ticks,s:snapState()});if(snaps.length>6)snaps.shift()}
      }
      // \u043a\u043e\u0440\u043e\u0442\u043a\u043e\u0435 \u043a\u0430\u0441\u0430\u043d\u0438\u0435 \u043c\u0435\u0436\u0434\u0443 \u0434\u0432\u0443\u043c\u044f \u0442\u0438\u043a\u0430\u043c\u0438 \u043d\u0435 \u0442\u0435\u0440\u044f\u0435\u0442\u0441\u044f: \u0431\u0435\u0440\u0451\u043c \u0438 \u00ab\u0431\u044b\u043b\u043e \u043d\u0430\u0436\u0430\u0442\u043e \u0441 \u043f\u0440\u043e\u0448\u043b\u043e\u0433\u043e \u0442\u0438\u043a\u0430\u00bb
      const lt=ctl.latch();
      let g=ctl.gas()||lt.g,b=ctl.brake()||lt.b;
      if(swallow){if(!ctl.gas()&&!ctl.brake())swallow=false;g=false;b=false}
      const inp=(g?1:0)|(b?2:0);
      curInp.push(inp);
      sec.step(inp);
      const p=sec.pose();
      if(sid==='tap'&&sec.state.taps>tapSeen){tapSeen=sec.state.taps;tapTicks.push(sec.ticks)}
      // \u043c\u0438\u043d\u0438\u043c\u0443\u043c \u0442\u0435\u043a\u0441\u0442\u043e\u0432: \u043e\u0446\u0435\u043d\u043a\u0438 \u0434\u0440\u0430\u0433\u0430 \u0438 \u0441\u0430\u043b\u044c\u0442\u043e
      const showPop=p.pop&&(sid==='drag'||/\u0421\u0410\u041b\u042c\u0422\u041e/.test(p.pop));
      if(showPop&&p.pop!==lastPopTxt){
        lastPopTxt=p.pop;
        pop(p.pop,'');
        api.Haptic.tick();
      }else if(!p.pop){
        lastPopTxt='';
      }
      // 2.7.2: \u043f\u0435\u0440\u0432\u0430\u044f \u043f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0430 Rider (\u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u043d\u0430 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435): \u043a\u0430\u043a \u043a\u0440\u0443\u0442\u0438\u0442\u044c \u0441\u0430\u043b\u044c\u0442\u043e
      if(sid==='rider'&&p.air&&!riderHint&&mode!=='tut'){riderHint=true;lsSet('nomera272_rh','1');pop('\u0413\u0430\u0437 \u2014 \u0441\u0430\u043b\u044c\u0442\u043e \u0432\u043f\u0435\u0440\u0451\u0434','\u0422\u043e\u0440\u043c\u043e\u0437 \u2014 \u043d\u0430\u0437\u0430\u0434, \u043f\u0440\u0438\u0437\u0435\u043c\u043b\u044f\u0439\u0442\u0435\u0441\u044c \u0440\u043e\u0432\u043d\u043e')}
      const spdScale=sid==='drag'||sid==='tap'?p.vx/2400:p.vx/24000;
      wheelPhase+=spdScale*0.09;

      if(sec.failed){
        onCrash();
        return;
      }
      if(sec.done){
        doneReplays.push((sid==='drag'?'G'+specs[secIdx].greenTick+':':'')+L.trkPackInputs(curInp));
        doneMs.push(sec.timeMs);
        doneSummaries.push(sec.summary());
        if(secIdx+1<order.length){
          api.Snd.tick&&api.Snd.tick();
          api.Haptic.ok();
          startSection(secIdx+1,false);
        }else{
          updateHud();
          onFinish();
        }
      }
    }

    function loop(ts){
      raf=requestAnimationFrame(loop);
      const dt=lastTs?Math.min(0.1,Math.max(0,(ts-lastTs)/1000)):0;
      lastTs=ts;
      tickPop(dt);
      if(introT>0&&!paused){
        introT-=dt;ctl.latch();
        if(introT<=0){introT=0;hideIntro();acc=0}
      }
      if(tutWait)tutCheck();
      if(!paused&&!ended&&!crashed&&!waiting&&introT<=0&&!tutWait){
        acc+=dt;
        const STEP=1/L.TRK_HZ;
        let guard=0;
        while(acc>=STEP&&guard<8){
          acc-=STEP;guard++;
          stepOneTick();
          if(ended||crashed||tutWait)break;
        }
        if(tutWait)acc=0;
        if(sec&&(sec.ticks%3===0))updateHud();
      }
      if(sec){
        const p=sec.pose(),gf=ghostFrameNow(),sid=order[secIdx];
        if(sid==='rider')drawRider(p,gf);
        else if(sid==='drag')drawDrag(p,gf);
        else if(sid==='tap')drawTap(p,gf);
        else drawStunt(p,gf);
      }else{
        c.fillStyle='#0c1022';c.fillRect(0,0,W,H);
      }
    }

    const onResize=()=>{const f=fitCv(cv);c=f.c;W=f.W;H=f.H};
    window.addEventListener('resize',onResize);
    setRoad(road);
    if(mode==='normal'&&opt.ghost)loadWr();
    if(mode==='tut'&&!trkS.tut&&api.online())api.act('trkTut',{stage:'start'}).catch(()=>{});
    beginRun();
    raf=requestAnimationFrame(loop);

    return {
      stop(){
        cancelAnimationFrame(raf);
        waiting=false;
        root.classList.remove('trk');
        window.removeEventListener('resize',onResize);
        ctl.off();
        flushProg();
      },
      cmd(k,el){
        if(k==='pause')openPause();
        else if(k==='resume'){paused=false;overlay(null);acc=0}
        else if(k==='cp'){api.Haptic.tap();startSection(secIdx,true)}
        else if(k==='full'){api.Haptic.tap();if(mode==='tut'){tutDone={};startSection(0,false)}else beginRun()}
        else if(k==='gmode'){
          ghostMode=el.dataset.v||'auto';
          lsSet('nomera27_ghost',ghostMode);
          opt.ghost=null;
          buildGhost();
          openPause();
        }else if(k==='first'){
          if(cur&&cur.stop)cur.stop();
          cur=track({mode:'normal'});
        }else if(k==='exit'){
          close();
        }
      },
      _t:{
        get secIdx(){return secIdx},
        get sec(){return sec},
        get usedCp(){return usedCp},
        get ended(){return ended},
        get crashed(){return crashed},
        get ghost(){return ghostInfo},
        get road(){return road},
        get tutWait(){return tutWait},
        get waiting(){return waiting},
        get introT(){return introT}
      }
    };
  }

  return{
    open(g,opt){if(cur)close();cur=g==='track'?track(opt):g==='stunt'?stunt():rider()},
    track(opt){if(cur)close();cur=track(opt)},
    tut(){if(cur)close();cur=track({mode:'tut'})},
    gas(){if(cur)close();gas()},
    close,get cur(){return cur}
  };
};
