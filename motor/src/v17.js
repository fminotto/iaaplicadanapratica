// Reel 17 — O melhor prompt não é você que escreve: a IA te entrevista e escreve o prompt (semana 3, gancho "manchete provocadora com virada").
const {C,clamp,lerp,easeOut,easeInOut,back,pr,vis,pop,typed,caret,frame,title,dmCta,chip,meioCta,pergunta}=window.__engine;
const TOTAL=36;
const meta='"Quero um prompt pra [tarefa]. Antes de escrever, me faça 5 perguntas, uma por vez, sobre objetivo, público, formato e exemplos. Depois escreva o prompt final."';
const conv=[[14.5,'ia','1. Pra quem é o relatório?'],[15.6,'eu','Diretoria. Leitura de 2 minutos.'],[16.9,'ia','2. O que eles decidem com ele?'],[18.0,'eu','Se mantêm o fornecedor.'],[19.3,'ia','3. Tem um exemplo que deu certo?'],[20.4,'eu','Esse, de outubro: (cola o texto)']];
const tpl='Você é analista de compras. Escreva para a diretoria, em até 2 minutos de leitura. Dados da semana: <b style="color:#C6FF3D">[COLE AQUI]</b>. Fornecedor em foco: <b style="color:#C6FF3D">[NOME]</b>. Siga o exemplo anexo e termine com uma recomendação: manter ou trocar.';
const old='Faça um relatório sobre o fornecedor';
window.render=function(t){let h='';
 if(t<3){h+=title(t,0,3,'O melhor prompt<br><span style="color:'+C.red+'">não é você</span><br>que escreve.',340,112);
  const n=Math.max(0,old.length-Math.floor(clamp(t-.2,0,3)*22));
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:1020px;padding:50px;font-size:48px;font-weight:600;color:${C.gray};${vis(t,0,3,20,.2)}">${old.slice(0,n)}${caret(t)}</div>`;}
 if(t>=2.8&&t<6.2){h+=title(t,2.9,6.2,'É a IA,<br>depois de<br><span class="hl">te entrevistar.</span>',380,116);}
 if(t>=6&&t<14.2){h+=title(t,6.1,14.2,'Cole <span class="hl">isso:</span>',360,110);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:580px;padding:54px;border-color:${C.lime};font-size:50px;font-weight:500;line-height:1.4;${vis(t,6.4,14.2,40)}">${typed(meta,t,6.6,30)}${caret(t)}</div>`;}
 if(t>=14&&t<23.2){h+=title(t,14.1,23.2,'Ela pergunta,<br>você <span class="hl">responde</span>',300,100);
  conv.forEach(([a,w,s],i)=>{const me=w=='eu';h+=`<div style="position:absolute;${me?'right':'left'}:70px;top:${590+i*150}px;max-width:780px;padding:28px 40px;border-radius:${me?'36px 36px 8px 36px':'36px 36px 36px 8px'};background:${me?C.line:C.card};border:3px solid ${me?C.line:C.lime};font-size:40px;font-weight:600;${vis(t,a,23.2,24)}">${s}</div>`;});}
 if(t>=23&&t<30.2){h+=title(t,23.1,30.2,'E sai um <span class="hl">modelo</span><br>pra reutilizar',300,100);
  h+=`<div class="card" style="position:absolute;left:70px;right:70px;top:600px;padding:50px 54px;border-color:${C.lime};font-size:46px;font-weight:500;line-height:1.45;${vis(t,23.5,30.2,40)}">${tpl}</div>
  <div style="position:absolute;left:70px;top:1320px;font-size:42px;${pop(t,26.5)}">${chip('Salve e só troque os campos',C.lime)}</div>`;}
 if(t>=30)h+=pergunta(t,30.1,'Pra qual tarefa<br>você quer <span class="hl">esse prompt</span>?',TOTAL+1);
 h+=meioCta(t,21.5,23.1);
 return frame(t,TOTAL,17,h);};
window.TOTAL=TOTAL;
