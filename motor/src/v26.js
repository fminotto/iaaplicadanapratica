// Reel 26 — Caso real: jornais publicaram uma lista de livros inventada pela IA (semana 4, gancho "manchete provocadora com virada").
// Fonte: NPR, 20/05/2025 — https://www.npr.org/2025/05/20/nx-s1-5405022/fake-summer-reading-list-ai
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,chip,fecho}=window.__engine;
const TOTAL=35;
const lista=[['Tidewater Dreams','Isabel Allende',1],['Dandelion Wine','Ray Bradbury',0],['The Rainmakers','Percival Everett',1],['Bonjour Tristesse','Françoise Sagan',0]];
window.render=function(t){let h='';
 if(t<3){h+=title(t,-1,3,'O jornal indicou<br>15 livros.<br><span style="color:'+C.red+'">10 não existiam.</span>',280,108);
  for(let i=0;i<15;i++){const f=i>=5,k=f&&t>1+(i-5)*.09;h+=`<div style="position:absolute;left:${90+(i%5)*184}px;top:${740+Math.floor(i/5)*250}px;width:164px;height:222px;border-radius:12px 20px 20px 12px;background:${k?C.bg:[C.blue,C.purple,C.orange,C.lime,C.blue][(i*2)%5]};border:4px ${k?'dashed '+C.red:'solid transparent'};display:flex;align-items:center;justify-content:center;font-size:96px;font-weight:900;color:${C.red}">${k?'✕':''}</div>`;}}
 if(t>=2.8&&t<9.2){h+=title(t,2.9,9.2,'Maio de 2025.',330,112);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:560px;padding:50px;font-size:48px;font-weight:600;line-height:1.35;${vis(t,3.5,9.2,30)}">Chicago Sun-Times e Philadelphia Inquirer: lista de leitura de verão com <span class="hl">15 livros</span>.</div>`;
  h+=`<div style="position:absolute;left:70px;right:70px;top:1040px;font-size:96px;font-weight:900;color:${C.red};${pop(t,5.6)}">Só 5 eram reais.</div>`;}
 if(t>=9&&t<15.2){h+=title(t,9.1,15.2,'Isabel Allende<br><span style="color:'+C.red+'">nunca escreveu</span><br>esse livro.',330,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:860px;padding:44px 50px;border-color:${C.red};font-size:56px;font-weight:800;${vis(t,9.9,15.2,30)}">"Tidewater Dreams"<div style="margin-top:10px;font-size:34px;font-weight:600;color:${C.gray}">descrito como o "primeiro romance climático" dela</div></div>`;}
 if(t>=15&&t<21.2){h+=title(t,15.1,21.2,'O autor da lista<br><span class="hl">admitiu</span>:',330,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:760px;padding:50px;font-size:52px;font-weight:700;line-height:1.3;${vis(t,15.8,21.2,30)}">usou IA e <span style="color:${C.red}">não conferiu</span>.<div style="margin-top:20px;font-size:32px;font-weight:600;color:${C.gray}">Fonte: NPR, 20/05/2025</div></div>`;}
 if(t>=21&&t<29.2){h+=title(t,21.1,29.2,'A checagem de<br><span class="hl">10 segundos</span>',330,108);
  [['Busque título + autor',C.lime,21.8],['Não achou em livraria nem na editora?',C.orange,22.9],['Não existe.',C.red,24]].forEach(([s,c,a],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${640+i*220}px;padding:38px 46px;border-color:${c};font-size:48px;font-weight:700;${vis(t,a,29.2,26)}">${s}</div>`;});}
 if(t>=29)h+=fecho(t,29.1,"Manda pro amigo<br>que copia a IA<br><span class='hl'>sem conferir</span>.",TOTAL+1,"enviar");
 return frame(t,TOTAL,26,h);};
window.TOTAL=TOTAL;
