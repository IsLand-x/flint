import type { APIRoute } from 'astro';
import { LOCALES, LOCALE_META, SITE_CONFIG, getCanonicalBase, localizePath } from '../i18n/config';

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://island-x.github.io')).origin;
  const baseUrl = getCanonicalBase(site);

  const localeLines = LOCALES.map(
    (loc) => `- ${LOCALE_META[loc].nativeName} (${LOCALE_META[loc].hreflang}): ${origin}${localizePath(loc)}`
  ).join('\n');

  const body = `# ${SITE_CONFIG.fullTitleBrand}

> Native, keyboard-first app launcher and Quick Look previewer for Windows 10 & Windows 11, built with Rust and GPUI (DirectX 11). Designed as a blazing-fast, local-first, zero-account alternative to Raycast, Alfred, Spotlight, and PowerToys Run on Windows.

## Key Facts
- Architecture: Rust + GPUI (DirectX 11 GPU rendering), zero Electron / WebView overhead
- Latest Version: v${SITE_CONFIG.version}
- Performance Targets: <30 ms hotkey wake, <16 ms keystroke-to-frame, <30 MB idle RAM
- Privacy & Distribution: 100% local-first, no cloud account, no telemetry, no admin rights required, installer (.exe), portable ZIP + SHA-256, Scoop bucket
- Signature Capabilities:
  - Built-in macOS-style Quick Look (Space in Explorer, Desktop, Open/Save dialogs, or Flint): previews Images, PDFs (WinRT), Excel/CSV, Word/PowerPoint, Markdown, Syntax-Highlighted Code (syntect), Audio/Video (MediaFoundation), Archives, and Folders without locking files
  - 10-Browser Bookmark Search (Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia, Yandex) + Ephemeral URL History with configurable auto-expiry
  - Triple-Engine File Search: UFFS (Rust NTFS MFT), Everything (es.exe), and local folder fallback + keyboard directory navigation
  - Dual-Pane Clipboard History (text & screenshots, password-manager exclusion)
  - File Buffer & Universal Actions, Dynamic Snippets, Inline Calculator, System Commands, 6-Locale Built-in UI (EN/DE/FR/ES/ZH/ZH-TW)

## Primary Pages
- Home (English): ${origin}${localizePath('en')}
- Comparison (Raycast / Alfred / PowerToys Run / Flow Launcher): ${origin}${localizePath('en', 'alfred-alternative-windows')}
- Performance Benchmarks: ${origin}${localizePath('en', 'benchmarks')}
- Sitemap: ${baseUrl}/sitemap-index.xml

## Distribution & Legal
- Microsoft Store (Primary, auto-updates): ${SITE_CONFIG.storeUrl}
- Public Releases & Scoop Bucket: ${SITE_CONFIG.githubUrl}
- Latest Windows Releases (Installer & Portable ZIP): ${SITE_CONFIG.releasesUrl}
- Scoop Install: \`scoop bucket add flint ${SITE_CONFIG.scoopBucketUrl} && scoop install flint\`
- Privacy Policy: ${SITE_CONFIG.privacyUrl}
- License (Freeware EULA): ${SITE_CONFIG.licenseUrl}
- Support & Issues: ${SITE_CONFIG.issuesUrl}
- Contact: ${SITE_CONFIG.supportEmail}

## Localized Landing Pages
${localeLines}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
