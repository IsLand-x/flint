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
    metaTitle: 'Octo — Lanzador de aplicaciones rápido para Windows 11 (Alternativa a Spotlight y Alfred)',
    metaDescription:
      'Lanzador de aplicaciones nativo para Windows en Rust + GPUI: apertura <30 ms, <30 MB de RAM, búsqueda con Everything, historial del portapapeles, 100 % local y portable.',
    eyebrow: 'Rust + GPUI · DirectX 11 Nativo · Windows 10 y 11',
    h1: 'El lanzador de aplicaciones instantáneo y local para Windows.',
    subtitle:
      'Pulsa Alt + Espacio para abrir programas, buscar archivos con Everything, recuperar tu portapapeles y calcular — con <30 ms de respuesta, <30 MB de RAM y sin cuentas en la nube.',
    primaryCta: 'Descargar para Windows',
    secondaryCta: 'Comparar alternativas',
    installNote: 'Gratis · Sin permisos de administrador · ZIP portable y sumas SHA-256 incluidos',
    demoPlaceholder: 'Buscar apps, archivos, portapapeles, =calculadora o web…',
    demoHint: 'Alt + Space',
    demoItems: [
      { name: 'Visual Studio Code', sub: 'Aplicación · Frecency #1', badge: 'Alt+1' },
      { name: 'Everything: informe-trimestral.pdf', sub: 'C:\\Users\\Work\\Docs\\informe-trimestral.pdf', badge: 'Alt+2' },
      { name: '= 149 EUR in USD', sub: 'Calculadora · Enter para copiar', badge: 'Alt+3' },
      { name: 'Historial del portapapeles (Texto y capturas)', sub: 'Win + Alt + C · Vista doble panel', badge: 'Alt+4' },
    ],
    statsTitle: 'Diseñado para memoria muscular sin latencia',
    stats: [
      { value: '< 30 ms', label: 'Apertura por atajo', detail: 'Ventana residente en DirectX 11' },
      { value: '< 16 ms', label: 'Tecla a fotograma', detail: 'Indexación asíncrona sin bloqueos' },
      { value: '< 30 MB', label: 'RAM en reposo', detail: 'Sin Electron ni WebView' },
      { value: '100 %', label: '100 % Local', detail: 'Sin cuenta, sin suscripción, ZIP portable' },
    ],
    featuresTitle: 'Todo lo que amas de Alfred y Spotlight — nativo en Windows 11',
    featuresSubtitle:
      'Creado para desarrolladores y usuarios de teclado que valoran la velocidad, la sencillez y la privacidad.',
    features: [
      {
        tag: 'Apps y Frecency',
        title: 'Búsqueda difusa que aprende de ti',
        description:
          'Impulsado por nucleo y clasificación Frecency local para que tus aplicaciones habituales aparezcan con dos pulsaciones.',
      },
      {
        tag: 'Archivos y carpetas',
        title: 'Everything (es.exe) + Navegación de directorios',
        description:
          'Se integra automáticamente con voidtools Everything para búsquedas NTFS al instante, además de exploración de carpetas con teclado.',
      },
      {
        tag: 'Portapapeles',
        title: 'Historial de portapapeles en doble panel',
        description:
          'Guarda textos y capturas en local, omite gestores de contraseñas automáticamente y pega en la ventana anterior con Enter.',
      },
      {
        tag: 'Flujo de trabajo',
        title: 'Búfer de archivos y Acciones universales',
        description:
          'Agrupa archivos con Alt + ↑ y pulsa → para abrir, mostrar en el Explorador, abrir terminal, copiar rutas o ejecutar como admin.',
      },
      {
        tag: 'Snippets y cálculo',
        title: 'Fragmentos dinámicos, calculadora y unidades',
        description:
          'Expande {date}, {time} o {clipboard} y calcula operaciones, bases numéricas y unidades directamente con fend-core.',
      },
      {
        tag: 'Sistema y temas',
        title: 'Comandos del sistema y temas nativos',
        description:
          'Bloquear, suspender, programar apagado, vaciar papelera, recarga TOML en caliente y temas Dark, Light, Nord y Catppuccin.',
      },
    ],
    shortcutsTitle: 'Un mapa de atajos limpio y consistente',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Mostrar u ocultar Octo' },
      { keys: ['Win', 'Alt', 'C'], action: 'Abrir historial del portapapeles' },
      { keys: ['Alt', '1–9'], action: 'Ejecutar resultado al instante' },
      { keys: ['Tab', '→'], action: 'Abrir acciones o completar ruta' },
      { keys: ['Alt', '↑'], action: 'Añadir elemento al búfer de archivos' },
      { keys: ['Esc'], action: 'Limpiar, volver atrás u ocultar' },
    ],
    privacyTitle: 'Sin cuentas. Sin telemetría. Totalmente portable.',
    privacyBody:
      'Tu lanzador ve cada programa que abres y cada texto que copias. Octo mantiene tu configuración, historial y datos exclusivamente en tu equipo.',
    privacyBullets: [
      'Sin cuenta en la nube obligatoria ni suscripción mensual',
      'Instalación en %LOCALAPPDATA% sin privilegios de administrador',
      'Edición ZIP portable + archivo SHA256SUMS.txt verificable',
      'Lista de exclusión automática para gestores de contraseñas',
    ],
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿En qué se diferencia Octo de PowerToys Run / Command Palette?',
        a: 'Octo está escrito en Rust con GPUI (DirectX 11) en lugar de .NET/WinUI. Apunta a menos de 30 MB de RAM y menos de 30 ms de apertura sin fugas de memoria, incluyendo portapapeles, búfer de archivos, snippets y Everything.',
      },
      {
        q: '¿Sirve Octo como alternativa a Spotlight o Alfred en Windows 11?',
        a: 'Sí. Octo lleva la fluidez de teclado de Alfred y macOS Spotlight de forma nativa a Windows 10 y Windows 11.',
      },
      {
        q: '¿Necesito permisos de administrador o crear una cuenta?',
        a: 'No. El instalador instala en %LOCALAPPDATA%\\Programs\\Octo sin UAC y también ofrecemos una versión ZIP portable en GitHub Releases.',
      },
      {
        q: '¿Cómo funciona la búsqueda de archivos?',
        a: 'Octo detecta voidtools Everything (es.exe) automáticamente. Si no está instalado, usa un escaneo local de carpetas sin configuración extra.',
      },
    ],
    ctaTitle: 'Recupera el control de tu teclado en Windows.',
    ctaSubtitle: 'Descarga el instalador o el ZIP portable desde GitHub Releases.',
  },
  comparison: {
    metaTitle: 'Octo vs PowerToys Run, Raycast Windows y Flow Launcher — Comparativa',
    metaDescription:
      'Comparativa clara de lanzadores para Windows: Octo (Rust + GPUI) frente a PowerToys Command Palette, Raycast para Windows y Flow Launcher.',
    eyebrow: 'Comparativa de lanzadores Windows',
    h1: 'Alternativa a Alfred y Spotlight para Windows — sin peso extra.',
    subtitle:
      'Así se compara Octo con PowerToys Run / Command Palette, Raycast para Windows y Flow Launcher en RAM, velocidad y privacidad.',
    tableHeaders: {
      criterion: 'Criterio',
      octo: 'Octo',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Tecnología',
        octo: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Nativo + Plataforma Cloud',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM en reposo',
        octo: '< 30 MB objetivo',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Cuenta y suscripción',
        octo: 'Ninguna · 100 % local',
        powertoys: 'Ninguna (Microsoft)',
        raycast: 'Cuenta / Plan Pro',
        flow: 'Ninguna · Open Source',
      },
      {
        criterion: 'ZIP Portable / Sin Admin',
        octo: 'Sí (Instalador + Portable)',
        powertoys: 'Instalación de sistema',
        raycast: 'Instalador estándar',
        flow: 'Sí',
      },
      {
        criterion: 'Búsqueda Everything',
        octo: 'Integrada (es.exe + respaldo)',
        powertoys: 'Plugin comunitario',
        raycast: 'Indexación propia',
        flow: 'Integrada',
      },
      {
        criterion: 'Portapapeles y Búfer',
        octo: 'Doble panel + Búfer',
        powertoys: 'Win+V separado',
        raycast: 'Integrado',
        flow: 'Por plugin',
      },
    ],
    whySwitchTitle: 'Por qué los usuarios cambian a Octo',
    whySwitchCards: [
      {
        title: 'Desde PowerToys Command Palette',
        body: 'Sin animaciones lentas ni consumo creciente de memoria. Octo se mantiene ligero y directo en GPU.',
      },
      {
        title: 'Desde Raycast para Windows',
        body: 'Datos 100 % locales, sin inicio de sesión obligatorio, sin cuotas mensuales y con versión ZIP portable.',
      },
      {
        title: 'Desde Flow Launcher',
        body: 'Fluidez nativa a 60/120 Hz con DirectX 11, búfer de archivos al estilo Alfred y acciones universales integradas.',
      },
    ],
    backHome: '← Volver a la página principal de Octo',
  },
  benchmarks: {
    metaTitle: 'Rendimiento de Octo y arquitectura Rust + GPUI',
    metaDescription:
      'Objetivos de rendimiento y arquitectura de Octo en Windows: <30 ms de apertura, <16 ms por tecla, <30 MB de RAM y búsqueda sin bloqueos.',
    eyebrow: 'Ingeniería y Rendimiento',
    h1: 'Construido para latencia inferior a un fotograma.',
    subtitle:
      'Cada decisión técnica en Octo optimiza los milisegundos entre pulsar Alt + Espacio y ejecutar tu acción.',
    targetsTitle: 'Objetivos de rendimiento',
    metrics: [
      {
        metric: 'Latencia de apertura',
        target: '< 30 ms',
        note: 'Ventana residente oculta que evita arranques en frío.',
      },
      {
        metric: 'Tecla a fotograma',
        target: '< 16 ms',
        note: 'Dentro del presupuesto de 60 Hz; generation_id descarta consultas obsoletas.',
      },
      {
        metric: 'Memoria en reposo',
        target: '< 30 MB',
        note: 'Binario Rust nativo con DirectX 11 GPUI sin Chromium ni .NET.',
      },
      {
        metric: 'E/S bloqueante en UI',
        target: '0 ms',
        note: 'Escaneo de archivos, Everything y registro corren en segundo plano.',
      },
    ],
    architectureTitle: 'Cómo mantiene Octo la fluidez bajo carga',
    architecturePoints: [
      {
        title: 'Aislamiento estricto de hilos',
        body: 'El hilo de interfaz GPUI nunca ejecuta E/S de disco síncrona. Cada pulsación incrementa generation_id para descartar resultados antiguos.',
      },
      {
        title: 'Renderizado GPU DirectX 11',
        body: 'GPUI renderiza texto e interfaz en la GPU con escalado High-DPI nítido y soporte multimonitor.',
      },
      {
        title: 'Nucleo Fuzzy + Frecency',
        body: 'Combina el motor nucleo de alto rendimiento con puntuación Frecency persistente en local.',
      },
    ],
    reproduceTitle: 'Compila y verifica localmente',
    reproduceIntro:
      'Compila Octo en modo Release en Windows con Rust (stable-x86_64-pc-windows-msvc) y VS Build Tools:',
    backHome: '← Volver a la página principal de Octo',
  },
  footer: {
    tagline: 'Lanzador de aplicaciones nativo para Windows en Rust + GPUI. Rápido, de teclado y local.',
    languagesHeading: 'Idiomas',
    linksHeading: 'Recursos',
    licenseNote: 'Octo para Windows 10 y 11 (x64).',
  },
};
