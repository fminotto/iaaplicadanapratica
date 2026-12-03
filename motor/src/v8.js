// Reel 08 — A IA inventou esses processos (nova versão do 03: caso real + checagem de 10 segundos).
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta}=window.__engine;
const TOTAL=32;
function doc(t,a,stamp){const p=easeOut(pr(t,a,.5));
 return `<div style="position:absolute;left:250px;top:${1000+(1-p)*200}px;width:580px;height:620px;background:#E8ECF4;border-radius:16px;transform:rotate(-3deg);box-shadow:0 10px 40px #0008;padding:46px 44px;opacity:${p}">
  <div style="font-size:30px;font-weight:800;color:#3A4256;margin-bottom:26px">PETIÇÃO</div>
  ${[92,80,88,70,84,60,78].map(w=>`<div style="height:16px;background:#B9C0CE;border-radius:8px;width:${w}%;margin-bottom:24px"></div>`).join('')}
  ${stamp?`<div style="position:absolute;left:70px;top:230px;width:440px;height:150px;border:9px solid ${C.red};border-radius:20px;color:${C.red};font-size:66px;font-weight:900;display:flex;align-items:center;justify-content:center;transform:rotate(-12deg) scale(${lerp(2,1,easeOut(pr(t,stamp,.35)))});opacity:${clamp(pr(t,stamp,.12))}">NÃO EXISTE</div>`:''}</div>`;}
const story=[[3.0,'Nova York, 2023',C.gray],[4.6,'Advogados citam <b>6 processos</b> pro juiz',C.white],[7.0,'Nenhum existia: <b style="color:'+C.red+'">o ChatGPT inventou</b>',C.white],[9.4,'Multa: <b style="color:'+C.red+'">US$ 5 mil</b>',C.white]];
const steps=[[13.4,'Copie o número da lei ou do processo'],[15.8,'Busque no site oficial: Planalto ou o tribunal'],[18.4,'Não achou? <span style="color:'+C.red+'">Não use.</span>']];
window.render=function(t){let h='';
 if(t<2.6){h+=title(t,0,2.6,'A IA inventou<br><span style="color:'+C.red+'">6 processos.</span>',380,116);h+=`<div style="${vis(t,0,2.6,0,.2)}">${doc(t,.1,1.0)}</div>`;}
 if(t>=2.4&&t<12.4){h+=title(t,2.5,12.4,'E alguém<br><span class="hl">acreditou</span>',330,100);
  story.forEach(([a,s,c],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${640+i*230}px;padding:44px 50px;font-size:52px;font-weight:600;line-height:1.2;color:${c};${i==3?'border-color:'+C.red+';':''}${vis(t,a,12.4,40)}">${s}</div>`;});}
 if(t>=12.2&&t<22.4){h+=title(t,12.3,22.4,'A checagem de<br><span class="hl">10 segundos</span>',330,100);
  steps.forEach(([a,s],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${660+i*290}px;height:250px;display:flex;align-items:center;gap:40px;padding:0 50px;border-color:${i==2?C.red:C.lime};${vis(t,a,22.4,0)};transform:scale(${lerp(.85,1,back(pr(t,a,.45)))})">
   <div style="flex:none;width:110px;height:110px;border-radius:55px;background:${i==2?C.red:C.lime};display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:50px;font-weight:700;line-height:1.15">${s}</div></div>`;});}
 if(t>=22.2&&t<28.4){h+=title(t,22.3,28.4,'E peça pra IA:',400,96);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:620px;padding:60px;border-color:${C.lime};font-size:58px;font-weight:600;line-height:1.3;${vis(t,22.5,28.4,40)}">${typed('"Marque com [CONFERIR] tudo que você não tem certeza e me dê o link oficial de cada lei."',t,22.7,30)}${caret(t)}</div>`;}
 if(t>=28.2)h+=dmCta(t,28.3,'Manda pro amigo<br>que usa IA <span class="hl">no trabalho</span>',TOTAL+1);
 return frame(t,TOTAL,8,h);};
window.TOTAL=TOTAL;
