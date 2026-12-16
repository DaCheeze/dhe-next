// Vector models in a 680 x 562 view. One shared clock drives both playback
// and direct manipulation. Only the active scene is drawn.
function lifecycleModels(c,school) {
  const {PI, sin, cos, abs, exp, max, min} = Math
  const tau=PI*2
  function gradient(x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  function glow(x,y,w,h,color){
    c.save()
    c.translate(x,y); c.scale(w,h)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
    c.fillStyle=g;c.fillRect(-1,-1,2,2)
    c.restore()
  }
  function paint(path,fill,edge,line=1){
    if(fill){c.fillStyle=fill;c.fill(path)}
    if(edge){c.strokeStyle=edge;c.lineWidth=line;c.stroke(path)}
  }
  function poly(points,fill,stroke,size=1,r=0){
    const path=new Path2D()
    if(r){
      const a=points[0],b=points.at(-1)
      path.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2)
      points.forEach(([x,y],i)=>path.arcTo(x,y,...points[(i+1)%points.length],r))
    }else points.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y))
    path.closePath()
    paint(path,fill,stroke,size)
    return path
  }
  function line(points,color,size){
    const path=new Path2D()
    points.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y))
    paint(path,null,color,size)
  }
  function disk(x,y,r,color,edge,w=1){
    const p=new Path2D();p.arc(x,y,r,0,tau)
    paint(p,color,edge,w)
  }
  // Overview. A connected office campus on a circular architectural plinth.
  // Project world coordinates through the same camera for the buildings,
  // their reflections, the site plan and the travelling connections.
  const wordmark=document.querySelector('.navrow .logo')
  function campus(turn,clock){
    const yaw=school ? .33+(turn-.5)*.49:.49+(turn-.5)*.73
    const C=cos(yaw),S=sin(yaw),pitch=school ? .62 : .39,up=Math.sqrt(1-pitch*pitch)
    const depth=(x,y)=>x*S+y*C
    const point=(x,y,z=0)=>[340+C*x-S*y,352+pitch*depth(x,y)-up*z]
    const porcelain=['#fafdff','#c5ddf4','#638fbc']
    const steel=['#a6c7e8','#4878aa','#173c69']
    const blue=['#dbf2ff','#93c3eb','#4b85b9']
    const orange=['#ffb36f','#fa6921','#c4420b']
    function ellipse(x,y,r,h,fill,stroke,w){
      const p=new Path2D()
      p.ellipse(x,y,r,h,0,0,tau)
      paint(p,fill,stroke,w)
    }
    function block(x,y,z,w,d,h,mat,stroke=null){
      const P=(a,b,k)=>point(x+a*w/2,y+b*d/2,z+h*k)
      const left=P(-1,1,1),front=P(1,1,1),right=P(1,-1,1)
      poly([left,front,P(1,1,0),P(-1,1,0)],mat[1],stroke,.6)
      poly([front,right,P(1,-1,0),P(1,1,0)],mat[2],stroke,.6)
      poly([left,P(-1,-1,1),right,front],mat[0],stroke,.6)
    }
    // Grounded metal rim and a translucent blue inset, always circular in plan.
    if(school)c.translate(-4,-129)
    glow(344,school?526:458,328,school?51:77,'#124e8744')
    glow(337,school?539:478,257,school?38:49,'#0b315c39')
    function rim(r,y,h,colors,top){
      const body=new Path2D()
      body.ellipse(340,y,r,r*pitch,0,0,PI)
      body.ellipse(340,y+h,r,r*pitch,0,PI,0,true)
      body.closePath()
      paint(body,gradient(340-r,y,340+r,y,...colors))
      ellipse(340,y,r,r*pitch,top,'#f5fcffcf',1.3)
    }
    rim(269,375,11,['#3976af','#1b446e','#90bfde','#3065a3','#102e57'],'#6084b0')
    rim(280,366,11,['#75aedb','#c1e3ff','#467cb6','#244d83','#285886','#0c315f'],'#38689c')
    rim(285,352,16,['#b2d5f4','#f9fcff','#c3e1fc','#8fb8dc','#6092be','#d8ecfa'],gradient(235,234,410,457,'#b9daf7','#f7fbff','#ddeffc'))
    ellipse(340,352,273,273*pitch,null,'#86afd0',1.1)
    ellipse(340,352,266,266*pitch,null,'#ffffff',2)
    // Courtyard paths and the recessed network ring.
    function path(points,w,color){
      line(points.map(p=>point(...p)),color,w)
    }
    if(school){
      drawSchool({point,depth,block,ellipse,tree,facade,connect,path,disk,poly,line,glow,
        porcelain,steel,blue,orange,C,S,pitch,up,c,clock},school)
      return
    }
    const plaza=[30,62]
    const walks=[
      [[-50,-61],[-50,62],plaza,[158,62],[158,-22]],
      [[-127,114],[30,114],plaza],
      [[30,114],[30,243]]
    ]
    for(const walk of walks)path(walk,14,'#b0cce2')
    for(const walk of walks)path(walk,11,'#f8fcff')
    for(const walk of walks.slice(0,2))path(walk,1.9,'#ff9356')
    const [px,py]=point(...plaza)
    ellipse(px,py,34,13,'#c3dff5','#ffffff',2)
    ellipse(px,py,23,9,'#ffffff','#80aacc',1.2)
    ellipse(px,py,12,4.8,'#ef6023','#ffffff',1.2)
    ellipse(px,py,16+12*(.5+.5*sin(clock*2)),6+5*(.5+.5*sin(clock*2)),null,'#fd7b3e94',1.5)

    // Each façade uses a local coordinate system for its curtain wall,
    // floor rails, aluminium fins and reflections.
    function facade(x,y,z,w,d,h,side,type){
      const length=side?d:w
      const [a,b]=point(side?x+w/2:x-w/2, y+d/2, z+h)
      c.save()
      c.transform(side?S:C,side?-C*pitch:S*pitch,0,up,a,b)
      const panes=side?['#204981','#5196cf','#194c86','#0e2b52']:['#bceaff','#77b8ec','#4385c1','#21558b']
      c.fillStyle=gradient(0,0,length*.85,h,...panes)
      c.fillRect(0,0,length,h)
      c.save();c.beginPath();c.rect(0,0,length,h);c.clip()
      const drift=(turn-.5)*length*.6
      poly([[drift-46,h],[drift+27,h],[drift+114,0],[drift+48,0]],'#edfbff30')
      poly([[length-55+drift,h],[length-40+drift,h],[length+14+drift,0],[length-8+drift,0]],'#f9fdff29')
      c.restore()
      const floors=type===0?8:type===1?4:5
      const bays=type===2?10:Math.round(length/14)
      for(let i=1;i<floors;i++){
        const fy=h*i/floors
        c.fillStyle=side?'#0f3565b3':'#24558685'
        c.fillRect(0,fy,length,type===1?6:3)
        c.fillStyle=side?'#a1c7e0':'#e6f6ff'
        c.fillRect(0,fy-1,length,type===1?4:1.5)
      }
      for(let j=0;j<=bays;j++){
        const fx=j*length/bays
        c.fillStyle=side?'#0f326374':'#1e4d8088'
        c.fillRect(fx-.65,0,1.7,h)
        c.fillStyle=side?'#bde6ffac':'#edfaffbf'
        c.fillRect(fx-1,0,type===2?3.4:1,h)
      }
      c.fillStyle=gradient(0,0,0,10,'#14386468','#1e4d8000')
      c.fillRect(0,0,length,10)
      c.restore()
    }
    function office(x,y,w,d,h,type){
      const roof=h+10
      block(x,y,0,w+12,d+12,6,porcelain)
      block(x,y,6,w+4,d+4,4,steel)
      facade(x,y,10,w,d,h,false,type)
      facade(x,y,10,w,d,h,true,type)
      for(const k of [-1,1])block(x+k*(w/2-1),y+d/2,10,4,3,h,porcelain)
      if(type===0){
        // A recessed entry, an illuminated vertical reveal and a signed crown.
        block(x-w*.36,y+d/2+2,10,9,5,h,porcelain)
        block(x-w*.36+5,y+d/2+4,10,3,2,h,orange)
        block(x+8,y+d/2+2,10,37,5,23,steel)
        block(x+8,y+d/2+3,10,2,4,22,porcelain)
        block(x+8,y+d/2+5,32,52,18,3,porcelain)
        block(x+8,y+d/2+6,31,50,17,1,orange)
        block(x,y,roof,w+3,d+3,31,porcelain)
        if(wordmark?.complete&&wordmark.naturalWidth){
          c.save()
          c.transform(C,S*pitch,0,up,...point(x,y+d/2+1.6,roof+15))
          c.drawImage(wordmark,-44,-9.68,88,19.36)
          c.restore()
        }
      }else if(type===1){
        block(x,y+d/2+2,10,w*.38,6,16,steel)
        block(x,y+d/2+7,26,w*.45,17,3,porcelain)
        block(x,y+d/2+11,24,w*.45,10,2,orange)
      }else{
        block(x-w*.33,y+d/2+2,10,12,5,h,porcelain)
        block(x-w*.33,y+d/2+5,h-15,5,2,19,orange)
      }
      const crown=roof+(type===0?31:0)
      block(x,y,crown,w+7,d+7,6,porcelain,'#ffffff9c')
      block(x,y,crown+6,w-10,d-10,1,blue)
      block(x-7,y-3,crown+7,w*.48,d*.52,9,porcelain)
      block(x-7,y-3,crown+16,w*.38,d*.42,1,blue)
      for(let j=-1;j<=1;j++)block(x-7+j*w*.105,y-3,crown+17,w*.077,d*.33,1,steel)
      if(!type){
        block(x+w*.33,y+5,crown+6,14,24,7,porcelain)
        line([point(x+w*.33,y+5,crown+13),point(x+w*.33,y+5,crown+41)],'#4779a7',2)
        disk(...point(x+w*.33,y+5,crown+41),2.6,'#f47133')
      }
      return crown+19
    }
    function tree(x,y,h){
      const [a,b]=point(x,y,0)
      ellipse(a+3,b,h*.38,h*.12,'#3165a22b')
      line([[a,b],[a,b-h*.55]],'#38658d',2.3)
      const r=h*.245
      ellipse(a,b-h*.58,r,h*.42,gradient(a-r,b-h*.6,a+r,b-h*.5,'#b5e3f5','#6cadd3','#295d91'))
    }
    const offices=[[-47,-91,136,92,175,0],[-126,110,125,77,77,1],[156,-25,100,91,107,2]]
    const trees=[[-211,-63,43],[-179,-71,34],[-154,-92,48],[-140,-61,29],[-157,3,39],[-189,22,47],
      [-101,36,33],[-77,36,40],[-25,14,28],[-9,14,36],[68,-140,43],[94,-126,35],[145,-114,43],
      [221,-62,38],[222,-37,33],[217,19,38],[98,44,33],[80,44,27],[110,109,32],[126,114,40],
      [-96,179,33],[-72,178,39],[-44,175,28],[5,198,35],[60,181,31],[87,177,39]]
    for(const [x,y,w,d] of offices)glow(...point(x+14,y+24),w*1.04,d*.64,'#0b457c50')
    const objects=[...offices,...trees].sort((u,v)=>depth(u[0],u[1])-depth(v[0],v[1]))
    const roofs=[]
    for(const item of objects){
      if(item.length===3)tree(...item)
      else roofs[item[5]]=office(...item)
    }

    // The connections are quadratic arcs in projection. Animate a brief
    // light trail along each one without dropping the persistent route.
    function connect(start,end,hand,offset,lift=87){
      const [a,b]=start,[x,y]=end
      const mx=(a+x)/2+hand*75,my=min(b,y)-lift
      const pos=p=>[(1-p)**2*a+2*p*(1-p)*mx+p*p*x,(1-p)**2*b+2*p*(1-p)*my+p*p*y]
      const arc=new Path2D()
      arc.moveTo(a,b);arc.quadraticCurveTo(mx,my,x,y)
      paint(arc,null,'#fff6e7e0',5.2)
      paint(arc,null,'#ef6023',2.5)
      const t=(clock/tau*3+offset)%1
      for(const [u,v] of [start,end]){
        glow(u,v,22,18,'#ff883aad')
        disk(u,v,6,'#ef6023','#fff',2)
      }
      const pulse=pos(t)
      glow(...pulse,29,27,'#ff8b43ab')
      disk(...pulse,6.3,'#ffffff','#f56826',3)
    }
    connect(point(-109,-87,roofs[0]-12),point(-129,110,roofs[1]),-1,.21)
    connect(point(12,-90,roofs[0]-12),point(155,-24,roofs[2]),1,.69)
  }

  // Procurement. Orthographic projection of 27 machined blocks. Their
  // projection and draw order follow the same three perpendicular axes.
  function cube(t){
    const yaw=.61+.36*t, tilt=.425+.075*t, pitch=sin(tilt), rise=cos(tilt)
    const side=89-10*t,space=side+5+22*t
    const project=(a,b,h)=>[340+cos(yaw)*a-sin(yaw)*b,275+(sin(yaw)*a+cos(yaw)*b)*pitch-rise*h]
    glow(340,473,250,56,'#17426e38');glow(340,466,194,33,'#173f6a28')
    const cells=[]
    for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)
      cells.push({x,y,z,depth:rise*(sin(yaw)*x+cos(yaw)*y)+pitch*z})
    cells.sort((a,b)=>a.depth-b.depth)
    for(const {x,y,z} of cells){
      const orange=x===1&&y===1&&z===1
      const u=x*space,v=y*space,h=z*space+(orange?15+23*t:0)
      const P=(i,j,k)=>project(u+i*side/2,v+j*side/2,h+k*side/2)
      const [cx,cy]=P(0,0,0)
      const rear=P(-1,-1,1),right=P(1,-1,1),front=P(1,1,1),left=P(-1,1,1)
      const base=P(1,1,-1),bl=P(-1,1,-1),br=P(1,-1,-1)
      const topColor=orange?['#fff0c7','#ffad62','#f87225']:['#ffffff','#e2f3ff','#a3cbf3']
      const leftColor=orange?['#ffbc74','#ff8839','#f26223']:['#c1e3ff','#83b7e7','#598fc6']
      const rightColor=orange?['#f4782c','#de4513','#a93915']:['#568dc3','#24588e','#153564']
      poly([rear,right,br,base,bl,left],orange?'#d9551b':'#316194','#19437344',1.2,7)
      const face=(pts,colors,dir)=>{
        const path=poly(pts,gradient(cx-25*dir,cy-53,cx+25*dir,cy+50,...colors),'#ffffff91',1.1,4)
        c.save();c.clip(path)
        if(!orange){
          // Neighbour shading makes the seams deepen as the pieces close.
          if(z<1)glow(cx,cy-34,110,52,'#12376548')
          if(x<1&&y<1)glow(cx,cy,90,87,'#143c6440')
        }
        c.restore()
      }
      face([left,front,base,bl],leftColor,1)
      face([front,right,br,base],rightColor,-1)
      poly([rear,right,front,left],gradient(...rear,...front,...topColor),'#ffffffd9',1.35,4)
      line([P(-.88,1,1),front,P(1,-.88,1)],'#ffffffaa',1.7)
      if(orange){
        glow(...front,83,82,'#ff8a382a')
        line([P(-.41,.12,1),P(.04,.38,1),P(.39,-.44,1)],'#fffaf3',4.8)
      }
    }
  }

  // Deployment. A miniature street plan built on an isometric grid.
  function city(t){
    const at=(a,b,h=0)=>[340+(a-b)*30,327+(a+b)*14-h]
    const tile=(x,y,h,w,d,z,colors,r=1)=>{
      const a=at(x,y,h),b=at(x+w,y,h),e=at(x+w,y+d,h),f=at(x,y+d,h)
      const l=at(x,y+d,h-z),m=at(x+w,y+d,h-z),n=at(x+w,y,h-z)
      poly([f,e,m,l],colors[1],null,0,r)
      poly([e,b,n,m],colors[2],null,0,r)
      if(colors[0])poly([a,b,e,f],colors[0],'#ffffffbd',.85,r)
    }
    const blue=['#bfdef8','#8dbce4','#356695'],white=['#f9fdff','#c8e3fc','#6495be']
    glow(341,427,335,88,'#1739613b')
    glow(340,478,184,52,'#15457824')
    tile(-5,-5,-11,10,10,15,['#447ca9','#6999c8','#193f70'],5)
    tile(-5,-5,0,10,10,15,[gradient(200,250,450,405,'#c1dcf6','#e6f4ff','#b6d4ed'),'#acd2f5','#5086b1'],5)
    for(const x of [-4.78,-1.45,1.88])for(const y of [-4.78,-1.45,1.88])
      tile(x,y,3,2.9,2.9,3,['#f3faff','#a8c9e3','#76a2ca'],3)
    const points=[[-1.66,3.38],[-1.66,1.66],[-1.66,-1.66],[1.66,-1.66],[1.66,.65],[3.5,.65]].map(q=>at(...q,6))
    line(points,'#ffffff',12)
    line(points,'#7da6ce',5)
    const lengths=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1]))
    let distance=lengths.reduce((a,b)=>a+b)*t
    const route=[points[0]]
    for(let i=0;i<lengths.length;i++){
      const p=min(1,distance/lengths[i])
      route.push(points[i].map((x,n)=>x+p*(points[i+1][n]-x)))
      if(p<1)break
      distance-=lengths[i]
    }
    line(route,'#ef6023',6)
    function tower(x,y,w,d,z,style){
      const h=5+z
      const [cx,cy]=at(x+w,y+d,h)
      glow(...at(x+w*.58,y+d*.6),36*(w+d)*.65,16*(w+d)*.68,'#164d8a4f')
      tile(x,y,h,w,d,z,style?blue:white,1)
      for(let k=1;k<z/14;k++){
        const floor=h-k*14+5
        tile(x-.008,y-.008,floor,w+.016,d+.016,7,[
          null,gradient(cx-65,cy,cx,cy+z,'#96cef7','#3d7eba'),
          gradient(cx,cy,cx+45,cy+z,'#164578','#346da2')
        ],0)
      }
      // Vertical mullions and a stepped roof.
      for(let j=0;j<=4;j++){
        const a=x+w*j/4,b=y+d*j/4
        line([at(a,y+d,h),at(a,y+d,5)],'#d8eeffb0',1.45)
        line([at(x+w,b,h),at(x+w,b,5)],'#abd1ed97',1.4)
      }
      tile(x-.04,y-.04,h+4,w+.08,d+.08,5,white,1)
      tile(x+w*.2,y+d*.22,h+9,w*.48,d*.45,5,blue)
    }
    function tree(x,y){
      const [a,b]=at(x,y,4)
      glow(a,b,17,6,'#193f6c44')
      line([[a,b],[a,b-10]],'#527ba6',2)
      const p=new Path2D(); p.ellipse(a,b-15,5.5,11,0,0,tau)
      paint(p,gradient(a-5,b-18,a+6,b-15,'#aedcf9','#619aca','#265a91'))
    }
    tower(-4.4,-4.42,1.38,1.37,78,0)
    tower(-2.8,-4.38,.72,1.41,47,1)
    tower(.13,-4.2,1,1.7,35,0)
    tower(-4.44,-.63,1.12,1.62,36,0)
    tower(2.18,-4.35,1.18,1.2,82,1)
    tower(3.57,-4.31,.86,1.66,47,0)
    tower(-4.43,2.25,1.7,1.91,56,1)
    tower(.22,2.65,1.08,1.26,15,0)
    tower(2.4,2.36,1.5,1.42,27,0)
    for(const site of [[-4.2,-2.43],[-3.8,-2.43],[-3.4,-2.43],[-.8,-3.3],[-.8,-2.8],[-2.34,2.18],[-2.34,2.71],[.86,-.7],[.31,-.7],[-.25,-.7],[4.46,-.91],[4.2,3.6],[4.2,3.05],[4.2,2.5],[1.1,4.4],[.6,4.4]])tree(...site)
    for(const [x,y] of [points[0],points[2],points.at(-1)])disk(x,y,7,'#ffffff','#ef6023',3)
    const [x,y]=route.at(-1)
    glow(x,y,39,18,'#f6853eb5')
    disk(x,y,6,'#ef6023','#ffffff',2)
    const rise=113+7*sin(t*tau)
    c.save();c.translate(x,y)
    c.setLineDash([3,5]);line([[0,-11],[0,-rise+37]],'#b34919',2);c.setLineDash([])
    c.translate(0,-rise);c.scale(1.08,1.08)
    const pin=new Path2D('M0 41 C-6 34 -29 11 -29 -5 A29 29 0 0 1 29 -5 C29 11 6 34 0 41Z')
    c.translate(5,-2);paint(pin,'#bb411b')
    c.translate(-5,2);paint(pin,gradient(-17,-35,18,29,'#ffcc83','#ff813c','#ef5720','#c74010'),'#fff5dc',1.25)
    disk(0,-6,12,'#fff9f2','#d9501e',2)
    c.restore()
  }

  // Support. A layered enamel shield with a travelling diagnostic pulse.
  function shield(t){
    const path=new Path2D('M-10 -196 Q0 -202 10 -196 C66 -164 114 -150 161 -139 Q175 -136 175 -119 L172 -19 C168 84 111 161 12 209 Q0 215 -12 209 C-111 161 -168 84 -172 -19 L-175 -119 Q-175 -136 -161 -139 C-114 -150 -66 -164 -10 -196Z')
    c.save();c.translate(340,271)
    glow(0,10,325,280,'#387cc17d')
    glow(0,229,188,23,'#081229cc')
    const angle=.35+(t-.5)*1.6
    for(let i=0;i<3;i++){
      const turn=i===2 ? .08+angle*.47 : i===1 ? angle+.62 : angle
      const ring=new Path2D()
      ring.ellipse(0,0,236+25*i,218-47*i,turn,0,tau)
      c.setLineDash(i===1?[2,7]:[])
      paint(ring,null,i===1?'#addcff80':'#97cdf637',1.25)
      c.setLineDash([])
      c.save();c.rotate(turn)
      const a=i*2.2+t*PI*.61
      const x=cos(a)*(236+25*i),y=sin(a)*(218-47*i)
      glow(x,y,17,17,'#82ddffb3');disk(x,y,3.8,'#ddfaff')
      c.restore()
    }
    c.save()
    c.translate(0,6-12*t)
    c.transform(.91+.06*t,-.065+.10*t,0,.99,0,0)
    for(let i=20;i>=0;i-=2){
      c.save();c.translate(i,-i*.24)
      paint(path,gradient(0,-190,0,210,'#9acdf0','#e7f7ff','#4776b1','#1a437c','#628bad','#112944'),'#b6e4ff3a',1)
      c.restore()
    }
    paint(path,gradient(-120,-190,145,184,'#ffffff','#7fb2db','#d1eeff','#3d76a8','#143465','#b2dcff'),'#d2edff',1.8)
    c.scale(.947,.947)
    paint(path,gradient(-150,-160,105,164,'#65a4d7','#204f86','#0b244b','#194878'),'#123861',2)
    c.scale(.97,.97)
    paint(path,gradient(-90,-180,50,200,'#629ed9','#225793','#103462','#0f2445'),'#abdfff',1.6)
    c.clip(path)
    poly([[0,-220],[225,-200],[225,215],[0,225]],gradient(0,-185,170,75,'#8ac8ff3b','#021c4099'))
    poly([[-210,-220],[210,-220],[210,-149],[-210,47]],gradient(0,-175,0,-27,'#f2fbff36','#f5ffff04'))
    glow(-108,-100,182,153,'#c1eaff52')
    for(let i=-9;i<=9;i++){
      line([[i*25,-230],[i*25,230]],'#cdf1ff12',.9)
      line([[-210,i*25],[210,i*25]],'#cdf1ff12',.9)
    }
    c.scale(.9,.9);paint(path,null,'#bee3ff65',1.3)
    c.restore()
    const beat=[[-258,6],[-116,6],[-91,-21],[-69,32],[-30,-84],[10,76],[45,-17],[63,6],[258,6]]
    const pos=-234+468*t
    let y=6
    for(let i=1;i<beat.length;i++){
      const [a,b]=beat[i-1],[x,v]=beat[i]
      if(pos>=a&&pos<=x)y=b+(pos-a)/(x-a)*(v-b)
    }
    const stroke=gradient(-261,0,261,0,'#ff914900','#ff8741','#ffc17e','#ff8741','#ff914900')
    c.save();c.lineJoin='round'
    line(beat,'#ef602333',15);line(beat,stroke,5.2)
    glow(pos,y,62,65,'#ff9446c2')
    const glint=c.createLinearGradient(pos-67,0,pos+67,0)
    glint.addColorStop(0,'#fff4d300');glint.addColorStop(.5,'#fffdf1');glint.addColorStop(1,'#fff4d300')
    line(beat,glint,4);disk(pos,y,5.2,'#fffae9')
    c.restore()
    c.restore()
  }
  return [campus,cube,city,shield]
}
