# Suzy Yifei Liu — Portfolio

A bilingual (English / 中文) designer + front-end developer portfolio built with React and Vite, with a hand-written WebGL metaball hero.

中英双语个人作品集，React + Vite 构建，首屏是手写的 WebGL 液态球动效。

## Quick start · 本地运行

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 输出到 dist/
npm run preview  # 本地预览打包结果
```

Requires Node.js 18+.

## Editing content · 修改内容

**All copy lives in [`src/content.js`](src/content.js).** Every string is a `{ en, zh }` pair, so editing it updates both languages. Anything marked `TODO` is placeholder content.

**所有文字都在 `src/content.js`。** 每条文案都是 `{ en, zh }` 双语对象，标了 `TODO` 的是占位内容。

| 要改的内容 | 位置 |
| --- | --- |
| 姓名、邮箱、城市、社交链接 | `site` |
| 首屏标题与简介（`*星号*` 包住的词会变成衬线斜体强调） | `ui.hero` |
| 精选案例 | `projects` |
| 视觉作品档案（13 组） | `visualWorks` |
| 代码小工具 | `tools` |
| 能力 | `capabilities` |
| 经历 | `experience` |
| 关于我、工作原则 | `about` |

### Projects · 作品

Each project becomes a card on the home page and a case study at `#/work/<slug>`. The case study follows the structure hiring managers look for: **challenge → key decisions (with trade-offs) → outcome → what I learned**.

每个项目在首页生成一张卡片，并自动生成案例详情页 `#/work/<slug>`。案例页结构：问题 → 关键决策（含取舍）→ 结果数据 → 收获。

- `pending: true` 的项目会显示「资料待补」，并自动排到最后；补齐资料后删掉这一行。
- 封面：`cover: 'image'` 搭配 `image: '/work/xxx.webp'` 使用真实图片（`imageFit: 'contain'` 完整显示海报）；
  其他值（`phone` / `map` / `catan` / `water` / `chime`）是代码绘制的示意图，颜色用 `tone`。
- 案例页区块都是可选的：`challenge`、`sections`、`decisions`、`flow`、`system`、`gallery`、`links`、`learned`。
- 内容原则：只写有出处的事实，团队项目写清个人职责，不编造数据。图片来源见 `docs/asset-provenance.json`。
- 建议首页保留 **2–4 个**最强的项目。

### Portrait · 个人照片

Put your photo at `public/portrait.jpg` and replace the placeholder block in `src/components/Home.jsx` (search for `TODO`).

## Structure · 目录

```
src/
  content.js            所有双语内容
  i18n.jsx              语言切换（自动识别浏览器语言并记住选择）
  hooks.js              hash 路由、滚动出现动画、导航高亮
  styles.css            设计变量 + 全部样式
  components/
    MetaBalls.jsx       原生 WebGL 液态球（无依赖，离屏暂停）
    Nav.jsx  Home.jsx  CaseStudy.jsx  Contact.jsx  Cover.jsx
```

## Design notes · 设计说明

- **Palette:** warm paper `#f4f1ea`, ink `#161513`, one accent `#ff5b2e` (`--accent-ink` `#c2401a` for text, AA contrast).
- **Type:** Inter (UI / headlines), Instrument Serif (italic emphasis), JetBrains Mono (labels). Chinese uses the system font (PingFang SC / Microsoft YaHei), so no multi-megabyte CJK font download.
- **Motion:** scroll reveals, hover states and the WebGL field all turn off under `prefers-reduced-motion`; if WebGL is unavailable a static gradient takes its place.
- **Routing:** hash-based (`#/work/slug`), so it works on GitHub Pages or any static host without server rewrites.

## Deploy · 部署

**GitHub Pages（已配置）**：`.github/workflows/deploy.yml` 会在每次推送到 `main` 时自动构建并发布。
第一次需要在仓库 Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。
发布地址：`https://ksink012.github.io/`

也可以把 `npm run build` 生成的 `dist/` 上传到 Vercel / Netlify 或任意静态托管；`vite.config.js` 使用相对路径 `base: './'`，放在任何子目录都能用。

## License

MIT
