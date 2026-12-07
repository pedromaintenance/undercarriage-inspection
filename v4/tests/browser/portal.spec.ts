import {test,expect} from '@playwright/test'
for(const lang of ['pt-BR','en-CA','fr-CA']){
test('deck layout '+lang,async({page})=>{
 await page.setViewportSize({width:1536,height:960})
 await page.goto('/?lang='+lang+'#/lessons')
 await expect(page.locator('.deck-reveal .slides section.present')).toBeVisible()
 for(let lesson=0;lesson<20;lesson++){
  await page.getByTestId('lesson-'+lesson).click()
  const select=page.locator('.deck-toolbar select')
  await expect(select).toBeVisible()
  const n=await select.locator('option').count()
  for(let i=0;i<n;i++){
   await select.selectOption(String(i))
   const active=page.locator('.deck-reveal .slides section.present')
   await expect(active).toBeVisible()
   await expect.poll(()=>active.locator('.deck-inner').evaluate(el=>el.getAttribute('data-fit'))).not.toBeNull()
   const geometry=await active.evaluate(el=>{const region=el.querySelector('.deck-body')!.getBoundingClientRect(),inner=el.querySelector('.deck-inner')!.getBoundingClientRect();return inner.bottom<=region.bottom+2&&inner.right<=region.right+2})
   expect(geometry,'slide '+lesson+'/'+i).toBeTruthy()
  }
 }
})
}
test('quiz and mobile reading',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/?lang=pt-BR#/tests')
 await expect(page.locator('.question-nav button')).toHaveCount(10)
 await page.locator('.option input').first().check()
 await expect(page.locator('.question-nav button').first()).toHaveClass(/answered/)
 await page.goto('/?lang=pt-BR#/lessons')
 await expect(page.locator('.reading-slide')).toBeVisible()
 await page.getByRole('button',{name:'Apresentação',exact:true}).click()
 await expect(page.locator('.deck-reveal')).toBeVisible()
})

for(const lang of ['pt-BR','en-CA','fr-CA']) {
 test('engineering labs '+lang,async({page})=>{
  await page.setViewportSize({width:1280,height:800});await page.goto('/?lang='+lang+'#/labs')
  for(const id of ['pressure','traction','pitch','forecast','acceleration','dimension','planning','cost','reactions','uncertainty','elastic','replacement']){
   await page.getByTestId('lab-'+id).click()
   await expect(page.locator('.engineering-chart svg').first()).toBeVisible()
   await expect(page.locator('.math-formula .katex').first()).toBeVisible()
   await expect(page.getByTestId('metric-0')).not.toContainText('NaN')
  }
  await page.getByTestId('lab-pressure').click()
  await page.getByTestId('input-area').fill('10')
  await expect(page.getByTestId('metric-0')).toContainText(/80[,.]00/)
  await page.getByTestId('input-area').fill('0')
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page.locator('.engineering-chart')).toHaveCount(0)
  await page.getByTestId('input-area').fill('5')
  await expect(page.getByTestId('metric-0')).toContainText(/160[,.]00/)
  await page.setViewportSize({width:390,height:844})
  await expect.poll(()=>page.evaluate(()=>({overflow:document.documentElement.scrollWidth-window.innerWidth,offenders:[...document.querySelectorAll('main,aside,.shell,.lab-workbench,.lab-nav,.lab-layout,.math-formula')].filter(e=>e.getBoundingClientRect().right>window.innerWidth+2).map(e=>e.className)}))).toEqual({overflow:0,offenders:[]})
 })
}

test('component curriculum and full mock exam',async({page})=>{await page.goto('/?lang=pt-BR#/lessons?lesson=12');await expect(page.getByTestId('lesson-12')).toHaveClass(/active/);await expect(page.locator('.deck-toolbar select option')).toHaveCount(9);await page.goto('/?lang=pt-BR#/tests?topic=12');await expect(page.locator('.question-nav button')).toHaveCount(6);await page.locator('main select').first().selectOption('100');await expect(page.locator('.question-nav button')).toHaveCount(24);await page.locator('main select').first().selectOption('101');await expect(page.locator('.question-nav button')).toHaveCount(24)})

test('interactive mechanical atlas and visual exercise',async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto('/?lang=pt-BR#/atlas')
 await expect(page.getByTestId('mechanical-viewport')).toHaveAttribute('data-status','ready',{timeout:20000})
 for(const id of ['joint','sprocket','roller','recoil','bogie','pad']){
  await page.getByTestId('model-'+id).click()
  await expect(page.getByTestId('mechanical-viewport')).toHaveAttribute('data-status','ready',{timeout:20000})
  await expect(page.getByTestId('mechanical-viewport').locator('canvas')).toBeVisible()
  const p=page.locator('[data-testid^="part-"]').first();await p.click();await expect(page.getByTestId('part-detail')).toBeVisible()
  await expect(page.getByTestId('explode')).toBeEnabled();await page.getByTestId('explode').fill('0.65');await expect(page.getByTestId('explode')).toHaveValue('0.65')
  await page.getByTestId('mechanical-viewport').screenshot({path:'test-results/atlas-'+id+'.png'})
 }
 await page.getByTestId('model-joint').click();await page.getByTestId('visual-quiz').click();await page.getByTestId('part-pin').click();await expect(page.getByTestId('visual-result')).toContainText('Revise');await page.getByTestId('part-bush').click();await expect(page.getByTestId('visual-result')).toHaveText('Correto.')
 await page.setViewportSize({width:390,height:844});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy()
})
test('atlas fallback without WebGL',async({page})=>{
 await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type:string,...args:any[]){if(type==='webgl2'||type==='webgl'||type==='experimental-webgl')return null;return (original as any).call(this,type,...args)} as typeof original})
 await page.goto('/?lang=fr-CA#/atlas');await expect(page.getByTestId('mechanical-viewport')).toHaveAttribute('data-status','unavailable');await expect(page.getByTestId('part-pin')).toBeVisible();await page.getByTestId('part-pin').click();await expect(page.getByTestId('part-detail')).toBeVisible()
})

test('deep link from new component lesson to atlas',async({page})=>{await page.goto('/?lang=pt-BR#/lessons?lesson=15');await expect(page.getByTestId('lesson-15')).toHaveClass(/active/);await page.getByRole('link',{name:'Explorar modelo 3D'}).click();await expect(page.getByTestId('model-pad')).toHaveClass(/active/);await expect(page.getByTestId('mechanical-viewport')).toHaveAttribute('data-status','ready',{timeout:20000})})

for(const lang of ['pt-BR','en-CA','fr-CA'])test('diagnosis matrix and sequential case '+lang,async({page})=>{await page.goto('/?lang='+lang+'#/diagnosis');await expect(page.getByTestId('mode-flat')).toBeVisible();await page.getByTestId('mode-pin').click();await expect(page.locator('.diagnosis-field')).toHaveCount(5);await page.getByTestId('mode-search').fill('zzzzzz');await expect(page.getByTestId('mode-pin')).toHaveCount(0);await page.getByTestId('mode-search').fill('');await page.locator('.diagnosis-studio .actions button').nth(1).click();await page.getByTestId('decision-1').click();await expect(page.getByTestId('case-next')).toBeDisabled();await page.getByTestId('decision-0').click();await page.getByTestId('case-next').click();await page.getByTestId('decision-0').click();await page.getByTestId('case-next').click();await expect(page.getByTestId('case-complete')).toBeVisible();await page.setViewportSize({width:390,height:844});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy()})

test('field record persistence, trend and offline reload',async({page,context})=>{
 await page.goto('/?lang=pt-BR#/field')
 await expect(page.getByTestId('save-inspection')).toBeEnabled()
 async function inspection(meter:string){for(const [k,v] of Object.entries({asset:'DEMO-01',model:'Training',serial:'DEMO-S',arrangement:'A',meter,inspector:'Student',document:'Training ref'}))await page.getByTestId('field-'+k).fill(v);await page.getByTestId('save-inspection').click();await expect(page.getByTestId('field-report')).toContainText(meter==='1000'?'1.000 h':'1.100 h');await expect(page.getByTestId('save-reading')).toBeEnabled()}
 async function reading(value:string,hours:string){for(const [k,v] of Object.entries({component:'Elo',position:'01',instance:'cycle-1',measure:'Altura',method:'Paquímetro datum A',reference:'Training rev 1',value,hours}))await page.getByTestId('reading-'+k).fill(v);await page.getByTestId('save-reading').click();await expect(page.getByTestId('reading-value')).toHaveValue('')}
 await inspection('1000');await reading('100','500');await inspection('1100');await reading('98','600');await expect(page.getByTestId('field-rate')).toContainText(/-2\s*mm\/100 h/)
 const dl=page.waitForEvent('download');await page.getByTestId('export-field').click();expect((await dl).suggestedFilename()).toBe('tracklab-inspection.csv')
 await page.reload();await expect(page.getByTestId('field-report')).toContainText('DEMO-01');await expect(page.getByTestId('field-rate')).toContainText(/-2\s*mm\/100 h/)
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBeTruthy()
 await context.setOffline(true);await page.reload();await expect(page.getByTestId('field-report')).toContainText('DEMO-01');await expect(page.getByTestId('field-rate')).toContainText(/-2\s*mm\/100 h/);await context.setOffline(false)
 await page.setViewportSize({width:390,height:844});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy()
})

for(const lang of ['pt-BR','en-CA','fr-CA'])test('applied exercises '+lang,async({page})=>{
 await page.goto('/?lang='+lang+'#/practice')
 await expect(page.getByTestId('practice-grade')).toBeDisabled()
 await page.getByTestId('practice-number').fill('149')
 await page.getByTestId('practice-grade').click()
 await expect(page.getByTestId('practice-result')).toHaveAttribute('data-correct','false')
 await page.getByTestId('practice-select').selectOption('n3')
 await page.getByTestId('practice-number').fill('0,8');await page.getByTestId('practice-grade').click();await expect(page.getByTestId('practice-result')).toHaveAttribute('data-correct','true')
 await page.getByTestId('practice-match').click()
 for(let i=0;i<4;i++)await page.getByTestId('match-'+i).selectOption(String(i))
 await page.getByTestId('practice-grade').click();await expect(page.getByTestId('practice-result')).toHaveAttribute('data-correct','true')
 await page.getByTestId('practice-order').click()
 for(let i=0;i<4;i++){const row=page.getByTestId('order-item-'+i);for(let j=0;j<4;j++){if(await row.locator('button').first().isDisabled())break;const indices=await page.locator('.practice-step').evaluateAll(es=>es.map(e=>e.getAttribute('data-testid')));if(indices[i]==='order-item-'+i)break;await row.locator('button').first().click()}}
 await page.getByTestId('practice-grade').click();await expect(page.getByTestId('practice-result')).toHaveAttribute('data-correct','true')
 await page.setViewportSize({width:390,height:844});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy()
})

test('practice history persists and dashboard shows coverage',async({page})=>{
 await page.goto('/?lang=pt-BR#/practice')
 await page.getByTestId('practice-number').fill('150');await page.getByTestId('practice-grade').click();await expect(page.getByTestId('practice-result')).toHaveAttribute('data-correct','true')
 await page.reload();await expect(page.locator('main')).toContainText('1 / 64')
 await page.goto('/?lang=pt-BR#/');await expect(page.getByTestId('learning-attempted')).toHaveText('1 / 300')
 await page.setViewportSize({width:390,height:844});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy()
})

test('qualitative motion studio controls and mobile layout',async({page})=>{
 await page.goto('/?lang=pt-BR#/lessons?lesson=12')
 await expect(page.getByTestId('motion-lab')).toBeVisible()
 await page.getByTestId('motion-condition').click();await expect(page.getByTestId('motion-condition')).toHaveAttribute('aria-pressed','true')
 await page.getByTestId('motion-phase').fill('50');await expect(page.getByTestId('motion-phase')).toHaveValue('50')
 await page.getByTestId('motion-reaction').click();await page.getByTestId('motion-phase').fill('25');await expect(page.getByTestId('motion-lab')).toContainText('A: 180 kN');await expect(page.getByTestId('motion-lab')).toContainText('B: 60 kN')
 await page.getByTestId('motion-play').click();await expect(page.getByTestId('motion-play')).toHaveAttribute('aria-pressed','true');await page.getByTestId('motion-reset').click();await expect(page.getByTestId('motion-phase')).toHaveValue('0')
 await page.getByTestId('motion-abrasion').click();await expect(page.getByTestId('motion-lab')).toContainText('três corpos')
 await page.setViewportSize({width:390,height:844});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy()
})

for(const lang of ['pt-BR','en-CA','fr-CA'])test('beta fullscreen and keyboard '+lang,async({page})=>{
 await page.setViewportSize({width:1366,height:768});await page.goto('/?lang='+lang+'#/lessons?lesson=18')
 await page.keyboard.press('Tab');await expect(page.locator('.skip-link')).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('main')).toBeFocused()
 await page.locator('.deck-toolbar select').selectOption('1')
 const stage=page.locator('.deck-reveal');await stage.focus();await page.keyboard.press('ArrowRight');await expect(page.getByTestId('slide-index')).toContainText('3 /')
 await page.getByTestId('deck-fullscreen').click();await expect.poll(()=>page.evaluate(()=>!!document.fullscreenElement)).toBeTruthy()
 const active=page.locator('.deck-reveal .slides section.present');await expect(active).toBeVisible()
 const select=page.locator('.deck-toolbar select');const n=await select.locator('option').count()
 await expect(page.locator('.deck-toolbar').first()).toBeHidden()
 await expect(select).toBeHidden()
 const prev=page.getByTestId('fullscreen-prev'),next=page.getByTestId('fullscreen-next')
 while(await prev.isEnabled())await prev.click()
 for(let i=0;i<n;i++){if(i>0)await next.click();await expect.poll(()=>active.locator('.deck-inner').getAttribute('data-fit')).not.toBeNull();await expect.poll(()=>active.evaluate(e=>{const box=(s:string)=>e.querySelector(s)!.getBoundingClientRect();const h=box('.deck-heading'),r=box('.deck-body'),c=box('.deck-inner'),f=box('.deck-bottom');return h.bottom<=r.top+2&&c.bottom<=r.bottom+2&&c.right<=r.right+2&&r.bottom<=f.top+2})).toBeTruthy()}
 await expect(page.locator('.deck-reveal')).toHaveCSS('background-color','rgb(11, 15, 20)')
 await expect(next).toBeDisabled();for(let i=n-1;i>4;i--)await prev.click();await expect.poll(()=>active.locator('.deck-inner').getAttribute('data-fit')).not.toBeNull()
 await page.locator('.deck-reveal').screenshot({path:'test-results/fullscreen-'+lang+'.png'})
 await page.getByTestId('fullscreen-exit').click();await expect.poll(()=>page.evaluate(()=>!!document.fullscreenElement)).toBeFalsy()
 await page.setViewportSize({width:390,height:844});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy()
})

test('beta 2 field backup merge and atomic conflict rejection',async({page})=>{
 await page.goto('/?lang=pt-BR#/field')
 await expect(page.getByTestId('save-inspection')).toBeEnabled()
 const inspection={id:'beta2-i',asset:'BETA2-DEMO',model:'Training',serial:'S01',arrangement:'A',date:'2026-12-07',meter:1000,inspector:'Student',document:'Training only',checks:{retention:'unchecked',structure:'unchecked',fasteners:'unchecked',rolling:'unchecked',guides:'unchecked',leakage:'unchecked'},disposition:'review',notes:''}
 const reading={id:'beta2-r',inspectionId:inspection.id,asset:inspection.asset,serial:inspection.serial,arrangement:inspection.arrangement,component:'Elo',side:'L',position:'01',instance:'cycle1',measure:'Altura',method:'Datum A',reference:'Training only',unit:'mm',value:100,hours:500,date:inspection.date,notes:'',condition:'observed'}
 const backup={schema:1,inspections:[inspection],readings:[reading]}
 const input=page.locator('input[type=file]')
 const upload=async(data:unknown)=>input.setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})
 await upload(backup);await expect(page.getByRole('status').filter({hasText:'Backup incorporado'})).toBeVisible()
 await expect(page.locator('.field-page .stats strong').nth(0)).toHaveText('1')
 await expect(page.locator('.field-page .stats strong').nth(1)).toHaveText('1')
 await upload(backup);await expect(page.getByRole('status').filter({hasText:'Backup incorporado'})).toBeVisible()
 await expect(page.locator('.field-page .stats strong').nth(1)).toHaveText('1')
 // New inspection is inserted before the conflicting reading; transaction must roll it back.
 await upload({schema:1,inspections:[inspection,{...inspection,id:'beta2-new',asset:'NEW'}],readings:[{...reading,value:99}]})
 await expect(page.getByRole('alert')).toBeVisible()
 await page.reload()
 await expect(page.locator('.field-page .stats strong').nth(0)).toHaveText('1')
 await expect(page.locator('.field-page .stats strong').nth(1)).toHaveText('1')
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'JSON — Backup'}).click()
 expect((await download).suggestedFilename()).toBe('tracklab-field-v1.json')
})
test('beta 2 offline lazy routes and multilingual navigation',async({page,context})=>{
 await page.goto('/?lang=pt-BR#/')
 await page.evaluate(async()=>{await navigator.serviceWorker.ready})
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller),{timeout:30000}).toBeTruthy()
 await expect(page.locator('.offline-status')).toContainText('Cache offline preparado')
 await context.setOffline(true)
 for(const [route,selector] of [['/lessons','.deck-reveal'],['/labs','.lab-workbench'],['/diagnosis','.diagnosis-studio'],['/atlas','[data-testid=mechanical-viewport]'],['/library','.glossary'],['/practice','[data-testid=practice-select]'],['/field','[data-testid=save-inspection]']]){
  await page.goto('/?lang=fr-CA#'+route)
  await expect(page.locator(selector).first()).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang','fr-CA')
 }
 await context.setOffline(false)
})

for(const lang of ['pt-BR','en-CA','fr-CA'])test('rc1 mobile reading all lessons '+lang,async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/?lang='+lang+'#/lessons')
 for(let lesson=0;lesson<20;lesson++){
  await page.getByTestId('mobile-lesson').selectOption(String(lesson))
  await expect(page.locator('.reading-slide')).toBeVisible()
  const select=page.locator('.deck-toolbar select')
  const n=await select.locator('option').count()
  for(const i of [0,Math.floor(n/2),n-1]){
   await select.selectOption(String(i))
   await expect(page.locator('.reading-slide h2')).toBeVisible()
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy()
   if(lang==='pt-BR'&&i===Math.floor(n/2))await page.locator('.reading-slide').screenshot({path:'test-results/mobile-content-'+lesson+'.png'})
  }
  if(lang==='pt-BR')await page.locator('.reading-slide').screenshot({path:'test-results/mobile-lesson-'+lesson+'.png'})
 }
})
test('rc1 invalid locale falls back safely',async({page})=>{
 await page.goto('/?lang=constructor#/')
 await expect(page.locator('html')).toHaveAttribute('lang','pt-BR')
 await expect(page.locator('main h1')).toBeVisible()
})
