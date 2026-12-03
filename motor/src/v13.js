// Reel 13 — Pare de pedir "resume": 3 pedidos que funcionam (segundo ângulo do 04, prompts para salvar).
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title}=window.__engine;
const TOTAL=31;
const asks=[[8.4,'O que eu preciso decidir, e até quando?',C.lime],[12.8,'Quais números importam e o que eles dizem?',C.blue],[17.2,'O que pode dar errado? Cite a página.',C.red]];
const bookmark=`<svg width="220" height="286" viewBox="0 0 20 26"><path d="M2 1h16v24l-8-6-8 6z" fill="${C.lime}"/></svg>`;
window.render=function(t){let h='';
 if(t<2.6){h+=title(t,0,2.6,'Pare de pedir<br><span style="color:'+C.red+'">"resume"</span>.',400,124);
  const s=easeOut(pr(t,.9,.5));
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:1050px;padding:50px 60px;font-size:72px;font-weight:700;color:${C.gray};${vis(t,.2,2.6,30)}">"Resume isso"<div style="position:absolute;left:40px;top:50%;height:12px;border-radius:6px;background:${C.red};width:${s*560}px"></div></div>`;}
 if(t>=2.4&&t<7.4){h+=title(t,2.5,7.4,'Resumo genérico =<br>texto menor que<br>você <span style="color:'+C.red+'">ainda tem<br>que ler</span>',380,92);}
 if(t>=7.2&&t<24.4){h+=title(t,7.3,24.4,'3 pedidos que<br><span class="hl">funcionam</span>',330,100);
  asks.forEach(([a,s,c],i)=>{h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:${660+i*300}px;height:260px;display:flex;align-items:center;gap:40px;padding:0 50px;border-color:${c};${vis(t,a,24.4,0)};transform:scale(${lerp(.85,1,back(pr(t,a,.45)))})">
   <div style="flex:none;width:110px;height:110px;border-radius:55px;background:${c};display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:50px;font-weight:700;line-height:1.2">"${s}"</div></div>`;});}
 if(t>=24.2){h+=title(t,24.3,TOTAL+1,'Salva pro<br>próximo<br><span class="hl">documento</span>',460,120);
  h+=`<div style="position:absolute;left:430px;top:1080px;${pop(t,24.8)}">${bookmark}</div>`;}
 return frame(t,TOTAL,13,h);};
window.TOTAL=TOTAL;
