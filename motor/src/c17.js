// Carrossel 17 — O melhor prompt não é você que escreve (versão em carrossel do Reel 17).
const {C}=window.__engine, K=window.__kit;
const lista=(itens)=>itens.map(([s,c],i)=>`<div class="card" style="display:flex;align-items:center;gap:36px;padding:34px 44px;margin-bottom:24px;border-color:${c}">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:44px;font-weight:700;line-height:1.2">${s}</div></div>`).join('');
const bloco=(t,itens)=>`<div class="h" style="top:200px;font-size:88px">${t}</div>`+K.abs(470,'',lista(itens));
const S=[];
S.push(K.capa('O melhor prompt<br><span style="color:'+C.red+'">não é você</span><br>que escreve.','É a IA, depois de te entrevistar. O pedido está no slide 3.').replace('top:660px','top:700px'));
S.push(K.frase('Prompt do zero,<br><span style="color:'+C.red+'">resposta<br>genérica</span>.','Faltam objetivo, público, formato e exemplo. A IA pergunta isso melhor do que você lembra de escrever.',96));
S.push(K.prompt('Cole <span class="hl">isso</span>','"Quero um prompt pra [tarefa]. Antes de escrever, me faça 5 perguntas, uma por vez, sobre objetivo, público, formato e exemplos. Depois escreva o prompt final com [CAMPOS] pra eu preencher."','',360));
S.push(bloco('Ela vai<br><span class="hl">perguntar</span>',[['Pra quem é?',C.lime],['O que vão decidir com isso?',C.lime],['Tem um exemplo que deu certo?',C.lime]]));
S.push(K.frase('Salve como<br><span class="hl">modelo</span>.','Na próxima vez, só troque os [CAMPOS]. O prompt bom fica pronto pra sempre.'));
S.push(K.cta('Pra qual tarefa<br>você quer<br><span class="hl">esse prompt</span>?','Responde nos comentários.','comentar'));
window.SLIDES=S; window.TEMA='a IA te entrevista';
