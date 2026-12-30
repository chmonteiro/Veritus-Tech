export default {
  path: '/suporte-de-ti',
  updated: '2026-12-30',
  service: 'Suporte de TI para empresas',
  crumb: 'Suporte de TI',
  title: 'Suporte de TI para Empresas em São Paulo | Veritus Tech',
  description:
    'Suporte de TI 24 horas, remoto em todo o Brasil e presencial em São Paulo e região. Para pequenas e médias empresas. Diagnóstico inicial sem custo.',
  h1: 'Suporte de TI para empresas, remoto e presencial',
  lead: 'Quando a TI para, a equipe para junto. A Veritus Tech atende pequenas e médias empresas 24 horas por dia, à distância em todo o Brasil e no local em São Paulo e região.',
  image: { src: '/img/maleta-tecnica-suporte-presencial.webp', width: 910, height: 952, alt: 'Maleta técnica aberta com testador de rede, alicates e chaves para suporte presencial' },
  cta: 'Pedir atendimento',
  topic: 'suporte de TI para a minha empresa',
  need: 'Suporte',
  sections: [
    {
      title: 'Sinais de que o suporte atual não está dando conta',
      body: [
        'Quase nenhuma empresa procura suporte por um problema grande. Procura porque os pequenos viraram rotina. Se três ou mais itens abaixo acontecem no mesmo mês, o problema já não é o computador: é a falta de alguém cuidando do conjunto.',
        {
          list: [
            'O mesmo defeito volta toda semana, e cada vez alguém resolve de um jeito.',
            'Quem "entende de informática" no escritório parou de fazer o próprio trabalho para socorrer os outros.',
            'Ninguém sabe dizer quais equipamentos existem, quem usa cada um e quais já estão velhos.',
            'O fornecedor instalou, recebeu e sumiu.',
            'A senha do roteador, do servidor ou do provedor está com uma pessoa só, ou com ninguém.',
          ],
        },
      ],
    },
    {
      title: 'Remoto ou presencial: quando cada um resolve',
      body: [
        'O canal é escolhido pelo que resolve mais rápido, não pelo que é mais cômodo para quem atende. A maior parte dos chamados do dia a dia está no software, e software se conserta à distância. O que depende de mão no equipamento pede visita.',
        {
          table: {
            head: ['Situação', 'Remoto', 'Presencial'],
            rows: [
              ['Programa que não abre, acesso bloqueado, lentidão em um computador', 'Resolve', 'Raramente precisa'],
              ['Configurar usuário novo, permissão de pasta, atualização', 'Resolve', 'Não precisa'],
              ['Wi-Fi que cai em uma sala específica', 'Ajuda a investigar', 'Costuma ser necessário'],
              ['Cabo, tomada de rede, switch ou servidor desligado', 'Não alcança', 'Necessário'],
              ['Mudança de endereço ou montagem de sala', 'Só no planejamento', 'Necessário'],
            ],
          },
        },
        'O atendimento remoto cobre o Brasil inteiro. A visita técnica é feita em São Paulo e região.',
      ],
    },
    {
      title: 'Suporte que apaga incêndio e suporte que evita',
      body: [
        'Existem dois jeitos de contratar suporte. No avulso, você chama quando quebra e paga pelo conserto. É como só levar o carro à oficina quando ele para na estrada: funciona, até o dia em que a estrada é longe.',
        'No suporte contínuo, alguém acompanha o ambiente e age antes. O disco que está enchendo é tratado na terça, não na manhã em que o sistema deixa de gravar. É nesse segundo modelo que a Veritus trabalha: depois da implementação vem o monitoramento, e o suporte segue 24 horas por dia, 7 dias por semana.',
        'Em dúvida entre contratar alguém ou trazer uma empresa de fora? Fizemos uma comparação honesta em [terceirização de TI: quando vale a pena](/terceirizacao-de-ti).',
      ],
    },
    {
      title: 'O que combinar antes de contratar qualquer suporte',
      body: [
        'Estas perguntas valem para a Veritus e para qualquer concorrente. Quem responde com clareza antes costuma responder com clareza depois.',
        {
          list: [
            '**O que está dentro e o que está fora do escopo?** Peça por escrito. É a origem da maioria das brigas.',
            '**Em quanto tempo alguém responde, e em quanto tempo resolve?** São prazos diferentes. Peça os dois.',
            '**O que conta como urgente?** Um servidor parado e uma impressora sem tinta não podem entrar na mesma fila.',
            '**Com quem ficam as senhas e a documentação?** A resposta certa é: com você, sempre.',
            '**O que acontece se eu quiser encerrar?** Deve existir um caminho simples de devolução de acessos.',
          ],
        },
        'Aqui o escopo é acordado antes de qualquer execução, e o que já funciona na sua estrutura é aproveitado.',
      ],
    },
  ],
  faq: [
    { question: 'O suporte de TI funciona mesmo 24 horas?', answer: 'Sim. O suporte da Veritus Tech atende 24 horas por dia, 7 dias por semana. As visitas ao local são combinadas conforme a necessidade, em São Paulo e região.' },
    { question: 'Vocês atendem empresas fora de São Paulo?', answer: 'Sim, pelo atendimento remoto, em todo o Brasil. O atendimento presencial é feito em São Paulo e região.' },
    { question: 'Quanto custa o suporte de TI?', answer: 'Depende da quantidade de computadores, de haver ou não servidor e do quanto a sua operação depende dele. Por isso o primeiro passo é um diagnóstico sem custo: com o cenário na mão, você recebe um escopo claro antes de decidir.' },
    { question: 'Minha empresa é pequena. Faz sentido ter suporte?', answer: 'Faz sentido quando a parada custa mais do que o suporte. Um escritório de cinco pessoas que emite nota e atende cliente pelo computador já sente o prejuízo de uma manhã sem sistema.' },
  ],
  related: ['/infraestrutura-de-ti', '/manutencao-de-servidores', '/terceirizacao-de-ti'],
};
