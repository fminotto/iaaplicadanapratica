// Reel 23 — Saindo de férias: resposta automática, passagem de bastão e pendências em 1 prompt (semana 4, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,meioCta,pergunta}=window.__engine;
const TOTAL=35;
const tres=[['Resposta automática',C.lime],['Passagem de bastão pro colega',C.blue],['Lista do que fechar antes de sair',C.orange]];
const ask='"Vou sair de férias de [DATA] a [DATA]. Minhas pendências: [COLE]. Escreva: 1) a resposta automática, curta, com quem procurar; 2) um e-mail de passagem pro [COLEGA], com status e próximo passo de cada item; 3) o que eu preciso fechar antes de sair."';
window.render=function(t){let h='';
 if(t<3){h+=title(t,.05,3,'Isso levou<br><span class="hl">40 segundos</span>.',300,120);
  tres.forEach(([s,c],i)=>{const a=.25+i*.3;h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${760+i*190}px;padding:34px 44px;display:flex;align-items:center;gap:28px;font-size:44px;font-weight:700;border-color:${c};${vis(t,a,null,20,.25)}"><span style="flex:none;width:64px;height:64px;border-radius:32px;background:${c};color:${C.bg};display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;${pop(t,a+.3,.3)}">✓</span>${s}</div>`;});}
 if(t>=2.8&&t<6.2){h+=title(t,2.9,6.2,'Saindo de férias?<br><span class="hl">Um prompt</span><br>faz as 3.',380,112);}
 if(t>=6&&t<16.2){h+=title(t,6.1,16.2,'Peça <span class="hl">assim:</span>',300,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:500px;padding:50px;border-color:${C.lime};font-size:44px;font-weight:500;line-height:1.4;${vis(t,6.4,16.2,40)}">${typed(ask,t,6.6,30)}${caret(t)}</div>`;}
 if(t>=16&&t<22.2){h+=title(t,16.1,22.2,'A resposta<br><span class="hl">automática</span>',330,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:700px;padding:50px;font-size:46px;font-weight:500;line-height:1.4;${vis(t,16.6,22.2,30)}">"Estou de férias até 06/01. Contratos: fale com a Ana. Financeiro: com o Paulo. Respondo quando voltar."<div style="margin-top:18px;font-size:30px;color:${C.gray}">exemplo fictício</div></div>`;}
 if(t>=22&&t<28.2){h+=title(t,22.1,28.2,'Antes de<br><span style="color:'+C.orange+'">enviar</span>',330,110);
  [['Confira nomes e datas',22.7],['Tire o que é confidencial',23.5]].forEach(([s,a],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${660+i*220}px;padding:40px 48px;border-color:${C.orange};font-size:50px;font-weight:700;${vis(t,a,28.2,30)}">${s}</div>`;});}
 if(t>=28)h+=pergunta(t,28.1,'Quantos dias de<br>folga você vai<br><span class="hl">tirar</span>?',TOTAL+1);
 h+=meioCta(t,20.6,22.1);
 return frame(t,TOTAL,23,h);};
window.TOTAL=TOTAL;
