// Reel 28 — Retrospectiva do seu ano de trabalho em 5 minutos (semana 4, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,fecho}=window.__engine;
const TOTAL=35;
const ask='"Aqui estão minhas anotações do ano: [COLE]. Monte uma retrospectiva: as 5 maiores entregas, o resultado de cada uma em número, o que aprendi e o que quero em 2027. Pergunte o que faltar em vez de inventar."';
const soltas=['reunião cliente X — fechou?','relatório Q2 enviado','"migração feita!!"','treinei 2 pessoas novas','prazo do projeto Y'];
const entregas=[['Migração do sistema','3 semanas antes do prazo'],['Relatório trimestral','4 entregas, 0 atraso'],['2 pessoas treinadas','as duas já tocam projetos']];
window.render=function(t){let h='';
 if(t<3){h+=title(t,-1,3,'O que você<br>entregou em<br><span class="hl">março?</span>',280,124);
  ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'].forEach((d,i)=>{const mm=i==2,z=mm?1+.06*Math.sin(t*7):1;h+=`<div style="position:absolute;left:${70+(i%4)*240}px;width:220px;top:${760+Math.floor(i/4)*250}px;height:225px;border-radius:28px;background:${C.card};border:${mm?5:2}px solid ${mm?C.lime:C.line};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:scale(${z})"><div style="font-size:34px;font-weight:700;color:${mm?C.lime:C.gray}">${d}</div><div style="font-size:84px;font-weight:900;color:${mm?C.red:C.line}">${mm||t>1.2+i*.06?'?':''}</div></div>`;});h+=`<div style="position:absolute;left:0;right:0;top:1560px;text-align:center;font-size:40px;font-weight:700;color:${C.gray}">ChatGPT · Gemini · Claude</div>`;}
 if(t>=2.8&&t<8.2){h+=title(t,2.9,8.2,'Junte o que<br><span class="hl">você já tem</span>',330,108);
  [['E-mails enviados',C.blue,3.6],['Agenda',C.orange,4.2],['Anotações',C.purple,4.8],['Relatórios',C.lime,5.4]].forEach(([s,c,a],i)=>{h+=`<div style="position:absolute;left:70px;top:${640+i*170}px;font-size:56px;${pop(t,a)}">${chip(s,c)}</div>`;});}
 if(t>=8&&t<17.2){h+=title(t,8.1,17.2,'Peça <span class="hl">assim:</span>',300,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:500px;padding:50px;border-color:${C.lime};font-size:46px;font-weight:500;line-height:1.4;${vis(t,8.4,17.2,40)}">${typed(ask,t,8.6,28)}${caret(t)}</div>`;}
 if(t>=17&&t<23.2){h+=title(t,17.1,23.2,'Serve pra',330,112);
  [['Avaliação',C.lime,17.6],['LinkedIn',C.blue,18.2],['Pedido de aumento',C.orange,18.8]].forEach(([s,c,a],i)=>{h+=`<div style="position:absolute;left:70px;top:${600+i*190}px;font-size:60px;${pop(t,a)}">${chip(s,c)}</div>`;});}
 if(t>=23&&t<29.2){h+=title(t,23.1,29.2,'Número <span style="color:'+C.red+'">chutado</span>,<br>corrija.',330,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:760px;padding:50px;font-size:48px;font-weight:600;line-height:1.35;${vis(t,23.7,29.2,30)}">Se ela inventar um resultado, troque pelo real. Quem vai ler é o seu gestor.</div>`;}
 if(t>=29)h+=fecho(t,29.1,"<span class='hl'>Salva</span> pra fazer<br>antes da sua<br>avaliação.",TOTAL+1,"salvar");
 return frame(t,TOTAL,28,h);};
window.TOTAL=TOTAL;
