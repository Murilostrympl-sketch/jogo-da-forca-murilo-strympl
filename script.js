/* ============================================================
   JOGO DA FORCA — script.js
   Projeto de Front-End | Murilo Ryan da Cruz Strympl
   Matrícula 04209097 | ADS | UNAMA

   O arquivo está dividido em 4 partes (de cima para baixo):
   1. BANCO DE PALAVRAS  -> categorias, níveis e as palavras
   2. ARMAZENAMENTO      -> salva placar e recordes (LocalStorage)
   3. SONS               -> efeitos sonoros (Web Audio API)
   4. JOGO               -> regras, teclado, dicas, pontos e telas
   ============================================================ */

/* ============================================================
   1. BANCO DE PALAVRAS
   ============================================================ */
(function () {
  'use strict';

  const CATEGORIAS = [
    { id: 'todas', nome: 'Todas as categorias', icone: '🎲' },
    { id: 'tecnologia', nome: 'Tecnologia', icone: '🚀' },
    { id: 'programacao', nome: 'Programação', icone: '💻' },
    { id: 'informatica', nome: 'Informática', icone: '🖱️' },
    { id: 'animais', nome: 'Animais', icone: '🐾' },
    { id: 'frutas', nome: 'Frutas', icone: '🍓' },
    { id: 'esportes', nome: 'Esportes', icone: '⚽' },
    { id: 'profissoes', nome: 'Profissões', icone: '🧑‍🔧' },
    { id: 'objetos', nome: 'Objetos', icone: '🔑' },
    { id: 'ciencias', nome: 'Ciências', icone: '🔬' },
    { id: 'lugares', nome: 'Lugares', icone: '🗺️' }
  ];

  const NIVEIS = {
    facil: { nome: 'Fácil', min: 3, max: 5, tentativas: 10, multiplicador: 1 },
    medio: { nome: 'Médio', min: 6, max: 8, tentativas: 8, multiplicador: 1.5 },
    dificil: { nome: 'Difícil', min: 9, max: Infinity, tentativas: 6, multiplicador: 2 }
  };

  // [categoria, palavra, dica]
  const BRUTO = [
    // ---------- TECNOLOGIA ----------
    ['tecnologia', 'chip', 'Pequena peça de silício que guarda circuitos eletrônicos.'],
    ['tecnologia', 'nuvem', 'Lugar "no céu" onde arquivos ficam guardados na internet.'],
    ['tecnologia', 'robô', 'Máquina programada para executar tarefas sozinha.'],
    ['tecnologia', 'rede', 'Conjunto de aparelhos conectados que trocam dados.'],
    ['tecnologia', 'wifi', 'Conexão de internet sem fio.'],
    ['tecnologia', 'site', 'Conjunto de páginas que visitamos pelo navegador.'],
    ['tecnologia', 'sensor', 'Dispositivo que detecta luz, calor ou movimento.'],
    ['tecnologia', 'tablet', 'Aparelho de tela sensível ao toque, maior que o celular.'],
    ['tecnologia', 'drone', 'Pequena aeronave controlada a distância.'],
    ['tecnologia', 'satélite', 'Objeto que orbita a Terra e ajuda em GPS e telecomunicações.'],
    ['tecnologia', 'bateria', 'Armazena energia para os aparelhos portáteis.'],
    ['tecnologia', 'celular', 'Aparelho de bolso usado para ligações e aplicativos.'],
    ['tecnologia', 'bluetooth', 'Tecnologia sem fio de curto alcance, usada em fones.'],
    ['tecnologia', 'smartphone', 'Telefone inteligente com sistema operacional e apps.'],
    ['tecnologia', 'streaming', 'Transmissão de vídeo ou música sem precisar baixar o arquivo.'],
    ['tecnologia', 'automação', 'Uso de máquinas e sistemas para dispensar o trabalho manual.'],
    ['tecnologia', 'inteligência', 'Palavra que acompanha "artificial" em um campo muito em alta.'],
    ['tecnologia', 'criptografia', 'Técnica que embaralha dados para protegê-los.'],

    // ---------- PROGRAMAÇÃO ----------
    ['programacao', 'java', 'Linguagem famosa, cujo nome lembra uma ilha e um café.'],
    ['programacao', 'loop', 'Estrutura que repete um bloco de código.'],
    ['programacao', 'bug', 'Erro inesperado no funcionamento de um programa.'],
    ['programacao', 'html', 'Linguagem que define a estrutura das páginas web.'],
    ['programacao', 'css', 'Linguagem usada para estilizar páginas web.'],
    ['programacao', 'array', 'Lista ordenada de valores, acessados por índice.'],
    ['programacao', 'python', 'Linguagem cujo nome vem de um grupo de humor britânico.'],
    ['programacao', 'função', 'Bloco de código reutilizável que pode receber parâmetros.'],
    ['programacao', 'classe', 'Molde usado na orientação a objetos.'],
    ['programacao', 'string', 'Tipo de dado que guarda texto.'],
    ['programacao', 'sintaxe', 'Conjunto de regras de escrita de uma linguagem.'],
    ['programacao', 'variável', 'Espaço nomeado na memória que guarda um valor.'],
    ['programacao', 'booleano', 'Tipo de dado que só aceita verdadeiro ou falso.'],
    ['programacao', 'algoritmo', 'Sequência de passos para resolver um problema.'],
    ['programacao', 'framework', 'Estrutura pronta que acelera o desenvolvimento de sistemas.'],
    ['programacao', 'javascript', 'Linguagem que dá vida e interação às páginas web.'],
    ['programacao', 'depuração', 'Processo de encontrar e corrigir erros no código.'],
    ['programacao', 'repositório', 'Local onde o código de um projeto é armazenado.'],
    ['programacao', 'programador', 'Profissional que escreve código.'],

    // ---------- INFORMÁTICA ----------
    ['informatica', 'mouse', 'Periférico que move a seta na tela.'],
    ['informatica', 'disco', 'Onde ficam gravados os arquivos do computador (HD ou SSD).'],
    ['informatica', 'pixel', 'Menor ponto de uma imagem digital.'],
    ['informatica', 'byte', 'Unidade formada por 8 bits.'],
    ['informatica', 'email', 'Mensagem eletrônica enviada pela internet.'],
    ['informatica', 'link', 'Endereço clicável que leva a outra página.'],
    ['informatica', 'teclado', 'Periférico com teclas para digitar.'],
    ['informatica', 'monitor', 'Onde as imagens do computador aparecem.'],
    ['informatica', 'arquivo', 'Conjunto de dados salvo com um nome e uma extensão.'],
    ['informatica', 'memória', 'Guarda dados temporariamente enquanto o computador trabalha.'],
    ['informatica', 'roteador', 'Aparelho que distribui o sinal de internet da casa.'],
    ['informatica', 'software', 'Parte lógica do computador: programas e sistemas.'],
    ['informatica', 'internet', 'Rede mundial de computadores.'],
    ['informatica', 'pendrive', 'Pequeno dispositivo de armazenamento que se conecta à USB.'],
    ['informatica', 'impressora', 'Transfere documentos digitais para o papel.'],
    ['informatica', 'processador', 'O "cérebro" do computador, que executa as instruções.'],
    ['informatica', 'navegador', 'Programa usado para acessar sites.'],
    ['informatica', 'antivírus', 'Programa que protege o computador contra ameaças.'],
    ['informatica', 'computador', 'Máquina que processa dados seguindo instruções.'],

    // ---------- ANIMAIS ----------
    ['animais', 'gato', 'Felino doméstico que mia e adora caçar ratos.'],
    ['animais', 'pato', 'Ave aquática que faz "quá".'],
    ['animais', 'rato', 'Pequeno roedor, inimigo do queijo nos desenhos.'],
    ['animais', 'urso', 'Grande mamífero peludo que hiberna no inverno.'],
    ['animais', 'zebra', 'Parece um cavalo vestido de listras.'],
    ['animais', 'leão', 'O "rei da selva".'],
    ['animais', 'cavalo', 'Animal de montaria que relincha.'],
    ['animais', 'girafa', 'Tem o pescoço mais longo entre os animais terrestres.'],
    ['animais', 'macaco', 'Primata ágil que adora bananas.'],
    ['animais', 'coelho', 'Tem orelhas longas e dá grandes saltos.'],
    ['animais', 'baleia', 'Maior mamífero do planeta, vive no mar.'],
    ['animais', 'golfinho', 'Mamífero marinho muito inteligente e brincalhão.'],
    ['animais', 'elefante', 'Maior animal terrestre, tem tromba e presas.'],
    ['animais', 'cachorro', 'Considerado o melhor amigo do ser humano.'],
    ['animais', 'crocodilo', 'Réptil de mandíbula forte que vive em rios e pântanos.'],
    ['animais', 'hipopótamo', 'Grande animal africano que passa o dia na água.'],
    ['animais', 'borboleta', 'Inseto de asas coloridas que nasce de uma lagarta.'],
    ['animais', 'tartaruga', 'Réptil lento que carrega um casco nas costas.'],
    ['animais', 'rinoceronte', 'Animal robusto com chifre no focinho.'],

    // ---------- FRUTAS ----------
    ['frutas', 'uva', 'Pequena fruta em cachos, usada para fazer vinho e suco.'],
    ['frutas', 'pera', 'Fruta de formato arredondado em cima e alongado embaixo.'],
    ['frutas', 'kiwi', 'Casca marrom peluda e polpa verde cheia de sementinhas.'],
    ['frutas', 'manga', 'Fruta tropical doce, amarela ou alaranjada, com caroço grande.'],
    ['frutas', 'caju', 'Sua castanha fica do lado de fora do fruto.'],
    ['frutas', 'limão', 'Cítrico bem azedo, usado em limonada.'],
    ['frutas', 'banana', 'Amarela, vem em penca e os macacos adoram.'],
    ['frutas', 'laranja', 'Cítrica e redonda, famosa pelo suco no café da manhã.'],
    ['frutas', 'melancia', 'Grande, verde por fora e vermelha por dentro.'],
    ['frutas', 'abacate', 'Fruta cremosa que pode virar vitamina ou guacamole.'],
    ['frutas', 'morango', 'Vermelha, com sementinhas por fora, combina com chantilly.'],
    ['frutas', 'cereja', 'Pequena e vermelha, enfeita bolos e sorvetes.'],
    ['frutas', 'goiaba', 'Fruta de polpa rosada, muito usada em doces.'],
    ['frutas', 'maracujá', 'Sua polpa azeda é usada em sucos e mousses calmantes.'],
    ['frutas', 'jabuticaba', 'Nasce diretamente no tronco da árvore.'],
    ['frutas', 'carambola', 'Cortada em fatias, parece uma estrela.'],
    ['frutas', 'framboesa', 'Pequena fruta vermelha formada por vários gomos.'],
    ['frutas', 'tangerina', 'Cítrica de casca fácil de descascar, também chamada de mexerica.'],
    ['frutas', 'bananeira', 'Planta que dá uma das frutas mais populares do Brasil.'],

    // ---------- ESPORTES ----------
    ['esportes', 'judô', 'Arte marcial japonesa em que se usa kimono.'],
    ['esportes', 'remo', 'Esporte em que se avança na água com pás.'],
    ['esportes', 'vôlei', 'Jogado com rede alta, em que a bola não pode cair.'],
    ['esportes', 'tênis', 'Disputado com raquete e bola em quadra, com rede no meio.'],
    ['esportes', 'golfe', 'Esporte em que se acerta uma bolinha em buracos com tacos.'],
    ['esportes', 'boxe', 'Luta com luvas em um ringue.'],
    ['esportes', 'futebol', 'O esporte mais popular do Brasil.'],
    ['esportes', 'natação', 'Esporte praticado dentro da piscina.'],
    ['esportes', 'ciclismo', 'Esporte praticado sobre duas rodas, com pedais.'],
    ['esportes', 'handebol', 'Jogado com as mãos, com gols pequenos e muita velocidade.'],
    ['esportes', 'corrida', 'Vence quem cruzar a linha de chegada primeiro.'],
    ['esportes', 'esgrima', 'Duelo com espadas leves, de ponta protegida.'],
    ['esportes', 'basquete', 'Esporte em que se arremessa a bola em uma cesta alta.'],
    ['esportes', 'atletismo', 'Reúne provas de corrida, salto e arremesso.'],
    ['esportes', 'ginástica', 'Esporte de acrobacias, equilíbrio e flexibilidade.'],
    ['esportes', 'badminton', 'Jogado com raquetes e uma peteca de penas sobre a rede.'],
    ['esportes', 'skateboard', 'Esporte de manobras sobre uma prancha com rodinhas.'],
    ['esportes', 'paraquedismo', 'Esporte radical que começa com um salto de avião.'],
    ['esportes', 'automobilismo', 'Esporte de velocidade que inclui a Fórmula 1.'],

    // ---------- PROFISSÕES ----------
    ['profissoes', 'juiz', 'Profissional que apita partidas ou dá sentenças em tribunais.'],
    ['profissoes', 'chef', 'Comanda a cozinha de um restaurante.'],
    ['profissoes', 'ator', 'Interpreta personagens no teatro e no cinema.'],
    ['profissoes', 'atriz', 'Profissional que interpreta papéis em novelas e filmes.'],
    ['profissoes', 'padre', 'Líder religioso que celebra missas.'],
    ['profissoes', 'médico', 'Cuida da saúde e trata doenças.'],
    ['profissoes', 'dentista', 'Cuida dos dentes e das gengivas.'],
    ['profissoes', 'pedreiro', 'Constrói paredes e casas com tijolos e cimento.'],
    ['profissoes', 'bombeiro', 'Combate incêndios e realiza salvamentos.'],
    ['profissoes', 'policial', 'Trabalha na segurança pública e na proteção da população.'],
    ['profissoes', 'padeiro', 'Acorda cedo para assar pães.'],
    ['profissoes', 'advogado', 'Defende pessoas e interpreta as leis.'],
    ['profissoes', 'professor', 'Ensina alunos em sala de aula.'],
    ['profissoes', 'motorista', 'Conduz carros, ônibus ou caminhões.'],
    ['profissoes', 'jardineiro', 'Cuida de plantas, flores e gramados.'],
    ['profissoes', 'engenheiro', 'Projeta pontes, prédios, máquinas e sistemas.'],
    ['profissoes', 'enfermeiro', 'Auxilia os médicos e cuida dos pacientes.'],
    ['profissoes', 'arquiteto', 'Desenha o projeto de casas e edifícios.'],
    ['profissoes', 'fotógrafo', 'Registra momentos em imagens.'],

    // ---------- OBJETOS ----------
    ['objetos', 'copo', 'Usado para beber água ou suco.'],
    ['objetos', 'mesa', 'Móvel onde fazemos refeições ou estudamos.'],
    ['objetos', 'vela', 'Derrete enquanto ilumina e é soprada no aniversário.'],
    ['objetos', 'faca', 'Talher afiado, usado para cortar.'],
    ['objetos', 'chave', 'Abre fechaduras e cadeados.'],
    ['objetos', 'lápis', 'Escreve no papel e tem borracha na ponta.'],
    ['objetos', 'livro', 'Reúne páginas de histórias ou conhecimentos.'],
    ['objetos', 'caneta', 'Instrumento de escrita com tinta.'],
    ['objetos', 'cadeira', 'Móvel feito para sentar.'],
    ['objetos', 'tesoura', 'Possui duas lâminas e serve para cortar papel.'],
    ['objetos', 'relógio', 'Mostra as horas.'],
    ['objetos', 'espelho', 'Reflete a nossa imagem.'],
    ['objetos', 'garrafa', 'Recipiente de gargalo estreito para líquidos.'],
    ['objetos', 'martelo', 'Ferramenta usada para bater pregos.'],
    ['objetos', 'travesseiro', 'Apoia a cabeça na hora de dormir.'],
    ['objetos', 'geladeira', 'Eletrodoméstico que conserva alimentos frios.'],
    ['objetos', 'ventilador', 'Gira suas pás para refrescar o ambiente.'],
    ['objetos', 'despertador', 'Toca de manhã para nos acordar.'],
    ['objetos', 'calculadora', 'Faz contas matemáticas rapidamente.'],

    // ---------- CIÊNCIAS ----------
    ['ciencias', 'átomo', 'Partícula minúscula que forma toda a matéria.'],
    ['ciencias', 'gene', 'Unidade de hereditariedade presente no DNA.'],
    ['ciencias', 'onda', 'Perturbação que se propaga, como o som ou o mar.'],
    ['ciencias', 'massa', 'Quantidade de matéria de um corpo.'],
    ['ciencias', 'vírus', 'Agente microscópico que precisa de uma célula para se multiplicar.'],
    ['ciencias', 'força', 'Grandeza física medida em newtons.'],
    ['ciencias', 'energia', 'Capacidade de realizar trabalho; pode ser solar ou elétrica.'],
    ['ciencias', 'planeta', 'Astro que orbita uma estrela, como a Terra.'],
    ['ciencias', 'célula', 'Unidade básica dos seres vivos.'],
    ['ciencias', 'fóssil', 'Vestígio preservado de um ser vivo muito antigo.'],
    ['ciencias', 'vulcão', 'Montanha que pode expelir lava.'],
    ['ciencias', 'galáxia', 'Enorme conjunto de estrelas, como a Via Láctea.'],
    ['ciencias', 'bactéria', 'Ser unicelular microscópico, algumas causam doenças.'],
    ['ciencias', 'molécula', 'Conjunto de átomos ligados entre si.'],
    ['ciencias', 'gravidade', 'Força que nos mantém presos ao chão.'],
    ['ciencias', 'astronomia', 'Ciência que estuda os astros e o universo.'],
    ['ciencias', 'ecossistema', 'Conjunto de seres vivos e o ambiente em que vivem.'],
    ['ciencias', 'microscópio', 'Instrumento que permite ver o que é pequeno demais para o olho.'],
    ['ciencias', 'fotossíntese', 'Processo em que as plantas produzem seu alimento com luz.'],

    // ---------- LUGARES ----------
    ['lugares', 'rio', 'Curso de água doce que corre até o mar.'],
    ['lugares', 'ilha', 'Terra totalmente cercada por água.'],
    ['lugares', 'lago', 'Grande massa de água cercada de terra.'],
    ['lugares', 'serra', 'Conjunto de montanhas alinhadas.'],
    ['lugares', 'praia', 'Faixa de areia à beira-mar.'],
    ['lugares', 'vila', 'Pequeno povoado, menor que uma cidade.'],
    ['lugares', 'parque', 'Área verde pública para passear e relaxar.'],
    ['lugares', 'cidade', 'Local com muitas casas, ruas e habitantes.'],
    ['lugares', 'deserto', 'Região muito seca, com pouca chuva e muita areia.'],
    ['lugares', 'floresta', 'Grande área coberta por árvores.'],
    ['lugares', 'montanha', 'Grande elevação natural do terreno.'],
    ['lugares', 'mercado', 'Lugar onde se compram frutas, verduras e mantimentos.'],
    ['lugares', 'Tapajós', 'Rio de águas cristalinas que banha Santarém, no Pará.'],
    ['lugares', 'Santarém', 'Cidade paraense onde o Tapajós encontra o Amazonas.'],
    ['lugares', 'cachoeira', 'Queda de água de um rio.'],
    ['lugares', 'aeroporto', 'Onde os aviões pousam e decolam.'],
    ['lugares', 'biblioteca', 'Lugar silencioso cheio de livros para empréstimo.'],
    ['lugares', 'universidade', 'Instituição de ensino superior.'],
    ['lugares', 'rodoviária', 'Terminal de embarque de ônibus.']
  ];

  /** Remove acentos e cedilha e converte para maiúsculas: "Ação" -> "ACAO". */
  function normalizar(texto) {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  }

  /** Conta apenas as letras A–Z (ignora hífen, espaço etc.). */
  function contarLetras(palavra) {
    return normalizar(palavra).replace(/[^A-Z]/g, '').length;
  }

  function nivelDaPalavra(palavra) {
    const n = contarLetras(palavra);
    return Object.keys(NIVEIS).find((id) => n >= NIVEIS[id].min && n <= NIVEIS[id].max);
  }

  const PALAVRAS = BRUTO.map(([categoria, palavra, dica]) => ({
    palavra: palavra.toUpperCase(),
    categoria,
    dica,
    nivel: nivelDaPalavra(palavra)
  }));

  window.Palavras = { CATEGORIAS, NIVEIS, PALAVRAS, normalizar, contarLetras, nivelDaPalavra };
})();

/* ============================================================
   2. ARMAZENAMENTO E ESTATÍSTICAS
   ============================================================ */
(function () {
  'use strict';

  /* Camada de armazenamento: usa LocalStorage, mas não quebra o jogo
     se o navegador bloquear o acesso (usa memória como reserva). */
  const memoria = {};
  const Armazenamento = {
    ler(chave, padrao) {
      try {
        const bruto = localStorage.getItem(chave);
        return bruto === null ? padrao : JSON.parse(bruto);
      } catch (e) {
        return chave in memoria ? memoria[chave] : padrao;
      }
    },
    salvar(chave, valor) {
      memoria[chave] = valor;
      try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* ignora */ }
    },
    remover(chave) {
      delete memoria[chave];
      try { localStorage.removeItem(chave); } catch (e) { /* ignora */ }
    }
  };

  const CHAVE = 'forcaMurilo.estatisticas.v1';
  const PADRAO = { vitorias: 0, derrotas: 0, recorde: 0, sequenciaAtual: 0, melhorSequencia: 0 };

  let dados = Object.assign({}, PADRAO, Armazenamento.ler(CHAVE, {}));

  function salvar() { Armazenamento.salvar(CHAVE, dados); }

  const Estatisticas = {
    /** Registra o fim de uma partida. */
    registrar(venceu, pontos) {
      if (venceu) {
        dados.vitorias += 1;
        dados.sequenciaAtual += 1;
        dados.melhorSequencia = Math.max(dados.melhorSequencia, dados.sequenciaAtual);
      } else {
        dados.derrotas += 1;
        dados.sequenciaAtual = 0;
      }
      dados.recorde = Math.max(dados.recorde, pontos);
      salvar();
    },
    /** Retorna uma cópia dos dados já com os valores calculados. */
    obter() {
      const total = dados.vitorias + dados.derrotas;
      return Object.assign({}, dados, {
        total,
        percentual: total === 0 ? 0 : Math.round((dados.vitorias / total) * 100)
      });
    },
    zerar() {
      dados = Object.assign({}, PADRAO);
      salvar();
    }
  };

  window.Armazenamento = Armazenamento;
  window.Estatisticas = Estatisticas;
})();

/* ============================================================
   3. SONS
   ============================================================ */
(function () {
  'use strict';

  const CHAVE = 'forcaMurilo.som';
  let ctx = null;
  let ligado = window.Armazenamento.ler(CHAVE, true);

  /** O navegador só libera o áudio após uma interação do usuário. */
  function contexto() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function nota(freq, inicio, duracao, tipo, volume) {
    const c = contexto();
    if (!c) return;
    const t0 = c.currentTime + inicio;
    const osc = c.createOscillator();
    const ganho = c.createGain();
    osc.type = tipo || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    ganho.gain.setValueAtTime(0.0001, t0);
    ganho.gain.exponentialRampToValueAtTime(volume || 0.12, t0 + 0.015);
    ganho.gain.exponentialRampToValueAtTime(0.0001, t0 + duracao);
    osc.connect(ganho).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duracao + 0.05);
  }

  const efeitos = {
    clique() { nota(660, 0, 0.06, 'square', 0.05); },
    acerto() { nota(523, 0, 0.1, 'triangle', 0.14); nota(784, 0.09, 0.16, 'triangle', 0.14); },
    erro() { nota(220, 0, 0.18, 'sawtooth', 0.09); nota(150, 0.12, 0.24, 'sawtooth', 0.09); },
    vitoria() { [523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.12, 0.22, 'triangle', 0.14)); },
    derrota() { [392, 330, 262, 196].forEach((f, i) => nota(f, i * 0.2, 0.32, 'sawtooth', 0.09)); }
  };

  window.Som = {
    estaLigado() { return ligado; },
    alternar() {
      ligado = !ligado;
      window.Armazenamento.salvar(CHAVE, ligado);
      if (ligado) efeitos.clique();
      return ligado;
    },
    tocar(nome) {
      if (ligado && efeitos[nome]) efeitos[nome]();
    }
  };
})();

/* ============================================================
   4. JOGO (lógica e interface)
   ============================================================ */
(function () {
  'use strict';

  const { CATEGORIAS, NIVEIS, PALAVRAS, normalizar } = window.Palavras;
  const { Estatisticas, Armazenamento, Som } = window;

  const PONTOS = { acerto: 10, vitoria: 50, erro: 5, dica: 15 };
  const DICAS_POR_PARTIDA = 2;
  const PASSOS_FORCA = 10;
  const CHAVE_PROFESSOR = 'forcaMurilo.professor';
  const ALFABETO = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const $ = (seletor) => document.querySelector(seletor);

  /* ---------- Estado do jogo ---------- */
  const estado = {
    categoria: 'todas',
    nivel: 'facil',
    palavra: null,        // objeto do banco de palavras
    normalizada: '',      // palavra sem acentos (A–Z)
    certas: new Set(),
    erradas: [],
    maxTentativas: 0,
    pontos: 0,
    dicasRestantes: 0,
    encerrada: true,
    ultima: null          // última palavra sorteada (evita repetição imediata)
  };

  /* ---------- Utilidades ---------- */
  function eLetra(caractere) {
    return /^[A-Z]$/.test(normalizar(caractere));
  }

  function sortearPalavra() {
    const nivel = NIVEIS[estado.nivel];
    let candidatas = PALAVRAS.filter((p) =>
      p.nivel === estado.nivel && (estado.categoria === 'todas' || p.categoria === estado.categoria)
    );
    if (candidatas.length > 1 && estado.ultima) {
      candidatas = candidatas.filter((p) => p.palavra !== estado.ultima);
    }
    // Segurança: se algum filtro ficar vazio, usa todas as palavras do nível
    if (candidatas.length === 0) {
      candidatas = PALAVRAS.filter((p) => p.nivel === estado.nivel);
    }
    return candidatas[Math.floor(Math.random() * candidatas.length)];
  }

  function nomeCategoria(id) {
    const cat = CATEGORIAS.find((c) => c.id === id);
    return cat ? `${cat.icone} ${cat.nome}` : id;
  }

  /* ---------- Telas e janelas ---------- */
  function mostrarTela(id) {
    document.querySelectorAll('.tela').forEach((t) => t.classList.toggle('ativa', t.id === id));
    window.scrollTo(0, 0);
  }

  function abrirModal(id) {
    const modal = $(id);
    if (!modal.open) modal.showModal();
  }

  function fecharModal(modal) {
    if (modal.open) modal.close();
  }

  /* ---------- Tela inicial: seletores ---------- */
  function montarSeletores() {
    const boxCat = $('#seletor-categorias');
    CATEGORIAS.forEach((cat) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.dataset.id = cat.id;
      b.setAttribute('role', 'radio');
      b.textContent = `${cat.icone} ${cat.nome}`;
      boxCat.appendChild(b);
    });

    const boxNivel = $('#seletor-nivel');
    const listaRegras = $('#regras-niveis');
    Object.keys(NIVEIS).forEach((id) => {
      const n = NIVEIS[id];
      const faixa = n.max === Infinity ? `${n.min}+ letras` : `${n.min} a ${n.max} letras`;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `nivel nivel-${id}`;
      b.dataset.id = id;
      b.setAttribute('role', 'radio');
      b.innerHTML = `<strong>${n.nome}</strong><small>${faixa}</small><small>${n.tentativas} tentativas · ${String(n.multiplicador).replace('.', ',')}x</small>`;
      boxNivel.appendChild(b);

      const li = document.createElement('li');
      li.innerHTML = `<b>${n.nome}:</b> ${faixa}, ${n.tentativas} tentativas, pontos ${String(n.multiplicador).replace('.', ',')}x.`;
      listaRegras.appendChild(li);
    });

    boxCat.addEventListener('click', (e) => {
      const alvo = e.target.closest('.chip');
      if (!alvo) return;
      Som.tocar('clique');
      estado.categoria = alvo.dataset.id;
      atualizarSelecao();
    });
    boxNivel.addEventListener('click', (e) => {
      const alvo = e.target.closest('.nivel');
      if (!alvo) return;
      Som.tocar('clique');
      estado.nivel = alvo.dataset.id;
      atualizarSelecao();
    });
    atualizarSelecao();
  }

  function atualizarSelecao() {
    document.querySelectorAll('.chip').forEach((c) => {
      const ativo = c.dataset.id === estado.categoria;
      c.classList.toggle('ativo', ativo);
      c.setAttribute('aria-checked', ativo);
    });
    document.querySelectorAll('.nivel').forEach((n) => {
      const ativo = n.dataset.id === estado.nivel;
      n.classList.toggle('ativo', ativo);
      n.setAttribute('aria-checked', ativo);
    });
  }

  /* ---------- Teclado virtual ---------- */
  function montarTeclado() {
    const teclado = $('#teclado');
    ALFABETO.forEach((letra) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tecla';
      b.dataset.letra = letra;
      b.textContent = letra;
      teclado.appendChild(b);
    });
    teclado.addEventListener('click', (e) => {
      const alvo = e.target.closest('.tecla');
      if (alvo) tentar(alvo.dataset.letra);
    });
  }

  function resetarTeclado() {
    document.querySelectorAll('.tecla').forEach((t) => {
      t.disabled = false;
      t.classList.remove('certa', 'errada');
    });
  }

  function marcarTecla(letra, acertou) {
    const tecla = document.querySelector(`.tecla[data-letra="${letra}"]`);
    if (!tecla) return;
    tecla.disabled = true;
    tecla.classList.add(acertou ? 'certa' : 'errada');
  }

  function bloquearTeclado() {
    document.querySelectorAll('.tecla').forEach((t) => { t.disabled = true; });
  }

  /* ---------- Renderização da partida ---------- */
  function renderizarPalavra(revelarTudo) {
    const caixa = $('#palavra');
    caixa.innerHTML = '';
    for (const caractere of estado.palavra.palavra) {
      const span = document.createElement('span');
      span.className = 'caractere';
      if (!eLetra(caractere)) {
        span.textContent = caractere;
        span.classList.add('fixo');
      } else if (estado.certas.has(normalizar(caractere))) {
        span.textContent = caractere;
        span.classList.add('revelada');
      } else if (revelarTudo) {
        span.textContent = caractere;
        span.classList.add('perdida');
      } else {
        span.textContent = '';
      }
      caixa.appendChild(span);
    }
    caixa.setAttribute('aria-label', 'Palavra secreta com ' + normalizar(estado.palavra.palavra).length + ' letras');
  }

  function renderizarForca() {
    const passos = estado.erradas.length === 0
      ? 0
      : Math.ceil((estado.erradas.length * PASSOS_FORCA) / estado.maxTentativas);
    document.querySelectorAll('#forca .parte').forEach((parte) => {
      parte.classList.toggle('visivel', Number(parte.dataset.passo) <= passos);
    });
  }

  function renderizarPainel() {
    $('#pontos-atuais').textContent = estado.pontos;
    $('#tentativas').textContent = `${estado.maxTentativas - estado.erradas.length}/${estado.maxTentativas}`;
    $('#dicas-restantes').textContent = estado.dicasRestantes;
    $('#letras-corretas').textContent = estado.certas.size ? [...estado.certas].sort().join(' ') : '—';
    $('#letras-erradas').textContent = estado.erradas.length ? [...estado.erradas].sort().join(' ') : '—';

    const btn = $('#btn-dica');
    btn.disabled = estado.encerrada || estado.dicasRestantes === 0;
    btn.textContent = estado.dicasRestantes > 0
      ? `💡 DICA (-${PONTOS.dica} pts) · ${estado.dicasRestantes} restante${estado.dicasRestantes > 1 ? 's' : ''}`
      : '💡 SEM DICAS';
  }

  /* ---------- Fluxo da partida ---------- */
  function iniciarPartida() {
    const palavra = sortearPalavra();
    estado.palavra = palavra;
    estado.ultima = palavra.palavra;
    estado.normalizada = normalizar(palavra.palavra).replace(/[^A-Z]/g, '');
    estado.certas = new Set();
    estado.erradas = [];
    estado.maxTentativas = NIVEIS[estado.nivel].tentativas;
    estado.pontos = 0;
    estado.dicasRestantes = DICAS_POR_PARTIDA;
    estado.encerrada = false;

    $('#info-categoria').textContent = nomeCategoria(palavra.categoria);
    $('#info-nivel').textContent = `⚡ ${NIVEIS[estado.nivel].nome}`;
    $('#area-dica').textContent = '💡 Use uma dica se precisar de ajuda.';
    $('#forca').classList.remove('derrota', 'vitoria');

    resetarTeclado();
    renderizarPalavra(false);
    renderizarForca();
    renderizarPainel();
    mostrarTela('tela-jogo');
  }

  function tentar(letra) {
    if (estado.encerrada) return;
    if (estado.certas.has(letra) || estado.erradas.includes(letra)) return; // sem repetir

    const mult = NIVEIS[estado.nivel].multiplicador;

    if (estado.normalizada.includes(letra)) {
      estado.certas.add(letra);
      estado.pontos += Math.round(PONTOS.acerto * mult);
      marcarTecla(letra, true);
      Som.tocar('acerto');
    } else {
      estado.erradas.push(letra);
      estado.pontos = Math.max(0, estado.pontos - PONTOS.erro);
      marcarTecla(letra, false);
      Som.tocar('erro');
    }

    const venceu = [...estado.normalizada].every((l) => estado.certas.has(l));
    const perdeu = estado.erradas.length >= estado.maxTentativas;

    if (venceu) {
      estado.pontos += Math.round(PONTOS.vitoria * mult);
      finalizar(true);
    } else if (perdeu) {
      finalizar(false);
    } else {
      renderizarPalavra(false);
      renderizarForca();
      renderizarPainel();
    }
  }

  function usarDica() {
    if (estado.encerrada || estado.dicasRestantes === 0) return;
    Som.tocar('clique');
    const numero = DICAS_POR_PARTIDA - estado.dicasRestantes + 1;
    const tamanho = estado.normalizada.length;
    let texto;
    if (numero === 1) {
      texto = estado.palavra.dica;
    } else {
      const vogais = [...estado.normalizada].filter((l) => 'AEIOU'.includes(l)).length;
      texto = `A palavra tem ${tamanho} letras, sendo ${vogais} vogais.`;
    }
    estado.dicasRestantes -= 1;
    estado.pontos = Math.max(0, estado.pontos - PONTOS.dica);
    $('#area-dica').textContent = `💡 Dica ${numero}: ${texto}`;
    renderizarPainel();
  }

  function finalizar(venceu) {
    estado.encerrada = true;
    bloquearTeclado();
    renderizarPalavra(!venceu);
    renderizarForca();
    renderizarPainel();
    if (!venceu) {
      document.querySelectorAll('#forca .parte').forEach((p) => p.classList.add('visivel'));
    }
    $('#forca').classList.add(venceu ? 'vitoria' : 'derrota');

    Estatisticas.registrar(venceu, estado.pontos);
    setTimeout(() => Som.tocar(venceu ? 'vitoria' : 'derrota'), 250);
    setTimeout(() => mostrarResultado(venceu), 900);
  }

  function mostrarResultado(venceu) {
    const est = Estatisticas.obter();
    $('#titulo-resultado').textContent = venceu ? '🏆 VOCÊ VENCEU!' : '💀 VOCÊ PERDEU!';
    $('#titulo-resultado').className = venceu ? 'ok' : 'ruim';
    $('#resultado-texto').textContent = venceu
      ? 'Parabéns! Você descobriu a palavra:'
      : 'Suas tentativas acabaram. A palavra correta era:';
    $('#resultado-palavra').textContent = estado.palavra.palavra;
    $('#resultado-pontos').textContent = estado.pontos;
    $('#resultado-resumo').textContent =
      `Vitórias: ${est.vitorias} · Derrotas: ${est.derrotas} · Recorde: ${est.recorde} · Sequência atual: ${est.sequenciaAtual}`;
    abrirModal('#modal-resultado');
    $('#btn-novamente').focus();
  }

  function voltarAoMenu() {
    estado.encerrada = true;
    document.querySelectorAll('dialog[open]').forEach(fecharModal);
    mostrarTela('tela-inicio');
  }

  /* ---------- Estatísticas ---------- */
  function mostrarEstatisticas() {
    const e = Estatisticas.obter();
    const itens = [
      ['🏆', 'Recorde de pontos', e.recorde],
      ['✅', 'Vitórias', e.vitorias],
      ['❌', 'Derrotas', e.derrotas],
      ['🎮', 'Total de partidas', e.total],
      ['📈', 'Vitórias (%)', `${e.percentual}%`],
      ['🔥', 'Maior sequência de vitórias', e.melhorSequencia]
    ];
    $('#grade-estatisticas').innerHTML = itens
      .map(([icone, nome, valor]) => `<div class="stat"><span>${icone}</span><strong>${valor}</strong><small>${nome}</small></div>`)
      .join('');
    abrirModal('#modal-estatisticas');
  }

  /* ---------- Som ---------- */
  function atualizarBotaoSom() {
    const btn = $('#btn-som');
    const ligado = Som.estaLigado();
    btn.textContent = ligado ? '🔊' : '🔇';
    btn.classList.toggle('mudo', !ligado);
    btn.setAttribute('aria-pressed', ligado);
  }

  /* ---------- Eventos ---------- */
  function registrarEventos() {
    $('#btn-iniciar').addEventListener('click', () => { Som.tocar('clique'); iniciarPartida(); });
    $('#btn-regras').addEventListener('click', () => { Som.tocar('clique'); abrirModal('#modal-regras'); });
    $('#btn-estatisticas').addEventListener('click', () => { Som.tocar('clique'); mostrarEstatisticas(); });
    $('#btn-zerar').addEventListener('click', () => { Som.tocar('clique'); abrirModal('#modal-zerar'); });
    $('#btn-confirmar-zerar').addEventListener('click', () => {
      Estatisticas.zerar();
      Som.tocar('clique');
      fecharModal($('#modal-zerar'));
    });

    $('#btn-dica').addEventListener('click', usarDica);
    $('#btn-menu').addEventListener('click', () => { Som.tocar('clique'); voltarAoMenu(); });
    $('#btn-novamente').addEventListener('click', () => {
      Som.tocar('clique');
      fecharModal($('#modal-resultado'));
      iniciarPartida();
    });
    $('#btn-resultado-menu').addEventListener('click', () => { Som.tocar('clique'); voltarAoMenu(); });

    $('#btn-som').addEventListener('click', () => { Som.alternar(); atualizarBotaoSom(); });

    // Botões "ENTENDI", "FECHAR", "Cancelar"
    document.querySelectorAll('[data-fechar]').forEach((b) =>
      b.addEventListener('click', () => { Som.tocar('clique'); fecharModal(b.closest('dialog')); })
    );
    // Clique fora da janela fecha (exceto a de resultado)
    document.querySelectorAll('dialog.modal').forEach((m) =>
      m.addEventListener('click', (e) => {
        if (e.target === m && m.id !== 'modal-resultado') fecharModal(m);
      })
    );
    // Esc não deve fechar o resultado sem uma decisão do jogador
    $('#modal-resultado').addEventListener('cancel', (e) => e.preventDefault());

    // Professor (campo editável, salvo no LocalStorage)
    const campo = $('#campo-professor');
    campo.value = Armazenamento.ler(CHAVE_PROFESSOR, '');
    campo.addEventListener('input', () => Armazenamento.salvar(CHAVE_PROFESSOR, campo.value.trim()));

    // Teclado físico
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      if (!$('#tela-jogo').classList.contains('ativa')) return;
      if (e.key.length !== 1 || !eLetra(e.key)) return;
      e.preventDefault();
      tentar(normalizar(e.key));
    });
  }

  /* ---------- Inicialização ---------- */
  function iniciar() {
    montarSeletores();
    montarTeclado();
    registrarEventos();
    atualizarBotaoSom();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
