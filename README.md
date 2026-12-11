# zhuoyixie.com

Zhuoyi Xie (Nick) 的个人主页 —— Editorial Minimalism 风格的学者 / 工程师主页。

- **线上域名**：https://zhuoyixie.com （由 `CNAME` 指向）
- **托管的 GitHub Pages 仓库**：`2687386380-afk/2687386380-afk.github.io`
- **技术形态**：零构建、零外部 CDN 依赖，纯 HTML + CSS + Vanilla JS，直接上传即可生效

## 设计系统

| 项目 | 取值 |
| --- | --- |
| 背景（温暖纸感） | `#FAF9F6` |
| 正文（深炭墨） | `#1C1C1C` |
| 点缀（青黛绿） | `#1F5B68` |
| 活力点缀（仅观澜卡片使用） | `#C0553A` |
| 阅读列宽 | 760px |
| 标题字体 | 系统衬线字体栈（Iowan Old Style / Palatino / Georgia + 宋体系中文回退） |
| 正文字体 | 系统无衬线字体栈（含中文字体回退） |
| 暗色主题 | 顶栏一键切换（Light / Dark），记忆到 `localStorage` |

页面功能：

- 顶栏锚点导航（About / Projects / Focus / Links）+ 主题切换 + EN / 中文模式切换
- 中文模式下姓名规范写作 **谢卓益（Zhuoyi Xie）**，英文模式保持 `Zhuoyi Xie` / `You can call me Nick.`
- Hero 头像（`portrait.jpg`）、姓名与 GitHub / ORCID / Guanlan Journal 快速外链
- Focus 三张卡片、Projects 五张卡片（可按 All / Web / Dev Tools 筛选），每张卡片带一句技术亮点
- Projects 区块末尾附一句坦荡的构建说明（中英双语）：开源效率工具由 Zhuoyi Xie 主导需求定义与测试验收，结合多 Agent 协作构建
- Guanlan Pop Lab 卡片带「双站联动」标记（波普半调网点 + 流动波纹 + `zhuoyixie.com ⇄ guanlanji.cn`）
- Now 近况、Links 列表（每行可一键复制链接）、页脚
- Links 区块末尾的联系与反馈入口：`mailto:2687386380@qq.com` 直达链接 + 轻量「Copy Email / 复制邮箱」按钮（中英双语），欢迎学术交流、项目探讨与工具反馈
- 吸顶毛玻璃导航 + 阅读进度条 + 复制成功轻提示（提示文案随中英模式切换）
- 键盘快捷键：`T` 主题、`L` 语言、`C` 复制本页链接
- 滚动显现动画、滚动高亮导航、`prefers-reduced-motion` 适配
- 学术级 SEO 元数据：canonical、Open Graph、Twitter Card、`Person` 结构化数据（JSON-LD，含 `email`）、`rel="me"` 身份链接
- 内联 SVG Favicon（纯几何路径，浅色 / 深色标签栏各一枚，零外部请求）
- PWA 清单 `manifest.json`（192 / 512 图标 + maskable 图标，均为本地 PNG）
- `@media print` 打印样式：`Ctrl+P` 直接导出干净的双页 PDF 履历（隐藏导航交互按钮、展开外链地址、强制浅色纸面）

数据与交互全部为本地静态行为，无任何第三方请求或埋点。

## 目录结构

```
.
├── index.html            # 单页主页
├── CNAME                 # 自定义域名：zhuoyixie.com
├── manifest.json         # PWA 清单（本地图标，无外部资源）
├── portrait.jpg          # 头像（540 × 720）
├── assets/
│   ├── style.css         # 设计系统、响应式与打印样式
│   ├── main.js           # 主题 / 语言 / 筛选 / 滚动细节
│   ├── icon-192.png      # 应用图标（192 × 192）
│   ├── icon-512.png      # 应用图标（512 × 512）
│   └── icon-maskable-512.png  # maskable 图标（安全区内收）
├── tests/
│   └── test_homepage.py  # 自动化自检（仅标准库）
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
- 联系与反馈入口：`mailto:` 链接、邮箱复制按钮、JSON-LD `email` 字段、打印样式与移动端排版，以及新增文案的中英配对
- 全站零 HTML 注入面（无 `innerHTML` / `insertAdjacentHTML` / `document.write` / `eval`）
- 无外部 CDN 硬依赖（无外部脚本、样式、字体、图片；CSS 中无外链 `url()`）
- 无敏感 / 虚构关键词，无硬编码 `C:\Users\...` 等本机路径
- 启动临时本地 HTTP Server，逐个请求核心资源（含 manifest 与图标）并断言 200 响应

## 一键覆盖同步到 GitHub Pages

目标仓库：`2687386380-afk/2687386380-afk.github.io`（确保本机已配置对该仓库的 SSH 或 HTTPS 推送权限）。

在项目根目录执行：

```bash
cd D:\Projects\zhuoyixie-site

# 1. 拉取线上仓库的最新内容
git clone git@github.com:2687386380-afk/2687386380-afk.github.io.git .pages-sync

# 2. 用本地成品覆盖站点文件（保留 .pages-sync/.git）
cp -f index.html CNAME manifest.json portrait.jpg README.md .pages-sync/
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

站点仅展示可公开核实的信息：姓名与昵称（谢卓益 / Zhuoyi Xie / Nick）、南京大学匡亚明学院计算机方向本科生身份、ORCID、GitHub、观澜集链接与五个项目的公开简介。**不包含**任何未公开的科研项目细节、未验证成果，也不虚构任何经历、成果或荣誉。修改内容时请沿用同一标准。

## 定制指南

- 文案与结构：编辑 `index.html`（英文为主；中文内容放在 `data-lang-text="zh"` / `data-bio="zh"` 元素中）
- 配色 / 字体 / 间距：编辑 `assets/style.css` 顶部 `:root` 与 `html[data-theme="dark"]` 中的设计变量
- 主题与语言记忆键：`localStorage` 中的 `zx-theme`、`zx-lang`
- 修改后重新运行自检，再按上文同步部署
