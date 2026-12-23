# ROENLYN · 外贸官网（首页 + 5 个深度内容页 + 三张风格卡）

纯 HTML / CSS / JavaScript 静态网站，无框架、无构建步骤、无外部字体或 CDN 依赖。默认英文，可通过顶部 **EN / ES** 按钮切换西班牙语。

- 在线地址：<https://roenlynguo.github.io/roenlyn-pcba-site/>
- 仓库：<https://github.com/Roenlynguo/roenlyn-pcba-site>
- 询盘收件邮箱：`2039846245@qq.com`；站点编号 `SITE_ID = sxd25-郭椿娥`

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
- EN / ES 各 **517 个文案键**，字典结构一一对应；新增内容全部支持中英切换。
- 能力：6 项服务卡、12 组 Fab / Assembly 技术参数、3 种生产阶段。
- 行业：3 个主行业深度卡 + 8 个行业简报 + 4 个工程难题与解法。
- 质量：4 个质量数字、6 个检测环节、6 项标准、4 类可追溯记录。
- 公司：6 个规模数字、4 个厂内功能区、4 条工作原则。
- FAQ：16 个问题 / 4 个分组、4 项 RFQ 提交清单、6 项术语解释。

## 品牌与联系信息

- 页面品牌统一为 **ROENLYN**；顶部标语 `ROENLYN · From bare board to finished product`。
- 原第三方的品牌名、邮箱、电话、地址、工作时间、深圳/福永位置描述及相关 alt 文本均已移除；全站无 `mailto:` / `tel:` 链接。
- 页脚不显示 Contact 栏，顶部不显示销售时间；全站询盘统一走同一个询价弹窗。
- **询盘接入（两处同时提交）**：六个业务页的 `Get a quote / Request a quote` 等 `js-quote` 入口打开同一弹窗。填写并点击 **Send inquiry**（ES：**Enviar consulta**）后，前端校验姓名、邮箱与项目详情，再并行以 `POST` + JSON 提交两处：① FormSubmit `https://formsubmit.co/ajax/2039846245@qq.com` 发邮件到 `2039846245@qq.com`；② 班级统一询盘系统 `https://inquiry-proxy.cpu152650311.workers.dev/inquiry`，`source` 固定为 `sxd25-郭椿娥`。任一处成功则显示成功；两处都失败才提示失败（控制台会分别记录失败原因）。
- 邮件字段：`name`、`email`、`company`、`service`（当前语言的服务名）、`message`（项目详情）、`page_url`、`interest`（入口行业上下文，如有）、`_subject`、`_replyto`、`_template=table`、`_captcha=false`。
- 班级系统字段：`source`（`sxd25-郭椿娥`）、`name`、`email`、`company`、`message`、`site_url`（`location.origin`）、`page`（`location.pathname`）、`_honey`。
- 交互状态：发送中按钮显示 **Sending… / Enviando…** 并禁用发送、取消、关闭按钮，超时 20 秒；成功切换为 “Thank you — your inquiry has been received.”（ES：`Gracias — hemos recibido tu consulta.`）并清空表单；失败在表单顶部显示提示、保留已填内容并给出直接邮箱兜底。
- 反垃圾：表单含隐藏的 `_honey` 蜜罐；有值时前端直接丢弃、不调用接口。
- **首次使用需激活 FormSubmit**：收件邮箱会收到一封含 `Activate Form` 链接的邮件，点一次即可；激活前接口返回 `success:"false"`，页面显示发送失败提示。激活后每次提交都会向该 QQ 邮箱发出新询盘邮件。
- 表单底部已加入 EN / ES 告知：表单数据会经由 FormSubmit 以电子邮件送达团队。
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
app.js                  EN/ES 字典（各 517 键）、主题/语言同步、询价弹窗与 FormSubmit 发送、校验、菜单
assets/                 产品板卡、工厂照片、Logo（新增 logo-mark.svg）、风格预览图
previews/               最新预览截图（三主题首页、五个内页、风格卡页面、移动端、Logo 展示）
README.md
```

## 已做检查

使用 Playwright 驱动 Chrome 158 Headless 实测（2026-12-23）：

- 1440px 桌面、1024px 平板、390×844 移动端：所有页面无横向溢出，新增多列卡片、参数面板、数字带均自适应。
- 逐页点击 5 个导航链接，路径、标题、当前导航高亮均正确；主题与语言参数随链接传递。
- 首页 Go deeper 卡片、页脚 `How we work` 锚点、品牌 Logo 回首页均可用。
- EN ↔ ES 切换后新内容（例如 Capabilities 参数、Industries 八行业、Quality 检测环节、Company 原则、FAQ 16 题）均翻译；EN/ES 各 517 个字典键数量一致、一一对应。
- 询价弹窗：空提交与非法邮箱校验；合法提交同时向 FormSubmit 与班级系统各发一次 `POST`，两个载荷的字段、`source=sxd25-郭椿娥` 均正确；发送中按钮禁用并显示 Sending…；任一成功切换致谢视图、清空表单、不跳页；两处都失败时显示提示、恢复按钮、保留输入；蜜罐有值时不发请求；Esc 在发送中不会误关弹窗；关闭后重开恢复干净表单。
- EN / ES：英文与西语的服务名、按钮、成功与失败文案同步；390×844 移动端无横向溢出。
- 六个业务页均有同一弹窗结构、`_honey` 与 `quoteSuccessView`，加载与开关无 JS 报错；`style-cards.html` 正常加载。
- 静态校验：无重复 ID、无缺失 i18n key、无残留的旧 “Copy request / does not send” 文案；全站无 `mailto:` / `tel:` 链接。

## 后续修改提示

- 改色：`styles.css` 顶部 `:root` 与 `[data-theme="signal"]`、`[data-theme="paper"]` 中的 CSS 变量。
- 改文案：`app.js` 的 `EN` 与 `ES` 字典成对修改；HTML 元素通过 `data-i18n="key"` 取文案，属性通过 `data-i18n-attr`。
- 新增页面区块的样式位于 `styles.css` 末尾「expanded content system」段落；HTML 内页由首页模板 + 专属区块生成，修改后需同步各内页静态文案。
- 修改后推送到 `main` 分支即可触发 GitHub Pages 重新部署。
