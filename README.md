# VPNKnows (`vpnknows.blog`) — 纯 HTML + 原生 CSS 静态网站

面向普通读者的「机场节点与 VPN 知识」站点，围绕「机场推荐与VPN推荐」核心主题建设。

## 核心特点

- **零构建器、零框架**：纯语义化 HTML5 + 原生 CSS（`css/style.css`）+ 极简原生 JS（仅移动端导航开关与离线兼容的站内搜索），页面秒开。
- **100% 标准相对路径**：所有 CSS、JS、图片与站内跳转均严格采用相对路径（如 `css/style.css`、`../css/style.css`、`airports/index.html`、`../index.html`），**严禁使用 `/` 开头根绝对路径**。
- **双击即用 & 上线即用**：在本地直接双击 `index.html`（`file://` 协议）即可完整加载样式、图片、跳转与站内搜索；直接上传至静态托管平台或服务器即可部署到 `https://vpnknows.blog`。
- **完整 SEO / GEO 支持**：每页独立 `title`、`meta description`、`canonical`、Open Graph、Twitter Card、JSON-LD 结构化数据（`WebSite`、`Organization`、`BreadcrumbList`、`CollectionPage`/`ItemList`、`Article`/`BlogPosting`/`TechArticle`、`HowTo`、`FAQPage`），并附带 `robots.txt`、`sitemap.xml`、`rss.xml` 与 `llms.txt`。

## 目录与页面路径说明

| 栏目 / 页面 | 本地文件路径 | 线上访问路径 |
| --- | --- | --- |
| 首页 | `index.html` | `https://vpnknows.blog/` |
| 机场推荐 | `airports/index.html` 及子页面 | `https://vpnknows.blog/airports/` |
| VPN 推荐 | `vpns/index.html` 及子页面 | `https://vpnknows.blog/vpns/` |
| 机场排行 | `rankings/index.html` | `https://vpnknows.blog/rankings/` |
| 机场测评 | `reviews/index.html` 及子页面 | `https://vpnknows.blog/reviews/` |
| 知识库（5 大主题） | `knowledge/index.html` 及子页面 | `https://vpnknows.blog/knowledge/` |
| 使用教程 | `tutorials/index.html` 及子页面 | `https://vpnknows.blog/tutorials/` |
| 博客文章（含分页） | `blog/index.html`、`blog/page-2.html` 及文章页 | `https://vpnknows.blog/blog/` |
| 分类与归档 | `categories/index.html` 及各分类页 | `https://vpnknows.blog/categories/` |
| 站内搜索 | `search.html`（数据源 `js/search-data.js`） | `https://vpnknows.blog/search.html` |
| 关于 / 联系 / 隐私 / 404 | `about.html`、`contact.html`、`privacy.html`、`404.html` | 对应根路径 `.html` |
| 纯 HTML 写作模板 | `templates/article-template.html`、`review-template.html`、`tutorial-template.html` | 不被索引（`noindex`） |
| 样式、脚本与图片 | `css/style.css`、`js/main.js`、`js/search-data.js`、`images/*` | 相对路径引用 |

## 本地预览

无需安装 Node.js 或运行任何构建命令：

- **方式一（推荐快速预览）**：直接双击打开根目录下的 `index.html`（`file://` 协议），即可完整浏览全站页面、图片、样式、分页与站内搜索。
- **方式二（本地 HTTP 预览，可选）**：在目录中执行 `python -m http.server 8080` 后访问 `http://localhost:8080`。

## 日常新增与维护方式

1. **新增文章 / 测评 / 教程**：从 `templates/` 复制对应纯 HTML 模板到目标栏目文件夹（如 `blog/`、`reviews/`、`knowledge/`、`tutorials/`），修改 `<title>`、`<meta name="description">`、`canonical`、正文与更新时间即可。
2. **保持严格相对路径**：子目录内文件引用根目录资源使用 `../css/style.css`、`../js/main.js`、`../images/xxx.svg`，跳转同目录页面直接写 `xxx.html`，跳转其他栏目写 `../airports/index.html`。
3. **同步索引**：新增页面后，顺手在对应栏目 `index.html`、`categories/index.html`、`js/search-data.js` 和 `sitemap.xml` 中追加一条记录。

## 部署到 `vpnknows.blog`

因为是纯静态 HTML 文件，无需配置任何构建命令：

- **Cloudflare Pages**：直接拖拽上传整个目录，或关联 Git 仓库（Build command 留空、Output directory 填 `.`），在 Custom domains 绑定 `vpnknows.blog` 并开启 HTTPS。
- **GitHub Pages / Vercel / Netlify**：直接部署根目录静态文件，绑定 `vpnknows.blog` 并将 `www.vpnknows.blog` 301 重定向至 `https://vpnknows.blog`。
- **自有服务器 / Nginx**：将全部文件上传至站点根目录（如 `/var/www/vpnknows.blog`），设置 `index index.html;` 与 `error_page 404 /404.html;` 即可。
