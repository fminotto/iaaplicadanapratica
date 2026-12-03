// Reel 12 — A IA faz seu trabalho? Faça o teste (nova versão do 05: o teste no lugar da opinião).
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta}=window.__engine;
const TOTAL=32;
const tasks=[['Resumo de reunião',0],['Relatório mensal',1],['Negociar com cliente',2],['1º rascunho de e-mail',0],['Apresentação',1],['Decidir prioridades',2]];
const cols=[['A IA FAZ',C.lime],['A IA AJUDA',C.blue],['SÓ VOCÊ',C.orange]];
window.render=function(t){let h='';
 if(t<2.6){h+=title(t,0,2.6,'A IA faz o<br>seu trabalho?<br><span class="hl">Faça o teste.</span>',380,112);
  const s=Math.max(0,120-Math.floor(t*40));
  h+=`<div class="card" style="position:absolute;left:290px;right:290px;top:1100px;padding:40px 0;text-align:center;font-size:120px;font-weight:900;color:${C.lime};border-color:${C.lime};${pop(t,.3)}">${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</div>`;}
 if(t>=2.4&&t<11.4){h+=title(t,2.5,11.4,'Cole sua<br><span class="hl">semana</span>:',330,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:640px;padding:56px;border-color:${C.lime};font-size:52px;font-weight:500;line-height:1.4;${vis(t,2.8,11.4,40)}">${typed('"Minhas tarefas da semana: [cole a lista]. Separe em: a IA faz, a IA ajuda, só eu faço. Uma linha por tarefa."',t,3.1,20)}${caret(t)}</div>`;}
 if(t>=11.2&&t<24.4){h+=title(t,11.3,24.4,'O resultado',330,96);
  const sort=easeInOut(pr(t,15,1.6));
  cols.forEach(([n,c],k)=>{h+=`<div style="position:absolute;top:520px;left:${50+k*330}px;width:320px;text-align:center;font-size:36px;font-weight:800;color:${c};opacity:${sort}">${n}</div>`;});
  tasks.forEach(([n,k],i)=>{const gx=70+(i%2)*480, gy=620+Math.floor(i/2)*230;
   const idx=tasks.filter((x,j)=>j<i&&x[1]==k).length; const sx=50+k*330, sy=600+idx*250;
   const x=lerp(gx,sx,sort), y=lerp(gy,sy,sort), w=lerp(460,320,sort); const c=sort>.5?cols[k][1]:C.white;
   h+=`<div class="card" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:210px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 20px;font-size:${lerp(46,38,sort)}px;font-weight:700;line-height:1.15;color:${c};border-color:${sort>.5?c:C.line};opacity:${clamp(pr(t,11.8+i*.12,.3))};transform:scale(${lerp(.7,1,back(pr(t,11.8+i*.12,.45)))})">${n}</div>`;});
  h+=`<div style="position:absolute;left:70px;top:1140px;font-size:28px;color:${C.gray};${vis(t,15,24.4,0)}">Exemplo de semana</div>`;}
 if(t>=24.2&&t<28.4){h+=title(t,24.3,28.4,'Ela pega <span class="hl">tarefas</span>.<br>O julgamento<br>fica com você.',420,100);}
 if(t>=28.2)h+=dmCta(t,28.3,'Manda pro colega<br>que tá com <span class="hl">medo<br>da IA</span>',TOTAL+1);
 return frame(t,TOTAL,12,h);};
window.TOTAL=TOTAL;
