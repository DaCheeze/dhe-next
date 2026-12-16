// Miniature school, drawn through the homepage camera. All coordinates are
// in school grounds space until projected, including the interactive anchors.
function drawSchool({point,depth,block,ellipse,tree,facade,path,disk,poly,line,glow,
  porcelain,steel,blue,orange,C,S,pitch,up,c,clock},school) {
  const wings=[
    [-149,-87,121,94,61], [0,-91,125,102,75], [147,-79,119,114,84],
    [-147,61,120,95,49], [0,66,122,95,57], [146,59,118,88,44]
  ]
  const positions=wings.map(([x,y,w,d,h])=>point(x,y,h+14))
  const snow=['#fff','#e1f0fa','#89afd1']
  const slate=['#608fc0','#20568d','#142f56']
  const amber=['#ffc677','#ff9037','#d15b19']
  // Connect the wings with a glazed hallway and a paved arrival loop.
  const drive=[[-185,167],[-123,167],[-104,184],[103,184],[125,166],[187,166]]
  path(drive,27,'#fff');path(drive,23,'#8ab1d0');path(drive,20,'#bed8eb')
  for(let i=-90;i<=90;i+=27)path([[i,184],[i+12,184]],1.6,'white')
  for(let i=-3;i<=3;i++)path([[i*5,172],[i*5,196]],2.8,'#f9fdff')
  for(const x of [-146,0,146]){
    path([[x,98],[x,141],[0,141]],12,'#abcbe4')
    path([[x,98],[x,141],[0,141]],9,'#fff')
    path([[x,98],[x,141],[0,141]],1.6,'#ff9455')
  }
  path([[0,105],[0,163]],29,'#fff')
  // Outdoor basketball court with key, centre circle and backboards.
  const court=(a,b)=>point(a,b-185,1)
  poly([court(-79,-31),court(79,-31),court(79,31),court(-79,31)],'#80afd4','#fff',2)
  path([[0,-216],[0,-154]],1.6,'white')
  ellipse(...court(0,0),12,12*pitch,null,'white',1.5)
  for(const k of [-1,1]){
    poly([court(79*k,-12),court(49*k,-12),court(49*k,12),court(79*k,12)],'#ffa369','white',1.4)
    block(78*k,-185,1,2,2,17,steel)
    block(78*k,-185,17,2,14,9,snow)
    ellipse(...point(73*k,-185,17),4,4*pitch,null,'#ef6023',1.8)
  }
  const grove=[[-202,-123,32],[-186,-146,40],[-157,-158,36],[-130,-175,44],[-107,-180,30],
    [117,-172,35],[140,-165,44],[161,-150,36],[192,-138,38],
    [-229,-73,51],[-224,-45,37],[-237,7,45],[-234,39,35],[-230,70,47],
    [227,-76,40],[230,-49,31],[232,3,45],[228,32,35],[221,69,40],
    [-183,124,29],[-163,127,35],[-97,119,39],[-80,122,29],[88,116,35],[103,121,29],
    [176,118,33],[190,121,40],[-112,202,29],[-93,209,38],[-69,217,30],
    [71,213,29],[91,212,39],[109,205,29]]
  for(const [x,y,h] of grove)if(y<0)tree(x,y,h)
  for(const [x,y,w,d] of wings)glow(...point(x+10,y+14),w*.87,d*.68,'#0a407553')
  function wing([x,y,w,d,h],i){
    const front=y+d/2
    block(x,y,0,w+10,d+9,5,porcelain)
    block(x,y,5,w,d,h-5,snow)
    // Window bands and sun shades wrap around the two visible walls.
    const floors=i===2||i===5?1:2
    for(let j=0;j<floors;j++){
      const z=i===2?49:i===5?19:9+j*(h-6)/2
      const height=i===2?22:i===5?13:(h-6)/2-8
      block(x,y,z,w+1,d+1,height,slate)
      block(x,y,z+2,w+2,d+2,height-3,blue)
      block(x,y,z+height,w+4,d+4,2,porcelain)
      for(let a=-4;a<=4;a++)block(x+a*(w-4)/8,front+1,z,2,2,height,steel)
      for(let a=-3;a<=3;a++)block(x+w/2+1,y+a*(d-3)/6,z,2,2,height,steel)
    }
    for(const k of [-1,1]){
      block(x+k*(w/2-4),front,4,8,5,h-4,porcelain)
      if(i===2)block(x+k*32,front,6,5,6,h-6,porcelain)
    }
    if(i===1)facade(x,y,6,w*.48,d+4,h-6,false,1)
    block(x,y,h-4,w+3,d+3,4,steel)
    block(x,y,h,w+7,d+7,5,snow)
    block(x,y,h+5,w-5,d-5,1,blue)
    if(i===2){
      for(let k=-3;k<=3;k++)block(x+k*16,y,h+6,4,d-8,4,porcelain)
    }else{
      // Rooftop air handlers, skylights and solar arrays.
      for(const k of [-1,1]){
        block(x+k*w*.265,y-4,h+6,33,d*.53,5,porcelain)
        for(let n=-1;n<=1;n++)block(x+k*w*.265,y-4+n*d*.153,h+11,28,d*.13,1,i===0||i===3?steel:blue)
      }
    }
    block(x,front+1,5,26,5,19,slate)
    block(x,front+4,5,2,2,19,porcelain)
    block(x,front+5,24,38,14,4,orange)
    if(i===4){
      // Central clock and gabled entrance.
      block(x,front-5,0,68,25,h+5,porcelain)
      block(x,front+8,5,52,3,30,steel)
      for(let n=-2;n<=2;n++)block(x+11*n,front+10,5,2.5,3,30,snow)
      block(x,front+12,29,64,19,4,orange)
      for(const k of [-1,1])block(x+29*k,front+17,3,4,5,26,porcelain)
      const f=front+9
      poly([point(-36,f,h+4),point(0,f,h+32),point(36,f,h+4)],'#eaf6ff','#fff',1.4)
      for(const k of [-1,1])poly([point(0,f,h+33),point(k*39,f,h+3),point(k*39,f-31,h+3),point(0,f-31,h+33)],k<0?'#d4ebfd':'#3b73a7','#fff',1.4)
      line([point(-39,f,h+3),point(0,f,h+33),point(39,f,h+3)],'#234e80',3)
      c.save()
      c.transform(C,S*pitch,0,up,...point(0,f+1,h+13))
      disk(0,0,9,'white','#234e80',2)
      line([[0,-6],[0,0],[4,2]],'#244569',1.8)
      c.fillStyle='#183f69';c.font='bold 12px Arial';c.textAlign='center'
      c.fillText('SCHOOL',0,27)
      c.restore()
    }
    if(i===5)for(let j=-2;j<=2;j++)block(x+36,front+3,9+j*2,21,2,1,steel)
  }
  for(let i=0;i<3;i++)wing(wings[i],i)
  block(0,-8,0,372,42,19,steel)
  block(0,-8,19,376,45,3,snow)
  for(let n=-8;n<=8;n++)block(n*21,-8,22,18,35,2,blue)
  for(let i=3;i<6;i++)wing(wings[i],i)
  for(const [x,y,h] of grove)if(y>=0)tree(x,y,h)
  // A school bus by the drop-off lane, and the flag at the main entrance.
  const bus=69
  glow(...point(bus,186),53,10,'#153b6577')
  block(bus,184,6,75,20,19,amber)
  block(bus+39,184,6,11,20,11,amber)
  block(bus,184,14,76,21,10,slate)
  block(bus,184,24,77,22,3,amber)
  for(let i=-4;i<=4;i++)line([point(bus+i*8,195,14),point(bus+i*8,195,24)],"#ffb459",2)
  block(bus,184,9,76,21,2,slate)
  for(const x of [bus-24,bus+26]){
    const p=point(x,196,6)
    disk(...p,6,'#153454');disk(...p,2.6,'#d1e4f2')
  }
  block(-52,145,0,10,10,3,steel)
  line([point(-52,145),point(-52,145,64)],'#446e98',2)
  poly([point(-52,145,63),point(-77,145,58),point(-52,145,47)],'#f56c2f')
  // Each label leads to one building. Rear labels point to the roof, front
  // labels to the entrance, keeping all six routes separate as the camera moves.
  if(!school.preview){
    wings.forEach(([x,y,w,d,h],i)=>{
      const rear=i<3,active=school.active===i
      const tip=rear?positions[i]:point(x,y+d/2+(i===4?16:7),i===4?4:13)
      const origin=[4+672*(.18+.32*(i%3)),rear?129:577]
      const bend=[origin[0],origin[1]+(tip[1]-origin[1])*.36]
      const ink=active?'#e75c20':'#416787'
      const width=Math.max(1,672/(c.canvas.clientWidth||672))
      line([origin,bend,tip],'#ffffffd9',width*(active?4:3))
      line([origin,bend,tip],ink,width*(active?2:1.2))
      disk(...tip,(active?5:3.7)*width,ink,'white',1.7*width)
    })
  }
  school.anchors=positions.map(([x,y])=>[(x-4)/672,(y-129)/448])
}

function schoolModel(canvas,interactive=false) {
  const school={preview:!interactive,active:-1}
  const controls=makeRelay(canvas,school)
  if(!interactive)return
  return {
    get anchors(){return school.anchors},
    suspend:controls.suspend,
    highlight(index){
      school.active=index
      controls.draw()
    }
  }
}
const previewCampus=document.querySelector('.preview canvas')
if(previewCampus)schoolModel(previewCampus)
