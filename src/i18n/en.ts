import type { Dictionary } from './types';

export const en: Dictionary = {
  nav: {
    home: 'Overview',
    comparison: 'Compare',
    benchmarks: 'Benchmarks',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Language',
  },
  home: {
    metaTitle: 'Flint — Native Windows 11 App Launcher & Quick Look (Rust + GPUI)',
    metaDescription:
      'Instant keyboard-first Windows launcher with Explorer Spacebar Quick Look, Win+Alt+\\ Universal Actions, 10-browser bookmarks, UFFS NTFS MFT search, and clipboard history. Rust + GPUI, <30ms wake, <30MB RAM, 100% local.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100% Local',
    h1: 'The native Windows launcher with built-in Quick Look.',
    subtitle:
      'Wake in <30 ms under 30 MB RAM, press Space in File Explorer or on the Desktop to preview files instantly without waiting for heavy apps, and hit Win + Alt + \\ to act on any selection — 100% local, zero cloud account.',
    primaryCta: 'Get it from Microsoft Store',
    secondaryCta: 'Compare Alternatives',
    installNote: 'Free · Official Microsoft Store auto-updates · Windows 10 & 11 (x64) · Zero telemetry',
    demoQuery: 'report',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Instant Results · Frecency & Quick Look',
    demoItems: [
      { icon: 'QL', name: 'quarterly-report.pdf', sub: 'UFFS · Press Space for instant WinRT Quick Look', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Edge & Chrome Bookmarks · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Clipboard History (Text & Screenshots)', sub: 'Win + Alt + C · Dual-pane preview, skips password managers', badge: 'Alt+3' },
      { icon: '=', name: '= 2^10 + sqrt(144)', sub: 'Inline Calculator · 1036 · Enter to copy result', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Open',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Actions',
    statsTitle: 'Engineered for sub-frame speed',
    stats: [
      { value: '< 30 ms', label: 'Hotkey Wake', detail: 'Resident DirectX 11 GPU window' },
      { value: '< 16 ms', label: 'Keystroke to Frame', detail: 'Async off-thread worker architecture' },
      { value: '< 30 MB', label: 'Idle Memory', detail: 'No Electron, no WebView, no .NET CLR' },
      { value: '100%', label: 'Local-First', detail: 'Zero accounts, zero telemetry, portable' },
    ],
    featuresTitle: 'All the macOS speed Windows power users miss — built natively',
    featuresSubtitle:
      'One compiled Rust binary that replaces your launcher, Quick Look previewer, Universal Actions hotkey, clipboard manager, and bookmark search.',
    bento: {
      quicklook: {
        tag: 'Built-In Quick Look · Space',
        title: 'Press Space in File Explorer or Desktop — skip 3–5 second app launches',
        description:
          'Stop waiting for Acrobat, Excel, Word, Premiere, ZIP utilities, or an IDE to cold-start just to check one file. Hit Space to preview PDFs (WinRT), Excel/CSV, Word & PowerPoint, syntax-highlighted code (syntect), Markdown, images, audio/video, archives, folders, and .lnk shortcuts instantaneously — then flick ↑ / ↓ to skim through files while Quick Look stays open.',
      },
      bookmarks: {
        tag: '10 Browsers + Smart URL Memory',
        title: 'Unified Browser Bookmarks & Ephemeral URLs',
        description:
          'Search bookmarks across Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia, and Yandex. Typed domains and localhost URLs are remembered temporarily with configurable auto-expiry.',
      },
      files: {
        tag: 'UFFS NTFS MFT + Built-In Index',
        title: 'Instant Disk Search & Interactive ~ / \\ Folder Browser',
        description:
          'Pairs UFFS (open-source Rust NTFS MFT engine) with Flint’s zero-setup built-in local folder indexer and instant ~ / \\ path traversal — sub-millisecond disk-wide search without installing third-party GUI tools.',
      },
      clipboard: {
        tag: 'Dual-Pane Clipboard',
        title: 'Text & Screenshot History',
        description:
          'Press Win + Alt + C to browse copied text and screenshots locally, automatically exclude password managers, and paste directly back with Enter.',
      },
      buffer: {
        tag: 'Alfred-Style Batch Workflow',
        title: 'File Buffer & In-Launcher Actions',
        description:
          'Stage multiple files across different folders with Alt + ↑, then press → to batch-open, reveal in Explorer, open a terminal, copy paths, or run as administrator.',
      },
      snippetsCalc: {
        tag: 'Snippets, Calc & System',
        title: 'Dynamic Placeholders, Inline Math & Controls',
        description:
          'Expand {date}, {time}, and {clipboard} snippets with ;snip, evaluate scientific math, hex/binary, and decimal-comma expressions inline, or trigger sleep, restart, and scheduled shutdown.',
      },
      universalActions: {
        tag: 'Global Selection Hotkey · Win + Alt + \\',
        title: 'Global Universal Actions on Selected Text & Files',
        description:
          'Highlight any text in a browser, editor, or chat — or select any file on the Desktop or in File Explorer — and press Win + Alt + \\ to act immediately: search Ecosia, Qwant, Startpage, DuckDuckGo, Google, GitHub, or Wikipedia, open URLs or local paths, evaluate math expressions, preview with Quick Look, open a terminal at that folder, or copy formatted results without copy-pasting back and forth.',
      },
    },
    shortcutsTitle: 'One consistent keymap across Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Toggle Flint anywhere' },
      { keys: ['Space'], action: 'Quick Look selected file in Explorer or Desktop (↑ / ↓ to switch)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Universal Actions on selected text or Explorer file from any app' },
      { keys: ['Win', 'Alt', 'C'], action: 'Open dual-pane clipboard & screenshot history' },
      { keys: ['Tab', '→'], action: 'Open Universal Actions inside Flint or autocomplete path' },
      { keys: ['Alt', '↑'], action: 'Stage files into File Buffer for batch actions' },
      { keys: [';snip'], action: 'Expand dynamic snippets ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Launch any visible result immediately' },
    ],
    privacyTitle: 'Zero accounts. Zero telemetry. Fully portable.',
    privacyBody:
      'Your launcher touches every app, file, bookmark, and clipboard entry you use. Flint keeps 100% of your configuration, history, and frecency data strictly on your machine.',
    privacyBullets: [
      'No cloud account, no sign-in wall, no monthly subscription',
      'Installs to %LOCALAPPDATA%\\Programs\\Flint without admin rights',
      'Standalone Portable ZIP + SHA256SUMS.txt on every release',
      'Automatic password-manager window exclusion for clipboard safety',
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'How is Flint different from PowerToys Run / Command Palette and Raycast?',
        a: 'Flint is written in pure Rust + GPUI (DirectX 11), targeting <30 MB idle RAM and <30 ms wake with zero cloud account or subscription. Out of the box, it includes Explorer Spacebar Quick Look, global Universal Actions (Win + Alt + \\), and 10-browser bookmark search.',
      },
      {
        q: 'Does Quick Look work directly inside Windows File Explorer and on the Desktop?',
        a: 'Yes. Select any file in File Explorer or on the Desktop and press Space to preview PDFs, Excel/Word/PowerPoint, syntax-highlighted code, Markdown, images, audio/video, ZIP archives, and .lnk shortcuts instantly — no waiting 3–5 seconds for heavy apps to launch, and you can press ↑ / ↓ to flick straight through files while Quick Look stays open.',
      },
      {
        q: 'How does Flint search files across my drives without third-party tools?',
        a: 'Flint combines UFFS (an open-source Rust NTFS MFT engine for sub-millisecond disk-wide search) with its built-in zero-setup local folder indexer and interactive ~ / \\ folder browser — giving you instant disk search without installing external GUI search utilities.',
      },
      {
        q: 'Do I need administrator privileges to install Flint?',
        a: 'No. The single-file installer installs per-user under %LOCALAPPDATA%\\Programs\\Flint without UAC prompts, and a portable ZIP archive is included with every release.',
      },
    ],
    ctaTitle: 'Fast, native, and yours to keep.',
    ctaSubtitle: 'Install Flint v0.3.0 from the Microsoft Store for automatic updates, or grab the standalone portable ZIP below.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run & Flow Launcher — Comparison',
    metaDescription:
      'Objective comparison of Windows app launchers: Flint (Rust + GPUI) vs Raycast for Windows, PowerToys Command Palette, and Flow Launcher.',
    eyebrow: 'Windows Launcher Comparison',
    h1: 'Raycast & Alfred ergonomics for Windows — natively in Rust.',
    subtitle:
      'Compare Flint v0.3.0 against PowerToys Run / Command Palette, Raycast for Windows, and Flow Launcher across memory, Spacebar Quick Look, Win + Alt + \\ Universal Actions, bookmarks, and privacy.',
    tableHeaders: {
      criterion: 'Capability',
      flint: 'Flint',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Tech Stack',
        flint: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Native + Cloud Platform',
        flow: 'C# / WPF',
      },
      {
        criterion: 'Idle RAM Target',
        flint: '< 30 MB',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Built-In Quick Look (Space)',
        flint: 'Yes (15+ formats, ↑/↓ live switch)',
        powertoys: 'Separate Peek utility',
        raycast: 'No Explorer Space preview',
        flow: 'Via third-party plugin',
      },
      {
        criterion: 'Universal Actions (Text & Files)',
        flint: 'Global Win + Alt + \\ + File Buffer',
        powertoys: 'No global selection hotkey',
        raycast: 'Text commands (no File Buffer)',
        flow: 'No global selection hotkey',
      },
      {
        criterion: 'Browser Bookmarks',
        flint: '10 browsers + URL memory',
        powertoys: 'Via plugin',
        raycast: 'Via extensions',
        flow: 'Basic Edge/Chrome/Firefox',
      },
      {
        criterion: 'File Search Engine',
        flint: 'UFFS (Rust NTFS MFT) + Built-in Index + ~ / \\',
        powertoys: 'Windows Search / plugin',
        raycast: 'Built-in indexing',
        flow: 'Windows Index / external tool',
      },
      {
        criterion: 'Account, Themes & UI',
        flint: 'No account · 6 themes · 11 UI languages',
        powertoys: 'No account (Microsoft)',
        raycast: 'Account / Pro Subscription',
        flow: 'No account · Open Source',
      },
      {
        criterion: 'Portable ZIP / No Admin',
        flint: 'Yes (Installer + Portable)',
        powertoys: 'System-wide install',
        raycast: 'Standard installer',
        flow: 'Yes',
      },
    ],
    whySwitchTitle: 'Why power users switch to Flint',
    whySwitchCards: [
      {
        title: 'From PowerToys Command Palette',
        body: 'Eliminate sluggish animations and 300+ MB memory creep. Flint stays under 30 MB on DirectX 11 and bundles Explorer Quick Look, Clipboard History, and Win + Alt + \\ Universal Actions.',
      },
      {
        title: 'From Raycast for Windows',
        body: 'Get Alfred-class Win + Alt + \\ Universal Actions and File Buffer while keeping every query, bookmark, and clipboard item 100% local — no login wall, no subscription, and a portable ZIP.',
      },
      {
        title: 'From Flow Launcher',
        body: 'Step up to 60/120 Hz DirectX 11 GPU rendering, built-in Spacebar Quick Look across 15+ formats with ↑/↓ switching, and zero-setup UFFS NTFS MFT disk search.',
      },
    ],
    backHome: '← Back to Flint Overview',
  },
  benchmarks: {
    metaTitle: 'Flint Performance Benchmarks & Rust + GPUI Architecture',
    metaDescription:
      'Architectural performance targets for Flint on Windows: <30 ms wake, <16 ms keystroke-to-frame, <30 MB idle RAM, instant zero-launch Quick Look, and zero UI-thread I/O.',
    eyebrow: 'Engineering & Performance',
    h1: 'Built for sub-frame latency on Windows.',
    subtitle:
      'Every architectural choice in Flint optimizes the milliseconds between pressing Alt + Space, Space, or Win + Alt + \\ and seeing the rendered frame.',
    targetsTitle: 'Engineering Performance Targets',
    metrics: [
      {
        metric: 'Hotkey Wake Latency',
        target: '< 30 ms',
        note: 'Hidden resident GPUI window eliminates cold process startup.',
      },
      {
        metric: 'Keystroke-to-Frame',
        target: '< 16 ms',
        note: 'Fits a 60 Hz frame budget; generation_id discards stale results immediately.',
      },
      {
        metric: 'Idle Resident Memory',
        target: '< 30 MB',
        note: 'Compiled Rust + DirectX 11 binary — zero Chromium or .NET overhead.',
      },
      {
        metric: 'UI Thread Disk I/O',
        target: '0 ms',
        note: 'UFFS MFT queries, built-in folder indexing, bookmark parsing, and Quick Look decoding run off-thread.',
      },
    ],
    architectureTitle: 'How Flint stays fast under load',
    architecturePoints: [
      {
        title: 'Strict UI / Worker Isolation',
        body: 'The GPUI render thread never executes synchronous disk I/O or subprocess calls. Every keystroke bumps a generation_id to drop outdated queries.',
      },
      {
        title: 'In-Process WinRT & MediaFoundation Quick Look',
        body: 'Quick Look decodes PDFs via Windows.Data.Pdf, spreadsheets via calamine, media via MediaFoundation, and code via syntect directly — rendering previews in milliseconds instead of waiting 3–5 seconds for heavy apps, while tracking ↑ / ↓ selection live.',
      },
      {
        title: 'Nucleo Fuzzy Matching + Frecency',
        body: 'Combines Helix’s high-throughput nucleo-matcher with locally persisted time-decayed frecency across apps, files, bookmarks, and commands.',
      },
    ],
    checksumComment: '# Or verify the direct installer checksum',
    reproduceTitle: 'Build & Verify Locally',
    reproduceIntro:
      'Build a release binary of Flint on Windows using Rust (stable-x86_64-pc-windows-msvc) and VS Build Tools:',
    backHome: '← Back to Flint Overview',
  },
  footer: {
    tagline: 'Native Windows app launcher & Quick Look built with Rust + GPUI. Fast, keyboard-first, and 100% local.',
    languagesHeading: 'Languages',
    linksHeading: 'Resources',
    githubReleases: 'GitHub Releases', privacy: 'Privacy Policy', license: 'License (EULA)', support: 'Support',
    licenseNote: 'Flint v0.3.0 for Windows 10 & 11 (x64).',
  },
};
