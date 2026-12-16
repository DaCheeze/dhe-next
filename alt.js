// Site interactions
function startHome(){
  const one=s=>document.querySelector(s),many=s=>Array.from(document.querySelectorAll(s))
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const panel=one('#directory'),menu=one('#menukey')
  panel.querySelector('nav').append(one('footer .directory-links').cloneNode(true))
  menu.onclick=()=>{panel.showModal();menu.setAttribute('aria-expanded','true')}
  panel.querySelector('button').onclick=()=>panel.close()
  panel.onclose=()=>{menu.setAttribute('aria-expanded','false');menu.focus({preventScroll:true})}
  panel.onclick=e=>{
    if(e.target.closest('a'))panel.close()
    if(e.target!==panel)return
    const box=panel.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)panel.close()
  }
  function group(node,onSelect){
    const list=many(node+' button')
    list.forEach((button,index)=>{
      button.onclick=()=>{
        list.forEach((b,i)=>{
          b.setAttribute('aria-pressed',String(index===i))
          document.getElementById(b.getAttribute('aria-controls')).hidden=i!==index
        })
        onSelect(index)
      }
      button.onkeydown=e=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
        e.preventDefault()
        const k=e.key==='Home'?0:e.key==='End'?list.length-1:(index+(e.key==='ArrowRight'?1:-1)+list.length)%list.length
        list[k].focus(); list[k].click()
      }
    })
  }
  const photos=many('.world-images img')
  group('.segments',index=>photos.forEach((img,i)=>img.hidden=i!==index))
  const intro=one('.intro'),lead=one('.lead'),art=one('#relay')
  const original=lead.cloneNode(true)
  const scenes=[
    {instruction:'Drag to rotate',visual:'Orange signals connect three buildings on a miniature business campus.'},
    {label:'Technology procurement', lines:['Buy what','fits'],instruction:'Drag to separate',
     visual:'A modular cube separates into individual components.',
     summary:'Compare devices, licenses and warranties with DHE so you know the full cost before you order.',
     actions:[['Build a quote brief','procurement.html#brief'],['Browse partners','partners.html']]},
    {label:'Deployment',lines:['Ready on','day one'],instruction:'Drag to trace',
     visual:'A delivery route connects three sites on a city map.',
     summary:'DHE configures devices, coordinates delivery by site and tests each setup before your team signs in.',
     actions:[['Plan a rollout','contact.html#project'],['See our process','projects.html']]},
    {label:'Managed IT',lines:['Less','downtime'],instruction:'Drag to scan',
     visual:'A diagnostic pulse travels across a shield.',
     summary:'Give staff a help desk to call. DHE can manage daily IT, updates and backups or work alongside your team.',
     actions:[['Compare support','managed-it.html#models'],['Get client help','support.html']]}
  ]
  const select=makeRelay(art), options=many('.phases button')
  const buttons=many('.lead .btn')
  let current=0
  function activate(index){
    if(index===current)return
    current=index
    const scene=scenes[index]
    for(const [i,button] of options.entries())button.setAttribute('aria-pressed',String(i===index))
    intro.dataset.view=options[index].dataset.view
    if(index){
      one('.lead .eyebrow').textContent=scene.label
      const dot=document.createElement('span')
      dot.textContent='.'
      one('#title').replaceChildren(scene.lines[0],document.createElement('br'),scene.lines[1],dot)
      one('.lead .summary').textContent=scene.summary
      scene.actions.forEach(([name,href],i)=>{
        buttons[i].textContent=name;buttons[i].href=href
      })
    }else{
      for(const el of ['.eyebrow','h1','.summary'])lead.querySelector(el).innerHTML=original.querySelector(el).innerHTML
      original.querySelectorAll('a').forEach((a,i)=>{
        buttons[i].textContent=a.textContent;buttons[i].href=a.href
      })
    }
    art.setAttribute('aria-label',scene.visual+' '+scene.instruction+' or use the arrow keys. Press space to pause or play.')
    one('#gesture-label').textContent=scene.instruction
    select(index)
    if(!reduced.matches&&lead.animate){
      for(const el of [lead,art])el.getAnimations().filter(a=>a.id==='scene-change').forEach(a=>a.cancel())
      const ease='cubic-bezier(.2,.75,.2,1)'
      lead.animate([{opacity:.22,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{id:'scene-change',duration:490,easing:ease})
      art.animate([{opacity:.05,transform:'translateY(15px) scale(.93)'},{opacity:1,transform:'none'}],{id:'scene-change',duration:720,easing:ease})
    }
  }
  function choose(index){
    activate(index)
    const hash=index?'#'+options[index].dataset.view:''
    history.replaceState(history.state,'',location.pathname+location.search+hash)
    const y=intro.getBoundingClientRect().top
    if(y<one('.mast').offsetHeight-6)window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
  }
  options.forEach((button,index)=>{
    button.onclick=()=>choose(index)
    button.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
      e.preventDefault()
      const next=e.key==='Home'?0:e.key==='End'?3:(index+(e.key==='ArrowLeft'?3:1))%4
      options[next].focus({preventScroll:true})
      choose(next)
    }
  })
  function fromLocation(){
    const key=location.hash.slice(1)
    const index=options.findIndex(b=>b.dataset.view===key)
    if(index>=0)activate(index)
    else if(!key||key==='top')activate(0)
  }
  addEventListener('hashchange',fromLocation)
  fromLocation()
  one('.navrow a[href="#top"]').addEventListener('click',()=>activate(0))
}
startHome()
