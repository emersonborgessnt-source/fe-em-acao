/* Pequenos Tecladistas · conteúdo de cada arquivo entregue ao cliente */
const { COL, COLNAME, NOTES, SEVEN, SONGS, esc, dot, legend, teco, kbd, doc, STAR } = require('./lib');

const FOOT = (left, right = 'Pequenos Tecladistas · um produto Revisa') => `<div class="foot"><span>${left}</span><span>${right}</span></div>`;
const MATNAME = { pn: 'Primeiras Notas', sc: 'Sete Cores', rf: 'Repertório da Família' };

function cover(title, sub, num, extra = '') {
  return `<section class="page cover"><div class="rainbow"></div>
  ${teco('92mm')}
  <div class="num">${num}</div><h1>${title}</h1><p class="k" style="max-width:150mm;color:#4A4668">${sub}</p>${extra}
  <div class="brand">Pequenos Tecladistas · um produto Revisa</div><div class="rainbow b"></div></section>`;
}

/* ---------- página de música ---------- */
function songPage(s, label) {
  if (s.total > 40 || s.phrases.length > 6) {
    const half = Math.ceil(s.phrases.length / 2);
    return songPage1({ ...s, phrases: s.phrases.slice(0, half) }, label, 1) + songPage1({ ...s, phrases: s.phrases.slice(half) }, label, 2);
  }
  return songPage1(s, label, 0);
}
function songPage1(s, label, part) {
  const rows = s.phrases.map(ph => `<div class="row">${ph.notes.map((n, i) => {
    const sy = ph.syl ? `<span class="sy">${esc(ph.syl[i].s)}${ph.syl[i].h ? '-' : ''}</span>` : '';
    return `<div class="cell${n.long ? ' long' : ''}">${dot(n.x, { long: n.long })}${sy}</div>`;
  }).join('')}</div>`).join('');
  const stars = '<span>' + '★'.repeat(s.st) + '</span><span style="color:#E4DCCB;-webkit-text-stroke:0">' + '★'.repeat(3 - s.st) + '</span>';
  const hasLyrics = s.phrases.some(p => p.syl);
  const tip = s.tip || (hasLyrics ? 'Toque devagar e cante junto.' : 'Você conhece essa! Toque devagar e cante junto com a família.');
  return `<section class="page song">
  <header><div class="no">${s.num}</div><div><h2>${esc(s.t)}${part ? ` <small style="font-size:13pt;color:#7A7696">parte ${part} de 2${part === 1 ? ' · continua →' : ''}</small>` : ''}</h2><p class="sub">${esc(s.orig || s.sub || '')}</p></div>
  <div class="lvl">nível<b>${stars}</b></div></header>
  <div class="legend">${legend(s.used)}</div>
  <div class="rows"><div class="in">${rows}</div></div>
  <footer><div class="tip">${teco('15mm', 'flex:none')}<span>${esc(tip)}</span></div>
  <div class="stars"><div>${STAR}toquei<br>devagar</div><div>${STAR}toquei<br>sem parar</div><div>${STAR}toquei pra<br>alguém</div></div></footer>
  ${FOOT(label + ' · música ' + s.num)}</section>`;
}

/* ---------- Comece Aqui (método das 7 cores) ---------- */
function regua() {
  const cell = (x) => { const N = NOTES[x]; return `<div class="rc">${dot(x)}<b>${N.n}</b></div>`; };
  return `<section class="page">
  <h2>A Régua do Teco</h2>
  <p class="k" style="margin:3mm 0 5mm">Não quer colar nada no teclado? Use a régua! Recorte as duas tiras, cole uma na outra e deixe em pé atrás das teclas brancas, com o Dó vermelho bem em cima do Dó.</p>
  <div class="strip">${['c','d','e','f','g','a','b'].map(cell).join('')}</div>
  <p class="cut">✂ recorte na linha tracejada · tira 1 de 2 (oitava do meio)</p>
  <div class="strip">${['C','D','E','F','G'].map(cell).join('')}</div>
  <p class="cut">✂ tira 2 de 2 (oitava de cima: bolinhas de anel) · cole logo depois do Si da tira 1</p>
  <div class="box" style="margin-top:auto"><p><b>Para o adulto:</b> cada quadrado tem 2,35 cm, a largura de uma tecla branca da maioria dos teclados. Imprima em tamanho real (100%, sem “ajustar à página”). Se o seu teclado tiver teclas menores, as bolinhas ainda servem de guia: é só alinhar o Dó.</p></div>
  ${FOOT('Comece Aqui')}</section>`;
}
function comeceAqui(kit) {
  const completo = kit === 'completo';
  const conteudo = completo
    ? ['Comece Aqui (este arquivo)', '1. Primeiras Notas · 10 músicas', '2. Sete Cores · 10 músicas', '3. Repertório da Família · 30 músicas', '4. Desafios e Jogos · 26 cartões e desafio de 30 dias', '5. Guia dos Pais', '6. Adesivos (154), medalhas e certificados', 'Bônus: Teclado do Teco (para ouvir as músicas)']
    : ['Comece Aqui (este arquivo)', '1. Primeiras Notas · 10 músicas', '2. Sete Cores · 10 músicas', 'Certificados', 'Bônus: Teclado do Teco (para ouvir as músicas)'];
  const songs = completo ? [...SONGS.pn, ...SONGS.sc, ...SONGS.rf] : [...SONGS.pn, ...SONGS.sc];
  const list = (arr, mat) => arr.map(s => `<li><span>${s.num}. ${esc(s.t)}</span><i>☆ ☆ ☆</i></li>`).join('');
  const quadro = (mats) => mats.map(m => `<div class="qd"><h3>${MATNAME[m]}</h3><ol>${list(SONGS[m])}</ol></div>`).join('');
  const css = `
  .steps3{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin-top:6mm}
  .steps3 div{background:#FFF8EC;border-radius:5mm;padding:5mm;text-align:center}
  .steps3 b{display:block;font-family:"Baloo 2";font-size:30pt;line-height:1;color:#FF8A1F}
  .steps3 p{font-size:13pt;font-weight:700;line-height:1.35}
  .seven{display:grid;grid-template-columns:repeat(7,1fr);gap:3mm;margin:6mm 0;text-align:center;--d:21mm}
  .seven b{display:block;margin-top:2mm;font-size:12pt}.seven small{display:block;font-size:9.5pt;font-weight:700;color:#7A7696}
  .how{display:grid;grid-template-columns:44mm 1fr;gap:5mm 7mm;align-items:center;margin-top:5mm;--d:16mm}
  .how .ex{display:flex;gap:3mm;justify-content:center}
  .how p{font-size:14pt;font-weight:600;line-height:1.4}
  .rules{display:grid;gap:4mm;margin-top:6mm}
  .rules div{display:flex;gap:5mm;align-items:center;background:#FFF8EC;border-radius:5mm;padding:4mm 6mm}
  .rules b{flex:none;width:14mm;height:14mm;border-radius:50%;display:grid;place-items:center;color:#fff;font-family:"Baloo 2";font-size:18pt}
  .rules p{font-size:14pt;font-weight:700;line-height:1.3}.rules small{display:block;font-size:10.5pt;font-weight:600;color:#4A4668}
  .qd{break-inside:avoid;margin-bottom:4mm}.qd h3{font-size:13pt;margin-bottom:1.5mm}
  .qd ol{list-style:none;columns:2;column-gap:8mm}
  .qd li{display:flex;justify-content:space-between;border-bottom:.3mm solid #EEE9F6;padding:1.1mm 0;font-size:${completo ? '9' : '11.5'}pt;font-weight:600;break-inside:avoid}
  .qd li i{font-style:normal;color:#C9A400;letter-spacing:.5mm}
  .strip{display:flex;border:.5mm dashed #55516f;margin-top:4mm;width:max-content}
  .rc{width:23.5mm;height:34mm;border-right:.3mm solid #C9C4D8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2mm;--d:15mm}
  .rc:last-child{border-right:0}.rc b{font-size:11pt}
  .cut{font-size:9.5pt;font-weight:700;color:#7A7696;margin-top:1.5mm}
  .contents li{font-size:13.5pt;font-weight:700;padding:1.6mm 0;border-bottom:.3mm solid #EEE9F6;list-style:none}`;
  const body = [
    cover('Comece Aqui', 'O método das 7 cores: como colar, como ler as músicas e como começar hoje.', completo ? 'KIT COMPLETO' : 'KIT INICIAL'),
    `<section class="page">
    <div style="display:flex;gap:7mm;align-items:center">${teco('48mm', 'flex:none')}<div><h2>Oi! Eu sou o Teco.</h2><p class="k" style="margin-top:2mm">Eu sou um passarinho tecladista. Vou te ensinar a tocar teclado <b>pelas cores</b>. Não precisa saber ler partitura!</p></div></div>
    <div class="steps3"><div><b>1</b>${kbd(['c','d','e'], { st: { c: 'solid', d: 'solid', e: 'solid' }, width: '100%' })}<p style="margin-top:3mm">Cada tecla ganha uma cor.</p></div>
    <div><b>2</b><div style="display:flex;gap:2mm;justify-content:center;--d:11mm;margin:6mm 0 7mm">${dot('c')}${dot('e')}${dot('g')}${dot('e')}</div><p>A música vem em bolinhas coloridas.</p></div>
    <div><b>3</b><div style="margin:3mm auto 4mm;width:24mm">${teco('24mm')}</div><p>Você toca uma bolinha de cada vez.</p></div></div>
    <h3 style="margin-top:9mm">O que tem no seu kit</h3><ul class="contents" style="margin-top:2mm">${conteudo.map(c => `<li>${c}</li>`).join('')}</ul>
    ${FOOT('Comece Aqui')}</section>`,
    `<section class="page">
    <h2>As 7 cores</h2><p class="k" style="margin-top:2mm">Cada nota tem uma cor. A cor é sempre a mesma: no adesivo, na música e nos jogos.</p>
    <div class="seven">${SEVEN.map(x => `<div>${dot(x)}<b>${NOTES[x].n}</b><small>${COLNAME[NOTES[x].k]}</small></div>`).join('')}</div>
    <div class="box"><p><b>Toda bolinha tem o nome da nota escrito dentro.</b> Assim, quem confunde as cores (daltonismo) também consegue tocar: é só ler o nome.</p></div>
    <h3 style="margin-top:8mm">Repare no arco-íris</h3><p class="k" style="margin-top:2mm">As cores seguem a ordem do arco-íris: vermelho, laranja, amarelo, verde, azul-claro, azul e roxo. Subindo no teclado, você atravessa o arco-íris!</p>
    <div style="margin-top:6mm">${kbd(SEVEN, { st: Object.fromEntries(SEVEN.map(x => [x, 'solid'])), labels: true, width: '150mm' })}</div>
    ${FOOT('Comece Aqui')}</section>`,
    `<section class="page">
    <h2>Onde fica cada cor</h2>
    <p class="k" style="margin-top:2mm">Olhe as teclas pretas: elas brincam em <b>grupinhos de 2</b> e <b>grupinhos de 3</b>.</p>
    <div style="margin:5mm 0">${kbd(['c','d','e','f','g','a','b','C','D','E','F','G'], { blackRing: [0, 1], labels: false, width: '100%' })}</div>
    <p class="k">🔎 <b>O Dó mora logo à esquerda do grupinho de 2 teclas pretas.</b> Escolha o Dó que fica no meio do teclado, bem na frente de quem toca.</p>
    <div style="margin:6mm 0 4mm">${kbd(['c','d','e','f','g','a','b','C','D','E','F','G'], { st: { c: 'solid', d: 'solid', e: 'solid', f: 'solid', g: 'solid', a: 'solid', b: 'solid', C: 'ring', D: 'ring', E: 'ring', F: 'ring', G: 'ring' }, labels: true, width: '100%' })}</div>
    <div class="box"><p><b>Como colar:</b> do Dó do meio para a direita, cole uma cor em cada tecla branca, na parte de baixo da tecla: vermelho, laranja, amarelo, verde, azul-claro, azul e roxo. Depois do roxo vem de novo o vermelho: a partir dali, use as <b>bolinhas de anel</b> (a oitava de cima). ${completo ? 'Os adesivos estão no arquivo 6.' : 'Sem adesivos? Use a Régua do Teco (última página) ou etiquetas coloridas que você já tenha.'}</p></div>
    ${FOOT('Comece Aqui')}</section>`,
    `<section class="page">
    <h2>Como ler as músicas</h2>
    <div class="how">
      <div class="ex">${dot('c')}${dot('e')}</div><p><b>Bolinha = uma tecla.</b> Toque as bolinhas da esquerda para a direita, como quem lê.</p>
      <div class="ex"><div class="cell long" style="--d:16mm">${dot('g', { long: true })}</div></div><p><b>Bolinha com rabinho = segure mais.</b> Deixe o dedo apertado um pouquinho mais.</p>
      <div class="ex">${dot('C')}</div><p><b>Bolinha de anel = a mesma cor, uma tecla mais para a direita.</b> É o Dó de cima, o Ré de cima… Aparece só nas músicas maiores.</p>
      <div class="ex"><div class="cell" style="--d:16mm">${dot('c')}<span class="sy">Pi-</span></div><div class="cell" style="--d:16mm">${dot('e')}<span class="sy">u</span></div></div><p><b>Palavrinha embaixo = cante junto.</b> Cada pedacinho da palavra vai com uma bolinha.</p>
      <div class="ex" style="flex-direction:column;align-items:center;font-size:20pt">↵</div><p><b>Linha nova = respire.</b> Cada linha é um pedaço da música. Dá para treinar uma linha de cada vez.</p>
      <div class="ex">${STAR.replace('class="star"', 'class="star" style="width:16mm;height:16mm;margin:0"')}</div><p><b>Estrelas = pinte quando conseguir.</b> Uma por tocar devagar, uma por tocar sem parar e uma por tocar para alguém.</p>
    </div>
    ${FOOT('Comece Aqui')}</section>`,
    `<section class="page">
    <div style="display:flex;gap:6mm;align-items:center">${teco('34mm', 'flex:none')}<h2>As regras de ouro do Teco</h2></div>
    <div class="rules">
      <div><b style="background:${COL.do}">1</b><p>Devagar é o jeito certo.<small>Primeiro acerte devagarinho. A velocidade vem sozinha.</small></p></div>
      <div><b style="background:${COL.re}">2</b><p>Dez minutinhos por dia.<small>É melhor tocar um pouco todo dia do que muito de uma vez.</small></p></div>
      <div><b style="background:${COL.mi};color:#1D1A3A">3</b><p>Errou? Tente de novo!<small>Errar faz parte. Volte para o começo da linha e tente outra vez.</small></p></div>
      <div><b style="background:${COL.fa}">4</b><p>Um adulto pertinho.<small>Alguém para apontar a próxima bolinha e bater palmas.</small></p></div>
      <div><b style="background:${COL.sol};color:#1D1A3A">5</b><p>Uma música de cada vez.<small>Pinte as 3 estrelas antes de passar para a próxima.</small></p></div>
      <div><b style="background:${COL.si}">6</b><p>Comemore!<small>Cada música nova é uma conquista. Toque para a família ouvir.</small></p></div>
    </div>
    ${FOOT('Comece Aqui')}</section>`,
    `<section class="page">
    <h2>Meu quadro de músicas</h2><p class="k" style="margin:2mm 0 5mm">Pinte uma estrela para cada conquista: tocou devagar, tocou sem parar, tocou para alguém.</p>
    ${quadro(completo ? ['pn', 'sc', 'rf'] : ['pn', 'sc'])}
    ${FOOT('Comece Aqui')}</section>`,
    regua(),
  ];
  return doc('Comece Aqui · Pequenos Tecladistas', body.join(''), css);
}

/* ---------- 1. Primeiras Notas ---------- */
const EXCSS = `
.ex h2{font-size:26pt}.ex .k{margin:2mm 0 6mm}
.bigdots{display:flex;justify-content:center;gap:12mm;--d:48mm;margin:10mm 0}
.colorrow{display:flex;flex-wrap:wrap;gap:6mm;justify-content:center;--d:24mm;margin:4mm 0}
.seq{display:flex;align-items:center;gap:4mm;--d:17mm;padding:4mm 0;border-bottom:.4mm dashed #EEE9F6}
.seq b{width:9mm;font-family:"Baloo 2";font-size:16pt;color:#7A7696}
.hand{display:flex;gap:4mm;align-items:flex-end;justify-content:center;margin:6mm 0}
.hand div{width:20mm;border-radius:10mm 10mm 4mm 4mm;background:#FFE3C4;border:.6mm solid #E0A878;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:3mm;font-family:"Baloo 2";font-weight:800;font-size:22pt}
.hand div small{font-family:"Plus Jakarta Sans";font-size:9pt;font-weight:800;color:#4A4668}`;
function intro(title, lines, label) {
  return `<section class="page"><div style="display:flex;gap:6mm;align-items:center">${teco('40mm', 'flex:none')}<h2>${title}</h2></div>
  ${lines.map(l => `<p class="k" style="margin-top:4mm">${l}</p>`).join('')}${FOOT(label)}</section>`;
}
function primeirasNotas() {
  const L = 'Primeiras Notas';
  const pages = [
    cover('Primeiras Notas', '10 músicas com só 3 cores: Dó, Mi e Sol.', 'MATERIAL 1', `<div style="display:flex;gap:4mm;--d:16mm;margin-top:4mm">${dot('c')}${dot('e')}${dot('g')}</div>`),
    `<section class="page"><div style="display:flex;gap:6mm;align-items:center">${teco('40mm', 'flex:none')}<h2>Vamos começar com 3 cores!</h2></div>
    <p class="k" style="margin-top:5mm">Neste livro você só vai usar três teclas: o <b style="color:${COL.do}">Dó vermelho</b>, o <b style="color:#C99A00">Mi amarelo</b> e o <b style="color:#1B8FC2">Sol azul</b>.</p>
    <div style="margin:7mm auto;width:120mm">${kbd(['c','d','e','f','g'], { st: { c: 'solid', e: 'solid', g: 'solid' }, labels: true })}</div>
    <p class="k">Repare: entre uma cor e outra sempre tem uma tecla branca vazia. Pule uma, toque a outra!</p>
    <div class="box" style="margin-top:7mm"><p><b>Para o adulto:</b> faça primeiro as atividades das páginas 3 a 6 (achar o Dó, pintar as bolinhas). Depois toque as músicas na ordem. Cada uma leva de 2 a 5 minutos. Pinte as estrelas juntos. No Teclado do Teco você pode ouvir como cada música soa.</p></div>
    ${FOOT(L)}</section>`,
    `<section class="page ex"><h2>Atividade 1 · Os grupinhos de pretinhas</h2>
    <p class="k">As teclas pretas ficam em grupinhos de 2 e de 3. Faça um círculo em volta de cada <b>grupinho de 2</b>.</p>
    ${kbd(['c','d','e','f','g','a','b','c','d','e','f','g','a','b'], { width: '100%' })}
    <p class="k" style="margin-top:8mm">Agora no teclado de verdade: toque todos os grupinhos de 2, do mais grave (esquerda) ao mais agudo (direita).</p>
    <div class="box" style="margin-top:auto"><p>Quantos grupinhos de 2 você achou no seu teclado? <b>______</b></p></div>${FOOT(L)}</section>`,
    `<section class="page ex"><h2>Atividade 2 · Ache o Dó</h2>
    <p class="k">O Dó mora <b>logo à esquerda</b> do grupinho de 2 pretinhas. Pinte todos os Dós de vermelho.</p>
    ${kbd(['c','d','e','f','g','a','b','c','d','e','f','g','a','b'], { width: '100%' })}
    <p class="k" style="margin-top:8mm">Dica do Teco: o Dó fica do lado da “casinha” de 2 pretinhas, como uma porta vermelha.</p>
    <div style="display:flex;justify-content:center;margin-top:auto">${teco('50mm')}</div>${FOOT(L)}</section>`,
    `<section class="page ex"><h2>Atividade 3 · Pinte as bolinhas</h2>
    <p class="k">Pinte cada bolinha com a cor certa: <b style="color:${COL.do}">Dó = vermelho</b>, <b style="color:#C99A00">Mi = amarelo</b>, <b style="color:#1B8FC2">Sol = azul</b>.</p>
    <div class="colorrow">${['c','e','g','e','c','g','g','e','c','c','e','g'].map(x => dot(x, { blank: true })).join('')}</div>
    <p class="k" style="margin-top:6mm">Pintou tudo? Agora toque essas bolinhas no teclado, uma de cada vez!</p>${FOOT(L)}</section>`,
    `<section class="page ex"><h2>Atividade 4 · Adesivos de mentirinha</h2>
    <p class="k">Pinte o círculo de cada tecla com a cor da nota. Olhe o nome embaixo da tecla.</p>
    <div style="width:150mm;margin:0 auto">${kbd(['c','d','e','f','g'], { st: { c: 'blank', e: 'blank', g: 'blank' }, labels: true })}</div>
    <h2 style="margin-top:12mm">Atividade 5 · Toque o que eu aponto</h2>
    <p class="k">O adulto aponta uma bolinha. A criança toca a tecla da mesma cor. Depois troquem: a criança aponta e o adulto toca!</p>
    <div class="bigdots" style="--d:38mm">${dot('c')}${dot('e')}${dot('g')}</div>${FOOT(L)}</section>`,
    ...SONGS.pn.map(s => songPage(s, L)),
  ];
  return doc('Primeiras Notas · Pequenos Tecladistas', pages.join(''), EXCSS);
}

/* ---------- 2. Sete Cores ---------- */
function seteCores() {
  const L = 'Sete Cores';
  const seqs = [['c','d','c','d','c'], ['c','e','g','c','e','g'], ['g','f','e','d'], ['c','d','e','f','g'], ['a','g','a','g','a'], ['b','a','g','f']];
  const pages = [
    cover('Sete Cores', 'Uma cor nova de cada vez: chegam o Ré, o Fá, o Lá e o Si.', 'MATERIAL 2', `<div style="display:flex;gap:3mm;--d:13mm;margin-top:4mm">${SEVEN.map(x => dot(x)).join('')}</div>`),
    `<section class="page"><div style="display:flex;gap:6mm;align-items:center">${teco('40mm', 'flex:none')}<h2>Agora são 7 cores!</h2></div>
    <p class="k" style="margin-top:5mm">Você já conhece o Dó, o Mi e o Sol. Agora as teclas vazias também ganham cor, uma de cada vez:</p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin:6mm 0;text-align:center;--d:20mm">
    ${[['d', 'músicas 1 a 3'], ['f', 'músicas 4 e 5'], ['a', 'músicas 6 e 7'], ['b', 'músicas 8 a 10']].map(([x, t]) => `<div class="box">${dot(x)}<p style="font-weight:800;margin-top:2mm">${NOTES[x].n}</p><p style="font-size:10pt;color:#7A7696;font-weight:700">${t}</p></div>`).join('')}</div>
    <div style="width:150mm;margin:0 auto">${kbd(['c','d','e','f','g','a','b','C'], { st: { c: 'solid', d: 'solid', e: 'solid', f: 'solid', g: 'solid', a: 'solid', b: 'solid', C: 'ring' }, labels: true })}</div>
    <div class="box" style="margin-top:7mm"><p><b>Para o adulto:</b> ainda não terminou as Primeiras Notas? Termine antes de começar aqui. Quando aparecer uma cor nova, toque só aquela tecla algumas vezes e cante o nome dela. Na música 8 aparece a primeira bolinha de anel: o Dó de cima.</p></div>
    ${FOOT(L)}</section>`,
    `<section class="page ex"><h2>Atividade 1 · A escada das cores</h2>
    <p class="k">Pinte o círculo de cada tecla com a cor certa. Se precisar, olhe as cores na página do Comece Aqui.</p>
    <div style="width:170mm;margin:0 auto">${kbd(SEVEN, { st: Object.fromEntries(SEVEN.map(x => [x, 'blank'])), labels: true })}</div>
    <div style="display:flex;flex-wrap:wrap;gap:2mm 5mm;margin-top:8mm;justify-content:center">${legend(SEVEN)}</div>${FOOT(L)}</section>`,
    `<section class="page ex"><h2>Atividade 2 · Os 5 dedinhos</h2>
    <p class="k">Cada dedinho mora em uma tecla. Ponha a mão direita no teclado: o <b>polegar</b> no Dó e os outros dedos, um em cada tecla, até o Sol.</p>
    <div class="hand">${[['1', 'polegar', 26], ['2', 'indicador', 40], ['3', 'médio', 46], ['4', 'anelar', 40], ['5', 'mindinho', 30]].map(([n, t, h]) => `<div style="height:${h}mm">${n}<small>${t}</small></div>`).join('')}</div>
    <div style="width:130mm;margin:0 auto">${kbd(['c','d','e','f','g'], { st: { c: 'solid', d: 'solid', e: 'solid', f: 'solid', g: 'solid' }, labels: true, fingers: ['1','2','3','4','5'] })}</div>
    <p class="k" style="margin-top:6mm">Desafio: toque Dó, Ré, Mi, Fá, Sol, um dedinho de cada vez, sem olhar para a mão!</p>${FOOT(L)}</section>`,
    `<section class="page ex"><h2>Atividade 3 · Qual é a próxima?</h2>
    <p class="k">Descubra a cor que falta e pinte a última bolinha. Depois toque a fila inteira.</p>
    ${seqs.map((q, i) => `<div class="seq"><b>${i + 1}</b>${q.map(x => dot(x)).join('')}<span class="n blank" style="--c:#fff"><i>?</i></span></div>`).join('')}
    <p style="margin-top:auto;font-size:9pt;color:#7A7696;transform:rotate(180deg);text-align:right">Respostas: 1 Ré · 2 Dó · 3 Dó · 4 Lá · 5 Sol · 6 Mi</p>${FOOT(L)}</section>`,
    ...SONGS.sc.map(s => songPage(s, L)),
  ];
  return doc('Sete Cores · Pequenos Tecladistas', pages.join(''), EXCSS);
}

/* ---------- 3. Repertório da Família ---------- */
function repertorio() {
  const L = 'Repertório da Família';
  const lv = n => SONGS.rf.filter(s => s.st === n), FAMOUS = 8;
  const pages = [
    cover('Repertório da Família', '30 músicas para tocar e cantar com quem você ama, começando pelas mais conhecidas.', 'MATERIAL 3'),
    `<section class="page"><div style="display:flex;gap:6mm;align-items:center">${teco('40mm', 'flex:none')}<h2>Músicas para a família toda</h2></div>
    <p class="k" style="margin-top:5mm">Aqui estão melodias que pais, avós e tios conhecem. Toque e peça para alguém cantar junto!</p>
    <div style="margin:3mm auto;display:flex;justify-content:center">${kbd(['c','d','e','f','g','a','b','C','D','E','F','G'], { st: { c: 1, d: 1, e: 1, f: 1, g: 1, a: 1, b: 1, C: 'ring', D: 'ring', E: 'ring', F: 'ring', G: 'ring' }, labels: true, width: '130mm' })}</div>
    <div class="box"><p><b>Bolinhas de anel:</b> várias músicas daqui sobem até a oitava de cima. Bolinha de anel é a mesma cor, só que na tecla da direita. Cole os adesivos de anel do Dó de cima até o Sol de cima.</p></div>
    <h3 style="margin-top:5mm">Comece pelas que todo mundo conhece</h3>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0 6mm;margin-top:2mm">${SONGS.rf.slice(0, FAMOUS).map(s => `<p style="font-size:10.5pt;line-height:1.45;font-weight:700">${s.num}. ${esc(s.t)} <span style="color:#C99A00">${'★'.repeat(s.st)}</span></p>`).join('')}</div>
    <h3 style="margin-top:4mm">Depois, as outras, da mais fácil para a mais difícil</h3>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-top:2mm">${[1, 2, 3].map(n => `<div><p style="font-weight:800;color:#C99A00">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</p>${lv(n).filter(s => s.num > FAMOUS).map(s => `<p style="font-size:9.5pt;line-height:1.4">${s.num}. ${esc(s.t)}</p>`).join('')}</div>`).join('')}</div>
    <p style="font-size:9pt;color:#7A7696;margin-top:auto">Todas as melodias deste material são de domínio público (tradicionais ou de compositores que morreram há mais de 70 anos). As cantigas brasileiras trazem a letra tradicional. Nas outras, cante a letra que a sua família conhece.</p>
    ${FOOT(L)}</section>`,
    ...SONGS.rf.map(s => songPage(s, L)),
  ];
  return doc('Repertório da Família · Pequenos Tecladistas', pages.join(''));
}

/* ---------- 4. Desafios e Jogos ---------- */
const CARDS = (() => {
  const C = [];
  SEVEN.forEach(x => C.push({ t: 'Ache a Cor', c: COL[NOTES[x].k], body: `${dot(x)}<p>Ache <b>todas</b> as teclas ${COLNAME[NOTES[x].k]}s (${NOTES[x].n}) do teclado e toque uma por uma!</p>` }));
  [['c','e','g'], ['g','e','c'], ['c','c','g','g'], ['e','d','c'], ['c','d','e','f','g'], ['g','f','e','d','c'], ['a','g','e']].forEach(q =>
    C.push({ t: 'Toque o Padrão', c: '#27B5F0', body: `<div class="pat">${q.map(x => dot(x)).join('')}</div><p>Toque 3 vezes sem errar.</p>` }));
  ['O adulto toca uma música do livro. Você adivinha qual é!', 'Você toca uma música. O adulto adivinha qual é!', 'Toque uma música bem devagar, como uma tartaruga.', 'Toque uma música bem baixinho, como um segredo.', 'Toque uma música bem forte, como um gigante!'].forEach(t =>
    C.push({ t: 'Adivinhe e Brinque', c: '#9B5DE5', body: `<div class="ic">${['🎧', '🕵️', '🐢', '🤫', '🦖'][C.length - 14]}</div><p>${t}</p>` }));
  ['Toque o Dó de olhos fechados.', 'Invente uma música com 3 cores e dê um nome para ela.', 'Toque como um passarinho: só as teclas da direita (agudas).', 'Toque como um elefante: só as teclas da esquerda (graves).', 'Toque sua música favorita para alguém da família.', 'Toque uma música inteira 3 vezes seguidas sem errar.', 'Ensine uma música para um adulto!'].forEach(t =>
    C.push({ t: 'Desafio do Teco', c: '#FF8A1F', body: `<div class="ic">${teco('26mm')}</div><p>${t}</p>` }));
  return C;
})();
const DAYS = ['Cole os adesivos (ou monte a Régua) com um adulto.', 'Ache todos os Dós do teclado.', 'Toque “Piu, Piu”.', 'Toque Dó, Mi, Sol bem devagar, 5 vezes.', 'Toque “Sobe e Desce”.', 'Jogue um cartão Ache a Cor.', 'Toque sua música favorita para alguém.',
  'Toque “Solzinho”.', 'Toque “Um, Dois, Três”.', 'Jogue um cartão Toque o Padrão.', 'Toque “Chuvinha” bem baixinho.', 'Toque “Pula, Sapo” bem forte.', 'Toque “Dorme, Teco” devagar.', 'Toque “Eu Consegui!” para a família.',
  'Conheça o Ré: “Pãezinhos Quentes”.', 'Toque “Pãezinhos Quentes” cantando.', 'Jogue um cartão Desafio do Teco.', 'Conheça o Fá: “O Sapinho Verde”.', 'Toque “Hino à Alegria”.', 'Jogue Adivinhe e Brinque com um adulto.', 'Conheça o Lá: “Lá no Alto”.',
  'Toque “Brilha, Brilha” ou “Cai, Cai, Balão”.', 'Conheça o Si: “A Escada das Cores”.', 'Toque “Atirei o Pau no Gato”.', 'Toque “Canção das Sete Cores”.', 'Escolha uma música do Repertório da Família.', 'Toque a música de ontem mais uma vez.', 'Invente uma música e dê um nome.', 'Ensaie a música do show.', 'Show do Teco: toque para a família!'];
function desafios() {
  const L = 'Desafios e Jogos';
  const css = `
  .grid9{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);height:100%;border:.4mm dashed #A39FBA}
  .page.cards{padding:6mm}
  .card{border:.4mm dashed #A39FBA;padding:3mm;display:flex}
  .card .in{flex:1;border-radius:4mm;border:1mm solid var(--c);display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden}
  .card .tt{width:100%;background:var(--c);color:#fff;font-family:"Baloo 2";font-weight:800;font-size:14pt;padding:1.5mm 0}
  .card .bd{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4mm;padding:3mm 4mm;--d:20mm}
  .card .bd p{font-size:12pt;font-weight:700;line-height:1.3}
  .card .pat{display:flex;flex-wrap:wrap;justify-content:center;gap:1.5mm;--d:10.5mm}
  .card .ic{font-size:34pt;line-height:1}
  .card .no{font-size:8pt;font-weight:800;color:#A39FBA;padding-bottom:1.5mm}
  .cal{display:grid;grid-template-columns:repeat(5,1fr);gap:2.5mm;flex:1;margin-top:4mm}
  .day{border:.5mm solid #C9C4D8;border-radius:3mm;padding:2mm 2.5mm;display:flex;flex-direction:column;position:relative}
  .day b{font-family:"Baloo 2";font-size:15pt;line-height:1}
  .day p{font-size:8.5pt;line-height:1.25;font-weight:600;margin-top:1mm;flex:1}
  .day i{align-self:flex-end;width:9mm;height:9mm;border:.5mm dashed #A39FBA;border-radius:50%}
  .day.m{border-color:#FFC81A;background:#FFF8EC}.day.m b::after{content:"  ★ medalha";font-family:"Plus Jakarta Sans";font-size:7.5pt;font-weight:800;color:#C99A00}
  .types{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:5mm}
  .types div{border-radius:4mm;padding:4mm 5mm;border:1mm solid var(--c)}
  .types h3{color:var(--c)}`;
  const types = [['Ache a Cor', COL.do, '7 cartões: ache todas as teclas de uma cor.'], ['Toque o Padrão', '#27B5F0', '7 cartões: uma filinha de cores para repetir.'], ['Adivinhe e Brinque', '#9B5DE5', '5 cartões: brincadeiras em dupla com o adulto.'], ['Desafio do Teco', '#FF8A1F', '7 cartões: desafios divertidos para ir além.']];
  const cardHtml = (c, i) => `<div class="card" style="--c:${c.c}"><div class="in"><div class="tt">${c.t}</div><div class="bd">${c.body}</div><div class="no">cartão ${i + 1} de 26</div></div></div>`;
  const pageCards = (from) => { const list = CARDS.slice(from, from + 9); let h = list.map((c, i) => cardHtml(c, from + i)).join(''); if (list.length < 9) h += `<div class="card" style="--c:#1D1A3A"><div class="in"><div class="tt">Como jogar</div><div class="bd">${teco('22mm')}<p>Embaralhe os cartões, tire um e faça o que ele pede. Conseguiu? Guarde no seu montinho!</p></div><div class="no">&nbsp;</div></div></div>`; return `<section class="page cards"><div class="grid9">${h}</div></section>`; };
  const pages = [
    cover('Desafios e Jogos', '26 cartões para brincar e um desafio de 30 dias.', 'MATERIAL 4'),
    `<section class="page"><h2>Como brincar</h2>
    <p class="k" style="margin-top:3mm">Imprima as páginas de cartões e recorte nas linhas tracejadas. Se puder, imprima em papel mais grosso. Tem 4 tipos de cartão:</p>
    <div class="types">${types.map(([t, c, d]) => `<div style="--c:${c}"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
    <h3 style="margin-top:8mm">Jogos para fazer com os cartões</h3>
    <ul style="margin:3mm 0 0 6mm"><li><b>Tira um:</b> embaralhe, tire um cartão e faça o que ele pede.</li><li><b>Montinho:</b> cada cartão feito vai para o montinho da criança. Quantos ela junta em 10 minutos?</li><li><b>Vez de cada um:</b> criança e adulto se revezam tirando cartões. Quem acerta bate palma para o outro.</li></ul>
    <div class="box" style="margin-top:8mm"><p><b>Desafio de 30 dias:</b> na última página há um calendário com uma tarefa curtinha por dia (5 a 10 minutos). A cada 7 dias tem medalha! As medalhas estão no arquivo 6.</p></div>
    ${FOOT(L)}</section>`,
    pageCards(0), pageCards(9), pageCards(18),
    `<section class="page"><div style="display:flex;align-items:center;gap:5mm">${teco('24mm', 'flex:none')}<div><h2>Desafio de 30 dias</h2><p style="font-weight:700;color:#4A4668">Faça a tarefa do dia e pinte o círculo. Nos dias com estrela, cole uma medalha!</p></div></div>
    <p style="margin-top:3mm;font-weight:800">Nome: ________________________________ &nbsp; Comecei em: ____/____/______</p>
    <div class="cal">${DAYS.map((t, i) => `<div class="day${[6, 13, 20, 29].includes(i) ? ' m' : ''}"><b>${i + 1}</b><p>${t}</p><i></i></div>`).join('')}</div>
    ${FOOT(L)}</section>`,
  ];
  return doc('Desafios e Jogos · Pequenos Tecladistas', pages.join(''), css);
}

/* ---------- 5. Guia dos Pais ---------- */
function guia() {
  const L = 'Guia dos Pais';
  const css = `.g h2{font-size:27pt;margin-bottom:5mm}.g h3{margin:6mm 0 2mm;font-size:18pt}.g p,.g li{font-size:13.6pt;line-height:1.55}.g ul,.g ol{margin:1mm 0 0 6mm}.g li{margin-bottom:1.2mm}
  .tbl{width:100%;border-collapse:collapse;margin-top:3mm}.tbl td,.tbl th{border-bottom:.3mm solid #EEE9F6;padding:2.6mm;text-align:left;font-size:13pt;vertical-align:top}.tbl th{font-size:10pt;color:#7A7696}
  .say{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:3mm}.say div{border-radius:4mm;padding:4mm 5mm}.say .y{background:#E5F8EC}.say .n2{background:#FFECEC}`;
  const P = (title, inner) => `<section class="page g"><h2>${title}</h2>${inner}${FOOT(L)}</section>`;
  const pages = [
    cover('Guia dos Pais', 'Para acompanhar seu filho no teclado, mesmo sem saber nada de música.', 'MATERIAL 5'),
    P('Bem-vindo! Você não precisa saber música', `
    <p>O método das 7 cores foi feito para que <b>qualquer adulto</b> consiga acompanhar. Se você enxerga a cor (ou lê o nome dentro da bolinha), você sabe qual tecla a criança deve apertar. A cor faz o papel da partitura.</p>
    <h3>O seu papel é simples</h3><ul><li><b>Estar perto.</b> Dez minutos juntos valem mais do que uma hora sozinho.</li><li><b>Apontar.</b> Com o dedo, mostre a próxima bolinha na folha.</li><li><b>Comemorar.</b> Bata palmas, pinte as estrelas, cole as medalhas.</li></ul>
    <h3>O que esperar</h3><p>Cada criança tem seu ritmo. Algumas tocam a primeira música no primeiro dia; outras precisam de alguns dias só para achar o Dó com segurança. Os dois caminhos estão certos. O objetivo é a criança gostar de tocar, não correr.</p>
    <h3>Idade</h3><p>O material funciona melhor a partir dos 4 anos, com um adulto por perto. Crianças menores podem brincar de achar as cores; crianças maiores costumam avançar sozinhas depois das primeiras semanas.</p>
    <div class="box" style="margin-top:5mm"><p><b>Segurança:</b> adesivos e cartões recortados são peças pequenas. Guarde longe de crianças menores de 3 anos e use a tesoura você mesmo.</p></div>`),
    P('Antes de começar', `
    <h3>1. O teclado</h3><p>Serve teclado ou piano com teclas de tamanho normal. Para as Primeiras Notas e as Sete Cores basta uma oitava; para o Repertório da Família, o ideal é ter pelo menos 2 oitavas (umas 15 teclas brancas). Deixe o volume baixo a médio e, se houver, escolha o som de piano.</p>
    <h3>2. A posição</h3><ul><li>A criança sentada de frente para o Dó do meio (veja o Comece Aqui).</li><li>Cotovelos um pouquinho acima das teclas. Se precisar, use uma almofada no banco.</li><li>Pés apoiados (no chão ou num banquinho).</li></ul>
    <h3>3. As cores no teclado</h3><p>${''}Você pode colar os adesivos (Kit Completo, arquivo 6) ou usar a Régua do Teco (última página do Comece Aqui). Imprima sempre em <b>tamanho real (100%)</b>. Use papel adesivo <b>removível</b> e teste antes num cantinho da tecla.</p>
    <h3>4. O Teclado do Teco</h3><p>No kit há um arquivo chamado <b>Teclado do Teco</b>. Abra no celular ou computador: ele toca cada música para você ouvir como ela é, e mostra a bolinha da vez. Muito útil quando você não conhece a melodia.</p>`),
    P('A rotina de 10 minutos', `
    <p>Escolha um horário fixo (depois do banho, antes do jantar). Use esta receita:</p>
    <table class="tbl"><tr><th>Tempo</th><th>O que fazer</th></tr>
    <tr><td><b>1 min</b></td><td>Aquecer: tocar os Dós do teclado, ou Dó-Mi-Sol subindo e descendo.</td></tr>
    <tr><td><b>2 min</b></td><td>Repetir a música de ontem (a criança se sente capaz logo de cara).</td></tr>
    <tr><td><b>5 min</b></td><td>A música nova, <b>uma linha de cada vez</b>. Primeiro a linha 1 até sair; depois a linha 2; depois as duas juntas.</td></tr>
    <tr><td><b>2 min</b></td><td>Terminar com algo divertido: um cartão de jogo ou o “show” para alguém da casa.</td></tr></table>
    <h3>A técnica do dedo-guia</h3><p>Enquanto a criança toca, deslize o seu dedo embaixo das bolinhas na folha, sem pressa. Ela olha a cor, acha a tecla e toca. Quando estiver segura, deixe que ela mesma aponte.</p>
    <h3>Cantar ajuda</h3><p>Cante o nome das notas (“Dó, Mi, Sol”) ou a letra da música enquanto ela toca. Cantar junto ajuda a lembrar a ordem e deixa tudo mais leve.</p>`),
    P('O caminho do material', `
    <ol><li><b>Comece Aqui:</b> colar as cores, aprender a ler as bolinhas.</li><li><b>Primeiras Notas:</b> 5 atividades e 10 músicas só com Dó, Mi e Sol. Quando terminar, entregue o certificado!</li><li><b>Sete Cores:</b> o Ré, o Fá, o Lá e o Si entram um de cada vez. Mais um certificado.</li><li><b>Repertório da Família:</b> 30 melodias da mais fácil para a mais difícil. Não precisa seguir a ordem à risca: deixe a criança escolher entre as do mesmo nível.</li><li><b>Desafios e Jogos:</b> use os cartões a qualquer momento e siga o calendário de 30 dias, que acompanha as músicas dos materiais 1 e 2.</li></ol>
    <h3>Quando passar para a próxima música?</h3><p>Quando as 3 estrelas estiverem pintadas: tocou devagar, tocou sem parar e tocou para alguém. Não precisa ficar perfeito.</p>
    <h3>Quando voltar uma música?</h3><p>Se a criança empacar por mais de 3 dias numa música, volte para uma anterior que ela gosta. Depois tente de novo. Voltar não é regredir: é ganhar confiança.</p>`),
    P('Quando a criança trava ou se frustra', `
    <ul><li><b>Divida.</b> Toque só as 2 ou 3 primeiras bolinhas. Depois acrescente mais uma.</li><li><b>Diminua a velocidade.</b> “Vamos tocar como uma tartaruga?”</li><li><b>Troque de papel.</b> Você toca e ela aponta as bolinhas. Errar de propósito e deixar que ela corrija é muito divertido.</li><li><b>Pare antes de cansar.</b> Melhor terminar com vontade de tocar amanhã do que com choro hoje.</li><li><b>Mão pequena?</b> Pode tocar só com o dedo indicador no começo. Os 5 dedinhos aparecem nas Sete Cores, sem pressa.</li></ul>
    <h3>Como elogiar</h3><div class="say"><div class="y"><b>Prefira</b><p>“Você treinou e conseguiu!”<br>“Que legal, você achou o Fá sozinho.”<br>“Gostei de ver você tentando de novo.”</p></div><div class="n2"><b>Evite</b><p>“Você é um gênio!”<br>“Está errado de novo.”<br>“Seu irmão já sabe essa.”</p></div></div>
    <p style="margin-top:4mm">Elogiar o esforço (e não o “talento”) ajuda a criança a não desistir quando algo fica difícil.</p>`),
    P('Perguntas comuns', `
    <h3>Meu filho não conhece a música. E agora?</h3><p>Abra o Teclado do Teco e toque o botão “Ouvir”. Ouçam juntos uma ou duas vezes antes de tentar.</p>
    <h3>O teclado não tem teclas suficientes.</h3><p>Primeiras Notas e Sete Cores precisam de só 8 teclas brancas. No Repertório, algumas músicas sobem até o Sol de cima (12 teclas brancas a partir do Dó).</p>
    <h3>Posso usar com mais de um filho?</h3><p>Pode. O material é para uso da sua família: imprima quantas vezes quiser.</p>
    <h3>O ritmo não aparece na folha?</h3><p>De propósito: para crianças pequenas, a folha mostra só a ordem das notas e as notas longas (bolinha com rabinho). O ritmo vem de ouvido, cantando a música. Se quiser, ouça no Teclado do Teco.</p>
    <h3>E depois do kit?</h3><p>Uma criança que terminou o kit já conhece as notas, a posição do Dó e os 5 dedinhos. Esse é um ótimo momento para pensar em aulas com professor, se ela demonstrar vontade. Este material é uma porta de entrada divertida e não substitui um professor.</p>`),
  ];
  return doc('Guia dos Pais · Pequenos Tecladistas', pages.join(''), css);
}

/* ---------- 6. Adesivos, medalhas e certificados ---------- */
function adesivos() {
  const css = `.st{display:grid;grid-template-columns:repeat(7,24mm);grid-auto-rows:22mm;justify-content:center;margin-top:4mm;--d:15mm}
  .st div{display:grid;place-items:center}.st .n{outline:.3mm dashed #C9C4D8;outline-offset:.8mm}
  .page.sheet{padding:10mm 12mm}`;
  const sheet = (ring, label) => `<section class="page sheet"><p style="font-weight:800;text-align:center">${label}</p>
  <div class="st">${Array.from({ length: 11 }, () => SEVEN.map(x => `<div>${dot(x)}</div>`).join('')).join('')}</div>
  <p style="text-align:center;font-size:9pt;color:#7A7696;margin-top:3mm">77 adesivos · imprima em tamanho real (100%) em papel adesivo, de preferência removível · recorte na linha tracejada</p></section>`;
  // folha 2: anéis das 7 cores (a oitava de cima usa Dó a Sol; Lá e Si de anel servem para teclados maiores)
  const ringSheet = `<section class="page sheet"><p style="font-weight:800;text-align:center">Folha 2 · bolinhas de anel (oitava de cima)</p>
  <div class="st">${Array.from({ length: 11 }, () => SEVEN.map(x => `<div><span class="n ring" style="--c:${COL[NOTES[x].k]}"><i>${NOTES[x].n}</i></span></div>`).join('')).join('')}</div>
  <p style="text-align:center;font-size:9pt;color:#7A7696;margin-top:3mm">77 adesivos · imprima em tamanho real (100%) em papel adesivo, de preferência removível · recorte na linha tracejada</p></section>`;
  const pages = [
    cover('Adesivos', '154 adesivos para colar nas teclas: 77 bolinhas cheias e 77 bolinhas de anel.', 'MATERIAL 6'),
    `<section class="page"><h2>Como imprimir e colar</h2>
    <ol style="margin:4mm 0 0 6mm"><li class="k">Use <b>papel adesivo A4</b>, de preferência <b>removível</b> (sai sem deixar cola).</li><li class="k">Na impressão, escolha <b>tamanho real / 100%</b>. Não use “ajustar à página”.</li><li class="k">Recorte as bolinhas na linha tracejada (tarefa do adulto).</li><li class="k">Teste uma bolinha num cantinho da tecla antes de colar todas.</li><li class="k">Cole na parte de baixo de cada tecla branca, a partir do Dó do meio.</li></ol>
    <div style="margin:6mm 0">${kbd(['c','d','e','f','g','a','b','C','D','E','F','G'], { st: { c: 1, d: 1, e: 1, f: 1, g: 1, a: 1, b: 1, C: 'ring', D: 'ring', E: 'ring', F: 'ring', G: 'ring' }, labels: true })}</div>
    <div class="box"><p><b>Bolinhas cheias</b> (folha 1): Dó, Ré, Mi, Fá, Sol, Lá, Si do meio. <b>Bolinhas de anel</b> (folha 2): a oitava de cima. São 11 jogos de cada: sobram bastante para trocar as que gastarem ou para um segundo teclado.</p></div>
    ${FOOT('Adesivos')}</section>`,
    sheet(false, 'Folha 1 · bolinhas cheias (oitava do meio)'), ringSheet,
  ];
  return doc('Adesivos · Pequenos Tecladistas', pages.join(''), css);
}
function medalhas() {
  const M = [['Primeiras Notas', '🎵'], ['Sete Cores', '🌈'], ['Repertório da Família', '🏠'], ['Semana 1', '1'], ['Semana 2', '2'], ['Semana 3', '3'], ['Semana 4', '4'], ['Show do Teco', '⭐'], ['Medalha surpresa', '?']];
  const css = `.md{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin-top:6mm;flex:1;align-content:start}
  .md div{text-align:center}.md .o{width:54mm;height:54mm;margin:0 auto;border-radius:50%;border:.4mm dashed #A39FBA;padding:2mm}
  .md .g{width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFF6C8,#FFC81A 55%,#E09A00);box-shadow:inset 0 0 0 2.5mm rgba(255,255,255,.55);display:flex;flex-direction:column;align-items:center;justify-content:center}
  .md .g b{font-family:"Baloo 2";font-size:30pt;line-height:1;color:#7A4A00}.md .g span{font-weight:800;font-size:10pt;color:#5A3700;max-width:38mm;line-height:1.15;margin-top:1mm}`;
  const page = `<section class="page"><h2>Medalhas</h2><p class="k" style="margin-top:2mm">Recorte na linha tracejada e cole no calendário, no quadro de músicas ou na camiseta (com fita dupla-face)!</p>
  <div class="md">${M.map(([t, s]) => `<div><div class="o"><div class="g"><b>${s}</b><span>${t}</span></div></div></div>`).join('')}</div>${FOOT('Medalhas')}</section>`;
  return doc('Medalhas · Pequenos Tecladistas', page, css);
}
function certificados(kit) {
  const list = kit === 'completo'
    ? [['Primeiras Notas', 'por tocar as 10 músicas das Primeiras Notas'], ['Sete Cores', 'por aprender as 7 cores e tocar as 10 músicas das Sete Cores'], ['Repertório da Família', 'por tocar músicas do Repertório da Família'], ['Desafio de 30 Dias', 'por completar o Desafio de 30 Dias do Teco'], ['Pequeno Tecladista', 'por concluir todo o Pequenos Tecladistas']]
    : [['Primeiras Notas', 'por tocar as 10 músicas das Primeiras Notas'], ['Sete Cores', 'por aprender as 7 cores e tocar as 10 músicas das Sete Cores']];
  const css = `.cert{padding:12mm;align-items:center;justify-content:center;text-align:center}
  .cert .fr{position:absolute;inset:8mm;border:2.5mm solid #FFC81A;border-radius:6mm}.cert .fr::after{content:"";position:absolute;inset:2.5mm;border:.5mm solid #FFC81A;border-radius:4mm}
  .cert .rb{position:absolute;left:8mm;right:8mm;top:8mm;height:6mm;background:linear-gradient(90deg,${Object.values(COL).join(',')});border-radius:5mm 5mm 0 0}
  .cert h1{font-size:54pt;margin-top:2mm}.cert .t{font-family:"Baloo 2";font-size:26pt;font-weight:700;color:#4A4668}
  .cert .line{width:170mm;border-bottom:.6mm solid #1D1A3A;height:16mm;margin:2mm auto 0}
  .cert .sig{display:flex;gap:30mm;margin-top:12mm}.cert .sig div{width:70mm;border-top:.5mm solid #1D1A3A;padding-top:1.5mm;font-size:10pt;font-weight:700;color:#4A4668}`;
  const pages = list.map(([t, why]) => `<section class="page cert"><div class="fr"></div><div class="rb"></div>
  <div style="display:flex;align-items:center;gap:8mm">${teco('34mm')}<div style="text-align:left"><p class="t">Certificado</p><h1 style="margin:0">${t}</h1></div>${teco('34mm', 'transform:scaleX(-1)')}</div>
  <p class="k" style="margin-top:8mm;font-size:19pt">Este certificado é de</p><div class="line"></div>
  <p class="k" style="margin-top:7mm;font-size:17pt;max-width:220mm">${why}. Parabéns, você é um Pequeno Tecladista!</p>
  <div class="sig"><div>Data</div><div>Assinatura do adulto</div></div></section>`);
  return doc('Certificados · Pequenos Tecladistas', pages.join(''), css, true);
}

module.exports = { comeceAqui, primeirasNotas, seteCores, repertorio, desafios, guia, adesivos, medalhas, certificados, CARDS };
