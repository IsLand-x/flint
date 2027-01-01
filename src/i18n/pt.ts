import type { Dictionary } from './types';

export const pt: Dictionary = {
  nav: {
    home: 'Visão geral',
    comparison: 'Comparação',
    benchmarks: 'Desempenho',
    download: 'Transferir',
    github: 'GitHub',
    languageLabel: 'Idioma',
  },
  home: {
    metaTitle: 'Flint — Lançador de aplicações e Quick Look nativo para Windows 11 (Rust + GPUI)',
    metaDescription:
      'Lançador nativo para Windows em Rust + GPUI com pré-visualização Quick Look (Espaço), Ações Universais (Win+Alt+\\), marcadores de 10 navegadores, pesquisa NTFS UFFS e histórico da área de transferência. <30 ms, <30 MB RAM, 100% local e sem telemetria.',
    eyebrow: 'Windows 10 e 11 · Rust + GPUI · 100% Local',
    h1: 'O lançador nativo para Windows com Quick Look integrado.',
    subtitle:
      'Desperta em <30 ms com menos de 30 MB de RAM: prima Espaço no Explorador de Ficheiros ou no ambiente de trabalho para pré-visualizar ficheiros instantaneamente sem esperar por aplicações pesadas, e use Win + Alt + \\ sobre qualquer texto ou ficheiro selecionado — 100% local, sem conta na nuvem.',
    primaryCta: 'Obter na Microsoft Store',
    secondaryCta: 'Comparar alternativas',
    installNote: 'Gratuito · Atualizações automáticas via Microsoft Store · Windows 10 e 11 (x64) · Sem telemetria',
    demoQuery: 'relatorio',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Resultados instantâneos · Frecency e Quick Look',
    demoItems: [
      { icon: 'QL', name: 'relatorio-trimestral.pdf', sub: 'UFFS · Prima Espaço para pré-visualização WinRT Quick Look imediata', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Marcadores Vivaldi, Firefox e Edge · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Histórico da área de transferência (Texto e capturas)', sub: 'Win + Alt + C · Painel duplo, ignora gestores de palavras-passe', badge: 'Alt+3' },
      { icon: '=', name: '= (240 * 1,23) / 12', sub: 'Calculadora em linha · 24.6 · Enter para copiar o resultado', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Abrir',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Ações',
    statsTitle: 'Concebido para resposta abaixo de um fotograma',
    stats: [
      { value: '< 30 ms', label: 'Ativação por atalho', detail: 'Janela GPU DirectX 11 residente' },
      { value: '< 16 ms', label: 'Tecla até ao ecrã', detail: 'Arquitetura assíncrona dedicada' },
      { value: '< 30 MB', label: 'Memória em repouso', detail: 'Sem Electron, sem WebView, sem .NET' },
      { value: '100%', label: '100% Local', detail: 'Sem conta, sem telemetria, portátil' },
    ],
    featuresTitle: 'Toda a fluidez do macOS de que os utilizadores avançados de Windows sentem falta — em código nativo',
    featuresSubtitle:
      'Um único binário compilado em Rust que substitui lançador, pré-visualização Quick Look, Ações Universais, histórico da área de transferência e pesquisa de marcadores.',
    bento: {
      quicklook: {
        tag: 'Quick Look integrado · Espaço',
        title: 'Prima Espaço no Explorador de Ficheiros ou no ambiente de trabalho — evite 3–5 s de arranque',
        description:
          'Deixe de esperar que o Acrobat, Excel, Word, Premiere, utilitários ZIP ou um IDE arranquem apenas para confirmar um ficheiro. Prima Espaço para pré-visualizar de imediato PDF (WinRT), Excel/CSV, Word e PowerPoint, código com realce de sintaxe (syntect), Markdown, imagens, áudio/vídeo, ficheiros comprimidos, pastas e atalhos .lnk — e percorra os ficheiros com ↑ / ↓ enquanto a pré-visualização permanece aberta.',
      },
      bookmarks: {
        tag: '10 navegadores + Memória inteligente de URLs',
        title: 'Marcadores unificados e histórico temporário de URLs',
        description:
          'Pesquise marcadores no Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia e Yandex. Os domínios introduzidos e endereços localhost são memorizados temporariamente com expiração automática configurável.',
      },
      files: {
        tag: 'UFFS NTFS MFT + Índice local integrado',
        title: 'Pesquisa instantânea no disco e navegação interativa ~ / \\',
        description:
          'Combina o UFFS (motor NTFS MFT open-source em Rust) com o indexador local de pastas do Flint sem configuração e navegação rápida por caminhos ~ e \\ — pesquisa em todo o disco em menos de um milissegundo sem instalar ferramentas externas.',
      },
      clipboard: {
        tag: 'Área de transferência em painel duplo',
        title: 'Histórico de texto e capturas de ecrã',
        description:
          'Prima Win + Alt + C para consultar textos e capturas de ecrã copiados localmente, excluir automaticamente gestores de palavras-passe e colar diretamente com Enter.',
      },
      buffer: {
        tag: 'Fluxo em lote estilo Alfred',
        title: 'Buffer de ficheiros e ações rápidas no lançador',
        description:
          'Agrupe vários ficheiros de diferentes pastas com Alt + ↑ e prima → para os abrir em conjunto, revelar no Explorador de Ficheiros, abrir um terminal, copiar caminhos ou executar como administrador.',
      },
      snippetsCalc: {
        tag: 'Snippets, Calculadora e Sistema',
        title: 'Modelos dinâmicos, cálculo em linha e controlo do sistema',
        description:
          'Expanda {date}, {time} e {clipboard} com ;snip, calcule matemática científica, hex/binário e expressões com vírgula decimal em linha, ou acione suspensão, reinício e encerramento agendado.',
      },
      universalActions: {
        tag: 'Atalho global de seleção · Win + Alt + \\',
        title: 'Ações Universais globais sobre texto e ficheiros selecionados',
        description:
          'Selecione qualquer texto no navegador, editor ou chat — ou escolha um ficheiro no ambiente de trabalho ou no Explorador de Ficheiros — e prima Win + Alt + \\ para agir de imediato: pesquisar no Ecosia, Qwant, Startpage, DuckDuckGo, Google, GitHub ou Wikipédia, abrir URLs ou caminhos locais, avaliar expressões matemáticas, abrir a pré-visualização Quick Look, iniciar um terminal nessa pasta ou copiar o resultado sem copiar e colar de um lado para o outro.',
      },
    },
    shortcutsTitle: 'Um mapa de atalhos coerente em todo o Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Mostrar ou ocultar o Flint em qualquer lugar' },
      { keys: ['Space'], action: 'Pré-visualização Quick Look no Explorador ou ambiente de trabalho (↑ / ↓ muda de ficheiro)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Ações Universais sobre texto ou ficheiro selecionado a partir de qualquer aplicação' },
      { keys: ['Win', 'Alt', 'C'], action: 'Abrir o histórico da área de transferência e capturas em painel duplo' },
      { keys: ['Tab', '→'], action: 'Abrir Ações Universais no Flint ou completar caminho' },
      { keys: ['Alt', '↑'], action: 'Adicionar ficheiros ao Buffer para ações em lote' },
      { keys: [';snip'], action: 'Expandir snippets dinâmicos ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Abrir qualquer resultado visível de imediato' },
    ],
    privacyTitle: 'Sem contas. Sem telemetria. Totalmente portátil e compatível com o RGPD.',
    privacyBody:
      'O seu lançador acede às suas aplicações, ficheiros, marcadores e área de transferência. O Flint mantém 100% da sua configuração, histórico e ordenação Frecency estritamente no seu computador, incluindo motores de pesquisa europeus focados na privacidade (Ecosia, Qwant, Startpage e DuckDuckGo).',
    privacyBullets: [
      'Sem conta na nuvem, sem início de sessão obrigatório nem subscrição mensal',
      'Instala em %LOCALAPPDATA%\\Programs\\Flint sem privilégios de administrador',
      'Edição ZIP portátil autónoma + SHA256SUMS.txt em cada lançamento',
      'Exclusão automática de janelas de gestores de palavras-passe na área de transferência',
    ],
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Em que é que o Flint difere do PowerToys Run / Command Palette e do Raycast?',
        a: 'O Flint é escrito em Rust puro + GPUI (DirectX 11), mantendo-se abaixo de 30 MB de RAM em repouso e <30 ms de ativação, sem conta na nuvem nem subscrição. Inclui de origem pré-visualização Quick Look com Espaço, Ações Universais globais (Win + Alt + \\), pesquisa de marcadores em 10 navegadores e 11 idiomas de interface nativos (incluindo Português Europeu).',
      },
      {
        q: 'A pré-visualização Quick Look funciona diretamente no Explorador de Ficheiros e no ambiente de trabalho?',
        a: 'Sim. Selecione qualquer ficheiro no Explorador de Ficheiros ou no ambiente de trabalho e prima Espaço para pré-visualizar instantaneamente PDF, Excel/Word/PowerPoint, código com realce de sintaxe, Markdown, imagens, áudio/vídeo, ficheiros ZIP e atalhos .lnk — sem esperar 3–5 segundos pelo arranque de programas pesados, podendo navegar entre ficheiros com ↑ / ↓.',
      },
      {
        q: 'Como é que o Flint pesquisa ficheiros nos meus discos sem programas externos?',
        a: 'O Flint combina o UFFS (motor open-source NTFS MFT em Rust para pesquisa sub-milissegundo em todo o disco) com o seu indexador local de pastas integrado sem configuração e o navegador interativo ~ / \\ — tudo pronto a usar sem instalar utilitários de terceiros.',
      },
      {
        q: 'Preciso de privilégios de administrador para instalar o Flint?',
        a: 'Não. O instalador instala por utilizador em %LOCALAPPDATA%\\Programs\\Flint sem avisos UAC, e cada versão inclui também um ficheiro ZIP portátil.',
      },
    ],
    ctaTitle: 'Rápido, nativo e inteiramente seu.',
    ctaSubtitle: 'Instale o Flint v0.3.0 a partir da Microsoft Store para atualizações automáticas, ou transfira o ZIP portátil autónomo abaixo.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run e Flow Launcher — Comparação',
    metaDescription:
      'Comparação objetiva de lançadores de aplicações para Windows: Flint (Rust + GPUI) face ao Raycast para Windows, PowerToys Command Palette e Flow Launcher.',
    eyebrow: 'Comparação de lançadores Windows',
    h1: 'A ergonomia do Raycast e do Alfred no Windows — nativamente em Rust.',
    subtitle:
      'Compare o Flint v0.3.0 com o PowerToys Run / Command Palette, o Raycast para Windows e o Flow Launcher em consumo de memória, Quick Look com Espaço, Ações Universais Win + Alt + \\, marcadores e privacidade.',
    tableHeaders: {
      criterion: 'Capacidade',
      flint: 'Flint',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Tecnologia',
        flint: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Nativo + Plataforma Cloud',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM em repouso',
        flint: '< 30 MB',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Quick Look integrado (Espaço)',
        flint: 'Sim (15+ formatos, navegação ↑/↓ ao vivo)',
        powertoys: 'Utilitário Peek separado',
        raycast: 'Sem pré-visualização no Explorador',
        flow: 'Através de plugin externo',
      },
      {
        criterion: 'Ações Universais (Texto e Ficheiros)',
        flint: 'Win + Alt + \\ global + Buffer de ficheiros',
        powertoys: 'Sem atalho global de seleção',
        raycast: 'Comandos de texto (sem Buffer)',
        flow: 'Sem atalho global de seleção',
      },
      {
        criterion: 'Marcadores do navegador',
        flint: '10 navegadores + memória de URLs',
        powertoys: 'Via plugin',
        raycast: 'Via extensões',
        flow: 'Básico Edge/Chrome/Firefox',
      },
      {
        criterion: 'Motor de pesquisa de ficheiros',
        flint: 'UFFS (Rust NTFS MFT) + Índice local + ~ / \\',
        powertoys: 'Windows Search / plugin',
        raycast: 'Indexação interna',
        flow: 'Índice do Windows / ferramenta externa',
      },
      {
        criterion: 'Conta, temas e idiomas',
        flint: 'Sem conta · 6 temas · 11 idiomas nativos',
        powertoys: 'Sem conta (Microsoft)',
        raycast: 'Conta / Subscrição Pro',
        flow: 'Sem conta · Open Source',
      },
      {
        criterion: 'ZIP portátil / Sem Admin',
        flint: 'Sim (Instalador + Portátil)',
        powertoys: 'Instalação de sistema',
        raycast: 'Instalador padrão',
        flow: 'Sim',
      },
    ],
    whySwitchTitle: 'Porque é que os utilizadores avançados mudam para o Flint',
    whySwitchCards: [
      {
        title: 'Do PowerToys Command Palette',
        body: 'Elimine animações lentas e consumos acima de 300 MB de RAM. O Flint mantém-se abaixo de 30 MB em DirectX 11 e reúne pré-visualização Quick Look, histórico da área de transferência e Ações Universais Win + Alt + \\.',
      },
      {
        title: 'Do Raycast para Windows',
        body: 'Obtenha Ações Universais Win + Alt + \\ e Buffer de ficheiros ao nível do Alfred mantendo pesquisas, marcadores e área de transferência 100% locais — sem início de sessão, sem subscrição e em ZIP portátil.',
      },
      {
        title: 'Do Flow Launcher',
        body: 'Dê o salto para renderização GPU DirectX 11 a 60/120 Hz, pré-visualização Quick Look com Espaço em 15+ formatos com navegação ↑/↓ e pesquisa NTFS MFT com UFFS pronta a usar.',
      },
    ],
    backHome: '← Voltar à visão geral do Flint',
  },
  benchmarks: {
    metaTitle: 'Desempenho do Flint e Arquitetura Rust + GPUI',
    metaDescription:
      'Metas de desempenho e arquitetura do Flint no Windows: <30 ms de ativação, <16 ms tecla-ecrã, <30 MB de RAM em repouso, Quick Look instantâneo e 0 ms de E/S na interface.',
    eyebrow: 'Engenharia e Desempenho',
    h1: 'Construído para latência inferior a um fotograma no Windows.',
    subtitle:
      'Cada escolha arquitetural no Flint otimiza os milissegundos entre premir Alt + Espaço, Espaço ou Win + Alt + \\ e ver o fotograma renderizado.',
    targetsTitle: 'Metas de desempenho de engenharia',
    metrics: [
      {
        metric: 'Latência de ativação',
        target: '< 30 ms',
        note: 'Janela GPUI residente oculta elimina arranques a frio do processo.',
      },
      {
        metric: 'Tecla até ao fotograma',
        target: '< 16 ms',
        note: 'Dentro do orçamento de 60 Hz; generation_id descarta resultados desatualizados de imediato.',
      },
      {
        metric: 'Memória residente em repouso',
        target: '< 30 MB',
        note: 'Binário compilado em Rust + DirectX 11 — zero sobrecarga de Chromium ou .NET.',
      },
      {
        metric: 'E/S de disco na thread da interface',
        target: '0 ms',
        note: 'Consultas UFFS MFT, indexação local de pastas, leitura de marcadores e descodificação Quick Look correm fora da thread principal.',
      },
    ],
    architectureTitle: 'Como o Flint permanece rápido sob carga',
    architecturePoints: [
      {
        title: 'Isolamento rigoroso entre UI e Workers',
        body: 'A thread de renderização GPUI nunca executa E/S de disco síncrona nem chamadas bloqueantes. Cada tecla incrementa um generation_id para descartar consultas antigas.',
      },
      {
        title: 'Quick Look direto com WinRT e MediaFoundation',
        body: 'O Quick Look descodifica PDFs via Windows.Data.Pdf, folhas de cálculo via calamine, multimédia via MediaFoundation e código via syntect diretamente — gerando pré-visualizações em milissegundos em vez de esperar 3–5 segundos por aplicações pesadas, acompanhando ↑ / ↓ em tempo real.',
      },
      {
        title: 'Correspondência difusa Nucleo + Frecency',
        body: 'Combina o motor nucleo-matcher de alto débito do Helix com pontuação Frecency persistida localmente para aplicações, ficheiros, marcadores e comandos.',
      },
    ],
    checksumComment: '# Ou verifique a soma de verificação SHA-256 do instalador',
    reproduceTitle: 'Compilar e verificar localmente',
    reproduceIntro:
      'Compile um binário de produção do Flint no Windows com Rust (stable-x86_64-pc-windows-msvc) e VS Build Tools:',
    backHome: '← Voltar à visão geral do Flint',
  },
  footer: {
    tagline: 'Lançador de aplicações e pré-visualização Quick Look nativo para Windows em Rust + GPUI. Rápido, centrado no teclado e 100% local.',
    languagesHeading: 'Idiomas',
    linksHeading: 'Recursos',
    githubReleases: 'Lançamentos no GitHub',
    privacy: 'Privacidade',
    license: 'Licença (EULA)',
    support: 'Suporte',
    licenseNote: 'Flint v0.3.0 para Windows 10 e 11 (x64).',
  },
};
