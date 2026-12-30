/* ============================================
   CONTEÚDO DO SITE
   Todo texto exibido na página vem deste arquivo.
   Para alterar textos, links ou contatos, edite aqui -
   sem precisar mexer nos componentes.
   ============================================ */

export const site = {
  name: 'Veritus Tech',
  tagline: 'Soluções reais, resultados verdadeiros',
  // Domínio de produção. Os mesmos dados aparecem estáticos em index.html
  // (canonical, og:url, JSON-LD) e em public/robots.txt e sitemap.xml.
  // Ao migrar para um domínio próprio, atualize todos esses lugares.
  url: 'https://veritus-tech.vercel.app',
  whatsappNumber: '5511972021478', // usado no link wa.me
  whatsappDisplay: '(11) 97202-1478',
  email: 'veritustech@gmail.com',
  instagram: 'veritus_tech',
  // Mensagem que já vem digitada quando o cliente abre o WhatsApp.
  whatsappMessage:
    'Olá! Vim pelo site da Veritus Tech e gostaria de falar sobre a infraestrutura de TI da minha empresa.',
};

/* Perfil de SEO da empresa, exibido no bloco discreto do rodapé.
   É conteúdo real e rastreável pelo Google (não texto oculto de spam):
   reforça as palavras-chave e o contexto local de forma honesta.
   Área de atendimento, suporte 24/7 e diagnóstico sem custo confirmados
   pelo cliente em 12/2026. */
export const seo = {
  label: 'SEO',
  heading: 'Veritus Tech: infraestrutura de TI e desenvolvimento web',
  description:
    'Empresa de tecnologia especializada em infraestrutura de TI, suporte técnico e desenvolvimento web para pequenas e médias empresas. Estruturamos redes e servidores, mantemos ambientes estáveis e seguros e criamos sites, e-commerces e landing pages de alta conversão.',
  services: [
    'Infraestrutura de TI',
    'Configuração de servidores',
    'Suporte técnico remoto e presencial',
    'Segurança da informação',
    'Consultoria em TI',
    'Desenvolvimento web',
  ],
  region: 'São Paulo e região',
  coverage: 'Atendimento remoto para todo o Brasil e presencial em São Paulo e região.',
};

/* Menu do topo (desktop) e menu mobile. Os ids são os das seções. */
export const nav = [
  { label: 'Quem somos', href: '#quem-somos' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const hero = {
  title: 'Soluções reais,',
  titleAccent: 'resultados verdadeiros',
  description:
    'A Veritus Tech estrutura, configura e mantém a infraestrutura de TI da sua empresa. Sem excessos e sem promessas irreais, só o que garante estabilidade, segurança e desempenho no dia a dia.',
  ctaPrimary: 'Falar com um especialista',
  ctaSecondary: 'Ver soluções',
  reassurance: 'Diagnóstico inicial sem custo: você entende o cenário antes de decidir.',
  trust: ['Atendimento remoto e presencial', 'Suporte 24/7', 'Soluções sob medida'],
  image: { src: '/img/rack.webp', width: 647, height: 1455, alt: 'Rack de rede com patch panel, switch e servidores' },
};

/* Porta de entrada das soluções: o visitante escolhe pelo problema.
   Cada item de `solutions.items` traz o próprio problema em `door`. */
export const solutions = {
  title: 'O que está travando a sua empresa?',
  lead: 'Escolha uma porta. Cada uma leva a uma solução, e todas fazem parte da mesma estrutura.',
  problemLabel: 'O problema',
  solutionLabel: 'Como resolvemos',
  /* `topic` completa a mensagem do WhatsApp: "gostaria de falar sobre ...".
     `layout` e as imagens são tratados em sections/Solutions.jsx. */
  items: [
    {
      id: 'ambientes',
      door: 'A rede cai ou engasga',
      short: 'Ambientes corporativos',
      name: 'Estruturação de ambientes corporativos',
      title: 'A empresa cresceu. A rede ficou para trás.',
      problem:
        'Cabo improvisado, Wi-Fi instável e estação sem padrão. Cada contratação nova vira mais retrabalho.',
      solution:
        'Redes, estações e servidores organizados em um só desenho, da instalação ao acompanhamento.',
      benefits: [
        'Estrutura pronta para crescer sem retrabalho',
        'O que já funciona é aproveitado',
        'Implantação e manutenção sempre em ordem',
      ],
      cta: 'Organizar minha rede',
      topic: 'a rede e o ambiente da minha empresa',
      image: { src: '/img/rede.webp', width: 1348, height: 951, alt: 'Maquete de escritório com estações de trabalho, sala de reunião e sala técnica' },
    },
    {
      id: 'servidores',
      door: 'O servidor trava e tudo para',
      short: 'Servidores',
      name: 'Configuração de servidores',
      title: 'Servidor não pode ser surpresa.',
      problem: 'Quando o servidor trava, sistema, arquivos e atendimento param juntos.',
      solution:
        'Ambientes preparados para rodar de forma estável, segura e previsível, em nuvem ou on-premise.',
      benefits: [
        'Operação previsível no dia a dia',
        'Nuvem ou on-premise, conforme o seu cenário',
        'Virtualização com Linux e Docker',
      ],
      cta: 'Falar sobre meu servidor',
      topic: 'o servidor da minha empresa',
      image: { src: '/img/servidor.webp', width: 959, height: 976, alt: 'Servidor em vista explodida: tampa, discos, ventoinhas, placa e chassi' },
    },
    {
      id: 'seguranca',
      door: 'Tenho medo de perder dados',
      short: 'Segurança e estabilidade',
      name: 'Segurança e estabilidade',
      title: 'Proteção antes do susto.',
      problem: 'Dado exposto ou sistema fora do ar custa tempo, dinheiro e a confiança do seu cliente.',
      solution:
        'Proteção da informação e continuidade entram como critério de projeto, não como item extra no fim.',
      benefits: ['Dados e operação protegidos por padrão', 'Continuidade pensada desde o desenho'],
      cta: 'Proteger minha operação',
      topic: 'a segurança da minha operação',
      image: { src: '/img/cofre.webp', width: 943, height: 700, alt: 'Cofre aberto com módulos de servidor protegidos dentro' },
    },
    {
      id: 'suporte',
      door: 'Ninguém responde quando preciso',
      short: 'Suporte contínuo',
      name: 'Suporte contínuo, remoto e presencial',
      title: 'Perto, mesmo à distância.',
      problem:
        'Chamado parado é equipe parada. E o fornecedor que some depois da entrega deixa o problema com você.',
      solution: 'Suporte 24 horas, 7 dias por semana, para evitar a parada antes que ela aconteça.',
      modes: [
        {
          title: 'Remoto',
          text: 'Muita coisa se resolve à distância, em todo o Brasil.',
          image: { src: '/img/laptop.webp', width: 957, height: 743, alt: 'Notebook com headset de atendimento' },
        },
        {
          title: 'Presencial',
          text: 'Quando o ambiente exige verificação no local, a visita faz parte do processo. São Paulo e região.',
          image: { src: '/img/maleta.webp', width: 910, height: 952, alt: 'Maleta técnica aberta com testador de fibra e ferramentas' },
        },
      ],
      cta: 'Pedir atendimento',
      topic: 'suporte para a minha empresa',
    },
    {
      id: 'consultoria',
      door: 'Não sei o que vale comprar',
      short: 'Consultoria',
      name: 'Consultoria e soluções sob medida',
      title: 'Antes de comprar, entenda.',
      problem: 'Comprar equipamento ou fechar pacote sem diagnóstico é pagar pelo que você não precisa.',
      solution:
        'Análise técnica independente do seu cenário real. Nada de pacote fechado: você decide com base no que faz sentido.',
      benefits: [
        'Diagnóstico inicial sem custo',
        'Escopo acordado antes da execução',
        'O que já funciona é aproveitado',
      ],
      cta: 'Pedir um diagnóstico',
      topic: 'um diagnóstico da minha estrutura',
      image: { src: '/img/bandeja.webp', width: 1402, height: 884, alt: 'Bandeja com encaixe sob medida para cada equipamento de rede' },
    },
    {
      id: 'web',
      door: 'Meu site não traz contato',
      short: 'Desenvolvimento web',
      name: 'Desenvolvimento web',
      title: 'Um site que trabalha por você.',
      problem: 'Site lento, que não aparece na busca e não leva a contato é custo, não canal de venda.',
      solution: 'Construímos para carregar rápido, aparecer na busca e transformar visita em contato.',
      benefits: ['Sites institucionais', 'E-commerce', 'Landing pages de alta conversão'],
      cta: 'Criar meu site',
      topic: 'a criação de um site',
      stack: [
        { name: 'React', logo: 'react' },
        { name: 'Node.js', logo: 'node' },
        { name: 'Express', logo: 'express' },
        { name: 'MongoDB', logo: 'mongodb' },
        { name: 'Python', logo: 'python' },
      ],
    },
    {
      id: 'treinamento',
      door: 'A equipe não usa direito',
      short: 'Treinamento',
      name: 'Treinamento para equipe',
      title: 'Tecnologia boa é a que o time usa.',
      problem: 'Ferramenta mal usada vira chamado. Chamado repetido vira tempo perdido.',
      solution: 'Seu time usando bem o ambiente e abrindo menos chamados.',
      solutionLabel: 'O que você ganha',
      cta: 'Treinar minha equipe',
      topic: 'treinamento para a minha equipe',
      image: { src: '/img/mesa.webp', width: 1099, height: 852, alt: 'Mesa de treinamento com quatro notebooks' },
    },
  ],
};

/* Os cinco valores, na ordem das camadas de um cabo de fibra: do núcleo para
   fora. `layer` nomeia a camada desenhada em sections/Values.jsx. */
export const values = {
  title: 'Os cinco valores que sustentam cada entrega',
  lead: 'Uma fibra só leva luz porque cada camada faz a sua parte. É assim que a gente decide, prioriza e responde, inclusive quando algo dá errado.',
  items: [
    {
      layer: 'Núcleo',
      title: 'Transparência',
      description:
        'Você sabe o que está sendo feito, quando e por quê. Sem letra miúda e sem surpresa na fatura.',
    },
    {
      layer: 'Casca',
      title: 'Segurança',
      description: 'Cada decisão pensa primeiro em não te deixar exposto.',
    },
    {
      layer: 'Revestimento',
      title: 'Excelência',
      description: 'O trabalho só termina quando funciona de verdade no seu dia a dia.',
    },
    {
      layer: 'Fios de sustentação',
      title: 'Compromisso',
      description: 'A gente não some depois da entrega. Suporte contínuo enquanto você cresce.',
    },
    {
      layer: 'Capa',
      title: 'Inovação',
      description: 'A ferramenta certa para o problema real, não o modismo da vez.',
    },
  ],
};

export const process = {
  title: 'Do primeiro contato ao suporte contínuo',
  lead: 'Cada etapa é acordada antes de acontecer.',
  steps: [
    { title: 'Diagnóstico', text: 'Sem custo. Entendemos a estrutura que você já tem.' },
    { title: 'Visita ao local', text: 'Quando o ambiente pede, verificamos de perto.' },
    { title: 'Planejamento', text: 'O escopo é acordado antes de começar.' },
    { title: 'Implementação', text: 'Colocamos o desenho em prática.' },
    { title: 'Monitoramento', text: 'O acompanhamento continua depois da entrega.' },
  ],
};

export const about = {
  title: 'Uma parceira de TI, não só um suporte técnico',
  statement:
    'A Veritus Tech existe para uma coisa: manter a estrutura tecnológica da sua empresa funcionando, sem drama e sem excesso.',
  text: 'O que muda é a forma de conduzir: diagnóstico antes de proposta, escopo acordado antes da execução e clareza em cada etapa.',
  audience: {
    title: 'Para quem depende da TI funcionando',
    items: [
      'Pequenas e médias empresas',
      'Escritórios corporativos',
      'Profissionais autônomos',
      'Negócios que dependem de infraestrutura de TI confiável',
    ],
  },
  pillars: [
    {
      label: 'Missão',
      text: 'Prover soluções tecnológicas eficientes que garantam desempenho, segurança e continuidade para nossos clientes.',
    },
    {
      label: 'Visão',
      text: 'Ser referência em serviços de infraestrutura de TI, reconhecida pela qualidade, confiança e inovação.',
    },
  ],
  founder: {
    role: 'Fundador da Veritus Tech',
    name: 'Matheus Peralta',
    /* A foto fica em public/fundador.jpg. Enquanto o arquivo não existir,
       o quadro mostra uma silhueta de fallback em vez de imagem quebrada. */
    photo: '/fundador.jpg',
    photoAlt: 'Matheus Peralta, fundador da Veritus Tech',
    /* A foto é um plano inteiro: sem aproximar, o rosto fica pequeno demais
       para um cartão de fundador. Estes dois valores fazem o recorte.
       photoFocus é onde o rosto está NA FOTO (x y, a partir do topo-esquerda);
       photoZoom é o quanto aproximar. Ao trocar a foto, ajuste os dois.
       Zoom acima de 2 começa a borrar, porque o arquivo tem 400px de lado. */
    photoFocus: '47% 20%',
    photoZoom: 1.6,
    more: 'Conheça a trajetória',
    bio: [
      'Minha especialidade é o desenvolvimento backend: aplicações escaláveis, seguras e de alta performance. Atuo também no frontend, com a stack MERN (MongoDB, Express.js, React e Node.js) e Python, sempre aplicando boas práticas de arquitetura, qualidade de código e engenharia de software. No lado da infraestrutura, administro servidores, virtualizo ambientes e implemento projetos em nuvem e on-premise, o que me permite enxergar todo o ciclo de vida de uma solução: da arquitetura à implantação e operação.',
      'Como fundador, meu compromisso é claro: entregar soluções confiáveis e preparadas para crescer junto com o negócio dos meus clientes. Cada projeto é uma oportunidade de transformar ideias em resultados concretos.',
    ],
    infra: ['Docker', 'Linux', 'Nuvem', 'On-premise', 'APIs REST', 'Bancos SQL'],
  },
};

export const faq = {
  title: 'Antes de falar com a gente',
  lead: 'Respostas rápidas para o que costuma ser perguntado no primeiro contato.',
  items: [
    {
      question: 'Vocês atendem empresas de qual porte?',
      answer:
        'Pequenas e médias empresas, escritórios corporativos e profissionais autônomos. Qualquer negócio que dependa de uma infraestrutura de TI confiável para funcionar no dia a dia.',
    },
    {
      question: 'O atendimento é remoto ou presencial?',
      answer:
        'Os dois. O canal é escolhido pelo que resolve mais rápido: muita coisa se resolve remotamente, e quando o ambiente exige verificação no local, a visita faz parte do processo.',
    },
    {
      question: 'Como começa um projeto?',
      answer:
        'Pelo primeiro contato, com um diagnóstico sem custo da estrutura que você já tem. A partir daí vêm a visita ao local, o planejamento com escopo acordado, a implementação e o monitoramento contínuo.',
    },
    {
      question: 'Preciso trocar toda a minha estrutura?',
      answer:
        'Não. A análise parte do cenário real: o que já funciona é aproveitado, e o desenho da solução prioriza o que de fato trava o dia a dia da empresa.',
    },
    {
      question: 'E depois que a implementação termina?',
      answer:
        'Fica o suporte contínuo, 24 horas por dia, 7 dias por semana. O acompanhamento permanente existe justamente para evitar a parada antes que ela aconteça.',
    },
  ],
};

export const contact = {
  title: 'Conte o que está travando na sua estrutura',
  lead: 'O diagnóstico inicial é sem custo. A gente entende o seu ambiente e diz com honestidade o que faz sentido.',
  form: {
    needs: {
      label: 'O que você precisa?',
      options: ['Rede e ambiente', 'Servidores', 'Segurança', 'Suporte', 'Consultoria', 'Site', 'Treinamento', 'Ainda não sei'],
    },
    mode: { label: 'Como prefere ser atendido?', options: ['Remoto', 'Presencial', 'Tanto faz'] },
    details: { label: 'Conte em poucas palavras (opcional)', placeholder: 'Ex.: o servidor trava toda segunda de manhã' },
    cta: 'Enviar pelo WhatsApp',
    note: 'Abre o WhatsApp com a mensagem pronta. Você revisa antes de enviar.',
  },
};
