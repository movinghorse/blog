# 行骏的笔记

写代码，读书，记录所思所想。

**线上访问地址** <https://www.yeahxj.com/> · [文章归档](https://www.yeahxj.com/archives/) · [部署记录](https://github.com/movinghorse/blog/actions/workflows/pages.yml)

![山间一轮红日，江上一叶扁舟](themes/linen/source/images/river.webp)

这里存放博客的 Markdown 原文、Hexo 配置和自用主题 [Linen](themes/linen/)。首页按时间倒序排列，每页 10 篇。点击右上角的放大镜可以搜索文章标题，列表右上角可以切换摘要和紧凑视图。浏览器会记住上次的选择。

## 本地预览

使用 Node.js 22 和 npm，与 GitHub Actions 的构建环境保持一致。首次运行时执行以下命令。

```sh
git clone https://github.com/movinghorse/blog.git
cd blog
npm ci
npm run server
```

打开 [localhost:4000](http://localhost:4000/)。后续预览只需在仓库根目录运行 `npm run server`。修改站点或主题配置后，重启预览服务。

## 写一篇文章

用简短的英文文件名确定链接，再在 Markdown 文件里填写中文标题。

```sh
npx hexo new post "reading-notes"
```

打开生成的 `source/_posts/reading-notes.md`，保留实际发表时间，按需补充分类和标签。

```markdown
---
title: 读书时记下的几个问题
date: 2026-01-18 10:00:00
categories:
  - 阅读
tags:
  - 读书笔记
---

把最想说的一段写在开头，首页会用它作为摘要。

<!-- more -->

从这里展开正文。
```

- **摘要**　用 `<!-- more -->` 标记摘要结束的位置。省略时，首页会从正文开头提取文字，最多显示两行。
- **配图**　例如把图片放在 `source/attachments/reading-notes/desk.jpg`，在正文中写 `![书桌](/attachments/reading-notes/desk.jpg)`。
- **草稿**　未完成的文章可用 `npx hexo new draft "draft-title"` 创建，用 `npm run server -- --draft` 预览。当前配置启用了 `future: true`，填写未来日期仍会参与构建。

上例的地址为 `/2026/01/18/reading-notes/`，日期按上海时区计算。旧文章文件名中的日期前缀由 [链接兼容脚本](scripts/post-url-cleanup.js) 自动去除，并为旧地址生成跳转页。Giscus 按页面路径关联评论，修改已发布文章的日期或文件名时要留意原链接和评论。

## 维护站点

| 想改什么 | 从哪里开始 |
| --- | --- |
| 站名、域名、时区、分页 | [站点配置](_config.yml) |
| 文章与新文章模板 | [文章目录](source/_posts/) · [文章模板](scaffolds/post.md) |
| 独立页面 | [工具](source/tools/index.md) · [编程](source/coding/index.md) · [招聘](source/jobs/index.md) · [关于](source/aboutme.md) |
| 导航菜单、Giscus 评论 | [Linen 配置](themes/linen/_config.yml) |
| 首页、文章页与共用组件 | [首页模板](themes/linen/layout/index.ejs) · [共用模板](themes/linen/layout/_partial/) |
| 排版、插画、搜索和视图切换 | [样式](themes/linen/source/css/style.css) · [图片](themes/linen/source/images/) · [脚本](themes/linen/source/js/linen.js) |

主题会根据 [样式文件内容生成版本号](themes/linen/scripts/stylesheet-version.js)，修改 CSS 后重新构建即可刷新样式链接。若本地仍显示旧内容，运行 `npm run clean` 清除缓存和生成文件，再重新构建。

## 构建与发布

1. 运行 `npm run build`，确认生成了 `public/index.html`。用本地预览检查首页摘要、文章链接和配图。
2. 提交源码并推送到 `main`。[GitHub Actions](.github/workflows/pages.yml) 会安装依赖、构建并将 `public/` 发布到 GitHub Pages。
3. 在 [部署记录](https://github.com/movinghorse/blog/actions/workflows/pages.yml) 查看结果，再打开 [正式站点](https://www.yeahxj.com/) 核对。需要重新发布同一版本时，可在工作流页面选择 **Run workflow**。

**请勿运行 `npm run deploy`。** 仓库中保留的 Hexo Git 部署配置指向源码分支 `main`，手动执行可能用静态文件覆盖源码。

`public/`、`dist/` 和 `db.json` 均已被 Git 忽略。只有需要单独生成 Sites 构建产物时才使用 `npm run sites:build`，它会重建 `dist/static/` 和 `dist/server/`。
