# HUAXING PCBA · 外贸官网首页 + 三张风格卡

纯 HTML / CSS / JavaScript 静态网站，无框架、无构建步骤、无外部字体或 CDN 依赖。默认英文，可通过顶部 **EN / ES** 按钮一键切换为西班牙语。

## 怎么打开

直接双击 `index.html` 即可浏览。  
点击页脚 **Style directions / Direcciones de estilo** 进入三张风格卡：`style-cards.html`。

首页地址也可以带参数：

- `index.html?theme=precision&lang=en`：Direction A · Precision Standard（默认）
- `index.html?theme=signal&lang=en`：Direction B · Signal Dark
- `index.html?theme=paper&lang=en`：Direction C · Trade Ledger
- `lang=es`：西班牙语

## 已实现的内容

- **首页**：顶部信息条、主导航、首屏、数据栏、三大能力、三大行业、质量流程、工厂与团队、合作流程、FAQ、询盘 CTA、完整页脚。
- **三张风格卡**：每张包含方向名、关键词、4 个色值与色块、字体说明、视觉签名、适用理由和首页预览图；点击 **Preview homepage** 会直接打开对应风格的完整首页，并记住当前选择。
- **三种真正不同的视觉语言**：Precision Standard（浅色、严谨、瑞士网格）、Signal Dark（深色、荧光绿、圆角 Bento）、Trade Ledger（暖纸色、墨绿、出口单据感）。三者共享内容与交互，仅视觉语言不同。
- **最简字体**：全部为 `Arial / Helvetica / sans-serif`，标题 Arial Bold，正文 Arial Regular，不下载任何字体文件。
- **EN ↔ ES 切换**：254 个文案键，全站正文、导航、标题、meta 描述、按钮、占位符、报错、`alt`、`aria-label` 都随语言切换；选择会保存在浏览器中。
- **询盘流程**：任意 CTA 打开询价弹窗 → 校验必填项 → 生成询价摘要 → 打开邮件 App（收件人 `sales@huaxingpcba.com`）或复制摘要。纯前端方案，不在页面内发送数据；用户需在邮件 App 中附带 Gerber / BOM 并点击发送。
- **移动端**：390px 宽度下无横向溢出；折叠菜单、语言按钮、卡片、弹窗和页脚均已适配；可点击控件不小于 44px。
- **Logo 与静态呈现**：Logo 已替换为 ROENLYN 字标（深色 / 浅色两版及新 favicon）；页面无滚动出现、过渡动画或悬停位移动效。FAQ 折叠、键盘操作、跳过导航链接、语义化标签与焦点样式保留。

## 文件结构

```text
index.html              首页
style-cards.html        三张风格卡 + 预览入口
styles.css              所有样式与三个主题
app.js                  多语言字典、主题读取、弹窗、校验、菜单等交互
assets/                 优化后的产品板卡、工厂照片、Logo、风格预览图
previews/               最终预览截图（三个主题首页、风格卡页面、移动端）
README.md
```

## 内容与素材来源

- 产品图片、工厂图片、Logo、能力数据（45,000 m²、9 条 SMT 线、60+ 国家、IPC Class 2/3、2–32 层、12 oz 铜厚等）来自工作区提供的 `深信大-素材包-20261222.zip`。
- 联系邮箱、电话、地址与工作时间取自 HUAXING PCBA 官方联系页（2026-12-22 访问）：<https://huaxingpcba.com/contact/>。
- 页面内没有编造客户评价、客户 Logo 或认证编号。如需对外正式发布，建议再由企业方核对一遍认证与产能口径。

## 已做检查

使用 Chrome 158 Headless + CDP 实测：

- 三个主题在 1440px 英文下均无横向溢出；390px 西班牙语下均无横向溢出。
- 英文 / 西班牙语切换正常，无缺失翻译键；所有图片正常加载，无 JS 报错。
- 询价弹窗：空表单校验、聚焦第一个错误项、生成摘要、`mailto:` 链接、关闭后焦点回到触发按钮。
- FAQ 一次只展开一项；移动菜单可打开、关闭，`aria-expanded` 同步。
- 风格卡与首页之间的主题、语言链接同步；首页页脚可返回风格卡。

## 后续修改提示

- 改色：`styles.css` 顶部 `:root` 与 `[data-theme="signal"]`、`[data-theme="paper"]` 中的 CSS 变量。
- 改文案：`app.js` 的 `EN` 与 `ES` 字典需成对修改；HTML 元素通过 `data-i18n="key"` 取文案。
- 接真实表单：当前弹窗是 `mailto:` 工作流。若需要服务器收件、文件上传或 CRM，把 `#quoteForm` 的提交逻辑替换为后端接口即可。
