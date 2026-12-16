// Homepage interactions and static glass illustrations on the interior pages.
function makeRelay(canvas,school) {
  const ctx=canvas.getContext('2d')
  const {PI,cos,sin,exp,abs,min,max}=Math
  const clamp=(x,a,b)=>min(b,max(a,x))
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const interactive=!!school||canvas.id==='relay'
  let stage=Number(canvas.dataset.stage)||0
  const waveSpeed=.48
  const models=interactive ? lifecycleModels(ctx,school) : null
  let view=0,turn=.5,grabAngle=0,grabX=0,drift=0,clock=0
  let crest=stage===2?3:5,phase=Math.acos(1-crest/4),direction=1
  let previous=0,frameId=0,target=crest,lift=0,settling=false
  let playing=interactive&&!reduced.matches,visible=true,pointer=null
  const warm=getComputedStyle(canvas).getPropertyValue('--brand-orange').trim()||'#ef6023'
  let weights=[0,0,0]
  weights[stage]=1
  const toggle=interactive&&document.querySelector('#motion')
  const width=school?672:680,height=school?448:562
  let scale=1,ox=0,oy=0
  // Soft elliptical caustics, without per-frame blur filters.
  function light(x,y,w,h,color,angle=0){
    ctx.save()
    ctx.translate(x,y);ctx.rotate(angle);ctx.scale(w,h)
    const glow=ctx.createRadialGradient(0,0,0,0,0,1)
    glow.addColorStop(0,color);glow.addColorStop(1,color.slice(0,7)+'00')
    ctx.fillStyle=glow;ctx.fillRect(-1,-1,2,2);ctx.restore()
  }
  function wash(x,y,u,v,stops) {
    const g=ctx.createLinearGradient(x,y,u,v)
    for(const [p,c] of stops)g.addColorStop(p,c)
    return g
  }
  function fill(path,color,stroke,line=1){
    ctx.fillStyle=color;ctx.fill(path)
    if(stroke){ctx.lineWidth=line;ctx.strokeStyle=stroke;ctx.stroke(path)}
  }
  // Orthographic three-quarter camera. The front face, thickness, and back
  // surface all use the same rounded outline, so edges stay joined in motion.
  function glass(i,cx,cy,angle,half,shine){
    const C=cos(angle),S=sin(angle)
    const dx=.573*C,dy=.351*C-.904*S, ex=.573*S,ey=.351*S+.904*C
    const X=120,Y=half,r=15,thick=23
    const sx=thick*.82,sy=-thick*.245
    const panel=new Path2D()
    panel.roundRect(-X,-Y,X*2,Y*2,r)
    const body=new Path2D()
    const point=(a,b,side)=>[cx+dx*a+ex*b+sx*side,cy+dy*a+ey*b+sy*side]
    function arc(a,b,t,s,side,begin){
      for(let j=0;j<=7;j++){
        const f=t+(s-t)*j/7
        const v=point(a+r*cos(f),b+r*sin(f),side)
        if(!j&&begin)body.moveTo(...v)
        else body.lineTo(...v)
      }
    }
    arc(-X+r,-Y+r,PI,1.5*PI,0,true);arc(X-r,-Y+r,1.5*PI,2*PI,0)
    arc(X-r,Y-r,0,.5*PI,0);arc(X-r,Y-r,.5*PI,0,1)
    arc(X-r,-Y+r,2*PI,1.5*PI,1);arc(-X+r,-Y+r,1.5*PI,PI,1);body.closePath()
    const top=point(0,-Y,.5)
    ctx.save()
    ctx.transform(dx,dy,ex,ey,cx+sx,cy+sy)
    fill(panel,wash(0,-Y,-34,Y,[[0,'#f0faff7a'],[.28,'#8bc8f278'],[.82,'#356b9d91'],[1,'#18335da3']]),'#4279a988',1.6)
    ctx.restore()
    const corner=point(X,-Y,.5)
    fill(body,wash(corner[0],corner[1]-87,corner[0]-18,corner[1]+2*Y,[
      [0,'#6498c8'],[.16,'#badffc'],[.24,'#f5fcff'],[.29,'#88bce5'],[.32,'#376d9f'],[.42,'#1b4776'],[.72,'#518dc2'],[.88,'#132f56'],[1,'#a3d5f8']
    ]),'#38628bad',1.3)
    // Edge glints and the amber light travelling through the top bevel.
    ctx.save();ctx.clip(body)
    light(corner[0],corner[1],32,33,'#f9fbfcd9')
    light(top[0],top[1],54,28,'#ffffffcf',.44-angle)
    light(corner[0]+5,cy+27,8,100,'#ffffff8a',1.57-angle*.6)
    if(shine>.005){
      ctx.globalAlpha=shine
      light(top[0],top[1],115,57,warm)
      light(top[0],top[1],54,13,'#ffe6c7ff',.52-angle)
    }
    ctx.restore()
    ctx.save()
    ctx.transform(dx,dy,ex,ey,cx,cy)
    const tint=clamp(.11+i*.076+.045*sin(crest+i),.04,.9)
    fill(panel,wash(-X,-Y,X*.5,Y,[
      [0,'#f1faffc9'],[.16,'#bde4ff75'],[.42,'#86c6f663'],[.65,'#508bbb8f'],[.9,'#255686b2'],[1,'#18335dd9']
    ]),'#fafcffdf',2.3)
    ctx.clip(panel)
    ctx.globalAlpha=tint
    fill(panel,wash(-X,0,X,0,[[0,'#1b447ac2'],[.13,'#2f689a91'],[.55,'#6ea7da3b'],[.94,'#143c6da6'],[1,'#10294f']]))
    ctx.globalAlpha=1
    const offsetY=Y*.6*sin(i*.64-crest*.75)
    fill(panel,wash(-110,-75+offsetY,94,92+offsetY,[[0,'#ffffff00'],[.4,'#f6f9fc0d'],[.48,'#fcfdff45'],[.49,'#ffffff13'],[.62,'#ffffff00'],[1,'#20457940']]))
    light(4,-Y+22,155,82,'#d1f0ff68')
    light(-102,Y-23,86,28,'#87bceabf',.3)
    light(X-6,0,6,Y+44,'#ffffffa6')
    if(shine>.005){
      ctx.globalAlpha=shine
      light(0,-Y,158,104,'#ffab70ad')
      light(0,-Y+6,81,19,'#ffe1bffe')
      ctx.globalAlpha=1
    }
    ctx.lineWidth=4;ctx.strokeStyle=wash(0,-Y,0,Y,[[0,'#ffffff'],[.4,'#f6f9faa3'],[.94,'#8ec3ed'],[1,'#244f7f']]);ctx.stroke(panel)
    ctx.restore()
    if(shine>.005){
      ctx.save()
      ctx.globalAlpha=shine
      ctx.transform(dx,dy,ex,ey,cx,cy)
      const edge=wash(-X,-Y,X*.75,Y,[[0,'#ffcca1'],[.33,warm],[.68,'#e77f3f9c'],[1,'#ef602300']])
      ctx.lineWidth=4;ctx.strokeStyle=edge;ctx.stroke(panel)
      ctx.restore()
    }
  }
  // A shared crest links the lift, twist, spacing, shadows and edge reflections.
  // Only the static interior illustrations use the glass model.
  function scene(){
    if(!canvas.width||!canvas.height)return
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height)
    ctx.setTransform(scale,0,0,scale,ox,oy)
    ctx.lineJoin='round';ctx.lineCap='round'
    if(interactive){
      ctx.save();models[view](view?crest/8:turn,clock);ctx.restore();return
    }
    light(340,467,313,53,'#305c9132',-.115)
    light(346,468,268,28,'#14366026',-.115)
    const [wave,fan,arch]=weights
    for(let i=8;i>=0;i--){
      const u=(i-4)/4,d=i-crest
      const glow=exp(-d*d*.86)
      const swell=exp(-d*d*.32)
      const bend=sin(.76*d)
      const offset=wave*(-37*cos(.76*d))+fan*(-24*u-23*swell)+arch*(35-73*u*u-21*swell)
      const cy=291-44*u+offset-(14+lift*31)*swell+20*swell*max(0,u)+(14+arch*14)*max(0,u)**2
      const angle=wave*(.36*bend-.06)+fan*(.36*u-.05+.09*bend)+arch*(-.39*u-.07+.08*bend)
      const half=125+wave*5*cos(d*.76)+fan*6*u+arch*9*(1-u*u)
      const spread=(8+lift*6)*d*swell
      const cx=330+u*214+spread
      ctx.globalAlpha=clamp(.85+(cy-280)*.004,.32,1)
      light(cx,465-u*28,90,17,'#19457935',.43)
      ctx.globalAlpha=1
      glass(i,cx,cy,angle,half,glow)
    }
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    const pixel=min(window.devicePixelRatio||1,2,1450/max(w,h))
    canvas.width=Math.round(w*pixel);canvas.height=Math.round(h*pixel)
    scale=min(canvas.width/width,canvas.height/height)
    ox=(canvas.width-scale*width)/2;oy=(canvas.height-scale*height)/2
    scene()
  }
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas)
  else addEventListener('resize',resize,{passive:true})
  resize()
  if(school?.preview)return
  if(!interactive){canvas.classList.add('ready');return}
  const logo=document.querySelector('.navrow .logo')
  if(logo&&!logo.complete)logo.addEventListener('load',scene,{once:true})

  let suspended=false
  function request(){
    if(!suspended&&visible&&!document.hidden&&!frameId&&(settling||playing&&pointer===null))
      frameId=requestAnimationFrame(tick)
  }
  function tick(now){
    frameId=0
    if(suspended||!visible||document.hidden)return
    const dt=min(.05,(now-previous)/1000)
    if(dt<(view===0&&pointer===null ? 1/35 : 1/65)){request();return}
    previous=now
    if(view===0){
      // The camera turns gently at rest. Dragging takes control from its
      // current orientation, so there is no jump on pickup or release.
      if(playing&&pointer===null){
        clock=(clock+dt*waveSpeed*.87)%(2*PI)
        drift*=exp(-dt*.75)
        turn=clamp(.5+.135*sin(clock)+drift,0,1)
      }
      scene();request();return
    }
    if(settling){
      const follow=1-exp(-dt*(pointer===null?12:24))
      crest+=(target-crest)*follow
      const goal=pointer===null?0:1
      lift+=(goal-lift)*follow
      if(abs(target-crest)<.005&&abs(goal-lift)<.005){
        crest=target;lift=goal;settling=false
        syncPhase()
      }
    }else if(playing&&pointer===null){
      phase=(phase+dt*waveSpeed*.87)%(2*PI)
      crest=4-4*cos(phase)
    }
    scene()
    request()
  }
  function syncPhase(){
    const a=Math.acos(clamp(1-crest/4,-1,1))
    phase=direction<0?2*PI-a:a
  }
  function select(index){
    if(pointer!==null&&canvas.hasPointerCapture(pointer))canvas.releasePointerCapture(pointer)
    pointer=null;settling=false;lift=0;view=index
    if(!view)drift=turn-.5-.135*sin(clock)
    crest=target=[5,5.3,2.2,3.5][view]
    direction=1;syncPhase()
    scene();request()
  }
  function motion(enabled){
    playing=enabled
    const name=enabled?'Pause motion':'Play motion'
    toggle.title=name;toggle.setAttribute('aria-label',name)
    toggle.querySelector('path').setAttribute('d',enabled?'M8 5v14M16 5v14':'M6 4l13 8-13 8z')
    if(!enabled){
      if(frameId)cancelAnimationFrame(frameId)
      frameId=0
      if(settling){
        settling=false;crest=target;lift=0;syncPhase();scene()
      }
    }
    request()
  }
  function follow(e){
    const box=canvas.getBoundingClientRect()
    const x=((e.clientX-box.left)*canvas.width/box.width-ox)/scale
    if(!view){
      if(e.type==='pointerdown'){grabX=x;grabAngle=turn}
      turn=clamp(grabAngle+(x-grabX)/420,0,1)
      drift=turn-.5-.135*sin(clock)
      scene();return
    }
    const next=clamp(4+(x-340)/[0,49,42,59][view],0,8)
    if(abs(next-target)>.003)direction=next<target?-1:1
    target=next
    if(reduced.matches){
      crest=target;syncPhase();scene()
    }else{
      settling=true;request()
    }
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||pointer!==null)return
    pointer=e.pointerId
    canvas.setPointerCapture(pointer)
    canvas.focus({preventScroll:true})
    target=crest
    follow(e)
  }
  canvas.onpointermove=e=>{if(e.pointerId===pointer)follow(e)}
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(e.pointerId!==pointer)return
    if(e.type==='pointerup')follow(e)
    pointer=null
    settling=view!==0&&!reduced.matches
    request()
  }
  canvas.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End',' '].includes(e.key)||pointer!==null)return
    e.preventDefault()
    if(e.key===' '){motion(!playing);return}
    motion(false)
    direction=e.key==='ArrowLeft'||e.key==='Home'?-1:1
    if(!view){
      turn=e.key==='Home'?0:e.key==='End'?1:clamp(turn+.125*direction,0,1)
      drift=turn-.5-.135*sin(clock)
      scene();return
    }
    target=crest=e.key==='Home'?0:e.key==='End'?8:clamp(Math.round(crest)+direction,0,8)
    syncPhase();scene()
  }
  toggle.onclick=()=>motion(!playing)
  reduced.addEventListener('change',()=>motion(!reduced.matches))
  document.addEventListener('visibilitychange',request)
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;request()
  }).observe(canvas)
  motion(playing)
  if(school)return { draw:scene, suspend(value){suspended=value;request()} }
  return select
}
document.querySelectorAll('canvas.motif').forEach(makeRelay)
