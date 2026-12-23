/* Pequenos Tecladistas · banco de músicas
   Notação: c d e f g a b = oitava do meio (bolinha cheia)
            C D E F G     = oitava de cima (bolinha de anel)
            sufixo "-"    = nota longa (segura mais)
   Cada frase: "notas | letra". Na letra, "-" separa sílabas da mesma palavra.
   O gerador confere se o número de sílabas bate com o número de notas. */

const PN = [ // 1. Primeiras Notas · só Dó, Mi e Sol · melodias e letras originais
 {t:'Piu, Piu', sub:'Dó e Mi', st:1, tip:'Só duas cores! Vermelho e amarelo.', p:[
  'c e c e | Pi-u, pi-u,', 'c e c- | bom di-a!', 'e e c c | Can-ta, Te-co,', 'e c c- | vem tam-bém!']},
 {t:'Sobe e Desce', sub:'Dó, Mi e Sol', st:1, tip:'Subir é ir para a direita. Descer é voltar para a esquerda.', p:[
  'c e g- | Su-bo eu,', 'g e c- | des-ço eu.', 'c e g g | So-be, so-be,', 'g e c- | des-ce já!']},
 {t:'Solzinho', sub:'Mi e Sol', st:1, tip:'Azul e amarelo, como o céu e o sol.', p:[
  'g g e- | Sol, sol, sol,', 'g g e- | sol-zi-nho,', 'g e g e | bri-lha, bri-lha', 'g g e- | lá no céu!']},
 {t:'Um, Dois, Três', sub:'Dó, Mi e Sol', st:1, tip:'Conte em voz alta enquanto toca.', p:[
  'c e g- | Um, dois, três,', 'g e c- | três, dois, um,', 'c c e e g- | va-mos to-car já!', 'g e c c c- | Te-co es-tá lá!']},
 {t:'Chuvinha', sub:'Dó, Mi e Sol', st:1, tip:'Toque bem levinho, como pingos de chuva.', p:[
  'g e g e | Pin-go, pin-go,', 'g g e- | cai no chão,', 'e c e c | plic, ploc, plic, ploc,', 'e e c- | lá vou eu!']},
 {t:'Pula, Sapo', sub:'Dó, Mi e Sol', st:2, tip:'Agora toque mais forte, como um sapo pulando!', p:[
  'c c e e | Pu-la, sa-po,', 'g g e- | pu-la já,', 'e e c c | pu-la al-to,', 'e g c- | ê, ê, ê!']},
 {t:'Dorme, Teco', sub:'bem devagarinho', st:2, tip:'Uma canção de ninar: toque devagar e segure as notas com rabinho.', p:[
  'g- e- g- e- | Dor-me, Te-co,', 'e g c- | vai so-nhar,', 'g- e- g- e- | lu-a bran-ca', 'e e c- | lá no ar.']},
 {t:'Marchinha das Cores', sub:'Dó, Mi e Sol', st:2, tip:'Cada cor canta o próprio nome!', p:[
  'c c c- | Ver-me-lho,', 'e e e e- | a-ma-re-lo,', 'g g- | a-zul!', 'c e g e c- | to-cam jun-ti-nhos!']},
 {t:'O Eco', sub:'para tocar em dupla', st:2, tip:'Um toca a linha, o outro repete igualzinho, como um eco.', p:[
  'c e g- | O-lá, lá!', 'c e g- | O-lá, lá!', 'g e c- | Tchau, tchau, tchau!', 'g e c- | Tchau, tchau, tchau!']},
 {t:'Eu Consegui!', sub:'a grande final', st:3, tip:'Terminou esta? Você ganhou o certificado das Primeiras Notas!', p:[
  'c e g g | Eu con-se-gui,', 'g e c- | to-quei sim!', 'c e g g e c | Dó, Mi, Sol, Sol, Mi, Dó,', 'e g c- | que le-gal!', 'c c e e g- | pal-mas pro Te-co,', 'g e c c c- | pal-mas pra vo-cê!']},
];

const SC = [ // 2. Sete Cores · uma cor nova de cada vez
 {t:'Pãezinhos Quentes', sub:'chegou o Ré (laranja)', st:1, nova:'d', tip:'O Ré mora entre o Dó e o Mi.', orig:'Melodia tradicional inglesa · letra do Teco', p:[
  'e d c- | Pão-zi-nho,', 'e d c- | quen-ti-nho,', 'c c c c d d d d | um pe-da-ço, dois pe-da-ços,', 'e d c- | pão-zi-nho!']},
 {t:'Degrauzinhos', sub:'Dó, Ré e Mi', st:1, tip:'Uma tecla do lado da outra, como degraus.', p:[
  'c d e- | Dó, Ré, Mi,', 'e d c- | Mi, Ré, Dó,', 'c d e d c d e- | Dó, Ré, Mi, Ré, Dó, Ré, Mi,', 'e d c- | Mi, Ré, Dó!']},
 {t:'Ré no Meio', sub:'Dó, Ré e Mi', st:1, tip:'Cante o nome das notas enquanto toca.', p:[
  'c d e d c- | Dó, Ré, Mi, Ré, Dó,', 'e d c d e- | meu a-mi-go Ré,', 'c d e d c- | Dó, Ré, Mi, Ré, Dó!', 'd d d- | Ré, Ré, Ré!']},
 {t:'O Sapinho Verde', sub:'chegou o Fá (verde)', st:2, nova:'f', tip:'O Fá fica do lado esquerdo dos 3 pretinhos.', p:[
  'c e f f e c | O sa-pi-nho ver-de', 'd e f f e d | pu-la na la-go-a,', 'c d e f f f | co-a-xa, co-a-xa,', 'f e d c- | e mer-gu-lha!']},
 {t:'Sobe e Desce do Fá', sub:'Dó, Ré, Mi, Fá e Sol', st:2, tip:'Use um dedinho para cada tecla.', p:[
  'c d e f- | Dó, Ré, Mi, Fá,', 'f e d c- | Fá, Mi, Ré, Dó,', 'e f g- | su-bi mais,', 'g f e d c- | des-ço de-va-gar.']},
 {t:'Lá no Alto', sub:'chegou o Lá (azul)', st:2, nova:'a', tip:'O Lá é o vizinho da direita do Sol.', p:[
  'g a g e- | Lá no al-to,', 'g a g e- | pas-sa-ri-nho,', 'c e g a- | vo-a, vo-a', 'a g e c- | pro seu ni-nho.']},
 {t:'Sol e Lá', sub:'seis cores', st:2, tip:'Azul-clarinho e azul-escuro: preste atenção!', p:[
  'g a g a g- | Sol, Lá, Sol, Lá, Sol,', 'f e d c- | Fá, Mi, Ré, Dó,', 'c e g a- | Dó, Mi, Sol, Lá,', 'a g e c- | Lá, Sol, Mi, Dó!']},
 {t:'A Escada das Cores', sub:'chegou o Si (roxo) e o Dó de cima', st:3, nova:'b', tip:'A bolinha de anel é o Dó de cima: a próxima tecla vermelha à direita.', p:[
  'c d e f g a b C- | Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó!', 'C b a g f e d c- | Dó, Si, Lá, Sol, Fá, Mi, Ré, Dó!']},
 {t:'Teco no Arco-Íris', sub:'sete cores', st:3, tip:'Suba e desça devagar, como o Teco voando.', p:[
  'g a b C- | Ar-co-í-ris', 'C b a g- | lin-do no céu,', 'e f g a b- | Te-co vo-a lá', 'b a g f e- | pe-lo céu a-zul,', 'c e g C- | pi-u, pi-u!']},
 {t:'Canção das Sete Cores', sub:'a grande final', st:3, tip:'Terminou esta? Você ganhou o certificado das Sete Cores!', p:[
  'c c c- | Ver-me-lho,', 'd d d- | la-ran-ja,', 'e e e e- | a-ma-re-lo,', 'f f f f- | Fá é ver-de,', 'g g g g g- | a-zul cla-ri-nho,', 'a a a a a- | a-zul es-cu-ro,', 'b b b b- | Si é ro-xo,', 'C b a g f e d c- | Dó, Si, Lá, Sol, Fá, Mi, Ré, Dó!']},
];

const RF = [ // 3. Repertório da Família · melodias de domínio público, em ordem de dificuldade
 {t:'Maria e o Carneirinho', orig:'Melodia tradicional americana', st:1, p:['e d c d e e e-','d d d- e g g-','e d c d e e e e','d d e d c-']},
 {t:'À Luz da Lua', orig:'Melodia tradicional francesa · letra do Teco', st:1, p:[
  'c c c d e- d- | Lu-a, lu-a chei-a,', 'c e d d c- | vem bri-lhar no céu.', 'c c c d e- d- | Lu-a, lu-a chei-a,', 'c e d d c- | vem bri-lhar no céu.']},
 {t:'A Gansa da Vovó', orig:'Melodia tradicional', st:1, p:['e- e d c- c','d- d f e d c-','g- g f e- c','d- d f e d c-']},
 {t:'Os Patinhos', orig:'Melodia folclórica alemã · letra do Teco', st:1, p:[
  'c d e f g- g- | Pa-ti-nhos vão na-dar,', 'a a a a g- | nu-ma fi-la só,', 'a a a a g- | to-dos jun-ti-nhos,', 'f f f f e- e- | mer-gu-lham na á-gua,', 'd d d d c- | quá, quá, quá, quá, quá!']},
 {t:'Brilha, Brilha, Estrelinha', orig:'Melodia tradicional · letra do Teco', st:1, p:[
  'c c g g a a g- | Bri-lha, bri-lha, es-tre-la,', 'f f e e d d c- | bem lá no al-to do céu,', 'g g f f e e d- | o Te-co can-ta pra ti,', 'g g f f e e d- | pi-a, pi-a sem pa-rar.', 'c c g g a a g- | Bri-lha, bri-lha, es-tre-la,', 'f f e e d d c- | bem lá no al-to do céu.']},
 {t:'Hino à Alegria', orig:'Beethoven, 1824', st:1, p:['e e f g g f e d','c c d e e- d d-','e e f g g f e d','c c d e d- c c-']},
 {t:'Jingle Bells', orig:'James Pierpont, 1857', st:2, p:['e e e- e e e-','e g c d e-','f f f f f e e e','e d d e d- g-','e e e- e e e-','e g c d e-','f f f f f e e e','g g f d c-']},
 {t:'A Ponte de Londres', orig:'Canção tradicional inglesa', st:2, p:['g a g f e f g-','d e f- e f g-','g a g f e f g-','d- g- e c-']},
 {t:'Passarinho', orig:'Melodia folclórica alemã', st:2, p:['g e e- f d d-','c d e f g g g-','g e e- f d d-','c e g g c-','d d d d d e f-','e e e e e f g-','g e e- f d d-','c e g g c-']},
 {t:'O Cuco', orig:'Melodia folclórica alemã', st:2, p:['g e g e-','d c d c-','d d e f d-','e e f g e-','g e g e','f e d c-']},
 {t:'O Fazendeiro', orig:'Canção tradicional', st:2, p:['g c c c c c-','d e e e e e-','g g a g e c','d e e d d c-']},
 {t:'Manhã', orig:'Edvard Grieg, 1875', st:2, p:['g e d c d e','g e d c d e','d e g e g a','e a g e d c-']},
 {t:'Sinfonia do Novo Mundo', orig:'Antonín Dvořák, 1893', st:2, p:['e- g g-','e- d c-','d e g e d-','e- g g-','e- d c-','d e d c c-']},
 {t:'Cumbaiá', orig:'Canção tradicional', st:2, p:['c e g g g- a a g-','c e g g g- f e d-','c e g g g- a a g-','f e d d c-']},
 {t:'Rema, Miguel', orig:'Canção tradicional', st:2, p:['c e g- e g a g-','e g a g-','e g g- e f e d-','c d e- d d c-']},
 {t:'Quando os Santos', orig:'Canção tradicional', st:2, p:['c e f g-','c e f g-','c e f g- e- c- e- d-','e e d c- c e g g f-','e f g- e- c- d- c-']},
 {t:'O Velhinho', orig:'Canção tradicional inglesa', st:2, p:['g e g- g e g-','a g f e d e f-','e f g- c c c c c d e f g-','g d d f e d c-']},
 {t:'O Barquinho', orig:'Canção tradicional', st:2, p:['c c c- d e-','e- d e- f g-','C C C g g g e e e c c c','g- f e- d c-']},
 {t:'Oh! Susana', orig:'Stephen Foster, 1848', st:3, p:['c d e g g a g e','c d e e d c d-','c d e g g a g e','c d e e d d c-','f- f- a a- a g g e c d-','c d e g g a g e','c d e e d d c-']},
 {t:'La Cucaracha', orig:'Folclore mexicano', st:3, p:['c c c f- a-','c c c f- a-','f f e e d d c-','c c c e- g-','c c c e- g-','C D C b a g f-']},
 {t:'Seu Lobato', orig:'Canção tradicional', st:3, p:['g g g d e e d-','b b a a g-','d d g g g d e e d-','b b a a g-','d d g g g- d d g g g-','g g g- g g g- g g g g g g','g g g d e e d-','b b a a g-']},
 {t:'Irmão Jacó', orig:'Canção tradicional francesa', st:3, p:['g a b g','g a b g','b C D-','b C D-','D E D C b g','D E D C b g','g d g-','g d g-']},
 {t:'Dona Aranha', orig:'Canção tradicional', st:3, p:['d g g g a b b-','b a g a b g-','b b C D- D C b C D b-','g g a b b- a g a b g-','d d g g g a b b-','b a g a b g-']},
 {t:'Cotovia', orig:'Canção tradicional francesa', st:3, p:['g a b b- a g a b g d-','g a b b- a g a b g-']},
 {t:'Canção de Ninar', orig:'Johannes Brahms, 1868', st:3, p:['e e g-','e e g-','e g C- b- a a g-','d e f- d d e f-','d f b a- g- b C-']},
 {t:'Valsa da Despedida', orig:'Melodia tradicional escocesa', st:3, p:['d g- g g b a- g a b- g g b','D E- E D- b b g a- g a b- g e e d g-']},
 {t:'Graça Maravilhosa', orig:'Melodia tradicional', st:3, p:['d g- b g b a g- e d-','d g- b g b a D-','b D- b D b g- d e g g e d-','d g- b g b a g-']},
 {t:'Parabéns a Você', orig:'Melodia tradicional · só a melodia', st:3, tip:'Só a melodia: a família canta junto!', p:['g g a g C b-','g g a g D C-','g g G E C b a-','F F E C D C-']},
 {t:'Feliz Natal', orig:'Canção tradicional inglesa', st:3, p:['g C C D C b a a','a D D E D C b g','g E E F E D C a','g g a D b C-']},
 {t:'Noite Feliz', orig:'Franz Gruber, 1818', st:3, p:['g- a g e-','g- a g e-','D- D b-','C- C g-','a- a C- b a g- a g e-','a- a C- b a g- a g e-','D- D F- D b C- E-','C- g e g- f d c-']},
];

module.exports = { PN, SC, RF };
