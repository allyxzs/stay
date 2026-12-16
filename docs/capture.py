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
