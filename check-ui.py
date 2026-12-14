from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
base=sys.argv[1] if len(sys.argv)>1 else Path.cwd().as_uri()+'/'
with sync_playwright() as p:
 b=p.chromium.launch(channel='msedge',headless=True)
 for width in (1440,390,320):
  t=b.new_page(viewport={'width':width,'height':890})
  t.set_default_timeout(5000)
  errs=[]
  t.on('pageerror',lambda e:errs.append(str(e)))
  def visit(target):
   res=t.goto(base+target,wait_until="load",timeout=45000)
   assert not res or res.ok,res.status
   assert not errs,errs
   assert t.evaluate("document.documentElement.scrollWidth<=window.innerWidth"),target
   print(width,target,t.title(),flush=True)
  visit("index.html")
  assert t.locator('#rows tr').count()==t.evaluate('models.length')
  t.locator('#latestOnly').check()
  assert t.locator('#rows tr').count()==t.evaluate('models.filter(m=>m.latest).length')
  t.locator('#latestOnly').uncheck()
  t.fill('#model-search','GLM')
  assert t.locator('#rows tr').count()>=1
  t.locator('#rows a[href="#loop"]').first.click()
  t.wait_for_selector('#loop[open]')
  t.click('#clear')
  t.locator('#choices input').nth(0).check()
  t.locator('#choices input').nth(2).check()
  t.reload()
  assert t.locator('#compare-table thead th').count()==3
  t.select_option('#vendors',label='OpenAI')
  assert t.locator('#timeline li').count()>=3
  visit('research.html')
  assert t.locator('#research-rows tr').count()==t.evaluate('issues[0].items.length')
  t.select_option('#issues','2026-12-06')
  t.wait_for_selector('#research-rows tr:nth-child(6)')
  t.click('#overall-tab')
  t.wait_for_selector('#overall-tab[aria-current=location]')
  t.fill('#find','DFlash')
  assert t.locator('#research-rows tr').count()>=1
  t.click('a[href="#overall-tech-dflash"]')
  t.wait_for_selector('#overall-tech-dflash[open]')
  t.click('#back')
  t.wait_for_url('**#overall')
  t.reload()
  assert t.locator('#research-rows tr').count()==t.evaluate('entries.length')
  t.click('#annual-tab')
  t.wait_for_selector('#year:visible')
  t.click('#research-rows a')
  t.reload()
  assert t.locator('details[open]').count()==1
  assert t.locator('#research-rows tr').count()==t.evaluate('entries.filter(e=>e.item.date.startsWith(state.year)).length')
  visit('trends.html')
  assert t.locator('#roadmap article').count()==8
  assert t.locator('#signals progress').count()>0
  t.close()
 b.close()
print("UI checks passed")
