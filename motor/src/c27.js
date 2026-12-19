// Carrossel 27 — Metas de 2027: a IA quebra a meta em plano semanal (versão em carrossel do Reel 27).
const {C}=window.__engine, K=window.__kit;
const S=[];
S.push(K.capa('1 meta.<br><span class="hl">52 semanas</span>.','O prompt que transforma a meta de 2027 em tarefa de cada semana.').replace('top:660px','top:560px'));
S.push(K.frase('Meta que não vira<br><span class="hl">tarefa da semana</span><br>fica no papel.','A IA faz a parte chata: quebrar em trimestres e em semanas.',96));
S.push(K.prompt('O <span class="hl">pedido</span>','"Minha meta pra 2027: [META]. Tenho [X] horas por semana. Quebre em metas por trimestre e na tarefa de cada semana do 1º trimestre. Diga como medir o progresso e o que fazer se eu atrasar uma semana."','',330));
const tri=[['T1','3 livros',C.lime],['T2','3 livros',C.blue],['T3','3 livros',C.orange],['T4','3 livros',C.purple]];
S.push(`<div class="h" style="top:200px;font-size:88px">Ler 12 livros<br>vira <span class="hl">isto</span></div>`+K.abs(500,'display:grid;grid-template-columns:1fr 1fr;gap:28px',tri.map(([a,b,c])=>`<div class="card" style="padding:36px;border-color:${c}"><div style="font-size:72px;font-weight:900;color:${c}">${a}</div><div style="font-size:44px;font-weight:700">${b}</div></div>`).join(''))+K.abs(1020,'font-size:40px;font-weight:600;line-height:1.3','Semana 1: escolher os 12 títulos. Semana 2: 20 páginas por dia.<div style="margin-top:12px;font-size:30px;color:'+C.gray+'">Exemplo fictício.</div>'));
S.push(K.frase('Hoje <span class="hl">mesmo</span>','Ponha as 13 primeiras semanas na agenda. Todo domingo, peça: "atrasei, replaneje".',116));
S.push(K.cta('Qual a sua<br>meta número 1<br>pra <span class="hl">2027</span>?','Responde nos comentários.','comentar'));
window.SLIDES=S; window.TEMA='metas 2027';
