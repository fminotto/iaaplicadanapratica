// Reel 09 — Contrato de 30 páginas: a pegadinha em 1 prompt (nova versão do 04).
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta}=window.__engine;
const TOTAL=32;
function pages(t,a,yBase,fall=true){let s='';for(let i=0;i<7;i++){const p=fall?easeOut(pr(t,a+i*.08,.5)):1;const rot=(i%2?1:-1)*(2+i*1.2);
 s+=`<div style="position:absolute;left:${300+(i%3-1)*30}px;top:${yBase+i*-14+(1-p)*-900}px;width:480px;height:620px;background:#E8ECF4;border-radius:14px;transform:rotate(${rot}deg);box-shadow:0 10px 40px #0008;padding:46px 40px">
 <div style="font-size:28px;font-weight:800;color:#3A4256;margin-bottom:24px">CONTRATO</div>
 ${[90,75,85,60,80,70].map(w=>`<div style="height:16px;background:#B9C0CE;border-radius:8px;width:${w}%;margin-bottom:24px"></div>`).join('')}</div>`;}return s;}
const found=[[13.4,'Cláusula 8.3','Renovação automática por 12 meses'],[16.2,'Cláusula 11.1','Multa de 3 mensalidades se cancelar'],[19.0,'Cláusula 14.2','Reajuste anual sem teto definido']];
window.render=function(t){let h='';
 if(t<2.6){h+=title(t,0,2.6,'Contrato de<br><span class="hl">30 páginas</span><br>pra assinar hoje?',360,110);h+=`<div style="${vis(t,0,2.6,0,.2)}">${pages(t,.2,1080)}</div>`;}
 if(t>=2.4&&t<12.4){h+=title(t,2.5,12.4,'Ache a pegadinha<br>em <span class="hl">1 prompt</span>:',330,92);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:640px;padding:56px;border-color:${C.lime};font-size:52px;font-weight:500;line-height:1.4;${vis(t,2.8,12.4,40)}">${typed('"Revise este contrato do meu lado. Aponte multas, prazos, renovação automática e o que eu não posso fazer. Cite a cláusula de cada item."',t,3.1,20)}${caret(t)}</div>`;}
 if(t>=12.2&&t<24.4){h+=title(t,12.3,24.4,'O que ela<br><span style="color:'+C.red+'">encontra</span>',330,100);
  found.forEach(([a,c,s],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${640+i*270}px;padding:40px 50px;border-color:${C.red};${vis(t,a,24.4,0)};transform:scale(${lerp(.85,1,back(pr(t,a,.45)))})">
   <div style="font-size:36px;font-weight:800;color:${C.red};margin-bottom:10px">${c}</div><div style="font-size:50px;font-weight:700;line-height:1.15">${s}</div></div>`;});
  h+=`<div style="position:absolute;left:70px;top:1480px;font-size:28px;color:${C.gray};${vis(t,13.4,24.4,0)}">Exemplo fictício</div>`;}
 if(t>=24.2&&t<28.4){h+=title(t,24.3,28.4,'Não substitui<br>o advogado.<br><span class="hl">Mas você chega<br>sabendo o que<br>perguntar.</span>',380,96);}
 if(t>=28.2)h+=dmCta(t,28.3,'Manda pra quem vai<br><span class="hl">assinar contrato</span><br>esse mês',TOTAL+1);
 return frame(t,TOTAL,9,h);};
window.TOTAL=TOTAL;
