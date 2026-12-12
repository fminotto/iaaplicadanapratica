// Carrossel 20 — Volte das férias com a caixa de entrada triada: automação com IA (semana 3, tema próprio, nível avançado).
const {C}=window.__engine, K=window.__kit;
const S=[];
S.push(K.capa('Volte das férias<br>com a caixa de<br>entrada <span class="hl">triada</span>','Um fluxo em que a IA classifica cada e-mail, resume os urgentes e deixa rascunhos prontos.').replace('top:660px','top:700px').replace('top:250px','top:220px'));
const passos=[['Chega um e-mail',C.gray],['A IA classifica: urgente, responder, ler ou ignorar',C.lime],['Urgente: resumo numa lista pra você',C.blue],['Responder: rascunho salvo, <span style="color:'+C.orange+'">sem enviar</span>',C.orange]];
S.push(`<div class="h" style="top:200px;font-size:88px">O <span class="hl">fluxo</span></div>`+
  K.abs(380,'',passos.map(([s,c],i)=>`<div class="card" style="padding:32px 44px;font-size:44px;font-weight:700;line-height:1.2;border-color:${c}">${s}</div>`+(i<passos.length-1?`<div style="text-align:center;font-size:52px;color:${C.gray};line-height:1.1;margin:4px 0">↓</div>`:'')).join('')));
const ferr=[['Outlook da empresa','Power Automate',C.blue],['Gmail ou Outlook','Zapier ou Make',C.lime]];
S.push(`<div class="h" style="top:200px;font-size:88px">Onde <span class="hl">montar</span></div>`+
  K.abs(420,'',ferr.map(([a,b,c])=>`<div class="card" style="padding:40px 48px;margin-bottom:30px;border-color:${c}"><div style="font-size:36px;font-weight:700;color:${C.gray};margin-bottom:10px">${a}</div><div style="font-size:60px;font-weight:800;color:${c}">${b}</div></div>`).join('')+
  `<div style="margin-top:24px;font-size:42px;font-weight:600;line-height:1.3">Gatilho: "novo e-mail". Depois, a ação de IA da ferramenta com o prompt do próximo slide.</div>`));
S.push(K.prompt('O prompt de <span class="hl">triagem</span>','"Classifique este e-mail em URGENTE, RESPONDER, LER ou IGNORAR. Urgente: prazo em até 48 h ou pedido do meu gestor. Responda só com a categoria e uma frase de resumo."','Troque a regra de urgente pela sua.',360));
S.push(K.frase('Rascunho,<br><span style="color:'+C.red+'">nunca envio</span>.','Deixe a IA só escrever rascunhos. E confirme com o TI se a empresa permite ligar o e-mail corporativo a essas ferramentas.',104));
S.push(K.cta('Manda pra quem<br>vai voltar com<br><span class="hl">300 e-mails</span>','','enviar'));
window.SLIDES=S; window.TEMA='e-mail no automático';
