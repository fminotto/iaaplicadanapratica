// Carrossel 15 — Pare de abrir conversa nova: monte um Projeto (versão em carrossel do Reel 15).
const {C}=window.__engine, K=window.__kit;
const lista=(itens)=>itens.map(([s,c],i)=>`<div class="card" style="display:flex;align-items:center;gap:36px;padding:34px 44px;margin-bottom:24px;border-color:${c}">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:44px;font-weight:700;line-height:1.2">${s}</div></div>`).join('');
const bloco=(t,itens)=>`<div class="h" style="top:200px;font-size:88px">${t}</div>`+K.abs(470,'',lista(itens));
const S=[];
S.push(K.capa('Pare de abrir<br><span style="color:'+C.red+'">conversa nova</span>.','Pra trabalho que se repete, monte um Projeto. O passo a passo está nos slides.'));
S.push(K.frase('Toda vez<br><span style="color:'+C.red+'">do zero</span>.','Quem você é, o modelo do relatório, o tom, os termos da empresa: explicados de novo a cada conversa.'));
S.push(bloco('O que vai no<br><span class="hl">Projeto</span>',[['<b>Instruções fixas:</b> quem você é, formato e tom',C.lime],['<b>Arquivos:</b> o modelo de relatório e o glossário',C.blue],['<b>Um exemplo</b> que deu certo',C.blue]]));
S.push(K.prompt('As <span class="hl">instruções</span>','"Sou analista de compras. Todo relatório segue o modelo anexo: resumo em 3 linhas, tabela por fornecedor e riscos. Tom formal. Use os termos do glossário."','Cole em Instruções do Projeto. Cada conversa nova já começa sabendo isso.',360));
S.push(K.frase('Onde <span class="hl">tem</span>','ChatGPT e Claude: Projetos. Gemini: Gems. Vale pra qualquer tarefa que se repete toda semana.'));
S.push(K.cta('Qual tarefa você<br>repete <span class="hl">toda<br>semana</span>?','Responde nos comentários.','comentar'));
window.SLIDES=S; window.TEMA='projetos';
