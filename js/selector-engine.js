(function(root){
const D=typeof module!=='undefined'?require('./data.js'):root.BeautyData;
function options(step,answers){const q=D.questions[step];return q.byCategory?q.byCategory[answers[0]||'any']:q.options;}
function recommend(a){
 if(!Array.isArray(a)||a.length!==6||a.some((x,i)=>!options(i,a)?.some(o=>o.id===x)))throw Error('Неполные или некорректные ответы');
 const [cat,goal,style,freq,priority,when]=a;
 const direction=cat==='any'?(goal==='any'?null:goal):cat;
 const direct=D.rules[cat]?.[goal];
 const pool=D.services.filter(s=>!s.addon&&(!direction||s.cat===direction));
 const ranked=pool.map(s=>{let score=0;if(s.id===direct)score+=100;
 if(cat!=='any'&&s.tags.includes(goal))score+=12;
 if(s.tags.includes(style))score+=8;
 if(priority==='price')score+=Math.max(0,8-s.price/400);
 if(priority==='time')score+=Math.max(0,8-s.time/15);
 if(priority==='natural'&&s.tags.includes('natural'))score+=8;
 if(priority==='complex'&&s.tags.includes('complex'))score+=8;
 if(freq==='regular'&&s.tags.includes('simple'))score+=2;
 if(freq==='monthly'&&s.tags.includes('complex'))score+=2;
 if(freq==='needed'&&s.tags.includes('simple'))score+=2;
 // Timing is a booking preference, not an assertion of available slots.
 return {s,score};}).sort((x,y)=>y.score-x.score||D.services.indexOf(x.s)-D.services.indexOf(y.s));
 const primary=ranked[0].s;const alternative=!direct&&ranked.length>1?ranked[1].s:null;
 const why=direct?`Вы выбрали «${options(1,a).find(o=>o.id===goal).label.toLowerCase()}». Эта услуга соответствует выбранной цели.`:`Рекомендации основаны на выбранном направлении, предпочтительном эффекте и приоритете: ${options(4,a).find(o=>o.id===priority).label.toLowerCase()}.`;
 return {primary,alternative,why,when,style,freq,priority};
}
const api={options,recommend};if(typeof module!=='undefined')module.exports=api;else root.BeautySelector=api;
})(typeof globalThis!=='undefined'?globalThis:this);
