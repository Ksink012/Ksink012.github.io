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
  email: 'yifeil29@uw.edu',
  location: { en: 'Seattle area', zh: '西雅图地区' }, // TODO: 确认城市
  availability: { en: 'Open to new opportunities', zh: '正在寻找新机会' },
  socials: [
    { label: 'GitHub', href: 'https://github.com/YifeiL1122' },
    { label: 'Instagram', href: 'https://www.instagram.com/liu_s012/' },
    { label: 'LinkedIn', href: '' }, // TODO: 填上链接后才会显示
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
    kicker: { en: 'UI/UX · Visual communication · Creative technology', zh: 'UI/UX · 视觉传达 · 创意技术' },
    // *星号* 包住的词会用衬线斜体强调
    title: {
      en: 'A visual mind *with* a builder’s instinct.',
      zh: '用视觉思考，*用代码*实现。',
    },
    intro: {
      en: 'I’m Suzy. I explore ideas through type, images, objects and code — from the printed page to interfaces, services and hardware you can hold.',
      zh: '我是 Suzy。我在字体、图像、物件与代码之间探索 —— 从印刷页面，到界面、服务系统，再到可以握在手里的硬件。',
    },
    ctaWork: { en: 'See selected work', zh: '查看精选作品' },
    ctaContact: { en: 'Get in touch', zh: '联系我' },
  },
  work: {
    label: { en: 'Selected work', zh: '精选作品' },
    title: { en: 'Systems, products *and* objects I helped shape.', zh: '我参与塑造的系统、产品*与*物件。' },
    all: { en: 'All', zh: '全部' },
    view: { en: 'Read case study', zh: '查看案例' },
    pending: { en: 'Details coming', zh: '资料待补' },
  },
  archive: {
    label: { en: 'Visual archive', zh: '视觉作品' },
    title: { en: 'Type, books, posters *and* photographs.', zh: '字体、书籍、海报*与*摄影。' },
    open: { en: 'Open gallery', zh: '打开图集' },
    images: { en: 'images', zh: '张' },
    all: { en: 'All', zh: '全部' },
  },
  tools: {
    label: { en: 'Code & tools', zh: '代码与小工具' },
    title: { en: 'Small tools, built to be used.', zh: '把好奇心写成可以用的小工具。' },
    repo: { en: 'View on GitHub', zh: '在 GitHub 查看' },
  },
  case: {
    back: { en: 'All work', zh: '全部作品' },
    overview: { en: 'Overview', zh: '概览' },
    challenge: { en: 'The challenge', zh: '问题' },
    approach: { en: 'Key decisions', zh: '关键决策' },
    tradeoff: { en: 'Trade-off', zh: '取舍' },
    flow: { en: 'How it works', zh: '流程' },
    system: { en: 'System', zh: '系统组成' },
    gallery: { en: 'Gallery', zh: '图集' },
    learned: { en: 'What I learned', zh: '收获' },
    links: { en: 'Links', zh: '相关链接' },
    next: { en: 'Next project', zh: '下一个项目' },
    pendingNote: {
      en: 'This case study is still being written — role details and images are on the way.',
      zh: '这个案例还在整理中，个人职责和图片资料稍后补充。',
    },
  },
  gallery: {
    close: { en: 'Close', zh: '关闭' },
    prev: { en: 'Previous image', zh: '上一张' },
    next: { en: 'Next image', zh: '下一张' },
    source: { en: 'Original project page', zh: '原作品页面' },
  },
  capabilities: {
    label: { en: 'What I do', zh: '我能做什么' },
    title: { en: 'Different mediums. *The same* curiosity.', zh: '不同的媒介，*同样的*好奇心。' },
  },
  experience: {
    label: { en: 'Experience', zh: '经历' },
    title: { en: 'Where I have been working.', zh: '我的经历。' },
  },
  about: {
    label: { en: 'About', zh: '关于我' },
    principlesTitle: { en: 'How I work', zh: '我的工作方式' },
  },
  contact: {
    label: { en: 'Contact', zh: '联系' },
    title: { en: 'Have an idea in mind? *Let’s talk.*', zh: '有想法要落地？*聊聊吧。*' },
    me: { en: 'Contact me', zh: '联系我' },
    copy: { en: 'Copy email', zh: '复制邮箱' },
    copied: { en: 'Copied!', zh: '已复制！' },
    reply: { en: 'The fastest way to reach me is email.', zh: '邮件是联系我最快的方式。' },
  },
  footer: {
    built: { en: 'Designed & built with React and WebGL.', zh: '使用 React 与 WebGL 设计并开发。' },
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
      en: 'A student-team collaboration with T-Mobile: a local advertising service that takes small businesses’ offers from a merchant platform to 5G Home Internet gateway screens.',
      zh: '学生团队与 T-Mobile 的合作：一套面向本地中小商家的广告服务，把商家的优惠从平台送到 5G 家庭网关屏幕上。',
    },
    tags: ['UI/UX', 'Service design', 'Merchant dashboard'],
    facts: [
      { label: { en: 'My role', zh: '我的职责' }, value: { en: 'UI/UX design & user-flow mapping; Bidding UX & Merchant Dashboard', zh: 'UI/UX 设计与用户流程梳理；负责竞价体验与商家看板' } },
      { label: { en: 'Context', zh: '背景' }, value: { en: 'Student team × T-Mobile', zh: '学生团队 × T-Mobile' } },
      { label: { en: 'Timeline', zh: '周期' }, value: { en: 'Fall 2025 – Winter 2026', zh: '2025 秋季 – 2026 冬季' } },
      { label: { en: 'Deliverables', zh: '交付' }, value: { en: 'Integrated prototype, demo video, final poster', zh: '集成原型、演示视频、最终海报' } },
    ],
    challenge: {
      en: 'How could an existing home-internet gateway screen become more useful? The team explored a service connecting small local businesses with nearby households — within the limits of a tiny screen and the operational work a real ad pipeline needs.',
      zh: '已有的家庭网关屏幕，怎样才能更有用？团队探索了一项把本地中小商家与附近家庭连接起来的服务 —— 同时要面对小屏幕的限制，以及真实广告链路需要的运营工作。',
    },
    sections: [
      {
        heading: { en: 'Research and reframing', zh: '调研与方向收敛' },
        body: {
          en: 'User interviews, market analysis and conversations with the sponsor, T-Mobile Tuesdays and the T-Ads team moved the direction from “content on a small screen” toward a manageable advertising pipeline with a clear merchant-facing experience.',
          zh: '用户访谈、市场分析，以及与合作方、T-Mobile Tuesdays 和 T-Ads 团队的讨论，让方向从“小屏幕上的内容”逐步收敛为一条可管理的广告链路，以及清晰的商家体验。',
        },
      },
      {
        heading: { en: 'My contribution', zh: '我的贡献' },
        body: {
          en: 'Within the student team I owned UI/UX design and user-flow mapping. The subsystem plan names my area as Bidding UX & Merchant Dashboard: turning merchant inputs — budget, time slot, ZIP code, creative — into results and visual feedback a shop owner can understand.',
          zh: '我在学生团队中负责 UI/UX 设计与用户流程梳理。子系统分工中，我的部分是竞价体验与商家看板：把预算、时段、邮编和创意素材这些商家输入，转化为店主看得懂的结果和可视化反馈。',
        },
      },
    ],
    decisions: [
      {
        title: { en: 'Separate who does what', zh: '按角色拆开任务' },
        body: {
          en: 'I split the merchant’s creation and campaign tasks from the administrator’s review tasks, and made the hand-off to the gateway and the customer explicit in the flow.',
          zh: '把商家的广告创作与投放任务、管理员的审核任务分开梳理，并在流程中明确交接到网关和消费者的环节。',
        },
      },
      {
        title: { en: 'Feedback over raw numbers', zh: '用反馈代替原始数字' },
        body: {
          en: 'The merchant dashboard leans on visual feedback so owners can read campaign activity without parsing bidding figures.',
          zh: '商家看板以可视化反馈为主，让店主不用研究竞价数字也能理解投放情况。',
        },
        tradeoff: {
          en: 'Dashboard values in the prototype are sample data, not measured commercial results.',
          zh: '原型看板中的数值为演示数据，不代表实际商业效果。',
        },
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
      en: 'A pet-friendly trail map for Bellevue with a social “Team Up” feature for organising group dog walks. “Find your next favorite walk — tails welcome.”',
      zh: '面向 Bellevue 的宠物友好步道地图，加上可以组织集体遛狗的“Team Up”社交功能。“找到下一条最爱的散步路线 —— 欢迎带上尾巴。”',
    },
    tags: ['React', 'TypeScript', 'Google Maps', 'UX'],
    facts: [
      { label: { en: 'Type', zh: '类型' }, value: { en: 'Client project · web app · Bellevue, WA', zh: '客户项目 · 网页应用 · Bellevue' } },
      { label: { en: 'My role', zh: '我的职责' }, value: { en: 'Solo — UX, visual design & front-end development', zh: '独立完成 —— 体验设计、视觉设计与前端开发' } },
      { label: { en: 'Stack', zh: '技术' }, value: { en: 'React, TypeScript, Google Maps & Places API', zh: 'React、TypeScript、Google Maps 与 Places API' } },
    ],
    challenge: {
      en: 'Pet owners — especially people new to the area — have no single place to see which parks and paths welcome pets, where leashes are required, and where to find water, shade or a bathroom along the way. And walking alone is less fun than walking with other dogs.',
      zh: '宠物主人，尤其是刚搬来的人，没有一个地方能同时看到：哪些公园和步道欢迎宠物、哪里必须牵绳、沿途哪里有饮水点、树荫或卫生间。而且一个人遛狗，远没有和别的狗狗一起有意思。',
    },
    sections: [
      {
        heading: { en: 'Who it is for', zh: '目标用户' },
        body: {
          en: 'New dog owners, busy pet parents looking for a quick walk, seniors and families who need safe flat paths, dog walkers and pet sitters, and visitors exploring Bellevue with their pets.',
          zh: '刚养狗的新手、想找近处快速遛弯的忙碌宠物主人、需要平坦安全路线的老人和家庭、遛狗师与宠物看护，以及带宠物游览 Bellevue 的访客。',
        },
      },
    ],
    decisions: [
      {
        title: { en: 'Map and list, side by side', zh: '地图与列表并排' },
        body: {
          en: 'Parks appear as paw-print markers on a Google Map next to a card list sorted by distance, so choosing a walk never means switching views.',
          zh: '公园以爪印标记显示在 Google 地图上，旁边是按距离排序的卡片列表，选路线不用来回切换页面。',
        },
      },
      {
        title: { en: '“Team Up” for group walks', zh: '用“Team Up”组织集体遛狗' },
        body: {
          en: 'Owners create or join walking teams by park and dog size (small / large). Each team card shows members, the next meet-up and its own message board, and the map highlights every park with an active team.',
          zh: '主人可以按公园和狗狗体型（小型 / 大型）创建或加入遛狗小队。每张小队卡片显示成员、下次见面时间和独立留言板，地图上会高亮所有有活跃小队的公园。',
        },
        tradeoff: {
          en: 'Teams, messages and accounts live in the browser (localStorage) for the prototype; a backend is the next step.',
          zh: '原型阶段小队、留言和账号都存在浏览器本地（localStorage），下一步需要接入后端。',
        },
      },
      {
        title: { en: 'A warm, character-led identity', zh: '温暖、有角色感的视觉' },
        body: {
          en: 'A brown-and-beige palette, Oswald and Quicksand type, paw-print markers and two dog mascots make a utility map feel friendly.',
          zh: '棕米色调、Oswald 与 Quicksand 字体、爪印标记和两只狗狗吉祥物，让一张实用地图变得亲切。',
        },
      },
      {
        title: { en: 'Trust and privacy as constraints', zh: '把可信与隐私当作约束' },
        body: {
          en: 'The brief requires verified public trail data, ADA accessibility information where available, and no personal tracking unless the user opts in.',
          zh: '项目要求只使用经过核实的公共步道数据，尽量提供无障碍信息，未经用户同意不做任何个人追踪。',
        },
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
      en: 'A tabletop device for Settlers of Catan: one button rolls the dice, a wheel sets the robber’s position, and LEDs plus a screen show which tiles produce resources this round.',
      zh: '为《卡坦岛》设计的桌面设备：一个按钮掷骰子，一个旋钮设置强盗位置，LED 和屏幕实时显示本回合哪些地块产出资源。',
    },
    tags: ['ESP32', 'Physical computing', 'Interaction design'],
    facts: [
      { label: { en: 'Course', zh: '课程' }, value: { en: 'TECHIN 514', zh: 'TECHIN 514' } },
      { label: { en: 'Year', zh: '年份' }, value: { en: '2025', zh: '2025' } },
      { label: { en: 'Hardware', zh: '硬件' }, value: { en: 'ESP32, KY-040 encoder, OV7670 camera, MAX7219 LED matrix, ST7735 TFT', zh: 'ESP32、KY-040 编码器、OV7670 摄像头、MAX7219 LED 点阵、ST7735 屏幕' } },
      { label: { en: 'My role', zh: '我的职责' }, value: { en: 'Concept, interaction & system design', zh: '概念、交互与系统设计' } }, // TODO: 确认
    ],
    challenge: {
      en: 'Every Catan turn repeats the same bookkeeping: roll, add up, find every tile with that number, skip the one the robber is on, hand out resources. It slows the game and pulls players out of it.',
      zh: '《卡坦岛》每一回合都在重复同样的记账：掷骰、相加、找出所有对应数字的地块、跳过被强盗占领的那块、再分资源。这拖慢了游戏，也让人出戏。',
    },
    decisions: [
      {
        title: { en: 'One central button', zh: '一个居中的主按钮' },
        body: {
          en: 'The roll is the heartbeat of the game, so it gets the biggest, most central control. The ESP32 generates the 2–12 result.',
          zh: '掷骰是游戏的节拍，所以给它最大、最居中的按钮，由 ESP32 生成 2–12 的点数。',
        },
      },
      {
        title: { en: 'A physical wheel for the robber', zh: '用实体旋钮设置强盗' },
        body: {
          en: 'Players flick a rotary encoder to the robber’s tile, keeping the interaction tactile and at the table instead of on a phone.',
          zh: '玩家拨动旋转编码器到强盗所在地块，交互保持在桌面上、可以触摸，而不是去看手机。',
        },
      },
      {
        title: { en: 'Read the board once', zh: '开局只识别一次棋盘' },
        body: {
          en: 'A camera captures the tile layout at the start of the game, so the device knows which tiles to light for every roll.',
          zh: '开局时摄像头拍下地块布局，之后每次掷骰设备都知道该点亮哪些地块。',
        },
        tradeoff: {
          en: 'Image recognition adds cost and complexity; manual input stays available as a fallback.',
          zh: '图像识别增加了成本和复杂度，所以保留手动输入作为备选。',
        },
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
      en: 'A sensing water bottle companion: it measures the water level, counts every refill, sends the daily total to a phone over Bluetooth and shows progress on a physical needle gauge.',
      zh: '一个会感应的水瓶伴侣：测量水位、记录每次续水，通过蓝牙把每日饮水量发到手机，并用实体指针表盘显示进度。',
    },
    tags: ['ESP32', 'BLE', 'Sensor calibration', 'Stepper gauge'],
    facts: [
      { label: { en: 'Course', zh: '课程' }, value: { en: 'TECHIN 514', zh: 'TECHIN 514' } },
      { label: { en: 'Year', zh: '年份' }, value: { en: '2025', zh: '2025' } },
      { label: { en: 'Hardware', zh: '硬件' }, value: { en: 'Seeed XIAO ESP32C3, resistive water-level sensor, X27-168 gauge stepper, custom PCB', zh: 'Seeed XIAO ESP32C3、电阻式水位传感器、X27-168 表盘步进电机、自制 PCB' } },
      { label: { en: 'Firmware', zh: '固件' }, value: { en: 'C++ · PlatformIO', zh: 'C++ · PlatformIO' } },
    ],
    challenge: {
      en: 'Most of us have no idea how much water we actually drink in a day. Apps rely on remembering to log it. I wanted the bottle setup itself to notice — and to show progress somewhere you glance at without unlocking a phone.',
      zh: '大多数人并不知道自己一天到底喝了多少水，而记录类 App 要靠自己记得去打卡。我希望由设备自己察觉 —— 并把进度放在一个不用解锁手机、抬眼就能看到的地方。',
    },
    decisions: [
      {
        title: { en: 'Calibrate the sensor in three points', zh: '三点分段校准传感器' },
        body: {
          en: 'The resistive sensor is not linear, so I measured it dry, at 5 inches and fully submerged at 7 inches, and map between them piecewise. Each reading averages ten samples to smooth out noise.',
          zh: '电阻式传感器不是线性的，所以我分别在干燥、5 英寸和 7 英寸完全浸没时测量电阻，在三点之间分段换算水深；每次读数取 10 次采样平均来降低噪声。',
        },
        tradeoff: {
          en: 'Calibration is specific to this sensor and container; a new setup needs re-measuring.',
          zh: '校准值只适用于这个传感器和容器，换设备需要重新测量。',
        },
      },
      {
        title: { en: 'Count refills, not sips', zh: '记录续水，而不是每一口' },
        body: {
          en: 'A threshold with rising-edge detection treats each refill as one bottle (500 ml) and adds it to the daily total — a robust signal that ignores sloshing and tilting.',
          zh: '用阈值加上升沿检测，把每次续满记作一瓶（500 ml）累加到当日总量 —— 这个信号很稳定，不会被晃动和倾斜干扰。',
        },
        tradeoff: {
          en: 'Partial refills are not measured precisely.',
          zh: '没有续满的情况无法精确计量。',
        },
      },
      {
        title: { en: 'Bluetooth to the phone, a needle on the desk', zh: '蓝牙同步手机，指针留在桌面' },
        body: {
          en: 'The device advertises as “WaterTracker” and notifies connected phones whenever the total changes. On the desk, an X27-168 automotive gauge stepper turns a needle — progress you can read from across the room.',
          zh: '设备以“WaterTracker”名称广播蓝牙，总量变化时通知已连接的手机；桌面上，一个 X27-168 汽车仪表步进电机驱动指针，隔着房间也能看懂进度。',
        },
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
      en: 'A wind chime that rings without wind. Sensor nodes and a camera feed ESP32 boards; a trained gesture model lets you play the chime with your hand — rock strikes once, paper twice.',
      zh: '一个不需要风也会响的风铃。传感器节点和摄像头连接 ESP32；训练好的手势模型让你用手“演奏”风铃 —— 石头敲一下，布敲两下。',
    },
    tags: ['ESP32-S3', 'Gesture recognition', 'TensorFlow Lite', 'ESP-NOW'],
    facts: [
      { label: { en: 'My role', zh: '我的职责' }, value: { en: 'ML model training; motor & camera trigger code', zh: 'ML 模型训练；电机与摄像头触发代码' } },
      { label: { en: 'Team', zh: '团队' }, value: { en: 'Chunzhi Zheng, Yu Shi, Shiyi Chen, Suzy Liu', zh: 'Chunzhi Zheng、Yu Shi、Shiyi Chen、Suzy Liu' } },
      { label: { en: 'Hardware', zh: '硬件' }, value: { en: 'ESP32-S3 / C3, OV2640 camera, anemometer, stepper motor, electromagnet', zh: 'ESP32-S3 / C3、OV2640 摄像头、风速计、步进电机、电磁铁' } },
      { label: { en: 'Course', zh: '课程' }, value: { en: 'TECHIN 515', zh: 'TECHIN 515' } },
    ],
    challenge: {
      en: 'A wind chime only speaks when the weather lets it. The team asked what it would take for a chime to respond indoors — to wind measured elsewhere, and to people — while staying calm, wireless and self-contained.',
      zh: '风铃只有在有风的时候才会响。团队想知道：怎样让风铃在室内也能回应 —— 回应别处测到的风，也回应人 —— 同时保持安静、无线、一体化。',
    },
    sections: [
      {
        heading: { en: 'My contribution', zh: '我的贡献' },
        body: {
          en: 'I trained the gesture-recognition model and wrote the code that turns a recognised gesture into a camera-triggered motor strike. Teammates led PCB design and coordination (Chunzhi Zheng), enclosure design (Yu Shi) and sensor-data integration and trigger logic (Shiyi Chen).',
          zh: '我负责训练手势识别模型，并编写把识别结果转化为摄像头触发、电机敲击的代码。队友分别负责 PCB 设计与项目协调（Chunzhi Zheng）、外壳设计（Yu Shi），以及传感器数据整合与触发逻辑（Shiyi Chen）。',
        },
      },
    ],
    decisions: [
      {
        title: { en: 'Hand keypoints, not raw pixels', zh: '用手部关键点，而不是原始像素' },
        body: {
          en: 'The training pipeline extracts hand keypoints and augments them, then learns from those — a much smaller input than images, across gestures such as fist, palm, peace, like, OK and stop.',
          zh: '训练流程先提取手部关键点并做数据增强，再用关键点训练 —— 输入比图片小得多，覆盖拳头、手掌、比耶、点赞、OK、停止等多种手势。',
        },
      },
      {
        title: { en: 'Quantise to fit the microcontroller', zh: '量化模型以适配单片机' },
        body: {
          en: 'The trained Keras model is converted to TensorFlow Lite with dynamic and int8 quantisation so it can run at the edge on ESP32-class hardware.',
          zh: '训练好的 Keras 模型被转换成 TensorFlow Lite，并做动态和 int8 量化，使其能在 ESP32 级别的硬件上本地运行。',
        },
        tradeoff: {
          en: 'Quantisation trades a little accuracy for size and speed.',
          zh: '量化会牺牲少量精度，换取体积和速度。',
        },
      },
      {
        title: { en: 'A clear, playful mapping', zh: '清晰、好玩的映射' },
        body: {
          en: 'Rock = one strike, paper = two, scissors = silence. Results travel board-to-board over ESP-NOW — no router needed — to the controller that drives the stepper motor.',
          zh: '石头 = 敲一下，布 = 敲两下，剪刀 = 不响。识别结果通过 ESP-NOW 在板子之间直连传输（不需要路由器），交给驱动步进电机的控制板。',
        },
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

/** 视觉作品档案 · Visual archive (原图来自 Ksink012/Portfolio，见 docs/asset-provenance.json) */
const imgs = (id, n, start = 0) => Array.from({ length: n }, (_, i) => `/work/${id}-${i + start}.webp`)
const visualRaw = [
  ['alphabet', 'Alphabet', 'type', 'Typography · Book design', '字体 · 书籍设计', 6, 0, 'An exploration of letterforms, the alphabet, and the possibilities of the printed page.', '探索字形、字母与印刷页面的视觉可能性。', 'Typography.html'],
  ['keyboard', 'Keyboard', 'photo', 'Photography · Object study', '摄影 · 物件研究', 5, 0, 'A familiar object seen again through photographic detail, contrast and composition.', '通过摄影细节、对比和构图，重新观察熟悉的键盘。', 'index.html'],
  ['silken', 'Silken Fetters', 'book', 'Editorial · Typography', '编辑设计 · 字体', 4, 0, 'An editorial study bringing photographic texture and typographic composition into conversation.', '在摄影纹理与文字编排之间建立联系的编辑设计练习。', 'Spider.html'],
  ['dice', 'Dice', 'image', 'Visual exploration · 3D', '视觉探索 · 三维', 7, 0, 'One subject, many visual languages: material, geometry and contrasting treatments of dice.', '同一个主题，多种视觉语言：围绕骰子的材质、几何与风格探索。', 'dice.html'],
  ['make', 'MAKE', 'image', 'Visual communication', '视觉传达', 2, 0, 'A visual series exploring the material and expressive possibilities of the word MAKE.', '围绕 MAKE 这一文字主题，探索材质与视觉表达的可能性。', 'index.html'],
  ['rivers', 'Rivers Flowing', 'poster', 'Poster · Visual communication', '海报 · 视觉传达', 3, 0, 'A poster series working with natural textures, image and type.', '结合自然纹理、图像和字体编排的海报系列。', 'river.html'],
  ['empire', 'My Empire', 'poster', 'Poster design', '海报设计', 2, 0, 'Poster compositions pairing artwork imagery with a strong typographic hierarchy.', '结合艺术图像与清晰文字层级的海报编排。', 'My_Empire.html'],
  ['collector', 'The Collector', 'book', 'Book · Visual storytelling', '书籍 · 视觉叙事', 5, 1, 'A visual sequence told across a cover and illustrated spreads.', '通过封面与连续内页展开的视觉叙事。', 'Star.html'],
  ['how', 'How to Put an Elephant into the Fridge', 'book', 'Book design', '书籍设计', 5, 0, 'A book exploring playful visual storytelling across a sequence of pages.', '通过连续页面探索趣味视觉叙事的书籍项目。', 'LetterPress.html'],
  ['type', 'Practice in Type', 'type', 'Typographic studies', '字体编排练习', 3, 0, 'Compositional exercises in scale, direction, rhythm and hierarchy.', '围绕大小、方向、节奏和文字层级的构图练习。', 'Don.html'],
  ['cube', 'Cube', 'book', 'Form · Print', '形态 · 印刷', 2, 0, 'The printed page as a surface for geometric form.', '将印刷页面作为几何形态表达载体的探索。', 'Cube.html'],
  ['photo', 'Photographic Study', 'photo', 'Photography', '摄影', 1, 0, 'A photographic work from my visual archive.', '来自个人视觉创作档案的摄影作品。', 'index.html'],
  ['sculpture', 'Sculpture Study', 'photo', 'Objects · Fine art', '物件 · 艺术', 1, 0, 'A three-dimensional work from my material studies.', '来自材料探索的立体作品。', 'index.html'],
]
export const visualWorks = visualRaw.map(([id, name, kind, en, zh, n, start, dEn, dZh, page]) => ({
  id,
  title: { en: name, zh: name },
  kind,
  category: { en, zh },
  description: { en: dEn, zh: dZh },
  images: imgs(id, n, start),
  url: `https://github.com/Ksink012/Portfolio/blob/main/${page}`,
}))

export const visualKinds = [
  { id: 'type', label: { en: 'Typography', zh: '字体' } },
  { id: 'book', label: { en: 'Books & editorial', zh: '书籍与编辑' } },
  { id: 'poster', label: { en: 'Posters', zh: '海报' } },
  { id: 'image', label: { en: 'Image & 3D', zh: '图像与三维' } },
  { id: 'photo', label: { en: 'Photo & objects', zh: '摄影与物件' } },
]

/** 小工具 · Code & tools */
export const tools = [
  {
    name: 'Custom Movie Recommender',
    kind: { en: 'AI web app · Flask', zh: 'AI 网页应用 · Flask' },
    body: {
      en: 'Enter three favourite films; Gemini finds the common themes and suggests five more, with OMDb posters, a keyword word cloud and watchlist / not-interested lists. Built with Jialu Huang.',
      zh: '输入三部喜欢的电影，Gemini 分析共同主题并推荐五部新片，配合 OMDb 海报、关键词词云，以及“想看 / 不感兴趣”清单。与 Jialu Huang 合作完成。',
    },
    stack: ['Gemini API', 'Flask', 'ECharts', 'OMDb'],
    href: 'https://github.com/YifeiL1122/CustomMediaRecommender',
  },
  {
    name: 'DuckReader',
    kind: { en: 'Desktop tool · Python', zh: '桌面工具 · Python' },
    body: {
      en: 'A TXT reader with bookmarks, saved progress, adjustable type and line spacing, and a distraction-free transparent reading mode. tkinter and PyQt6 versions.',
      zh: '支持书签、阅读进度保存、字号与行距调整的 TXT 阅读器，带隐藏界面的透明阅读模式；有 tkinter 和 PyQt6 两个版本。',
    },
    stack: ['Python', 'PyQt6', 'Desktop UX'],
    href: 'https://github.com/YifeiL1122/DuckReader',
  },
  {
    name: 'Duckcup',
    kind: { en: 'Interactive system · React', zh: '交互系统 · React' },
    body: {
      en: 'A tabletop-game companion for building characters, tracking status effects and organising notes and maps. Multi-group and victory systems are still in progress.',
      zh: '桌游辅助工具：构建角色、追踪状态效果、整理笔记与地图。多组与胜利系统仍在开发中。',
    },
    stack: ['React', 'TypeScript', 'Zustand', 'Tailwind'],
    href: 'https://github.com/YifeiL1122/Duckcup',
  },
]

/** 能力 · Capabilities */
export const capabilities = [
  {
    no: '01',
    title: { en: 'UI/UX & service design', zh: 'UI/UX 与服务设计' },
    body: {
      en: 'User flows across several roles, merchant-facing interfaces and dashboards that turn complex inputs into clear feedback.',
      zh: '跨多个角色的用户流程、面向商家的界面，以及把复杂输入变成清晰反馈的看板。',
    },
    tools: ['Figma', 'FigJam', 'User flows', 'Prototyping'],
  },
  {
    no: '02',
    title: { en: 'Visual communication', zh: '视觉传达' },
    body: {
      en: 'Typography, book and editorial design, posters, photography and product visuals.',
      zh: '字体、书籍与编辑设计、海报、摄影与产品视觉。',
    },
    tools: ['InDesign', 'Illustrator', 'Photoshop', 'Typography'],
  },
  {
    no: '03',
    title: { en: 'Creative technology', zh: '创意技术' },
    body: {
      en: 'Front-end prototypes, AI-powered web tools, and physical computing with microcontrollers, sensors, on-device ML and custom PCBs.',
      zh: '前端原型、AI 网页工具，以及基于单片机、传感器、端侧机器学习和自制 PCB 的硬件交互。',
    },
    tools: ['React', 'Python', 'ESP32', 'TensorFlow Lite', 'KiCad'],
  },
]

/** 经历 · Experience — TODO: 核对并补充 */
export const experience = [
  {
    period: '2025 — 2026',
    org: { en: 'T-Mobile × student team', zh: 'T-Mobile × 学生团队' },
    role: { en: 'UI/UX designer', zh: 'UI/UX 设计' },
    note: {
      en: 'User-flow mapping, Bidding UX and the merchant dashboard for a 5G-gateway local advertising service.',
      zh: '为 5G 网关本地广告服务梳理用户流程，负责竞价体验与商家看板。',
    },
  },
  {
    period: '2025 — Now',
    org: { en: 'Rapid-diagnostics brand', zh: '快速检测品牌' }, // TODO: 公司名
    role: { en: 'Graphic & product designer', zh: '平面与产品视觉设计' },
    note: {
      en: 'Product catalogs, packaging, marketplace listings and marketing visuals.',
      zh: '产品目录、包装、电商详情页与营销视觉。',
    },
  },
  {
    period: '—', // TODO: 入学–毕业年份
    org: { en: 'University of Washington · GIX', zh: '华盛顿大学 · GIX' }, // TODO: 确认学位与年份
    role: { en: 'Technology Innovation', zh: '科技创新' },
    note: {
      en: 'TECHIN coursework in physical computing, prototyping and product development.',
      zh: 'TECHIN 系列课程：硬件交互、原型制作与产品开发。',
    },
  },
]

/** 关于 · About */
export const about = {
  paragraphs: [
    {
      en: 'I’m Suzy — a visual designer and a hands-on builder. My work spans UI/UX, visual communication and creative technology.',
      zh: '我是 Suzy —— 做视觉设计，也喜欢动手实现。我的工作横跨 UI/UX、视觉传达与创意技术。',
    },
    {
      en: 'My archive holds books, typography, posters and photography. Alongside it I build small tools and devices to find out how an interface really works once it is in someone’s hands.',
      zh: '我的作品档案里有书籍、字体、海报和摄影；同时我也做小工具和小设备，去看一个界面真正到了用户手里会怎样。',
    },
  ],
  principles: [
    { title: { en: 'Clarity first', zh: '清晰优先' }, body: { en: 'If it needs explaining, it needs redesigning.', zh: '需要解释的设计，就需要重新设计。' } },
    { title: { en: 'Make it to understand it', zh: '做出来才算想明白' }, body: { en: 'A prototype in hand beats a perfect plan on paper.', zh: '一个能拿在手里的原型，胜过纸上完美的方案。' } },
    { title: { en: 'Honest about ownership', zh: '坦诚说明分工' }, body: { en: 'Team work stays team work; I say exactly what I did.', zh: '团队成果归团队，我只讲清楚自己做了什么。' } },
  ],
}

/** 首页展示顺序（按 slug 排）；没列出的项目排在最后，待补充的项目再往后 */
const ORDER = ['t-mobile-t-ads', 'windless-chime', 'luca-bubu', 'water-tracker', 'catan-assistant']
const rank = (p) => (ORDER.includes(p.slug) ? ORDER.indexOf(p.slug) : ORDER.length) + (p.pending ? 100 : 0)
export const orderedProjects = [...projects].sort((a, b) => rank(a) - rank(b))
