import {test,expect} from '@playwright/test'
for(const lang of ['pt-BR','en-CA','fr-CA']){
test('deck layout '+lang,async({page})=>{
 await page.setViewportSize({width:1536,height:960})
 await page.goto('/?lang='+lang+'#/lessons')
 await expect(page.locator('.deck-reveal .slides section.present')).toBeVisible()
 for(let lesson=0;lesson<13;lesson++){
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
 await page.getByRole('button',{name:'Leitura',exact:true}).click()
 await expect(page.locator('.reading-slide')).toBeVisible()
})

for(const lang of ['pt-BR','en-CA','fr-CA']) {
 test('engineering labs '+lang,async({page})=>{
  await page.setViewportSize({width:1280,height:800});await page.goto('/?lang='+lang+'#/labs')
  for(const id of ['pressure','traction','pitch','forecast','acceleration','dimension','planning','cost']){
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

test('component curriculum and full mock exam',async({page})=>{await page.goto('/?lang=pt-BR#/lessons?lesson=12');await expect(page.getByTestId('lesson-12')).toHaveClass(/active/);await expect(page.locator('.deck-toolbar select option')).toHaveCount(7);await page.goto('/?lang=pt-BR#/tests?topic=12');await expect(page.locator('.question-nav button')).toHaveCount(6);await page.locator('main select').first().selectOption('100');await expect(page.locator('.question-nav button')).toHaveCount(24);await page.locator('main select').first().selectOption('101');await expect(page.locator('.question-nav button')).toHaveCount(24)})
