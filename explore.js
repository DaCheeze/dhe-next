// These tools work in the browser and never post answers or order details.
if(one('#quote')){
  const params=new URLSearchParams(location.search)
  for(const key of ['maker','contract']){
    const field=one('#quote').elements[key]
    field.value=(params.get(key)||'').slice(0,field.maxLength)
  }
}
if(one('#lookup')){
  const rows=all('.entries a'),lookup=one('#lookup'),category=one('#category')
  const brands=all('[data-make]'), clear=one('#clear-filter'), matches=one('#matches')
  const pageSize=6
  let page=0
  function filter(){
    const q=lookup.value.trim().toLowerCase()
    const found=rows.filter(row=>row.querySelector('strong').textContent.toLowerCase().includes(q)&&
      row.querySelector('span').textContent.includes(category.value))
    const count=found.length, pages=Math.ceil(count/pageSize)
    page=Math.max(0,Math.min(page,pages-1))
    const start=page*pageSize,end=Math.min(start+pageSize,count)
    const visible=found.slice(start,end)
    for(const row of rows) row.hidden=!visible.includes(row)
    for(const brand of brands) brand.setAttribute('aria-pressed',String(q===brand.dataset.make.toLowerCase()))
    matches.textContent=count?(pages>1?(start+1)+'–'+end+' of '+count+' partners':count+' matching partner'+(count===1?'':'s')):'No matches. Try another name or clear the filters.'
    clear.hidden=!q&&!category.value
    one('.pager').hidden=pages<2
    one('#page-count').textContent='Page '+(page+1)+' of '+pages
    one('#prev-page').disabled=page===0
    one('#next-page').disabled=page+1>=pages
  }
  function changePage(delta){
    page+=delta
    filter()
    matches.focus({preventScroll:true})
    matches.scrollIntoView({block:'nearest'})
  }
  function restart(){page=0;filter()}
  lookup.oninput=category.onchange=restart
  for(const brand of brands)brand.onclick=()=>{
    lookup.value=brand.getAttribute('aria-pressed')==='true'?'':brand.dataset.make
    category.value=''
    restart()
  }
  clear.onclick=()=>{lookup.value='';category.value='';restart();lookup.focus()}
  one('#prev-page').onclick=()=>changePage(-1)
  one('#next-page').onclick=()=>changePage(1)
  window.addEventListener('pageshow',filter)
  filter()
}
if(one('#assessment')){
  const form=one('#assessment'),result=one('#result')
  function progress(){
    const count=form.querySelectorAll('input:checked').length
    one('#progress').value=count
    one('#answered').textContent=count+' of 3 answered'
  }
  form.addEventListener('change',progress)
  window.addEventListener('pageshow',progress)
  progress()
  const options={
    managed:['Fully managed IT','List recurring issues and decide which requests DHE should own.','managed-it','Compare support models'],
    shared:['Co-managed IT','Map first-line tickets, patching and escalation duties with your team.','managed-it','Compare support models'],
    cloud:['Cloud and AI review','Start with who has access to shared files, which licenses renew soon and where staff use AI.','cloud','Review cloud options'],
    security:['Security and recovery','Identify critical systems, who receives alerts and the date of your last tested restore.','security','Explore scenarios'],
    project:['A project walkthrough','Bring a floor plan, the rooms affected and any limits on downtime.','projects','See project stages'],
    quote:['A purchasing plan','List quantities, required software, accessories and deployment sites.','procurement','Plan a purchase']
  }
  form.onsubmit=e=>{
    e.preventDefault()
    const {need,team,time}=Object.fromEntries(new FormData(form))
    const key=need==='managed'&&team==='internal'?'shared':need
    const [title,advice,page,label]=options[key]
    const teamStep={internal:'Choose an internal lead for handoffs.',outside:'Check your current provider’s scope and renewal date.',none:'Name a point of contact for staff questions.'}[team]
    const urgent=time==='now'
    result.querySelector('h2').textContent=urgent?'Start with support':title
    one('#advice').textContent=urgent?'If you’re a DHE client, call support with the affected system and when the issue began. Otherwise, contact your current support provider. Once service returns, consider '+title.toLowerCase()+'. '+advice+' '+teamStep:advice+' '+teamStep+(time==='soon'?' Set a target date for the first milestone.':' Bring this to your next budget review.')
    const [primary,secondary]=result.querySelectorAll('a')
    primary.href=urgent?localPage('support.html'):localPage(page+'.html')
    primary.textContent=urgent?'Get support':label
    secondary.href=urgent?localPage(page+'.html'):localPage('contact.html')+'#'+key
    secondary.textContent=urgent?label:'Discuss with DHE'
    form.hidden=true
    result.hidden=false
    result.querySelector('h2').focus()
  }
  one('#revise').onclick=()=>{
    form.hidden=false
    result.hidden=true
    form.querySelector(':checked').focus()
  }
}
if(one('.lab')){
  const lab=one('.lab'),radar=one('.radar')
  const notes=radar?['Report the message · Investigate · Secure the account','Detect activity · Review the alert · Escalate','Find a backup · Restore · Verify access']:['Identity · Licenses · Azure workloads','Groups · Shared drives · Device policies','Pilot group · Data boundaries · Review']
  const renderSignal=()=>{
    const i=Number(lab.dataset.stage)
    one('#signal-note').textContent=notes[i]
    if(radar){
      const hit=radar.querySelectorAll('.lit circle')[i]
      const x=hit.cx.baseVal.value,y=hit.cy.baseVal.value
      radar.querySelector('.beam').style.transform='rotate('+(Math.atan2(y-240,x-300)*180/Math.PI+60)+'deg)'
      radar.querySelectorAll('.lit circle').forEach(node=>node.classList.toggle('target',node===hit))
    }else{
      const paths=all('.wave>path')
      paths.forEach((p,j)=>{
        p.style.transform=['none','translateY('+(j-21)*2.2+'px) rotate('+((j-21)*.44)+'deg)','rotate('+((j-21)*1.1)+'deg) scale(.9)'][i]
      })
    }
  }
  lab.addEventListener('stagechange',renderSignal)
  renderSignal()
}
