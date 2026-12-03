// Reel 11 — Reunião de 1 hora virou ata em 30 segundos (dor concreta com número, a partir do 02).
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta}=window.__engine;
const TOTAL=31;
const lines=['Ana: então, sobre a campanha, eu acho que…','Leo: mas e o orçamento do evento?','Ana: dá pra cortar, se o jurídico aprovar…','Bia: quem fica com o briefing?','Leo: a gente volta nisso depois…','Ana: eu faço até sexta, pode ser?','Bia: e a data de lançamento, fica dia 15?'];
function clock(t){const a=t*360;return `<svg width="300" height="300" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="${C.lime}" stroke-width="6"/><path d="M50 50 L50 16" stroke="${C.white}" stroke-width="6" stroke-linecap="round" transform="rotate(${a} 50 50)"/><path d="M50 50 L72 50" stroke="${C.white}" stroke-width="6" stroke-linecap="round" transform="rotate(${a/12} 50 50)"/></svg>`;}
const ata=[['Decisões',C.lime,['Lançamento fica no dia 15','Verba do evento vai pra campanha']],['Quem faz o quê',C.blue,['Ana: briefing até sexta','Leo: novo orçamento até terça']],['Pendente',C.orange,['Aprovação do jurídico']]];
window.render=function(t){let h='';
 if(t<2.6){h+=title(t,0,2.6,'Reunião de<br><span class="hl">1 hora</span>.<br>Ata em 30 segundos.',360,108);h+=`<div style="position:absolute;left:390px;top:1120px;${pop(t,.3)}">${clock(t)}</div>`;}
 if(t>=2.4&&t<7.4){h+=title(t,2.5,7.4,'Pegue a<br><span class="hl">transcrição</span>',330,104);
  const sc=easeInOut(pr(t,3,4.4))*260;
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:640px;height:900px;overflow:hidden;padding:44px 50px;${vis(t,2.7,7.4,40)}"><div style="transform:translateY(${-sc}px)">`+
   lines.concat(lines).map(l=>`<div style="font-size:40px;font-weight:500;color:${C.gray};margin-bottom:34px;line-height:1.25">${l}</div>`).join('')+`</div></div>
   <div style="position:absolute;left:70px;top:1580px;font-size:30px;color:${C.gray};${vis(t,3,7.4,0)}">Do Meet, Teams ou Zoom, ou de uma gravação feita com permissão</div>`;}
 if(t>=7.2&&t<16.4){h+=title(t,7.3,16.4,'E cole:',380,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:620px;padding:56px;border-color:${C.lime};font-size:54px;font-weight:500;line-height:1.4;${vis(t,7.5,16.4,40)}">${typed('"Transforme esta transcrição em ata: decisões, quem faz o quê até quando e o que ficou pendente. Máximo 1 página."',t,7.8,22)}${caret(t)}</div>`;}
 if(t>=16.2&&t<26.4){h+=title(t,16.3,26.4,'Pronto:',330,104);
  let y=520;
  ata.forEach(([n,c,it],gi)=>{const a=17.2+gi*2.4;h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${y}px;padding:30px 44px;border-color:${c};${vis(t,a,26.4,50)}"><div style="font-size:44px;font-weight:800;color:${c};margin-bottom:10px">${n}</div>`+
   it.map((x,i)=>`<div style="font-size:40px;font-weight:500;margin:8px 0;opacity:${clamp(pr(t,a+.3+i*.25,.2))}">• ${x}</div>`).join('')+`</div>`;y+=it.length*64+150;});
  h+=`<div style="position:absolute;left:70px;top:${y+10}px;font-size:28px;color:${C.gray};${vis(t,17.2,26.4,0)}">Exemplo fictício</div>`;}
 if(t>=26.2)h+=dmCta(t,26.3,'Manda pra quem<br>sempre fica<br><span class="hl">com a ata</span>',TOTAL+1);
 return frame(t,TOTAL,11,h);};
window.TOTAL=TOTAL;
