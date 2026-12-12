// Reel 21 — A IA pode ser o chefe mais exigente: ensaio da avaliação anual (semana 3, gancho "manchete provocadora com virada").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,meioCta,pergunta}=window.__engine;
const TOTAL=35;
const ask='"Aja como meu gestor na avaliação anual. Seja exigente, questione meus números, uma pergunta por vez. No fim, dê nota de 0 a 10 pra cada resposta e diga como melhorar."';
const conv=[[15.5,'ia','Por que a meta de vendas ficou em 82%?'],[16.8,'eu','O fornecedor atrasou 2 meses.'],[18.1,'ia','E o que você fez pra compensar?'],[19.6,'nota','Nota 6/10: faltou mostrar a ação que você tomou.']];
window.render=function(t){let h='';
 if(t<3){h+=title(t,0,3,'A IA pode ser<br>o <span style="color:'+C.red+'">chefe mais<br>exigente</span> que<br>você já teve.',300,104);
  h+=`<div style="position:absolute;left:70px;top:1200px;max-width:860px;padding:30px 42px;border-radius:36px 36px 36px 8px;background:${C.card};border:3px solid ${C.red};font-size:44px;font-weight:700;${pop(t,.3,.4)}">Por que essa meta não foi batida?</div>`;}
 if(t>=2.8&&t<6.2){h+=title(t,2.9,6.2,'E é isso que<br>você quer antes<br>da <span class="hl">avaliação</span>.',380,112);}
 if(t>=6&&t<15.2){h+=title(t,6.1,15.2,'Peça <span class="hl">assim:</span>',360,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:580px;padding:54px;border-color:${C.lime};font-size:50px;font-weight:500;line-height:1.4;${vis(t,6.4,15.2,40)}">${typed(ask,t,6.6,24)}${caret(t)}</div>`;}
 if(t>=15&&t<23.2){h+=title(t,15.1,23.2,'Ela <span style="color:'+C.red+'">cobra</span>',330,110);
  conv.forEach(([a,w,s],i)=>{const me=w=='eu',nota=w=='nota';h+=`<div style="position:absolute;${me?'right':'left'}:70px;top:${560+i*200}px;max-width:820px;padding:30px 42px;border-radius:${me?'36px 36px 8px 36px':'36px 36px 36px 8px'};background:${me?C.line:C.card};border:3px solid ${me?C.line:nota?C.orange:C.red};font-size:42px;font-weight:600;line-height:1.25;${vis(t,a,23.2,24)}">${s}</div>`;});}
 if(t>=23&&t<29.2){h+=title(t,23.1,29.2,'Depois,<br><span class="hl">inverta</span>.',330,116);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:700px;padding:50px;border-color:${C.lime};font-size:48px;font-weight:500;line-height:1.4;${vis(t,23.5,29.2,30)}">"Agora escreva a melhor resposta pra cada pergunta, usando os meus dados."</div>
  <div style="position:absolute;left:70px;top:1130px;font-size:44px;${pop(t,26)}">${chip('Treine em voz alta',C.lime)}</div>`;}
 if(t>=29)h+=pergunta(t,29.1,'Qual pergunta da<br>avaliação você<br><span class="hl">mais teme</span>?',TOTAL+1);
 h+=meioCta(t,21.6,23.1);
 return frame(t,TOTAL,21,h);};
window.TOTAL=TOTAL;
