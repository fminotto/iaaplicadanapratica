// Reel 19 — Concorrentes comparados, com fontes: pesquisa aprofundada com a IA (semana 3, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,meioCta,pergunta}=window.__engine;
const TOTAL=34;
const ask='"Compare a minha empresa com 3 concorrentes no Brasil: preço, público, canais de venda e lançamentos. Monte uma tabela. Cite a fonte de cada número e marque o que não encontrou."';
const linhas=[['Empresa A','R$ 49','[1]'],['Empresa B','R$ 59','[2]'],['Empresa C','não achou','—']];
const conf=[[16.6,'Abra a fonte de cada número',C.lime],[18.2,'Confira a data da informação',C.lime],[19.8,'A fonte não diz aquilo? <span style="color:'+C.red+'">Tire.</span>',C.red]];
function tabela(t,a,top){return `<div class="card" style="position:absolute;left:70px;right:70px;top:${top}px;padding:30px 40px;font-size:40px;font-weight:600">
 <div style="display:flex;color:${C.gray};font-size:30px;font-weight:700;letter-spacing:2px;margin-bottom:14px"><div style="flex:1.4">EMPRESA</div><div style="flex:1">PREÇO</div><div style="flex:.6">FONTE</div></div>
 ${linhas.map(([e,p,f],i)=>`<div style="display:flex;padding:16px 0;border-top:2px solid ${C.line};opacity:${clamp(pr(t,a+i*.35,.25))}"><div style="flex:1.4">${e}</div><div style="flex:1;color:${p=='não achou'?C.orange:C.white}">${p}</div><div style="flex:.6;color:${C.lime}">${f}</div></div>`).join('')}</div>`;}
window.render=function(t){let h='';
 if(t<3){h+=title(t,0,3,'Concorrentes<br>comparados,<br><span class="hl">com fontes</span>.',320,116);
  h+=tabela(t,.2,900)+`<div style="position:absolute;left:70px;top:1360px;font-size:28px;color:${C.gray};${vis(t,.3,3,0)}">Exemplo fictício</div>`;}
 if(t>=2.8&&t<8.2){h+=title(t,2.9,8.2,'Não é o<br><span style="color:'+C.red+'">chat comum</span>',360,110);
  h+=`<div style="position:absolute;left:70px;right:70px;top:700px;font-size:50px;font-weight:700;line-height:1.3;${vis(t,3.4,8.2,30)}">Use o modo de <span class="hl">pesquisa aprofundada</span>:</div>`;
  ['ChatGPT','Gemini','Claude'].forEach((n,i)=>{h+=`<div style="position:absolute;left:70px;top:${900+i*140}px;font-size:48px;${pop(t,4.6+i*.6)}">${chip(n,C.lime)}</div>`;});}
 if(t>=8&&t<16.2){h+=title(t,8.1,16.2,'Peça <span class="hl">assim:</span>',360,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:580px;padding:54px;border-color:${C.lime};font-size:48px;font-weight:500;line-height:1.4;${vis(t,8.4,16.2,40)}">${typed(ask,t,8.6,26)}${caret(t)}</div>`;}
 if(t>=16&&t<23.2){h+=title(t,16.1,23.2,'Antes da reunião,<br><span class="hl">confira</span>',300,100);
  conf.forEach(([a,s,c],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${600+i*230}px;display:flex;align-items:center;gap:36px;padding:40px 48px;border-color:${c};${vis(t,a,23.2,40)}"><div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div><div style="font-size:48px;font-weight:700;line-height:1.2">${s}</div></div>`;});}
 if(t>=23&&t<28.2){h+=title(t,23.1,28.2,'O que ela<br><span style="color:'+C.red+'">não vê</span>',360,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:700px;padding:50px;border-color:${C.orange};font-size:50px;font-weight:700;line-height:1.3;${vis(t,23.5,28.2,30)}">Relatório pago e sistema interno. Fora disso, <span style="color:${C.orange}">ela estima</span>.</div>`;}
 if(t>=28)h+=pergunta(t,28.1,'Que concorrente<br>você pesquisaria<br><span class="hl">primeiro</span>?',TOTAL+1);
 h+=meioCta(t,21.5,23.1);
 return frame(t,TOTAL,19,h);};
window.TOTAL=TOTAL;
