<div align="center">

# zhuoyixie.com

**Zhuoyi Xie（Nick）的个人学术主页 —— Editorial Minimalism，零构建、零依赖。**

[在线访问](https://zhuoyixie.com) · [GitHub](https://github.com/2687386380-afk) · [ORCID](https://orcid.org/0009-0008-8410-5905) · [邮箱](mailto:2687386380@qq.com)

![build](https://img.shields.io/badge/build-none-1F5B68?style=flat-square)
![dependencies](https://img.shields.io/badge/dependencies-0-1F5B68?style=flat-square)
![stack](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20Vanilla%20JS-1C1C1C?style=flat-square)
![contrast](https://img.shields.io/badge/contrast-WCAG%20AA-1F5B68?style=flat-square)
![print](https://img.shields.io/badge/print-2%20pages-1F5B68?style=flat-square)

</div>

---

## 这是什么

一个可以直接丢到 GitHub Pages 的单页个人主页：**纯 HTML + CSS + Vanilla JS**，没有构建步骤、没有外部 CDN、没有第三方脚本与埋点。上传即生效。

- **线上域名**：https://zhuoyixie.com （由 `CNAME` 指向）
- **托管仓库**：`2687386380-afk/2687386380-afk.github.io`
- **设计取向**：Editorial Minimalism —— 温暖纸感底色、衬线标题、760px 阅读列宽、克制的青黛绿点缀

## 页面结构

| 区块 | 内容 |
| --- | --- |
| Hero | 头像、姓名（EN / 中文切换）、一句话定位、GitHub / ORCID / Guanlan Journal 快速外链 |
| 01 About | 中英双语简介 |
| 02 Focus | 三张方向卡片（CS & Math Foundations / Local-First AI & Dev Tools / Human–AI Collaboration） |
| 03 Projects | 五张叙事型项目卡片，可按 All / Web / Dev Tools 筛选，每张恰好一句技术亮点 |
| 04 Open-Source Tools | 已上线公开工具的一行式索引：名称 + 一句话 + `Live Online` / `Open Source` 徽章 |
| 05 Now | 近况快照 |
| 06 Links | 外链列表（每行可一键复制）+ 联系与反馈入口 |

## 公开工具矩阵

| 项目 | Live Online | Open Source |
| --- | --- | --- |
| Guanlan Journal · 观澜集 | https://guanlanji.cn | [guanlanji](https://github.com/2687386380-afk/guanlanji) |
| AI Pulse | [ai-pulse](https://2687386380-afk.github.io/ai-pulse/) | [ai-pulse](https://github.com/2687386380-afk/ai-pulse) |
| Intern & NewGrad Radar | [intern-radar](https://2687386380-afk.github.io/intern-radar/) | [intern-radar](https://github.com/2687386380-afk/intern-radar) |
| Contest Radar | [contest-radar](https://2687386380-afk.github.io/contest-radar/) | [contest-radar](https://github.com/2687386380-afk/contest-radar) |
| OJ Local Judge | — | [oj-local-judge](https://github.com/2687386380-afk/oj-local-judge) |
| Local Tooling Suite（PhD Radar / Local RAG / Repo Inspector / Pi Ollama Studio） | — | [全部仓库](https://github.com/2687386380-afk?tab=repositories) |

这组开源效率工具由 Zhuoyi Xie 主导需求定义与测试验收，并结合多 Agent 协作构建。

## 设计系统

| 项目 | 取值 |
| --- | --- |
| 背景（温暖纸感） | `#FAF9F6` |
| 正文（深炭墨） | `#1C1C1C` |
| 点缀（青黛绿） | `#1F5B68` |
| 活力点缀（仅 Live 标记使用） | `#C0553A` |
| 阅读列宽 | 760px |
| 标题字体 | 系统衬线字体栈（Iowan Old Style / Palatino / Georgia + 宋体系中文回退） |
| 正文字体 | 系统无衬线字体栈（含中文字体回退） |
| 暗色主题 | 顶栏一键切换（Light / Dark），记忆到 `localStorage` |

## 交互与细节

- 吸顶毛玻璃导航 + 阅读进度条 + 滚动高亮当前区块；导航顺序与文档顺序一致（About → Focus → Projects → Tools → Links）
- `Live Online`（实心点缀色）与 `Open Source`（描边中性）两枚徽章在卡片与工具索引中共用同一套组件，视觉上一眼可分
- 中文模式下姓名规范写作 **谢卓益（Zhuoyi Xie）**，英文模式保持 `Zhuoyi Xie` / `You can call me Nick.`；中英内容 100% 配对
- 键盘快捷键：`T` 主题、`L` 语言、`C` 复制本页链接
- 复制成功轻提示（文案随中英模式切换）、滚动显现动画、`prefers-reduced-motion` 适配
- 移动端（≤720px）触控区不低于 40px，375px 视口零横向溢出
- `@media print`：`Ctrl+P` 导出干净的 **2 页** PDF —— 隐藏导航与交互按钮、强制浅色纸面、展开外链地址、工具索引压缩为每行一条

## 学术级 SEO

canonical、Open Graph、Twitter Card、`Person` 结构化数据（JSON-LD，含 `email`）、`rel="me"` 身份链接、内联 SVG Favicon（浅色 / 深色各一枚，零外部请求）、PWA 清单 `manifest.json`（192 / 512 / maskable 本地 PNG 图标）。

## 机器可读索引 `/llms.txt`

根目录的 `llms.txt` 遵循 `llmstxt.org` 约定（`# H1` + `> blockquote` + `## H2` 链接列表），只写可公开核实的事实，供大模型与 Coding Agent 一次读懂本站：

- **Identity**：主页、ORCID、GitHub、邮箱
- **Live Sites**：6 个已上线公网站点
- **Public Source Repositories**：10 个公开源码仓库
- **Machine-Readable Data Entry Points**：`ai-pulse` / `intern-radar` / `contest-radar` / `phd-radar` 的静态 JSON 快照（零 API Key）与三个 `SKILL.md` Agent 入口

`index.html` 的 `<head>` 里用 `<link rel="alternate" type="text/markdown" href="./llms.txt">` 声明该索引（相对路径，不引入任何外部请求）。内容真实性标准与全站一致：不写未公开信息，不虚构任何经历或成果。

## 目录结构

```
.
├── index.html                  # 单页主页
├── CNAME                       # 自定义域名：zhuoyixie.com
├── llms.txt                    # 机器可读索引（llmstxt.org 约定）
├── manifest.json               # PWA 清单（本地图标，无外部资源）
├── portrait.jpg                # 头像（540 × 720）
├── assets/
│   ├── style.css               # 设计系统、响应式与打印样式
│   ├── main.js                 # 主题 / 语言 / 筛选 / 滚动细节
│   ├── icon-192.png            # 应用图标（192 × 192）
│   ├── icon-512.png            # 应用图标（512 × 512）
│   └── icon-maskable-512.png   # maskable 图标（安全区内收）
├── tests/
│   ├── test_homepage.py        # 主页自检（仅标准库）
│   ├── test_tool_matrix.py     # 公开工具矩阵契约测试
│   └── test_llms_txt.py        # llms.txt 结构、事实与可服务性测试
└── README.md
```

## 本地预览

```bash
cd D:\Projects\zhuoyixie-site
C:\msys64\ucrt64\bin\python.exe -m http.server 8000
```

打开 http://localhost:8000 即可预览；`file://` 直接打开也能看，但建议用本地服务器验证资源路径。

## 自动化自检

```bash
C:\msys64\ucrt64\bin\python.exe -m unittest discover -s tests -v
```

测试覆盖：

- `index.html`、`CNAME`、`portrait.jpg`、CSS / JS 资源与 README 是否存在
- `CNAME` 内容必须为 `zhuoyixie.com`，且头像为有效 JPEG
- 必需的区块锚点、导航、主题 / 语言切换、项目筛选结构是否齐全
- 中文模式必须使用真实姓名「谢卓益（Zhuoyi Xie）」，英文模式文案保持不变
- 每张项目卡片恰好一句技术亮点；观澜卡片带双站联动标记
- 进度条、复制按钮、轻提示与快捷键等微交互结构是否齐全
- 移动端（≤720px）触控区尺寸是否达标
- 依据设计变量计算 WCAG 对比度（正文 / 次要文字 / 点缀色）
- canonical、Open Graph、Twitter Card、robots 与 JSON-LD 结构化数据是否规范且只陈述可核实事实
- Favicon 必须是内联 SVG（纯路径、浅色 / 深色两枚、零外部请求）
- `manifest.json` 字段完整性、图标为本地 PNG 且声明尺寸与实际像素一致
- `@media print` 隐藏导航交互按钮、保留完整履历、强制浅色纸面并展开外链地址
- 联系与反馈入口：`mailto:` 链接、邮箱复制按钮、JSON-LD `email` 字段、打印样式与移动端排版
- 公开工具矩阵：六个条目、全部真实公网 URL、Live / Repo 徽章成对且互斥、外链一律 `target="_blank" rel="noopener"`
- 工具索引的中英配对、诚实定位说明、移动端单列与 40px 触控高度、打印压缩契约（不破第 3 页）
- 全站零 HTML 注入面（无 `innerHTML` / `insertAdjacentHTML` / `document.write` / `eval`）
- 无外部 CDN 硬依赖（无外部脚本、样式、字体、图片；CSS 中无外链 `url()`）
- 无敏感 / 虚构关键词，无硬编码 `C:\Users\...` 等本机路径
- `llms.txt`：存在且为 UTF-8、单一 `# H1` + `> blockquote` + `## H2` 链接列表、6 个站点与 10 个仓库 URL 精确匹配、快照与 `SKILL.md` 入口齐全、无违禁 / 虚构词、`<link rel="alternate" type="text/markdown">` 声明存在、本地 HTTP 200 且 Content-Type 为 `text/plain` 或 `text/markdown`
- 启动临时本地 HTTP Server，逐个请求核心资源（含 manifest 与图标）并断言 200 响应

## 一键覆盖同步到 GitHub Pages

目标仓库：`2687386380-afk/2687386380-afk.github.io`（确保本机已配置对该仓库的 SSH 或 HTTPS 推送权限）。

在项目根目录执行：

```bash
cd D:\Projects\zhuoyixie-site

# 1. 拉取线上仓库的最新内容
git clone git@github.com:2687386380-afk/2687386380-afk.github.io.git .pages-sync

# 2. 用本地成品覆盖站点文件（保留 .pages-sync/.git）
cp -f index.html CNAME manifest.json llms.txt portrait.jpg README.md .pages-sync/
cp -Rf assets tests .pages-sync/

# 3. 提交并推送
cd .pages-sync
git add -A
git commit -m "Deploy zhuoyixie.com"
git push origin main
```

如果默认分支不是 `main`（例如 `master`），把最后一行换成对应分支名。首次部署后，在仓库的 **Settings → Pages** 中确认：

1. Source 选择 `Deploy from a branch`，分支选默认分支、目录为 `/ (root)`；
2. Custom domain 填写 `zhuoyixie.com` 并勾选 **Enforce HTTPS**（`CNAME` 文件已就位）。

推送后等待 1–2 分钟，访问 https://zhuoyixie.com 验证即可。`.pages-sync` 是临时同步目录，确认部署成功后可按需删除。

## 联系与反馈

| 渠道 | 地址 | 适用场景 |
| --- | --- | --- |
| 邮箱 | [2687386380@qq.com](mailto:2687386380@qq.com) | 学术交流、项目探讨、工具反馈（主页 Links 区块可直接点击，或用「Copy Email / 复制邮箱」按钮一键复制） |
| GitHub | https://github.com/2687386380-afk | 开源效率工具的 Issue、缺陷与建议 |

主页上的开源效率工具由 Zhuoyi Xie 主导需求定义与测试验收，并结合多 Agent 协作构建；工具相关的问题与想法欢迎在 GitHub 提 Issue，其余交流直接发邮件即可。

## 内容真实性约定

站点仅展示可公开核实的信息：姓名与昵称（谢卓益 / Zhuoyi Xie / Nick）、南京大学匡亚明学院计算机方向本科生身份、ORCID、GitHub，以及公开工具矩阵中列出的真实线上地址与仓库地址。**不包含**任何未公开的科研项目细节、未验证成果，也不虚构任何经历、成果或荣誉。修改内容时请沿用同一标准。

## 定制指南

- 文案与结构：编辑 `index.html`（英文为主；中文内容放在 `data-lang-text="zh"` / `data-bio="zh"` 元素中）
- 配色 / 字体 / 间距：编辑 `assets/style.css` 顶部 `:root` 与 `html[data-theme="dark"]` 中的设计变量
- 新增公开工具：在 `#tools` 区块追加一行 `<li class="tool-row">`，并同步 `tests/test_tool_matrix.py` 中的 URL 表
- 新增站点 / 仓库 / 数据入口：同步 `llms.txt` 的对应 `## H2` 列表与 `tests/test_llms_txt.py` 中的 URL 表
- 主题与语言记忆键：`localStorage` 中的 `zx-theme`、`zx-lang`
- 修改后重新运行自检，再按上文同步部署
