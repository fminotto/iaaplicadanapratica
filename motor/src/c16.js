// Carrossel 16 — 5 mil linhas, 3 gráficos, 20 segundos (versão em carrossel do Reel 16).
const {C}=window.__engine, K=window.__kit;
const lista=(itens)=>itens.map(([s,c],i)=>`<div class="card" style="display:flex;align-items:center;gap:36px;padding:34px 44px;margin-bottom:24px;border-color:${c}">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:44px;font-weight:700;line-height:1.2">${s}</div></div>`).join('');
const bloco=(t,itens)=>`<div class="h" style="top:200px;font-size:88px">${t}</div>`+K.abs(470,'',lista(itens));
const S=[];
S.push(K.capa('5 mil linhas.<br>3 gráficos.<br><span class="hl">20 segundos.</span>','O pedido que faz a IA analisar sua planilha rodando código, e como conferir antes de apresentar.').replace('top:660px','top:700px'));
S.push(K.prompt('O <span class="hl">pedido</span>','"Esta é a base de vendas de 2026. 1. Limpe datas, duplicados e vazios. 2. Cruze vendas por região e por mês. 3. Aponte o que fugiu do padrão e explique."','Funciona no ChatGPT e no Claude: envie o arquivo junto com o pedido.',360));
S.push(K.frase('Ela <span class="hl">roda código</span>.','Em vez de chutar, ela escreve e executa o código das contas, monta os gráficos e aponta a anomalia.'));
S.push(bloco('Antes de<br><span style="color:'+C.red+'">apresentar</span>',[['Peça o código e quantas linhas sobraram após a limpeza',C.lime],['Confira 1 total na mão, na planilha original',C.lime],['Dado de cliente: só na conta aprovada pela empresa',C.orange]]));
S.push(K.cta('Que planilha<br>você entregaria<br>pra <span class="hl">IA analisar</span>?','Responde nos comentários.','comentar'));
window.SLIDES=S; window.TEMA='planilha com IA';
