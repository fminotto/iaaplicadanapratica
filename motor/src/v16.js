// Reel 16 — 5 mil linhas, 3 gráficos, 20 segundos: análise de planilha com a IA rodando código (semana 3, gancho "resultado na tela").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta,chip,meioCta,pergunta}=window.__engine;
const TOTAL=34;
const ask='"Esta é a base de vendas de 2026. 1. Limpe datas, duplicados e vazios. 2. Cruze vendas por região e por mês. 3. Aponte o que fugiu do padrão e explique."';
const code=['df = pd.read_excel("vendas.xlsx")','df = df.drop_duplicates().dropna()','df.groupby(["regiao","mes"])["valor"].sum()','# anomalia: queda maior que 2 desvios'];
const reg=[['Sudeste',.92],['Sul',.48],['Nordeste',.66],['Norte',.34],['C.-Oeste',.41]];
const mes=[.55,.6,.58,.66,.7,.68,.74,.72,.76,.47,.71,.78];
function grid(t){const off=(t*900)%90;let r='';for(let i=0;i<9;i++){r+=`<div style="display:flex;gap:8px;margin-bottom:8px;transform:translateY(${-off}px)">${[180,120,220,140,160].map(w=>`<div style="width:${w}px;height:70px;border-radius:8px;background:${C.card};border:2px solid ${C.line}"></div>`).join('')}</div>`;}return r;}
function bars(t,a,x,y,w,hh){return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${hh}px;display:flex;align-items:flex-end;gap:14px">${reg.map(([n,v],i)=>`<div style="flex:1;height:${v*hh*easeOut(pr(t,a+i*.08,.5))}px;border-radius:10px 10px 0 0;background:${n=='Sul'?C.red:C.lime}"></div>`).join('')}</div>`;}
function line(t,a,x,y,w,hh){const p=easeOut(pr(t,a,1));const pts=mes.map((v,i)=>`${x+i*w/11},${y+hh-v*hh}`).join(' ');
 return `<svg style="position:absolute;left:0;top:0" width="1080" height="1920"><polyline points="${pts}" fill="none" stroke="${C.blue}" stroke-width="8" stroke-linejoin="round" stroke-dasharray="2000" stroke-dashoffset="${2000*(1-p)}"/>
  <circle cx="${x+9*w/11}" cy="${y+hh-mes[9]*hh}" r="${18*clamp(pr(t,a+.9,.2))}" fill="${C.red}"/></svg>`;}
window.render=function(t){let h='';
 if(t<3){h+=title(t,0,3,'5 mil linhas.<br>3 gráficos.<br><span class="hl">20 segundos.</span>',300,116);
  const m=easeInOut(pr(t,1.3,.6));
  h+=`<div style="position:absolute;left:70px;top:860px;height:560px;overflow:hidden;opacity:${1-m}">${grid(t)}</div>`;
  if(t>1.3){h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:860px;height:560px;opacity:${m}"></div>`+bars(t,1.5,130,900,820,480);}}
 if(t>=2.8&&t<9.2){h+=title(t,2.9,9.2,'Envie a planilha<br>e peça <span class="hl">assim:</span>',330,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:640px;padding:54px;border-color:${C.lime};font-size:48px;font-weight:500;line-height:1.4;${vis(t,3.2,9.2,40)}">${typed(ask,t,3.4,30)}${caret(t)}</div>`;}
 if(t>=9&&t<19.2){h+=title(t,9.1,19.2,'Ela <span class="hl">roda código</span><br>pra fazer as contas',300,100);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:560px;padding:40px 44px;font-family:monospace;font-size:31px;line-height:1.6;color:${C.lime};${vis(t,9.4,19.2,30)}">${code.map((l,i)=>`<div style="opacity:${clamp(pr(t,9.8+i*.7,.25))};${l[0]=='#'?'color:'+C.gray:''}">${l}</div>`).join('')}</div>`;
  if(t>12.6){h+=`<div class="card" style="position:absolute;left:70px;width:440px;top:960px;height:420px;${vis(t,12.6,19.2,20)}"><div style="position:absolute;left:30px;top:24px;font-size:28px;font-weight:700;color:${C.gray}">POR REGIÃO</div></div>`+bars(t,12.9,110,1040,360,300);
   h+=`<div class="card" style="position:absolute;right:70px;width:440px;top:960px;height:420px;${vis(t,13.4,19.2,20)}"><div style="position:absolute;left:30px;top:24px;font-size:28px;font-weight:700;color:${C.gray}">POR MÊS</div></div>`+(t<19.2?line(t,13.7,600,1050,360,280):'');
   h+=`<div style="position:absolute;left:70px;right:70px;top:1430px;font-size:46px;font-weight:700;${pop(t,15.4)}">${chip('Sul, outubro: −38%',C.red)} <span style="font-size:36px;color:${C.gray};font-weight:600">fugiu do padrão</span></div>`;}
  h+=`<div style="position:absolute;left:70px;top:1560px;font-size:28px;color:${C.gray};${vis(t,13,19.2,0)}">Exemplo fictício</div>`;}
 if(t>=19&&t<26.2){h+=title(t,19.1,26.2,'Antes de<br><span style="color:'+C.red+'">apresentar:</span>',330,104);
  [['Peça: "mostre o código e quantas linhas sobraram depois da limpeza"',19.8],['Confira 1 total na mão, na planilha original',21.6]].forEach(([s,a],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${660+i*330}px;display:flex;align-items:center;gap:36px;padding:44px 48px;border-color:${C.lime};${vis(t,a,26.2,40)}"><div style="flex:none;width:96px;height:96px;border-radius:48px;background:${C.lime};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div><div style="font-size:48px;font-weight:700;line-height:1.2">${s}</div></div>`;});}
 if(t>=26&&t<29.2){h+=title(t,26.1,29.2,'Dado de cliente?',400,104);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:620px;padding:50px;border-color:${C.orange};font-size:52px;font-weight:700;line-height:1.25;${vis(t,26.4,29.2,30)}">Só na conta corporativa <span style="color:${C.orange}">aprovada pela empresa</span>.</div>`;}
 if(t>=29)h+=pergunta(t,29.1,'Que planilha você<br>entregaria pra <span class="hl">IA analisar</span>?',TOTAL+1);
 h+=meioCta(t,17.5,19.1);
 return frame(t,TOTAL,16,h);};
window.TOTAL=TOTAL;
