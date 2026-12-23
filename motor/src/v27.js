// Reel 27 — Metas de 2027 que saem do papel: a IA quebra a meta em plano semanal (semana 4, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,fecho}=window.__engine;
const TOTAL=35;
const ask='"Minha meta pra 2027: [META]. Tenho [X] horas por semana. Quebre em metas por trimestre e na tarefa de cada semana do 1º trimestre. Diga como medir o progresso e o que fazer se eu atrasar uma semana."';
const sem=['Sem 1: escolher os 12 títulos','Sem 2: 20 páginas por dia','Sem 3: 1º livro até domingo','Sem 4: revisar o ritmo'];
const tri=[['T1','3 livros',C.lime],['T2','3 livros',C.blue],['T3','3 livros',C.orange],['T4','3 livros',C.purple]];
window.render=function(t){let h='';
 if(t<3){h+=title(t,-1,3,'Sua meta de 2027<br><span style="color:'+C.red+'">não cabe na<br>sua semana.</span>',280,108);
  ['SEG','TER','QUA','QUI','SEX'].forEach((d,i)=>{h+=`<div style="position:absolute;left:${70+i*190}px;width:178px;top:740px;text-align:center;font-size:34px;font-weight:700;color:${C.gray}">${d}</div>`;['Reunião','E-mails','Relatório','Reunião'].forEach((s,j)=>{h+=`<div style="position:absolute;left:${70+i*190}px;width:178px;top:${800+j*125}px;height:113px;border-radius:18px;background:${C.card};border:2px solid ${C.line};display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:600;color:${C.gray}">${['Reunião','E-mails','Relatório','Prazo'][(i+j)%4]}</div>`;});});
  const q=Math.abs(Math.sin(t*3.2));h+=`<div class="card" style="position:absolute;left:200px;right:200px;top:${1345+q*50}px;padding:30px;text-align:center;font-size:46px;font-weight:800;border-color:${C.red};background:${C.bg};transform:rotate(-3deg)">Ler 12 livros</div>`;h+=`<div style="position:absolute;left:0;right:0;top:1560px;text-align:center;font-size:40px;font-weight:700;color:${C.gray}">ChatGPT · Gemini · Claude</div>`;}
 if(t>=2.8&&t<7.2){h+=title(t,2.9,7.2,'Meta que não vira<br><span class="hl">tarefa da semana</span><br>fica no papel.',380,100);}
 if(t>=7&&t<16.2){h+=title(t,7.1,16.2,'Peça <span class="hl">assim:</span>',300,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:500px;padding:50px;border-color:${C.lime};font-size:46px;font-weight:500;line-height:1.4;${vis(t,7.4,16.2,40)}">${typed(ask,t,7.6,28)}${caret(t)}</div>`;}
 if(t>=16&&t<22.2){h+=title(t,16.1,22.2,'Vira um<br><span class="hl">plano</span>',330,110);
  tri.forEach(([a,b,c],i)=>{h+=`<div class="card" style="position:absolute;left:${70+(i%2)*480}px;width:460px;top:${640+Math.floor(i/2)*330}px;padding:40px;border-color:${c};${pop(t,16.6+i*.4)}"><div style="font-size:72px;font-weight:900;color:${c}">${a}</div><div style="font-size:44px;font-weight:700">${b}</div></div>`;});
  h+=`<div style="position:absolute;left:70px;right:70px;top:1330px;font-size:30px;color:${C.gray};${vis(t,18,22.2,10)}">exemplo fictício</div>`;}
 if(t>=22&&t<28.2){h+=title(t,22.1,28.2,'Hoje mesmo',330,112);
  [['Ponha as 13 primeiras semanas na agenda',C.lime,22.7],['Todo domingo: "atrasei, replaneje"',C.blue,23.9]].forEach(([s,c,a],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${580+i*280}px;padding:44px 50px;border-color:${c};font-size:48px;font-weight:700;line-height:1.25;${vis(t,a,28.2,30)}">${s}</div>`;});}
 if(t>=28)h+=fecho(t,28.1,"<span class='hl'>Salva</span> pra montar<br>seu plano antes<br>de 1º de janeiro.",TOTAL+1,"salvar");
 return frame(t,TOTAL,27,h);};
window.TOTAL=TOTAL;
