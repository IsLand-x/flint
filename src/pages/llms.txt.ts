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
  - Built-in macOS-style Spacebar Quick Look (Space in File Explorer, Desktop, Open/Save dialogs, or Flint): previews PDFs (WinRT), Excel/CSV, Word/PowerPoint, Markdown, Syntax-Highlighted Code (syntect), Images, Audio/Video (MediaFoundation), Archives, Folders, and .lnk shortcuts instantaneously without waiting 3–5 seconds for heavy apps to launch, with live ↑/↓ file switching
  - Global Universal Actions (Win + Alt + \\): act immediately on any highlighted text in any app or selected file in Explorer/Desktop (web search including European privacy search engines Ecosia, Qwant, Startpage, and DuckDuckGo alongside Google/GitHub/Wikipedia, open URL/path, evaluate math, Quick Look, open terminal at folder, File Buffer batch actions)
  - 10-Browser Bookmark Search (Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia, Yandex) + Ephemeral URL History with configurable auto-expiry
  - Instant Disk & Folder Search: UFFS (open-source Rust NTFS MFT engine) paired with Flint's zero-setup built-in folder indexer and interactive ~ / \\ folder browser
  - Dual-Pane Clipboard History (Win + Alt + C, text & screenshots, automatic password-manager exclusion)
  - Dynamic Snippets (;snip), Inline Calculator, System Commands, 11 built-in UI languages across Europe & Asia (EN, DE, FR, ES, IT, NL, PL, PT, SV, ZH-CN, ZH-TW), and 6 restrained themes with hot-reload TOML configuration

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
