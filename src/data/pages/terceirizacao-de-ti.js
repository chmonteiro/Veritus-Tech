export default {
  path: '/terceirizacao-de-ti',
  type: 'guide',
  published: '2026-12-30',
  updated: '2026-12-30',
  crumb: 'Terceirização de TI',
  title: 'Terceirização de TI: Quando Vale a Pena? | Veritus Tech',
  description:
    'Equipe interna, TI terceirizada ou modelo misto? Compare custos, riscos e veja as perguntas para fazer antes de assinar um contrato de outsourcing de TI.',
  h1: 'Terceirização de TI: quando vale a pena e quando não vale',
  lead: 'Uma comparação direta entre contratar alguém, contratar uma empresa ou misturar os dois. Escrita por quem presta o serviço, inclusive com os casos em que ele não é a melhor escolha.',
  image: { src: '/img/suporte-remoto-notebook-headset.webp', width: 957, height: 743, alt: 'Notebook com headset de atendimento remoto de TI' },
  cta: 'Conversar sobre meu caso',
  topic: 'terceirização de TI para a minha empresa',
  need: 'Suporte',
  sections: [
    {
      title: 'O que é terceirização de TI',
      body: [
        'Terceirizar a TI, ou fazer outsourcing de TI, é entregar a uma empresa especializada o cuidado com parte ou com toda a tecnologia do seu negócio: atendimento aos usuários, rede, servidores, segurança.',
        'É a mesma lógica da contabilidade. Pouca empresa pequena tem um contador em tempo integral, e nem por isso fica sem um.',
      ],
    },
    {
      title: 'Interno, terceirizado ou misto',
      body: [
        {
          table: {
            head: ['', 'Pessoa interna', 'Empresa terceirizada', 'Misto'],
            rows: [
              ['Custo', 'Salário, encargos, férias, treinamento', 'Valor combinado em contrato', 'Os dois, em proporções menores'],
              ['Conhecimento', 'Fundo no seu negócio, limitado ao que uma pessoa sabe', 'Várias especialidades, precisa aprender o seu negócio', 'Combina os dois'],
              ['Ausência', 'Férias e faltas deixam um buraco', 'A cobertura é problema do fornecedor', 'Alguém sempre cobre'],
              ['Presença', 'Está na mesa ao lado', 'Remota na maior parte, visita quando precisa', 'Está na mesa ao lado'],
              ['Risco principal', 'Tudo depende de uma pessoa', 'Contrato mal escrito', 'Ninguém saber quem faz o quê'],
            ],
          },
        },
      ],
    },
    {
      title: 'Quando terceirizar faz sentido',
      body: [
        {
          list: [
            'O volume de problemas não enche a agenda de uma pessoa, mas para a empresa quando acontece.',
            'Você precisa de rede, servidor e segurança ao mesmo tempo, e não vai contratar três pessoas.',
            'A operação funciona fora do horário comercial.',
            'Quem cuida da TI hoje é o sócio, à noite.',
          ],
        },
      ],
    },
    {
      title: 'Quando não faz',
      body: [
        {
          list: [
            '**A tecnologia é o seu produto.** Se você vende software, a equipe que o constrói deveria ser sua.',
            '**O volume já justifica alguém em tempo integral.** Com muitos usuários e chamados o dia todo, uma pessoa interna com apoio externo tende a render mais.',
            '**Você quer se livrar do assunto.** Terceirizar a execução funciona. Terceirizar a decisão, não: alguém na empresa precisa acompanhar.',
          ],
        },
      ],
    },
    {
      title: 'Como calcular sem se enganar',
      body: [
        'O erro comum é comparar o contrato com o salário. A conta justa tem três partes:',
        {
          steps: [
            ['Custo completo da pessoa interna', 'Salário mais encargos, benefícios, férias cobertas, cursos e ferramentas.'],
            ['Custo da hora parada', 'Quantas pessoas param, quanto custa a hora de cada uma e quanto se deixa de vender.'],
            ['Custo do improviso', 'As horas que um funcionário de outra área gasta resolvendo TI. Costuma ser a linha esquecida.'],
          ],
        },
        'Exemplo só para mostrar o raciocínio: oito pessoas paradas por três horas são 24 horas de trabalho perdidas em uma única manhã. Multiplique pelo custo médio da hora na sua empresa e pela quantidade de vezes que isso aconteceu no ano.',
      ],
    },
    {
      title: 'Perguntas para fazer antes de assinar',
      body: [
        {
          list: [
            'O que está fora do contrato e quanto custa quando eu precisar?',
            'Qual é o prazo para responder e o prazo para resolver, em cada nível de urgência?',
            'As senhas e a documentação ficam comigo desde o primeiro dia?',
            'Como é a saída, se eu quiser encerrar?',
            'Quem me atende às três da manhã?',
          ],
        },
        'Se quiser ver como respondemos a essas perguntas, conheça o nosso [suporte de TI para empresas](/suporte-de-ti). Se ainda está entendendo o que precisa, comece pela [consultoria de TI](/consultoria-de-ti).',
      ],
    },
  ],
  faq: [
    { question: 'Terceirização de TI e outsourcing de TI são a mesma coisa?', answer: 'Sim. Outsourcing é a palavra em inglês para terceirização. O que muda de um fornecedor para outro é o escopo: alguns oferecem só atendimento, outros assumem a operação inteira.' },
    { question: 'Posso terceirizar só uma parte da TI?', answer: 'Pode, e costuma ser um bom começo. Muitas empresas terceirizam servidores e segurança e mantêm alguém interno no atendimento do dia a dia, ou o contrário.' },
    { question: 'Perco o controle ao terceirizar?', answer: 'Só se o contrato permitir. Senhas, documentação e domínio no nome da sua empresa garantem que você troque de fornecedor quando quiser.' },
  ],
  related: ['/suporte-de-ti', '/consultoria-de-ti', '/infraestrutura-de-ti'],
};
