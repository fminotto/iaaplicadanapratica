// Reel 18 — Essa tarefa de 2 horas virou um botão: macro VBA escrita pela IA (semana 3, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta,chip,meioCta,pergunta}=window.__engine;
const TOTAL=36;
const ask='"Escreva uma macro VBA que junte as abas Filial 1 a Filial 12 numa aba Consolidado, com o nome da filial na primeira coluna. Explique cada parte em comentários."';
const vba=["Sub Consolidar()","  ' cria a aba Consolidado","  For Each aba In Worksheets","    If aba.Name Like \"Filial*\" Then","      ' copia as linhas e anota a filial","  Next aba","End Sub"];
const cuid=[[23.8,'Teste numa cópia do arquivo'],[25.4,'Confira o total de linhas'],[27,'Salve como .xlsm (com macro)']];
function tabs(t,a,top){let r='';for(let i=0;i<12;i++){r+=`<div style="position:absolute;left:${70+(i%4)*240}px;top:${top+Math.floor(i/4)*130}px;width:220px;padding:24px 0;text-align:center;border-radius:16px;background:${C.card};border:3px solid ${C.line};font-size:34px;font-weight:700;${pop(t,a+i*.12,.35)}">Filial ${i+1}</div>`;}return r;}
window.render=function(t){let h='';
 if(t<3){h+=title(t,0,3,'Essa tarefa<br>de <span style="color:'+C.red+'">2 horas</span><br>virou um <span class="hl">botão.</span>',300,116);
  const m=easeInOut(pr(t,1.6,.5));
  if(m<1)h+=`<div style="opacity:${1-m};transform:scale(${lerp(1,.6,m)});transform-origin:540px 1120px">${tabs(t,.1,960)}</div>`;
  const press=pr(t,1.9,.25),down=press>0&&press<1?.92:1;
  h+=`<div style="position:absolute;left:290px;top:1080px;width:500px;padding:44px 0;text-align:center;border-radius:28px;background:${C.lime};color:${C.bg};font-size:56px;font-weight:900;opacity:${m};transform:scale(${down})">Consolidar</div>`;
  h+=`<div style="position:absolute;left:290px;right:290px;top:1280px;text-align:center;font-size:42px;${pop(t,2.3)}">${chip('4.812 linhas',C.lime)}</div>`;}
 if(t>=2.8&&t<8.2){h+=title(t,2.9,8.2,'Toda segunda:<br><span style="color:'+C.red+'">12 abas</span> pra juntar',330,104);
  h+=tabs(t,3.3,700);
  h+=`<div style="position:absolute;left:70px;top:1260px;font-size:46px;font-weight:700;color:${C.gray};${vis(t,5.4,8.2,20)}">Copiar, colar, conferir… <span style="color:${C.red}">na mão</span></div>`;}
 if(t>=8&&t<16.2){h+=title(t,8.1,16.2,'Peça a <span class="hl">macro:</span>',360,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:580px;padding:54px;border-color:${C.lime};font-size:50px;font-weight:500;line-height:1.4;${vis(t,8.4,16.2,40)}">${typed(ask,t,8.6,24)}${caret(t)}</div>`;}
 if(t>=16&&t<23.2){h+=title(t,16.1,23.2,'Cole no Excel<br>e <span class="hl">rode</span>',300,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:580px;padding:40px 44px;font-family:monospace;font-size:34px;line-height:1.6;color:${C.lime};${vis(t,16.4,23.2,30)}">${vba.map((l,i)=>`<div style="white-space:pre;opacity:${clamp(pr(t,16.7+i*.4,.25))};${l.trim()[0]=="'"?'color:'+C.gray:''}">${l}</div>`).join('')}</div>`;
  h+=`<div style="position:absolute;left:70px;top:1160px;font-size:46px;${pop(t,19.8)}">${chip('Consolidado: 4.812 linhas',C.lime)}</div>`;
  h+=`<div style="position:absolute;left:70px;right:70px;top:1300px;font-size:38px;font-weight:600;color:${C.gray};${vis(t,20.6,23.2,20)}">No Excel na web: peça um <span style="color:${C.white}">Office Script</span>.</div>`;
  h+=`<div style="position:absolute;left:70px;top:1500px;font-size:28px;color:${C.gray};${vis(t,17,23.2,0)}">Exemplo fictício</div>`;}
 if(t>=23&&t<30.2){h+=title(t,23.1,30.2,'Antes, <span style="color:'+C.red+'">3 cuidados</span>',360,104);
  cuid.forEach(([a,s],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${600+i*240}px;display:flex;align-items:center;gap:36px;padding:40px 48px;border-color:${C.orange};${vis(t,a,30.2,40)}"><div style="flex:none;width:96px;height:96px;border-radius:48px;background:${C.orange};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div><div style="font-size:50px;font-weight:700;line-height:1.2">${s}</div></div>`;});}
 if(t>=30)h+=pergunta(t,30.1,'Qual tarefa do Excel<br>você quer virar<br><span class="hl">um botão</span>?',TOTAL+1);
 h+=meioCta(t,21.5,23.1);
 return frame(t,TOTAL,18,h);};
window.TOTAL=TOTAL;
