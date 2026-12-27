import type { Dictionary } from './types';

export const es: Dictionary = {
  nav: {
    home: 'Inicio',
    comparison: 'Comparativa',
    benchmarks: 'Rendimiento',
    download: 'Descargar',
    github: 'GitHub',
    languageLabel: 'Idioma',
  },
  home: {
    metaTitle: 'Flint — Lanzador de aplicaciones y Quick Look nativo para Windows 11 (Rust + GPUI)',
    metaDescription:
      'Lanzador nativo para Windows en Rust + GPUI con Quick Look integrado, marcadores de 10 navegadores, búsqueda UFFS/Everything e historial del portapapeles. <30 ms, <30 MB RAM, 100 % local.',
    eyebrow: 'Windows 10 y 11 · Rust + GPUI · 100 % Local',
    h1: 'El lanzador nativo de Windows con Quick Look integrado.',
    subtitle:
      'Responde en <30 ms con menos de 30 MB de RAM, pulsa Espacio en el Explorador para previsualizar sin bloquear archivos — 100 % local, sin cuenta ni suscripción.',
    primaryCta: 'Descargar desde Microsoft Store',
    secondaryCta: 'Comparar alternativas',
    installNote: 'Gratis · Actualizaciones automáticas en Microsoft Store · Windows 10 y 11 (x64) · Cero telemetría',
    demoQuery: 'informe',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Resultados al instante · Frecency y Quick Look',
    demoItems: [
      { icon: 'QL', name: 'informe-trimestral.pdf', sub: 'UFFS · Pulsa Espacio para Quick Look nativo WinRT', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Marcadores Edge y Chrome · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Historial del portapapeles (Texto y capturas)', sub: 'Win + Alt + C · Doble panel, omite gestores de claves', badge: 'Alt+3' },
      { icon: '=', name: '= 149 EUR in USD', sub: 'Calculadora en línea · Enter para copiar', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Abrir',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Acciones',
    statsTitle: 'Diseñado para velocidad sub-fotograma',
    stats: [
      { value: '< 30 ms', label: 'Apertura por atajo', detail: 'Ventana GPU DirectX 11 residente' },
      { value: '< 16 ms', label: 'Tecla a fotograma', detail: 'Arquitectura asíncrona sin bloqueos' },
      { value: '< 30 MB', label: 'RAM en reposo', detail: 'Sin Electron, sin WebView, sin .NET' },
      { value: '100 %', label: '100 % Local', detail: 'Sin cuenta, sin telemetría, portable' },
    ],
    featuresTitle: 'Todo lo que echas de menos de macOS en Windows — en nativo',
    featuresSubtitle:
      'Un único binario Rust que reúne lanzador, Quick Look, portapapeles y buscador de marcadores.',
    bento: {
      quicklook: {
        tag: 'Quick Look integrado · Espacio',
        title: 'Pulsa Espacio para previsualizar todo — incluso en el Explorador',
        description:
          'Quick Look estilo macOS sin instalar otra app: PDF (WinRT), Excel/CSV, Word y PowerPoint, Markdown, código resaltado (syntect), imágenes, audio/vídeo, ZIP y carpetas — sin bloquear archivos.',
      },
      bookmarks: {
        tag: '10 navegadores + Memoria de URLs',
        title: 'Marcadores unificados e historial temporal de URLs',
        description:
          'Busca en Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia y Yandex. Los dominios escritos y localhost se recuerdan con caducidad configurable.',
      },
      files: {
        tag: 'Búsqueda triple motor',
        title: 'UFFS, Everything (es.exe) y respaldo local',
        description:
          'Compatible con UFFS (motor NTFS MFT en Rust), voidtools Everything y escaneo local automático, más navegación de carpetas por teclado.',
      },
      clipboard: {
        tag: 'Portapapeles doble panel',
        title: 'Historial de texto y capturas',
        description:
          'Pulsa Win + Alt + C para explorar textos y capturas en local, omitir gestores de contraseñas y pegar con Enter.',
      },
      buffer: {
        tag: 'Flujo estilo Alfred',
        title: 'Búfer de archivos y Acciones universales',
        description:
          'Agrupa archivos con Alt + ↑ y pulsa → para abrir, mostrar en el Explorador, abrir terminal, copiar rutas o ejecutar como admin.',
      },
      snippetsCalc: {
        tag: 'Snippets, Cálculo y Sistema',
        title: 'Fragmentos dinámicos, cálculo y control del sistema',
        description:
          'Expande {date}, {time} y {clipboard}, calcula fórmulas y unidades en línea o lanza bloqueo, suspensión y apagado programado.',
      },
      i18nThemes: {
        tag: '6 idiomas y temas nativos',
        title: 'Interfaz europea y china de serie',
        description:
          'Inglés, alemán, francés, español y chino compilados en el binario con detección automática del sistema + temas Dark, Light, Nord y Catppuccin.',
      },
    },
    shortcutsTitle: 'Un mapa de atajos limpio y consistente',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Mostrar u ocultar Flint' },
      { keys: ['Space'], action: 'Quick Look en el Explorador o Flint' },
      { keys: ['Win', 'Alt', 'C'], action: 'Abrir historial del portapapeles' },
      { keys: ['Alt', '1–9'], action: 'Abrir resultado visible al instante' },
      { keys: ['Tab', '→'], action: 'Acciones universales o completar ruta' },
      { keys: ['Alt', '↑'], action: 'Añadir archivo al búfer' },
    ],
    privacyTitle: 'Sin cuentas. Sin telemetría. Totalmente portable.',
    privacyBody:
      'Tu lanzador accede a tus apps, archivos, marcadores y portapapeles. Flint guarda el 100 % de tus datos exclusivamente en tu equipo.',
    privacyBullets: [
      'Sin cuenta en la nube, sin inicio de sesión ni suscripción',
      'Instalación en %LOCALAPPDATA%\\Programs\\Flint sin permisos de admin',
      'Edición ZIP portable + SHA256SUMS.txt en cada lanzamiento',
      'Lista de exclusión automática para gestores de contraseñas',
    ],
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿En qué se diferencia Flint de PowerToys Run y Raycast?',
        a: 'Flint está escrito en Rust + GPUI (DirectX 11), apunta a <30 MB de RAM y <30 ms de respuesta sin cuenta ni cuotas, e incluye Quick Look (Espacio) y búsqueda de marcadores en 10 navegadores.',
      },
      {
        q: '¿Funciona Quick Look dentro del Explorador de archivos de Windows?',
        a: 'Sí. Selecciona cualquier archivo en el Explorador y pulsa Espacio para previsualizar PDF, Office, código, imágenes, medios y ZIP sin bloquear el archivo.',
      },
      {
        q: '¿Qué motores de búsqueda de archivos soporta Flint?',
        a: 'UFFS (motor NTFS MFT en Rust), voidtools Everything (es.exe) y escaneo local automático como respaldo.',
      },
      {
        q: '¿Necesito permisos de administrador para instalar Flint?',
        a: 'No. Se instala en %LOCALAPPDATA%\\Programs\\Flint sin UAC y también ofrecemos ZIP portable.',
      },
    ],
    ctaTitle: 'Mejora tu teclado en Windows hoy mismo.',
    ctaSubtitle: 'Instala Flint v0.2.1 desde Microsoft Store con actualizaciones automáticas, o descarga el ZIP portable abajo.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run y Flow Launcher — Comparativa',
    metaDescription:
      'Comparativa objetiva de lanzadores Windows: Flint (Rust + GPUI) frente a Raycast Windows, PowerToys Command Palette y Flow Launcher.',
    eyebrow: 'Comparativa de lanzadores Windows',
    h1: 'Ergonomía de Raycast y Alfred en Windows — en Rust nativo.',
    subtitle: 'Compara Flint v0.2.1 con PowerToys Run / Command Palette, Raycast para Windows y Flow Launcher.',
    tableHeaders: {
      criterion: 'Criterio',
      flint: 'Flint',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      { criterion: 'Tecnología', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: 'Nativo + Cloud', flow: 'C# / WPF' },
      { criterion: 'RAM en reposo', flint: '< 30 MB', powertoys: '100–400+ MB', raycast: '150–350+ MB', flow: '~80–120 MB' },
      { criterion: 'Quick Look (Espacio)', flint: 'Integrado (PDF, Office, Código)', powertoys: 'Utilidad Peek aparte', raycast: 'Sin vista en Explorador', flow: 'Plugin externo' },
      { criterion: 'Marcadores', flint: '10 navegadores + historial URL', powertoys: 'Por plugin', raycast: 'Por extensiones', flow: 'Básico Edge/Chrome/Firefox' },
      { criterion: 'Búsqueda de archivos', flint: 'UFFS + Everything + Local', powertoys: 'Windows Search / plugin', raycast: 'Indexación interna', flow: 'Everything' },
      { criterion: 'Cuenta y suscripción', flint: 'Ninguna · 100 % local', powertoys: 'Ninguna (Microsoft)', raycast: 'Cuenta / Plan Pro', flow: 'Ninguna · Open Source' },
      { criterion: 'ZIP Portable / Sin Admin', flint: 'Sí (Instalador + Portable)', powertoys: 'Instalación de sistema', raycast: 'Instalador estándar', flow: 'Sí' },
    ],
    whySwitchTitle: 'Por qué los usuarios eligen Flint',
    whySwitchCards: [
      { title: 'Desde PowerToys Command Palette', body: 'Sin animaciones pesadas ni consumo creciente de RAM. Flint queda bajo 30 MB e incluye Quick Look.' },
      { title: 'Desde Raycast para Windows', body: '100 % local, sin inicio de sesión obligatorio, sin cuotas mensuales y con ZIP portable.' },
      { title: 'Desde Flow Launcher', body: 'Fluidez GPU 60/120 Hz, Quick Look nativo en más de 10 formatos y búsqueda UFFS + Everything.' },
    ],
    backHome: '← Volver a la página principal de Flint',
  },
  benchmarks: {
    metaTitle: 'Rendimiento de Flint y arquitectura Rust + GPUI',
    metaDescription:
      'Objetivos de rendimiento y arquitectura de Flint en Windows: <30 ms apertura, <16 ms por tecla, <30 MB RAM.',
    eyebrow: 'Ingeniería y Rendimiento',
    h1: 'Construido para latencia inferior a un fotograma.',
    subtitle: 'Cada decisión técnica en Flint reduce los milisegundos entre Alt + Espacio y el resultado en pantalla.',
    targetsTitle: 'Objetivos de rendimiento',
    metrics: [
      { metric: 'Latencia de apertura', target: '< 30 ms', note: 'Ventana GPU residente que evita arranques en frío.' },
      { metric: 'Tecla a fotograma', target: '< 16 ms', note: 'Dentro de 60 Hz; generation_id descarta consultas obsoletas.' },
      { metric: 'RAM en reposo', target: '< 30 MB', note: 'Binario Rust + DirectX 11 sin Chromium ni .NET.' },
      { metric: 'E/S bloqueante UI', target: '0 ms', note: 'UFFS, Everything, marcadores y Quick Look corren en segundo plano.' },
    ],
    architectureTitle: 'Cómo mantiene Flint la fluidez bajo carga',
    architecturePoints: [
      { title: 'Aislamiento estricto UI / Workers', body: 'El hilo GPUI nunca hace E/S de disco síncrona. Cada tecla incrementa generation_id.' },
      { title: 'WinRT y MediaFoundation nativos', body: 'Quick Look decodifica PDF (Windows.Data.Pdf), hojas de cálculo (calamine) y código (syntect) sin bloquear archivos.' },
      { title: 'Nucleo Fuzzy + Frecency', body: 'Combina el motor nucleo con puntuación Frecency local en apps y marcadores.' },
    ],
    checksumComment: '# O verifica la suma de comprobación del instalador',
    reproduceTitle: 'Compila y verifica localmente',
    reproduceIntro: 'Compila Flint en Release en Windows con Rust (stable-x86_64-pc-windows-msvc) y VS Build Tools:',
    backHome: '← Volver a la página principal de Flint',
  },
  footer: {
    tagline: 'Lanzador de aplicaciones y Quick Look nativo para Windows en Rust + GPUI. Rápido y 100 % local.',
    languagesHeading: 'Idiomas',
    linksHeading: 'Recursos',
    githubReleases: 'Versiones en GitHub', privacy: 'Privacidad', license: 'Licencia (EULA)', support: 'Soporte',
    licenseNote: 'Flint v0.2.1 para Windows 10 y 11 (x64).',
  },
};
