# Olivia's academic website

本项目保存 [Olivia's HOME](https://oliviayanhuang.github.io/) 的 Next.js 开发源码。

## 日常更新和预览

- `content/news.toml` 增加科研动态。每条新闻填写 `date`、`content`，如有链接则填写 `url`。按希望展示的顺序保存。
- `content/publications.bib` 更新论文和 DOI。`selected = {true}` 会让论文进入首页候选列表；首页展示最近两篇。正常填写 `month`；如果原始引用格式不含月份，可使用 `sort_month` 控制首页排序。
- `content/bio.md`、`content/about.toml` 更新介绍与研究兴趣。
- `content/conferences.toml`、`content/manuscripts-under-review.md`、`content/manuscripts.md` 更新会议及获奖记录、在审论文与正在撰写的论文。会议报告可以填写 `award` 为该报告显示获奖标识。
- `content/teaching.toml` 更新教学课程。
- `content/projects.toml` 增加项目；图片存放在 `public/projects/images/`；较长的项目详情可在 `content/projects/` 编写 Markdown，再填写 `source`，公开附件放在 `public/projects/materials/`。
- `content/blog.toml` 登记博客文章，正文放在 `content/blog/`，图片放在 `public/blog/`。

使用 `.nvmrc` 指定的 Node.js 22，运行 `npm ci`，再运行 `npm run dev` 预览。发布前运行 `npm run build` 和 `npm run verify:export`。

## 手动发布

源码保存在 `oliviayanhuang/PRISM`。独立的 `oliviayanhuang/oliviayanhuang.github.io` 仓库保存 soundtrack 网站与 **Deploy personal website** 工作流。将源码更新合并到 PRISM `main` 后，在部署仓库的 Actions 中运行该工作流。默认构建 `main`，保留 soundtrack，并在 `publish` 被勾选时发布；取消勾选可只构建部署包。首次启用时，需在部署仓库 Settings → Pages 中把 Source 改为 GitHub Actions。

部署由 Next.js 全新生成 `out/`，请通过上述内容和组件修改网站。PRISM 自带的 **Verify PRISM source** 工作流仅验证构建。

---

<div align="center">
  <img src="./logo.png" alt="PRISM Logo" height="100"/>
</div>

# PRISM

**English** · [中文](README_cn.md) · [Demo](https://prism-demo.pages.dev)  · [Changelog](CHANGELOG.md)

**If you like this project, please give it a star ⭐️**

PRISM stands for **P**ortfolio & **R**esearch **I**nterface **S**ite **M**aker. It is a modern, configurable, and high-performance personal website template built with Next.js, Tailwind CSS, and TypeScript. It is designed for researchers, developers, and academics to showcase their work, publications, and portfolio with ease.

![PRISM Preview](screenshot.png)

## ✨ Features

*   **📄 Configuration-Driven**: Manage your entire site's content using simple `TOML`, `Markdown`, and `BibTeX` files in the `content/` directory. No code changes required for content updates!
*   **📚 BibTeX Support**: Directly render your publications from a `.bib` file. Includes search, filtering (Year, Type), and automatic citation generation.
*   **🎨 Modern Design**: Clean, responsive UI with a beautiful serif/sans-serif typography pairing, smooth animations (Framer Motion), and Dark Mode support.
*   **⚡️ High Performance**: Built on Next.js 20 with Turbopack. Static export ensures blazing fast load times and easy deployment.
*   **🔍 SEO Optimized**: Dynamic metadata generation for every page.
*   **🧩 Dynamic Routing**: Easily add new pages by simply creating a config file.

## 🚀 Getting Started

### Prerequisites

*   Node.js 22 or later
    *   **Important**: Please download and install Node.js manually from [https://nodejs.org/en/download](https://nodejs.org/en/download).
    *   Better not to use the pre-installed version on your system, as it may be outdated or incompatible.
*   npm, pnpm, or yarn

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/xyjoey/PRISM.git
    cd PRISM
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Configuration

All content lives in the `content/` directory.

### 1. Global Site Config (`content/config.toml`)
Configure your site title, author details, social links, and navigation menu here.

```toml
[site]
title = "Your Name"
description = "Personal website of Your Name"
url = "https://your-website.com"

[author]
name = "Your Name"
title = "PhD Student / Researcher"
# ...

[features]
enable_likes = true
```

### 2. Homepage (`content/about.toml`)
Customize the "About" section, "News", and "Selected Publications" on the homepage.

### 3. Publications (`content/publications.bib`)
Export your publications from Google Scholar, Zotero, or Mendeley to `content/publications.bib`. PRISM automatically parses this file to generate your Publications page. Customize the display of publications by changing `selected`, `preview` and `description` keys in the bib file. 

### 4. Adding New Pages
To add a new page (e.g., "Projects"), create a TOML file in `content/` (e.g., `content/projects.toml`) and add it to the `navigation` list in `content/config.toml`.

Supported page types:
*   `text`: Renders Markdown content (Great for CVs, Bio).
*   `card`: Renders a list of cards (Great for Projects, Awards).
*   `publication`: Renders the full publications list with filters.

## 📦 Deployment

PRISM is optimized for static deployment.

```bash
npm run build
```

This generates a static `out/` directory that can be hosted anywhere.

👉 **[Read the full Deployment Guide](docs/deployment.md)** for instructions on deploying to **GitHub Pages** and **Cloudflare Pages**.

## 📂 Project Structure

```
PRISM/
├── content/              # All user-editable content (TOML, BibTeX, MD)
├── public/               # Static assets (images, papers)
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # React components
│   ├── lib/              # Utility functions (parsers, config loaders)
│   └── types/            # TypeScript definitions
├── next.config.ts        # Next.js configuration
└── tailwind.config.ts    # Tailwind CSS configuration
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
