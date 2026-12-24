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
 {t:'O Sapinho Verde', sub:'chegou o Fá (verde)', st:2, nova:'f', tip:'O Fá fica do lado esquerdo dos 3 pretinhos.', p:[
  'c e f f e c | O sa-pi-nho ver-de', 'd e f f e d | pu-la na la-go-a,', 'c d e f f f | co-a-xa, co-a-xa,', 'f e d c- | e mer-gu-lha!']},
 {t:'Hino à Alegria', sub:'a música famosa do Beethoven', st:2, orig:'Beethoven, 1824 · só a melodia', tip:'Começa no Mi e termina no Dó. Toque bem devagar.', p:['e e f g g f e d','c c d e e- d d-','e e f g g f e d','c c d e d- c c-']},
 {t:'Lá no Alto', sub:'chegou o Lá (azul)', st:2, nova:'a', tip:'O Lá é o vizinho da direita do Sol.', p:[
  'g a g e- | Lá no al-to,', 'g a g e- | pas-sa-ri-nho,', 'c e g a- | vo-a, vo-a', 'a g e c- | pro seu ni-nho.']},
 {t:'Brilha, Brilha, Estrelinha', sub:'chegou a hora da estrelinha', st:2, orig:'Cantiga tradicional · 3ª e 4ª linhas do Teco', tip:'Cada nota se repete duas vezes: bri-lha, bri-lha!', p:[
  'c c g g a a g- | Bri-lha, bri-lha, es-tre-linha,', 'f f e e d d c- | que-ro ver vo-cê bri-lhar.', 'g g f f e e d- | Lá no al-to, lá no céu,', 'g g f f e e d- | pis-ca, pis-ca sem pa-rar.', 'c c g g a a g- | Bri-lha, bri-lha, es-tre-linha,', 'f f e e d d c- | que-ro ver vo-cê bri-lhar.']},
 {t:'Cai, Cai, Balão', sub:'cantiga de festa junina', st:2, orig:'Cantiga tradicional brasileira', tip:'As duas primeiras linhas são iguais. Aprendeu uma, aprendeu as duas!', p:[
  'g g f e | Cai, cai, ba-lão,', 'g g f e | cai, cai, ba-lão,', 'g a g f e d- | a-qui na mi-nha mão.', 'd e f d e f | Não cai, não, não cai, não,', 'd e f- | não cai, não,', 'g a g f e d c- | cai na ru-a do sa-bão!']},
 {t:'Marcha, Soldado', sub:'para marchar pela casa', st:2, orig:'Cantiga tradicional brasileira', tip:'Toque firme, como passos de soldado: um, dois, um, dois.', p:[
  'g g e c c | Mar-cha, sol-da-do,', 'e g g g e d- | ca-be-ça de pa-pel,', 'e f f f d g g | se não mar-char di-rei-to', 'a g f e d c- | vai pre-so pro quar-tel!']},
 {t:'A Escada das Cores', sub:'chegou o Si (roxo) e o Dó de cima', st:3, nova:'b', tip:'A bolinha de anel é o Dó de cima: a próxima tecla vermelha à direita.', p:[
  'c d e f g a b C- | Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó!', 'C b a g f e d c- | Dó, Si, Lá, Sol, Fá, Mi, Ré, Dó!']},
 {t:'Atirei o Pau no Gato', sub:'as sete cores numa cantiga', st:3, orig:'Cantiga tradicional brasileira', tip:'Na linha 4 o dedo pula do Dó para o Lá. Treine só esse pulo antes.', p:[
  'g f e d e f g g g- | A-ti-rei o pau no ga-to-to,', 'a g f f f- | mas o ga-to-to', 'g f e e e- | não mor-reu-reu-reu.', 'c c a a a- | Do-na Chi-ca-cá', 'b a g g g- | ad-mi-rou-se-se', 'e f g e f g | do ber-ro, do ber-ro', 'f e d c- | que_o ga-to deu!']},
 {t:'Canção das Sete Cores', sub:'a grande final', st:3, tip:'Terminou esta? Você ganhou o certificado das Sete Cores!', p:[
  'c c c- | Ver-me-lho,', 'd d d- | la-ran-ja,', 'e e e e- | a-ma-re-lo,', 'f f f f- | Fá é ver-de,', 'g g g g g- | a-zul cla-ri-nho,', 'a a a a a- | a-zul es-cu-ro,', 'b b b b- | Si é ro-xo,', 'C b a g f e d c- | Dó, Si, Lá, Sol, Fá, Mi, Ré, Dó!']},
];

const RF = [ // 3. Repertório da Família · as mais conhecidas primeiro, depois as outras melodias de domínio público
 {t:'Ciranda, Cirandinha', orig:'Cantiga tradicional brasileira', st:2, tip:'Quase tudo é na parte de cima do teclado: as bolinhas de anel.', p:[
  'g C C E E G G | Ci-ran-da, ci-ran-di-nha,', 'F E D G E D C- | va-mos to-dos ci-ran-dar,', 'E G F E D C b g | va-mos dar a mei-a vol-ta,', 'F D E C D b C- | vol-ta_e mei-a va-mos dar.']},
 {t:'Escravos de Jó', orig:'Cantiga tradicional brasileira', st:3, tip:'Na palavra “cra” o dedo pula para o Dó de cima.', p:[
  'g C b a g | Es-cra-vos de Jó', 'a g a g f e- | jo-ga-vam ca-xan-gá.', 'g e g e | Ti-ra, bo-ta,', 'g e g C E E D C- | dei-xa_o Zé Pe-rei-ra fi-car.', 'g a g e g a g | Guer-rei-ros com guer-rei-ros', 'e g a g a b C- | fa-zem zi-gue zi-gue zá.']},
 {t:'Parabéns a Você', orig:'Melodia tradicional · só a melodia', st:3, tip:'Só a melodia: a família canta junto!', p:['g g a g C b-','g g a g D C-','g g G E C b a-','F F E C D C-']},
 {t:'Bate o Sino (Jingle Bells)', orig:'James Pierpont, 1857', st:2, p:['e e e- e e e-','e g c d e-','f f f f f e e e','e d d e d- g-','e e e- e e e-','e g c d e-','f f f f f e e e','g g f d c-']},
 {t:'Irmão Jacó', orig:'Canção tradicional francesa', st:3, p:['g a b g','g a b g','b C D-','b C D-','D E D C b g','D E D C b g','g d g-','g d g-']},
 {t:'Seu Lobato', orig:'Canção tradicional', st:3, p:['g g g d e e d-','b b a a g-','d d g g g d e e d-','b b a a g-','d d g g g- d d g g g-','g g g- g g g- g g g g g g','g g g d e e d-','b b a a g-']},
 {t:'A Dona Aranha', orig:'Canção tradicional', st:3, p:['d g g g a b b-','b a g a b g-','b b C D- D C b C D b-','g g a b b- a g a b g-','d d g g g a b b-','b a g a b g-']},
 {t:'Noite Feliz', orig:'Franz Gruber, 1818', st:3, p:['g- a g e-','g- a g e-','D- D b-','C- C g-','a- a C- b a g- a g e-','a- a C- b a g- a g e-','D- D F- D b C- E-','C- g e g- f d c-']},
 {t:'Maria e o Carneirinho', orig:'Melodia tradicional americana', st:1, p:['e d c d e e e-','d d d- e g g-','e d c d e e e e','d d e d c-']},
 {t:'À Luz da Lua', orig:'Melodia tradicional francesa · letra do Teco', st:1, p:[
  'c c c d e- d- | Lu-a, lu-a chei-a,', 'c e d d c- | vem bri-lhar no céu.', 'c c c d e- d- | Lu-a, lu-a chei-a,', 'c e d d c- | vem bri-lhar no céu.']},
 {t:'A Gansa da Vovó', orig:'Melodia tradicional', st:1, p:['e- e d c- c','d- d f e d c-','g- g f e- c','d- d f e d c-']},
 {t:'Os Patinhos', orig:'Melodia folclórica alemã · letra do Teco', st:1, p:[
  'c d e f g- g- | Pa-ti-nhos vão na-dar,', 'a a a a g- | nu-ma fi-la só,', 'a a a a g- | to-dos jun-ti-nhos,', 'f f f f e- e- | mer-gu-lham na á-gua,', 'd d d d c- | quá, quá, quá, quá, quá!']},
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
 {t:'Cotovia', orig:'Canção tradicional francesa', st:3, p:['g a b b- a g a b g d-','g a b b- a g a b g-']},
 {t:'Canção de Ninar', orig:'Johannes Brahms, 1868', st:3, p:['e e g-','e e g-','e g C- b- a a g-','d e f- d d e f-','d f b a- g- b C-']},
 {t:'Valsa da Despedida', orig:'Melodia tradicional escocesa', st:3, p:['d g- g g b a- g a b- g g b','D E- E D- b b g a- g a b- g e e d g-']},
 {t:'Graça Maravilhosa', orig:'Melodia tradicional', st:3, p:['d g- b g b a g- e d-','d g- b g b a D-','b D- b D b g- d e g g e d-','d g- b g b a g-']},
 {t:'Feliz Natal', orig:'Canção tradicional inglesa', st:3, p:['g C C D C b a a','a D D E D C b g','g E E F E D C a','g g a D b C-']},
];

module.exports = { PN, SC, RF };
