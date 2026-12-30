export default {
  path: '/cabeamento-estruturado',
  updated: '2026-12-30',
  service: 'Cabeamento estruturado para empresas',
  crumb: 'Cabeamento estruturado',
  title: 'Cabeamento Estruturado em São Paulo | Veritus Tech',
  description:
    'Cabeamento estruturado para empresas em São Paulo e região. Entenda categorias de cabo, etapas do projeto e o que define o custo. Diagnóstico sem custo.',
  h1: 'Cabeamento estruturado para empresas em São Paulo',
  lead: 'Rede boa começa no cabo que ninguém vê. Organizamos o cabeamento do seu escritório em São Paulo e região para ele aguentar o hoje e sobrar espaço para o próximo funcionário.',
  image: { src: '/img/rack-de-servidores.webp', width: 647, height: 1455, alt: 'Rack de rede com patch panel, switch e servidores, onde chegam os cabos do escritório' },
  cta: 'Falar sobre meu cabeamento',
  topic: 'o cabeamento de rede da minha empresa',
  need: 'Rede e ambiente',
  sections: [
    {
      title: 'O que é cabeamento estruturado',
      body: [
        'Cabeamento estruturado é um sistema de cabos planejado para o prédio inteiro, e não para cada aparelho. Todo ponto de rede sai de uma tomada na parede e chega a um único lugar, o rack, onde é identificado e ligado ao que for preciso.',
        'Pense nas tomadas elétricas. Ninguém puxa um fio novo do poste para cada abajur: a tomada já está lá, e você liga o que quiser. No cabeamento estruturado, a mesma tomada de rede serve hoje a um computador, amanhã a um telefone e depois a um ponto de Wi-Fi.',
        {
          table: {
            head: ['', 'Cabo puxado conforme a necessidade', 'Cabeamento estruturado'],
            rows: [
              ['Mudar alguém de mesa', 'Passar outro cabo', 'Trocar uma conexão no rack'],
              ['Achar um defeito', 'Seguir fio por fio', 'Ler a etiqueta'],
              ['Contratar mais gente', 'Improvisar com mais um switch', 'Usar um ponto já previsto'],
              ['Aparência', 'Cabo pelo chão e pela porta', 'Tomada na parede'],
            ],
          },
        },
      ],
    },
    {
      title: 'Sinais de que o problema está no cabo',
      body: [
        {
          list: [
            '**Só uma sala reclama.** Se o resto do escritório navega bem, a internet não é a culpada.',
            '**Mexer no cabo faz voltar.** Conector mal feito ou cabo dobrado demais.',
            '**O computador conecta, mas lento.** Um par rompido pode derrubar a velocidade sem derrubar a conexão.',
            '**Ninguém sabe qual cabo é de quem.** Cada manutenção vira uma caça ao tesouro.',
            '**Existe um switch debaixo de uma mesa.** Ele costuma indicar que faltou ponto na parede.',
          ],
        },
        'Se a lentidão é geral, a causa pode ser outra. Veja como a rede se divide em camadas na página de [infraestrutura de TI](/infraestrutura-de-ti).',
      ],
    },
    {
      title: 'Cat5e, Cat6 ou Cat6A: qual cabo escolher',
      body: [
        'O cabo fica dentro da parede por muitos anos, e trocar o equipamento é bem mais fácil do que trocar o que está na parede. Por isso, vale pensar uma etapa à frente.',
        {
          table: {
            head: ['Categoria', 'Velocidade de referência', 'Onde costuma fazer sentido'],
            rows: [
              ['Cat5e', '1 Gb/s em até 100 metros', 'Rede que já existe e atende bem'],
              ['Cat6', '1 Gb/s em até 100 metros, 10 Gb/s em distâncias menores, de até 55 metros', 'Escritório novo ou em reforma'],
              ['Cat6A', '10 Gb/s em até 100 metros', 'Arquivos muito pesados, servidores, crescimento previsto'],
            ],
          },
        },
        'Os 100 metros são o limite do trajeto completo, somando o cabo da parede e os cordões das pontas. Acima disso, o caminho é outro equipamento no meio ou fibra óptica.',
        'E um lembrete honesto: cabo melhor não acelera um plano de internet lento. Ele garante que a rede não seja o gargalo.',
      ],
    },
    {
      title: 'Como é um projeto, do começo ao fim',
      body: [
        {
          steps: [
            ['Diagnóstico', 'Sem custo. Entendemos o que existe, o que falha e quantas pessoas a rede precisa atender.'],
            ['Visita ao local', 'Medida dos trajetos, posição do rack, tipo de forro, piso e parede. À distância não dá para fazer isso direito.'],
            ['Desenho dos pontos', 'Quantos por mesa, quais para Wi-Fi, quais para impressora e quantos de reserva.'],
            ['Escopo acordado', 'O que será feito, em que ordem e em quais horários, antes de começar.'],
            ['Instalação e identificação', 'Cada cabo com a mesma etiqueta nas duas pontas.'],
            ['Teste e documentação', 'Ponto por ponto, com o mapa entregue a você.'],
          ],
        },
        'No Brasil, a referência técnica para esse tipo de instalação em prédios comerciais é a norma ABNT NBR 14565. Vale perguntar a qualquer fornecedor como o projeto dele se relaciona com ela.',
      ],
    },
    {
      title: 'O que define o custo',
      body: [
        'Preço por ponto, sozinho, engana. Dois escritórios com vinte pontos podem ter valores bem diferentes. O que pesa:',
        {
          list: [
            '**Quantidade de pontos e distância** de cada um até o rack.',
            '**O caminho do cabo.** Forro removível é simples. Laje e parede de concreto, não.',
            '**A categoria do cabo** e dos conectores, que precisam ser compatíveis entre si.',
            '**O horário.** Obra com o escritório vazio ou funcionando muda o planejamento.',
            '**O que dá para aproveitar.** Eletrocalha, rack e trechos bons ficam.',
          ],
        },
        'Vai mudar de endereço ou reformar? Fale do cabeamento **antes** de fechar o forro. É a diferença entre uma tarde e uma quebradeira.',
      ],
    },
  ],
  faq: [
    { question: 'Quantos pontos de rede por mesa eu preciso?', answer: 'Dois por mesa é uma referência confortável: um para o computador e outro para telefone, impressora ou expansão. Some os pontos de Wi-Fi e uma reserva para crescer.' },
    { question: 'Com um bom Wi-Fi, ainda preciso de cabo?', answer: 'Sim. O próprio ponto de Wi-Fi depende de um cabo para entregar velocidade. E computador fixo, servidor e impressora são mais estáveis ligados por cabo, o que libera o ar para celulares e notebooks.' },
    { question: 'Dá para aproveitar o cabeamento que já existe?', answer: 'Muitas vezes, sim. Os trechos bons são mantidos e identificados, e só o que falha ou não atende é trocado.' },
    { question: 'Onde vocês fazem cabeamento estruturado?', answer: 'Em São Paulo e região, porque esse trabalho é presencial. Para outras localidades, a consultoria e o suporte de TI podem ser feitos à distância.' },
  ],
  related: ['/infraestrutura-de-ti', '/suporte-de-ti', '/manutencao-de-servidores'],
};
