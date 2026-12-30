export default {
  path: '/site-nao-aparece-no-google',
  type: 'guide',
  published: '2026-12-30',
  updated: '2026-12-30',
  crumb: 'Site não aparece no Google',
  title: 'Meu Site Não Aparece no Google: O Que Fazer | Veritus Tech',
  description:
    'Descubra em cinco minutos se o seu site está fora do Google ou só mal posicionado, e siga a ordem certa para resolver cada caso, com ferramentas gratuitas.',
  h1: 'Meu site não aparece no Google: o que verificar, na ordem certa',
  lead: 'Existem dois problemas com o mesmo sintoma: o site que o Google não conhece e o site que ele conhece, mas não mostra. O conserto de um não serve para o outro.',
  image: { src: '/img/mesa-de-treinamento-notebooks.webp', width: 1099, height: 852, alt: 'Mesa com notebooks abertos usada em reunião de diagnóstico de site' },
  cta: 'Pedir ajuda com meu site',
  topic: 'o meu site, que não aparece no Google',
  need: 'Site',
  sections: [
    {
      title: 'O teste de um minuto',
      body: [
        'Abra o Google e pesquise `site:seudominio.com.br`, trocando pelo seu endereço e sem espaço depois dos dois pontos.',
        {
          list: [
            '**Não apareceu nada:** o Google provavelmente não tem o seu site no índice. É como um livro que não entrou no catálogo da biblioteca. Vá para o caso 1.',
            '**Apareceram as suas páginas:** você está no catálogo, só que na última prateleira. Vá para o caso 2.',
          ],
        },
        'Esse comando dá uma boa pista, não um inventário exato. A resposta oficial vem do Google Search Console, gratuito, na ferramenta de inspeção de URL.',
      ],
    },
    {
      title: 'Caso 1: o Google não conhece o seu site',
      body: [
        {
          steps: [
            ['O site é novo?', 'A descoberta pode levar de alguns dias a algumas semanas. Cadastre o site no [Search Console](https://search.google.com/search-console) e envie o sitemap para encurtar o caminho.'],
            ['Existe uma placa de "não entre"?', 'Procure `noindex` no código da página. É comum ficar ligado por engano quando o site sai do ambiente de testes. No WordPress, é a opção de evitar que mecanismos de busca indexem o site.'],
            ['O robots.txt está bloqueando?', 'Abra seudominio.com.br/robots.txt. Se houver "Disallow: /" para todos, você fechou a porta da frente.'],
            ['O conteúdo existe sem JavaScript?', 'Alguns sites entregam uma página vazia e montam tudo depois. O Google até consegue ler, mas demora mais e pode falhar. A inspeção de URL mostra o que ele enxergou.'],
            ['Alguém aponta para você?', 'Um site sem nenhum link de fora é uma loja em rua sem placa. O perfil da empresa no Google, as redes sociais e os parceiros já ajudam.'],
          ],
        },
      ],
    },
    {
      title: 'Caso 2: o Google conhece, mas não mostra',
      body: [
        'Aqui o trabalho é de relevância, e ele é mais lento. As causas que mais aparecem:',
        {
          list: [
            '**Uma página para tudo.** Cinco serviços resumidos na página inicial competem com concorrentes que têm uma página completa para cada um.',
            '**Falta a palavra que o cliente usa.** Você escreve "soluções integradas de tecnologia". Ele digita "suporte de TI para empresas".',
            '**Títulos iguais.** Se todas as páginas se chamam "Início", o Google não sabe qual mostrar.',
            '**Site lento no celular.** Teste no [PageSpeed Insights](https://pagespeed.web.dev/). As metas do Google são: conteúdo principal em até 2,5 segundos, resposta ao toque em até 200 milissegundos e quase nenhum elemento pulando de lugar.',
            '**Negócio local sem perfil no Google.** Em buscas de serviço na região, o mapa aparece antes dos sites. Quem não tem o Perfil da Empresa fica de fora dele.',
          ],
        },
      ],
    },
    {
      title: 'O que não fazer',
      body: [
        {
          list: [
            'Pagar por "primeira página garantida". Ninguém controla o resultado, e o próprio Google avisa isso.',
            'Comprar pacotes de links. A prática viola as regras da busca e pode derrubar o site.',
            'Repetir a palavra-chave em todas as frases. Afasta quem lê, e quem lê é quem compra.',
            'Refazer o site inteiro antes de olhar o Search Console. Pode ser só um `noindex`.',
          ],
        },
      ],
    },
    {
      title: 'Quanto tempo leva',
      body: [
        'Um bloqueio removido costuma dar resultado em dias. Conteúdo novo leva semanas para ser avaliado. Subir em buscas disputadas é trabalho de meses, e depende também do que os concorrentes fazem.',
        'Se o diagnóstico apontar que o problema é a construção do site, veja como trabalhamos o [desenvolvimento de sites para empresas](/desenvolvimento-de-sites).',
      ],
    },
  ],
  faq: [
    { question: 'Anunciar no Google faz o site subir na busca normal?', answer: 'Não. Anúncio e resultado orgânico são sistemas separados. O anúncio traz visita enquanto você paga e não muda a posição da sua página.' },
    { question: 'Preciso pagar para aparecer no Google?', answer: 'Não. A indexação é gratuita, assim como o Search Console e o Perfil da Empresa. O que pode ter custo é o trabalho técnico e de conteúdo.' },
    { question: 'Meu site aparecia e sumiu. O que houve?', answer: 'As causas mais comuns são uma troca de site sem redirecionar os endereços antigos, um noindex ligado por engano, uma invasão ou uma atualização da busca. O Search Console mostra em que dia a queda começou, e esse dia costuma revelar o motivo.' },
  ],
  related: ['/desenvolvimento-de-sites', '/manutencao-de-servidores', '/consultoria-de-ti'],
};
