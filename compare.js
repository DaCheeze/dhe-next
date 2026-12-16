
const $=id=>document.getElementById(id), base='https://dhe-managed-it-2026.jauntyemu9.chatgpt.site/', images={"orbit": "assets/orbit.webp", "engineer": "assets/engineer.webp", "classroom": "assets/classroom.webp", "rockies": "assets/rockies.webp", "devices": "assets/devices.webp", "logo": "assets/dhe-white.png"}, logo=images.logo;
const names={orbit:'Earth at night',engineer:'Technician at work',devices:'Laptop detail',rockies:'Rocky Mountains',classroom:'Classroom'};
const fonts=[
 ['System sans + Georgia','"Helvetica Neue",Arial,sans-serif','Georgia,serif','"Helvetica Neue",Arial,sans-serif','400','400','italic',[]],
 ['Geist + Georgia','Geist,"Segoe UI",Arial,sans-serif','Georgia,serif','"Segoe UI",Arial,sans-serif','500','400','italic',['500 20px Geist']],
 ['Manrope + Source Serif 4','Manrope,"Segoe UI",Arial,sans-serif','"Source Serif 4",Cambria,serif','Manrope,"Segoe UI",Arial,sans-serif','600','500','italic',['600 20px Manrope','400 18px Manrope','italic 500 24px "Source Serif 4"']],
 ['IBM Plex Sans + Mono','"IBM Plex Sans",Bahnschrift,Arial,sans-serif','"IBM Plex Sans",Bahnschrift,Arial,sans-serif','"IBM Plex Sans","Segoe UI",Arial,sans-serif','600','600','normal',['600 20px "IBM Plex Sans"','400 18px "IBM Plex Sans"','500 12px "IBM Plex Mono"']],
 ['Space Grotesk + Inter','"Space Grotesk",Bahnschrift,Arial,sans-serif','"Space Grotesk",Bahnschrift,Arial,sans-serif','Inter,"Segoe UI",Arial,sans-serif','500','500','normal',['500 20px "Space Grotesk"','400 18px Inter']],
 ['Bahnschrift + Segoe UI','Bahnschrift,"Trebuchet MS",sans-serif','Bahnschrift,"Trebuchet MS",sans-serif','"Segoe UI",Arial,sans-serif','500','500','normal',[]],
 ['Segoe UI + Cambria','"Segoe UI",Arial,sans-serif','Cambria,Georgia,serif','"Segoe UI",Arial,sans-serif','500','400','italic',[]]
];
const modes=[
 ['00','Baseline','current','orbit','Current visual language','Earth at night gives DHE a recognizable silhouette. The italic second line adds warmth. Test whether a new visitor can describe the business after five seconds.','A brief zoom settles into place. The baseline uses a simplified version of the live motion.',['#050e1d','#102747','#ff8950','#ffffff']],
 ['A','Orbital','orbital','orbit','Best fit for the homepage','Keep the night sky and the italic phrase. Try Geist for the main headline. Switch to Space Grotesk in the font menu to see a more technical alternative.','Hover over or tab to either main action. Each activates its own path. The arcs are illustrative and do not represent network coverage.',['#050e1d','#102747','#ffa167','#ffffff']],
 ['B','People first','split','engineer','Best fit for managed IT','A warm white canvas puts the service team in focus. Replace this representative image with a DHE technician setting up a laptop alongside a customer.','The picture fades into place once. Try the classroom image to see this approach on Education. Keep text and buttons still.',['#fff9ef','#102747','#a03911','#364960']],
 ['C','Equipment','technical','devices','Best fit for procurement','Use a top-down shot of a real laptop, dock and accessories. On the procurement page, let each lifecycle tab highlight the part of the kit or service it affects.','Focus on the two main actions to highlight setup or hardware. Short callouts explain what DHE does with the equipment.',['#081c32','#a9dbff','#ff985e','#f0f8ff']]
];
let active=1, rev=0;
const low=matchMedia('(prefers-reduced-motion: reduce)');
const setText=(el,s)=>{el.textContent=s};
function btn(s,id){let b=document.createElement('button');b.innerHTML=s;b.onclick=()=>show(id);$('tabs').append(b);return b}
modes.forEach((m,i)=>btn('<span>'+m[0]+'</span> '+m[1],i));btn('Compare all',4).id='compare';
fonts.forEach((f,i)=>$('type').add(new Option(f[0],i)));
for(const key of Object.keys(names))$('image').add(new Option(names[key],key));
function effect(i){
 if(i!==1&&i!==3)return '';
 const tech=i===3;
 const paths=tech?['M182 225 L129 172 H53','M265 263 L318 317 H401']:['M84 322 Q193 34 357 147','M84 322 Q241 139 392 279'];
 const marks=tech?[[182,225,26,138,'SETUP'],[265,263,305,317,'HARDWARE']]:[[357,147,276,103,'MANAGED IT'],[392,279,313,293,'PURCHASE']];
 return '<svg class="fx" viewBox="0 0 460 420" aria-hidden="true">'+marks.map(([x,y,l,t,label],j)=>'<g class="route"><path pathLength="1" d="'+paths[j]+'"/><circle cx="'+x+'" cy="'+y+'" r="4"/><rect x="'+l+'" y="'+t+'" width="115" height="29" rx="5"/><text x="'+(l+57.5)+'" y="'+(t+19)+'" text-anchor="middle">'+label+'</text></g>').join('')+'</svg>'
}
function a(url,txt){return '<a href="'+base+url+'" target="_blank" rel="noopener">'+txt+'</a>'}
function card(i,t,key,all){
 const f=fonts[t],m=modes[i],el=document.createElement('article');el.className='panel';
 const label=all?'<div class="caption"><button>'+m[0]+' &nbsp; '+m[1]+'</button><span>'+f[0]+'</span></div>':'';
 el.innerHTML=label+'<div class="hero '+m[2]+'"><img class="art" alt="" src="'+images[key]+'"><div class="veil"></div>'+effect(i)+'<header><img src="'+logo+'" alt="DHE"><div>'+a('managed-it','Services')+a('support','Support')+a('contact','Talk to DHE')+'</div></header><div class="copy"><div class="label">DHE Computer Systems &nbsp; / &nbsp; Est. 1989</div><h2>Technology should <em>move you forward.</em></h2><p>We help businesses, schools and public agencies buy technology, put it to work and keep it running.</p><div class="links">'+a('managed-it','Explore managed IT')+a('procurement','Buy technology')+'</div></div><div class="industry">'+a('business','Business')+a('education','Education')+a('government','Government')+'</div></div>';
 if(all)el.querySelector('button').onclick=()=>show(i);
 const h=el.querySelector('.hero');['display','accent','body','wt','awt','italic'].forEach((p,k)=>h.style.setProperty('--'+p,f[k+1]));
 if(t===3)h.style.setProperty('--mono','"IBM Plex Mono",Consolas,monospace');
 const routes=el.querySelectorAll('.route');
 if(routes.length)el.querySelectorAll('.links a').forEach((link,j)=>{
 const turn=on=>{routes[j].classList.toggle('lit',on);if(on&&!low.matches)routes[j].animate([{opacity:.4},{opacity:1}],{duration:180})};
 link.onpointerenter=link.onfocus=()=>turn(true);link.onpointerleave=link.onblur=()=>turn(false)});
 $('board').append(el)
}
function run(){if(low.matches)return;document.querySelectorAll('.hero').forEach(h=>{h.classList.remove('play');void h.offsetHeight;h.classList.add('play')})}
async function verify(ids){
 const n=++rev,s=$('status'),msg=low.matches?' Reduced motion is on.':'';
 if(!ids.some(i=>fonts[i][7].length)){s.textContent='System fonts selected.'+msg;return}
 s.textContent='Checking web fonts…'+msg;
 const absent=[];
 await Promise.all(ids.map(async i=>{try{const r=await Promise.all(fonts[i][7].map(code=>document.fonts.load(code)));if(r.some(set=>!set.length))absent.push(fonts[i][0])}catch{absent.push(fonts[i][0])}}));
 if(n===rev)s.textContent=(absent.length?'Using fallback fonts for '+absent.join(', ')+'. Try the system pairings at the end of the list or open the type specimens below.':'Selected web fonts loaded.')+msg;
}
function draw(){
 const all=active===4,t=+$('type').value,key=$('image').value;
 $('board').classList.toggle('all',all);$('board').replaceChildren();$('tools').hidden=all;
 $('replay').disabled=low.matches;
 if(all){modes.forEach((m,i)=>card(i,i,m[3],true));$('notes').innerHTML='<div><div class="k">Recommendation</div><h2>Keep the horizon.</h2><p>Use A for the homepage, B’s photography on Managed IT and C’s equipment detail on Procurement. Choose one type system for the whole site.</p></div><div><div class="k">Next test</div><h2>Follow one laptop.</h2><p>Photograph the same laptop at the staging bench, on a teacher’s desk and during a support visit. The sequence explains how DHE stays involved after purchase.</p></div>';verify([1,2,3]);return}
 card(active,t,key,false);const m=modes[active];
 $('notes').innerHTML='<div><div class="flex between"><span class="k">Direction '+m[0]+'</span><span class="flex">'+m[7].map(c=>'<span class="chip" style="background:'+c+'" title="'+c+'"></span>').join('')+'</span></div><h2>'+m[4]+'</h2><p>'+m[5]+'</p></div><div><div class="k">Motion study</div><h2>'+['Horizon drift','Route highlight','Soft reveal','Device callouts'][active]+'</h2><p>'+m[6]+'</p></div>';
 verify([t]);run()
}
function show(i){active=i;[...$('tabs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(i!==4){$('type').value=i;$('image').value=modes[i][3]}draw()}
$('type').onchange=$('image').onchange=draw;$('reset').onclick=()=>show(active);$('replay').onclick=run;low.addEventListener('change',draw);document.querySelectorAll('.ref a').forEach(a=>{a.target='_blank';a.rel='noopener'});show(1);window.addEventListener('load',()=>verify(active===4?[1,2,3]:[+$('type').value]));
