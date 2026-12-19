// Carrossel 23 — Saindo de férias: as 3 mensagens em 1 prompt (versão em carrossel do Reel 23).
const {C}=window.__engine, K=window.__kit;
const lista=(itens)=>itens.map(([s,c],i)=>`<div class="card" style="display:flex;align-items:center;gap:36px;padding:34px 44px;margin-bottom:24px;border-color:${c}">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:44px;font-weight:700;line-height:1.2">${s}</div></div>`).join('');
const S=[];
S.push(K.capa('Saindo de férias?<br><span class="hl">1 prompt</span><br>faz as 3.','Resposta automática, passagem de bastão e a lista do que fechar antes de sair.').replace('top:660px','top:700px'));
S.push(`<div class="h" style="top:200px;font-size:88px">As <span class="hl">3 mensagens</span></div>`+K.abs(450,'',lista([['Resposta automática, com quem procurar',C.lime],['E-mail de passagem pro colega, item por item',C.blue],['Lista do que fechar antes de sair',C.orange]])));
S.push(K.prompt('O <span class="hl">pedido</span>','"Vou sair de férias de [DATA] a [DATA]. Minhas pendências: [COLE]. Escreva: 1) a resposta automática, curta, com quem procurar; 2) um e-mail de passagem pro [COLEGA], com status e próximo passo de cada item; 3) o que eu preciso fechar antes de sair."','',330));
S.push(`<div class="h" style="top:200px;font-size:88px">A resposta<br><span class="hl">automática</span></div>`+K.abs(520,'',`<div class="card" style="padding:50px;font-size:46px;font-weight:500;line-height:1.4">"Estou de férias até 06/01. Contratos: fale com a Ana. Financeiro: com o Paulo. Respondo quando voltar."</div><div style="margin-top:24px;font-size:32px;color:${C.gray}">Exemplo fictício.</div>`));
S.push(K.frase('Antes de<br><span style="color:'+C.orange+'">enviar</span>','Confira nomes e datas, tire o que for confidencial e avise o colega antes de colocar o nome dele na resposta automática.',112));
S.push(K.cta('Quantos dias de<br>folga você vai<br><span class="hl">tirar</span>?','Responde nos comentários.','comentar'));
window.SLIDES=S; window.TEMA='férias com IA';
