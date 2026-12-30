export default {
  path: '/infraestrutura-de-ti',
  updated: '2026-12-30',
  service: 'Infraestrutura de TI e redes para empresas',
  crumb: 'Infraestrutura de TI',
  title: 'Infraestrutura de TI e Redes para Empresas | Veritus Tech',
  description:
    'Rede corporativa, Wi-Fi, estações e servidores organizados em um só projeto. Entenda o que compõe a infraestrutura de TI e peça um diagnóstico sem custo.',
  h1: 'Infraestrutura de TI e redes para empresas que cresceram',
  lead: 'Redes, estações e servidores pensados como uma coisa só, da instalação ao acompanhamento. Sem trocar o que ainda funciona.',
  image: { src: '/img/rede-corporativa-escritorio.webp', width: 1348, height: 951, alt: 'Maquete de escritório com estações de trabalho, sala de reunião e sala técnica interligadas em rede' },
  cta: 'Organizar minha rede',
  topic: 'a infraestrutura de TI da minha empresa',
  need: 'Rede e ambiente',
  sections: [
    {
      title: 'O que é infraestrutura de TI, na prática',
      body: [
        'Infraestrutura de TI é tudo o que precisa funcionar para que a sua equipe consiga trabalhar: a rede, os computadores, os servidores, o armazenamento e a proteção de tudo isso. Pense na parte elétrica e hidráulica de um prédio. Ninguém visita um imóvel para ver o encanamento, mas é ele que decide se dá para morar ali.',
        'Em uma empresa pequena ou média, ela costuma ter cinco camadas:',
        {
          table: {
            head: ['Camada', 'O que inclui', 'Quando falha, você percebe assim'],
            rows: [
              ['Conexão', 'Link de internet, roteador, firewall', '"A internet caiu" para todo mundo'],
              ['Rede interna', 'Switch, cabos, pontos de Wi-Fi', 'Cai só em uma sala, ou só em alguns horários'],
              ['Estações', 'Computadores, notebooks, impressoras', 'Uma pessoa parada enquanto as outras trabalham'],
              ['Servidores e arquivos', 'Servidor local, nuvem, pastas compartilhadas', 'O sistema não abre para ninguém'],
              ['Proteção', 'Backup, antivírus, controle de acesso', 'Só se percebe no pior dia possível'],
            ],
          },
        },
      ],
    },
    {
      title: 'Por que a rede piora quando a empresa cresce',
      body: [
        'A rede de um escritório raramente nasce de um projeto. Ela nasce com o roteador da operadora, ganha um switch em cima do armário, depois um repetidor de Wi-Fi, depois um cabo passando pela porta. Cada remendo resolve o dia e complica o próximo.',
        {
          list: [
            '**O roteador da operadora foi feito para uma casa.** Com vinte ou trinta aparelhos ligados ao mesmo tempo, ele é o primeiro a engasgar.',
            '**O repetidor divide a velocidade.** Ele usa o mesmo ar para falar com você e com o roteador. Um ponto de acesso ligado por cabo entrega muito mais.',
            '**Um cabo ruim derruba um setor inteiro.** E, sem identificação, achar qual deles é o culpado leva a tarde toda. É o que o [cabeamento estruturado](/cabeamento-estruturado) resolve.',
            '**Visitantes na mesma rede dos seus arquivos.** O celular do cliente não deveria enxergar o seu servidor.',
          ],
        },
      ],
    },
    {
      title: 'Como estruturar a rede de uma empresa sem refazer tudo',
      body: [
        'A ordem importa mais do que o equipamento. Comprar um roteador caro antes de entender o problema é trocar a torneira quando o vazamento está no cano.',
        {
          steps: [
            ['Levantar o que existe', 'Equipamentos, cabos, senhas, contratos. Sem esse mapa, qualquer orçamento é chute.'],
            ['Separar o que funciona', 'O que está bom fica. Isso reduz custo e risco.'],
            ['Desenhar a rede', 'Onde ficam os pontos de cabo e de Wi-Fi, o que é separado do quê e quanto sobra para crescer.'],
            ['Implantar em etapas', 'Trocas programadas para fora do horário de pico, um trecho de cada vez.'],
            ['Documentar e acompanhar', 'Cada cabo identificado, cada senha guardada com você, e alguém olhando o conjunto depois.'],
          ],
        },
        'Se a dúvida é justamente o que vale comprar, comece pela [consultoria de TI](/consultoria-de-ti). Se o gargalo é o servidor, veja [configuração e manutenção de servidores](/manutencao-de-servidores).',
      ],
    },
    {
      title: 'Checklist rápido da sua infraestrutura',
      body: [
        'Responda sim ou não. Cada "não" é um ponto para olhar primeiro.',
        {
          list: [
            'Se o seu responsável pela TI sumir hoje, você tem todas as senhas?',
            'Você sabe quantos equipamentos estão ligados na sua rede?',
            'Existe uma rede separada para visitantes?',
            'Alguém já testou restaurar um backup, e não só fazer?',
            'O próximo funcionário contratado começa a trabalhar no primeiro dia, com tudo pronto?',
          ],
        },
      ],
    },
  ],
  faq: [
    { question: 'Qual é a diferença entre infraestrutura de TI e suporte de TI?', answer: 'Infraestrutura é a estrutura: rede, estações, servidores. Suporte é o cuidado com ela e com quem usa. Uma boa infraestrutura gera menos chamados de suporte, e por isso as duas coisas funcionam melhor juntas.' },
    { question: 'Preciso trocar todos os equipamentos?', answer: 'Não. A análise parte do cenário real, e o que já funciona é aproveitado. O projeto prioriza o que de fato trava o dia a dia da empresa.' },
    { question: 'Dá para melhorar a rede sem parar a empresa?', answer: 'Na maioria dos casos, sim. A implantação é dividida em etapas, e as trocas que derrubam a conexão são combinadas para horários de menor movimento.' },
    { question: 'A infraestrutura pode ficar na nuvem?', answer: 'Parte dela, sim: servidores, arquivos e sistemas podem ir para a nuvem. A rede do escritório continua existindo, porque é ela que leva as pessoas até a nuvem.' },
  ],
  related: ['/cabeamento-estruturado', '/manutencao-de-servidores', '/seguranca-da-informacao'],
};
