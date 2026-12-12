// Carrossel 18 — Essa tarefa de 2 horas virou um botão (versão em carrossel do Reel 18).
const {C}=window.__engine, K=window.__kit;
const lista=(itens)=>itens.map(([s,c],i)=>`<div class="card" style="display:flex;align-items:center;gap:36px;padding:34px 44px;margin-bottom:24px;border-color:${c}">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:44px;font-weight:700;line-height:1.2">${s}</div></div>`).join('');
const bloco=(t,itens)=>`<div class="h" style="top:200px;font-size:88px">${t}</div>`+K.abs(470,'',lista(itens));
const S=[];
S.push(K.capa('Essa tarefa<br>de <span style="color:'+C.red+'">2 horas</span><br>virou um <span class="hl">botão</span>.','Como pedir pra IA uma macro que junta 12 abas de planilha, e os cuidados antes de rodar.').replace('top:660px','top:700px'));
S.push(K.frase('Toda segunda,<br><span style="color:'+C.red+'">12 abas</span><br>pra juntar.','Copiar, colar, conferir. Na mão, toda semana.'));
S.push(K.prompt('Peça a <span class="hl">macro</span>','"Escreva uma macro VBA que junte as abas Filial 1 a Filial 12 numa aba Consolidado, com o nome da filial na primeira coluna. Explique cada parte em comentários."','No Excel na web, peça um Office Script em vez de VBA.',360));
S.push(bloco('Como <span class="hl">rodar</span>',[['Alt + F11 abre o editor do VBA',C.lime],['Inserir > Módulo, e cole o código',C.lime],['F5 roda a macro',C.lime]]));
S.push(bloco('Antes, <span style="color:'+C.red+'">3 cuidados</span>',[['Teste numa cópia do arquivo',C.orange],['Confira o total de linhas',C.orange],['Salve como .xlsm (com macro)',C.orange]]));
S.push(K.cta('Qual tarefa do<br>Excel você quer<br><span class="hl">virar um botão</span>?','Responde nos comentários.','comentar'));
window.SLIDES=S; window.TEMA='macro com IA';
