// Carrossel 08 — A IA inventou 6 processos (derivado do Reel 08).
const {C}=window.__engine, K=window.__kit;
const S=[];
S.push(K.capa('A IA inventou<br><span style="color:'+C.red+'">6 processos.</span>','E advogados levaram ao juiz. O caso real e a checagem de 10 segundos pra isso não acontecer com você.').replace('top:660px','top:560px'));
const H=[['Nova York, 2023',C.gray,''],['Advogados citam <b>6 processos</b> pro juiz',C.white,''],['Nenhum existia: <b style="color:'+C.red+'">o ChatGPT inventou</b>',C.white,''],['Multa: <b style="color:'+C.red+'">US$ 5 mil</b>',C.white,C.red]];
S.push(`<div class="h" style="top:200px;font-size:88px">E alguém<br><span class="hl">acreditou</span></div>`+
  K.abs(470,'',H.map(([s,c,b])=>`<div class="card" style="padding:34px 46px;margin-bottom:24px;font-size:48px;font-weight:600;line-height:1.2;color:${c};${b?'border-color:'+b:''}">${s}</div>`).join('')));
S.push(K.frase('Ela completa<br><span class="hl">padrões</span>.','Um nome de processo que parece real é só mais um padrão. Ela não confere se existe.'));
const P=[['Copie o número da lei ou do processo',C.lime],['Busque no site oficial: Planalto ou o tribunal',C.lime],['Não achou? <span style="color:'+C.red+'">Não use.</span>',C.red]];
S.push(`<div class="h" style="top:200px;font-size:88px">A checagem de<br><span class="hl">10 segundos</span></div>`+
  K.abs(470,'',P.map(([s,c],i)=>`<div class="card" style="display:flex;align-items:center;gap:36px;padding:36px 44px;margin-bottom:26px;border-color:${c}">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:46px;font-weight:700;line-height:1.15">${s}</div></div>`).join('')));
S.push(K.prompt('E peça <span class="hl">sempre:</span>','"Marque com [CONFERIR] tudo que você não tem certeza e me dê o link oficial de cada lei ou decisão citada."','Mesmo assim, abra cada link: link inventado também parece real.'));
S.push(K.cta('Manda pro amigo<br>que usa IA<br><span class="hl">no trabalho</span>','','enviar'));
window.SLIDES=S; window.TEMA='a IA inventou';
