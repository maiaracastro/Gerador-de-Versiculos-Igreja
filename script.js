let lastIndex = -1;

const versiculos = [
    // --- Categoria A: Amor de Deus / Salvação / Obra da Cruz (ARC) ---
    { texto: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.", referencia: "João 3:16" },
    { texto: "Porque pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus.", referencia: "Efésios 2:8" },
    { texto: "Mas Deus prova o seu amor para conosco, em que Cristo morreu por nós, sendo nós ainda pecadores.", referencia: "Romanos 5:8" },
    { texto: "Quem nos separará do amor de Cristo? Nem a morte, nem a vida, nem os anjos, nem os principados, nem as coisas presentes, nem as futuras.", referencia: "Romanos 8:38-39" },
    { texto: "Mas ele foi ferido por causa das nossas transgressões, e moído por causa das nossas iniquidades; o castigo que nos traz a paz estava sobre ele, e pelas suas pisaduras fomos sarados.", referencia: "Isaías 53:5" },
    { texto: "Aquele que não conheceu pecado, ele o fez pecado por nós; para que nele fôssemos feitos justiça de Deus.", referencia: "2 Coríntios 5:21" },
    { texto: "Já estou crucificado com Cristo; e vivo, não mais eu, mas Cristo vive em mim; e a vida que agora vivo na carne, vivo-a pela fé do Filho de Deus, o qual me amou e se entregou a si mesmo por mim.", referencia: "Gálatas 2:20" },
    { texto: "Vede quão grande amor nos tem concedido o Pai, que fôssemos chamados filhos de Deus. Por isso, o mundo não nos conhece, porque não conhece a ele.", referencia: "1 João 3:1" },
    { texto: "Nisto consiste o amor: não em que nós tenhamos amado a Deus, mas em que ele nos amou e enviou seu Filho para propiciação pelos nossos pecados.", referencia: "1 João 4:10" },
    { texto: "Em quem temos a redenção pelo seu sangue, a remissão das ofensas, segundo as riquezas da sua graça.", referencia: "Efésios 1:7" },
    { texto: "Nisto se manifestou o amor de Deus para conosco: em que Deus enviou seu Filho unigênito ao mundo, para que por ele vivamos.", referencia: "1 João 4:9" },
    { texto: "Nós o amamos porque ele nos amou primeiro.", referencia: "1 João 4:19" },
    { texto: "O Senhor, teu Deus, o poderoso, está no meio de ti, ele salvará; ele se deleitará em ti com alegria; calar-se-á por seu amor, regozijar-se-á em ti com júbulo.", referencia: "Sofonias 3:17" },
    { texto: "Portanto, se alguém está em Cristo, é nova criação. As coisas antigas já passaram; eis que tudo se fez novo.", referencia: "2 Coríntios 5:17" },
    { texto: "Porque o reino de Deus não é comida nem bebida, mas justiça, e paz, e alegria no Espírito Santo.", referencia: "Romanos 14:17" },
    { texto: "Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna, por Cristo Jesus, nosso Senhor.", referencia: "Romanos 6:23" },
    
    // --- Categoria B: Força / Coragem / Graça (ARC) ---
    { texto: "Posso todas as coisas em Cristo que me fortalece.", referencia: "Filipenses 4:13" },
    { texto: "Não to mandei eu? Esforça-te e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor, teu Deus, é contigo, por onde quer que andares.", referencia: "Josué 1:9" },
    { texto: "Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te fortaleço, e te ajudo, e te sustento com a destra da minha justiça.", referencia: "Isaías 41:10" },
    { texto: "Mas os que esperam no Senhor renovarão as suas forças, subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão.", referencia: "Isaías 40:31" },
    { texto: "E disse-me: A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza. De boa vontade, pois, me gloriarei nas minhas fraquezas, para que sobre mim repouse o poder de Cristo.", referencia: "2 Coríntios 12:9" },
    { texto: "Cheguemo-nos, pois, com confiança ao trono da graça, para que possamos alcançar misericórdia e achar graça, a fim de sermos ajudados em tempo oportuno.", referencia: "Hebreus 4:16" },
    { texto: "O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?", referencia: "Salmos 27:1" },
    { texto: "A minha carne e o meu coração desfalecem; mas Deus é a fortaleza do meu coração e a minha porção para sempre.", referencia: "Salmos 73:26" },
    { texto: "Vigiai, estai firmes na fé, portai-vos varonilmente e fortalecei-vos.", referencia: "1 Coríntios 16:13" },
    { texto: "Porque Deus não nos deu o espírito de temor, mas de fortaleza, e de amor, e de moderação.", referencia: "2 Timóteo 1:7" },
    { texto: "O Senhor dará força ao seu povo; o Senhor abençoará o seu povo com paz.", referencia: "Salmos 29:11" },
    { texto: "O Senhor é o meu rochedo, e o meu lugar forte, e o meu libertador; o meu Deus, a minha fortaleza, em quem confio; o meu escudo, a força da minha salvação e o meu alto refúgio.", referencia: "Salmos 18:2" },
    { texto: "Esforçai-vos, e ele fortalecerá o vosso coração, vós todos os que esperais no Senhor.", referencia: "Salmos 31:24" },
    { texto: "Alegrai-vos na esperança, sede pacientes na tribulação, perseverai na oração.", referencia: "Romanos 12:12" },
    
    // --- Categoria C: Milagre / Poder de Deus (ARC) ---
    { texto: "Para os homens é impossível, mas não para Deus; porque para Deus todas as coisas são possíveis.", referencia: "Marcos 10:27" },
    { texto: "Ora, àquele que é poderoso para fazer tudo muito mais abundantemente além daquilo que pedimos ou pensamos, segundo o poder que em nós opera.", referencia: "Efésios 3:20" },
    { texto: "Clama a mim, e responder-te-ei, e anunciar-te-ei coisas grandes e firmes que não sabes.", referencia: "Jeremias 33:3" },
    { texto: "Deus é o nosso refúgio e fortaleza, socorro bem-presente na angústia.", referencia: "Salmos 46:1" },
    { texto: "Tu és o Deus que faz maravilhas; tu tens feito notório o teu poder entre os povos.", referencia: "Salmos 77:14" },
    { texto: "Eis que eu sou o Senhor, o Deus de toda a carne. Acaso, seria qualquer coisa maravilhosa demais para mim?", referencia: "Jeremias 32:27" },
    { texto: "E Jesus disse-lhe: Se tu podes crer; tudo é possível ao que crê.", referencia: "Marcos 9:23" },
    { texto: "Eu te louvarei, porque de um modo assombroso e tão maravilhoso fui formado; maravilhosas são as tuas obras, e a minha alma o sabe muito bem.", referencia: "Salmos 139:14" },
    { texto: "O Senhor, teu Deus, o poderoso, está no meio de ti, ele salvará; ele se deleitará em ti com alegria; calar-se-á por seu amor, regozijar-se-á em ti com júbulo.", referencia: "Sofonias 3:17" },
    { texto: "O Senhor cumprirá o que tenho a meu respeito; a tua misericórdia, ó Senhor, dura para sempre; não desampares as obras das tuas mãos.", referencia: "Salmos 138:8" },
    { texto: "O Senhor é a minha força e o meu escudo; nele confiou o meu coração, e fui socorrido; pelo que o meu coração salta de prazer, e com o meu canto o louvarei.", referencia: "Salmos 28:7" },
    
    // --- Categoria D: Promessas sobre a Vinda de Cristo e o Céu (ARC) ---
    { texto: "Não se turbe o vosso coração; credes em Deus, crede também em mim. Na casa de meu Pai há muitas moradas; se não fosse assim, eu vo-lo teria dito. Vou preparar-vos lugar.", referencia: "João 14:1-2" },
    { texto: "E, quando eu for e vos preparar lugar, virei outra vez e vos levarei para mim mesmo, para que, onde eu estiver, estejais vós também.", referencia: "João 14:3" },
    { texto: "Porque o mesmo Senhor descerá do céu com alarido, e com voz de arcanjo, e com a trombeta de Deus; e os mortos em Cristo ressuscitarão primeiro. Depois, nós, os que ficarmos vivos, seremos arrebatados juntamente com eles nas nuvens, a encontrar o Senhor nos ares, e assim estaremos sempre com o Senhor.", referencia: "1 Tessalonicenses 4:16-17" },
    { texto: "Os quais lhes disseram: Homens galileus, por que estais olhando para o céu? Esse Jesus, que dentre vós foi recebido em cima no céu, há de vir assim como para o céu o vistes ir.", referencia: "Atos 1:11" },
    { texto: "Bem-aventurados aqueles que guardam os seus mandamentos, para que tenham direito à árvore da vida e possam entrar na cidade pelas portas.", referencia: "Apocalipse 22:14" },
    { texto: "E Deus limpará de seus olhos toda lágrima, e não haverá mais morte, nem pranto, nem clamor, nem dor, porque já as primeiras coisas são passadas.", referencia: "Apocalipse 21:4" },
    { texto: "Eis que venho sem demora; guarda o que tens, para que ninguém tome a tua coroa.", referencia: "Apocalipse 3:11" },
    { texto: "Porque o Filho do Homem virá na glória de seu Pai, com os seus anjos; e, então, dará a cada um segundo as suas obras.", referencia: "Mateus 16:27" },
    { texto: "Assim também Cristo, oferecendo-se uma vez para tirar os pecados de muitos, aparecerá segunda vez, sem pecado, aos que o esperam para salvação.", referencia: "Hebreus 9:28" },
    
    // --- Categoria E: O Espírito Santo (Consolador e Ajudador) (ARC) ---
    { texto: "Mas aquele Consolador, o Espírito Santo, que o Pai enviará em meu nome, vos ensinará todas as coisas e vos fará lembrar de tudo quanto vos tenho dito.", referencia: "João 14:26" },
    { texto: "E eu rogarei ao Pai, e ele vos dará outro Consolador, para que fique convosco para sempre.", referencia: "João 14:16" },
    { texto: "Mas recebereis poder, ao descer sobre vós o Espírito Santo, e sereis minhas testemunhas tanto em Jerusalém como em toda a Judeia e Samaria e até aos confins da terra.", referencia: "Atos 1:8" },
    { texto: "O Espírito do Senhor é sobre mim, pelo que me ungiu para evangelizar os pobres, enviou-me a curar os quebrantados do coração.", referencia: "Lucas 4:18" },
    { texto: "Mas o fruto do Espírito é: caridade, gozo, paz, longanimidade, benignidade, bondade, fé, mansidão, temperança.", referencia: "Gálatas 5:22-23" },
    { texto: "E não entristeçais o Espírito Santo de Deus, no qual estais selados para o Dia da redenção.", referencia: "Efésios 4:30" },
    { texto: "Porque todos os que são guiados pelo Espírito de Deus, esses são filhos de Deus.", referencia: "Romanos 8:14" },
    { texto: "Ora, o Deus de esperança vos encha de todo o gozo e paz em crença, para que abundeis em esperança pela virtude do Espírito Santo.", referencia: "Romanos 15:13" },
    { texto: "O Espírito ajuda as nossas fraquezas; porque não sabemos o que havemos de pedir como convém, mas o mesmo Espírito intercede por nós com gemidos inexprimíveis.", referencia: "Romanos 8:26" },
    
    // --- Categoria F: União e Família (ARC) ---
    { texto: "Oh! Quão bom e quão suave é que os irmãos vivam em união!", referencia: "Salmos 133:1" },
    { texto: "Suportando-vos uns aos outros, e perdoando-vos uns aos outros, se alguém tiver queixa contra outro; assim como Cristo vos perdoou, assim fazei vós também.", referencia: "Colossenses 3:13" },
    { texto: "E, sobre tudo isto, revesti-vos de caridade, que é o vínculo da perfeição.", referencia: "Colossenses 3:14" },
    { texto: "Honra a teu pai e a tua mãe, para que se prolonguem os teus dias na terra que o Senhor, teu Deus, te dá.", referencia: "Êxodo 20:12" },
    { texto: "Assim não são mais dois, mas uma só carne. Portanto, o que Deus ajuntou, não o separe o homem.", referencia: "Mateus 19:6" },
    { texto: "Instrui o menino no caminho em que deve andar; e, até quando envelhecer, não se desviará dele.", referencia: "Provérbios 22:6" },
    { texto: "Porém, se vos parece mal aos vossos olhos servir ao Senhor, escolhei hoje a quem sirvais... Eu e a minha casa serviremos ao Senhor.", referencia: "Josué 24:15" },
    { texto: "Porque vós sois o templo do Deus vivente, como Deus disse: Neles habitarei e entre eles andarei; e eu serei o seu Deus, e eles serão o meu povo.", referencia: "2 Coríntios 6:16" },
    { texto: "Mas, se alguém não tem cuidado dos seus e, principalmente, dos da sua família, negou a fé e é pior do que o infiel.", referencia: "1 Timóteo 5:8" },
    
    // --- Categoria G: Chamado para a Obra de Deus (ARC) ---
    { texto: "Portanto, ide, ensinai todas as nações, batizando-as em nome do Pai, e do Filho, e do Espírito Santo; Ensinando-as a guardar todas as coisas que eu vos tenho mandado; e eis que eu estou convosco todos os dias, até à consumação dos séculos. Amém!", referencia: "Mateus 28:19-20" },
    { texto: "E disse-lhes: Ide por todo o mundo, pregai o evangelho a toda criatura.", referencia: "Marcos 16:15" },
    { texto: "O Espírito do Senhor JEOVÁ está sobre mim, porque o Senhor me ungiu para pregar boas-novas aos mansos; enviou-me a restaurar os contritos de coração.", referencia: "Isaías 61:1" },
    { texto: "Depois disto, ouvi a voz do Senhor, que dizia: A quem enviarei, e quem há de ir por nós? Então, disse eu: Eis-me aqui, envia-me a mim.", referencia: "Isaías 6:8" },
    { texto: "Disse-lhes, pois, Jesus outra vez: Paz seja convosco! Assim como o Pai me enviou, também eu vos envio a vós.", referencia: "João 20:21" },
    { texto: "Não me escolhestes vós a mim, mas eu vos escolhi a vós, e vos nomeei, para que vades e deis fruto, e o vosso fruto permaneça, a fim de que tudo quanto em meu nome pedirdes ao Pai, ele vo-lo conceda.", referencia: "João 15:16" },
    { texto: "Então, disse aos seus discípulos: A seara é realmente grande, mas poucos são os ceifeiros. Rogai, pois, ao Senhor da seara que mande ceifeiros para a sua seara.", referencia: "Mateus 9:37-38" },
    { texto: "O evangelho que vos tenho anunciado, o qual também recebestes, e no qual também permaneceis; Pelo qual também sois salvos, se o retiverdes tal como vo-lo tenho anunciado; se não é que crestes em vão.", referencia: "1 Coríntios 15:1-2" },
    
    // --- Categoria H: Proteção e Livramento (ARC) ---
    { texto: "Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará. Direi do Senhor: Ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.", referencia: "Salmos 91:1-2" },
    { texto: "O anjo do Senhor acampa-se ao redor dos que o temem, e os livra.", referencia: "Salmos 34:7" },
    { texto: "O Senhor te guardará de todo o mal; ele guardará a tua alma. O Senhor guardará a tua entrada e a tua saída, desde agora e para sempre.", referencia: "Salmos 121:7-8" },
    { texto: "Torre forte é o nome do Senhor; a ela correrá o justo e estará em alto refúgio.", referencia: "Provérbios 18:10" },
    { texto: "Mas fiel é o Senhor, que vos confortará e guardará do maligno.", referencia: "2 Tessalonicenses 3:3" },
    { texto: "Toda ferramenta preparada contra ti não prosperará; e toda língua que se levantar contra ti em juízo, tu a condenarás.", referencia: "Isaías 54:17" },
    { texto: "Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo; a tua vara e o teu cajado me consolam.", referencia: "Salmos 23:4" },
    { texto: "Tu és o meu refúgio e o meu escudo; espero na tua palavra.", referencia: "Salmos 119:114" },
    { texto: "O Senhor pelejará por vós, e vós vos calareis.", referencia: "Êxodo 14:14" },
    { texto: "Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.", referencia: "1 Pedro 5:7" },
    
    // --- Categoria I: Cura e Restauração (ARC) ---
    { texto: "É ele que perdoa todas as tuas iniquidades e sara todas as tuas enfermidades.", referencia: "Salmos 103:3" },
    { texto: "Sara os quebrantados de coração e lhes ata as suas feridas.", referencia: "Salmos 147:3" },
    { texto: "Cura-me, Senhor, e sararei; salva-me, e serei salvo; porque tu és o meu louvor.", referencia: "Jeremias 17:14" },
    { texto: "Levando ele mesmo em seu corpo os nossos pecados sobre o madeiro, para que, mortos para os pecados, pudéssemos viver para a justiça; e pelas suas feridas fostes sarados.", referencia: "1 Pedro 2:24" },
    { texto: "E ele lhe disse: Filha, a tua fé te salvou; vai-te em paz e sê curada deste teu mal.", referencia: "Marcos 5:34" },
    { texto: "E a oração da fé salvará o doente, e o Senhor o levantará; e, se houver cometido pecados, ser-lhe-ão perdoados.", referencia: "Tiago 5:15" },
    { texto: "Se diligentemente ouvires a voz do Senhor, teu Deus, e fizeres o que é reto aos seus olhos, e deres ouvidos aos seus mandamentos, e guardares todos os seus estatutos, nenhuma das enfermidades porei sobre ti, que pus sobre o Egito; porque eu sou o Senhor, que te sara.", referencia: "Êxodo 15:26" },
    { texto: "O coração alegre é bom remédio, mas o espírito abatido seca os ossos.", referencia: "Provérbios 17:22" },

    // --- Categoria J: Ansiedade e Paz (ARC) ---
    { texto: "Não estejais inquietos por coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus, pela oração e súplicas, com ação de graças.", referencia: "Filipenses 4:6" },
    { texto: "E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentimentos em Cristo Jesus.", referencia: "Filipenses 4:7" },
    { texto: "Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.", referencia: "1 Pedro 5:7" },
    { texto: "Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.", referencia: "João 14:27" },
    { texto: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.", referencia: "Mateus 11:28" },
    { texto: "Não vos inquieteis, pois, pelo dia de amanhã, porque o dia de amanhã cuidará de si mesmo. Basta a cada dia o seu mal.", referencia: "Mateus 6:34" },
    { texto: "Quando se multiplicam dentro de mim os meus cuidados, as tuas consolações recreiam a minha alma.", referencia: "Salmos 94:19" },
    { texto: "Buscai primeiro o Reino de Deus e a sua justiça, e todas essas coisas vos serão acrescentadas.", referencia: "Mateus 6:33" },
    { texto: "Em paz me deitarei e dormirei, porque só tu, Senhor, me fazes habitar em segurança.", referencia: "Salmos 4:8" },
    
    // --- Categoria K: Providência Divina (ARC) ---
    { texto: "O Senhor é o meu pastor; nada me faltará. Deitar-me faz em verdes pastos, guia-me mansamente a águas tranquilas.", referencia: "Salmos 23:1-2" },
    { texto: "Não vos assemelheis, pois, a eles, porque vosso Pai sabe o que vos é necessário, antes de vós lho pedirdes.", referencia: "Mateus 6:8" },
    { texto: "Bendito seja o Senhor, que de dia em dia nos carrega de benefícios; o Deus que é a nossa salvação.", referencia: "Salmos 68:19" },
    { texto: "Porque o Senhor Deus é um sol e escudo; o Senhor dará graça e glória; não negará bem algum aos que andam na retidão.", referencia: "Salmos 84:11" },
    { texto: "Os olhos de todos esperam em ti, e tu lhes dás o seu mantimento a seu tempo. Abres a mão e satisfazes os desejos de todos os viventes.", referencia: "Salmos 145:15-16" },
    { texto: "E Deus é poderoso para fazer que toda a graça vos abunde, a fim de que, tendo sempre, em tudo, toda suficiência, superabundeis em toda boa obra.", referencia: "2 Coríntios 9:8" },
    { texto: "Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.", referencia: "Romanos 8:28" },
    { texto: "Em Deus faremos proezas, porque ele é que pisará os nossos inimigos.", referencia: "Salmos 60:12" },
    { texto: "O Senhor fará tudo por mim; a tua benignidade, ó Senhor, dura para sempre; não desampares as obras das tuas mãos.", referencia: "Salmos 138:8" },
    
    // --- Categoria L: Redenção e Perdão de Pecados (ARC) ---
    { texto: "Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça.", referencia: "1 João 1:9" },
    { texto: "Em quem temos a redenção pelo seu sangue, a remissão das ofensas, segundo as riquezas da sua graça.", referencia: "Efésios 1:7" },
    { texto: "Pois tu, Senhor, és bom, e pronto a perdoar, e abundante em benignidade para todos os que te invocam.", referencia: "Salmos 86:5" },
    { texto: "Antes, sede uns para com os outros benignos, misericordiosos, perdoando-vos uns aos outros, como também Deus vos perdoou em Cristo.", referencia: "Efésios 4:32" },
    { texto: "Suportando-vos uns aos outros e perdoando-vos uns aos outros, se alguém tiver queixa contra outro; assim como Cristo vos perdoou, assim fazei vós também.", referencia: "Colossenses 3:13" },
    { texto: "Pois ele nos resgatou do poder das trevas e nos transportou para o Reino do seu Filho amado, em quem temos a redenção, a saber, a remissão dos pecados.", referencia: "Colossenses 1:13-14" },
    { texto: "Sede, pois, imitadores de Deus, como filhos amados; e aindai em amor, como também Cristo vos amou e se entregou a si mesmo por nós, em oferta e sacrifício a Deus, em cheiro suave.", referencia: "Efésios 5:1-2" },
    { texto: "Mas, se vós não perdoardes, também vosso Pai, que está nos céus, vos não perdoará as vossas ofensas.", referencia: "Marcos 11:26" },
    { texto: "Porque todos pecaram e destituídos estão da glória de Deus, sendo justificados gratuitamente pela sua graça, pela redenção que há em Cristo Jesus.", referencia: "Romanos 3:23-24" },
    
    // --- Categoria M: Refrigério e Descanso (ARC) ---
    { texto: "Refrigera a minha alma; guia-me pelas veredas da justiça por amor do seu nome.", referencia: "Salmos 23:3" },
    { texto: "Tomai sobre vós o meu jugo, e aprendei de mim, que sou manso e humilde de coração, e encontrareis descanso para a vossa alma. Porque o meu jugo é suave, e o meu fardo é leve.", referencia: "Mateus 11:29-30" },
    { texto: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.", referencia: "Mateus 11:28" },
    { texto: "Em paz me deitarei e dormirei, porque só tu, Senhor, me fazes habitar em segurança.", referencia: "Salmos 4:8" },
    { texto: "Descansa no Senhor e espera nele; não te indignes por causa daquele que prospera em seu caminho, por causa do homem que executa astutos intentos.", referencia: "Salmos 37:7" },
    { texto: "Tu conservarás em paz aquele cuja mente está firme em ti; porque ele confia em ti.", referencia: "Isaías 26:3" },
    { texto: "Volta, ó minha alma, para o teu repouso, pois o Senhor te tem beneficiado.", referencia: "Salmos 116:7" },
    { texto: "Porque assim diz o Senhor JEOVÁ, o Santo de Israel: Em vos converterdes e em descansardes, estaria a vossa salvação; no sossego e na confiança, estaria a vossa força, mas não o quisestes.", referencia: "Isaías 30:15" },
    { texto: "Assim, resta ainda um repouso sabático para o povo de Deus. Porque aquele que entrou no seu repouso, ele próprio repousou de suas obras, como Deus das suas.", referencia: "Hebreus 4:9-10" },
    { texto: "O justo come até que a sua alma fique satisfeita, mas o ventre dos ímpios terá necessidade.", referencia: "Provérbios 13:25" },
    
    // --- Categoria N: Bênçãos e Prosperidade (ARC) ---
    { texto: "A bênção do Senhor é que enriquece, e, com ela, não acrescenta dores.", referencia: "Provérbios 10:22" },
    { texto: "O meu Deus, segundo as suas riquezas, suprirá todas as vossas necessidades em glória, por Cristo Jesus.", referencia: "Filipenses 4:19" },
    { texto: "Porque eu bem sei os pensamentos que penso de vós, diz o Senhor; pensamentos de paz e não de mal, para vos dar o fim que esperais.", referencia: "Jeremias 29:11" },
    { texto: "O Senhor te abrirá o seu bom tesouro, o céu, para dar chuva à tua terra no seu tempo e para abençoar toda a obra das tuas mãos.", referencia: "Deuteronômio 28:12" },
    { texto: "Conceda-te o desejo do teu coração e cumpra todo o teu desígnio.", referencia: "Salmos 20:4" },
    { texto: "O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti.", referencia: "Números 6:24-25" },
    { texto: "O que atenta prudentemente para a palavra achará o bem, e o que confia no Senhor será bem-aventurado.", referencia: "Provérbios 16:20" },
    { texto: "Confia ao Senhor as tuas obras, e teus pensamentos serão estabelecidos.", referencia: "Provérbios 16:3" },
    { texto: "Provai e vede que o Senhor é bom; bem-aventurado o homem que nele confia.", referencia: "Salmos 34:8" },
    { texto: "Eu vim para que tenham vida e a tenham com abundância.", referencia: "João 10:10" },

    // --- Categoria O: Evangelística (ARC) ---
    { texto: "Porque não me envergonho do evangelho de Cristo, pois é o poder de Deus para salvação de todo aquele que crê.", referencia: "Romanos 1:16" },
    { texto: "E disse-lhes: Ide por todo o mundo, pregai o evangelho a toda criatura.", referencia: "Marcos 16:15" },
    { texto: "A saber: Se, com a tua boca, confessares ao Senhor Jesus e, em teu coração, creres que Deus o ressuscitou dos mortos, serás salvo. Visto que com o coração se crê para a justiça, e com a boca se faz confissão para a salvação.", referencia: "Romanos 10:9-10" },
    { texto: "E em nenhum outro há salvação, porque também debaixo do céu nenhum outro nome há, dado entre os homens, pelo qual devamos ser salvos.", referencia: "Atos 4:12" },
    { texto: "E eles disseram: Crê no Senhor Jesus Cristo e serás salvo, tu e a tua casa.", referencia: "Atos 16:31" },
    { texto: "Disse-lhe Jesus: Eu sou o caminho, e a verdade, e a vida. Ninguém vem ao Pai senão por mim.", referencia: "João 14:6" },
    { texto: "Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei em sua casa e cearei com ele, e ele, comigo.", referencia: "Apocalipse 3:20" },
    { texto: "Arrependei-vos, pois, e convertei-vos, para que sejam apagados os vossos pecados, e venham, assim, os tempos do refrigério pela presença do Senhor.", referencia: "Atos 3:19" },
    { texto: "Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem o vosso Pai, que está nos céus.", referencia: "Mateus 5:16" },
    { texto: "Quão formosos são, sobre os montes, os pés do que anuncia as boas-novas, que faz ouvir a paz, que anuncia o bem, que faz ouvir a salvação, que diz a Sião: O teu Deus reina!", referencia: "Isaías 52:7" },
    { texto: "De sorte que a fé é pelo ouvir, e o ouvir pela palavra de Deus.", referencia: "Romanos 10:17" },
    { texto: "O Filho do Homem veio buscar e salvar o que se havia perdido.", referencia: "Lucas 19:10" },
    
    // --- Categoria P: Poder da Oração (ARC) ---
    { texto: "Não estejais inquietos por coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus, pela oração e súplicas, com ação de graças.", referencia: "Filipenses 4:6" },
    { texto: "Pedi, e dar-se-vos-á; buscai, e encontrareis; batei, e abrir-se-vos-á. Porque todo aquele que pede recebe; e o que busca encontra; e, ao que bate, se abre.", referencia: "Mateus 7:7-8" },
    { texto: "E tudo o que pedirdes em oração, crendo, o recebereis.", referencia: "Mateus 21:22" },
    { texto: "E esta é a confiança que temos nele: que, se pedirmos alguma coisa, segundo a sua vontade, ele nos ouve.", referencia: "1 João 5:14" },
    { texto: "A oração feita por um justo pode muito em seus efeitos.", referencia: "Tiago 5:16" },
    { texto: "Então, me invocareis, e ireis, e orareis a mim, e eu vos ouvirei.", referencia: "Jeremias 29:12" },
    { texto: "E tudo quanto pedirdes em meu nome, eu o farei, para que o Pai seja glorificado no Filho. Se pedirdes alguma coisa em meu nome, eu o farei.", referencia: "João 14:13-14" },
    { texto: "Porque onde estiverem dois ou três reunidos em meu nome, aí estou eu no meio deles.", referencia: "Mateus 18:20" },

    // --- Categoria Q: Libertação e Liberdade em Cristo (ARC) ---
    { texto: "Se, pois, o Filho vos libertar, verdadeiramente, sereis livres.", referencia: "João 8:36" },
    { texto: "Estai, pois, firmes na liberdade com que Cristo nos libertou, e não torneis a meter-vos debaixo do jugo da servidão.", referencia: "Gálatas 5:1" },
    { texto: "Ora, o Senhor é o Espírito; e onde está o Espírito do Senhor, aí há liberdade.", referencia: "2 Coríntios 3:17" },
    { texto: "E conhecereis a verdade, e a verdade vos libertará.", referencia: "João 8:32" },
    { texto: "Pois ele nos resgatou do poder das trevas e nos transportou para o Reino do seu Filho amado.", referencia: "Colossenses 1:13" },
    { texto: "Muitas são as aflições do justo, mas o Senhor o livra de todas.", referencia: "Salmos 34:19" },
    { texto: "O Espírito do Senhor JEOVÁ está sobre mim; porque o Senhor me ungiu... a proclamar liberdade aos cativos e a abertura de prisão aos presos.", referencia: "Isaías 61:1" },
    { texto: "Porque a lei do Espírito de vida, em Cristo Jesus, me livrou da lei do pecado e da morte.", referencia: "Romanos 8:2" },

    // --- Categoria R: Adoração e Louvor (ARC) ---
    { texto: "Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade.", referencia: "João 4:24" },
    { texto: "Tudo quanto tem fôlego louve ao Senhor. Louvai ao Senhor!", referencia: "Salmos 150:6" },
    { texto: "Entrai pelas portas dele com gratidão e em seus átrios, com louvor; louvai-o e bendizei o seu nome. Porque o Senhor é bom, e eterna, a sua misericórdia; e a sua verdade dura de geração em geração.", referencia: "Salmos 100:4-5" },
    { texto: "Bendize, ó minha alma, ao Senhor, e tudo o que há em mim bendiga o seu santo nome.", referencia: "Salmos 103:1" },
    { texto: "Eu te louvarei, Senhor, com todo o meu coração; contarei todas as tuas maravilhas.", referencia: "Salmos 9:1" },
    { texto: "Digno és, Senhor, de receber glória, e honra, e poder, porque tu criaste todas as coisas, e por tua vontade são e foram criadas.", referencia: "Apocalipse 4:11" },
    { texto: "Vinde, adoremos e prostremo-nos; ajoelhemos diante do Senhor, que nos criou.", referencia: "Salmos 95:6" },
    { texto: "Perto da meia-noite, Paulo e Silas oravam e cantavam hinos a Deus, e os outros presos os escutavam.", referencia: "Atos 16:25" },

    // --- Categoria S: Necessidade da Alma e Alívio em Cristo (ARC) ---
    { texto: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei. Tomai sobre vós o meu jugo, e aprendei de mim, que sou manso e humilde de coração, e encontrareis descanso para a vossa alma.", referencia: "Mateus 11:28-29" },
    { texto: "A minha alma espera somente em Deus; dele vem a minha salvação. Só ele é a minha rocha e a minha salvação; é a minha defesa; não serei grandemente abalado.", referencia: "Salmos 62:1-2" },
    { texto: "Por que estás abatida, ó minha alma, e por que te perturbas dentro de mim? Espera em Deus, pois ainda o louvarei pela salvação da sua face.", referencia: "Salmos 42:5" },
    { texto: "Lança o teu cuidado sobre o Senhor, e ele te susterá; não permitirá jamais que o justo seja abalado.", referencia: "Salmos 55:22" },
    { texto: "Ainda que a minha carne e o meu coração desfaçam, Deus é a fortaleza do meu coração e a minha porção para sempre.", referencia: "Salmos 73:26" },
    { texto: "Quando me lembro disto, dentro de mim derramo a minha alma; pois eu havia ido com a multidão. Fui com eles à Casa de Deus, com voz de alegria e louvor, com a multidão que festejava.", referencia: "Salmos 42:4" },
    { texto: "Mandou a sua palavra, e os sarou, e os livrou da sua destruição.", referencia: "Salmos 107:20" },
    { texto: "A tua palavra deu-me vida; isso me consolou na minha aflição.", referencia: "Salmos 119:50" },
    { texto: "Porque satisfiz a alma cansada, e toda a alma entristecida saciei.", referencia: "Jeremias 31:25" },
    { texto: "A minha alma te segue de perto; a tua destra me sustenta.", referencia: "Salmos 63:8" },
    { texto: "Ó Deus, tu és o meu Deus; de madrugada te buscarei; a minha alma tem sede de ti; a minha carne te deseja muito em uma terra seca e cansada, onde não há água.", referencia: "Salmos 63:1" },
    { texto: "Exultarei e me alegrarei na tua benignidade, pois olhaste para a minha aflição; conheceste as angústias da minha alma.", referencia: "Salmos 31:7" },
    { texto: "Ele restaura a minha alma; guia-me pelas veredas da justiça por amor do seu nome.", referencia: "Salmos 23:3" },
    
    // --- Categoria T: Obediência (ARC) ---
    { texto: "Se me amais, guardai os meus mandamentos.", referencia: "João 14:15" },
    { texto: "A obediência é melhor do que o sacrifício, e o atender melhor é do que a gordura de carneiros.", referencia: "1 Samuel 15:22" },
    { texto: "Nem todo aquele que me diz: Senhor, Senhor!, entrará no Reino dos céus, mas aquele que faz a vontade de meu Pai, que está nos céus.", referencia: "Mateus 7:21" },
    { texto: "E sede cumpridores da palavra e não somente ouvintes, enganando-vos com falsos discursos.", referencia: "Tiago 1:22" },
    { texto: "Quem atende à correção está no caminho da vida, mas o que se desvia da repreensão erra.", referencia: "Provérbios 10:17" },
    { texto: "Ensina-me a fazer a tua vontade, pois tu és o meu Deus; guie-me o teu bom Espírito por terra plana.", referencia: "Salmos 143:10" },
    { texto: "Andareis em todo o caminho que vos manda o Senhor, vosso Deus, para que vivais, e bem vos suceda, e prolongueis os dias na terra que haveis de possuir.", referencia: "Deuteronômio 5:33" },
    { texto: "E aquilo que lhe pedimos, dele o recebemos, porque guardamos os seus mandamentos e fazemos o que é agradável à sua vista.", referencia: "1 João 3:22" },
    { texto: "Aquele, porém, que atenta bem para a lei perfeita da liberdade e nisso persevera, não sendo ouvinte esquecidiço, mas fazedor da obra, este tal será bem-aventurado no seu feito.", referencia: "Tiago 1:25" },
    { texto: "Tudo o que fizermos, façamo-lo de todo o coração, como ao Senhor e não aos homens.", referencia: "Colossenses 3:23" },

    // --- Versículos de Expansão e Complementares (ARC) ---
    { texto: "Lâmpada para os meus pés é a tua palavra e luz, para o meu caminho.", referencia: "Salmos 119:105" },
    { texto: "Entrega o teu caminho ao Senhor; confia nele, e ele o fará.", referencia: "Salmos 37:5" },
    { texto: "O Senhor é bom, uma fortaleza no dia da angústia; e conhece os que confiam nele.", referencia: "Naum 1:7" },
    { texto: "Espera no Senhor, anima-te, e ele fortalecerá o teu coração; espera, pois, no Senhor.", referencia: "Salmos 27:14" },
    { texto: "Toda a boa dádiva e todo o dom perfeito vêm do alto, descendo do Pai das luzes, em quem não há mudança nem sombra de variação.", referencia: "Tiago 1:17" },
    { texto: "Alegrai-vos sempre no Senhor; outra vez digo: alegrai-vos.", referencia: "Filipenses 4:4" },
    { texto: "Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento.", referencia: "Provérbios 3:5" },
    { texto: "O Senhor JEOVÁ é a minha força, e fará os meus pés como os das cervas, e me fará andar sobre as minhas alturas.", referencia: "Habacuque 3:19" }
];

function getNextVerseIndex() {
    if (versiculos.length === 0) return -1;
    
    let newIndex;
    do {
        // Gera um índice aleatório
        newIndex = Math.floor(Math.random() * versiculos.length);
    } while (newIndex === lastIndex && versiculos.length > 1);

    lastIndex = newIndex;
    return newIndex;
}

function generateVerse() {
    const nameInput = document.getElementById('member-name');
    const resultDisplay = document.getElementById('result-display');
    const resetBtn = document.getElementById('reset-btn');
    const generateBtn = document.getElementById('generate-btn');
    
    // Pega o primeiro nome se houver, ou usa um genérico
    const name = nameInput.value.trim().split(' ')[0]; 
    const displayName = name.length > 0 ? name : "Membro Querido";

    if (versiculos.length === 0) {
        resultDisplay.innerHTML = `<div class="saudacao">Erro!</div><p class="intro">A lista de versículos está vazia.</p>`;
        resultDisplay.style.display = 'block';
        return;
    }

    const index = getNextVerseIndex();
    const verse = versiculos[index];

    const htmlContent = `
        <div class="saudacao">Olá, ${displayName}!</div>
        <p class="intro">A Palavra de Deus para você hoje é:</p>
        <div class="versiculo-texto">${verse.texto}</div>
        <span class="referencia">${verse.referencia} (ARC)</span>
    `;

    resultDisplay.innerHTML = htmlContent;
    resultDisplay.style.display = 'block';
    resetBtn.style.display = 'block';
    generateBtn.style.display = 'none';
}

function resetPage() {
    const nameInput = document.getElementById('member-name');
    const resultDisplay = document.getElementById('result-display');
    const resetBtn = document.getElementById('reset-btn');
    const generateBtn = document.getElementById('generate-btn');

    nameInput.value = '';
    resultDisplay.style.display = 'none';
    resetBtn.style.display = 'none';
    generateBtn.style.display = 'block';
    nameInput.focus();
}

// --- Event Listeners ---
document.getElementById('generate-btn').addEventListener('click', generateVerse);
document.getElementById('reset-btn').addEventListener('click', resetPage);

// Foca no campo de nome ao carregar a página
window.onload = function() {
    document.getElementById('member-name').focus();
};