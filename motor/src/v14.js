// Reel 14 — Manda pro colega que diz que não tem tempo: e-mail difícil em 1 prompt (teste de chamada de envio).
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta}=window.__engine;
const TOTAL=32;
function clock(t){const a=t*300;return `<svg width="280" height="280" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="${C.red}" stroke-width="6"/><path d="M50 50 L50 16" stroke="${C.white}" stroke-width="6" stroke-linecap="round" transform="rotate(${a} 50 50)"/></svg>`;}
const mail='Olá, Marina.<br>A entrega do relatório passa de 10/12 para 17/12: a base de dados chegou incompleta.<br>Pra não atrasar sua reunião, envio na sexta uma prévia com os 3 principais números.<br>Confirmo a data final até quarta.<br>Abraço, Pedro';
window.render=function(t){let h='';
 if(t<2.6){h+=title(t,0,2.6,'<span style="color:'+C.red+'">40 minutos</span><br>pra escrever<br>1 e-mail?',380,120);h+=`<div style="position:absolute;left:400px;top:1110px;${pop(t,.3)}">${clock(t)}</div>`;}
 if(t>=2.4&&t<8.4){h+=title(t,2.5,8.4,'Avisar o cliente<br>que o prazo<br><span style="color:'+C.red+'">atrasou</span>',330,100);
  const s=easeOut(pr(t,5.6,.6));
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:820px;padding:50px;font-size:46px;font-weight:500;color:${C.gray};line-height:1.35;${vis(t,3.4,8.4,40)}">"Oi, então… infelizmente tivemos alguns problemas e acho que talvez não dê pra…"
   <div style="position:absolute;left:30px;right:30px;top:50%;height:10px;border-radius:5px;background:${C.red};transform:scaleX(${s});transform-origin:left"></div></div>`;}
 if(t>=8.2&&t<18.4){h+=title(t,8.3,18.4,'Peça assim:',380,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:600px;padding:56px;border-color:${C.lime};font-size:50px;font-weight:500;line-height:1.4;${vis(t,8.5,18.4,40)}">${typed('"Escreva um e-mail avisando o cliente que o prazo atrasou 1 semana. Tom firme e educado. Motivo em 1 frase, uma alternativa e o próximo passo. Máximo 6 linhas."',t,8.8,20)}${caret(t)}</div>`;}
 if(t>=18.2&&t<26.4){h+=title(t,18.3,26.4,'<span class="hl">30 segundos</span><br>depois:',330,100);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:620px;padding:50px 56px;border-color:${C.lime};font-size:42px;font-weight:500;line-height:1.45;${vis(t,18.6,26.4,40)}">${mail.split('<br>').map((l,i)=>`<div style="margin-bottom:22px;opacity:${clamp(pr(t,19+i*.9,.3))}">${l}</div>`).join('')}</div>
   <div style="position:absolute;left:70px;top:1420px;font-size:28px;color:${C.gray};${vis(t,19,26.4,0)}">Exemplo fictício</div>`;}
 if(t>=26.2)h+=dmCta(t,26.3,'Manda pro colega<br>que diz que <span class="hl">não<br>tem tempo</span>',TOTAL+1);
 return frame(t,TOTAL,14,h);};
window.TOTAL=TOTAL;
