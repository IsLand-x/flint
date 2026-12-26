import type { Dictionary } from './types';

export const zhCn: Dictionary = {
  nav: {
    home: '首页',
    comparison: '竞品对比',
    benchmarks: '性能基准',
    download: '立即下载',
    github: 'GitHub',
    languageLabel: '语言',
  },
  home: {
    metaTitle: 'Octo — Windows 11 原生极速效率启动器（Rust + GPUI · Alfred / Spotlight 替代品）',
    metaDescription:
      '使用 Rust + GPUI（DirectX 11）打造的 Windows 键盘优先启动器：<30ms 唤醒、<30MB 内存，内置 Everything 秒搜、剪贴板历史、文本片段与计算器，纯本地免账号支持便携版。',
    eyebrow: 'Rust + GPUI · DirectX 11 原生渲染 · Windows 10 & 11',
    h1: '为 Windows 打造的毫秒级本地效率启动器。',
    subtitle:
      '按下 Alt + Space，即刻启动应用、联动 Everything 秒搜文件、回溯剪贴板与截图、展开文本片段与计算——唤醒 <30ms、常驻 <30MB、零云端账号。',
    primaryCta: '下载 Windows 安装包',
    secondaryCta: '查看竞品对比',
    installNote: '免费 · 无需管理员权限 · 提供便携 ZIP 版与 SHA-256 校验文件',
    demoPlaceholder: '搜索应用、文件、剪贴板、=计算器或网页…',
    demoHint: 'Alt + Space',
    demoItems: [
      { name: 'Visual Studio Code', sub: '应用程序 · Frecency 常用第 1', badge: 'Alt+1' },
      { name: 'Everything: 季度复盘报告.pdf', sub: 'C:\\Users\\Work\\Docs\\季度复盘报告.pdf', badge: 'Alt+2' },
      { name: '= 149 EUR in CNY', sub: '内置计算器 · 回车复制结果', badge: 'Alt+3' },
      { name: '剪贴板历史（文本与截图预览）', sub: 'Win + Alt + C · 双栏预览一键回贴', badge: 'Alt+4' },
    ],
    statsTitle: '为“零卡顿肌肉记忆”而生',
    stats: [
      { value: '< 30 ms', label: '热键唤醒', detail: 'DirectX 11 常驻隐藏窗口秒显' },
      { value: '< 16 ms', label: '按键首帧', detail: '异步线程隔离，打字绝不掉帧' },
      { value: '< 30 MB', label: '空闲内存', detail: '告别 Electron / WebView 臃肿' },
      { value: '100%', label: '纯本地运行', detail: '无账号、无订阅、支持便携 ZIP' },
    ],
    featuresTitle: '把 Alfred 与 Spotlight 的顺手体验原生带到 Windows',
    featuresSubtitle: '面向开发者与键盘重度用户，兼顾原生性能、高刷流畅度与本地隐私。',
    features: [
      {
        tag: '应用搜索与 Frecency',
        title: '越用越懂你的模糊匹配',
        description:
          '内置 nucleo 高速模糊匹配与本地 Frecency（频率 + 时间衰减）排序，常用软件两三个字母直达。',
      },
      {
        tag: '文件搜索与目录穿梭',
        title: 'Everything (es.exe) + 键盘目录浏览',
        description:
          '自动检测并调用 voidtools Everything 实现毫秒级全盘搜索，支持 ~ / \\ 路径穿梭与 * 通配符过滤。',
      },
      {
        tag: '剪贴板历史',
        title: '双栏文本与截图预览',
        description:
          '本地记录复制的文本与截图，自动跳过密码管理器窗口，按下 Enter 一键回贴到上一个活动窗口。',
      },
      {
        tag: '文件暂存与通用动作',
        title: 'Alfred 式 File Buffer + Universal Actions',
        description:
          '按 Alt + ↑ 将多个文件加入暂存区，按 → 批量打开动作菜单：资源管理器定位、打开终端、复制路径或管理员运行。',
      },
      {
        tag: '文本片段与计算器',
        title: '动态 Snippets、数学计算与单位换算',
        description:
          '支持 {date} / {time} / {clipboard} 动态占位符展开，并基于 fend-core 原生支持进制与单位换算。',
      },
      {
        tag: '系统指令与主题',
        title: '系统控制与多套原生主题',
        description:
          '锁屏、睡眠、定时关机/重启、清空回收站、TOML 热重载配置，内置 Dark / Light / Nord / Catppuccin 主题。',
      },
    ],
    shortcutsTitle: '一套克制、统一的键盘热键',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: '随时唤醒 / 隐藏 Octo' },
      { keys: ['Win', 'Alt', 'C'], action: '打开双栏剪贴板历史' },
      { keys: ['Alt', '1–9'], action: '直达执行对应序号结果' },
      { keys: ['Tab', '→'], action: '打开通用动作面板或补全路径' },
      { keys: ['Alt', '↑'], action: '加入文件暂存区（File Buffer）' },
      { keys: ['Esc'], action: '清空输入、返回上级或隐藏' },
    ],
    privacyTitle: '零账号、零云端强制绑定、真正便携。',
    privacyBody:
      '启动器会接触你打开的每一个应用和复制的每一段内容。Octo 将所有配置、剪贴板历史与排序数据完全保留在本机。',
    privacyBullets: [
      '无需登录云账号，没有月付订阅墙',
      '默认安装至 %LOCALAPPDATA%，全程无需管理员权限',
      '同步提供便携版 ZIP 与 SHA256SUMS.txt 校验文件',
      '内置密码管理器窗口标题黑名单，保护敏感剪贴板内容',
    ],
    faqTitle: '常见问题',
    faqs: [
      {
        q: 'Octo 和 PowerToys Run / Command Palette 有什么区别？',
        a: 'Octo 使用 Rust + GPUI（DirectX 11 GPU 渲染）构建而非 .NET/WinUI，目标常驻内存 <30MB、唤醒 <30ms，避免长时间挂机后的内存飙升与卡顿，并自带剪贴板历史、文件暂存区、Snippets 与 Everything 联动。',
      },
      {
        q: '适合作为 Windows 11 上的 Alfred / Spotlight 替代品吗？',
        a: '非常适合。Octo 原生复刻了 Alfred 式的 File Buffer、Universal Actions、双栏剪贴板与快捷网页搜索，并深度适配 Windows 高 DPI、多显示器与中文 IME。',
      },
      {
        q: '安装需要管理员权限或注册账号吗？',
        a: '不需要。安装包默认安装到当前用户的 %LOCALAPPDATA%\\Programs\\Octo 目录，免 UAC 弹窗；同时提供免安装便携 ZIP。',
      },
      {
        q: '没有安装 Everything 也能搜文件吗？',
        a: '可以。Octo 会自动检测本机的 Everything (es.exe)；若未安装，会自动平滑回退到常用本地目录扫描。',
      },
    ],
    ctaTitle: '让 Windows 键盘效率回到毫秒时代。',
    ctaSubtitle: '前往 GitHub Releases 下载单文件安装包或便携 ZIP。',
  },
  comparison: {
    metaTitle: 'Octo 对比 PowerToys Run、Raycast Windows 与 Flow Launcher',
    metaDescription:
      '客观对比 Windows 主流效率启动器：Octo（Rust + GPUI）与 PowerToys Command Palette、Raycast Windows、Flow Launcher 在内存、响应速度、隐私与便携性上的差异。',
    eyebrow: 'Windows 启动器横向对比',
    h1: '轻快、无负担的 Windows Alfred / Spotlight 替代品。',
    subtitle: '从技术栈、常驻内存、账号策略与内置能力看 Octo 与主流启动器的区别。',
    tableHeaders: {
      criterion: '对比维度',
      octo: 'Octo',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: '技术栈',
        octo: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: '原生 + 云平台',
        flow: 'C# / WPF',
      },
      {
        criterion: '空闲常驻内存',
        octo: '目标 < 30 MB',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '约 80–120 MB',
      },
      {
        criterion: '账号与订阅',
        octo: '无账号 · 纯本地免费',
        powertoys: '无（微软套件）',
        raycast: '需账号 / Pro 订阅',
        flow: '无 · 开源免费',
      },
      {
        criterion: '便携版 / 免管理员',
        octo: '支持（安装包 + 便携 ZIP）',
        powertoys: '系统级安装',
        raycast: '标准安装',
        flow: '支持',
      },
      {
        criterion: 'Everything 文件搜索',
        octo: '内置（es.exe + 自动回退）',
        powertoys: '需社区插件',
        raycast: '内置索引',
        flow: '内置',
      },
      {
        criterion: '剪贴板与文件暂存',
        octo: '双栏剪贴板 + File Buffer',
        powertoys: '依赖系统 Win+V',
        raycast: '内置',
        flow: '需额外插件',
      },
    ],
    whySwitchTitle: '为什么极客与开发者转向 Octo',
    whySwitchCards: [
      {
        title: '从 PowerToys Command Palette 切换',
        body: '告别动画粘滞与动辄几百 MB 的内存占用，Octo 常驻轻盈、DirectX 11 原生渲染。',
      },
      {
        title: '从 Raycast Windows 切换',
        body: '数据 100% 留在本机，没有云账号强绑定与月费压力，并可随时使用便携 ZIP 带走。',
      },
      {
        title: '从 Flow Launcher 切换',
        body: '享受 60/120Hz GPU 丝滑渲染、开箱即用的 Alfred 式文件暂存区与通用动作面板。',
      },
    ],
    backHome: '← 返回 Octo 首页',
  },
  benchmarks: {
    metaTitle: 'Octo 性能基准与 Rust + GPUI 架构解析',
    metaDescription:
      '了解 Octo 在 Windows 上的性能工程目标与架构设计：<30ms 热键唤醒、<16ms 按键首帧、<30MB 常驻内存与零阻塞 UI 线程。',
    eyebrow: '工程与性能基准',
    h1: '为单帧以内的键盘响应而设计。',
    subtitle: 'Octo 的每一项底层决策，都围绕“从按下 Alt + Space 到完成操作”的毫秒体验展开。',
    targetsTitle: '核心性能工程目标',
    metrics: [
      {
        metric: '热键唤醒延迟',
        target: '< 30 ms',
        note: '常驻隐藏窗口机制，彻底避免每次呼出的进程冷启动。',
      },
      {
        metric: '按键到首帧结果',
        target: '< 16 ms',
        note: '对齐 60Hz 单帧预算，generation_id 自动丢弃过期异步结果。',
      },
      {
        metric: '空闲常驻内存',
        target: '< 30 MB',
        note: '原生 Rust + DirectX 11 GPUI 编译产物，零 Chromium / .NET 开销。',
      },
      {
        metric: 'UI 线程阻塞 I/O',
        target: '0 ms',
        note: '文件扫描、Everything 查询与注册表读取全部在后台线程隔离执行。',
      },
    ],
    architectureTitle: '高负载下依然不卡顿的三大原因',
    architecturePoints: [
      {
        title: '严格的 UI / Worker 线程隔离',
        body: 'GPUI 渲染线程绝不执行同步磁盘 I/O 或外部进程调用；每次输入递增 generation_id，过期结果即时丢弃。',
      },
      {
        title: 'DirectX 11 GPU 原生渲染',
        body: '字体与界面元素直接由 GPU 绘制，原生支持高 DPI 缩放、多显示器鼠标跟随与中文 IME。',
      },
      {
        title: 'Nucleo 模糊匹配 + 本地 Frecency',
        body: '采用高性能 nucleo 匹配引擎并结合时间衰减 Frecency 持久化排序。',
      },
    ],
    reproduceTitle: '本地源码构建与实测',
    reproduceIntro: '在 Windows 上使用 Rust（stable-x86_64-pc-windows-msvc）与 VS Build Tools 即可构建 Release 版本：',
    backHome: '← 返回 Octo 首页',
  },
  footer: {
    tagline: '基于 Rust + GPUI 构建的 Windows 原生效率启动器。极速、键盘优先、纯本地。',
    languagesHeading: '多语言版本',
    linksHeading: '相关链接',
    licenseNote: 'Octo 适用于 Windows 10 & 11 (x64)。',
  },
};
