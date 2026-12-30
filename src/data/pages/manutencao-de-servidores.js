export default {
  path: '/manutencao-de-servidores',
  updated: '2026-12-30',
  service: 'Configuração e manutenção de servidores',
  crumb: 'Servidores',
  title: 'Manutenção de Servidores e Configuração | Veritus Tech',
  description:
    'Configuração, manutenção e virtualização de servidores com Linux e Docker, em nuvem ou no local. Veja a rotina preventiva e peça um diagnóstico sem custo.',
  h1: 'Configuração e manutenção de servidores',
  lead: 'Servidor bom é o que ninguém lembra que existe. Preparamos o ambiente para rodar de forma estável e previsível, em nuvem ou no seu escritório.',
  image: { src: '/img/servidor-vista-explodida.webp', width: 959, height: 976, alt: 'Servidor em vista explodida: tampa, discos, ventoinhas, placa com processadores e chassi' },
  cta: 'Falar sobre meu servidor',
  topic: 'o servidor da minha empresa',
  need: 'Servidores',
  sections: [
    {
      title: 'Servidor lento ou travando: por onde começar',
      body: [
        'Antes de pensar em trocar a máquina, vale descobrir qual recurso acabou. Lentidão quase sempre tem um culpado principal, e cada um deixa uma pista diferente.',
        {
          table: {
            head: ['O que você percebe', 'Suspeito mais comum', 'Primeira verificação'],
            rows: [
              ['Fica lento aos poucos, ao longo de semanas', 'Disco enchendo ou banco de dados sem manutenção', 'Espaço livre e tamanho dos registros'],
              ['Trava sempre no mesmo horário', 'Tarefa agendada: backup, relatório, antivírus', 'O que está programado para aquela hora'],
              ['Lento para todos de uma vez', 'Memória esgotada ou rede saturada', 'Uso de memória e tráfego'],
              ['Reinicia sozinho', 'Temperatura, fonte ou falta de energia', 'Registros do sistema e nobreak'],
              ['Lento só para quem está de fora', 'Conexão, não o servidor', 'Link de internet e acesso remoto'],
            ],
          },
        },
        'Reiniciar resolve o sintoma e apaga a pista. Se puder, anote o horário e o que estava rodando antes de desligar.',
      ],
    },
    {
      title: 'O que uma manutenção preventiva precisa cobrir',
      body: [
        'Manutenção preventiva de servidor é uma rotina, não uma visita. Uma referência saudável para empresas de pequeno e médio porte:',
        {
          steps: [
            ['Todo dia, de forma automática', 'Backup executado, espaço em disco, serviços no ar. A máquina avisa, ninguém precisa lembrar.'],
            ['Toda semana', 'Leitura dos registros de erro e das tentativas de acesso estranhas.'],
            ['Todo mês', 'Atualizações de segurança, aplicadas em horário combinado e com caminho de volta.'],
            ['A cada trimestre', 'Teste de restauração do backup. Backup que nunca foi restaurado é só uma esperança.'],
            ['Uma vez por ano', 'Revisão de capacidade: o servidor aguenta o próximo ano da empresa?'],
          ],
        },
      ],
    },
    {
      title: 'Nuvem, servidor local e virtualização',
      body: [
        'Trabalhamos com os dois cenários, em nuvem e no local (on-premise), porque a resposta certa muda de empresa para empresa. O que quase sempre vale a pena é **virtualizar**: dividir uma máquina física em ambientes separados.',
        'É a diferença entre um galpão aberto e um prédio com salas. Se o sistema financeiro e o site moram no mesmo galpão, um incêndio atinge os dois. Em salas separadas, você reforma uma sem fechar a outra. Fazemos isso com Linux e Docker.',
        'Ainda decidindo onde o seu servidor deve morar? Leia [servidor para empresa: local, nuvem ou híbrido](/servidor-local-ou-nuvem).',
      ],
    },
    {
      title: 'Quanto tempo parado cabe no seu negócio',
      body: [
        'Fornecedores falam em porcentagem de disponibilidade, e as casas decimais parecem detalhe. Em horas de um ano inteiro, deixam de parecer:',
        {
          table: {
            head: ['Disponibilidade', 'Tempo parado por ano'],
            rows: [
              ['99%', 'Cerca de 3 dias e 15 horas'],
              ['99,9%', 'Cerca de 8 horas e 45 minutos'],
              ['99,99%', 'Cerca de 53 minutos'],
            ],
          },
        },
        'Cada nove a mais custa caro. O nosso trabalho é achar o ponto em que o investimento combina com o prejuízo que uma parada realmente causaria a você, e não vender o número maior.',
      ],
    },
  ],
  faq: [
    { question: 'Vocês configuram servidor Linux?', answer: 'Sim. A Veritus Tech administra servidores Linux e virtualiza ambientes com Docker, tanto em nuvem quanto no local.' },
    { question: 'Meu servidor é antigo. Preciso comprar outro?', answer: 'Nem sempre. Às vezes a lentidão vem de disco cheio, de uma tarefa mal agendada ou de falta de memória. O diagnóstico inicial, sem custo, separa o que é ajuste do que é fim de vida do equipamento.' },
    { question: 'O servidor pode ser atendido à distância?', answer: 'Boa parte, sim: configuração, atualização, monitoramento e recuperação de serviços. Troca de peça, cabeamento e energia pedem visita, feita em São Paulo e região.' },
    { question: 'O que acontece se o servidor cair de madrugada?', answer: 'O suporte contínuo funciona 24 horas por dia, 7 dias por semana. O monitoramento existe para perceber o problema antes de a sua equipe chegar.' },
  ],
  related: ['/servidor-local-ou-nuvem', '/seguranca-da-informacao', '/suporte-de-ti'],
};
