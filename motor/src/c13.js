// Carrossel 13 — Pare de pedir "resume": 3 pedidos que funcionam (derivado do Reel 13).
const {C}=window.__engine, K=window.__kit;
const S=[];
S.push(K.capa('Pare de pedir<br><span style="color:'+C.red+'">"resume"</span>.','3 pedidos que devolvem o que você vai usar. Estão nos slides 3, 4 e 5.').replace('top:660px','top:560px'));
S.push(K.frase('Resumo genérico<br>é um texto menor<br>que você <span style="color:'+C.red+'">ainda<br>tem que ler</span>.','Peça a resposta que você vai usar, não uma versão menor do documento.',92));
const P=[['Decisões',C.lime,'"O que eu preciso decidir, e até quando?"','Vira uma lista de ação, não um texto pra reler.'],
 ['Números',C.blue,'"Quais números importam e o que eles dizem?"','Você vê o resultado sem caçar tabela.'],
 ['Riscos',C.red,'"O que pode dar errado? Cite a página."','Com a página, você confere em segundos se ela não inventou.']];
P.forEach(([n,c,ex,why],i)=>S.push(K.item(`PEDIDO ${i+1} DE 3`,n,c,'','COLE ISSO',ex,why)));
S.push(K.cta('Salva pro<br>próximo<br><span class="hl">documento</span>','','salvar').replace('top:760px','top:820px'));
window.SLIDES=S; window.TEMA='pare de pedir resume';
