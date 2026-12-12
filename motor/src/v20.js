// Reel 20 — Volte das férias com o e-mail já triado: automação com IA (semana 3, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,meioCta,pergunta}=window.__engine;
const TOTAL=34;
const inbox=[['Contrato precisa de assinatura até amanhã','URGENTE',C.red],['Pode revisar a proposta?','RESPONDER',C.blue],['Newsletter de dezembro','LER',C.gray],['Pedido do gestor: números do trimestre','URGENTE',C.red],['Convite: webinar de vendas','IGNORAR',C.line]];
const passos=[[3.4,'Chega um e-mail',C.gray],[4.4,'A IA classifica',C.lime],[5.6,'Urgente: vira resumo',C.blue],[6.8,'Responder: vira rascunho',C.orange]];
const ask='"Classifique este e-mail em URGENTE, RESPONDER, LER ou IGNORAR. Urgente: prazo em até 48 h ou pedido do meu gestor. Responda só com a categoria e uma frase de resumo."';
window.render=function(t){let h='';
 if(t<3){h+=title(t,0,3,'Volte das férias<br>com o e-mail<br><span class="hl">já triado</span>.',300,112);
  inbox.forEach(([s,tag,c],i)=>{const a=.2+i*.3;h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${860+i*130}px;padding:24px 34px;display:flex;align-items:center;justify-content:space-between;gap:20px;font-size:34px;font-weight:600;${vis(t,a,null,20,.25)}"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s}</span><span style="flex:none;font-size:26px;${pop(t,a+.5,.3)}">${chip(tag,c==C.line?C.gray:c)}</span></div>`;});}
 if(t>=2.8&&t<9.2){h+=title(t,2.9,9.2,'O <span class="hl">fluxo</span>',330,110);
  passos.forEach(([a,s,c],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${540+i*230}px;padding:40px 48px;font-size:52px;font-weight:700;border-color:${c};${vis(t,a,9.2,30)}">${s}</div>`+(i<3?`<div style="position:absolute;left:0;right:0;top:${700+i*230}px;text-align:center;font-size:50px;color:${C.gray};${vis(t,a+.3,9.2,0)}">↓</div>`:'');});}
 if(t>=9&&t<16.2){h+=title(t,9.1,16.2,'O prompt de<br><span class="hl">triagem</span>',300,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:600px;padding:54px;border-color:${C.lime};font-size:48px;font-weight:500;line-height:1.4;${vis(t,9.4,16.2,40)}">${typed(ask,t,9.6,26)}${caret(t)}</div>`;}
 if(t>=16&&t<22.2){h+=title(t,16.1,22.2,'Onde <span class="hl">montar</span>',330,110);
  [['Outlook da empresa','Power Automate',C.blue,16.6],['Gmail ou Outlook','Zapier ou Make',C.lime,17.8]].forEach(([a,b,c,s],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${600+i*330}px;padding:44px 50px;border-color:${c};${vis(t,s,22.2,30)}"><div style="font-size:38px;font-weight:700;color:${C.gray};margin-bottom:12px">${a}</div><div style="font-size:66px;font-weight:800;color:${c}">${b}</div></div>`;});}
 if(t>=22&&t<28.2){h+=title(t,22.1,28.2,'Rascunho,<br><span style="color:'+C.red+'">nunca envio</span>.',330,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:720px;padding:50px;border-color:${C.orange};font-size:50px;font-weight:700;line-height:1.3;${vis(t,22.6,28.2,30)}">E confirme com o <span style="color:${C.orange}">TI</span> se pode ligar o e-mail da empresa.</div>`;}
 if(t>=28)h+=pergunta(t,28.1,'Quantos e-mails<br>você vai achar<br><span class="hl">na volta</span>?',TOTAL+1);
 h+=meioCta(t,20.6,22.1);
 return frame(t,TOTAL,20,h);};
window.TOTAL=TOTAL;
