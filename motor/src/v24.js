// Reel 24 — Mensagem de boas festas que não parece corrente (semana 4, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,fecho}=window.__engine;
const TOTAL=35;
const ask='"Escreva mensagens curtas de boas festas, em tom profissional e próximo. Pra cada pessoa, use o que eu lembro dela: [NOME: o que fizemos juntos este ano]. Máximo 3 linhas, sem clichê de Natal."';
const ex=[['Equipe','"Ano puxado, e vocês seguraram o fechamento de março sem perder o humor. Obrigado. Boas festas!"',C.lime],['Cliente','"Obrigado pela parceria no projeto do novo site. Que 2027 venha com o mesmo ritmo."',C.blue]];
window.render=function(t){let h='';
 if(t<3){h+=title(t,-1,3,'"Que este<br>novo ano..."<br><span style="color:'+C.red+'">Pare aí.</span>',280,116);
  ['Fornecedor','Banco','Ex-colega','RH'].forEach((q,i)=>{const a=-.5+i*.4;h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${780+i*185}px;padding:24px 40px;border-color:${t>1.7?C.red:C.line};${pop(t,a,.35)}"><div style="font-size:30px;font-weight:700;color:${C.gray}">${q}</div><div style="font-size:38px;font-weight:600;${t>1.7?'text-decoration:line-through;color:'+C.gray:''}">Que este novo ano traga paz, saúde...</div></div>`;});h+=`<div style="position:absolute;left:0;right:0;top:1560px;text-align:center;font-size:40px;font-weight:700;color:${C.gray}">ChatGPT · Gemini · Claude</div>`;}
 if(t>=2.8&&t<8.2){h+=title(t,2.9,8.2,'O segredo:<br><span class="hl">1 lembrança real</span><br>de cada pessoa.',380,108);}
 if(t>=8&&t<17.2){h+=title(t,8.1,17.2,'Peça <span class="hl">assim:</span>',330,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:540px;padding:52px;border-color:${C.lime};font-size:46px;font-weight:500;line-height:1.4;${vis(t,8.4,17.2,40)}">${typed(ask,t,8.6,28)}${caret(t)}</div>`;}
 if(t>=17&&t<23.2){h+=title(t,17.1,23.2,'O que <span class="hl">sai</span>',300,110);
  ex.forEach(([q,s,c],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${540+i*420}px;padding:40px 46px;border-color:${c};${vis(t,17.6+i*1.1,23.2,30)}"><div style="font-size:32px;font-weight:700;color:${c};margin-bottom:12px">${q}</div><div style="font-size:42px;font-weight:500;line-height:1.35">${s}</div></div>`;});}
 if(t>=23&&t<29.2){h+=title(t,23.1,29.2,'Leia em<br><span class="hl">voz alta</span>.',330,116);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:740px;padding:50px;font-size:48px;font-weight:600;line-height:1.35;${vis(t,23.7,29.2,30)}">Não soa como você? Peça: <span class="hl">"mais curto, do meu jeito"</span>.</div>`;}
 if(t>=29)h+=fecho(t,29.1,"Manda pra quem<br>vai escrever a<br><span class='hl'>mensagem da equipe</span>.",TOTAL+1,"enviar");
 return frame(t,TOTAL,24,h);};
window.TOTAL=TOTAL;
