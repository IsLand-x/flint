import type { Dictionary } from './types';

export const zhCn: Dictionary = {
  nav: {
    home: '概览',
    comparison: '竞品对比',
    benchmarks: '性能基准',
    download: '立即下载',
    github: 'GitHub',
    languageLabel: '语言',
  },
  home: {
    metaTitle: 'Flint — Windows 11 原生极速启动器与空格预览 Quick Look（Rust + GPUI）',
    metaDescription:
      '基于 Rust + GPUI（DirectX 11）打造的 Windows 键盘优先启动器：内置资源管理器空格 Quick Look 预览、Win+Alt+\\ 全局通用动作、10 款浏览器书签搜索、UFFS 全盘秒搜与双栏剪贴板。<30ms 唤醒，<30MB 内存，纯本地免账号。',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100% 本地',
    h1: '内置 Quick Look 的原生 Windows 启动器。',
    subtitle:
      '<30 ms 唤醒、<30 MB 内存，在资源管理器或桌面按一下空格立即预览文件（告别苦等大型软件启动），按 Win + Alt + \\ 对任意选中文本或文件一键执行动作——零账号、零订阅、纯本地运行。',
    primaryCta: '从 Microsoft Store 获取',
    secondaryCta: '查看竞品对比',
    installNote: '免费 · 支持 Microsoft Store 自动更新 · Windows 10 & 11 (x64) · 零遥测',
    demoQuery: 'report',
    demoHint: 'Alt + Space',
    demoSectionLabel: '实时结果 · Frecency 排序与 Quick Look 预览',
    demoItems: [
      { icon: 'QL', name: 'quarterly-report.pdf', sub: 'UFFS · 按空格键秒开原生 WinRT Quick Look 预览', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Edge & Chrome 书签 · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: '剪贴板历史（文本与截图）', sub: 'Win + Alt + C · 双栏预览，自动跳过密码管理器', badge: 'Alt+3' },
      { icon: '=', name: '= 2^10 + sqrt(144)', sub: '内置计算器 · 1036 · 回车复制结果', badge: 'Alt+4' },
    ],
    demoFooterOpen: '打开',
    demoFooterQuickLook: '空格预览',
    demoFooterActions: '通用动作',
    statsTitle: '为单帧以内的肌肉记忆而生',
    stats: [
      { value: '< 30 ms', label: '热键唤醒', detail: 'DirectX 11 常驻 GPU 窗口' },
      { value: '< 16 ms', label: '按键首帧', detail: '严格异步 Worker 隔离不掉帧' },
      { value: '< 30 MB', label: '空闲内存', detail: '零 Electron、零 WebView、零 .NET' },
      { value: '100%', label: '纯本地运行', detail: '无账号、无遥测、支持便携 ZIP' },
    ],
    featuresTitle: '把 macOS 最顺手的键盘效率体验原生带到 Windows',
    featuresSubtitle: '一个编译型 Rust 单文件，同时替代效率启动器、空格 Quick Look 预览、全局通用动作、剪贴板管理与书签搜索。',
    bento: {
      quicklook: {
        tag: '内置 Quick Look · 空格直览',
        title: '在资源管理器或桌面按一下空格，免去 3–5 秒软件启动等待',
        description:
          '只是想确认一份文件，不必再苦等 Acrobat、Excel、Word、Premiere、解压工具或 IDE 缓慢启动。按一下空格即可毫秒级直览 PDF（WinRT）、Excel/CSV、Word 与 PPT、语法高亮代码（syntect）、Markdown、图片、音视频（MediaFoundation）、压缩包、文件夹与 .lnk 快捷方式——预览窗口不关，直接按 ↑ / ↓ 就能丝滑连续翻看整个文件夹。',
      },
      bookmarks: {
        tag: '10 款浏览器书签 + 智能网址记忆',
        title: '统一书签搜索与可过期临时网址',
        description:
          '默认搜索 Edge、Chrome、Brave、Firefox、Vivaldi、Opera/GX、Zen、Dia、Ardia、Yandex 书签；输入过的域名与 localhost 地址支持按天自动过期清理（如 3/7 天）。',
      },
      files: {
        tag: 'UFFS NTFS MFT + 内置目录索引',
        title: '亚毫秒级全盘文件搜索与 ~ / \\ 交互式目录穿梭',
        description:
          '由开源 Rust NTFS MFT 引擎（UFFS）配合 Flint 零配置内置本地目录索引与 ~ / \\ 实时路径浏览器驱动——无需额外安装任何第三方桌面搜索工具，开箱即享亚毫秒全盘秒搜。',
      },
      clipboard: {
        tag: '双栏剪贴板历史',
        title: '文本与截图本地预览、一键回贴',
        description:
          '按下 Win + Alt + C 双栏浏览历史文本与截图，自动跳过密码管理器窗口，按下 Enter 直接贴回上一个活动窗口。',
      },
      buffer: {
        tag: 'Alfred 式批量工作流',
        title: '文件暂存区（File Buffer）与面板动作',
        description:
          '按 Alt + ↑ 跨目录收集多个文件加入暂存区，再按 → 批量打开、资源管理器定位、在此处开终端、复制路径或以管理员身份运行。',
      },
      snippetsCalc: {
        tag: '文本片段、计算器与系统指令',
        title: '动态占位符、内联计算与定时控制',
        description:
          '输入 ;snip 展开 {date} / {time} / {clipboard} 动态模板，在搜索框直接计算科学函数、十六进制/二进制与数学表达式，或一键执行睡眠、重启、定时关机与 TOML 热重载。',
      },
      universalActions: {
        tag: '全局选中即执行 · Win + Alt + \\',
        title: '对任意选中文本与文件一键触发通用动作（Universal Actions）',
        description:
          '无论是在浏览器、编辑器、聊天窗口里划选一段文字，还是在桌面与资源管理器里选中文件，直接按下 Win + Alt + \\ 即可原地接力：一键用 Google / GitHub / 维基百科搜索、直达打开网址或本地路径、就地计算选中的数学表达式、拉起 Quick Look 预览、在该目录打开终端或复制格式化结果，彻底省去反复复制粘贴与切窗口。',
      },
    },
    shortcutsTitle: '一套覆盖全局的肌肉记忆热键',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: '随时唤醒 / 隐藏 Flint' },
      { keys: ['Space'], action: '在资源管理器或桌面秒开 Quick Look（↑ / ↓ 连续切换文件）' },
      { keys: ['Win', 'Alt', '\\'], action: '在任意软件中对当前选中文本或资源管理器文件触发通用动作' },
      { keys: ['Win', 'Alt', 'C'], action: '打开双栏剪贴板与截图历史' },
      { keys: ['Tab', '→'], action: '在启动器内打开通用动作面板或补全路径' },
      { keys: ['Alt', '↑'], action: '将文件加入暂存区（File Buffer）批量处理' },
      { keys: [';snip'], action: '搜索并展开动态文本片段（{date}、{time}、{clipboard}）' },
      { keys: ['Alt', '1–9'], action: '直达执行对应序号结果' },
    ],
    privacyTitle: '零账号、零遥测、真正便携。',
    privacyBody:
      '启动器接触你的应用、文件、书签与剪贴板。Flint 将 100% 的配置、历史与 Frecency 排序数据完全保留在本机。',
    privacyBullets: [
      '无需登录云账号，没有月付订阅墙',
      '默认安装至 %LOCALAPPDATA%\\Programs\\Flint，全程无需管理员权限',
      '每个版本同步提供便携 ZIP 与 SHA256SUMS.txt 校验文件',
      '内置密码管理器窗口自动过滤机制，保护敏感剪贴板内容',
    ],
    faqTitle: '常见问题',
    faqs: [
      {
        q: 'Flint 和 PowerToys Run / Command Palette、Raycast 有什么区别？',
        a: 'Flint 使用纯 Rust + GPUI（DirectX 11）编写，常驻内存 <30MB、唤醒 <30ms，零云账号零订阅；开箱即内置资源管理器空格 Quick Look 预览、Win + Alt + \\ 全局选中通用动作，以及 10 款浏览器书签搜索。',
      },
      {
        q: 'Quick Look 空格预览在 Windows 资源管理器和桌面上能直接用吗？',
        a: '可以。在资源管理器或桌面上选中任意文件按空格，即可瞬间预览 PDF、Excel/Word/PPT、语法高亮代码、Markdown、图片、音视频、ZIP 压缩包与 .lnk 快捷方式——再也不用等重型软件启动 3–5 秒，保持预览窗口打开时按 ↑ / ↓ 就能连续翻看下一个文件。',
      },
      {
        q: 'Flint 的全盘文件搜索需要安装第三方软件吗？',
        a: '完全不需要。Flint 内置开源 Rust NTFS MFT 引擎（UFFS）实现亚毫秒级全盘检索，并配合零配置内置目录索引与 ~ / \\ 交互式路径浏览器，无需安装任何外部桌面搜索工具。',
      },
      {
        q: '安装需要管理员权限吗？',
        a: '不需要。安装包默认安装到 %LOCALAPPDATA%\\Programs\\Flint 免 UAC 弹窗，并同步提供免安装便携 ZIP。',
      },
    ],
    ctaTitle: '快、原生，数据只属于你自己。',
    ctaSubtitle: '通过 Microsoft Store 安装 Flint v0.3.0 获取自动更新，或在下方下载独立便携版 ZIP。',
  },
  comparison: {
    metaTitle: 'Flint 对比 Raycast Windows、PowerToys Run 与 Flow Launcher',
    metaDescription: '客观对比 Windows 效率启动器：Flint（Rust + GPUI）与 Raycast Windows、PowerToys Command Palette、Flow Launcher。',
    eyebrow: 'Windows 启动器横向对比',
    h1: '把 Raycast 与 Alfred 的顺手体验用 Rust 原生带到 Windows。',
    subtitle: '从内存占用、空格 Quick Look、Win + Alt + \\ 全局通用动作、浏览器书签、文件搜索与隐私策略全面对比主流启动器。',
    tableHeaders: { criterion: '对比维度', flint: 'Flint', powertoys: 'PowerToys Run / CmdPal', raycast: 'Raycast Windows', flow: 'Flow Launcher' },
    rows: [
      { criterion: '技术栈', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: '原生 + 云平台', flow: 'C# / WPF' },
      { criterion: '空闲内存目标', flint: '< 30 MB', powertoys: '100–400+ MB', raycast: '150–350+ MB', flow: '约 80–120 MB' },
      { criterion: '内置空格 Quick Look', flint: '内置（15+ 格式，支持 ↑/↓ 连看）', powertoys: '需单独开 Peek 工具', raycast: '不支持资源管理器空格预览', flow: '需第三方插件' },
      { criterion: '全局通用动作（选中文本/文件）', flint: '内置 Win + Alt + \\ 全局触发 + 暂存区', powertoys: '无全局选中动作热键', raycast: '仅命令扩展（无文件暂存区）', flow: '无全局选中动作热键' },
      { criterion: '浏览器书签搜索', flint: '10 款浏览器 + 临时网址记忆', powertoys: '需插件', raycast: '需扩展', flow: '基础 Edge/Chrome/Firefox' },
      { criterion: '文件搜索引擎', flint: 'UFFS（Rust NTFS MFT）+ 内置索引 + ~ / \\', powertoys: 'Windows 搜索 / 插件', raycast: '内置索引', flow: 'Windows 索引 / 外部工具' },
      { criterion: '账号、主题与界面语言', flint: '免账号 · 6 套主题 · 内置 11 种界面语言', powertoys: '无（微软套件）', raycast: '需账号 / Pro 订阅', flow: '无 · 开源免费' },
      { criterion: '便携版 / 免管理员', flint: '支持（安装包 + 便携 ZIP）', powertoys: '系统级安装', raycast: '标准安装', flow: '支持' },
    ],
    whySwitchTitle: '为什么效率玩家与开发者转向 Flint',
    whySwitchCards: [
      { title: '从 PowerToys Command Palette 切换', body: '告别动画粘滞与 300+ MB 内存膨胀，Flint 常驻 <30MB，把空格 Quick Look、剪贴板与 Win + Alt + \\ 通用动作合二为一。' },
      { title: '从 Raycast Windows 切换', body: '获得媲美 macOS Alfred 的 Win + Alt + \\ 全局选中动作与文件暂存区，同时 100% 本地免登录、免订阅，自带便携 ZIP。' },
      { title: '从 Flow Launcher 切换', body: '升级到 60/120Hz DirectX 11 GPU 渲染、支持 ↑/↓ 连续翻看的 15+ 格式空格预览，以及零配置 UFFS NTFS MFT 全盘秒搜。' },
    ],
    backHome: '← 返回 Flint 概览',
  },
  benchmarks: {
    metaTitle: 'Flint 性能基准与 Rust + GPUI 架构解析',
    metaDescription: '了解 Flint 在 Windows 上的性能目标与架构：<30ms 热键唤醒、<16ms 按键首帧、<30MB 常驻内存、毫秒级免启动软件的 Quick Look 与 0ms UI 阻塞。',
    eyebrow: '工程与性能基准',
    h1: '为单帧以内的键盘响应而设计。',
    subtitle: 'Flint 的每一项底层设计，都围绕从按下 Alt + Space、空格或 Win + Alt + \\ 到画面渲染的毫秒体验展开。',
    targetsTitle: '核心性能工程目标',
    metrics: [
      { metric: '热键唤醒延迟', target: '< 30 ms', note: '常驻隐藏 GPUI 窗口彻底避免进程冷启动。' },
      { metric: '按键到首帧结果', target: '< 16 ms', note: '对齐 60Hz 单帧预算，generation_id 自动丢弃过期查询。' },
      { metric: '空闲常驻内存', target: '< 30 MB', note: '原生 Rust + DirectX 11 编译产物，零 Chromium / .NET。' },
      { metric: 'UI 线程磁盘 I/O', target: '0 ms', note: 'UFFS MFT 检索、内置目录索引、书签解析与 Quick Look 解码全部在后台线程完成。' },
    ],
    architectureTitle: '高负载下依然流畅的三大原因',
    architecturePoints: [
      { title: '严格的 UI / Worker 线程隔离', body: 'GPUI 渲染线程绝不执行同步磁盘 I/O；每次输入递增 generation_id，过期结果即时丢弃。' },
      { title: '进程内原生 WinRT 与 MediaFoundation 直览', body: 'Quick Look 直接通过 Windows.Data.Pdf、calamine、MediaFoundation 与 syntect 在毫秒内完成渲染，免去启动 Acrobat / Excel / IDE 的 3–5 秒等待，并实时响应 ↑ / ↓ 切换。' },
      { title: 'Nucleo 模糊匹配 + 本地 Frecency', body: '结合高性能 nucleo 匹配引擎与跨应用、文件、书签的本地 Frecency 排序。' },
    ],
    checksumComment: '# 或校验安装包 SHA256 哈希',
    reproduceTitle: '本地源码构建与实测',
    reproduceIntro: '在 Windows 上使用 Rust（stable-x86_64-pc-windows-msvc）与 VS Build Tools 构建 Release 版本：',
    backHome: '← 返回 Flint 概览',
  },
  footer: {
    tagline: '基于 Rust + GPUI 构建的 Windows 原生启动器与 Quick Look。极速、键盘优先、纯本地。',
    languagesHeading: '多语言版本',
    linksHeading: '相关链接',
    githubReleases: 'GitHub 发布页', privacy: '隐私政策', license: '许可协议 (EULA)', support: '支持',
    licenseNote: 'Flint v0.3.0 适用于 Windows 10 & 11 (x64)。',
  },
};
