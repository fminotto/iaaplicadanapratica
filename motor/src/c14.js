// Carrossel 14 — Pesquisa com fontes em 10 minutos (semana 3, tema próprio, nível intermediário).
const {C}=window.__engine, K=window.__kit;
const S=[];
const lista=(itens)=>itens.map(([s,c],i)=>`<div class="card" style="display:flex;align-items:center;gap:36px;padding:36px 44px;margin-bottom:26px;border-color:${c}">
   <div style="flex:none;width:96px;height:96px;border-radius:48px;background:${c};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.bg}">${i+1}</div>
   <div style="font-size:44px;font-weight:700;line-height:1.2">${s}</div></div>`).join('');
S.push(K.capa('Pesquisa com fontes<br>em <span class="hl">10 minutos</span>','O pedido que monta um comparativo de concorrentes, e como conferir cada número antes da reunião.'));
S.push(K.frase('Não é o <span style="color:'+C.red+'">chat comum</span>.','Use o modo de pesquisa aprofundada do ChatGPT, do Gemini ou do Claude. Ele lê dezenas de páginas e cita a fonte de cada informação.',100));
S.push(K.prompt('O <span class="hl">pedido</span>','"Compare [EMPRESA] com 3 concorrentes no Brasil: preço, público, canais de venda e lançamentos de 2026. Monte uma tabela. Cite a fonte de cada número e marque o que não encontrou."','Quanto mais específico o recorte, menos ela enche linguiça.',360));
S.push(`<div class="h" style="top:200px;font-size:88px">Antes da reunião,<br><span class="hl">confira</span></div>`+
  K.abs(470,'',lista([['Abra a fonte de cada número da tabela',C.lime],['Veja a data: dado de 2023 não é de 2026',C.lime],['Fonte que não diz aquilo? <span style="color:'+C.red+'">Tire da tabela.</span>',C.red]])));
S.push(K.frase('O que ela<br><span style="color:'+C.red+'">não vê</span>','Relatório pago, sistema interno e dado que não está publicado. Número fora disso, ela estima, e você precisa saber que é estimativa.',100));
S.push(K.cta('Salva pra próxima<br><span class="hl">análise de<br>mercado</span>','','salvar'));
window.SLIDES=S; window.TEMA='pesquisa com fontes';
