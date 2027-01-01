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
      'Lanzador nativo para Windows en Rust + GPUI con Quick Look (Espacio), Acciones universales (Win+Alt+\\), marcadores de 10 navegadores, búsqueda NTFS UFFS e historial del portapapeles. <30 ms, <30 MB RAM, 100 % local.',
    eyebrow: 'Windows 10 y 11 · Rust + GPUI · 100 % Local',
    h1: 'El lanzador nativo de Windows con Quick Look integrado.',
    subtitle:
      'Responde en <30 ms con menos de 30 MB de RAM: pulsa Espacio en el Explorador o el Escritorio para previsualizar cualquier archivo sin esperar a que abran apps pesadas, y usa Win + Alt + \\ sobre cualquier texto o archivo seleccionado — 100 % local, sin cuenta.',
    primaryCta: 'Descargar desde Microsoft Store',
    secondaryCta: 'Comparar alternativas',
    installNote: 'Gratis · Actualizaciones automáticas en Microsoft Store · Windows 10 y 11 (x64) · Cero telemetría',
    demoQuery: 'informe',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Resultados al instante · Frecency y Quick Look',
    demoItems: [
      { icon: 'QL', name: 'informe-trimestral.pdf', sub: 'UFFS · Pulsa Espacio para Quick Look WinRT al instante', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Marcadores Edge y Chrome · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Historial del portapapeles (Texto y capturas)', sub: 'Win + Alt + C · Doble panel, omite gestores de claves', badge: 'Alt+3' },
      { icon: '=', name: '= (240 * 1,21) / 12', sub: 'Calculadora en línea · 24.2 · Enter para copiar', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Abrir',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Acciones',
    statsTitle: 'Diseñado para velocidad sub-fotograma',
    stats: [
      { value: '< 30 ms', label: 'Apertura por atajo', detail: 'Ventana GPU DirectX 11 residente' },
      { value: '< 16 ms', label: 'Tecla a fotograma', detail: 'Arquitectura asíncrona dedicada' },
      { value: '< 30 MB', label: 'RAM en reposo', detail: 'Sin Electron, sin WebView, sin .NET' },
      { value: '100 %', label: '100 % Local', detail: 'Sin cuenta, sin telemetría, portable' },
    ],
    featuresTitle: 'Todo lo que echas de menos de macOS en Windows — en nativo',
    featuresSubtitle:
      'Un único binario Rust que reúne lanzador, Quick Look, Acciones universales, portapapeles y buscador de marcadores.',
    bento: {
      quicklook: {
        tag: 'Quick Look integrado · Espacio',
        title: 'Pulsa Espacio en el Explorador o el Escritorio — ahorra 3–5 s de espera',
        description:
          'Deja de esperar a que arranquen Acrobat, Excel, Word, Premiere, herramientas ZIP o un IDE solo para echar un vistazo. Pulsa Espacio para ver al instante PDF (WinRT), Excel/CSV, Word y PowerPoint, código resaltado (syntect), Markdown, imágenes, audio/vídeo, archivos ZIP, carpetas y accesos .lnk — y cambia de archivo al vuelo con ↑ / ↓ mientras Quick Look sigue abierto.',
      },
      bookmarks: {
        tag: '10 navegadores + Memoria de URLs',
        title: 'Marcadores unificados e historial temporal de URLs',
        description:
          'Busca en Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia y Yandex. Los dominios escritos y localhost se recuerdan con caducidad configurable.',
      },
      files: {
        tag: 'UFFS NTFS MFT + Índice integrado',
        title: 'Búsqueda instantánea en disco y navegador ~ / \\',
        description:
          'Combina UFFS (motor NTFS MFT open-source en Rust) con el indexador local sin configuración de Flint y navegación interactiva con ~ y \\ — búsqueda en todo el disco en menos de un milisegundo sin instalar programas externos.',
      },
      clipboard: {
        tag: 'Portapapeles doble panel',
        title: 'Historial de texto y capturas',
        description:
          'Pulsa Win + Alt + C para explorar textos y capturas en local, omitir gestores de contraseñas y pegar directamente con Enter.',
      },
      buffer: {
        tag: 'Flujo por lotes estilo Alfred',
        title: 'Búfer de archivos y acciones en el lanzador',
        description:
          'Agrupa varios archivos con Alt + ↑ y pulsa → para abrirlos juntos, mostrarlos en el Explorador, abrir terminal, copiar rutas o ejecutar como administrador.',
      },
      snippetsCalc: {
        tag: 'Snippets, Cálculo y Sistema',
        title: 'Fragmentos dinámicos, cálculo y control del sistema',
        description:
          'Expande {date}, {time} y {clipboard} con ;snip, calcula funciones científicas, hex/binario y expresiones con coma decimal en línea o programa suspensión, reinicio y apagado.',
      },
      universalActions: {
        tag: 'Atajo global · Win + Alt + \\',
        title: 'Acciones universales sobre texto y archivos seleccionados',
        description:
          'Selecciona cualquier texto en el navegador, editor o chat — o marca un archivo en el Escritorio o el Explorador — y pulsa Win + Alt + \\ para actuar al instante: buscar en Google, GitHub o Wikipedia, abrir URLs o rutas locales, calcular expresiones matemáticas, abrir Quick Look, lanzar una terminal en esa carpeta o copiar el resultado sin copiar y pegar de un lado a otro.',
      },
    },
    shortcutsTitle: 'Un mapa de atajos limpio y consistente en todo Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Mostrar u ocultar Flint en cualquier momento' },
      { keys: ['Space'], action: 'Quick Look en el Explorador o Escritorio (↑ / ↓ cambia de archivo)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Acciones universales sobre texto o archivo seleccionado desde cualquier app' },
      { keys: ['Win', 'Alt', 'C'], action: 'Abrir historial doble panel de texto y capturas' },
      { keys: ['Tab', '→'], action: 'Acciones universales dentro de Flint o completar ruta' },
      { keys: ['Alt', '↑'], action: 'Añadir archivos al búfer para acciones por lotes' },
      { keys: [';snip'], action: 'Expandir snippets dinámicos ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Abrir cualquier resultado visible al instante' },
    ],
    privacyTitle: 'Sin cuentas. Sin telemetría. Totalmente portable.',
    privacyBody:
      'Tu lanzador accede a tus apps, archivos, marcadores y portapapeles. Flint guarda el 100 % de tus datos exclusivamente en tu equipo.',
    privacyBullets: [
      'Sin cuenta en la nube, sin inicio de sesión ni suscripción',
      'Instalación en %LOCALAPPDATA%\\Programs\\Flint sin permisos de admin',
      'Edición ZIP portable + SHA256SUMS.txt en cada lanzamiento',
      'Exclusión automática de ventanas de gestores de contraseñas',
    ],
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿En qué se diferencia Flint de PowerToys Run y Raycast?',
        a: 'Flint está escrito en Rust + GPUI (DirectX 11), consume <30 MB de RAM y despierta en <30 ms sin cuenta ni cuotas, e integra de serie Quick Look (Espacio), Acciones universales globales (Win + Alt + \\) y marcadores de 10 navegadores.',
      },
      {
        q: '¿Funciona Quick Look directamente en el Explorador de Windows y en el Escritorio?',
        a: 'Sí. Selecciona cualquier archivo en el Explorador o el Escritorio y pulsa Espacio para ver al instante PDF, Excel/Word/PowerPoint, código con sintaxis resaltada, Markdown, imágenes, audio/vídeo, archivos ZIP y accesos .lnk — sin esperar 3–5 segundos a que arranquen apps pesadas, y cambiando de archivo al instante con ↑ / ↓.',
      },
      {
        q: '¿Cómo busca archivos Flint sin depender de herramientas externas?',
        a: 'Flint combina UFFS (motor NTFS MFT open-source en Rust con búsqueda sub-milisegundo en todo el disco) con su propio indexador local sin configuración y el navegador interactivo de carpetas ~ / \\ — sin instalar utilidades de terceros.',
      },
      {
        q: '¿Necesito permisos de administrador para instalar Flint?',
        a: 'No. Se instala en %LOCALAPPDATA%\\Programs\\Flint sin UAC y también ofrecemos ZIP portable.',
      },
    ],
    ctaTitle: 'Mejora tu teclado en Windows hoy mismo.',
    ctaSubtitle: 'Instala Flint v0.3.0 desde Microsoft Store con actualizaciones automáticas, o descarga el ZIP portable abajo.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run y Flow Launcher — Comparativa',
    metaDescription:
      'Comparativa objetiva de lanzadores Windows: Flint (Rust + GPUI) frente a Raycast Windows, PowerToys Command Palette y Flow Launcher.',
    eyebrow: 'Comparativa de lanzadores Windows',
    h1: 'Ergonomía de Raycast y Alfred en Windows — en Rust nativo.',
    subtitle: 'Compara Flint v0.3.0 con PowerToys Run / Command Palette, Raycast para Windows y Flow Launcher en memoria, Quick Look, Acciones universales Win + Alt + \\, marcadores y privacidad.',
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
      { criterion: 'Quick Look (Espacio)', flint: 'Integrado (15+ formatos, cambio ↑/↓)', powertoys: 'Utilidad Peek aparte', raycast: 'Sin vista en Explorador', flow: 'Plugin externo' },
      { criterion: 'Acciones universales (Texto y Archivos)', flint: 'Win + Alt + \\ global + Búfer de archivos', powertoys: 'Sin atajo global de selección', raycast: 'Comandos de texto (sin búfer)', flow: 'Sin atajo global de selección' },
      { criterion: 'Marcadores', flint: '10 navegadores + memoria URL', powertoys: 'Por plugin', raycast: 'Por extensiones', flow: 'Básico Edge/Chrome/Firefox' },
      { criterion: 'Búsqueda de archivos', flint: 'UFFS (Rust NTFS MFT) + Índice integrado + ~ / \\', powertoys: 'Windows Search / plugin', raycast: 'Indexación interna', flow: 'Índice Windows / herramienta externa' },
      { criterion: 'Cuenta, temas e idiomas', flint: 'Sin cuenta · 6 temas · 11 idiomas UI', powertoys: 'Ninguna (Microsoft)', raycast: 'Cuenta / Plan Pro', flow: 'Ninguna · Open Source' },
      { criterion: 'ZIP Portable / Sin Admin', flint: 'Sí (Instalador + Portable)', powertoys: 'Instalación de sistema', raycast: 'Instalador estándar', flow: 'Sí' },
    ],
    whySwitchTitle: 'Por qué los usuarios eligen Flint',
    whySwitchCards: [
      { title: 'Desde PowerToys Command Palette', body: 'Sin animaciones pesadas ni 300+ MB de RAM. Flint queda bajo 30 MB e integra Quick Look, portapapeles y Acciones universales Win + Alt + \\.' },
      { title: 'Desde Raycast para Windows', body: 'Disfruta de Acciones universales Win + Alt + \\ y búfer de archivos al estilo Alfred siendo 100 % local, sin cuenta, sin cuotas y con ZIP portable.' },
      { title: 'Desde Flow Launcher', body: 'Fluidez GPU DirectX 11 a 60/120 Hz, Quick Look con Espacio en 15+ formatos con ↑/↓ y búsqueda NTFS MFT con UFFS sin configuración.' },
    ],
    backHome: '← Volver a la página principal de Flint',
  },
  benchmarks: {
    metaTitle: 'Rendimiento de Flint y arquitectura Rust + GPUI',
    metaDescription:
      'Objetivos de rendimiento y arquitectura de Flint en Windows: <30 ms apertura, <16 ms por tecla, <30 MB RAM, Quick Look instantáneo y 0 ms de E/S en UI.',
    eyebrow: 'Ingeniería y Rendimiento',
    h1: 'Construido para latencia inferior a un fotograma.',
    subtitle: 'Cada decisión técnica en Flint reduce los milisegundos entre Alt + Espacio, Espacio o Win + Alt + \\ y el resultado en pantalla.',
    targetsTitle: 'Objetivos de rendimiento',
    metrics: [
      { metric: 'Latencia de apertura', target: '< 30 ms', note: 'Ventana GPU residente que evita arranques en frío.' },
      { metric: 'Tecla a fotograma', target: '< 16 ms', note: 'Dentro de 60 Hz; generation_id descarta consultas obsoletas.' },
      { metric: 'RAM en reposo', target: '< 30 MB', note: 'Binario Rust + DirectX 11 sin Chromium ni .NET.' },
      { metric: 'E/S de disco en hilo UI', target: '0 ms', note: 'Consultas UFFS MFT, índice local, marcadores y Quick Look corren en segundo plano.' },
    ],
    architectureTitle: 'Cómo mantiene Flint la fluidez bajo carga',
    architecturePoints: [
      { title: 'Aislamiento estricto UI / Workers', body: 'El hilo GPUI nunca hace E/S de disco síncrona. Cada tecla incrementa generation_id.' },
      { title: 'Decodificación directa WinRT y MediaFoundation', body: 'Quick Look renderiza PDF (Windows.Data.Pdf), hojas de cálculo (calamine), medios (MediaFoundation) y código (syntect) en milisegundos sin abrir apps pesadas, siguiendo ↑ / ↓ en vivo.' },
      { title: 'Nucleo Fuzzy + Frecency', body: 'Combina el motor nucleo con puntuación Frecency local en apps, archivos y marcadores.' },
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
    licenseNote: 'Flint v0.3.0 para Windows 10 y 11 (x64).',
  },
};
