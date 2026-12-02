/**
 * ─────────────────────────────────────────────────────────────
 *  网站全部文字内容都在这里 · All site copy lives in this file
 * ─────────────────────────────────────────────────────────────
 *  每个文案都是 { en, zh } 双语对象，改这里就会同步到页面。
 *  Every string is a bilingual { en, zh } pair.
 *
 *  内容原则（沿用 suzy-yifei-portfolio 的约定）：
 *  - 只写有出处的事实：仓库文档、项目记录、原始作品图片。
 *  - 不编造年份、用户数量、测试数据或合作方评价。
 *  - 团队项目写清楚个人职责，不把团队成果归于个人。
 *  标了 TODO 的地方需要你补充或确认。
 */

export const site = {
  name: 'Suzy Yifei Liu',
  short: 'Suzy',
  email: 'yifeil001122@gmail.com',
  location: { en: 'Seattle area', zh: '西雅图地区' }, // TODO: 确认城市
  availability: { en: 'Looking for UI/UX roles', zh: '在找 UI/UX 的工作' },
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yifei-liu-38a7b8266' },
    { label: 'GitHub', href: 'https://github.com/YifeiL1122' },
    { label: 'Résumé', href: '' }, // TODO
  ],
}

export const ui = {
  nav: {
    work: { en: 'Work', zh: '作品' },
    archive: { en: 'Visual', zh: '视觉' },
    about: { en: 'About', zh: '关于' },
    contact: { en: 'Contact', zh: '联系' },
  },
  hero: {
    kicker: { en: 'UI/UX designer', zh: 'UI/UX 设计师' },
    // *星号* 包住的词会用衬线斜体强调
    title: {
      en: 'I’m Suzy. I design screens, *then* I build them.',
      zh: '我是 Suzy，做界面设计，*也*自己写代码。',
    },
    intro: {
      en: 'I studied visual communication at SAIC. These days I mostly do UI/UX, plus print work and the occasional hardware project. Most things below started as a sketch and ended up as something you can click, hold or flip through.',
      zh: '本科在芝加哥艺术学院读视觉传达，现在主要做 UI/UX，也做印刷品，偶尔做点硬件。下面这些项目大多从一张草图开始，最后变成了能点、能拿在手里、能翻的东西。',
    },
    ctaWork: { en: 'See work', zh: '看作品' },
    ctaContact: { en: 'Say hi', zh: '打个招呼' },
  },
  work: {
    label: { en: 'Selected work', zh: '作品' },
    title: { en: 'Things I’ve worked on lately.', zh: '最近在做的东西。' },
    all: { en: 'All', zh: '全部' },
    view: { en: 'Read the case study', zh: '看详细过程' },
    pending: { en: 'Write-up coming', zh: '还在整理' },
  },
  archive: {
    label: { en: 'Visual work', zh: '视觉作品' },
    title: { en: 'Books, type, posters, photos.', zh: '书、字、海报，还有照片。' },
    open: { en: 'Open gallery', zh: '打开图集' },
    images: { en: 'images', zh: '张' },
    all: { en: 'All', zh: '全部' },
  },
  tools: {
    label: { en: 'Side projects', zh: '小工具' },
    title: { en: 'Small tools I made for myself and friends.', zh: '给自己和朋友写的小工具。' },
    repo: { en: 'View on GitHub', zh: '去 GitHub 看' },
  },
  case: {
    back: { en: 'All work', zh: '全部作品' },
    overview: { en: 'Overview', zh: '概览' },
    challenge: { en: 'The problem', zh: '问题' },
    approach: { en: 'Decisions', zh: '几个决定' },
    tradeoff: { en: 'Trade-off', zh: '代价' },
    flow: { en: 'How it works', zh: '流程' },
    system: { en: 'Parts', zh: '组成' },
    gallery: { en: 'Images', zh: '图片' },
    learned: { en: 'What I took away', zh: '收获' },
    links: { en: 'Links', zh: '链接' },
    next: { en: 'Next project', zh: '下一个项目' },
    pendingNote: {
      en: 'Still writing this one up. More details and images soon.',
      zh: '这个项目还在整理，图片和细节晚点补上。',
    },
  },
  gallery: {
    close: { en: 'Close', zh: '关闭' },
    prev: { en: 'Previous image', zh: '上一张' },
    next: { en: 'Next image', zh: '下一张' },
    source: { en: 'Original project page', zh: '原作品页面' },
  },
  capabilities: {
    label: { en: 'What I do', zh: '我做什么' },
    title: { en: 'Roughly three things.', zh: '大概是这三件事。' },
  },
  experience: {
    label: { en: 'Experience', zh: '经历' },
    title: { en: 'Where I’ve been.', zh: '去过的地方。' },
  },
  about: {
    label: { en: 'About', zh: '关于我' },
    principlesTitle: { en: 'A few habits', zh: '几个习惯' },
  },
  contact: {
    label: { en: 'Contact', zh: '联系' },
    title: { en: 'Want to work together? *Email me.*', zh: '想一起做点什么？*发邮件给我。*' },
    me: { en: 'Contact me', zh: '联系我' },
    copy: { en: 'Copy email', zh: '复制邮箱' },
    copied: { en: 'Copied', zh: '已复制' },
    reply: { en: 'Email is the quickest way to reach me.', zh: '邮件找我最快。' },
  },
  footer: {
    built: { en: 'Built with React and WebGL.', zh: '用 React 和 WebGL 做的。' },
    top: { en: 'Back to top', zh: '回到顶部' },
  },
}

export const categories = [
  { id: 'product', label: { en: 'UI/UX & product', zh: 'UI/UX 与产品' } },
  { id: 'hardware', label: { en: 'Physical computing', zh: '硬件交互' } },
  { id: 'dev', label: { en: 'Front-end', zh: '前端开发' } },
]

/**
 * 精选案例 · Case studies
 * theme: 场景主题色（滚动到该项目时整页背景过渡到 bg）；插画在 components/Art.jsx
 * 可选区块：sections（叙述段落）、decisions（关键决策）、flow（流程步骤）、
 *          system（系统组成标签）、gallery（图集）、links（链接）、learned（收获）
 * pending: true → 卡片显示「资料待补」，案例页顶部显示说明
 */
export const projects = [
  {
    slug: 't-mobile-t-ads',
    theme: { bg: '#e20074', fg: '#ffffff', accent: '#1a0010', dark: true },
    tone: '#e20074',
    year: '2025–26',
    categories: ['product'],
    title: { en: 'T-Ads on 5G Gateway', zh: 'T-Ads 5G 网关广告服务' },
    client: { en: 'T-Mobile collaboration', zh: 'T-Mobile 合作项目' },
    summary: {
      en: "A student project with T-Mobile: letting local shops run ads on the screens of 5G Home Internet gateways. I worked on the bidding flow and the merchant dashboard.",
      zh: "和 T-Mobile 合作的学生项目：让附近的小店把广告投到 5G 家庭网关的屏幕上。我负责竞价流程和商家后台。",
    },
    tags: ['UI/UX', 'Service design', 'Merchant dashboard'],
    facts: [
      { label: { en: 'My role', zh: '我的职责' }, value: { en: 'UI/UX design & user-flow mapping; Bidding UX & Merchant Dashboard', zh: 'UI/UX 设计与用户流程梳理；负责竞价体验与商家看板' } },
      { label: { en: 'Context', zh: '背景' }, value: { en: 'Student team × T-Mobile', zh: '学生团队 × T-Mobile' } },
      { label: { en: 'Timeline', zh: '周期' }, value: { en: 'Fall 2025 – Winter 2026', zh: '2025 秋季 – 2026 冬季' } },
      { label: { en: 'Deliverables', zh: '交付' }, value: { en: 'Integrated prototype, demo video, final poster', zh: '集成原型、演示视频、最终海报' } },
    ],
    challenge: {
      en: "The gateway already sits in people’s homes, and it has a small screen. We wanted to see if that screen could show offers from shops nearby, and what a shop owner would need to set up a campaign without help.",
      zh: "网关本来就放在用户家里，自带一块小屏幕。我们想试试这块屏能不能放附近小店的优惠，以及一个店主想自己投一次广告，需要哪些东西。",
    },
    sections: [
      {
        heading: { en: "Narrowing it down", zh: "怎么定下来的" },
        body: { en: "We interviewed users, looked at the market and met with T-Mobile Tuesdays and the T-Ads team. The idea moved from “content on a small screen” to an ad pipeline that merchants could actually run.", zh: "我们做了用户访谈、看了市场，也和 T-Mobile Tuesdays、T-Ads 团队聊过。方向从“在小屏幕上放内容”，慢慢变成了一条商家自己能操作的广告流程。" },
      },
      {
        heading: { en: "My part", zh: "我做的部分" },
        body: { en: "I handled UI/UX and mapped the user flows. In the team split, I owned the bidding experience and the merchant dashboard: a shop owner enters a budget, time slots, ZIP codes and the ad itself, and the dashboard shows them what happened.", zh: "我负责 UI/UX 和用户流程。按团队分工，竞价体验和商家后台归我：店主填预算、时段、邮编和广告内容，后台告诉他投放的情况。" },
      },
    ],
    decisions: [
      {
        title: { en: "Split the flow by role", zh: "按角色拆流程" },
        body: { en: "Merchants make and pay for ads, an admin reviews them, the gateway shows them, and customers scan. I drew each role’s steps separately so the hand-offs were easy to see.", zh: "商家做广告、付钱，管理员审核，网关展示，顾客扫码。我把每个角色的步骤分开画，交接的地方就一目了然。" },
      },
      {
        title: { en: "Pictures before numbers", zh: "先给图，再给数字" },
        body: { en: "Shop owners aren’t ad buyers, so the dashboard leads with simple charts instead of bidding figures.", zh: "店主不是专业投放人员，所以后台先给简单的图，不先给竞价数字。" },
        tradeoff: { en: "The numbers in the prototype dashboard are sample data, not real results.", zh: "原型里的数据是演示用的，不是真实结果。" },
      },
    ],
    flow: [
      { actor: { en: 'Merchant', zh: '商家' }, title: { en: 'Create the ad', zh: '创建广告' }, body: { en: 'Register, add promotion details, prepare a poster and QR code.', zh: '注册并填写促销信息，准备海报和二维码。' } },
      { actor: { en: 'Merchant', zh: '商家' }, title: { en: 'Set the campaign', zh: '设置投放' }, body: { en: 'Choose ZIP codes, dates, time slots and a budget.', zh: '选择邮编、日期、时段与预算。' } },
      { actor: { en: 'Admin', zh: '管理员' }, title: { en: 'Review content', zh: '审核内容' }, body: { en: 'Review the creative before it is approved.', zh: '审核广告内容后批准投放。' } },
      { actor: { en: 'Gateway', zh: '网关' }, title: { en: 'Display the ad', zh: '展示广告' }, body: { en: 'Deliver approved content to selected screens and windows.', zh: '在选定区域和时段送达网关屏幕。' } },
      { actor: { en: 'Customer', zh: '消费者' }, title: { en: 'Scan and save', zh: '扫码保存' }, body: { en: 'Scan the QR code and save the offer for a store visit.', zh: '扫码保存优惠，之后到店使用。' } },
      { actor: { en: 'Merchant', zh: '商家' }, title: { en: 'Review results', zh: '查看效果' }, body: { en: 'Understand campaign activity on the dashboard.', zh: '在看板上了解投放情况。' } },
    ],
    system: [
      { en: 'Ad placement & pricing', zh: '广告位与定价' },
      { en: 'Ad generation', zh: '广告生成' },
      { en: 'Automated bidding', zh: '自动竞价' },
      { en: 'Content review', zh: '内容审核' },
      { en: 'Gateway delivery', zh: '网关投放' },
      { en: 'Monitoring & feedback', zh: '监测与反馈' },
    ],
    gallery: [
      { src: '/work/tmobile/final-project-poster.webp', caption: { en: 'From Router to Revenue — final project poster: gateway, ad pipeline, business model and validation summary.', zh: 'From Router to Revenue —— 最终项目海报：实体网关、广告链路、商业模式与验证总结。' } },
      { src: '/work/tmobile/flow-source.webp', caption: { en: 'Original team FigJam: platform, gateway, database and coupon journey.', zh: '团队原始 FigJam：平台、网关、数据库与优惠券流程。' } },
      { src: '/work/tmobile/poster.webp', caption: { en: 'Ad creation with a live poster preview.', zh: '广告创作模块与海报实时预览。' } },
      { src: '/work/tmobile/qrcode.webp', caption: { en: 'QR codes connect the gateway screen to customer actions.', zh: '二维码把网关屏幕与消费者的后续操作连接起来。' } },
      { src: '/work/tmobile/coupon.webp', caption: { en: 'Coupon preview in the ad-creation workflow.', zh: '广告创作流程中的优惠券预览。' } },
      { src: '/work/tmobile/bidding.webp', caption: { en: 'Campaign targeting and scheduling.', zh: '投放区域与时段设置。' } },
      { src: '/work/tmobile/dashboard.webp', caption: { en: 'Merchant dashboard — values are prototype sample data.', zh: '商家看板 —— 数值为原型演示数据。' } },
    ],
    links: [
      { label: { en: 'Interactive prototype', zh: '交互原型' }, href: 'https://tadsintegration.web.app/' },
      { label: { en: 'User-flow board (FigJam)', zh: '原始流程板（FigJam）' }, href: 'https://www.figma.com/board/4S9m0CIQ5vfwXPzl9qvPj7/TADTBD?node-id=4-141' },
      { label: { en: 'Final demo video', zh: '最终演示视频' }, href: 'https://drive.google.com/file/d/1mQJywEYvSWyxa7rf8Yprk-nj4rLxolPw/view?usp=sharing' },
      { label: { en: 'Prototype code', zh: '原型代码' }, href: 'https://github.com/YifeiL1122/TADTBD' },
    ],
  },

  {
    slug: 'luca-bubu',
    theme: { bg: '#f1dfbf', fg: '#3b230e', accent: '#b97a2a', dark: false },
    tone: '#a8641e',
    year: '2025',
    categories: ['product', 'dev'],
    title: { en: 'LUCA BUBU', zh: 'LUCA BUBU' },
    client: { en: 'Pet Trail Explorer · TECHIN 510', zh: '宠物步道探索 · TECHIN 510' },
    summary: {
      en: "A map of dog-friendly trails and parks in Bellevue, with a “Team Up” feature for group walks. I designed and built it myself.",
      zh: "Bellevue 的狗狗友好步道和公园地图，还能用“Team Up”约人一起遛狗。从设计到开发都是我一个人做的。",
    },
    tags: ['React', 'TypeScript', 'Google Maps', 'UX'],
    facts: [
      { label: { en: 'Type', zh: '类型' }, value: { en: 'Client project · web app · Bellevue, WA', zh: '客户项目 · 网页应用 · Bellevue' } },
      { label: { en: 'My role', zh: '我的职责' }, value: { en: 'Solo — UX, visual design & front-end development', zh: '独立完成 —— 体验设计、视觉设计与前端开发' } },
      { label: { en: 'Stack', zh: '技术' }, value: { en: 'React, TypeScript, Google Maps & Places API', zh: 'React、TypeScript、Google Maps 与 Places API' } },
    ],
    challenge: {
      en: "If you just moved to Bellevue with a dog, it’s hard to find out which parks allow dogs, where they need a leash, and where there’s water or shade. And walking alone gets boring.",
      zh: "刚搬到 Bellevue、还带着狗的话，很难查到哪些公园能进狗、哪里要牵绳、哪里有水和树荫。而且一个人遛狗也挺无聊的。",
    },
    sections: [
      {
        heading: { en: "Who it’s for", zh: "给谁用" },
        body: { en: "New dog owners, busy people who want a quick walk nearby, older people and families who need flat, safe paths, dog walkers, and visitors traveling with pets.", zh: "刚养狗的人、只想在附近快速遛一圈的上班族、需要平坦安全路线的老人和家庭、遛狗师，还有带着宠物来玩的游客。" },
      },
    ],
    decisions: [
      {
        title: { en: "Map and list on one screen", zh: "地图和列表放在一屏" },
        body: { en: "Parks show up as paw markers on a Google Map, with a list next to it sorted by distance. You don’t have to switch views to pick a walk.", zh: "公园在 Google 地图上用爪印标出来，旁边是按距离排的列表，挑路线不用来回切。" },
      },
      {
        title: { en: "Team Up for group walks", zh: "用 Team Up 约人遛狗" },
        body: { en: "You can start or join a walking group by park and dog size. Each group has its members, the next meet-up and its own message board, and the map marks parks with an active group.", zh: "可以按公园和狗狗大小建群或加群。每个群有成员、下次见面的时间和自己的留言板，地图上会标出有活跃群的公园。" },
        tradeoff: { en: "For now, groups, messages and accounts are saved in the browser. A real backend is next.", zh: "目前群、留言和账号都存在浏览器里，下一步要接后端。" },
      },
      {
        title: { en: "Make a map feel friendly", zh: "让地图有点温度" },
        body: { en: "Brown and beige, Oswald and Quicksand for type, paw-print markers and two dog mascots.", zh: "棕色和米色、Oswald 和 Quicksand 两款字体、爪印标记，再加两只狗狗吉祥物。" },
      },
      {
        title: { en: "Privacy rules from the brief", zh: "项目要求里的隐私规则" },
        body: { en: "Only verified public trail data, accessibility info where it exists, and no tracking unless the user opts in.", zh: "只用核实过的公开步道数据，有无障碍信息就标出来，用户不同意就不做任何追踪。" },
      },
    ],
    gallery: [
      { src: '/work/luca/mascot-1.webp', caption: { en: 'The two LUCA BUBU mascots.', zh: 'LUCA BUBU 的两只狗狗吉祥物。' } },
      { src: '/work/luca/mascot-2.webp', caption: { en: 'Mascot illustration.', zh: '吉祥物插画。' } },
      { src: '/work/luca/mascot-3.webp', caption: { en: 'Mascot illustration.', zh: '吉祥物插画。' } },
      { src: '/work/luca/mascot-4.webp', caption: { en: 'Mascot in motion — used for the walking theme.', zh: '奔跑中的吉祥物，用于散步主题。' } },
    ],
    links: [
      { label: { en: 'App source code', zh: '应用源代码' }, href: 'https://github.com/YifeiL1122/510Lucabubu' },
      { label: { en: 'Project brief', zh: '项目文档' }, href: 'https://github.com/YifeiL1122/clientproject' },
    ],
  },

  {
    slug: 'catan-assistant',
    theme: { bg: '#23573c', fg: '#f6efdc', accent: '#e8b04a', dark: true },
    tone: '#d9822b',
    year: '2025',
    categories: ['hardware'],
    title: { en: 'Catan Assistant', zh: 'Catan 桌游助手' },
    client: { en: 'TECHIN 514 · hardware prototype', zh: 'TECHIN 514 · 硬件原型' },
    summary: {
      en: "A box for playing Catan. Press the button to roll, turn the knob to move the robber, and the lights and screen show which tiles pay out.",
      zh: "玩《卡坦岛》用的小盒子：按按钮掷骰子，转旋钮挪强盗，灯和屏幕会告诉你这回合哪些地块出资源。",
    },
    tags: ['ESP32', 'Physical computing', 'Interaction design'],
    facts: [
      { label: { en: 'Course', zh: '课程' }, value: { en: 'TECHIN 514', zh: 'TECHIN 514' } },
      { label: { en: 'Year', zh: '年份' }, value: { en: '2025', zh: '2025' } },
      { label: { en: 'Hardware', zh: '硬件' }, value: { en: 'ESP32, KY-040 encoder, OV7670 camera, MAX7219 LED matrix, ST7735 TFT', zh: 'ESP32、KY-040 编码器、OV7670 摄像头、MAX7219 LED 点阵、ST7735 屏幕' } },
      { label: { en: 'My role', zh: '我的职责' }, value: { en: 'Concept, interaction & system design', zh: '概念、交互与系统设计' } }, // TODO: 确认
    ],
    challenge: {
      en: "Every turn in Catan is the same bookkeeping: roll, add, find every tile with that number, skip the robber, hand out cards. It slows the game down.",
      zh: "《卡坦岛》每一回合都在做同样的账：掷骰、加点数、找出对应数字的地块、跳过强盗那块、再发牌。游戏节奏一下就慢了。",
    },
    decisions: [
      {
        title: { en: "One big button in the middle", zh: "中间一个大按钮" },
        body: { en: "Rolling happens every turn, so it gets the biggest control. The ESP32 picks the number.", zh: "每回合都要掷骰子，所以给它最大的按钮，点数由 ESP32 生成。" },
      },
      {
        title: { en: "A knob for the robber", zh: "用旋钮挪强盗" },
        body: { en: "You turn a rotary encoder to the robber’s tile, so everything stays on the table instead of on a phone.", zh: "转动旋钮把强盗挪到对应地块，所有操作都在桌上，不用看手机。" },
      },
      {
        title: { en: "Read the board once", zh: "开局拍一次棋盘" },
        body: { en: "A camera takes a picture of the board at the start, so the box knows which tiles to light up after every roll.", zh: "开局时摄像头拍一下棋盘，之后每次掷骰子，盒子都知道该点亮哪几块。" },
        tradeoff: { en: "Image recognition adds cost and more things that can break, so manual input stays as a backup.", zh: "图像识别会加成本，也多了出错的地方，所以保留手动输入当备用。" },
      },
    ],
    system: [
      { en: 'Dice button → random 2–12', zh: '骰子按钮 → 随机 2–12' },
      { en: 'Robber wheel (KY-040)', zh: '强盗旋钮（KY-040）' },
      { en: 'Camera → Wi-Fi → tile recognition', zh: '摄像头 → Wi-Fi → 地块识别' },
      { en: 'LED matrix: active tiles', zh: 'LED 点阵：产出地块' },
      { en: 'TFT screen: resources this round', zh: 'TFT 屏幕：本回合资源' },
      { en: 'Battery with USB charging', zh: '锂电池 + USB 充电' },
    ],
    gallery: [
      { src: '/work/catan/system-diagram.webp', caption: { en: 'System diagram: camera, dice button and robber wheel feed the PCB, which drives the dice result and the resource display.', zh: '系统结构：摄像头、骰子按钮与强盗旋钮输入到主板，驱动骰子结果和资源显示。' } },
    ],
    links: [{ label: { en: 'Project repository', zh: '项目仓库' }, href: 'https://github.com/YifeiL1122/TECHIN514' }],
  },

  {
    slug: 'water-tracker',
    theme: { bg: '#cfe8f6', fg: '#0b2a44', accent: '#e0432b', dark: false },
    tone: '#2f7fd8',
    year: '2025',
    categories: ['hardware'],
    title: { en: 'Hydration Tracker', zh: '喝水记录器' },
    client: { en: 'TECHIN 514 · physical computing', zh: 'TECHIN 514 · 硬件交互' },
    summary: {
      en: "A desk water tracker. It reads the water level, counts refills, sends the day’s total to a phone over Bluetooth, and moves a needle on a small gauge.",
      zh: "放在桌上的喝水记录器：读水位、记续水次数，用蓝牙把当天的总量发到手机，还会转动一个小表盘上的指针。",
    },
    tags: ['ESP32', 'BLE', 'Sensor calibration', 'Stepper gauge'],
    facts: [
      { label: { en: 'Course', zh: '课程' }, value: { en: 'TECHIN 514', zh: 'TECHIN 514' } },
      { label: { en: 'Year', zh: '年份' }, value: { en: '2025', zh: '2025' } },
      { label: { en: 'Hardware', zh: '硬件' }, value: { en: 'Seeed XIAO ESP32C3, resistive water-level sensor, X27-168 gauge stepper, custom PCB', zh: 'Seeed XIAO ESP32C3、电阻式水位传感器、X27-168 表盘步进电机、自制 PCB' } },
      { label: { en: 'Firmware', zh: '固件' }, value: { en: 'C++ · PlatformIO', zh: 'C++ · PlatformIO' } },
    ],
    challenge: {
      en: "Most people don’t know how much water they drink in a day, and logging it in an app means remembering to log it. I wanted the device to notice on its own and show progress somewhere you can see without picking up your phone.",
      zh: "大多数人不知道自己一天喝了多少水，用 App 记又得记得去记。我想让设备自己察觉，再把进度显示在不用拿起手机就能看到的地方。",
    },
    decisions: [
      {
        title: { en: "Calibrate at three points", zh: "三点校准" },
        body: { en: "The sensor isn’t linear, so I measured it dry, at 5 inches and fully under at 7 inches, and map between those. Each reading averages ten samples.", zh: "这个传感器读数不是线性的，所以我分别测了干的、5 英寸和 7 英寸全泡在水里三种情况，在中间分段换算。每次读数取 10 次平均。" },
        tradeoff: { en: "The numbers only fit this sensor and this container. A different setup needs new measurements.", zh: "这组数只适用于这个传感器和这个容器，换了就得重新测。" },
      },
      {
        title: { en: "Count refills, not sips", zh: "记续水，不记每一口" },
        body: { en: "When the level crosses a threshold on the way up, that counts as one refill, or 500 ml. Sloshing and tilting don’t set it off.", zh: "水位往上越过阈值就算续了一瓶，记 500 ml，晃动和倾斜不会误触发。" },
        tradeoff: { en: "Partial refills aren’t measured accurately.", zh: "没加满的情况算不准。" },
      },
      {
        title: { en: "Bluetooth for the phone, a needle for the desk", zh: "手机用蓝牙，桌上用指针" },
        body: { en: "The device shows up as “WaterTracker” and updates connected phones when the total changes. On the desk, an X27-168 gauge motor turns a needle you can read from across the room.", zh: "设备的蓝牙名是“WaterTracker”，总量一变就通知已连接的手机。桌上那个指针由 X27-168 仪表电机驱动，隔着房间也看得清。" },
      },
    ],
    system: [
      { en: 'Water-level sensor → ADC (10-sample average)', zh: '水位传感器 → ADC（10 次采样平均）' },
      { en: 'Resistance → depth (3-point calibration)', zh: '电阻 → 水深（三点校准）' },
      { en: 'Refill detection → +500 ml', zh: '续水检测 → +500 ml' },
      { en: 'BLE “WaterTracker” notifications', zh: 'BLE “WaterTracker” 通知' },
      { en: 'X27-168 stepper needle gauge', zh: 'X27-168 步进电机指针表盘' },
      { en: 'XIAO ESP32C3 on a custom PCB', zh: 'XIAO ESP32C3 自制 PCB' },
    ],
    links: [
      { label: { en: 'Firmware: sensing, BLE and gauge', zh: '固件：感应、蓝牙与表盘' }, href: 'https://github.com/YifeiL1122/514waterlevel' },
      { label: { en: 'Sensor PCB (KiCad)', zh: '传感器 PCB（KiCad）' }, href: 'https://github.com/YifeiL1122/TECHIN514XIAOESP32' },
    ],
  },

  {
    slug: 'windless-chime',
    theme: { bg: '#2b2453', fg: '#ece8ff', accent: '#ff8a5b', dark: true },
    tone: '#4a6fb5',
    year: '2025',
    categories: ['hardware'],
    title: { en: 'Windless Chime', zh: '无风风铃' },
    client: { en: 'TECHIN 515 · team of four', zh: 'TECHIN 515 · 四人团队' },
    summary: {
      en: "A wind chime you can play without wind. A camera watches your hand: rock rings it once, paper twice. Team of four; I trained the gesture model and wrote the motor and camera trigger code.",
      zh: "一个没有风也能响的风铃。摄像头看你的手势：出石头敲一下，出布敲两下。四人小组项目，我负责训练手势模型，以及电机和摄像头的触发代码。",
    },
    tags: ['ESP32-S3', 'Gesture recognition', 'TensorFlow Lite', 'ESP-NOW'],
    facts: [
      { label: { en: 'My role', zh: '我的职责' }, value: { en: 'ML model training; motor & camera trigger code', zh: 'ML 模型训练；电机与摄像头触发代码' } },
      { label: { en: 'Team', zh: '团队' }, value: { en: 'Chunzhi Zheng, Yu Shi, Shiyi Chen, Suzy Liu', zh: 'Chunzhi Zheng、Yu Shi、Shiyi Chen、Suzy Liu' } },
      { label: { en: 'Hardware', zh: '硬件' }, value: { en: 'ESP32-S3 / C3, OV2640 camera, anemometer, stepper motor, electromagnet', zh: 'ESP32-S3 / C3、OV2640 摄像头、风速计、步进电机、电磁铁' } },
      { label: { en: 'Course', zh: '课程' }, value: { en: 'TECHIN 515', zh: 'TECHIN 515' } },
    ],
    challenge: {
      en: "A chime only rings when there’s wind. We wanted one that works indoors, reacting to wind measured outside and to people in the room.",
      zh: "风铃只有起风才会响。我们想做一个放在室内也能响的：能对室外测到的风有反应，也能对屋里的人有反应。",
    },
    sections: [
      {
        heading: { en: "My part", zh: "我做的部分" },
        body: { en: "I trained the gesture model and wrote the code that turns a recognized gesture into a motor strike, triggered by the camera. Chunzhi Zheng did the PCB and kept the project on track, Yu Shi designed the enclosures, and Shiyi Chen handled the sensor data and trigger logic.", zh: "我训练了手势识别模型，写了从“认出手势”到“电机敲一下”的那段代码，由摄像头触发。Chunzhi Zheng 负责电路板和整体进度，Yu Shi 设计外壳，Shiyi Chen 负责传感器数据和触发逻辑。" },
      },
    ],
    decisions: [
      {
        title: { en: "Train on hand points, not photos", zh: "用手部关键点训练，不用照片" },
        body: { en: "The pipeline pulls out hand keypoints and trains on those. It’s a much smaller input than images, and it covers fist, palm, peace, like, OK and stop.", zh: "先从画面里提取手部关键点，再拿关键点去训练。数据量比图片小很多，能认拳头、手掌、比耶、点赞、OK、停止这些手势。" },
      },
      {
        title: { en: "Shrink it to fit the chip", zh: "把模型压小，放进芯片" },
        body: { en: "The Keras model is converted to TensorFlow Lite with int8 quantization so it can run on ESP32-class hardware.", zh: "Keras 模型转成 TensorFlow Lite，再做 int8 量化，这样才能在 ESP32 这种芯片上跑。" },
        tradeoff: { en: "Quantizing costs a little accuracy.", zh: "量化会损失一点准确率。" },
      },
      {
        title: { en: "Keep the rules simple", zh: "规则越简单越好" },
        body: { en: "Rock is one strike, paper is two, scissors is nothing. The boards talk to each other over ESP-NOW, so there’s no router.", zh: "石头敲一下，布敲两下，剪刀不响。几块板子之间用 ESP-NOW 直接通信，不需要路由器。" },
      },
    ],
    system: [
      { en: 'Outdoor node: anemometer wind speed', zh: '室外节点：风速计测风速' },
      { en: 'Camera node: OV2640 on ESP32', zh: '摄像头节点：ESP32 + OV2640' },
      { en: 'Gesture model: keypoints → TFLite int8', zh: '手势模型：关键点 → TFLite int8' },
      { en: 'ESP-NOW peer-to-peer messaging', zh: 'ESP-NOW 点对点通信' },
      { en: 'Stepper motor & electromagnet strike', zh: '步进电机与电磁铁敲击' },
      { en: 'Custom enclosures for every node', zh: '每个节点的定制外壳' },
    ],
    gallery: [
      { src: '/work/chime/render.webp', caption: { en: 'Windless Chime render.', zh: '无风风铃渲染图。' } },
      { src: '/work/chime/structure.webp', caption: { en: 'Chime structure with the striking mechanism in the base.', zh: '风铃结构，底座内置敲击机构。' } },
      { src: '/work/chime/camera-enclosure.webp', caption: { en: 'Camera node enclosure.', zh: '摄像头节点外壳。' } },
      { src: '/work/chime/wind-sensor-enclosure.webp', caption: { en: 'Outdoor wind-sensor enclosure.', zh: '室外风速传感器外壳。' } },
      { src: '/work/chime/training-history.webp', caption: { en: 'Gesture-model training history (accuracy and loss per epoch).', zh: '手势模型训练曲线（每轮的准确率与损失）。' } },
    ],
    links: [
      { label: { en: 'Project repository', zh: '项目仓库' }, href: 'https://github.com/YifeiL1122/515HWproject' },
      { label: { en: 'Gesture controller code', zh: '手势控制代码' }, href: 'https://github.com/YifeiL1122/515Wind' },
    ],
  },
]

/** 视觉作品档案 · Visual archive（图片来源见 docs/asset-provenance.json） */
const imgs = (id, n, start = 0) => Array.from({ length: n }, (_, i) => `/work/${id}-${i + start}.webp`)
const visualRaw = [
  ['alphabet', 'Alphabet', 'type', 'Typography · Book design', '字体 · 书籍设计', 6, 0, 'A book built around the alphabet and letterforms.', '围绕字母和字形做的一本书。'],
  ['keyboard', 'Keyboard', 'photo', 'Photography', '摄影', 5, 0, 'Close-up photos of a keyboard.', '拍键盘的一组近景照片。'],
  ['silken', 'Silken Fetters', 'book', 'Editorial · Typography', '编辑设计 · 字体', 4, 0, 'Spreads mixing photo textures with type.', '把照片纹理和文字排在一起的几组跨页。'],
  ['dice', 'Dice', 'image', 'Visual exploration · 3D', '视觉练习 · 三维', 7, 0, 'Dice, drawn and rendered seven different ways.', '同一颗骰子，七种不同的画法和渲染。'],
  ['make', 'MAKE', 'image', 'Visual communication', '视觉传达', 2, 0, 'Two takes on the word MAKE.', '“MAKE”这个词的两种做法。'],
  ['rivers', 'Rivers Flowing', 'poster', 'Poster', '海报', 3, 0, 'A poster series using natural textures and type.', '用自然纹理和文字做的一组海报。'],
  ['empire', 'My Empire', 'poster', 'Poster', '海报', 2, 0, 'Posters pairing an artwork image with strong type.', '艺术图像配上分量很重的文字。'],
  ['collector', 'The Collector', 'book', 'Book · Illustration', '书籍 · 插画', 5, 1, 'A cover and a run of illustrated spreads.', '一个封面和一组连续的插画内页。'],
  ['how', 'How to Put an Elephant into the Fridge', 'book', 'Book design', '书籍设计', 5, 0, 'A small book that tells a silly story page by page.', '一页一页讲一个傻故事的小书。'],
  ['type', 'Practice in Type', 'type', 'Typography', '字体', 3, 0, 'Type exercises in scale, direction and rhythm.', '关于大小、方向和节奏的排字练习。'],
  ['cube', 'Cube', 'book', 'Form · Print', '形态 · 印刷', 2, 0, 'Geometric forms on the printed page.', '印在纸上的几何形。'],
  ['photo', 'Photographic Study', 'photo', 'Photography', '摄影', 1, 0, 'A photograph from my archive.', '作品档案里的一张照片。'],
  ['sculpture', 'Sculpture Study', 'photo', 'Objects', '物件', 1, 0, 'A three-dimensional piece from a materials class.', '材料课上做的一件立体作品。'],
]
export const visualWorks = visualRaw.map(([id, name, kind, en, zh, n, start, dEn, dZh]) => ({
  id,
  title: { en: name, zh: name },
  kind,
  category: { en, zh },
  description: { en: dEn, zh: dZh },
  images: imgs(id, n, start),
}))

export const visualKinds = [
  { id: 'type', label: { en: 'Type', zh: '字体' } },
  { id: 'book', label: { en: 'Books', zh: '书' } },
  { id: 'poster', label: { en: 'Posters', zh: '海报' } },
  { id: 'image', label: { en: 'Image & 3D', zh: '图像与三维' } },
  { id: 'photo', label: { en: 'Photo & objects', zh: '摄影与物件' } },
]

/** 小工具 · Side projects */
export const tools = [
  {
    name: 'Custom Movie Recommender',
    kind: { en: 'Web app · Flask + Gemini', zh: '网页应用 · Flask + Gemini' },
    body: {
      en: 'Type in three movies you like and it suggests five more, with posters, a keyword cloud and a watchlist. Made with Jialu Huang.',
      zh: '输入三部喜欢的电影，它会再推荐五部，带海报、关键词词云和“想看”清单。和 Jialu Huang 一起做的。',
    },
    stack: ['Gemini API', 'Flask', 'ECharts', 'OMDb'],
    href: 'https://github.com/YifeiL1122/CustomMediaRecommender',
  },
  {
    name: 'DuckReader',
    kind: { en: 'Desktop app · Python', zh: '桌面应用 · Python' },
    body: {
      en: 'A plain TXT reader with bookmarks and saved progress. It has a see-through mode so the window doesn’t get in the way.',
      zh: '一个简单的 TXT 阅读器，能加书签、记进度，还有一个半透明模式，读的时候窗口不碍事。',
    },
    stack: ['Python', 'PyQt6'],
    href: 'https://github.com/YifeiL1122/DuckReader',
  },
  {
    name: 'Duckcup',
    kind: { en: 'Web app · React', zh: '网页应用 · React' },
    body: {
      en: 'A helper for tabletop games: character sheets, status effects, notes and maps. Still unfinished.',
      zh: '跑团用的辅助工具：角色卡、状态效果、笔记和地图，还没做完。',
    },
    stack: ['React', 'TypeScript', 'Zustand'],
    href: 'https://github.com/YifeiL1122/Duckcup',
  },
]

/** 能力 · What I do */
export const capabilities = [
  {
    no: '01',
    title: { en: 'UI/UX design', zh: 'UI/UX 设计' },
    body: {
      en: 'User flows, wireframes and the actual screens. I care a lot about what each person in a system needs to see.',
      zh: '用户流程、线框图和具体界面。我比较在意一个系统里，每种角色分别需要看到什么。',
    },
    tools: ['Figma', 'FigJam', 'Prototyping'],
  },
  {
    no: '02',
    title: { en: 'Visual design', zh: '视觉设计' },
    body: {
      en: 'Type, layout, books, posters and product catalogs.',
      zh: '字体、排版、书、海报和产品目录。',
    },
    tools: ['InDesign', 'Illustrator', 'Photoshop'],
  },
  {
    no: '03',
    title: { en: 'Code & hardware', zh: '代码和硬件' },
    body: {
      en: 'React prototypes, small Python tools, and ESP32 projects with sensors and custom circuit boards.',
      zh: 'React 原型、Python 小工具，还有带传感器和自制电路板的 ESP32 项目。',
    },
    tools: ['React', 'Python', 'ESP32', 'KiCad'],
  },
]

/** 经历 · Experience — TODO: 核对 */
export const experience = [
  {
    period: '2025 — Now',
    org: { en: 'Rapid-diagnostics brand', zh: '快速检测品牌' }, // TODO: 公司名
    role: { en: 'UI/UX Designer', zh: 'UI/UX 设计师' },
    note: {
      en: 'Product catalogs, packaging, online store listings and other product visuals.',
      zh: '产品目录、包装、电商详情页，还有其他产品视觉。',
    },
  },
  {
    period: '2025 — 2026',
    org: { en: 'T-Mobile (student team)', zh: 'T-Mobile（学生团队）' },
    role: { en: 'UI/UX Designer', zh: 'UI/UX 设计师' },
    note: {
      en: 'Bidding flow and merchant dashboard for an ad service on 5G home gateways.',
      zh: '5G 家庭网关广告服务的竞价流程和商家后台。',
    },
  },
  {
    period: '—', // TODO: 入学–毕业年份
    org: { en: 'University of Washington · Global Innovation Exchange (GIX)', zh: '华盛顿大学 · 全球创新学院（GIX）' },
    role: { en: 'MS, Technology Innovation', zh: '科技创新 硕士' },
    note: {
      en: 'Grad school. Mostly hardware, prototyping and team projects with industry partners.',
      zh: '研究生。主要做硬件、原型，还有和企业合作的团队项目。',
    },
  },
  {
    period: '2020 — 2024',
    org: { en: 'School of the Art Institute of Chicago', zh: '芝加哥艺术学院（SAIC）' },
    role: { en: 'BFA, Visual Communication', zh: '视觉传达 本科' }, // TODO: 确认学位名称
    note: {
      en: 'Mostly books, typography and posters.',
      zh: '那几年主要在做书、字体和海报。',
    },
  },
]

/** 关于 · About */
export const about = {
  paragraphs: [
    {
      en: 'I studied Visual Communication at the School of the Art Institute of Chicago, where I spent most of my time on books, type and posters.',
      zh: '本科在芝加哥艺术学院读视觉传达，那几年大部分时间都在做书、字体和海报。',
    },
    {
      en: 'Later I started writing code and building small hardware, mostly because I wanted to know what happens to a design after it’s handed off. Now I work mainly in UI/UX, and I still do print work.',
      zh: '后来开始写代码、做点小硬件，主要是想知道设计稿交出去以后会变成什么样。现在主要做 UI/UX，印刷类的东西也一直在做。',
    },
  ],
  principles: [
    { title: { en: 'Sketch first', zh: '先画草图' }, body: { en: 'Paper is faster than Figma for the first ten ideas.', zh: '前十个想法，纸比 Figma 快。' } },
    { title: { en: 'Make a rough version early', zh: '早点做个粗糙能用的' }, body: { en: 'Something you can click answers questions a mockup can’t.', zh: '能点的原型，比好看的效果图更能说明问题。' } },
    { title: { en: 'Say who did what', zh: '分工说清楚' }, body: { en: 'On team projects I’ll tell you exactly which part was mine.', zh: '团队项目里哪部分是我做的，我会直接说清楚。' } },
  ],
}

/** 首页展示顺序（按 slug 排）；没列出的项目排在最后，待补充的项目再往后 */
const ORDER = ['t-mobile-t-ads', 'windless-chime', 'luca-bubu', 'water-tracker', 'catan-assistant']
const rank = (p) => (ORDER.includes(p.slug) ? ORDER.indexOf(p.slug) : ORDER.length) + (p.pending ? 100 : 0)
export const orderedProjects = [...projects].sort((a, b) => rank(a) - rank(b))
