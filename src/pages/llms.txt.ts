import type { APIRoute } from 'astro';
import { LOCALES, LOCALE_META, SITE_CONFIG, localizePath } from '../i18n/config';

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://octo-launcher.dev')).origin;

  const localeLines = LOCALES.map(
    (loc) => `- ${LOCALE_META[loc].nativeName} (${LOCALE_META[loc].hreflang}): ${origin}${localizePath(loc)}`
  ).join('\n');

  const body = `# ${SITE_CONFIG.fullTitleBrand}

> Native, keyboard-first app launcher for Windows 10 & Windows 11, built with Rust and GPUI (DirectX 11). Designed as a fast, local-first, zero-account alternative to Alfred, Spotlight, PowerToys Run, and Raycast on Windows.

## Key Facts
- Architecture: Rust + GPUI (DirectX 11 GPU rendering), zero Electron / WebView overhead
- Performance Targets: <30 ms hotkey wake, <16 ms keystroke-to-frame, <30 MB idle RAM
- Privacy & Distribution: 100% local-first, no cloud account, no telemetry required, no admin privileges needed, portable ZIP available
- Core Capabilities: App launch, Everything (es.exe) instant file search, directory navigation, clipboard history (text & screenshots), snippets with dynamic placeholders, calculator & unit converter, web search keywords, file buffer & universal actions, system commands

## Primary Pages
- Home (English): ${origin}/
- Comparison (Alfred / Raycast / PowerToys Run / Flow Launcher): ${origin}/alfred-alternative-windows/
- Performance Benchmarks: ${origin}/benchmarks/
- GitHub Repository: ${SITE_CONFIG.githubUrl}
- Latest Windows Releases: ${SITE_CONFIG.releasesUrl}

## Localized Landing Pages
${localeLines}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
