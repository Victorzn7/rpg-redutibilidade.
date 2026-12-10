const chapters = [
{
 title:"A Vila dos Aprendizes", subtitle:"Uma ideia simples: transformar um problema em outro.", roman:"I",
 lesson:`Imagine que você tem um problema difícil para resolver e conhece outro problema para o qual já existe uma solução. E se pudesse transformar o primeiro problema em uma versão do segundo? Essa é a ideia central da <b>redução</b>.<br><br>Em vez de resolver um problema diretamente, convertemos sua pergunta para outro problema, aproveitando uma maneira conhecida de resolvê-lo.`,
 example:`Pense em dois desafios de um jogo. O desafio A pergunta: “existe uma rota entre duas salas?”. O desafio B pergunta: “a sala final pode ser alcançada?”. Se conseguirmos transformar cada pergunta de A em uma pergunta equivalente de B, podemos usar a solução de B para responder A.`,
 question:"Qual frase melhor descreve a ideia de uma redução?",
 choices:["Transformar uma pergunta de um problema em uma pergunta equivalente de outro problema.","Apagar um problema para que ele deixe de existir.","Provar que dois problemas têm exatamente o mesmo nome.","Executar todos os programas possíveis."], answer:0,
 explain:"Reduzir é transformar instâncias de um problema em instâncias de outro, preservando a resposta. Assim, uma solução para o segundo pode ajudar a resolver o primeiro.",
 reward:"Mapa das Transformações"
},
{
 title:"A Floresta dos Símbolos", subtitle:"Aprenda a ler A ≤m B sem medo da notação.", roman:"II",
 lesson:`A expressão <span class="key">A ≤m B</span> é lida como “A é redutível a B por redução many-one” (ou redução mapeável). Não é uma conta de matemática comum.<br><br><b>A</b> é o problema que queremos transformar. <b>B</b> é o problema para o qual vamos transformar. A seta aponta para o problema que recebe a transformação: começamos em A e chegamos a B.`,
 example:`Uma função computável <span class="key">f</span> recebe uma entrada <span class="key">x</span> do problema A e produz uma nova entrada <span class="key">f(x)</span> para o problema B. O ponto essencial é preservar a resposta: <span class="key">x ∈ A ⇔ f(x) ∈ B</span>. O símbolo ⇔ significa “se, e somente se”.`,
 question:"Em A ≤m B, qual problema é transformado para qual?",
 choices:["B é transformado em A.","A é transformado em B.","A e B são misturados sem regra.","A transformação vai sempre para um problema mais fácil."], answer:1,
 explain:"A é o problema de origem e B é o destino. A função f transforma cada entrada x de A em uma entrada f(x) de B.",
 reward:"Pergaminho da Notação"
},
{
 title:"A Biblioteca dos Decidíveis", subtitle:"O que significa um problema ser decidível?", roman:"III",
 lesson:`Um problema é <b>decidível</b> quando existe um algoritmo que sempre termina e responde corretamente “SIM” ou “NÃO” para qualquer entrada válida.<br><br>“Sempre termina” é fundamental: não basta acertar quando responde; ele não pode ficar executando para sempre em alguma entrada.`,
 example:`Imagine um programa que verifica se um número é par. Para qualquer número inteiro, ele calcula o resultado e termina. Portanto, esse problema é decidível. Já um programa que pode ficar preso em um laço infinito não é, por esse motivo sozinho, um decisor.`,
 question:"Qual característica é obrigatória para um algoritmo decisor?",
 choices:["Responder apenas quando a entrada é pequena.","Sempre terminar e dar a resposta correta SIM ou NÃO.","Ser escrito em C++.","Usar inteligência artificial."], answer:1,
 explain:"Um decisor precisa parar em todas as entradas e responder corretamente. Terminar sempre é parte da definição de decidibilidade.",
 reward:"Chave dos Decidíveis"
},
{
 title:"A Oficina da Função", subtitle:"A função de redução precisa ser computável.", roman:"IV",
 lesson:`A redução é construída por uma função <span class="key">f</span>. Para ser uma redução many-one válida, essa função precisa ser <b>computável</b>: deve existir um procedimento efetivo que, recebendo x, consiga produzir f(x) e terminar.<br><br>Ela não precisa resolver o problema B. Sua tarefa é apenas preparar a nova entrada.`,
 example:`Se recebemos uma descrição de máquina M e uma palavra w, a função pode construir a descrição de outra máquina N. Construir essa descrição deve ser um processo que termina. Depois, a pergunta sobre N será analisada pelo problema B.`,
 question:"A função f usada na redução precisa:",
 choices:["Resolver completamente o problema B.","Ser computável e terminar ao produzir f(x).","Saber antecipadamente se x pertence a A.","Ser aleatória."], answer:1,
 explain:"A função de redução apenas transforma a entrada. Ela precisa ser computável e terminar para cada entrada, mas não precisa resolver B.",
 reward:"Ferramenta do Construtor"
},
{
 title:"A Fortaleza da Contradição", subtitle:"Como uma redução ajuda a provar indecidibilidade.", roman:"V",
 lesson:`Uma técnica comum é a <b>prova por contradição</b>. Começamos supondo que um problema B é decidível. Depois mostramos que, se B tivesse um decisor, poderíamos usar a redução para decidir um problema A que já sabemos ser indecidível.<br><br>Isso é impossível. Portanto, a suposição inicial — de que B é decidível — deve estar errada.`,
 example:`A direção importa: para transferir a indecidibilidade de A para B, precisamos construir <span class="key">A ≤m B</span>. Se B fosse decidível, a redução permitiria decidir A. Como A é indecidível, chegamos à contradição e concluímos que B também é indecidível.`,
 question:"Para provar que B é indecidível usando um problema A já conhecido como indecidível, qual direção devemos demonstrar?",
 choices:["B ≤m A.","A ≤m B.","A = B obrigatoriamente.","Nenhuma redução é necessária."], answer:1,
 explain:"A ≤m B é a direção correta. Se B fosse decidível, poderíamos transformar entradas de A em entradas de B e decidir A, contradizendo sua indecidibilidade.",
 reward:"Escudo da Contradição"
},
{
 title:"O Reino das Máquinas", subtitle:"A grande construção: HALT_MT ≤m NE_MT.", roman:"VI",
 lesson:`Agora vamos entender a demonstração central do material.<br><br><b>HALT_MT</b> pergunta: “a máquina M para quando recebe a entrada w?”. Ela para se aceita ou rejeita; o importante é que a execução termina.<br><br><b>NE_MT</b> pergunta se a linguagem de uma máquina é não vazia: <span class="key">NE_MT = {⟨N⟩ | L(N) ≠ ∅}</span>. Em palavras: existe pelo menos uma entrada que N aceita?`,
 example:`Recebemos ⟨M,w⟩ e construímos uma máquina N. A máquina N ignora a entrada x que receber e simula M usando sempre w. Se M parar (aceitando ou rejeitando), N aceita x. Se M nunca parar, N também nunca aceita x. Assim, M para em w exatamente quando N aceita alguma entrada.`,
 question:"O que NE_MT pergunta sobre a máquina N?",
 choices:["Se N para em todas as entradas.","Se existe pelo menos uma entrada que N aceita.","Se N tem mais estados que M.","Se N rejeita todas as entradas."], answer:1,
 explain:"NE_MT verifica se L(N) não é vazia. Isso significa que existe ao menos uma palavra aceita por N.",
 reward:"Insígnia das Máquinas"
},
{
 title:"A Ponte da Equivalência", subtitle:"Verifique os dois lados da construção.", roman:"VII",
 lesson:`A construção precisa preservar SIM e NÃO. Vamos conferir os dois casos.<br><br><b>Caso 1:</b> M para em w. Então, para qualquer entrada x, N simula M(w), observa que a simulação terminou e aceita x. Logo, L(N) não é vazia.<br><br><b>Caso 2:</b> M não para em w. Então N fica simulando para sempre, sem aceitar entrada alguma. Logo, L(N) é vazia.`,
 example:`Juntando os casos: <span class="key">⟨M,w⟩ ∈ HALT_MT ⇔ ⟨N⟩ ∈ NE_MT</span>. Portanto, a construção prova <span class="key">HALT_MT ≤m NE_MT</span>.`,
 question:"Se M não para quando recebe w, o que acontece com N?",
 choices:["N aceita imediatamente a entrada x.","N rejeita x depois de um segundo.","N fica simulando para sempre e não aceita x.","N muda a entrada w."], answer:2,
 explain:"N ignora x e simula M em w. Se M nunca termina, N também nunca chega ao comando de aceitar. Portanto, não aceita nenhuma entrada.",
 reward:"Ponte da Equivalência"
},
{
 title:"O Julgamento Final", subtitle:"Conclua a prova por contradição.", roman:"VIII",
 lesson:`Já sabemos que HALT_MT é indecidível e construímos uma redução <span class="key">HALT_MT ≤m NE_MT</span>.<br><br>Suponha, para obter uma contradição, que NE_MT fosse decidível. Poderíamos transformar qualquer ⟨M,w⟩ em ⟨N⟩ e usar o decisor de NE_MT para descobrir se M para em w. Isso decidiria HALT_MT — impossível.`,
 example:`Logo, NE_MT é indecidível. A redução não diz que HALT_MT e NE_MT são o mesmo problema; ela mostra que resolver NE_MT permitiria resolver HALT_MT.`,
 question:"Qual conclusão segue de HALT_MT ≤m NE_MT e da indecidibilidade de HALT_MT?",
 choices:["NE_MT é decidível.","NE_MT também é indecidível.","HALT_MT passa a ser decidível.","Os dois problemas são idênticos."], answer:1,
 explain:"Se NE_MT fosse decidível, a redução permitiria decidir HALT_MT. Como HALT_MT é indecidível, NE_MT também precisa ser indecidível.",
 reward:"Coroa da Demonstração"
},
{
 title:"A Estrada da Transitividade", subtitle:"Uma redução pode ser encadeada com outra.", roman:"IX",
 lesson:`A redução tem uma propriedade importante chamada <b>transitividade</b>. Se <span class="key">A ≤m B</span> e <span class="key">B ≤m C</span>, então <span class="key">A ≤m C</span>.<br><br>Em termos simples: se conseguimos transformar A em B e B em C preservando as respostas, podemos combinar as transformações para levar A diretamente a C.`,
 example:`Primeiro aplicamos f para transformar x de A em f(x) de B. Depois aplicamos g para transformar f(x) em g(f(x)) de C. A transformação combinada é g∘f.`,
 question:"Se A ≤m B e B ≤m C, o que podemos concluir?",
 choices:["C ≤m A.","A ≤m C.","A = C.","B deixa de existir."], answer:1,
 explain:"Pela transitividade, as duas reduções podem ser compostas: A ≤m C.",
 reward:"Selo da Transitividade"
},
{
 title:"O Pântano dos Erros", subtitle:"Desvie das confusões mais comuns.", roman:"X",
 lesson:`Algumas afirmações parecem razoáveis, mas estão erradas:<br><br>• Redução não significa que A e B são iguais.<br>• A função de redução não resolve B; apenas transforma entradas.<br>• É necessário preservar SIM e NÃO, não apenas um dos casos.<br>• Para transferir indecidibilidade de A para B, use A ≤m B.`,
 example:`A equivalência <span class="key">x ∈ A ⇔ f(x) ∈ B</span> resume a preservação. Se ela falhar em um dos sentidos, a transformação pode produzir respostas erradas.`,
 question:"Qual afirmação sobre redução é FALSA?",
 choices:["A função de redução transforma entradas.","A redução preserva a resposta SIM e NÃO.","A redução significa que A e B são exatamente o mesmo problema.","A função precisa ser computável."], answer:2,
 explain:"A redução não torna os problemas idênticos. Ela estabelece uma transformação que preserva a resposta entre suas instâncias.",
 reward:"Amuleto contra Erros"
},
{
 title:"A Câmara do Mestre", subtitle:"Reúna o que aprendeu e prove que domina a ideia.", roman:"XI",
 lesson:`Você chegou ao último teste de compreensão. Antes de responder, lembre-se do caminho: uma redução transforma instâncias; f precisa ser computável; a equivalência preserva SIM e NÃO; e A ≤m B permite transferir a decidibilidade de B para A — ou a indecidibilidade de A para B.`,
 example:`Na prova estudada, construímos N a partir de ⟨M,w⟩. N ignora sua entrada e simula M em w. Se M parar, N aceita; se M não parar, N não aceita nenhuma entrada. Portanto, HALT_MT ≤m NE_MT.`,
 question:"Complete a ideia central: se A é indecidível e A ≤m B, então...",
 choices:["B é necessariamente decidível.","B também é indecidível.","A e B são o mesmo conjunto.","A redução não permite concluir nada."], answer:1,
 explain:"Se B fosse decidível, A também seria decidível por meio da redução. Isso contradiz a hipótese de que A é indecidível. Logo, B é indecidível.",
 reward:"Título: Guardião da Redutibilidade"
}
];

const state = load();
let current = Math.min(state.chapter || 0, chapters.length-1);
let answered = false;
let rollValue = null;
let shuffledChoices = [];
let pendingReward = false;
let rewardApplied = false;

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const classRanks={mago:["Aprendiz Arcano","Feiticeiro Errante","Guardião Rúnico","Arquimago","Mestre da Redutibilidade"],cavaleiro:["Escudeiro","Cavaleiro Errante","Guardião do Reino","Campeão da Ordem","Mestre da Redutibilidade"],bruxa:["Noviça das Sombras","Tecelã de Feitiços","Oráculo de Símbolos","Imperatriz das Trevas","Mestra da Redutibilidade"]};
const classInfo={
 mago:{label:"Mago",avatar:"🧙",desc:"Estuda máquinas, linguagens e demonstrações. Recebe o Grimório das Funções.",item:"Grimório das Funções",tip:"Dica: antes de construir f, confira se ela é computável e preserva SIM e NÃO."},
 cavaleiro:{label:"Cavaleiro",avatar:"🛡️",desc:"Avança com disciplina e estratégia. Recebe o Escudo da Equivalência.",item:"Escudo da Equivalência",tip:"Dica: use x ∈ A ⇔ f(x) ∈ B para testar os dois lados da redução."},
 bruxa:{label:"Bruxa",avatar:"🧙‍♀️",desc:"Transmuta problemas complexos em novas formas. Recebe o Caldeirão da Transitividade.",item:"Caldeirão da Transitividade",tip:"Dica: para transferir indecidibilidade, observe a direção A ≤m B."}
};
function rankFor(level){const path=classRanks[state.heroClass]||["Aprendiz","Explorador","Guardião","Estrategista","Mestre da Redutibilidade"];return path[Math.min(4,Math.floor((Math.max(1,level)-1)/3))]}
function equipmentFor(level){const base=classInfo[state.heroClass];if(!base)return "Escolha sua classe para receber seu primeiro equipamento.";const extras=level>=7?" • Insígnia do Mestre":level>=4?" • Manto da Persistência":"";return `<b>${base.item}${extras}</b><br><span class="equipment-tip">${base.tip}</span>`}

function fresh(){return {chapter:0,xp:0,hp:30,done:[],items:[],level:1,playerName:"",heroClass:"",errors:[],attempts:0,bestScore:0,bossWins:0};}
function load(){try{return {...fresh(),...JSON.parse(localStorage.getItem("cronicasRedutibilidade")||"{}")}}catch(e){return fresh()}}
function save(){localStorage.setItem("cronicasRedutibilidade",JSON.stringify(state));renderStats()}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderStats(){
 const level=Math.floor(state.xp/100)+1, within=state.xp%100;
 state.level=level;
 document.getElementById("levelText").textContent="Nível "+level;
 document.getElementById("xpText").textContent=within+" / 100 XP";
 document.getElementById("xpBar").style.width=within+"%";
 document.getElementById("hpText").textContent=state.hp+" / 30";
 document.getElementById("rank").textContent=rankFor(level);
 document.getElementById("heroName").textContent=state.playerName||"Aprendiz";
 document.getElementById("heroClass").textContent=classInfo[state.heroClass]?.label||"Classe não escolhida";
 document.getElementById("avatar").textContent=classInfo[state.heroClass]?.avatar||"❓";
 document.getElementById("equipment").innerHTML=equipmentFor(level);
 document.getElementById("inventory").textContent=state.items.length?state.items.join(" • "):"Bolsa vazia. Complete desafios para encontrar itens.";
}
function renderNav(){
 const nav=document.getElementById("chapterNav");nav.innerHTML="";
 chapters.forEach((c,i)=>{const a=document.createElement("div");a.className="chapter-link "+(i===current?"active ":"")+(state.done.includes(i)?"done":"");a.innerHTML=`<span class="dot">${state.done.includes(i)?"✓":i+1}</span><span>${c.title}</span>`;a.onclick=()=>{if(state.hp<=0){toast("Você morreu! Clique em Reiniciar jornada no topo.");return;}if(i<=Math.max(...state.done,-1)+1){current=i;state.chapter=i;save();render()}else toast("Conclua os capítulos anteriores primeiro.");};nav.appendChild(a)});
}
function render(){
 answered=false;rollValue=null;pendingReward=false;rewardApplied=false;renderStats();renderNav();
 const c=chapters[current];
 document.getElementById("chapterTitle").textContent=c.title;
 document.getElementById("chapterSubtitle").textContent=c.subtitle;
 document.getElementById("chapterNumber").textContent=c.roman;
 const content=document.getElementById("gameContent");
 if(current>=chapters.length){content.innerHTML="";return}

 shuffledChoices = shuffle(c.choices.map((text, idx) => ({ text, originalIndex: idx })));

 content.innerHTML=`
 <span class="section-label">📖 Aprenda antes de enfrentar o desafio</span>
 <h2>${c.title}</h2>
 <div class="lesson-box"><h3>O que você precisa saber</h3><p>${c.lesson}</p></div>
 <div class="example-box"><h3>Exemplo explicado</h3><p>${c.example}</p></div>
 <div class="dice-box"><div class="dice-layout"><div class="die" id="die">D6</div><div><b>Seu dado de seis lados</b><div class="dice-copy">Dado travado. Complete este capítulo primeiro para destravar. Depois de completar: 1-2 = x0,5 (bem ruim), 3 = x1, 4-5 = x2 (bom), 6 = x3 (melhor). Item só com 4, 5 ou 6.</div><button class="btn secondary" id="rollBtn" disabled>🎲 Lançar D6</button></div></div>
 <div class="question-box"><span class="section-label">DESAFIO DE CONHECIMENTO</span><h3>${c.question}</h3><div id="choices">${shuffledChoices.map((item,i)=>`<button class="choice" data-choice="${i}">${String.fromCharCode(65+i)}) ${item.text}</button>`).join("")}</div><div id="feedback"></div></div>
 <div class="actions" style="display:flex;gap:10px;flex-wrap:wrap">
   <button class="btn secondary" id="retryBtn" style="display:none">🔄 Tentar novamente</button>
   <button class="btn" id="nextBtn" disabled>${current===chapters.length-1?"Concluir jornada":"Próxima região →"}</button>
 </div>`;

 document.getElementById("rollBtn").onclick=roll;
 document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>answer(Number(b.dataset.choice)));
 document.getElementById("retryBtn").onclick=()=>{render();toast("Alternativas embaralhadas! Tente novamente.");};
 document.getElementById("nextBtn").onclick=next;
}
function multFor(roll){if(roll===null||roll===undefined)return 1;if(roll===1)return 0.5;if(roll===2)return 0.5;if(roll===3)return 1;if(roll===4)return 2;if(roll===5)return 2;return 3;}
function itemQtyFor(roll){if(roll===null||roll===undefined)return 0;if(roll<=3)return 0;if(roll===6)return 2;return 1;}
function applyReward(){
 if(rewardApplied)return;
 const c=chapters[current];
 const mult=multFor(rollValue);
 const gain=Math.round(35*mult);
 const qty=itemQtyFor(rollValue);
 state.xp+=gain;
 for(let k=0;k<qty;k++) state.items.push(c.reward);
 rewardApplied=true;
 save();renderStats();renderNav();
 const fb=document.getElementById("feedback");
 if(fb){
   const itemText=qty===0?"Sem item desta vez — item só vem com 4, 5 ou 6.":qty===1?"Você ganhou 1 item: "+c.reward:qty===2?"Você ganhou 2 itens: "+c.reward+" (x2)!":"";
   fb.innerHTML=`<h3>✦ Capítulo completo! +${gain} XP (x${mult})</h3><p>${c.explain}</p><p class="small">${rollValue===null?"Você pulou o dado; recebeu 35 XP e nenhum item.":`Seu D6: ${rollValue} (x${mult}). ${itemText}`}</p>`;
 }
 toast(qty>0?("Recompensa: "+c.reward+(qty===2?" (x2)":"")+" • +"+gain+" XP"):("+ "+gain+" XP, sem item."));
}
function roll(){
 if(!pendingReward){toast("Complete este capítulo primeiro para destravar o dado.");return;}
 if(rewardApplied)return;
 if(rollValue!==null)return;
 const r=Math.random()*100;
 if(r<30) rollValue=1;
 else if(r<60) rollValue=2;
 else if(r<85) rollValue=3;
 else if(r<92) rollValue=4;
 else if(r<97) rollValue=5;
 else rollValue=6;
 const die=document.getElementById("die");die.textContent=rollValue;die.style.transform=`rotate(${(Math.random()*14-7).toFixed(1)}deg)`;
 document.getElementById("rollBtn").disabled=true;
 applyReward();
}
function answer(choiceIndex){
 if(answered)return;answered=true;
 const c=chapters[current];
 const selected = shuffledChoices[choiceIndex];
 const correct = selected.originalIndex === c.answer;

 document.querySelectorAll(".choice").forEach((b,i)=>{
   b.disabled=true;
   if(shuffledChoices[i].originalIndex === c.answer) b.classList.add("correct");
   if(i === choiceIndex && !correct) b.classList.add("wrong");
 });

 const fb=document.getElementById("feedback");
 const retryBtn=document.getElementById("retryBtn");

 if(correct){
   state.attempts=(state.attempts||0)+1;
   const alreadyDone = state.done.includes(current);
   state.done=[...new Set([...state.done,current])];
   retryBtn.style.display="none";
   fb.className="feedback";

   if(!alreadyDone){
     pendingReward=true;
     document.getElementById("rollBtn").disabled=false;
     fb.innerHTML=`<h3>✦ Resposta correta!</h3><p>${c.explain}</p><p class="small">🎲 O <b>D6</b> foi destravado! Lance o dado acima para multiplicar seu XP e tentar ganhar o item deste capítulo (ou clique em <b>Próxima região</b> para pular e receber 35 XP).</p>`;
     toast("Dado D6 destravado! Lance-o para sua recompensa.");
   } else {
     fb.innerHTML=`<h3>✦ Resposta correta!</h3><p>${c.explain}</p><p class="small">Você já concluiu este capítulo anteriormente.</p>`;
   }
 }else{
   state.attempts=(state.attempts||0)+1;
   if(!state.errors.includes(current))state.errors.push(current);
   state.hp = Math.max(0, state.hp - 5);

   if (state.hp === 0) {
     fb.className="feedback bad";
     fb.innerHTML=`<h3>💀 Seus pontos de vida acabaram!</h3><p>${c.explain}</p><p class="small">Você caiu em batalha! Para continuar sua aventura, clique em <b>Reiniciar jornada</b> no lado superior direito para tentar novamente.</p>`;
     retryBtn.style.display="none";
   } else {
     fb.className="feedback bad";
     fb.innerHTML=`<h3>Você ainda não superou este desafio.</h3><p>${c.explain}</p><p class="small">Você perdeu <b>5 pontos de vida</b> (restam ${state.hp}/30). Clique em <b>Tentar novamente</b> para embaralhar as opções e responder outra vez.</p>`;
     retryBtn.style.display="inline-block";
   }
   answered=false;
 }
 save();renderNav();
 document.getElementById("nextBtn").disabled=!correct;
 document.getElementById("nextBtn").textContent=current===chapters.length-1?"Concluir jornada":"Próxima região →";
}
function next(){
 if(!state.done.includes(current))return;
 if(pendingReward && !rewardApplied) applyReward();
 if(current===chapters.length-1){showEnding();return}
 current++;state.chapter=current;save();render();
}
function showEnding(){
 const content=document.getElementById("gameContent");
 document.getElementById("chapterTitle").textContent="A Lenda Continua";
 document.getElementById("chapterSubtitle").textContent="Você completou a primeira jornada.";
 document.getElementById("chapterNumber").textContent="✦";
 content.innerHTML=`<div style="text-align:center;padding:25px 8px"><div style="font-size:65px">🏆</div><span class="section-label">JORNADA CONCLUÍDA</span><h2>Guardião da Redutibilidade</h2><p>Você percorreu as regiões, estudou os conceitos desde o início e enfrentou os desafios sobre redução de problemas.</p><div class="lesson-box" style="text-align:left"><h3>O que você aprendeu</h3><p>• Ideia de redução e notação A ≤m B.<br>• Função computável f e preservação x ∈ A ⇔ f(x) ∈ B.<br>• Decidibilidade e prova por contradição.<br>• Construção de HALT_MT ≤m NE_MT.<br>• Transitividade e erros comuns.</p></div><p><b>Seu resultado:</b> ${state.xp} XP · ${state.done.length}/${chapters.length} desafios concluídos.</p><button class="btn" id="reviewBtn">Revisar o primeiro capítulo</button></div>`;
 document.getElementById("reviewBtn").onclick=()=>{current=0;state.chapter=0;save();render()};
 renderStats();renderNav();
}
document.getElementById("resetBtn").onclick=()=>{if(confirm("Tem certeza de que deseja apagar todo o progresso desta jornada?")){Object.assign(state,fresh());current=0;save();showProfile();toast("Jornada reiniciada.")}};

// ===== Expansão da jornada: perfil local, classes, mentor e chefe final =====
const originalNext=next;
next=function(){if(current===chapters.length-1&&state.done.includes(current)){if(pendingReward && !rewardApplied) applyReward();showBoss();return}originalNext()};
function showBoss(){
 const content=document.getElementById("gameContent");
 document.getElementById("chapterTitle").textContent="O Dragão da Redução";
 document.getElementById("chapterSubtitle").textContent="O desafio final exige construir a transformação, não apenas reconhecê-la.";
 document.getElementById("chapterNumber").textContent="XII";
 content.innerHTML=`<span class="section-label">CHEFE FINAL · DESAFIO DE CONSTRUÇÃO</span><h2>Prove a redução HALT_MT ≤m NE_MT</h2><p>Você recebeu uma instância ⟨M,w⟩. A tarefa é construir uma máquina N que ignore sua própria entrada x e simule M sobre w. Se M parar, N aceita x; se M não parar, N nunca aceita.</p><div class="lesson-box"><h3>Relembre a estrutura</h3><p>A função computável transforma a instância de HALT_MT em uma descrição de N. O ponto central é garantir:</p><div class="formula">⟨M,w⟩ ∈ HALT_MT ⇔ ⟨N⟩ ∈ NE_MT</div><p>Agora monte a relação de redução usando o teclado de símbolos.</p></div><div class="boss-box"><b>Complete a expressão:</b><input id="bossAnswer" autocomplete="off" placeholder="Digite ou monte a expressão…"><div class="symbol-row" id="symbolKeys">${["HALT_MT","≤m","NE_MT","⟨M,w⟩","⟨N⟩","∈","⇔","f(x)"].map(x=>`<button type="button" data-symbol="${x}">${x}</button>`).join("")}</div><p class="small">A expressão esperada é a redução de HALT_MT para NE_MT, preservando a equivalência das instâncias.</p><button class="btn" id="bossCheck">Enfrentar o chefe</button><div id="bossFeedback"></div></div>`;
 const input=document.getElementById("bossAnswer");document.querySelectorAll("[data-symbol]").forEach(b=>b.onclick=()=>{input.value+=(input.value?" ":"")+b.dataset.symbol;input.focus()});
 document.getElementById("bossCheck").onclick=()=>{const v=input.value.replace(/\s/g,"").toLowerCase().replace("≤ₘ","≤m");const ok=(v.includes("halt_mt")&&v.includes("≤m")&&v.includes("ne_mt")&&v.indexOf("halt_mt")<v.indexOf("≤m")&&v.indexOf("≤m")<v.indexOf("ne_mt"));const fb=document.getElementById("bossFeedback");if(ok){state.bossWins=(state.bossWins||0)+1;state.xp+=100;state.bestScore=Math.max(state.bestScore,state.xp);save();fb.className="feedback";fb.innerHTML="<h3>✦ Chefe derrotado!</h3><p>Correto: HALT_MT ≤m NE_MT. A construção de N permite transferir a indecidibilidade de HALT_MT para NE_MT.</p><button class='btn' id='finishGame'>Ver meu resultado</button>";document.getElementById("finishGame").onclick=showEnding;}else{fb.className="feedback bad";fb.innerHTML="<h3>Ainda não!</h3><p>Observe a direção: HALT_MT é o problema de origem e NE_MT é o destino. A relação é HALT_MT ≤m NE_MT. Tente novamente.</p>";}};
}
const oldEnding=showEnding;
showEnding=function(){oldEnding();const content=document.getElementById("gameContent");const weak=(state.errors||[]).map(i=>chapters[i]?.title).filter(Boolean);const weakHtml=weak.length?weak.map(x=>`<span>${x}</span>`).join(""):'<span>Nenhum capítulo registrado com erro</span>';const score=state.xp;state.bestScore=Math.max(state.bestScore||0,score);save();content.insertAdjacentHTML("beforeend",`<div class="lesson-box" style="text-align:left"><h3>Seu relatório de aprendizagem</h3><p><b>Personagem:</b> ${state.playerName||"Aprendiz"} · ${classInfo[state.heroClass]?.label||"Sem classe"}<br><b>Patente atual:</b> ${rankFor(Math.floor(state.xp/100)+1)}<br><b>Melhor pontuação:</b> ${state.bestScore} XP<br><b>Tentativas registradas:</b> ${state.attempts||0}</p><p><b>Assuntos para revisar:</b></p><div class="weak-list">${weakHtml}</div><p class="small">Este relatório é salvo apenas neste navegador. Para melhorar sua pontuação, reinicie a jornada e tente novamente.</p><button class="btn secondary" id="replayGame">Jogar novamente e melhorar pontuação</button></div>`);document.getElementById("replayGame").onclick=()=>{const keep={bestScore:state.bestScore};Object.assign(state,fresh(),keep);current=0;save();showProfile();};};

// Mentor original: fundamentos prévios de Teoria da Computação.
const mentorLessons=[
 {t:"1. Problemas e instâncias",p:"Um problema computacional descreve uma pergunta que pode receber diferentes entradas. Cada entrada concreta é uma instância. Exemplo: no problema da parada, a instância é um par ⟨M,w⟩: uma máquina de Turing M e uma palavra w."},
 {t:"2. Máquinas de Turing",p:"Uma máquina de Turing é um modelo matemático de computação. Ela lê e escreve símbolos numa fita, muda de estado e pode continuar executando, aceitar ou rejeitar. É uma ferramenta para estudar o que pode ser computado."},
 {t:"3. Linguagens",p:"Uma linguagem é um conjunto de palavras. Uma máquina reconhece uma linguagem quando aceita as palavras que pertencem a ela; para palavras fora da linguagem, pode rejeitar ou até executar para sempre."},
 {t:"4. Decisão e reconhecimento",p:"Um decisor sempre termina e responde SIM ou NÃO. Um reconhecedor precisa aceitar todas as palavras da linguagem, mas pode não terminar quando a palavra não pertence a ela. Essa diferença será importante nas reduções."},
 {t:"5. Decidibilidade",p:"Um problema é decidível quando existe um algoritmo que termina para toda entrada e responde corretamente. O problema HALT_MT pergunta se M para ao executar com w; esse problema é indecidível."},
 {t:"6. Como a redução usa esses conceitos",p:"A redução computável transforma uma instância de A em uma instância de B. A equivalência x ∈ A ⇔ f(x) ∈ B garante que a resposta é preservada. Assim, um decisor para B poderia ser usado para decidir A."}
];
let mentorIndex=0;
function showMentor(){const m=mentorLessons[mentorIndex];document.getElementById("mentorText").innerHTML=`<h3>${m.t}</h3><p>${m.p}</p>`;document.getElementById("mentorPrev").disabled=mentorIndex===0;document.getElementById("mentorNext").textContent=mentorIndex===mentorLessons.length-1?"Voltar ao início":"Próximo ensinamento →"}
document.getElementById("mentorBtn").onclick=()=>{mentorIndex=0;showMentor();document.getElementById("mentorModal").hidden=false};
document.getElementById("closeMentor").onclick=()=>document.getElementById("mentorModal").hidden=true;
document.getElementById("mentorPrev").onclick=()=>{mentorIndex=Math.max(0,mentorIndex-1);showMentor()};
document.getElementById("mentorNext").onclick=()=>{mentorIndex=mentorIndex===mentorLessons.length-1?0:mentorIndex+1;showMentor()};

// Música ambiente e efeitos sintetizados localmente, sem arquivos externos.
let audioCtx=null,musicTimer=null,musicOn=false,noteStep=0;
function tone(freq,duration=.18,volume=.035){try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type="sine";o.frequency.value=freq;g.gain.setValueAtTime(volume,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration)}catch(e){}}
function startMusic(){if(musicOn)return;musicOn=true;const notes=[196,246.94,293.66,246.94,220,261.63,329.63,261.63];musicTimer=setInterval(()=>{tone(notes[noteStep++%notes.length],.55,.012)},620);document.getElementById("musicBtn").textContent="♫ Música: ligada";document.getElementById("musicBtn").setAttribute("aria-pressed","true")}
function stopMusic(){musicOn=false;clearInterval(musicTimer);document.getElementById("musicBtn").textContent="♫ Música: desligada";document.getElementById("musicBtn").setAttribute("aria-pressed","false")}
document.getElementById("musicBtn").onclick=()=>musicOn?stopMusic():startMusic();

// Tela inicial de perfil: nome fictício e classe; não solicita dados pessoais.
function showProfile(){const content=document.getElementById("gameContent");document.getElementById("chapterTitle").textContent="Escolha seu destino";document.getElementById("chapterSubtitle").textContent="Crie um personagem para iniciar a aventura.";document.getElementById("chapterNumber").textContent="✦";content.innerHTML=`<span class="section-label">ANTES DA JORNADA</span><h2>Quem atravessará o reino?</h2><p>Escolha um nome de personagem (pode ser fictício) e uma classe. Seu progresso será salvo neste navegador, sem cadastro ou envio de dados pessoais.</p><div class="profile-form"><input id="playerNameInput" maxlength="20" placeholder="Nome do personagem" value="${state.playerName||""}"><div class="class-grid">${Object.entries(classInfo).map(([key,c])=>`<button class="class-card ${state.heroClass===key?'selected':''}" data-class="${key}"><span class="class-icon">${c.avatar}</span><b>${c.label}</b><small>${c.desc}</small></button>`).join("")}</div><button class="btn" id="startAdventure">Começar jornada →</button></div>`;let chosen=state.heroClass||"";document.querySelectorAll("[data-class]").forEach(b=>b.onclick=()=>{chosen=b.dataset.class;document.querySelectorAll("[data-class]").forEach(x=>x.classList.toggle("selected",x===b))});document.getElementById("startAdventure").onclick=()=>{const name=document.getElementById("playerNameInput").value.trim();if(!name||!chosen){toast("Informe um nome de personagem e escolha uma classe.");return}state.playerName=name;state.heroClass=chosen;if(!state.items.includes(classInfo[chosen].item))state.items.unshift(classInfo[chosen].item);save();current=Math.min(state.chapter||0,chapters.length-1);render();toast("Sua aventura começou!")};}
const hasProfile=!!(state.playerName&&state.heroClass);
if(!hasProfile)showProfile();else render();
