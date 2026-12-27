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
      'Instant keyboard-first Windows launcher with built-in Quick Look, 10-browser bookmarks, UFFS/Everything search, and clipboard history. Rust + GPUI, <30ms wake, <30MB RAM, 100% local.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100% Local',
    h1: 'The native Windows launcher with built-in Quick Look.',
    subtitle:
      'Wake in <30 ms under 30 MB RAM, press Space in File Explorer to preview any file without locking it, and stay 100% local — no cloud account, no subscription.',
    primaryCta: 'Get it from Microsoft Store',
    secondaryCta: 'Compare Alternatives',
    installNote: 'Free · Official Microsoft Store auto-updates · Windows 10 & 11 (x64) · Zero telemetry',
    demoQuery: 'report',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Instant Results · Frecency & Quick Look',
    demoItems: [
      { icon: 'QL', name: 'quarterly-report.pdf', sub: 'UFFS · Press Space for native WinRT Quick Look', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Edge & Chrome Bookmarks · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Clipboard History (Text & Screenshots)', sub: 'Win + Alt + C · Dual-pane preview, skips password managers', badge: 'Alt+3' },
      { icon: '=', name: '= 149 EUR in USD', sub: 'Inline Calculator · Enter to copy result', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Open',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Actions',
    statsTitle: 'Engineered for sub-frame speed',
    stats: [
      { value: '< 30 ms', label: 'Hotkey Wake', detail: 'Resident DirectX 11 GPU window' },
      { value: '< 16 ms', label: 'Keystroke to Frame', detail: 'Non-blocking worker architecture' },
      { value: '< 30 MB', label: 'Idle Memory', detail: 'No Electron, no WebView, no .NET CLR' },
      { value: '100%', label: 'Local-First', detail: 'Zero accounts, zero telemetry, portable' },
    ],
    featuresTitle: 'Everything Windows power users miss from macOS — built natively',
    featuresSubtitle:
      'One compiled Rust binary that replaces your launcher, Quick Look tool, clipboard manager, and bookmark search.',
    bento: {
      quicklook: {
        tag: 'Built-In Quick Look · Space',
        title: 'Press Space to preview anything — right in File Explorer',
        description:
          'Native macOS-style Quick Look without installing another app. Previews PDFs (WinRT), Excel/CSV, Word & PowerPoint, Markdown, syntax-highlighted code (syntect), images, audio/video, ZIP archives, and folders — without ever locking files.',
      },
      bookmarks: {
        tag: '10 Browsers + Smart URL Memory',
        title: 'Unified Browser Bookmarks & Ephemeral URLs',
        description:
          'Search bookmarks across Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia, and Yandex. Typed domains and localhost URLs are remembered temporarily with configurable auto-expiry.',
      },
      files: {
        tag: 'Triple-Engine File Search',
        title: 'UFFS, Everything (es.exe) & Local Fallback',
        description:
          'Supports Rust NTFS MFT indexing (UFFS), voidtools Everything, and automatic local directory fallback — plus keyboard folder traversal with ~ and \\.',
      },
      clipboard: {
        tag: 'Dual-Pane Clipboard',
        title: 'Text & Screenshot History',
        description:
          'Press Win + Alt + C to browse copied text and screenshots locally, automatically exclude password managers, and paste directly back with Enter.',
      },
      buffer: {
        tag: 'Alfred-Style Workflow',
        title: 'File Buffer & Universal Actions',
        description:
          'Stage multiple files with Alt + ↑, then press → to open, reveal in Explorer, open a terminal, copy paths, or run as administrator.',
      },
      snippetsCalc: {
        tag: 'Snippets, Calc & System',
        title: 'Dynamic Placeholders, Inline Math & Controls',
        description:
          'Expand {date}, {time}, and {clipboard} snippets, evaluate math and unit conversions inline, or trigger lock, sleep, and scheduled shutdown.',
      },
      i18nThemes: {
        tag: '6 Built-In Locales & Themes',
        title: 'Native European & Chinese UI Out of the Box',
        description:
          'Compiles English, German, French, Spanish, Simplified & Traditional Chinese directly into the binary with auto system detection plus Dark, Light, Nord, and Catppuccin themes.',
      },
    },
    shortcutsTitle: 'One consistent keymap for everything',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Toggle Flint anywhere' },
      { keys: ['Space'], action: 'Quick Look selected file in Explorer or Flint' },
      { keys: ['Win', 'Alt', 'C'], action: 'Open dual-pane clipboard history' },
      { keys: ['Alt', '1–9'], action: 'Launch any visible result immediately' },
      { keys: ['Tab', '→'], action: 'Open Universal Actions or complete path' },
      { keys: ['Alt', '↑'], action: 'Stage file into File Buffer' },
    ],
    privacyTitle: 'Zero accounts. Zero telemetry. Fully portable.',
    privacyBody:
      'Your launcher touches every app, file, bookmark, and clipboard entry you use. Flint keeps 100% of your configuration, history, and frecency data strictly on your machine.',
    privacyBullets: [
      'No cloud account, no sign-in wall, no monthly subscription',
      'Installs to %LOCALAPPDATA%\\Programs\\Flint without admin rights',
      'Standalone Portable ZIP + SHA256SUMS.txt on every release',
      'Automatic password-manager window blacklist for clipboard safety',
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'How is Flint different from PowerToys Run / Command Palette and Raycast?',
        a: 'Flint is written in pure Rust + GPUI (DirectX 11), targeting <30 MB idle RAM and <30 ms wake with zero cloud account or subscription. Unlike other launchers, it also ships with native Explorer Quick Look (Space) and 10-browser bookmark search out of the box.',
      },
      {
        q: 'Does Quick Look work inside Windows File Explorer too?',
        a: 'Yes. Select any file or folder in Windows File Explorer and press Space to preview PDFs, Office docs, spreadsheets, syntax-highlighted code, images, media, or archives — using shared read handles so files are never locked.',
      },
      {
        q: 'Which file search engines does Flint support?',
        a: 'Flint supports UFFS (open-source Rust NTFS MFT engine), voidtools Everything (es.exe), and automatically falls back to local directory scanning when neither is installed.',
      },
      {
        q: 'Do I need administrator privileges to install Flint?',
        a: 'No. The single-file installer installs per-user under %LOCALAPPDATA%\\Programs\\Flint without UAC prompts, and a portable ZIP archive is included with every release.',
      },
    ],
    ctaTitle: 'Fast, native, and yours to keep.',
    ctaSubtitle: 'Install Flint v0.2.1 from the Microsoft Store for automatic updates, or grab the standalone portable ZIP below.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run & Flow Launcher — Comparison',
    metaDescription:
      'Objective comparison of Windows app launchers: Flint (Rust + GPUI) vs Raycast for Windows, PowerToys Command Palette, and Flow Launcher.',
    eyebrow: 'Windows Launcher Comparison',
    h1: 'Raycast & Alfred ergonomics for Windows — natively in Rust.',
    subtitle:
      'Compare Flint v0.2.1 against PowerToys Run / Command Palette, Raycast for Windows, and Flow Launcher across memory, Quick Look, bookmarks, and privacy.',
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
        flint: 'Yes (PDF, Office, Code, Media)',
        powertoys: 'Separate Peek utility',
        raycast: 'No Explorer Space preview',
        flow: 'Via third-party plugin',
      },
      {
        criterion: 'Browser Bookmarks',
        flint: '10 browsers + URL history',
        powertoys: 'Via plugin',
        raycast: 'Via extensions',
        flow: 'Basic Edge/Chrome/Firefox',
      },
      {
        criterion: 'File Search Engine',
        flint: 'UFFS + Everything + Local',
        powertoys: 'Windows Search / plugin',
        raycast: 'Built-in indexing',
        flow: 'Everything',
      },
      {
        criterion: 'Account & Subscription',
        flint: 'None · 100% Free & Local',
        powertoys: 'None (Microsoft)',
        raycast: 'Account / Pro Subscription',
        flow: 'None · Open Source',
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
        body: 'Eliminate sluggish animations and memory creep. Flint stays under 30 MB, renders on DirectX 11, and bundles Quick Look and Clipboard History.',
      },
      {
        title: 'From Raycast for Windows',
        body: 'Keep every query, bookmark, and clipboard item 100% local with no login wall, no monthly subscription, and a portable ZIP.',
      },
      {
        title: 'From Flow Launcher',
        body: 'Move to native 60/120 Hz GPU rendering, built-in Quick Look across 10+ file formats, and UFFS + Everything file search.',
      },
    ],
    backHome: '← Back to Flint Overview',
  },
  benchmarks: {
    metaTitle: 'Flint Performance Benchmarks & Rust + GPUI Architecture',
    metaDescription:
      'Architectural performance targets for Flint on Windows: <30 ms wake, <16 ms keystroke-to-frame, <30 MB idle RAM, non-locking Quick Look, and zero UI-thread I/O.',
    eyebrow: 'Engineering & Performance',
    h1: 'Built for sub-frame latency on Windows.',
    subtitle:
      'Every architectural choice in Flint optimizes the milliseconds between pressing Alt + Space (or Space for Quick Look) and seeing the rendered frame.',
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
        metric: 'UI Thread Blocking I/O',
        target: '0 ms',
        note: 'UFFS, Everything, bookmark parsing, and Quick Look decoding run off-thread.',
      },
    ],
    architectureTitle: 'How Flint stays fast under load',
    architecturePoints: [
      {
        title: 'Strict UI / Worker Isolation',
        body: 'The GPUI render thread never executes synchronous disk I/O or subprocess calls. Every keystroke bumps a generation_id to drop outdated queries.',
      },
      {
        title: 'Native WinRT & MediaFoundation',
        body: 'Quick Look decodes PDFs via Windows.Data.Pdf, spreadsheets via calamine, and code via syntect using shared-read handles that never lock files.',
      },
      {
        title: 'Nucleo Fuzzy Matching + Frecency',
        body: 'Combines Helix’s high-throughput nucleo-matcher with locally persisted time-decayed frecency across apps, bookmarks, and commands.',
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
    licenseNote: 'Flint v0.2.1 for Windows 10 & 11 (x64).',
  },
};
