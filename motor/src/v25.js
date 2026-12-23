// Reel 25 — Áudio de 5 minutos no WhatsApp virou 3 linhas (semana 4, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,fecho}=window.__engine;
const TOTAL=34;
const ask='"Resuma esta mensagem em 3 linhas: o que a pessoa quer, até quando, e o que eu preciso responder."';
const onda=(t,n=34)=>Array.from({length:n},(_,i)=>`<i style="display:inline-block;width:10px;margin:0 3px;border-radius:5px;background:${C.lime};height:${18+Math.abs(Math.sin(i*1.7+t*3))*60}px"></i>`).join('');
const linhas=[['Quer','o orçamento revisado'],['Prazo','sexta'],['Você responde','se dá pra incluir o frete']];
window.render=function(t){let h='';
 if(t<3){h+=title(t,-1,3,'<span style="color:'+C.red+'">Áudio de<br>5 minutos?</span><br>Leia em <span class="hl">3 linhas</span>.',280,112);
  const m=easeInOut(pr(t,1.3,.5));
  h+=`<div style="position:absolute;left:70px;right:70px;top:860px;padding:34px 40px;border-radius:36px 36px 36px 8px;background:${C.card};border:3px solid ${C.line};display:flex;align-items:center;gap:20px;opacity:${1-m}"><span style="font-size:56px;color:${C.lime}">▶</span><span style="flex:1;display:flex;align-items:center;height:90px;overflow:hidden">${onda(t)}</span><span style="font-size:38px;font-weight:700;color:${C.red}">5:12</span></div>`;
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:860px;padding:38px 46px;border-color:${C.lime};opacity:${m};transform:translateY(${(1-m)*30}px)">${linhas.map(([a,b])=>`<div style="font-size:42px;font-weight:600;line-height:1.5"><span style="color:${C.lime};font-weight:800">${a}:</span> ${b}</div>`).join('')}</div>`;h+=`<div style="position:absolute;left:0;right:0;top:1560px;text-align:center;font-size:40px;font-weight:700;color:${C.gray}">WhatsApp + ChatGPT · Gemini · Claude</div>`;}
 if(t>=2.8&&t<10.2){h+=title(t,2.9,10.2,'1. Tenha o<br><span class="hl">texto</span> do áudio',330,108);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:760px;padding:50px;font-size:46px;font-weight:600;line-height:1.35;${vis(t,3.6,10.2,30)}">Ative a <span class="hl">transcrição de mensagens de voz</span> nas configurações de conversas do WhatsApp e copie o texto.</div>`;}
 if(t>=10&&t<17.2){h+=title(t,10.1,17.2,'2. Cole e<br><span class="hl">peça assim:</span>',330,108);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:700px;padding:54px;border-color:${C.lime};font-size:50px;font-weight:500;line-height:1.4;${vis(t,10.4,17.2,40)}">${typed(ask,t,10.6,24)}${caret(t)}</div>`;}
 if(t>=17&&t<23.2){h+=title(t,17.1,23.2,'O que <span class="hl">volta</span>',330,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:640px;padding:46px 50px;border-color:${C.lime};${vis(t,17.6,23.2,30)}">${linhas.map(([a,b])=>`<div style="font-size:46px;font-weight:600;line-height:1.6"><span style="color:${C.lime};font-weight:800">${a}:</span> ${b}</div>`).join('')}<div style="margin-top:14px;font-size:30px;color:${C.gray}">exemplo fictício</div></div>`;}
 if(t>=23&&t<28.2){h+=title(t,23.1,28.2,'Serve também pra',330,104);
  [['Reunião gravada',C.blue,23.6],['Aula',C.orange,24.2],['Podcast',C.purple,24.8]].forEach(([s,c,a],i)=>{h+=`<div style="position:absolute;left:70px;top:${600+i*170}px;font-size:56px;${pop(t,a)}">${chip(s,c)}</div>`;});}
 if(t>=28)h+=fecho(t,28.1,"Manda pro amigo<br>que só manda<br><span class='hl'>áudio de 5 minutos</span>.",TOTAL+1,"enviar");
 return frame(t,TOTAL,25,h);};
window.TOTAL=TOTAL;
