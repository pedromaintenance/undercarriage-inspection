import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const browser = await chromium.launch({headless:true});
const failures = [];
let checked = 0;
const url = pathToFileURL(resolve('index.html')).href;
const viewports = [{width:1536,height:960},{width:1024,height:768},{width:390,height:844}];
const langs = ['pt-BR','en-CA','fr-CA'];
try {
  for(const viewport of viewports) {
    const page = await browser.newPage({viewport});
    page.on('pageerror',e=>failures.push({viewport,problem:e.message}));
    for(const lang of langs) {
      await page.goto(url+'?lang='+lang);
      await page.waitForSelector('.pm-stage');
      await page.evaluate(()=>document.fonts.ready);
      const counts = await page.evaluate(()=>D.m.map((_,i)=>deck(i).length));
      for(let lesson=0;lesson<counts.length;lesson++) {
        for(let slide=0;slide<counts[lesson];slide++) {
          const issue=await page.evaluate(async ({lesson,slide})=>{
            activeLesson=lesson;activeSlide=slide;drawLesson();
            const stage=document.querySelector('.pm-stage');
            const canvas=stage.querySelector('.pm-slide');
            const settle=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            const check=()=>{
              const problems=[];
              const rect=e=>e.getBoundingClientRect();
              const ordered=(els,label)=>{
                for(let i=1;i<els.length;i++){
                  if(rect(els[i-1]).bottom>rect(els[i]).top+2)problems.push(label+' overlap '+i);
                }
              };
              ordered([...canvas.children],'canvas rows');
              const content=canvas.querySelector('.pm-slide-content');
              ordered([...content.children],'content rows');
              for(const visual of canvas.querySelectorAll('.pm-slide-visual>div,.pm-cover-art>div')){
                ordered([...visual.children],'graphic/caption');
              }
              const stageRect=rect(stage),canvasRect=rect(canvas);
              if(canvasRect.left<stageRect.left-2||canvasRect.right>stageRect.right+2||canvasRect.bottom>stageRect.bottom+2)problems.push('canvas outside stage');
              if(canvas.scrollWidth>canvas.clientWidth+3)problems.push('canvas horizontal overflow');
              for(const el of canvas.querySelectorAll('.visual-caption,.pm-conclusion,.pm-slide-bottom,.pm-point,.pm-step,.pm-component-block,.pm-reading-part,.pm-answer')){
                const r=rect(el);
                if(r.left<stageRect.left-2||r.right>stageRect.right+2||r.bottom>stageRect.bottom+2)problems.push('element outside stage: '+el.className);
              }
              return problems;
            };
            await settle();
            let errors=check();
            const answer=canvas.querySelector('.pm-answer');
            if(answer){answer.open=true;await settle();errors=errors.concat(check().map(e=>'expanded answer: '+e));}
            return errors;
          },{lesson,slide});
          checked++;
          if(issue.length)failures.push({lang,viewport,lesson:lesson+1,slide:slide+1,issue});
        }
      }
    }
    await page.close();
  }
  // Exercise the actual fullscreen entry path on the reported slide.
  const page=await browser.newPage({viewport:viewports[0]});
  await page.goto(url+'?lang=pt-BR');
  await page.evaluate(()=>{activeLesson=0;activeSlide=1;drawLesson()});
  await page.locator('#slideFull').click();
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const full=await page.evaluate(()=>{
    const player=document.querySelector('#lessonPlayer'),stage=player.querySelector('.pm-stage');
    const caption=player.querySelector('.visual-caption').getBoundingClientRect();
    const conclusion=player.querySelector('.pm-conclusion').getBoundingClientRect();
    return {entered:document.fullscreenElement===player,overlap:caption.bottom>conclusion.top+2,overflow:player.scrollWidth>player.clientWidth+3,stageHeight:stage.getBoundingClientRect().height};
  });
  if(!full.entered||full.overlap||full.overflow)failures.push({fullscreen:full});
  await page.close();
  console.log(JSON.stringify({checked,fullscreen:full,failures:failures.slice(0,50),failureCount:failures.length},null,2));
  if(failures.length)process.exitCode=1;
}finally{await browser.close()}
