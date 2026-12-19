// Carrossel 28 — Retrospectiva do seu ano de trabalho em 5 minutos (versão em carrossel do Reel 28).
const {C,chip}=window.__engine, K=window.__kit;
const S=[];
S.push(K.capa('Seu ano de<br>trabalho em<br><span class="hl">5 minutos</span>.','A retrospectiva pra avaliação, LinkedIn e pedido de aumento.').replace('top:660px','top:700px').replace('top:250px','top:220px'));
S.push(`<div class="h" style="top:200px;font-size:88px">Junte o que<br><span class="hl">você já tem</span></div>`+K.abs(560,'display:flex;flex-direction:column;gap:30px;font-size:56px;align-items:flex-start',[['E-mails enviados',C.blue],['Agenda',C.orange],['Anotações',C.purple],['Relatórios',C.lime]].map(([s,c])=>chip(s,c)).join('')));
S.push(K.prompt('O <span class="hl">pedido</span>','"Aqui estão minhas anotações do ano: [COLE]. Monte uma retrospectiva: as 5 maiores entregas, o resultado de cada uma em número, o que aprendi e o que quero em 2027. Pergunte o que faltar em vez de inventar."','',330));
const ent=[['Migração do sistema','3 semanas antes do prazo'],['Relatório trimestral','4 entregas, 0 atraso'],['2 pessoas treinadas','as duas já tocam projetos']];
S.push(`<div class="h" style="top:200px;font-size:88px">O que <span class="hl">volta</span></div>`+K.abs(420,'',`<div class="card" style="padding:44px 50px;border-color:${C.lime}">${ent.map(([a,b])=>`<div style="margin:14px 0"><div style="font-size:48px;font-weight:800">${a}</div><div style="font-size:38px;font-weight:600;color:${C.lime}">${b}</div></div>`).join('')}</div><div style="margin-top:24px;font-size:32px;color:${C.gray}">Exemplo fictício.</div>`));
S.push(K.frase('Número <span style="color:'+C.red+'">chutado</span>,<br>corrija.','Se ela inventar um resultado, troque pelo real. Quem vai ler é o seu gestor.',112));
S.push(K.cta('Qual foi a sua<br>maior entrega<br>de <span class="hl">2026</span>?','Responde nos comentários.','comentar'));
window.SLIDES=S; window.TEMA='retrospectiva 2026';
