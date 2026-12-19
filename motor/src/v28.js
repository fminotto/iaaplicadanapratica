// Reel 28 — Retrospectiva do seu ano de trabalho em 5 minutos (semana 4, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,meioCta,pergunta}=window.__engine;
const TOTAL=35;
const ask='"Aqui estão minhas anotações do ano: [COLE]. Monte uma retrospectiva: as 5 maiores entregas, o resultado de cada uma em número, o que aprendi e o que quero em 2027. Pergunte o que faltar em vez de inventar."';
const soltas=['reunião cliente X — fechou?','relatório Q2 enviado','"migração feita!!"','treinei 2 pessoas novas','prazo do projeto Y'];
const entregas=[['Migração do sistema','3 semanas antes do prazo'],['Relatório trimestral','4 entregas, 0 atraso'],['2 pessoas treinadas','as duas já tocam projetos']];
window.render=function(t){let h='';
 if(t<3){h+=title(t,.05,3,'Seu ano de<br>trabalho em<br><span class="hl">5 minutos</span>.',270,112);
  const m=easeInOut(pr(t,1.5,.6));
  soltas.forEach((s,i)=>{h+=`<div style="position:absolute;left:${90+(i%2)*240}px;top:${780+i*120}px;transform:rotate(${(i%2?3:-3)}deg);padding:20px 30px;border-radius:18px;background:${C.card};border:2px dashed ${C.gray};font-size:34px;font-weight:600;color:${C.gray};opacity:${(1-m)*clamp(pr(t,.2+i*.15,.2))}">${s}</div>`;});
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:800px;padding:36px 44px;border-color:${C.lime};opacity:${m};transform:translateY(${(1-m)*30}px)">${entregas.map(([a,b])=>`<div style="margin:10px 0"><div style="font-size:42px;font-weight:800">${a}</div><div style="font-size:34px;font-weight:600;color:${C.lime}">${b}</div></div>`).join('')}</div>`;}
 if(t>=2.8&&t<8.2){h+=title(t,2.9,8.2,'Junte o que<br><span class="hl">você já tem</span>',330,108);
  [['E-mails enviados',C.blue,3.6],['Agenda',C.orange,4.2],['Anotações',C.purple,4.8],['Relatórios',C.lime,5.4]].forEach(([s,c,a],i)=>{h+=`<div style="position:absolute;left:70px;top:${640+i*170}px;font-size:56px;${pop(t,a)}">${chip(s,c)}</div>`;});}
 if(t>=8&&t<17.2){h+=title(t,8.1,17.2,'Peça <span class="hl">assim:</span>',300,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:500px;padding:50px;border-color:${C.lime};font-size:46px;font-weight:500;line-height:1.4;${vis(t,8.4,17.2,40)}">${typed(ask,t,8.6,28)}${caret(t)}</div>`;}
 if(t>=17&&t<23.2){h+=title(t,17.1,23.2,'Serve pra',330,112);
  [['Avaliação',C.lime,17.6],['LinkedIn',C.blue,18.2],['Pedido de aumento',C.orange,18.8]].forEach(([s,c,a],i)=>{h+=`<div style="position:absolute;left:70px;top:${600+i*190}px;font-size:60px;${pop(t,a)}">${chip(s,c)}</div>`;});}
 if(t>=23&&t<29.2){h+=title(t,23.1,29.2,'Número <span style="color:'+C.red+'">chutado</span>,<br>corrija.',330,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:760px;padding:50px;font-size:48px;font-weight:600;line-height:1.35;${vis(t,23.7,29.2,30)}">Se ela inventar um resultado, troque pelo real. Quem vai ler é o seu gestor.</div>`;}
 if(t>=29)h+=pergunta(t,29.1,'Qual foi a sua<br>maior entrega<br>de <span class="hl">2026</span>?',TOTAL+1);
 h+=meioCta(t,21.6,23.1);
 return frame(t,TOTAL,28,h);};
window.TOTAL=TOTAL;
