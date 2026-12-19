// Reel 22 — Mito ou verdade: dá pra saber se um texto foi escrito por IA? (semana 4, gancho "manchete provocadora com virada").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,meioCta,pergunta}=window.__engine;
const TOTAL=34;
window.render=function(t){let h='';
 if(t<3){h+=`<div style="position:absolute;left:70px;top:290px;font-size:40px;${pop(t,.1,.35)}">${chip('MITO OU VERDADE?',C.orange)}</div>`;
  h+=title(t,.1,3,'Dá pra saber se<br>um texto foi<br>escrito por <span style="color:'+C.red+'">IA</span>?',420,112);
  const p=easeOut(pr(t,.6,1.6));h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:1080px;padding:44px 50px;${vis(t,.4,null,20,.3)}"><div style="font-size:34px;font-weight:700;color:${C.gray};margin-bottom:18px">DETECTOR DE IA</div><div style="height:34px;border-radius:17px;background:${C.line}"><div style="width:${p*92}%;height:100%;border-radius:17px;background:${C.red}"></div></div><div style="margin-top:20px;font-size:64px;font-weight:800;color:${C.red}">${Math.round(p*92)}% IA</div></div>`;}
 if(t>=2.8&&t<9.2){h+=title(t,2.9,9.2,'<span style="color:'+C.red+'">Mito.</span><br>O detector<br>erra feio.',330,120);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:900px;padding:44px 50px;border-color:${C.red};font-size:46px;font-weight:600;line-height:1.3;${vis(t,4.2,9.2,30)}">"92% IA" num texto que uma <span class="hl">pessoa</span> escreveu.<div style="margin-top:14px;font-size:30px;color:${C.gray}">exemplo ilustrativo</div></div>`;}
 if(t>=9&&t<15.2){h+=title(t,9.1,15.2,'Até a <span class="hl">OpenAI</span><br>desistiu.',330,112);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:720px;padding:50px;font-size:50px;font-weight:600;line-height:1.3;${vis(t,9.8,15.2,30)}">Ela tirou do ar o próprio detector em <span class="hl">2023</span>, por baixa precisão.</div>`;}
 if(t>=15&&t<21.2){h+=title(t,15.1,21.2,'Quem mais leva<br><span style="color:'+C.red+'">falso positivo</span>',330,104);
  [['Texto curto',15.8],['Texto formal e simples',16.5],['Quem escreve fora da língua materna',17.2]].forEach(([s,a],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${700+i*200}px;padding:36px 46px;font-size:46px;font-weight:700;${vis(t,a,21.2,24)}">${s}</div>`;});}
 if(t>=21&&t<28.2){h+=title(t,21.1,28.2,'O que <span class="hl">funciona</span>',330,110);
  [['Histórico de versões do documento',C.lime,21.7],['Pedir pra pessoa explicar o texto',C.blue,22.8]].forEach(([s,c,a],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${620+i*260}px;padding:44px 50px;border-color:${c};font-size:50px;font-weight:700;line-height:1.2;${vis(t,a,28.2,30)}">${s}</div>`;});}
 if(t>=28)h+=pergunta(t,28.1,'Já te acusaram<br>de usar IA num<br><span class="hl">texto seu</span>?',TOTAL+1);
 h+=meioCta(t,19.6,21.1);
 return frame(t,TOTAL,22,h);};
window.TOTAL=TOTAL;
