import type { Dictionary } from './types';

export const en: Dictionary = {
  nav: {
    home: 'Home',
    comparison: 'Compare',
    benchmarks: 'Benchmarks',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Language',
  },
  home: {
    metaTitle: 'Octo — Native Windows 11 App Launcher & Alfred Alternative (Rust + GPUI)',
    metaDescription:
      'Instant keyboard-first Windows app launcher built in Rust + GPUI. Under 30 ms wake, under 30 MB RAM, Everything file search, clipboard history, snippets, 100% local and portable.',
    eyebrow: 'Rust + GPUI · DirectX 11 Native · Windows 10 & 11',
    h1: 'The instant, local-first app launcher for Windows.',
    subtitle:
      'Press Alt + Space to launch apps, search files with Everything, recall clipboard history, expand snippets, and calculate — with <30 ms wake latency, <30 MB RAM, and zero cloud accounts.',
    primaryCta: 'Download for Windows',
    secondaryCta: 'Compare with Alternatives',
    installNote: 'Free · No admin rights required · Portable ZIP & SHA-256 checksums included',
    demoPlaceholder: 'Search apps, files, clipboard, =calc, or web…',
    demoHint: 'Alt + Space',
    demoItems: [
      { name: 'Visual Studio Code', sub: 'Application · Frecency #1', badge: 'Alt+1' },
      { name: 'Everything: quarterly-report.pdf', sub: 'C:\\Users\\Work\\Docs\\quarterly-report.pdf', badge: 'Alt+2' },
      { name: '= 149 EUR in USD', sub: 'Calculator · Enter to copy result', badge: 'Alt+3' },
      { name: 'Clipboard History (Text & Screenshots)', sub: 'Win + Alt + C · Dual-pane preview', badge: 'Alt+4' },
    ],
    statsTitle: 'Built for zero-lag muscle memory',
    stats: [
      { value: '< 30 ms', label: 'Hotkey Wake', detail: 'Resident hidden window on DirectX 11' },
      { value: '< 16 ms', label: 'Keystroke to Frame', detail: 'Non-blocking background indexing' },
      { value: '< 30 MB', label: 'Idle Memory', detail: 'No Electron, no WebView, no bloat' },
      { value: '100%', label: 'Local-First', detail: 'No account, no subscription, portable ZIP' },
    ],
    featuresTitle: 'Everything you expect from Alfred or Spotlight — native to Windows',
    featuresSubtitle:
      'Designed for developers and keyboard-first power users who want speed, predictability, and privacy.',
    features: [
      {
        tag: 'Launch & Frecency',
        title: 'Fuzzy App Search That Learns',
        description:
          'Powered by nucleo fuzzy matching with persistent frecency ranking so your daily apps stay at the top after a few keystrokes.',
      },
      {
        tag: 'Files & Navigation',
        title: 'Everything (es.exe) + Directory Browsing',
        description:
          'Automatically integrates with voidtools Everything for instant NTFS search, plus keyboard-driven folder browsing and wildcard filtering.',
      },
      {
        tag: 'Clipboard',
        title: 'Dual-Pane Clipboard History',
        description:
          'Capture text and screenshots locally, skip password managers automatically, and paste straight back into the previous window with Enter.',
      },
      {
        tag: 'Workflow',
        title: 'File Buffer & Universal Actions',
        description:
          'Stage multiple files with Alt + Up, then press Right Arrow to open, reveal in Explorer, launch a terminal, copy paths, or run as admin.',
      },
      {
        tag: 'Snippets & Calc',
        title: 'Dynamic Snippets, Calculator & Units',
        description:
          'Expand {date}, {time}, or {clipboard} snippets and evaluate math, hex/binary, or unit conversions inline with fend-core.',
      },
      {
        tag: 'System & Themes',
        title: 'System Commands & Native Themes',
        description:
          'Lock, sleep, schedule shutdown, empty Recycle Bin, hot-reload TOML config, and switch between Dark, Light, Nord, and Catppuccin themes.',
      },
    ],
    shortcutsTitle: 'Designed around a single, consistent keymap',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Toggle Octo anywhere' },
      { keys: ['Win', 'Alt', 'C'], action: 'Open dual-pane clipboard history' },
      { keys: ['Alt', '1–9'], action: 'Trigger any visible result immediately' },
      { keys: ['Tab', '→'], action: 'Open Universal Actions or complete path' },
      { keys: ['Alt', '↑'], action: 'Add selected item to File Buffer' },
      { keys: ['Esc'], action: 'Clear query, step back, or hide' },
    ],
    privacyTitle: 'Zero accounts. Zero telemetry. Fully portable.',
    privacyBody:
      'Your launcher sees every app you open, every file you search, and everything you copy. Octo keeps all configuration, clipboard history, and frecency data strictly on your machine.',
    privacyBullets: [
      'No mandatory cloud account or subscription wall',
      'Installs to %LOCALAPPDATA% without administrator privileges',
      'Portable ZIP edition + SHA256SUMS.txt for reproducible verification',
      'Password-manager window blacklist protects sensitive clipboard entries',
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'How is Octo different from PowerToys Run / Command Palette?',
        a: 'Octo is written in Rust with GPUI (DirectX 11 GPU rendering) rather than .NET/WinUI. It targets under 30 MB idle RAM and under 30 ms wake time without memory leaks or UI stutter, and includes built-in Clipboard History, File Buffer, Snippets, and Everything integration.',
      },
      {
        q: 'Does Octo work as a Spotlight or Alfred alternative on Windows 11?',
        a: 'Yes. Octo brings macOS-style keyboard-first ergonomics — fuzzy app launching, inline calculator, file navigation, File Buffer, Universal Actions, and snippets — natively to Windows 10 and Windows 11.',
      },
      {
        q: 'Do I need administrator rights or an online account to use Octo?',
        a: 'No. The standard installer installs per-user under %LOCALAPPDATA%\\Programs\\Octo without UAC elevation, and a standalone portable ZIP is also provided on GitHub Releases.',
      },
      {
        q: 'How does file search work?',
        a: 'Octo automatically detects voidtools Everything (es.exe) for instant system-wide file search. If Everything is not installed, Octo gracefully falls back to local directory scanning.',
      },
    ],
    ctaTitle: 'Take back your Windows keyboard.',
    ctaSubtitle: 'Download the single-file installer or portable ZIP from GitHub Releases.',
  },
  comparison: {
    metaTitle: 'Octo vs Alfred, Raycast, PowerToys Run & Flow Launcher — Windows Comparison',
    metaDescription:
      'Objective comparison of Windows app launchers: Octo (Rust + GPUI) vs PowerToys Command Palette, Raycast for Windows, and Flow Launcher across RAM, speed, privacy, and features.',
    eyebrow: 'Windows Launcher Comparison',
    h1: 'Alfred & Spotlight alternative for Windows — without the bloat.',
    subtitle:
      'How Octo compares to PowerToys Run / Command Palette, Raycast for Windows, and Flow Launcher on native speed, memory footprint, and local-first privacy.',
    tableHeaders: {
      criterion: 'Capability',
      octo: 'Octo',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Tech Stack',
        octo: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Native + Cloud Platform',
        flow: 'C# / WPF',
      },
      {
        criterion: 'Idle RAM Footprint',
        octo: '< 30 MB target',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Account & Subscription',
        octo: 'None · 100% Free & Local',
        powertoys: 'None (Microsoft)',
        raycast: 'Account / Pro Subscription',
        flow: 'None · Open Source',
      },
      {
        criterion: 'Portable ZIP / No Admin',
        octo: 'Yes (Installer + Portable)',
        powertoys: 'System-wide install',
        raycast: 'Standard installer',
        flow: 'Yes',
      },
      {
        criterion: 'Everything File Search',
        octo: 'Built-in (es.exe + fallback)',
        powertoys: 'Via community plugin',
        raycast: 'Built-in indexing',
        flow: 'Built-in',
      },
      {
        criterion: 'Clipboard History & Buffer',
        octo: 'Dual-pane + File Buffer',
        powertoys: 'Separate Win+V',
        raycast: 'Built-in',
        flow: 'Via plugin',
      },
    ],
    whySwitchTitle: 'Why power users switch to Octo',
    whySwitchCards: [
      {
        title: 'From PowerToys Command Palette',
        body: 'No sluggish transitions or multi-hundred-megabyte memory creep. Octo stays light in the background and renders directly on the GPU.',
      },
      {
        title: 'From Raycast for Windows',
        body: 'Keep your data local with zero mandatory login, zero monthly subscription, and a portable ZIP you can carry to any workstation.',
      },
      {
        title: 'From Flow Launcher',
        body: 'Enjoy 60/120 Hz GPU-accelerated responsiveness, Alfred-style File Buffer & Universal Actions, and zero runtime setup.',
      },
    ],
    backHome: '← Back to Octo Overview',
  },
  benchmarks: {
    metaTitle: 'Octo Performance Benchmarks & Rust + GPUI Architecture',
    metaDescription:
      'Architectural performance targets and methodology for Octo on Windows: <30 ms wake latency, <16 ms keystroke-to-frame, <30 MB idle RAM, and non-blocking indexing.',
    eyebrow: 'Engineering & Performance',
    h1: 'Built for sub-frame latency on Windows.',
    subtitle:
      'Every architectural decision in Octo optimizes for one metric: the milliseconds between pressing Alt + Space and executing your intent.',
    targetsTitle: 'Engineering Performance Targets',
    metrics: [
      {
        metric: 'Hotkey Wake Latency',
        target: '< 30 ms',
        note: 'Hidden resident window avoids cold process startup on every invocation.',
      },
      {
        metric: 'Keystroke-to-Frame',
        target: '< 16 ms',
        note: 'Matches 60 Hz frame budget; generation_id cancels stale background queries.',
      },
      {
        metric: 'Idle Resident Memory',
        target: '< 30 MB',
        note: 'Compiled Rust binary with DirectX 11 GPUI — no embedded Chromium or .NET CLR.',
      },
      {
        metric: 'UI Thread Blocking I/O',
        target: '0 ms',
        note: 'All file scanning, Everything queries, and registry reads run off the UI thread.',
      },
    ],
    architectureTitle: 'How Octo stays fast under load',
    architecturePoints: [
      {
        title: 'Strict UI / Worker Isolation',
        body: 'The GPUI render loop never performs synchronous disk I/O or subprocess calls. Each keystroke increments a generation_id so outdated provider results are discarded immediately.',
      },
      {
        title: 'DirectX 11 GPU Rendering',
        body: 'GPUI renders text and UI primitives on the GPU with crisp high-DPI scaling and multi-monitor cursor-aware placement.',
      },
      {
        title: 'Nucleo Fuzzy Matching + Frecency',
        body: 'Uses the same high-throughput nucleo matcher built for Helix editor, combined with time-decayed frecency persisted locally.',
      },
    ],
    reproduceTitle: 'Build & Verify Locally',
    reproduceIntro:
      'Inspect the source and build a release binary on Windows with Rust (stable-x86_64-pc-windows-msvc) and VS Build Tools:',
    backHome: '← Back to Octo Overview',
  },
  footer: {
    tagline: 'Native Windows app launcher built with Rust + GPUI. Fast, keyboard-first, and local-first.',
    languagesHeading: 'Languages',
    linksHeading: 'Resources',
    licenseNote: 'Octo for Windows 10 & 11 (x64).',
  },
};
