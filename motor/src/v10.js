// Reel 10 — Mito ou verdade: a IA guarda tudo que você conta? (formato de polêmica do 03, tema privacidade).
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta}=window.__engine;
const TOTAL=33;
const facts=[[3.6,'Suas conversas ficam no histórico até você apagar'],[6.2,'Muitos serviços podem usar as conversas pra treinar a IA'],[8.8,'Quase todos deixam desligar isso nas configurações']];
const never=[[12.6,'Senhas'],[14.0,'CPF e dados de clientes'],[15.4,'Contrato sigiloso'],[16.8,'Exames e laudos médicos']];
function toggle(t,a,label,on){const p=on?easeInOut(pr(t,a,.5)):1-easeInOut(pr(t,a,.5));
 return `<div class="card" style="display:flex;align-items:center;gap:40px;padding:44px 50px;margin-bottom:40px">
  <div style="flex:none;width:170px;height:96px;border-radius:48px;background:${p<.5?C.line:C.lime};position:relative"><div style="position:absolute;top:10px;left:${lerp(10,84,p)}px;width:76px;height:76px;border-radius:38px;background:${C.white}"></div></div>
  <div style="font-size:48px;font-weight:700;line-height:1.15">${label}</div></div>`;}
window.render=function(t){let h='';
 if(t<2.6){h+=title(t,0,2.6,'A IA guarda<br>tudo que você<br><span class="hl">conta?</span>',400,120);
  h+=`<div style="position:absolute;left:200px;top:1080px;width:680px;height:200px;border:10px solid ${C.red};border-radius:24px;color:${C.red};font-size:64px;font-weight:900;white-space:nowrap;display:flex;align-items:center;justify-content:center;transform:rotate(${-7+(1-back(pr(t,.5,.5)))*-40}deg) scale(${lerp(2,1,easeOut(pr(t,.5,.4)))});opacity:${clamp(pr(t,.5,.15))*(1-pr(t,2.3,.3))}">MITO OU VERDADE?</div>`;}
 if(t>=2.4&&t<11.4){h+=title(t,2.5,11.4,'<span style="color:'+C.orange+'">Meia</span> verdade.',380,120);
  facts.forEach(([a,s],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${660+i*270}px;padding:44px 50px;font-size:50px;font-weight:700;line-height:1.2;${i==2?'border-color:'+C.lime+';':''}${vis(t,a,11.4,40)}">${s}</div>`;});}
 if(t>=11.2&&t<22.4){h+=title(t,11.3,22.4,'Nunca cole<br><span style="color:'+C.red+'">no chat:</span>',330,104);
  never.forEach(([a,s],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${660+i*220}px;height:180px;display:flex;align-items:center;gap:40px;padding:0 50px;border-color:${C.red};${vis(t,a,22.4,0)};transform:scale(${lerp(.85,1,back(pr(t,a,.45)))})">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${C.red};display:flex;align-items:center;justify-content:center;font-size:60px;font-weight:900;color:${C.bg}">✕</div>
   <div style="font-size:52px;font-weight:700">${s}</div></div>`;});}
 if(t>=22.2&&t<29.4){h+=title(t,22.3,29.4,'Faça hoje:',380,110);
  h+=`<div style="position:absolute;left:70px;right:70px;top:640px;${vis(t,22.5,29.4,40)}">${toggle(t,23.6,'Usar minhas conversas pra treinar o modelo: <span style="color:'+C.red+'">desligado</span>',false)}${toggle(t,26.4,'Chat temporário pro que é sensível: <span class="hl">ligado</span>',true)}</div>`;}
 if(t>=29.2)h+=dmCta(t,29.3,'Manda pra quem<br><span class="hl">cola tudo</span><br>no ChatGPT',TOTAL+1);
 return frame(t,TOTAL,10,h);};
window.TOTAL=TOTAL;
