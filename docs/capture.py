from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image
import io
with sync_playwright() as lib:
 b=lib.chromium.launch()
 p=b.new_page(viewport={'width':1280,'height':850})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.abort())
 p.goto('http://127.0.0.1:8123')
 def frame():
  p.wait_for_timeout(450)
  return Image.open(io.BytesIO(p.screenshot()))
 f=frame()
 f.save('docs/atlas.jpg',quality=87)
 def gif(frames,name):
  fs=[im.resize((600,398)).quantize(96) for im in frames]
  fs[0].save('docs/'+name+'.gif',save_all=True,append_images=fs[1:],duration=1300,loop=0)
 frames=[f]
 for i in range(3):
  p.keyboard.press('ArrowLeft')
  frames.append(frame())
 gif(frames,'planetas')
 p.click('#more')
 frames=[frames[-1],frame()]
 p.click('#close')
 p.click('#next')
 p.click('#more')
 frames.append(frame())
 gif(frames,'dados')
 p.click('#body button')
 p.wait_for_selector('#gallery button')
 assert p.input_value('#search input')=='Mars'
 p.click('a[href="#stars"]')
 p.fill('#filter','Cru')
 assert 'Crux' in p.inner_text('#detail')
 p.click('a[href="#weather"]')
 p.wait_for_selector('#places button')
 p.set_viewport_size({'width':390,'height':844})
 p.click('a[href="#atlas"]')
 p.click('#rail button:nth-child(6)')
 frame().save('docs/mobile.jpg',quality=85)
 for a in ['atlas','stars','weather','images']:
  p.click('nav a[href="#'+a+'"]')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),a
 assert not errors, errors
 print('OK')
 # Fixtures isolam a interface de limites de requisições e indisponibilidades.
 p.route('https://images-api.nasa.gov/**',lambda r:r.fulfill(json={
  'collection':{'items':[{'data':[{'title':'Teste Cassini','nasa_id':'test'}],
  'links':[{'rel':'preview','href':'https://example.org/test.jpg'}]}]}}))
 p.click('#search button')
 p.click('#gallery button:has-text("Teste Cassini")')
 assert 'Teste Cassini' in p.inner_text('dialog')
 p.click('#close')
 p.route('https://geocoding-api.open-meteo.com/**',lambda r:r.fulfill(json={
  'results':[{'name':'Natal','latitude':-5.79,'longitude':-35.21}]}))
 p.route('https://api.open-meteo.com/**',lambda r:r.fulfill(json={
  'timezone':'America/Fortaleza','hourly':{'time':['2026-12-16T12:00','2026-12-16T22:00'],
  'cloud_cover':[90,14],'is_day':[1,0]}}))
 p.click('a[href="#weather"]')
 p.wait_for_selector('#forecast .row')
 assert '14%' in p.inner_text('#forecast') and '90%' not in p.inner_text('#forecast')
 assert not errors, errors

 # Galeria editorial em uma página limpa. Manter os arquivos anteriores
 # se um serviço externo estiver temporariamente indisponível.
 p=b.new_page(viewport={'width':1440,'height':960}, reduced_motion='reduce')
 p.set_default_timeout(18000)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://127.0.0.1:8123')
 def visit(section):
  p.click(f'nav a[href="#{section}"]')
  p.wait_for_selector('#'+section)
  p.mouse.move(0,0)
 def take(name):
  p.evaluate('window.scrollTo(0,0)')
  shot=frame().convert('RGB')
  shot.save(f'docs/{name}.jpg',quality=91,optimize=True)
  return shot
 def animate(name,shots,width=864):
  frames=[s.resize((width,round(width*s.height/s.width)),Image.Resampling.LANCZOS).quantize(192) for s in shots]
  frames[0].save(f'docs/{name}.gif',save_all=True,append_images=frames[1:],
                 loop=0,duration=1850,optimize=True)
 def select_star(code):
  p.fill('#filter',code)
  p.click(f'#list [data-id="{code}"]')
  p.locator('#filter').blur()
  p.mouse.move(0,0)
  p.wait_for_function("""() => {
    const art=document.querySelector('#detail img')
    return art && art.complete && art.naturalWidth>0
  }""")
 def constellation_tour():
  visit('stars')
  p.wait_for_selector('#detail img')
  shots=[]
  for code,name in [('Ori','orion'),('Cru','crux'),('Sco','scorpius'),('Cyg','cygnus')]:
   select_star(code)
   shots.append(take(name))
  animate('constelacoes',shots)
  p.set_viewport_size({'width':390,'height':844})
  select_star('Cru')
  take('crux-mobile')
  p.set_viewport_size({'width':1440,'height':960})
 def nasa_tour():
  visit('images')
  shots=[]
  for query,name in [('Saturn','saturn-nasa'),('Orion Nebula','nebula')]:
   if query!='Saturn':
    p.fill('#search input',query)
    p.click('#search button')
   p.mouse.move(0,0)
   p.wait_for_function("""() => {
     const images=[...document.querySelectorAll('#gallery img')]
     return images.length>=3 && images.slice(0,3).every(i=>i.complete && i.naturalWidth)
   }""")
   shots.append(take(name))
   p.click('#gallery button:has(img)')
   p.mouse.move(0,0)
   p.wait_for_function("() => document.querySelector('dialog img')?.naturalWidth>0")
   shots.append(take(name+'-detalhe'))
   p.keyboard.press('Escape')
  animate('acervo',shots)
 def weather_tour():
  # Exemplos fixos para não apresentar uma previsão antiga como atual.
  cities={'Natal':(-5.79,-35.21,'RN'),'Recife':(-8.05,-34.88,'PE')}
  def locations(route):
   from urllib.parse import parse_qs,urlsplit
   name=parse_qs(urlsplit(route.request.url).query)['name'][0]
   lat,lon,state=cities[name]
   route.fulfill(json={'results':[dict(name=name,latitude=lat,longitude=lon,
                                      admin1=state,country='Brasil')]})
  def night(route):
   values=[63,45,23,16,9,12,21,37] if '-5.79' in route.request.url else [12,18,26,39,54,71,82,90]
   route.fulfill(json={'timezone':'Exemplo · horário local','hourly':{
    'time':[f'2026-12-16T{h}:00' for h in range(16,24)],
    'cloud_cover':values,'is_day':[1,1,0,0,0,0,0,0]}})
  p.route('https://geocoding-api.open-meteo.com/**',locations)
  p.route('https://api.open-meteo.com/**',night)
  p.locator('#city input').evaluate("(e)=>e.value='Natal'")
  visit('weather')
  shots=[]
  for city in cities:
   if city!='Natal':
    p.fill('#city input',city)
    p.click('#city button')
   p.wait_for_selector(f'#forecast h3:text-is("{city}")')
   p.mouse.move(0,0)
   shots.append(take(city.lower()))
  animate('noite',shots)
  p.set_viewport_size({'width':390,'height':844})
  take('ceu-mobile')
 for tour,asset in [(constellation_tour,'constelacoes'),(nasa_tour,'acervo'),(weather_tour,'noite')]:
  p.set_viewport_size({'width':1440,'height':960})
  try:
   tour()
  except Exception as exc:
   if not Path(f'docs/{asset}.gif').exists():
    raise
   print(f'::warning::Captura {asset} preservada. {exc}')
   if p.locator('dialog[open]').count():
    p.keyboard.press('Escape')
 assert not errors,errors
