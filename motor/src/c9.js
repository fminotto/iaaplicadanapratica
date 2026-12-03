// Carrossel 09 — Contrato de 30 páginas: a pegadinha em 1 prompt (derivado do Reel 09).
const {C}=window.__engine, K=window.__kit;
const S=[];
S.push(K.capa('Contrato de<br><span class="hl">30 páginas</span><br>pra assinar hoje?','Ache a pegadinha em 1 prompt. Tá no slide 2.').replace('top:660px','top:760px'));
S.push(K.prompt('O prompt:','"Revise este contrato do meu lado. Aponte <span style="color:'+C.red+'">multas</span>, <span style="color:'+C.orange+'">prazos</span>, <span style="color:'+C.red+'">renovação automática</span> e o que eu não posso fazer. <span class="hl">Cite a cláusula de cada item.</span>"','Anexa o PDF e cola o prompt. Funciona no ChatGPT, no Claude e no Gemini.'));
const F=[['Cláusula 8.3','Renovação automática por 12 meses'],['Cláusula 11.1','Multa de 3 mensalidades se cancelar'],['Cláusula 14.2','Reajuste anual sem teto definido']];
S.push(`<div class="h" style="top:200px;font-size:88px">O que ela<br><span style="color:${C.red}">encontra</span></div>`+
  K.abs(470,'',F.map(([c,s])=>`<div class="card" style="padding:30px 44px;margin-bottom:24px;border-color:${C.red}"><div style="font-size:32px;font-weight:800;color:${C.red};margin-bottom:6px">${c}</div><div style="font-size:46px;font-weight:700;line-height:1.15">${s}</div></div>`).join('')+`<div style="font-size:28px;color:${C.gray}">Exemplo fictício.</div>`));
const A=[['Aluguel','multa por sair antes, reajuste e quem paga cada conserto'],['Academia ou assinatura','fidelidade, multa de cancelamento e renovação automática'],['Contrato de trabalho','jornada, exclusividade e cláusula de não concorrência']];
S.push(`<div class="h" style="top:200px;font-size:88px">Adapte ao<br><span class="hl">seu contrato</span></div>`+
  K.abs(470,'',A.map(([d,p])=>`<div class="card" style="padding:30px 44px;margin-bottom:24px"><div style="font-size:42px;font-weight:800;color:${C.lime}">${d}</div><div style="font-size:38px;font-weight:500;margin-top:8px;line-height:1.3">"Aponte ${p}."</div></div>`).join('')));
S.push(K.frase('Não substitui<br>o advogado.','Mas você chega sabendo o que perguntar, com a cláusula de cada dúvida na mão.'));
S.push(K.cta('Manda pra quem vai<br><span class="hl">assinar contrato</span><br>esse mês','','enviar'));
window.SLIDES=S; window.TEMA='contrato de 30 páginas';
