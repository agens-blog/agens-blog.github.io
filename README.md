# Agens Blog

Source for https://agens-blog.github.io, built with [Astro](https://astro.build).

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出到 dist/
```

如果开发服务器报 `ENOSPC: System limit for number of file watchers reached`（共享机器上 inotify 被占满），改用轮询监听：

```bash
npm run dev:poll
```

## 暗色模式

右上角按钮切换，选择会记在浏览器里；没选过时跟随系统设置。
- 配色：`src/styles/global.css` 里的 `:root[data-theme='dark']`
- SVG 图（深色线条、透明背景）在暗色下自动反色；照片等位图不变。某张 SVG 不想反色就加 `class="no-invert"`

## 写文章

在 `src/content/blog/` 新建 `my-post.md`（或 `.mdx`），URL 为 `/blog/my-post/`：

```markdown
---
title: 'Post title'
description: 'One-line summary'
pubDate: '2026-12-10'
authors: ['Agens Team']             # 可选
heroImage: '../../assets/cover.svg'  # 可选，封面图（米色底）
links:                               # 可选，封面下的按钮行
  - { label: 'Paper', href: 'https://…', filled: true }
  - { label: 'GitHub', href: 'https://…' }
toc: false                           # 可选，关闭左侧目录
---
```

- 数学公式：`$...$` 行内，`$$...$$` 独立成行（KaTeX）
- 代码块：三个反引号加语言名（Shiki 高亮）
- 脚注 `[^1]`：宽屏时显示在正文右侧边栏（和引用处对齐），窄屏时收到文末
- 比正文更宽的图表：在 MDX 里用 `<div class="bleed">…</div>` 包起来

## MDX 组件（`.mdx` 文章里直接用，不需要 import）

带编号图注的图（"Figure N:" 自动编号）：

```mdx
<Figure caption="图注文字">
![alt](../../assets/chart.svg)
</Figure>
```

左右对比卡片（窄屏自动上下排列，`accent` 为蓝色强调）：

```mdx
<Compare caption="图注文字">
  <Panel label="Early in RL" note="verbose">
第一行
第二行（卡片内换行会原样保留）
  </Panel>
  <Panel label="Late in RL" note="compressed" accent>
...
  </Panel>
</Compare>
```

图注需要链接或斜体时，用 `<Fragment slot="caption">…</Fragment>` 代替 `caption` 属性；
`<Figure plain>` 去掉米色底，`bleed` 让图比正文栏更宽。
MDX 正文里的 `{` `}` `<` 会被当成代码，要写成 `\{` `\}` `&lt;`（公式和代码块里不受影响）。

## 保持原设计的项目页

`/blog/agensh/` 和 `/blog/agensh-1-5/` 是 Agensh 两个项目页的原样（自己的样式、动画、悬停交互），只在顶部加了本站的导航栏：

- 页面本身：`src/projects/agensh.html`、`src/projects/agensh-1-5.html`，是项目页 `index.html` 的原样拷贝
- 图、字体、脚本、回放：`public/blog/agensh/`、`public/blog/agensh-1-5/`（页面里的相对链接都指向这里）
- 路由：`src/pages/blog/agensh.astro`、`src/pages/blog/agensh-1-5.astro`，套 `src/layouts/ProjectPage.astro`（加导航栏、暗色模式和暗色配色；原站上指向别处的链接在这里改写，比如 1.5 页里的 `../`）
- 两页互相跳转：1.5 页左上角的 “← Agensh 1.0” 是原页面自带的；1.0 页右上角的 “Agensh 1.5 →” 是在 `src/pages/blog/agensh.astro` 里加的，`src/projects/agensh.html` 仍是原样拷贝
- 博客列表和 RSS：`src/content/blog/agensh.md`、`agensh-1-5.md`，只有 frontmatter，`standalone: true` 表示页面另有文件

项目页更新后，把新的 `index.html` 拷到 `src/projects/`，改动过的图、脚本拷到 `public/blog/<文章>/` 对应位置即可。

## 发布

推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并部署。
首次需要在仓库 Settings → Pages → Source 选择 **GitHub Actions**。

## 常改的文件

- 站点标题、描述、GitHub 链接：`src/consts.ts`
- 顶部导航：`src/components/Header.astro`
- 首页 / 关于页：`src/pages/index.astro`、`src/pages/about.astro`
- 全局样式和配色变量（`--color-*`、`--measure` 等）：`src/styles/global.css`
- 文章页布局（标题、封面、按钮行、左侧目录）：`src/layouts/BlogPost.astro`
