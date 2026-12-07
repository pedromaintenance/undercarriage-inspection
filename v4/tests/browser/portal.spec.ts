import {test,expect} from '@playwright/test'
for(const lang of ['pt-BR','en-CA','fr-CA']){
test('deck layout '+lang,async({page})=>{
 await page.setViewportSize({width:1536,height:960})
 await page.goto('/?lang='+lang+'#/lessons')
 await expect(page.locator('.deck-reveal .slides section.present')).toBeVisible()
 for(let lesson=0;lesson<8;lesson++){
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
