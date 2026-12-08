/* Conteúdo do Painel da Escola Bíblica — IP Calvário.
   Fontes: "Escola Bíblica - Cursos de 2027" (02/12/2026), "Escola Bíblica 2027 - Texto do E-book" (1.3),
   "Escola Bíblica - Grade de 5 anos" e "Escola Bíblica - Texto do E-book" (1.17).
   Referências bíblicas entre chaves, como {Mt 5.3–12}, viram etiquetas na página.
   Para mudar uma data: edite FOLGAS ou o início dos cursos; as datas das aulas são calculadas. */
(function () {
  const FOLGAS = [
    { data: '2027-03-28', motivo: 'Páscoa' },
    { data: '2027-05-09', motivo: 'Dia das Mães' },
    { data: '2027-07-25', motivo: 'Fórum Teológico' },
    { data: '2027-08-15', motivo: 'Aniversário da igreja' },
  ];

  // Distribui as aulas pelos domingos a partir de `inicio`, pulando as folgas.
  function datar(inicio, aulas) {
    const pular = new Set(FOLGAS.map(f => f.data));
    const [a, m, d] = inicio.split('-').map(Number);
    const dia = new Date(a, m - 1, d);
    const iso = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
    return aulas.map((aula, i) => {
      while (pular.has(iso(dia))) dia.setDate(dia.getDate() + 7);
      const r = Object.assign({ n: i + 1, data: iso(dia) }, aula);
      dia.setDate(dia.getDate() + 7);
      return r;
    });
  }

  const cursos2027 = [
    {
      id: 1,
      titulo: 'O Sermão do Monte',
      periodo: '24 de janeiro a 4 de abril',
      subtitulo: 'Mateus 5–7',
      ideia: 'Vamos ler o Sermão do Monte passo a passo, com a exposição de D. A. Carson. Jesus apresenta primeiro o caráter de quem pertence ao Reino {Mt 5.3–12} e chama os seus discípulos de sal da terra e luz do mundo {Mt 5.13–16}. Depois declara que veio cumprir a Lei e os Profetas {Mt 5.17–20} e mostra o que a Lei pede do coração: a ira, o desejo, a palavra empenhada, a resposta a quem nos fere e o amor aos inimigos.',
      porQue: 'Muitos de nós conhecemos frases do Sermão do Monte e, ainda assim, achamos que ele é alto demais para a vida real. Jesus falou a gente comum, com trabalho, família, contas e medo do futuro. Ele mostra como a graça muda o coração e como o coração muda as escolhas da semana: o modo de reagir a uma ofensa, o que fazemos com o dinheiro, onde buscamos segurança. Cada aula termina no evangelho, porque só quem foi alcançado pela graça pode viver assim, e é ao Pai que pedimos forças para isso.',
      westminster: 'CFW 16, 19, 20 e 22 · CM 91–152 · BC 39–84',
      leituraPrincipal: ['Carson, O Sermão do Monte'],
      leituraComplementar: ['Bridges, As Bem-Aventuranças'],
      aulas: datar('2027-01-24', [
        { tema: 'Introdução e as primeiras bem-aventuranças', texto: 'Mt 5.1–6', leitura: 'Carson, prefácio e cap. 1 (a partir da p. 9)' },
        { tema: 'As demais bem-aventuranças; sal e luz', texto: 'Mt 5.7–16', leitura: 'Carson, cap. 1 (até a p. 34)' },
        { tema: 'Jesus e o Antigo Testamento', texto: 'Mt 5.17–20', leitura: 'Carson, cap. 2 (pp. 35–41)' },
        { tema: 'A ira e o adultério', texto: 'Mt 5.21–30', leitura: 'Carson, cap. 2 (a partir da p. 42)' },
        { tema: 'O divórcio e os juramentos', texto: 'Mt 5.31–37', leitura: 'Carson, cap. 2 (pp. 42–57)' },
        { tema: 'A retaliação, o amor aos inimigos e a exigência de perfeição', texto: 'Mt 5.38–48', leitura: 'Carson, cap. 2 (até a p. 60)' },
        { tema: 'A piedade feita para ser vista: esmola, oração, Pai Nosso e jejum', texto: 'Mt 6.1–18', leitura: 'Carson, cap. 3 (pp. 61–82)' },
        { tema: 'Tesouros e ansiedade: um só senhor e a confiança que vence a preocupação', texto: 'Mt 6.19–34', leitura: 'Carson, cap. 4 (pp. 83–108)' },
        { tema: 'Julgar, discernir, pedir e a regra de ouro', texto: 'Mt 7.1–12', leitura: 'Carson, cap. 5 (pp. 109–128)' },
        { tema: 'Dois caminhos, duas árvores e duas casas', texto: 'Mt 7.13–29', leitura: 'Carson, cap. 6 (pp. 129–152)' },
      ]),
    },
    {
      id: 2,
      titulo: 'Marcas de uma igreja saudável',
      periodo: '11 de abril a 27 de junho',
      subtitulo: 'A vida da igreja local',
      ideia: 'O curso percorre os temas da série 9Marcas, um volume por aula. Começamos pelo que faz alguém cristão: o evangelho e a conversão. Passamos à membresia e à igreja reunida diante de Deus, no culto público e na oração. Depois olhamos para quem serve a igreja nos ofícios, os presbíteros e os diáconos, e para o cuidado que todos exercem uns pelos outros, no discipulado e na disciplina. Terminamos com a igreja voltada para fora, na evangelização e nas missões. A igreja de Jerusalém perseverava no ensino dos apóstolos, na comunhão, no partir do pão e nas orações {At 2.42}, e é essa vida que queremos aprender a viver juntos.',
      nota: 'Todos os temas serão tratados à luz da Escritura, da Constituição da IPB e dos demais documentos da nossa igreja, a partir da nossa linha reformada e presbiteriana. Entre nós, os filhos batizados também pertencem à igreja; a igreja é governada por presbíteros reunidos em concílios; a disciplina segue o Código de Disciplina da IPB; e o culto segue os Princípios de Liturgia da IPB.',
      porQue: 'É possível frequentar uma igreja por anos e continuar à margem dela. Este curso ajuda cada um a entender o seu lugar no corpo: por que a membresia importa, por que oramos juntos, por que Deus nos dá presbíteros e diáconos e por que restaurar um irmão que caiu é um ato de amor {Gl 6.1}. Queremos que você termine o semestre conhecendo melhor a igreja a que pertence, orando por ela e com mais alegria em servir.',
      westminster: 'CFW 21, 25, 26, 30 e 31 · BC 88',
      leituraPrincipal: ['Série 9Marcas (um volume por aula)'],
      leituraComplementar: ['Clowney, A Igreja'],
      aulas: datar('2027-04-11', [
        { tema: 'O evangelho', leitura: 'Ortlund, O Evangelho' },
        { tema: 'A conversão', leitura: 'Lawrence, Conversão' },
        { tema: 'A membresia na igreja', leitura: 'Leeman, Membresia na igreja' },
        { tema: 'O culto público', leitura: 'Merker, Culto público' },
        { tema: 'A oração', leitura: 'Onwuchekwa, Oração' },
        { tema: 'Os presbíteros', leitura: 'Rinne, Presbíteros' },
        { tema: 'Os diáconos', leitura: 'Smethurst, Diáconos' },
        { tema: 'O discipulado', leitura: 'Dever, Discipulado' },
        { tema: 'A disciplina na igreja', leitura: 'Leeman, Disciplina na igreja' },
        { tema: 'A evangelização', leitura: 'Stiles, Evangelização' },
        { tema: 'As missões', leitura: 'Johnson, Missões' },
      ]),
    },
    {
      id: 3,
      titulo: 'Panorama da Bíblia',
      periodo: '4 de julho a 26 de dezembro',
      subtitulo: 'De Gênesis a Apocalipse',
      ideia: 'De Gênesis a Apocalipse, vamos conhecer cada livro da Bíblia: quem o escreveu, em que contexto, como está organizado, qual é a sua mensagem e como aponta para Cristo. O próprio Jesus ensinou que a Lei de Moisés, os Profetas e os Salmos falavam dele {Lc 24.27,44}. São treze aulas no Antigo Testamento, da Lei aos Profetas Menores, e onze no Novo, dos Evangelhos ao Apocalipse. A primeira aula de cada Testamento mostra o mundo em que os livros foram escritos e como eles chegaram até nós.',
      porQue: 'Muita gente lê a Bíblia em pedaços e não sabe como Levítico se liga a Hebreus ou onde Jeremias se encaixa na história de Israel. Sem um mapa, é fácil desanimar no meio de um plano de leitura. O panorama oferece esse mapa e mostra que a Bíblia conta uma só história, que culmina em Cristo. Com ele, a leitura de cada dia ganha lugar e sentido, e pedimos ao Senhor que nos dê fome da sua Palavra.',
      westminster: 'CFW 1 · BC 2–3',
      leituraPrincipal: ['Archer, Panorama do Antigo Testamento', 'Gundry, Panorama do Novo Testamento'],
      leituraComplementar: ['Van Pelt (org.), Introdução bíblico-teológica ao Antigo Testamento', 'Kruger (org.), Introdução bíblico-teológica ao Novo Testamento'],
      aulas: datar('2027-07-04', [
        { tema: 'Introdução ao Antigo Testamento', bloco: 'AT', leitura: 'Archer, introdução geral' },
        { tema: 'Gênesis', bloco: 'AT', leitura: 'Gênesis' },
        { tema: 'Êxodo', bloco: 'AT', leitura: 'Êxodo' },
        { tema: 'Levítico, Números e Deuteronômio', bloco: 'AT', leitura: 'Levítico, Números e Deuteronômio' },
        { tema: 'Josué, Juízes e Rute', bloco: 'AT', leitura: 'Josué, Juízes e Rute' },
        { tema: 'Samuel e Reis', bloco: 'AT', leitura: '1 e 2 Samuel, 1 e 2 Reis' },
        { tema: 'Crônicas, Esdras, Neemias e Ester', bloco: 'AT', leitura: '1 e 2 Crônicas, Esdras, Neemias e Ester' },
        { tema: 'A poesia hebraica: Jó e Salmos', bloco: 'AT', leitura: 'Jó e Salmos' },
        { tema: 'Provérbios, Eclesiastes e Cântico dos Cânticos', bloco: 'AT', leitura: 'Provérbios, Eclesiastes e Cântico dos Cânticos' },
        { tema: 'A profecia hebraica e Isaías', bloco: 'AT', leitura: 'Isaías' },
        { tema: 'Jeremias e Lamentações', bloco: 'AT', leitura: 'Jeremias e Lamentações' },
        { tema: 'Ezequiel e Daniel', bloco: 'AT', leitura: 'Ezequiel e Daniel' },
        { tema: 'Os Profetas Menores', bloco: 'AT', leitura: 'Oseias a Malaquias' },
        { tema: 'Introdução ao Novo Testamento', bloco: 'NT', leitura: 'Gundry, antecedentes do NT' },
        { tema: 'Mateus, Marcos e Lucas', bloco: 'NT', leitura: 'Mateus, Marcos e Lucas' },
        { tema: 'João', bloco: 'NT', leitura: 'João' },
        { tema: 'Atos', bloco: 'NT', leitura: 'Atos' },
        { tema: 'Romanos e Gálatas', bloco: 'NT', leitura: 'Romanos e Gálatas' },
        { tema: '1 e 2 Coríntios', bloco: 'NT', leitura: '1 e 2 Coríntios' },
        { tema: 'Efésios, Filipenses, Colossenses e Filemom', bloco: 'NT', leitura: 'Efésios, Filipenses, Colossenses e Filemom' },
        { tema: '1 e 2 Tessalonicenses, 1 e 2 Timóteo', bloco: 'NT', leitura: '1 e 2 Tessalonicenses, 1 e 2 Timóteo' },
        { tema: 'Tito, Hebreus e Tiago', bloco: 'NT', leitura: 'Tito, Hebreus e Tiago' },
        { tema: '1 e 2 Pedro, Judas e 1, 2 e 3 João', bloco: 'NT', leitura: '1 e 2 Pedro, Judas, 1, 2 e 3 João' },
        { tema: 'Apocalipse', bloco: 'NT', leitura: 'Apocalipse' },
      ]),
    },
  ];

  const trilhas = [
    { id: 'T1', trimestre: '1º trimestre', nome: 'Povo da Bíblia', subtitulo: 'Lendo as Escrituras', cor: '#E2583E', corTexto: '#FFFFFF',
      texto: 'A trilha começa pela Introdução à Hermenêutica, que oferece as ferramentas de leitura. Depois, a Teologia Bíblica percorre toda a Escritura: o enredo da redenção e as alianças, o Antigo Testamento, os Evangelhos e Atos, as cartas e o Apocalipse. Cristo é o centro do enredo.' },
    { id: 'T2', trimestre: '2º trimestre', nome: 'O que cremos', subtitulo: 'Doutrina reformada', cor: '#1F9B94', corTexto: '#FFFFFF',
      texto: 'Estudamos a doutrina reformada na ordem da Confissão de Westminster: a Escritura; Deus, criação e providência; o homem e o pecado; Cristo e a salvação; as últimas coisas. Cada doutrina é ligada a um desafio de hoje, e as objeções são tratadas com mais profundidade na trilha seguinte.' },
    { id: 'T3', trimestre: '3º trimestre', nome: 'Como viveremos', subtitulo: 'Cosmovisão e apologética', cor: '#E9A416', corTexto: '#1B2321',
      texto: 'Aqui aprendemos a ver o mundo pelas lentes da Bíblia, a defender a fé por meio da apologética, a discernir os ídolos do nosso tempo, a responder às questões difíceis e a viver a vocação cristã na cultura. A trilha começa com o amor a Deus no mundo e passa pela razão da nossa esperança.' },
    { id: 'T4', trimestre: '4º trimestre', nome: 'Nuvem de Testemunhas', subtitulo: 'A Igreja na história', cor: '#3A4AA6', corTexto: '#FFFFFF',
      texto: 'O nome vem da carta aos Hebreus, que fala da grande nuvem de testemunhas que nos precedeu na fé {Hb 12.1}. A trilha estuda a história da Igreja e da teologia. O primeiro curso estuda a Igreja teologicamente (natureza, governo, culto e sacramentos), porque é preciso saber o que a Igreja é antes de acompanhar o que ela viveu. Depois vêm quatro períodos: a Igreja antiga, de Agostinho à véspera da Reforma, a Reforma e Westminster, e o presbiterianismo, as missões e a IPB no Brasil.' },
  ];

  const anos = [
    { ano: 1, anoCivil: 2028, tema: 'Os fundamentos', texto: 'O primeiro ano estabelece os fundamentos: como ler a Bíblia, por que confiar nela, como ver o mundo à sua luz e o que é a Igreja. São quatro cursos, um em cada trilha.' },
    { ano: 2, anoCivil: 2029, tema: 'Criação', texto: 'Começamos pelo princípio. Conhecemos o Deus que criou e sustenta todas as coisas, o enredo que a Bíblia conta, as razões da nossa esperança e a maneira como a Igreja antiga defendeu a fé no Deus trino.' },
    { ano: 3, anoCivil: 2030, tema: 'Queda', texto: 'Neste ano olhamos com honestidade para o que deu errado. Estudamos o ser humano e o pecado, o Antigo Testamento, os ídolos de hoje e a controvérsia entre Agostinho e Pelágio sobre a graça.' },
    { ano: 4, anoCivil: 2031, tema: 'Redenção', texto: 'Este é o ano de Cristo. Vamos aos Evangelhos, à pessoa e à obra do Redentor, à aplicação da salvação, às perguntas difíceis da fé e à redescoberta da justificação pela fé na Reforma.' },
    { ano: 5, anoCivil: 2032, tema: 'Consumação', texto: 'Neste ano olhamos para onde a história caminha: as cartas e o Apocalipse, as últimas coisas, a vocação cristã na cultura e a missão da Igreja, que chega à história da IPB no Brasil.' },
  ];

  const g = (ano, trilha, titulo, descricao, westminster, leituraPrincipal, leituraAlternativa, porQue) =>
    ({ ano, anoCivil: 2027 + ano, trilha, titulo, descricao, westminster, leituraPrincipal, leituraAlternativa, porQue });

  const grade = [
    // Ano 1
    g(1, 'T1', 'Introdução à Hermenêutica',
      'O curso ensina a prestar atenção em três coisas: o que o texto diz, o que significava para os primeiros leitores e o que significa hoje. Passamos pelo contexto literário e histórico, pelos gêneros bíblicos, pela regra de que a Escritura interpreta a Escritura e por Cristo como centro de toda a Bíblia. Esdras leu a Lei ao povo e os levitas explicavam o sentido {Ne 8.1–8}, e Jesus abriu as Escrituras aos discípulos no caminho de Emaús {Lc 24.25–27}. Também examinamos erros comuns, como a alegoria sem controle e o versículo isolado.',
      'CFW 1.6–1.10 · CM 155–160 · BC 2–3, 89–90',
      ['Silva e Kaiser, Introdução à hermenêutica bíblica'],
      ['Fee e Stuart, Entendes o que lês?', 'Plummer, Hermenêutica fiel'],
      'Muitos irmãos amam a Bíblia, mas sentem dificuldade em entendê-la e acabam deixando a leitura de lado. Quando aprendemos a perguntar o que o texto diz no seu contexto, ganhamos segurança para ler sozinhos em casa e para responder a quem usa um versículo fora do lugar. Esse cuidado protege a igreja de manipulações e de modismos, e prepara cada cristão para alimentar a si mesmo e a sua família com a Palavra de Deus. E aprendemos a ler para ouvir o próprio Deus, dispostos a ser corrigidos por ele.'),
    g(1, 'T2', 'A Escritura',
      'Este curso abre a doutrina reformada pelo primeiro capítulo da Confissão de Westminster. Deus se revela na criação, mas a revelação que salva está na Escritura, que é inspirada, tem autoridade final, é suficiente e é clara no que é necessário à salvação. Paulo lembra a Timóteo que toda a Escritura é inspirada por Deus e útil para ensinar {2Tm 3.14–17}, e Pedro afirma que a profecia não nasceu da vontade humana {2Pe 1.19–21}. Estudamos revelação geral e especial, inspiração, cânon, o testemunho interno do Espírito, a transmissão do texto e as traduções (inclusive a NAA), e examinamos com honestidade as objeções comuns.',
      'CFW 1 · CM 1–5 · BC 1–3',
      ['Geisler e Nix, Introdução geral à Bíblia'],
      ['Lopes, A Bíblia e seus intérpretes', 'Frame, A doutrina da Palavra de Deus', 'Bavinck, As maravilhas de Deus'],
      'Tudo o que a igreja faz nos cinco anos depende de uma pergunta simples: podemos confiar na Bíblia? Muitos irmãos chegam com dúvidas sinceras, e outros carregam em silêncio a suspeita de que a Palavra não seja suficiente. Este curso responde com a própria Escritura e acolhe as perguntas com paciência. Queremos que você descanse na certeza de que Deus falou, e de que a sua Palavra é suficiente para a vida e para a eternidade.'),
    g(1, 'T3', 'Introdução à Cosmovisão: Amando a Deus no Mundo',
      'Todos enxergam a vida por meio de lentes: respostas sobre de onde viemos, o que deu errado, qual é a solução e para onde vamos. A cosmovisão cristã lê a realidade pelo enredo da criação, da queda, da redenção e da consumação. Deus criou todas as coisas e as viu como boas {Gn 1.1,31}, e a terra é do Senhor {Sl 24.1}. Estudamos o que é amar a Deus de todo o entendimento {Mt 22.37–40}, a soberania de Cristo sobre todas as áreas da vida e a falsa separação entre o sagrado e o secular. Olhamos também para a autoridade civil, que Deus instituiu para o bem comum {Rm 13.1–7}, e para a relação entre a Igreja e o Estado.',
      'CFW 4–5, 16, 20, 23 · BC 1 · CM 1',
      ['Campos Jr., Amando a Deus no mundo'],
      ['Sire, O universo ao lado', 'Goheen e Bartholomew, Introdução à cosmovisão cristã'],
      'É fácil viver como se a fé fosse só para o domingo. Mas Cristo é Senhor também da segunda-feira, do escritório, da sala de aula e da mesa de jantar. Quando percebemos que o mundo tem um dono, o trabalho, a família e a política deixam de ser terreno neutro e se tornam lugar de obediência e de adoração. Este curso ajuda a amar a Deus em cada canto da vida, e a levar essa fé para o dia a dia com alegria.'),
    g(1, 'T4', 'A Igreja: natureza, governo, culto e sacramentos',
      'A Igreja é povo da aliança, corpo de Cristo e templo do Espírito, visível e invisível. O curso apresenta as marcas da Igreja (a pregação fiel, os sacramentos e a disciplina), o governo presbiteriano por presbíteros e concílios e o culto regulado pela Palavra. Cristo prometeu edificar a sua Igreja {Mt 16.13–19} e enviou os seus discípulos a fazer discípulos de todas as nações {Mt 28.18–20}. Trata também dos sacramentos: o batismo, inclusive de filhos de crentes {Gn 17.7–14; At 2.38–39}, e a Ceia do Senhor.',
      'CFW 21, 25–31 · CM 61–65, 161–177 · BC 88, 91–97 · Constituição da IPB',
      ['Clowney, A Igreja'],
      ['Dever, Nove marcas de uma igreja saudável (de linha batista: diverge quanto aos sacramentos e ao governo da igreja)', 'Calvino, As institutas da religião cristã, livro IV', 'Berkhof, Teologia sistemática (seção sobre a Igreja e os sacramentos)'],
      'Muitos amam a Cristo e, ainda assim, veem a igreja como uma opção entre outras. A Escritura mostra que Cristo edifica o seu povo, e que a vida cristã floresce no corpo, com a Palavra pregada, os sacramentos administrados e o cuidado mútuo {Ef 4.1–16; 1Pe 2.4–10}. Ao estudar a Igreja, aprendemos a servir como membros do corpo e a orar pelos presbíteros que nos pastoreiam.'),
    // Ano 2
    g(2, 'T1', 'Introdução à Teologia Bíblica',
      'Veremos a Bíblia como um único enredo, da criação à nova criação, conduzido por alianças: Adão, Noé, Abraão, Moisés, Davi e a nova aliança. O aluno ganha um mapa para situar qualquer texto.',
      'CFW 7; 8.1', ['Bartholomew e Goheen, O drama das Escrituras'],
      ['Goldsworthy, Introdução à teologia bíblica: o desenvolvimento do evangelho em toda a Escritura', 'Goldsworthy, O evangelho e o reino']),
    g(2, 'T2', 'Deus, criação e providência',
      'Conheceremos o Deus triúno, Pai, Filho e Espírito Santo, seus atributos e decretos, a criação do nada e a providência pela qual ele sustenta e governa tudo, diante do naturalismo e do sofrimento.',
      'CFW 2–5', ['Bavinck, As maravilhas de Deus'],
      ['Grudem, Teologia sistemática', 'Campos, O ser de Deus e seus atributos', 'Campos, O ser de Deus e suas obras: a providência']),
    g(2, 'T3', 'Introdução à Apologética: a razão da nossa esperança',
      'Aprenderemos a dar razão da esperança com mansidão e respeito, conhecendo as principais abordagens e as perguntas mais comuns sobre a existência de Deus, a ressurreição de Jesus e a confiabilidade da Bíblia.',
      'CFW 1.1, 1.4–1.5; 14', ['Schaeffer, O Deus que intervém'],
      ['Lewis, Cristianismo puro e simples', 'Keller, A fé na era do ceticismo', 'Frame, Apologética para a glória de Deus']),
    g(2, 'T4', 'História I: a Igreja antiga',
      'Dos apóstolos a Calcedônia, acompanharemos mártires, apologistas e pais da Igreja e veremos como se formulou a doutrina da Trindade (Niceia, 325; Constantinopla, 381) e das duas naturezas de Cristo (Calcedônia, 451).',
      'CFW 2.3; 8.2',
      ['González, História ilustrada do cristianismo, vol. 1', 'Cairns, O cristianismo através dos séculos', 'Shelley, História do cristianismo ao alcance de todos'],
      ['Eusébio de Cesareia, História eclesiástica', 'González, Uma história do pensamento cristão, vol. 1', 'Kelly, Patrística: origem e desenvolvimento das doutrinas centrais da fé cristã']),
    // Ano 3
    g(3, 'T1', 'Teologia Bíblica do Antigo Testamento',
      'Percorreremos Lei, História, Sabedoria e Profetas. O Antigo Testamento é a Bíblia de Jesus e dos apóstolos, e o curso mostra o que cada parte acrescenta ao enredo da redenção e como ler cada gênero.',
      'CFW 7.5; 19', ['Waltke, Teologia do Antigo Testamento'],
      ['Vos, Teologia bíblica do Antigo e Novo Testamentos', 'Van Groningen, Criação e consumação', 'Kaiser, O plano da promessa de Deus']),
    g(3, 'T2', 'O homem e o pecado',
      'Veremos o ser humano criado à imagem de Deus, caído em Adão e corrompido em todas as faculdades, e compararemos essa doutrina com o "eu" autodefinido, o reducionismo materialista e a identidade construída pelo desejo.',
      'CFW 4.2; 6; 9; 24', ['Bavinck, As maravilhas de Deus'],
      ['Grudem, Teologia sistemática', 'Calvino, As institutas da religião cristã, livro II', 'Hoekema, Criados à imagem de Deus']),
    g(3, 'T3', 'Os ídolos do nosso tempo: cosmovisões em confronto',
      'Ídolo é tudo o que ocupa o lugar de Deus. Identificaremos o naturalismo, o individualismo expressivo (a ideia de que cada um se define pelos próprios sentimentos), o consumismo, as ideologias políticas, o espiritualismo difuso e o niilismo, e veremos como o evangelho os desmascara.',
      'CFW 21.1–21.2; 23', ['Beale, Você se torna aquilo que adora'],
      ['Smith, Você é aquilo que ama', 'Keller, Deuses falsos']),
    g(3, 'T4', 'História II: de Agostinho à véspera da Reforma',
      'Estudaremos Agostinho (as Confissões, a controvérsia pelagiana, A Cidade de Deus), a Igreja medieval, o monasticismo, a escolástica e a crise que antecedeu a Reforma.',
      'CFW 6; 9; 10.1–10.2',
      ['González, História ilustrada do cristianismo, vol. 1', 'Shelley, História do cristianismo ao alcance de todos', 'Cairns, O cristianismo através dos séculos'],
      ['González, Uma história do pensamento cristão, vol. 1', 'Agostinho de Hipona, Confissões', 'Agostinho de Hipona, A Cidade de Deus']),
    // Ano 4
    g(4, 'T1', 'Teologia Bíblica: Evangelhos e Atos',
      'Os Evangelhos apresentam Jesus como o Rei prometido, que traz o Reino pela cruz e pela ressurreição. Atos mostra o Cristo exaltado agindo pelo Espírito na Igreja.',
      'CFW 8; 25.1–25.3', ['Beale, Teologia bíblica do Novo Testamento'],
      ['Vos, Teologia bíblica do Antigo e Novo Testamentos', 'Carson, Moo e Morris, Introdução ao Novo Testamento']),
    g(4, 'T2', 'Cristo e a salvação',
      'Estudaremos as duas naturezas de Cristo, os três ofícios, a expiação e a ressurreição. Depois, a obra do Espírito Santo, que nos une a Cristo e aplica a redenção: chamado eficaz, regeneração, fé e arrependimento, justificação, adoção, santificação, perseverança e certeza. Tudo isso diante do pluralismo.',
      'CFW 8; 10–18', ['Macleod, A pessoa de Cristo', 'Letham, A obra de Cristo'],
      ['Calvino, As institutas da religião cristã, livros II e III', 'Grudem, Teologia sistemática', 'Bavinck, As maravilhas de Deus']),
    g(4, 'T3', 'Questões difíceis: fé, razão, ciência e o problema do mal',
      'O curso enfrenta, com honestidade intelectual e sensibilidade pastoral, o problema do mal diante de um Deus bom e poderoso e a ideia de que a ciência tornou Deus desnecessário.',
      'CFW 3.1; 5', ['Lewis, O problema do sofrimento'],
      ['Keller, Deus na era secular', 'Craig, Em guarda', 'Plantinga, Conhecimento e crença cristã']),
    g(4, 'T4', 'História III: a Reforma e Westminster',
      'Conheceremos Lutero, Zuínglio, Calvino, Knox, os puritanos e a Assembleia de Westminster (1643–1649), onde nasceram a Confissão e os Catecismos que a IPB adota.',
      'CFW 1; 11; 14',
      ['González, História ilustrada do cristianismo, vol. 2', 'George, Teologia dos reformadores', 'Lindberg, História da Reforma'],
      ['Barrett (org.), Teologia da Reforma', 'McGrath, Origens intelectuais da Reforma', 'Calvino, As institutas da religião cristã']),
    // Ano 5
    g(5, 'T1', 'Teologia Bíblica: Cartas e Apocalipse',
      'As cartas aplicam o evangelho à vida das igrejas, e o Apocalipse consola a Igreja sofredora com o Cordeiro vitorioso. O curso mostra a vida entre a primeira e a segunda vinda de Cristo.',
      'CFW 11; 13; 17; 33', ['Beale, Teologia bíblica do Novo Testamento', 'Schreiner, Teologia do apóstolo Paulo'],
      ['Guthrie, Teologia do Novo Testamento', 'Marshall, Teologia do Novo Testamento: diversos testemunhos, um só evangelho', 'Beale, Manual do uso do Antigo Testamento no Novo Testamento']),
    g(5, 'T2', 'As últimas coisas e a esperança cristã',
      'Estudaremos a volta de Cristo, a ressurreição, o juízo final e os novos céus e a nova terra. Veremos o Espírito Santo como selo e penhor da nossa herança {Ef 1.13–14} e a questão dos dons na era presente, com a posição da IPB. Sobre o milênio, o curso apresenta as posições presentes na tradição reformada, como o amilenismo e o pós-milenismo, com destaque para a leitura amilenista.',
      'CFW 32–33', ['Hoekema, A Bíblia e o futuro'],
      ['Beale, Brado de vitória', 'Hendriksen, A vida futura segundo a Bíblia', 'Bavinck, As maravilhas de Deus']),
    g(5, 'T3', 'Cristo e a cultura: vocação e presença cristã',
      'Pensaremos em como viver na cidade, no trabalho, na política, na arte e na tecnologia, à luz da doutrina reformada da vocação, da graça comum (a bondade de Deus para com todos, crentes e não crentes) e da Igreja como sal e luz, sem triunfalismo e sem fuga do mundo.',
      'CFW 16; 20; 23; 26', ['Kuyper, Calvinismo'],
      ['Van Til, O conceito calvinista de cultura', 'Schaeffer, Como viveremos?', 'Horton, O cristão e a cultura']),
    g(5, 'T4', 'História IV: presbiterianismo, missões e a IPB no Brasil',
      'Acompanharemos o presbiterianismo depois de Westminster, o movimento missionário, a chegada de Ashbel Green Simonton ao Rio de Janeiro em 1859, a formação da IPB e a história da IP Calvário.',
      'CFW 25.3; 31',
      ['Matos, Os pioneiros presbiterianos do Brasil (1859–1900)', 'Ferreira, História da Igreja Presbiteriana do Brasil, vols. 1 e 2', 'Matos, Uma igreja peregrina: história da Igreja Presbiteriana do Brasil de 1959 a 2009'],
      ['Arnold, Uma longa jornada missionária: a história das missões presbiterianas norte-americanas no Brasil', 'Matos, Erasmo Braga, o protestantismo e a sociedade brasileira', 'Matos e Nascimento, O que todo presbiteriano inteligente deve saber']),
  ];

  const textos = {
    abertura: 'A Escola Bíblica da Igreja Presbiteriana Calvário é um caminho de cinco anos para formar leitores da Bíblia.',
    apresentacao: [
      'Deus nos deu a sua Palavra para que a conheçamos e a amemos. A Escola Bíblica nasce desse desejo: caminhar juntos, durante cinco anos, por quatro trilhas de estudo. Vamos ler as Escrituras, aprender a doutrina reformada, pensar em como viver a fé no mundo e olhar para a história da Igreja que nos precedeu. São vinte cursos, um por trimestre, e a cada ano voltamos às mesmas trilhas com mais profundidade.',
      'Jesus disse que ele é a videira e nós somos os ramos {Jo 15.5}. O crescimento vem dele. Um plano de ensino se parece com a treliça que o agricultor levanta ao lado da planta: dá apoio e direção para que os ramos cresçam firmes. A Escola Bíblica é uma dessas treliças, ao lado dos cultos, dos Pequenos Grupos e do cuidado pastoral, e só cumpre o seu papel se nos ajudar a permanecer em Cristo e a dar fruto.',
      'A Bíblia tem sempre a primeira palavra. A Confissão de Fé de Westminster nos ajuda a organizar o que ela ensina e dá unidade ao caminho.',
    ],
    ano2027: {
      abertura: 'Em 2027, a Escola Bíblica vive um ano de preparação para o caminho de cinco anos que começa em 2028.',
      porque: [
        { titulo: 'Ouvir Jesus primeiro', texto: 'O Sermão do Monte mostra como vive quem pertence ao Reino. Jesus começa pela graça, nas bem-aventuranças, e só depois mostra o que a Lei de Deus pede do coração. Abrir o ano com o sermão coloca toda a nossa formação sob a voz de Cristo e trata de dois temas que não têm curso próprio no plano de cinco anos: a Lei de Deus na vida cristã e a oração, no Pai Nosso.' },
        { titulo: 'Viver a vida da igreja', texto: 'A igreja já estudou A Igreja é essencial. O segundo curso dá o passo seguinte, mais prático: o que significa ser membro, como nos reunimos para o culto e para a oração, quem cuida de nós e como somos enviados ao mundo. Em 2028, o curso A Igreja retoma esses temas de forma sistemática.' },
        { titulo: 'Ver a Bíblia inteira', texto: 'O terceiro curso é um panorama de Gênesis a Apocalipse. Quem chegar à Introdução à Hermenêutica, em janeiro de 2028, já saberá onde cada livro está na história, em que contexto foi escrito e como aponta para Cristo.' },
      ],
      quadro: 'Três cursos, 45 aulas, aos domingos depois do culto. No domingo de Carnaval (07/02) a aula acontece normalmente.',
    },
    fioCondutor: [
      'O primeiro ano nos dá as ferramentas e o chão comum. Do segundo ao quinto, acompanhamos o plano de Deus em quatro momentos: criação, queda, redenção e consumação.',
      'Esse caminho aparece de forma explícita na trilha O que cremos, que segue a ordem da Confissão de Westminster. Nas outras trilhas ele funciona como lente: a teologia bíblica percorre o enredo da Escritura, e a Introdução à Cosmovisão apresenta o esquema logo no primeiro ano, para que o aluno o use como mapa depois.',
    ],
    espiral: 'Em cada ano passamos pelas quatro trilhas, e cada volta retoma os mesmos temas com mais profundidade, como numa espiral.',
    conversam: 'A trilha Nuvem de Testemunhas dialoga com O que cremos no mesmo ano. No Ano 2, a Trindade encontra Niceia e os credos. No Ano 3, o estudo do homem e do pecado encontra Agostinho e Pelágio. No Ano 4, a salvação encontra a Reforma e a justificação. No Ano 5, as últimas coisas encontram as missões modernas e a IPB.',
    comoParticipar: [
      { titulo: 'Quando e onde', texto: 'Os encontros acontecem aos domingos, logo após o culto, em uma classe geral para jovens e adultos. A primeira aula é em 24 de janeiro de 2027.' },
      { titulo: 'Como é um encontro', texto: 'Cada encontro dura cinquenta minutos. Começamos com uma pergunta que liga o tema à vida de quem está ali. O professor situa o texto, expõe a passagem bíblica lida na NAA e mostra o que ela pede de nós na semana. Toda aula termina no evangelho. No Panorama, a aula dedica um tempo maior ao contexto de cada livro e ao modo como ele aponta para Cristo.' },
      { titulo: 'Leituras e preparação', texto: 'Quem puder, leia antes o texto bíblico da aula: no Sermão do Monte, o trecho de Mateus; no Panorama, os livros da semana, ou pelo menos parte deles. Os livros indicados ajudam a aprofundar, mas não são obrigatórios, e ninguém precisa tê-los para acompanhar as aulas.' },
      { titulo: 'Participação', texto: 'Cada curso foi pensado como um caminho, e quem acompanha as aulas em sequência aproveita mais. Se você perder um domingo, volte no seguinte: cada aula se sustenta sozinha, e a classe estará esperando por você. A forma de inscrição em cada curso será informada pela igreja. Visitantes podem assistir às aulas livremente.' },
    ],
    semana: [
      'Em 2027, a Escola Bíblica e os Pequenos Grupos caminham juntos. Os Pequenos Grupos voltam a se reunir nas casas, às quartas e quintas-feiras, a partir de 20 e 21 de janeiro. No primeiro semestre, os grupos acompanham Jesus no Evangelho de Marcos, com A Cruz do Rei, de Timothy Keller; no segundo, estudam os meios de graça, com ênfase na leitura bíblica diária.',
      'O que se aprende no domingo vai para a semana: para o trabalho, para a casa, para as decisões que ninguém vê. O domingo ensina, a semana põe à prova e o grupo nos ajuda a perseverar.',
    ],
    perguntas: [
      { pergunta: 'Quem pode participar?', resposta: 'Membros, visitantes e interessados, jovens e adultos. Não é preciso ter conhecimento bíblico anterior.' },
      { pergunta: 'Preciso ter feito algum curso antes?', resposta: 'Não. Cada curso começa do início, e ninguém fica para trás por ter chegado no meio do ano.' },
      { pergunta: 'Preciso comprar os livros?', resposta: 'Não. As indicações de leitura servem a quem deseja aprofundar o estudo.' },
      { pergunta: 'O que acontece em 2028?', resposta: 'Começa o plano de ensino de cinco anos da Escola Bíblica, com quatro trilhas e vinte cursos. O primeiro curso, em janeiro de 2028, é a Introdução à Hermenêutica, que ensina a ler a Bíblia com cuidado. Os três cursos de 2027 preparam esse começo.' },
      { pergunta: 'Posso entrar no plano em outro ano?', resposta: 'Sim. Quem chega em outro ano pode entrar diretamente nos cursos daquele ano, sem precisar ter cursado os anteriores. A igreja oferece também a classe de novos membros e cursos de integração, um caminho opcional de acolhimento para quem chega ou deseja retomar os fundamentos.' },
    ],
    convite: [
      'Venha como você está. Este ano foi pensado para quem tem muitos anos de igreja e para quem está chegando agora, para quem tem perguntas e para quem quer servir.',
      'Traga a sua Bíblia e a sua disposição de aprender com os irmãos. O autor de Hebreus nos chama a considerar uns aos outros, para nos estimularmos ao amor e às boas obras, sem deixar de nos reunir {Hb 10.24–25}. É isso que desejamos para 2027: uma igreja que se reúne em torno da Palavra, cresce junto e leva Cristo para a semana.',
      'Que o Senhor, que faz crescer {1Co 3.7}, dê fruto ao que plantarmos neste ano.',
    ],
    assinatura: 'Presb. Felipe Moura',
  };

  const EBD = { trilhas, anos, cursos2027, folgas: FOLGAS, grade, textos };
  if (typeof module !== 'undefined' && module.exports) module.exports = EBD;
  else window.EBD = EBD;
})();
