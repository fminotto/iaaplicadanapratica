// Carrossel 21 — Ensaie a avaliação com a IA no papel do gestor (versão em carrossel do Reel 21).
const {C}=window.__engine, K=window.__kit;
const lista=(itens)=>itens.map(([s,c],i)=>`<div class="card" style="display:flex;align-items:center;gap:36px;padding:34px 44px;margin-bottom:24px;border-color:${c}">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:44px;font-weight:700;line-height:1.2">${s}</div></div>`).join('');
const bloco=(t,itens)=>`<div class="h" style="top:200px;font-size:88px">${t}</div>`+K.abs(470,'',lista(itens));
const S=[];
S.push(K.capa('Ensaie a<br><span class="hl">avaliação</span><br>antes dela.','A IA faz o papel do seu gestor, pergunta o difícil e dá nota pras suas respostas.').replace('top:660px','top:700px'));
S.push(K.frase('A IA pode ser o<br><span style="color:'+C.red+'">chefe mais<br>exigente</span> que<br>você já teve.','E é exatamente isso que você quer antes da avaliação de fim de ano.',92));
S.push(K.prompt('O <span class="hl">pedido</span>','"Aja como meu gestor na avaliação anual. Meu cargo: [CARGO]. Minhas entregas: [LISTA]. Seja exigente, questione meus números, uma pergunta por vez. No fim, dê nota de 0 a 10 pra cada resposta e diga como melhorar."','',330));
S.push(bloco('Ela vai<br><span style="color:'+C.red+'">cobrar</span>',[['Por que essa meta não foi batida?',C.red],['Qual foi seu maior erro do ano?',C.red],['O que você fez pra compensar?',C.red]]));
S.push(K.frase('Depois,<br><span class="hl">inverta</span>.','Peça a melhor resposta pra cada pergunta, usando os seus dados. E treine em voz alta.'));
S.push(K.cta('Qual pergunta da<br>avaliação você<br><span class="hl">mais teme</span>?','Responde nos comentários.','comentar'));
window.SLIDES=S; window.TEMA='avaliação com IA';
