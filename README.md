# ROENLYN · 外贸官网（首页 + 5 个深度内容页 + 三张风格卡）

纯 HTML / CSS / JavaScript 静态网站，无框架、无构建步骤、无外部字体或 CDN 依赖。默认英文，可通过顶部 **EN / ES** 按钮切换西班牙语。

- 在线地址：<https://roenlynguo.github.io/roenlyn-pcba-site/>
- 仓库：<https://github.com/Roenlynguo/roenlyn-pcba-site>

## 品牌 Logo

- 新版图形标为「橙色圆角方形底 + 深墨色描边 R」，文件：`assets/logo-mark.svg`（同时用于 `assets/favicon.svg`）。
- 页头 / 页脚使用横向锁定版：`assets/logo-light.svg`（深色背景）与 `assets/logo-dark.svg`（浅色纸感背景），由橙色方形 R 图形标 + ROENLYN 字标组成。
- 三个主题下都沿用同一个图形标：Precision Standard 深色导航、Signal Dark 深色导航、Trade Ledger 暖纸色导航。

## 页面结构

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页：首屏、数据栏、Go deeper 五个深度入口、六大能力、三大行业、质量流程、公司、流程、FAQ、CTA |
| `capabilities.html` | Capabilities：六张能力卡 + 技术参数总览（Fabrication / SMT & Assembly 两栏 12 组数据）+ Prototype / Pilot / Volume 三种合作阶段 |
| `industries.html` | Industries：三大重点行业 + 八行业 Sector Playbook + 四个 Design Pressures 工程解法 |
| `quality.html` | Quality：五道质量流程 + 质量数字栏 + 六项 Inspection Stack + 六项 Standards & Compliance + Traceability 文件链 |
| `company.html` | Company：工厂与团队 + 六项规模数字 + 四个厂内功能区 + 四条工作原则 |
| `faq.html` | FAQ：分四组的 16 个问答 + RFQ 四件套清单 + 六项 PCB 术语表 |
| `style-cards.html` | 三张视觉风格卡与首页预览入口 |

- 点击顶部 `Capabilities / Industries / Quality / Company / FAQ` 会打开各自独立的 HTML 页面，当前页导航高亮。
- 首页 `Go deeper` 的 5 张入口卡也会带着主题与语言跳到对应页面；页脚 `How we work` 指向 `index.html#process`，Logo 返回首页。
- 所有页面都支持 `?theme=precision|signal|paper&lang=en|es`；主题、语言分别保存在 `localStorage` 的 `roenlyn-theme`、`roenlyn-lang`，翻页时自动带入链接。

## 内容规模

- 站内可见文字约 17,100 字符（首页）/ 11,800（Capabilities）/ 11,200（Industries）/ 11,200（Quality）/ 8,000（Company）/ 12,000（FAQ），相比上一版每个内页约翻倍。
- EN / ES 各 **520 个文案键**，字典结构一一对应；新增内容全部支持中英切换。
- 能力：6 项服务卡、12 组 Fab / Assembly 技术参数、3 种生产阶段。
- 行业：3 个主行业深度卡 + 8 个行业简报 + 4 个工程难题与解法。
- 质量：4 个质量数字、6 个检测环节、6 项标准、4 类可追溯记录。
- 公司：6 个规模数字、4 个厂内功能区、4 条工作原则。
- FAQ：16 个问题 / 4 个分组、4 项 RFQ 提交清单、6 项术语解释。

## 品牌与联系信息

- 页面品牌统一为 **ROENLYN**；顶部标语 `ROENLYN · From bare board to finished product`。
- 原第三方的品牌名、邮箱、电话、地址、工作时间、深圳/福永位置描述及相关 alt 文本均已移除；全站无 `mailto:` / `tel:` 链接。
- 当前按「先用 ROENLYN，联系方式先隐藏」处理：页脚不显示 Contact 栏；询价弹窗保留填写、校验、生成摘要和 **Copy request** 复制，没有邮件发送按钮（收件邮箱尚未提供）。
- 产能数据、认证口径、工厂照片等沿用工作区提供的素材包，正式对外发布前请由企业方核对真实性与授权。

## 文件结构与素材

```text
index.html              首页
capabilities.html       Capabilities 深度页
industries.html         Industries 深度页
quality.html            Quality 深度页
company.html            Company 深度页
faq.html                FAQ 深度页
style-cards.html        三张风格卡 + 预览入口
styles.css              全部样式、三套主题与新内容组件（约 90 KB）
app.js                  EN/ES 字典（各 520 键）、主题/语言同步、弹窗、校验、菜单
assets/                 产品板卡、工厂照片、Logo（新增 logo-mark.svg）、风格预览图
previews/               最新预览截图（三主题首页、五个内页、风格卡页面、移动端、Logo 展示）
README.md
```

## 已做检查

使用 Chrome 158 Headless + CDP 实测：

- 1440px 桌面、1024px 平板、390×844 移动端：所有页面无横向溢出，新增多列卡片、参数面板、数字带均自适应。
- 逐页点击 5 个导航链接，路径、标题、当前导航高亮均正确；主题与语言参数随链接传递。
- 首页 Go deeper 卡片、页脚 `How we work` 锚点、品牌 Logo 回首页均可用。
- EN ↔ ES 切换后新内容（例如 Capabilities 参数、Industries 八行业、Quality 检测环节、Company 原则、FAQ 16 题）均翻译；520 个字典键数量一致，页面引用无缺失键。
- 询价弹窗：必填校验、生成摘要、Copy request、Edit details、关闭均正常；无第三方联系方式。
- 静态校验：无重复 ID、无缺失 i18n key、无断裂本地链接、源码与页面中无第三方品牌或联系方式残留。

## 后续修改提示

- 改色：`styles.css` 顶部 `:root` 与 `[data-theme="signal"]`、`[data-theme="paper"]` 中的 CSS 变量。
- 改文案：`app.js` 的 `EN` 与 `ES` 字典成对修改；HTML 元素通过 `data-i18n="key"` 取文案，属性通过 `data-i18n-attr`。
- 新增页面区块的样式位于 `styles.css` 末尾「expanded content system」段落；HTML 内页由首页模板 + 专属区块生成，修改后需同步各内页静态文案。
- 修改后推送到 `main` 分支即可触发 GitHub Pages 重新部署。
