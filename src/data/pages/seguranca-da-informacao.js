export default {
  path: '/seguranca-da-informacao',
  updated: '2026-12-30',
  service: 'Segurança da informação para empresas',
  crumb: 'Segurança da informação',
  title: 'Segurança da Informação para Empresas | Veritus Tech',
  description:
    'Proteção de dados e continuidade para pequenas e médias empresas: o que resolver primeiro, sem exagero e sem pacote fechado. Diagnóstico inicial sem custo.',
  h1: 'Segurança da informação para pequenas e médias empresas',
  lead: 'Dado exposto ou sistema fora do ar custa tempo, dinheiro e a confiança do seu cliente. Aqui a proteção entra no projeto desde o desenho, não como item extra no fim.',
  image: { src: '/img/cofre-protecao-de-dados.webp', width: 943, height: 700, alt: 'Cofre aberto com módulos de servidor protegidos dentro, representando a proteção de dados da empresa' },
  cta: 'Proteger minha operação',
  topic: 'a segurança da informação da minha empresa',
  need: 'Segurança',
  sections: [
    {
      title: 'Os três pilares, sem complicar',
      body: [
        'Segurança da informação costuma ser explicada por três palavras. Pense em um arquivo de prontuários de uma clínica:',
        {
          list: [
            '**Confidencialidade:** só quem deve ler consegue ler. O arquivo tem chave.',
            '**Integridade:** ninguém altera sem deixar rastro. A ficha não muda sozinha.',
            '**Disponibilidade:** o arquivo abre quando o médico precisa. Uma chave perdida é tão grave quanto uma porta aberta.',
          ],
        },
        'Muita empresa cuida só do primeiro e descobre o terceiro no dia em que um computador criptografado por um golpe leva junto três anos de arquivos.',
      ],
    },
    {
      title: 'O que resolver primeiro em uma empresa pequena',
      body: [
        'Orçamento curto pede ordem. Esta lista vai do que mais evita prejuízo por real investido para o que pode esperar.',
        {
          steps: [
            ['Backup que volta', 'Três cópias dos dados, em dois tipos de mídia, uma delas fora do escritório. E um teste de restauração de verdade.'],
            ['Verificação em duas etapas', 'No e-mail, no banco e nos sistemas. Senha vazada deixa de ser porta aberta.'],
            ['Um acesso por pessoa', 'Nada de usuário "financeiro" com a senha no papel. Quem sai da empresa perde o acesso no mesmo dia.'],
            ['Atualizações em dia', 'Grande parte dos ataques usa falhas que já tinham correção disponível.'],
            ['Rede separada', 'Visitantes de um lado, arquivos da empresa do outro.'],
            ['Equipe avisada', 'O golpe mais comum chega por e-mail ou mensagem e pede pressa. Reconhecer isso vale mais do que muito software.'],
          ],
        },
      ],
    },
    {
      title: 'Segurança de rede: menos portas, mais controle',
      body: [
        'Cada serviço exposto na internet é uma porta para a rua. Câmera, acesso remoto, sistema de gestão: quantas a sua empresa tem abertas? A maioria dos donos não sabe responder, e é normal, porque quem instalou não contou.',
        'O caminho é direto: levantar o que está exposto, fechar o que não precisa estar, proteger o que precisa e registrar quem entra. Esse trabalho anda junto com a [infraestrutura de rede](/infraestrutura-de-ti) e com a [manutenção dos servidores](/manutencao-de-servidores).',
      ],
    },
    {
      title: 'E a LGPD?',
      body: [
        'A Lei Geral de Proteção de Dados vale para empresas de qualquer porte que tratem dados pessoais, inclusive uma planilha de clientes. O artigo 46 pede medidas de segurança técnicas e administrativas para proteger esses dados.',
        'A parte técnica, como controle de acesso, backup e registro, é assunto de TI. A parte jurídica, como contratos e bases legais, é assunto de advogado. Desconfie de quem promete resolver a lei inteira com a instalação de um programa. O texto oficial está no [site do Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).',
      ],
    },
  ],
  faq: [
    { question: 'Empresa pequena é mesmo alvo de ataque?', answer: 'Sim. Boa parte dos ataques é automática: programas varrem a internet atrás de portas abertas e senhas fracas, sem escolher o tamanho da empresa.' },
    { question: 'Antivírus é suficiente?', answer: 'Não. Ele é uma das camadas. Sem backup testado, acesso individual e atualizações, um único clique errado ainda consegue parar a empresa.' },
    { question: 'Guardar tudo na nuvem já é um backup?', answer: 'Não por si só. Se um arquivo sincronizado for apagado ou criptografado, a mudança pode ser copiada para a nuvem também. Backup é uma cópia separada, com histórico, que dá para restaurar.' },
    { question: 'Como começa o trabalho de segurança?', answer: 'Por um diagnóstico inicial sem custo da estrutura que você já tem. Com ele, o que precisa ser feito é priorizado e o escopo é acordado antes da execução.' },
  ],
  related: ['/infraestrutura-de-ti', '/manutencao-de-servidores', '/consultoria-de-ti'],
};
