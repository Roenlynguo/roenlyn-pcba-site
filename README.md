# ROENLYN · 外贸官网（首页 + 6 个内容页 + 三张风格卡）

纯 HTML / CSS / JavaScript 静态网站，无框架、无构建步骤、无外部字体或 CDN 依赖。默认英文，可通过顶部 **EN / ES** 按钮切换西班牙语。

- 在线地址：<https://roenlynguo.github.io/roenlyn-pcba-site/>
- 仓库：<https://github.com/Roenlynguo/roenlyn-pcba-site>
- 询盘收件邮箱：`2039846245@qq.com`；站点编号 `SITE_ID = 郭椿娥`

## 品牌 Logo

- 新版图形标为「橙色圆角方形底 + 深墨色描边 R」，文件：`assets/logo-mark.svg`（同时用于 `assets/favicon.svg`）。
- 页头 / 页脚使用横向锁定版：`assets/logo-light.svg`（深色背景）与 `assets/logo-dark.svg`（浅色纸感背景），由橙色方形 R 图形标 + ROENLYN 字标组成。
- 三个主题下都沿用同一个图形标：Precision Standard 深色导航、Signal Dark 深色导航、Trade Ledger 暖纸色导航。

## 页面结构

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页：首屏、数据栏、Go deeper 五个深度入口、六大能力、三大行业、质量流程、公司、流程、FAQ、CTA |
| `capabilities.html` | Capabilities：六张能力卡 + 技术参数总览（Fabrication / SMT & Assembly 两栏 12 组数据）+ Prototype / Pilot / Volume 三种合作阶段 |
| `industries.html` | **Industries We Serve 目录页**：全幅 ROENLYN 工厂大图 Hero + 高对比行业搜索面板 + 2 张带图行业卡（各自独立页）+ 8 个行业标签 + Get a Quote CTA |
| `industries/<slug>.html` | **2 个行业深度内容页**：Industrial Control PCB / IoT & Smart Devices PCB；每页含全幅工厂图片 Hero、半透明编辑面板、板卡大图、4 项指标、3 个核心段落、10 个应用标签、6 张优先事项卡、3 张板卡卡、8 行规格表、5 步流程、4 项标准与记录、5 条 FAQ，以及底部 Get a Quote |
| `quality.html` | Quality：五道质量流程 + 质量数字栏 + 六项 Inspection Stack + 六项 Standards & Compliance + Traceability 文件链 |
| `company.html` | Company：工厂与团队 + 六项规模数字 + 四个厂内功能区 + 四条工作原则 |
| `faq.html` | FAQ 知识库目录页：深色 Hero + **10 个主题入口卡**（每张跳到 `faq/<slug>.html` 独立页面）+ Contact us CTA |
| `faq/<slug>.html` | **10 个 FAQ 子页面**：独立 Hero、面包屑、At a glance 快照、4 条详细问答、RFQ checklist、同系列 10 主题侧栏、上一篇/下一篇；共 40 条问答 |
| `how-it-works.html` | How It Works 下单指南目录：深色 Hero + **可实时搜索全指南的搜索框**（5 个阶段、20 个子章节）+ 5 个阶段入口卡 + Get a Quote CTA |
| `order-guide/<slug>.html` | **5 个下单指南子页面**：每页 4 个带编号小节（核心说明段 + 详细段 + 3 个实操检查点）、面包屑、同系列侧栏、上一篇/下一篇 |
| `shipping.html` | **Shipping & Delivery 目录页**：深色 Hero + 发光出口货签（ROENLYN route docket）+ 高对比搜索面板 + 4 个运输主题入口卡 + Get a Quote CTA |
| `shipping/<slug>.html` | **4 个运输子页面**：Packaging & Protection / Lead Time & Scheduling / Freight & Trade Terms（EXW / FOB 通俗说明）/ Tracking & Delivery Support；每页 4 个带编号小节 + 3 个 takeaway + 顶部/悬浮 BACK 按钮 |
| `quote.html` | **Get a Quote 单页表单**：数量、层数、尺寸、板厚、表面处理、交期、Gerber 是否就绪、邮箱；带实时 RFQ Snapshot、逐字段校验、双语成功页，提交到原有 FormSubmit + 班级询盘接口 |
| `design-guides.html` | **Design Guides 指南目录页**：产品实拍图 Hero + 可搜索 5 章索引 + 产品实拍图章节卡（每卡独立链接）+ 手册封面简介 + Send inquiry CTA |
| `guides/<slug>.html` | **5 个独立指南章节页**：每章独立大图 Hero + 产品实拍图 + 章节正文 + Field note + 工程检查清单 + 视觉模块 + Common mistakes + Send inquiry（无同页目录，每章独立 URL） |
| `blog.html` | **Blog 浅色编辑目录页**：参考 AdvancedPCB Blog 的亮色版式，标题 + 2 篇文章列表（封面图、分类、日期、阅读时间、一句摘要、Read more）+ Send inquiry CTA |
| `blog/<slug>.html` | **2 篇 NextPCB 式技术文章页**：浅色背景、标题、Posted / Last Updated / Writer、摘要、Table of Contents、At a glance 对照表、5 节正文、6 条 FAQ、Recommended article、About the Author、末尾 Send inquiry |
| `privacy.html` | **Privacy Policy**：亮色法务 Hero + 生效日期/适用范围/联系邮箱 + Privacy at a glance 3 卡 + 数据收集表 + 10 个编号条款 + 联系 CTA |
| `terms.html` | **Terms of Service**：同样法务版式 + 4 条摘要卡 + 报价到交付表 + 11 个编号条款（报价/订单/付款/交期/运输/质量/变更/责任等）+ 联系 CTA |
| `404.html` | **自定义 404**：大号 404、Page not found、Back to Home 按钮、产品图、3 个常用入口；支持 GitHub Pages 任意丢失路径 |
| `price/index.html` | **在线报价器 `/price/`**：层数、板厚、尺寸、数量、表面处理 → 实时 USD 参考价 + 预计交期 → 一键带入报价表单；含价格因素、假设说明、FAQ |
| `price.html` | 旧式 `.html` 地址跳转到 `price/` |
| `style-cards.html` | 三张视觉风格卡与首页预览入口 |

- 点击顶部 `Capabilities / Industries / Quality / Company / How It Works / Shipping / FAQ` 会打开各自独立的 HTML 页面，当前页导航高亮；右上角 `Get a quote` 及移动端菜单 CTA 直达 `quote.html`；移动端菜单与页脚也都有 `Shipping & Delivery` 和 `Get a Quote` 链接。首页仍保留 `#process` 四步概览区块。
- 首页 `Go deeper` 的 5 张入口卡也会带着主题与语言跳到对应页面；Logo 返回首页。
- 所有页面都支持 `?theme=precision|signal|paper&lang=en|es`；主题、语言分别保存在 `localStorage` 的 `roenlyn-theme`、`roenlyn-lang`，翻页时自动带入链接。

## 内容规模

- 站内可见文字约 17,100 字符（首页）/ 11,800（Capabilities）/ 11,200（Industries）/ 11,200（Quality）/ 8,000（Company）/ 12,000（FAQ），相比上一版每个内页约翻倍。
- EN / ES 各 **2335 个文案键**，字典结构一一对应；新增内容全部支持中英切换。
- 能力：6 项服务卡、12 组 Fab / Assembly 技术参数、3 种生产阶段。
- 行业：**目录页（带搜索）→ 2 个独立行业深度页**。2 张行业卡：Industrial Control、IoT & Smart Devices；每张卡都打开自己的独立行业页。每张行业页含 7 个内容模块、13 张分析/标准卡、4 项指标、10 个应用标签、8 行规格、5 步流程、5 条 FAQ、大图 Hero、3 张配图和 Get a Quote。
- 质量：4 个质量数字、6 个检测环节、6 项标准、4 类可追溯记录。
- 公司：6 个规模数字、4 个厂内功能区、4 条工作原则。
- FAQ：**目录页 → 10 个独立子页面**。10 个主题：PCB Fabrication、Materials & Surface Finishes、SMT Assembly、Through-Hole & Conformal Coating、Component Sourcing & Box Build、Files Gerber & DFM、Quotes Pricing & Lead Time、Prototype to Volume Production、Testing Inspection & Quality、Shipping Compliance & Support。每个子页 4 条问答 + 3 个速览要点 + 4 项 RFQ 清单。
- How It Works / 下单指南：**目录页（带搜索）→ 5 个独立子页面**，每个子页再细分 4 个小节，共 20 节。5 个阶段：Start Your Inquiry、Prepare Your Files、Quote & Confirmation、Production & Quality、Shipping & Support。
- Shipping & Delivery：**目录页（带搜索）→ 4 个独立子页面**，每页 4 个小节，共 16 节。4 个主题：Packaging & Protection、Lead Time & Scheduling、Freight & Trade Terms、Tracking & Delivery Support。
- Get a Quote：8 个必填字段 + 实时摘要侧栏 + 双语校验/成功态；不确定的规格统一写“以报价单为准 / confirmed in the quotation”。
- Design Guides：**目录页（带搜索）→ 5 个独立章节页**。每章有独立 Hero、视觉图解、Field note、工程检查清单、Common mistakes；第 2 章含双 Stack-up 对比，第 1/3/4/5 章各有专属视觉模块。
- Blog：亮色 NextPCB 式技术文章版式；每篇含 Table of Contents、At a glance 对照表、5 节正文、6 条 FAQ、作者介绍和末尾 Send inquiry。

## 品牌与联系信息

- 页面品牌统一为 **ROENLYN**；顶部标语 `ROENLYN · From bare board to finished product`。
- 原第三方的品牌名、邮箱、电话、地址、工作时间、深圳/福永位置描述及相关 alt 文本均已移除；全站无 `mailto:` / `tel:` 链接。
- 页脚不显示 Contact 栏，顶部不显示销售时间；全站询盘统一走同一个询价弹窗。
- **询盘接入（两处同时提交）**：六个业务页的 `Get a quote / Request a quote` 等 `js-quote` 入口打开同一弹窗。填写并点击 **Send inquiry**（ES：**Enviar consulta**）后，前端校验姓名、邮箱与项目详情，再并行以 `POST` + JSON 提交两处：① FormSubmit `https://formsubmit.co/ajax/2039846245@qq.com` 发邮件到 `2039846245@qq.com`；② 班级统一询盘系统 `https://inquiry-proxy.cpu152650311.workers.dev/inquiry`，`source` 固定为 `郭椿娥`。任一处成功则显示成功；两处都失败才提示失败（控制台会分别记录失败原因）。
- 邮件字段：`name`、`email`、`company`、`service`（当前语言的服务名）、`message`（项目详情）、`page_url`、`interest`（入口行业上下文，如有）、`_subject`、`_replyto`、`_template=table`、`_captcha=false`。
- 班级系统字段：`source`（`郭椿娥`）、`name`、`email`、`company`、`message`、`site_url`（`location.origin`）、`page`（`location.pathname`）、`_honey`。
- 交互状态：发送中按钮显示 **Sending… / Enviando…** 并禁用发送、取消、关闭按钮，超时 20 秒；成功切换为 “Thank you — your inquiry has been received.”（ES：`Gracias — hemos recibido tu consulta.`）并清空表单；失败在表单顶部显示提示、保留已填内容并给出直接邮箱兜底。
- 反垃圾：表单含隐藏的 `_honey` 蜜罐；有值时前端直接丢弃、不调用接口。
- **首次使用需激活 FormSubmit**：收件邮箱会收到一封含 `Activate Form` 链接的邮件，点一次即可；激活前接口返回 `success:"false"`，页面显示发送失败提示。激活后每次提交都会向该 QQ 邮箱发出新询盘邮件。
- 表单底部已加入 EN / ES 告知：表单数据会经由 FormSubmit 以电子邮件送达团队。
- 产能数据、认证口径、工厂照片等沿用工作区提供的素材包，正式对外发布前请由企业方核对真实性与授权。

## 文件结构与素材

```text
index.html              首页
capabilities.html       Capabilities 深度页
industries.html         Industries We Serve 目录页（全幅工厂大图 + 搜索 + 4 张行业卡）
industries/             2 个行业深度页（Industrial Control / IoT & Smart Devices）
quality.html            Quality 深度页
company.html            Company 深度页
faq.html                Frequently Asked Questions 深度页
how-it-works.html       How It Works 下单指南目录页（搜索 + 5 个阶段入口）
shipping.html           Shipping & Delivery 目录页（搜索 + 4 个主题入口）
shipping/               4 个运输主题独立页（每页 4 个小节，共 16 节）
quote.html              Get a Quote 单页报价表单
design-guides.html      Design Guides 指南目录页（搜索 + 5 张章节卡）
guides/                 5 个独立设计指南章节页
blog.html               Blog 杂志式目录页
blog/                   2 篇长文文章页
faq/                    10 个 FAQ 主题独立页（每个主题一页，各 4 条问答）
order-guide/            5 个下单指南独立页（每页 4 个细化小节，共 20 节）
style-cards.html        三张风格卡 + 预览入口
styles.css              全站样式、三套主题与原有内容组件（约 90 KB）
kb-pages.css            FAQ / How It Works 共享的深色 Hero、FAQ 问答卡、侧栏基础样式
kb-directory.css        目录卡、FAQ 子页、指南子页、搜索框与结果面板的专用样式
order-search.js         下单指南本地搜索：内置 25 条中英索引（5 阶段 + 20 小节），实时筛选并跳转到对应独立页/小节
shipping-quote.css      Shipping 目录/子页与 Get a Quote 页面专用样式（出口货签、RFQ 表单、摘要卡、成功态）
shipping-search.js      Shipping 本地搜索：内置 20 条中英索引（4 主题 + 16 小节）
quote-page.js           Get a Quote 页校验、实时摘要与双通道提交（FormSubmit + 班级询盘接口）
guides-blog.css         Design Guides 与 Blog 的专用视觉样式（Stack-up 图解、杂志卡片、文章排版、Pull Quote）
guides-search.js        Design Guides 本地搜索：内置 5 条中英章节索引，结果直接打开独立章节页
legal-pricing.css       Privacy / Terms / 404 / 报价器的专用视觉样式
price-calculator.js     报价器实时计算、交期估算与带入询价表单
price/                  报价器页面目录（/price/）
industries.css          行业目录的工厂大图 Hero、行业图片卡、行业深度页板卡图框与编号段落样式
industry-search.js      行业搜索：内置 24 条中英索引（2 个行业页 + 6 个核心段落 + 2 个规格 + 2 个流程 + 2 个标准 + 10 条 FAQ）
app.js                  EN/ES 字典（各 1973 键）、主题/语言同步、询价弹窗与 FormSubmit 发送、校验、菜单
assets/                 产品板卡、工厂照片、Logo（新增 logo-mark.svg）、风格预览图
previews/               最新预览截图（三主题首页、五个内页、风格卡页面、移动端、Logo 展示）
README.md
```

## 已做检查

使用 Playwright 驱动 Chrome 158 Headless 实测（2026-12-23）：

- 1440px 桌面、1024px 平板、390×844 移动端：所有页面无横向溢出，新增多列卡片、参数面板、数字带均自适应。
- 逐页点击 5 个导航链接，路径、标题、当前导航高亮均正确；主题与语言参数随链接传递。
- 首页 Go deeper 卡片、页脚 `How we work` 锚点、品牌 Logo 回首页均可用。
- EN ↔ ES 切换后原内容（例如 Capabilities 参数、Industries 八行业、Quality 检测环节、Company 原则）与知识库新增内容均翻译；EN/ES 各 1973 个字典键数量一致、一一对应。
- 询价弹窗：空提交与非法邮箱校验；合法提交同时向 FormSubmit 与班级系统各发一次 `POST`，两个载荷的字段、`source=郭椿娥` 均正确；发送中按钮禁用并显示 Sending…；任一成功切换致谢视图、清空表单、不跳页；两处都失败时显示提示、恢复按钮、保留输入；蜜罐有值时不发请求；Esc 在发送中不会误关弹窗；关闭后重开恢复干净表单。
- EN / ES：英文与西语的服务名、按钮、成功与失败文案同步；390×844 移动端无横向溢出。
- 六个业务页均有同一弹窗结构、`_honey` 与 `quoteSuccessView`，加载与开关无 JS 报错；`style-cards.html` 正常加载。
- 静态校验：无重复 ID、无缺失 i18n key、无残留的旧 “Copy request / does not send” 文案；全站无 `mailto:` / `tel:` 链接。

2026-12-25 最终版（Playwright + Chrome 158 Headless 实测）：

- **FAQ 目录页**：H1 `Frequently Asked Questions`，10 张主题卡各指向 `faq/<slug>.html`（带主题/语言参数），不把问答堆在目录页；实测点击第一张跳到 `faq/pcb-fabrication.html?theme=precision&lang=en`，标题 `PCB Fabrication`，4 条问答、4 项 checklist、10 项主题侧栏全部存在。
- **10 个 FAQ 子页**：全部 HTTP 200，均 4 条问答 + 3 个快览要点 + 4 项 RFQ 清单；上一篇/下一篇跳相邻独立页；面包屑可回 `faq.html`；侧栏当前主题高亮；Spanish 切换后标题/问题/答案全部翻译。
- **How It Works 目录页**：H1 `How It Works`，顶部搜索框始终可见；5 张阶段卡分别指向 `order-guide/<slug>.html`（带查询参数）。搜索实测：`gerber` 5 条、`BOM` 8 条、`shipping` 7 条、`prototype` 2 条、`dfm` 5 条、无结果词显示 no-match 文案；点击首个 `Gerber` 结果跳到 `order-guide/prepare-files.html?...&theme=precision&lang=en#gerber-drill` 并高亮目标小节；按 Enter 也可跳第一条结果。Spanish 搜索 `envío` 返回 8 条。
- **5 个下单指南子页**：全部 HTTP 200；每页独立 Hero + 3 个 takeaway + 4 个细分小节（小节号 1.1–5.4，每节 lead + detail + 3 个检查点）；侧栏 5 阶段、上下篇、面包屑均为真实页面跳转。
- **Shipping & Delivery 目录页**：H1 `Shipping & Delivery`；出口货签视觉（ROENLYN / ROUTE 04 / PACK–TRANSIT–DELIVER / ESD–EXPORT / EXW–FOB / barcode）；高对比搜索面板实测 `packaging` 6 条、`EXW` 4 条、`FOB` 4 条、`ESD` 3 条、`tracking` 5 条、`lead time` 5 条；点 `FOB` 热门词出 4 条，点结果跳到 `shipping/freight-trade-terms.html#fob` 并高亮；Spanish `Seguimiento` 5 条。
- **4 个 Shipping 子页**：全部 HTTP 200；每页独立 Hero + 3 个 takeaway + 4 个带编号小节 + 3 个检查点；左侧 4 主题导航、上一篇/下一篇、顶部与悬浮 BACK 按钮均可跳转并保留主题/语言。
- **Get a Quote**：8 个必填字段（数量、层数、尺寸、板厚、表面处理、交期、Gerber、邮箱）全部存在；空表单提交显示 8 个字段错误并把焦点放到第一个错误字段，输入时对应错误即时消失；填写后右侧 RFQ Snapshot 实时更新为 `100 pcs / 4 / 80 × 60 mm / 1.6 mm / ENIG / Standard — as quoted / Yes, ready now / buyer@example.com`；mock 双通道提交成功，显示成功页并把邮箱回填到 `Reply will go to`；点击 `Submit another request` 重置表单与摘要。
- **Industries We Serve 目录页**：H1 `Industries We Serve`，全幅工厂大图（1600×1067）在最前面铺满 Hero，搜索面板在标题下方，实测 `industrial control` 4 条、`IoT` 4 条、`power` 5 条、`smart home` 1 条、`relay` 1 条、`sensors` 3 条、无结果词显示 no-match；2 张行业卡 href 分别指向 2 个独立行业页；8 个行业标签。
- **2 个行业深度页**：Industrial Control PCB / IoT & Smart Devices PCB 均独立 HTTP 200；每页 = 全幅工业大图 Hero + 半透明浅色内容面板 + 板卡大图 + 4 项指标 + 7 个编号模块（3 个核心段落、规格、流程、标准、FAQ）+ Get a Quote；每页 13 张分析/标准卡、10 个应用标签、8 行规格、5 步流程、5 条 FAQ、3 张图片（背景大图 + 板卡图 + 中间配图）；顶部奶白底金边 BACK 与右下悬浮 BACK 均可回到 `industries.html`；Spanish 与三套主题正常；320 / 390 / 768 / 1024 宽无横向溢出；搜索 `IPC`、`12 oz`、`conformal coating`、`certification` 均可命中新增内容。
- `?theme=precision|signal|paper&lang=en|es` 三套主题、英/西双语正常；EN/ES 各 1973 个键完全一致、无缺失 key、无重复 ID、无断裂本地链接。
- **子页 BACK 按钮**：FAQ 子页采用更大、更高对比的奶白底金边 `← BACK · ALL FAQS`，指南子页顶部为金色 `← BACK · ORDER GUIDE`，Shipping 与行业子页顶部为奶白底金边 `← BACK · SHIPPING GUIDE` / `← BACK · ALL INDUSTRIES`，全部子页右下角都有滚动时始终可见的浮动 BACK。ES 标签同步翻译；点击回到各自目录页并保留主题、语言参数；390 / 320 宽可见且不溢出。
- 390 / 768 / 1024 / 1280 / 1440 宽度目录页与子页均无横向溢出；额外实测 320 / 360 手机宽度无溢出；无 JS 报错；顶部 7 个导航项在 961–1440 宽度的英/西界面都不溢出。

## 后续修改提示

- 改色：`styles.css` 顶部 `:root` 与 `[data-theme="signal"]`、`[data-theme="paper"]` 中的 CSS 变量。
- 改文案：`app.js` 的 `EN` 与 `ES` 字典成对修改；HTML 元素通过 `data-i18n="key"` 取文案，属性通过 `data-i18n-attr`。
- 新增页面区块的样式位于 `styles.css` 末尾「expanded content system」段落；HTML 内页由首页模板 + 专属区块生成，修改后需同步各内页静态文案。
- 知识库基础样式在 `kb-pages.css`，目录与子页增量样式在 `kb-directory.css`；FAQ 新文案以 `faqc.*`、`fc.<slug>.*`，指南以 `order.*`、`og.<slug>.*` 开头，均在 `app.js` EN/ES 字典末尾。搜索索引数据在 `order-search.js` 顶部，修改指南内容后需同步。
- 修改后推送到 `main` 分支即可触发 GitHub Pages 重新部署。
