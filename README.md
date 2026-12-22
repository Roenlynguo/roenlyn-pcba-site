# ROENLYN · 外贸官网（首页 + 5 个内容页 + 三张风格卡）

纯 HTML / CSS / JavaScript 静态网站，无框架、无构建步骤、无外部字体或 CDN 依赖。默认英文，可通过顶部 **EN / ES** 按钮一键切换西班牙语。

- 在线地址：<https://roenlynguo.github.io/roenlyn-pcba-site/>
- 仓库：<https://github.com/Roenlynguo/roenlyn-pcba-site>

## 页面

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页：首屏、数据栏、流程、CTA，以及其余板块的完整概览 |
| `capabilities.html` | Capabilities：PCB 制造、SMT 贴装、测试与整机组装 |
| `industries.html` | Industries：工业控制、物联网与通信、消费电子与音频 |
| `quality.html` | Quality：来料检验到最终 QC 的五道质量流程 |
| `company.html` | Company：工厂、团队与能力介绍 |
| `faq.html` | FAQ：六个常见问题 |
| `style-cards.html` | 三张视觉风格卡与首页预览入口 |

首页与 5 个内容页共用同一套页头、页脚、询价弹窗、三套主题和双语字典。点击顶部 `Capabilities / Industries / Quality / Company / FAQ` 或页脚对应链接，会真正跳转到各自独立的 HTML 页面，而不是页内锚点；当前页的导航项会高亮。页脚 `How we work` 指向 `index.html#process`，Logo 返回首页。

所有页面都支持 `?theme=precision|signal|paper&lang=en|es`；主题、语言选择分别保存在 `localStorage` 的 `roenlyn-theme`、`roenlyn-lang`，翻页时会自动带到链接上。

## 品牌与联系信息

- 页面品牌已统一为 **ROENLYN**；顶部标语为 `ROENLYN · From bare board to finished product`（ES：`ROENLYN · De la placa desnuda al producto terminado`）。
- 原第三方的品牌名、邮箱、电话、地址、工作时间、深圳/福永位置描述，以及相关 alt 文本，均已从页面、脚本和预览图中移除。
- 你选择了「先用 ROENLYN，联系方式先隐藏」，所以当前：顶部不再显示邮箱和销售时间；页脚不显示 Contact 栏；页面没有 `mailto:` / `tel:` 链接。
- 询价弹窗仍可使用：填写 → 校验 → 生成询价摘要 → **Copy request** 复制。它不会发送数据，也没有「打开邮件 App」按钮（收件邮箱尚未提供）。拿到真实联系方式后可把邮件/电话/地址/工时加回页脚，并在弹窗里恢复邮件发送。
- 产能数据、认证口径、工厂照片等仍沿用工作区提供的素材包，正式对外发布前请由企业方核对真实性与授权。

## 已实现的内容

- **首页**：顶部信息条、主导航、首屏、数据栏、三大能力、三大行业、质量流程、工厂与团队、合作流程、FAQ、询盘 CTA、完整页脚。
- **5 个独立内容页**：每个页面都有独立标题、meta 描述、当前导航高亮、共享 CTA 与页脚。
- **三张风格卡**：Precision Standard（浅色、严谨、瑞士网格）、Signal Dark（深色、荧光绿、圆角 Bento）、Trade Ledger（暖纸色、墨绿、出口单据感）。三套主题在内容页中同样生效。
- **最简字体**：全部为 `Arial / Helvetica / sans-serif`，不下载任何字体文件。
- **EN ↔ ES 切换**：256 个文案键（含各页面独立标题与描述）；正文、导航、标题、meta 描述、按钮、占位符、报错、`alt`、`aria-label` 随语言切换，语言选择跨页保持。
- **询价流程**：任意 CTA 打开询价弹窗 → 校验必填项 → 生成询价摘要 → 复制摘要。纯前端方案，不在页面内发送数据。
- **移动端**：390px 宽度下无横向溢出；折叠菜单、语言按钮、卡片、弹窗和页脚均已适配；可点击控件不小于 44px。

## 文件结构

```text
index.html              首页
capabilities.html       Capabilities 独立页
industries.html         Industries 独立页
quality.html            Quality 独立页
company.html            Company 独立页
faq.html                FAQ 独立页
style-cards.html        三张风格卡 + 预览入口
styles.css              所有样式与三个主题
app.js                  多语言字典、主题/语言同步、弹窗、校验、菜单等交互
assets/                 产品板卡、工厂照片、Logo、风格预览图
previews/               最新预览截图（三个主题首页、风格卡页面、移动端）
README.md
```

## 已做检查

使用 Chrome 158 Headless + CDP 实测：

- 桌面端逐个点击 5 个导航项，分别打开对应 HTML 页面；当前导航高亮、页面标题、h1、分区标题均正确。
- 语言切换、主题携带、Logo 回首页、页脚 `How we work` 锚点跳转正常。
- 3 个主题 + EN/ES 下无横向溢出；390px 西班牙语移动端无溢出，折叠菜单可打开并跳转到对应页面。
- EN / ES 字典键数量一致，页面引用的 256 个键无缺失；页面无 JS 报错。
- 询价弹窗：必填校验、生成摘要、 Copy request、Edit details、关闭均正常；无第三方 `mailto:` / `tel:` 链接。
- 全站源码、可见文本与预览截图中不再出现原第三方的品牌、联系方式或地址字样。

## 后续修改提示

- 改色：`styles.css` 顶部 `:root` 与 `[data-theme="signal"]`、`[data-theme="paper"]` 中的 CSS 变量。
- 改文案：`app.js` 的 `EN` 与 `ES` 字典需成对修改；HTML 元素通过 `data-i18n="key"` 取文案，属性通过 `data-i18n-attr`。
- 加回联系方式：在 `index.html`（及重新生成的 5 个内容页）页脚加回 Contact 栏；`app.js` 里搜索 `quote.privacy` / `renderQuoteReview`，恢复真实收件邮箱后再启用邮件发送。
- 修改后推送到仓库 `main` 分支即可触发 GitHub Pages 重新部署。
