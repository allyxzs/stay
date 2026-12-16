const $=selector=>document.querySelector(selector)
function element(tag,text,action){
 const node=document.createElement(tag)
 node.textContent=text
 if(action) node.onclick=action
 return node
}
function link(url,text){
 const node=element('a',text+' ↗')
 node.href=url
 node.target='_blank'
 node.rel='noopener'
 return node
}
function row(key,value){
 const node=element('div',key)
 node.className='row'
 node.append(element('strong',value))
 return node
}
function modal(...nodes){
 $('#body').replaceChildren(...nodes)
 $('dialog').showModal()
 $('dialog').scrollTop=0
}
$('#close').onclick=()=>$('dialog').close()
function clock(){
 $('time').textContent=new Date().toISOString().slice(11,19)+' UTC'
}
clock()
setInterval(clock,1000)

// Diâmetro equatorial em km e período orbital em dias terrestres, arredondados.
const planets=[
 ['Mercúrio','Mercury','O menor planeta do Sistema Solar completa uma volta ao redor do Sol em apenas 88 dias.',4879,88],
 ['Vênus','Venus','Sob as nuvens densas de Vênus, uma rotação completa leva mais tempo que uma volta ao redor do Sol.',12104,224.7],
 ['Terra','Earth','Oceanos cobrem a maior parte do nosso planeta. Da órbita, o azul da água se mistura ao branco das nuvens.',12756,365.25],
 ['Marte','Mars','O óxido de ferro dá ao solo marciano seus tons de ferrugem. Nos polos, há gelo de água e de dióxido de carbono.',6792,687],
 ['Júpiter','Jupiter','O maior planeta do Sistema Solar abriga a Grande Mancha Vermelha, uma tempestade observada há séculos.',142984,4333],
 ['Saturno','Saturn','Bilhões de fragmentos de gelo e rocha formam os anéis do segundo maior planeta do Sistema Solar.',120536,10759],
 ['Urano','Uranus','Com o eixo quase deitado no plano da órbita, esse gigante gelado tem estações que duram décadas.',51118,30687],
 ['Netuno','Neptune','No planeta mais distante do Sol, ventos atravessam a atmosfera a velocidades superiores a 1.500 km/h.',49528,60190]
]
let current=5
planets.forEach(([name],i)=>{
 const button=element('button',name,()=>show(i))
 const icon=document.createElement('canvas')
 icon.width=220
 icon.height=140
 render(icon,i)
 button.prepend(icon)
 $('#rail').append(button)
})
function show(i){
 current=(i+8)%8
 const [name,,intro]=planets[current]
 $('#number').textContent='0'+(current+1)+'　 /　 SISTEMA SOLAR'
 $('h1').textContent=name
 $('#intro').textContent=intro
 Array.from($('#rail').children).forEach((btn,j)=>btn.setAttribute('aria-pressed',j===current))
 render($('#planet'),current)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  $('#planet').animate([{opacity:.3,transform:'translateY(8px)'},{opacity:1}],350)
}
show(current)
$('#next').onclick=()=>show(current+1)
$('#prev').onclick=()=>show(current-1)
document.addEventListener('keydown',e=>{
 if($('#atlas').hidden||$('dialog').open||e.altKey)return
 if(e.key==='ArrowRight') show(current+1)
 if(e.key==='ArrowLeft') show(current-1)
})
$('#more').onclick=()=>{
 const [name,en,,diameter,period]=planets[current]
 modal(element('small','DADOS APROXIMADOS'),element('h3',name),
  row('Diâmetro equatorial',diameter.toLocaleString('pt-BR')+' km'),
  row('Órbita',period.toLocaleString('pt-BR')+' dias'),
  element('p','A representação do planeta é artística, sem escala.'),
  link('https://science.nasa.gov/'+(en==='Earth'?'earth/':'solar-system/planets/'+en.toLowerCase()+'/'),'NASA Science'),
  element('p',''),element('button','Ver imagens da NASA',()=>{
   $('dialog').close()
   $('#search input').value=en
   location.hash='images'
  }))
}

// Uma requisição ativa por painel. Descartar respostas antigas após uma nova busca.
const active=new Map()
async function request(panel,url,done,fallback){
 active.get(panel)?.abort()
 const controller=new AbortController()
 active.set(panel,controller)
 const timer=setTimeout(()=>controller.abort(),12000)
 panel.textContent='Consultando…'
 try{
  const response=await fetch(url,{signal:controller.signal})
  if(!response.ok) throw Error(response.status)
  const result=await response.json()
  if(active.get(panel)!==controller)return
  panel.replaceChildren()
  done(result)
 }catch{
  if(active.get(panel)!==controller)return
  panel.replaceChildren(element('p','Fonte indisponível no momento.'),
   element('button','Tentar novamente',()=>request(panel,url,done,fallback)))
  fallback?.()
 }finally{clearTimeout(timer)}
}
const base='https://raw.githubusercontent.com/Stellarium/stellarium/master/skycultures/modern/'
let catalog=[],selected='Ori'
function describe(code){
 selected=code
 const panel=$('#detail'),name=names.find(([id])=>id===code)[1]
 const item=catalog.find(obj=>obj.id.endsWith(' '+code))
 panel.replaceChildren(element('small','IAU　 /　 '+code),element('h3',name))
 if(item){
  const ids=[...new Set(item.lines.flat())]
  panel.append(element('p',item.common_name.english+' · '+ids.length+' estrelas no traçado'),
   element('small','CATÁLOGO HIPPARCOS'),element('p',ids.join(' · ')))
  if(item.image){
   const img=new Image()
   img.alt=''
   img.onerror=()=>img.remove()
   img.src=base+item.image.file
   panel.append(img)
  }
 }else panel.append(element('p','Índice local · Traçado e ilustração indisponíveis.'))
 panel.append(link('https://stellarium-web.org/','Abrir planetário'))
 for(const b of $('#list').children)b.setAttribute('aria-pressed',b.dataset.id===code)
}
function filter(){
 const q=$('#filter').value.trim().toLowerCase()
 const matches=names.filter(pair=>pair.join(' ').toLowerCase().includes(q))
 $('#list').replaceChildren(...matches.map(([id,name])=>{
  const b=element('button',id+'　 '+name,()=>describe(id))
  b.dataset.id=id
  return b
 }))
 if(matches.length) describe(matches.some(([id])=>id===selected)?selected:matches[0][0])
 else $('#detail').textContent='Nenhuma constelação encontrada.'
}
$('#filter').oninput=filter
function stars(){
 filter()
 const status=$('#status')
 request(status,base+'index.json',data=>{
  catalog=data.constellations
  filter()
 })
}
function images(){
 const q=$('#search input').value.trim(),panel=$('#gallery')
 if(!q)return
 request(panel,'https://images-api.nasa.gov/search?media_type=image&q='+encodeURIComponent(q),data=>{
  for(const item of data.collection.items.slice(0,36)){
   const src=item.links?.find(l=>l.rel==='preview')?.href
   if(!src)continue
   const {title,nasa_id,description,photographer,center,date_created}=item.data[0]
   const img=new Image()
   img.alt=''
   img.loading='lazy'
   img.src=src.replace(/^http:/,'https:')
   img.onerror=()=>img.remove()
   const b=element('button','',()=>modal(element('h3',title),img.cloneNode(),
    element('p',[photographer,center,date_created?.slice(0,10)].filter(Boolean).join(' · ')),
    element('p',description||''),link('https://images.nasa.gov/details/'+encodeURIComponent(nasa_id),'Original na NASA')))
   b.append(img,element('span',title))
   panel.append(b)
  }
  if(!panel.childElementCount)panel.textContent='Nenhum resultado. Experimente outro termo.'
 })
}
function forecast(place){
 const panel=$('#forecast')
 const params=new URLSearchParams({latitude:place.latitude,longitude:place.longitude,
  hourly:'cloud_cover,is_day',timezone:'auto',forecast_hours:36})
 request(panel,'https://api.open-meteo.com/v1/forecast?'+params,({hourly,timezone})=>{
  panel.append(element('h3',place.name),element('p','Nuvens nas próximas horas de noite · '+timezone+' · quanto menor, mais limpo o céu.'))
  let count=0
  hourly.time.forEach((time,i)=>{
   if(hourly.is_day[i]!==0||hourly.cloud_cover[i]==null||count>=12)return
   const value=hourly.cloud_cover[i]+'%'
   const line=row(time.slice(5,10).split('-').reverse().join('/')+'　'+time.slice(11),value)
   line.style.setProperty('--cloud',value)
   panel.append(line)
   count++
  })
  if(!count)panel.append(element('p','Sem horas noturnas com previsão nas próximas 36 horas.'))
  panel.append(element('p',''),link('https://open-meteo.com/','Dados meteorológicos por Open-Meteo'))
 })
}
function city(){
 const q=$('#city input').value.trim()
 if(!q)return
 active.get($('#forecast'))?.abort()
 active.delete($('#forecast'))
 $('#forecast').replaceChildren()
 request($('#places'),'https://geocoding-api.open-meteo.com/v1/search?count=5&language=pt&name='+encodeURIComponent(q),({results})=>{
  if(!results?.length){$('#places').textContent='Cidade não encontrada.';return}
  for(const place of results)$('#places').append(element('button',[place.name,place.admin1,place.country].filter(Boolean).join(', '),()=>forecast(place)))
  forecast(results[0])
 })
}
$('#city').onsubmit=e=>{e.preventDefault();city()}
$('#search').onsubmit=e=>{e.preventDefault();images()}
function route(){
 const id=['stars','images','weather'].includes(location.hash.slice(1))?location.hash.slice(1):'atlas'
 for(const section of document.querySelectorAll('section'))section.hidden=section.id!==id
 for(const a of document.querySelectorAll('nav a'))a.toggleAttribute('aria-current',a.hash==='#'+id)
 if(id==='stars'&&!catalog.length)stars()
 if(id==='images')images()
 if(id==='weather')city()
 window.scrollTo(0,0)
}
window.onhashchange=route
route()
