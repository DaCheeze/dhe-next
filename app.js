const one = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const header = one('header')
const motionPref = matchMedia('(prefers-reduced-motion: reduce)')
let motionEnabled = !motionPref.matches
motionPref.addEventListener('change',e=>motionEnabled=!e.matches)
const localPage = name => document.documentElement.hasAttribute('data-portable') ? '?p='+name.split('.')[0] : name
const hamburger = one('#hamburger')
const siteMenu = one('#directory')
for (const group of all('.foot>div')) one('#menu-links').append(group.cloneNode(true))
hamburger.onclick=()=>{
  all('details.dropdown').forEach(d=>d.open=false)
  siteMenu.showModal()
  hamburger.setAttribute('aria-expanded','true')
}
siteMenu.onclose=()=>hamburger.setAttribute('aria-expanded','false')
siteMenu.onclick=e=>{
  if(e.target.closest('button,a'))siteMenu.close()
  else if(e.target===siteMenu){
    const r=siteMenu.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)siteMenu.close()
  }
}
for(const event of ['click','focusin'])document.addEventListener(event,e=>{
  for(const d of all('.dropdown[open]'))if(!d.contains(e.target))d.open=false
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    const d=one('.dropdown[open]')
    if(d){d.open=false;d.querySelector('summary').focus()}
  }
})
function selectTab(group,selected) {
  const stage=group.closest('[data-stage]')
  if(stage) {
    stage.dataset.stage=String([...group.querySelectorAll('button')].indexOf(selected))
    stage.dispatchEvent(new Event('stagechange'))
  }
  group.querySelectorAll('button').forEach(b=>{
    b.setAttribute('aria-pressed',String(b===selected))
    document.getElementById(b.getAttribute('aria-controls')).hidden=b!==selected
  })
}
all('.tabs').forEach(group=>{
  const buttons=[...group.querySelectorAll('button')]
  buttons.forEach((b,i)=>{
    b.onclick=()=>selectTab(group,b)
    b.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return
      e.preventDefault()
      const other=buttons[(i+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length]
      other.focus()
      other.click()
    }
  })
})
const topics={
  managed:['Managed IT coverage','Tell us how many people you support and what slows them down.'],
  shared:['Co-managed IT','List what your team manages today and where you would like extra coverage.'],
  project:['Project walkthrough','Include the number of sites, your target date and any limits on downtime.'],
  cloud:['Cloud review','Mention your platforms, user count and any renewals coming up.'],
  ai:['AI pilot','What task would you test first, and which team would try it?'],
  agency:['Agency purchasing','Include the purchasing vehicle, product requirements and delivery deadline.'],
  business:['Employee onboarding','Share the number of starters, their roles and the applications they need.'],
  education:['District rollout','Include enrollment, device models, school count and the first day of class.'],
  security:['Security review','Tell us about your current monitoring and who handles alerts.'],
  recovery:['Recovery planning','Tell us which systems you need to restore first after an outage.'],
  quote:['Equipment quote','Include models, quantities, delivery sites and timing.'],
  school:['School IT','Include your district and a short description of the equipment you selected.']
}
function route(){
  const hash=location.hash.slice(1)
  if(one('.landing') && hash){
    const mapping={managed:'managed-it',security:'security',recovery:'security',platforms:'cloud',deployment:'projects',mission:'about#mission',industries:'about#mission',procurement:'procurement',about:'about',support:'support',contact:'contact'}
    const example=hash.match(/^industries-(business|government)-([1-4])$/)
    const dest=example?example[1]+'#example-'+example[2]:/^school(-|$)/.test(hash)?'school#'+hash:mapping[hash]
    if(typeof dest==='string'){
      const [page,id]=dest.split('#')
      location.replace(localPage(page+'.html')+(id?'#'+id:''))
    }
  }
  if(one('#examples')&&/^example-[1-4]$/.test(hash)){
    const button=all('#examples .tabs button')[Number(hash.slice(-1))-1]
    button.click()
    button.focus({preventScroll:true})
    one('#examples').scrollIntoView({behavior:'instant'})
  }
  if(one('#topic')){
    const [key,detail]=hash.split('/')
    const known=Object.hasOwn(topics,key)
    const [title,info]=known?topics[key]:['Talk to a specialist','Tell us about your project, ask for pricing or request a call.']
    let context=''
    if(key==='school'||key==='quote'){
      try{context=decodeURIComponent(detail||'').slice(0,520)}catch{}
    }
    one('#topic').textContent=title
    one('#prep').textContent=context?'Copy this summary into the form to share your request.':info
    one('#summary').rows=context.length>102?6:3
    one('#summary').value=title+(context?' — '+context:'')
    one('#briefbox').hidden=!context
    one('#copy').textContent='Copy summary'
    const label=one('#form-label')||one('#web')
    label.textContent=key==='quote'?'Open quote form':'Open contact form'
    one('#sales').href='mailto:sales@dhecs.com'+(known?'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(context):'')
  }
}
window.addEventListener('hashchange',route)
route()
if(one('#quote')) one('#quote').onsubmit=e=>{
  e.preventDefault()
  const {product,quantity,scope,sites,maker,contract}=e.target.elements
  const brief=[product.value,'Quantity '+quantity.value,scope.value,
    ...[[sites,'Delivery'],[maker,'Manufacturer'],[contract,'Contract']].filter(([el])=>el.value.trim()).map(([el,label])=>label+' – '+el.value.trim())
  ].join(' / ')
  location.href=localPage('contact.html')+'#quote/'+encodeURIComponent(brief)
}
if(one('#copy'))one('#copy').onclick=async e=>{
  const summary=one('#summary')
  try{await navigator.clipboard.writeText(summary.value);e.target.textContent='Copied'}
  catch{summary.select();e.target.textContent='Use Copy on the selected text'}
}

const milestones=one('.projects .rows')
if(milestones && motionEnabled && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    if(!entries[0].isIntersecting)return
    Array.from(milestones.children).forEach((step,i)=>step.style.setProperty('--step',i*290+'ms'))
    milestones.classList.add('reveal')
    observer.disconnect()
  },{rootMargin:'0px 0px -10% 0px'})
  observer.observe(milestones)
}
