// Reel 15 — Pare de abrir conversa nova: monte um Projeto (semana 3, gancho "manchete provocadora com virada").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta,chip,meioCta,pergunta}=window.__engine;
const TOTAL=36;
const ctx='"Sou analista de compras. Use o modelo de relatório da empresa: resumo, tabela por fornecedor e riscos. Tom formal. OTD é entrega no prazo. A meta é 95%…"';
const files=[[15.6,'Instruções fixas','quem você é, formato e tom',C.lime],[16.9,'modelo-relatorio.docx','o formato da empresa',C.blue],[18.2,'glossario-compras.pdf','os termos da área',C.blue],[19.5,'relatorio-outubro.docx','um exemplo bom',C.blue]];
const resp=['<b>Resumo:</b> 91% das entregas no prazo, abaixo da meta de 95%.','<b>Fornecedores:</b> tabela no modelo da empresa.','<b>Risco:</b> Fornecedor B atrasou 2 vezes.','<b>Próximo passo:</b> reunião com B até sexta.'];
window.render=function(t){let h='';
 if(t<3){h+=title(t,0,3,'Pare de abrir<br><span style="color:'+C.red+'">conversa nova</span><br>no ChatGPT.',340,116);
  for(let i=0;i<5;i++){const a=.15+i*.32;h+=`<div class="card" style="position:absolute;left:${150+i*30}px;width:700px;top:${1000+i*70}px;padding:34px 44px;font-size:44px;font-weight:700;color:${i==4?C.white:C.gray};${pop(t,a,.35)}">+ Nova conversa</div>`;}}
 if(t>=2.8&&t<6.2){h+=title(t,2.9,6.2,'Pra trabalho<br>que se repete,<br>monte um <span class="hl">Projeto</span>.',360,110);
  h+=`<div style="position:absolute;left:390px;top:1060px;${pop(t,3.4)}"><svg width="300" height="240" viewBox="0 0 30 24"><path d="M1 4a2 2 0 0 1 2-2h8l3 3h13a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="${C.lime}"/></svg></div>`;}
 if(t>=6&&t<14.2){h+=title(t,6.1,14.2,'Sem Projeto:<br>toda vez <span style="color:'+C.red+'">do zero</span>',330,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:640px;padding:50px;font-size:46px;font-weight:500;color:${C.gray};line-height:1.4;${vis(t,6.5,14.2,40)}">${typed(ctx,t,6.8,34)}${caret(t)}</div>`;
  h+=`<div style="position:absolute;left:70px;top:1330px;font-size:44px;${pop(t,11.6)}">${chip('3ª vez esta semana',C.red)}</div>`;}
 if(t>=14&&t<24.2){h+=title(t,14.1,24.2,'Com Projeto:<br><span class="hl">salvo uma vez</span>',300,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:580px;padding:44px 50px;border-color:${C.lime};${vis(t,14.6,24.2,40)}">
   <div style="font-size:34px;font-weight:700;color:${C.gray};letter-spacing:2px;margin-bottom:26px">PROJETO · RELATÓRIO DE COMPRAS</div>
   ${files.map(([a,n,d,c])=>`<div style="display:flex;align-items:center;gap:30px;margin-bottom:30px;${vis(t,a,null,24)}"><div style="flex:none;width:22px;height:84px;border-radius:11px;background:${c}"></div><div><div style="font-size:46px;font-weight:700">${n}</div><div style="font-size:36px;color:${C.gray};font-weight:500">${d}</div></div></div>`).join('')}</div>
   <div style="position:absolute;left:70px;right:70px;top:1500px;font-size:34px;font-weight:600;color:${C.gray};${vis(t,20.5,24.2,0)}">Também no Claude (Projetos) e no Gemini (Gems)</div>`;}
 if(t>=24&&t<31.2){h+=title(t,24.1,31.2,'Aí é só<br><span class="hl">colar os números</span>',300,100);
  h+=`<div style="position:absolute;right:70px;top:580px;max-width:820px;padding:34px 44px;border-radius:36px 36px 8px 36px;background:${C.line};font-size:42px;font-weight:600;line-height:1.3;${vis(t,24.5,31.2,30)}">Relatório da semana: OTD 91%, 2 atrasos do Fornecedor B, custo +3%</div>
  <div class="card" style="position:absolute;left:70px;right:70px;top:860px;padding:44px 50px;border-color:${C.lime};font-size:42px;font-weight:500;line-height:1.4;${vis(t,25.6,31.2,30)}">${resp.map((l,i)=>`<div style="margin-bottom:22px;opacity:${clamp(pr(t,26+i*.9,.3))}">${l}</div>`).join('')}</div>
  <div style="position:absolute;left:70px;top:1500px;font-size:28px;color:${C.gray};${vis(t,25,31.2,0)}">Exemplo fictício</div>`;}
 if(t>=31)h+=pergunta(t,31.1,'Qual tarefa você<br>repete <span class="hl">toda semana</span>?',TOTAL+1);
 h+=meioCta(t,22.5,24.1);
 return frame(t,TOTAL,15,h);};
window.TOTAL=TOTAL;
