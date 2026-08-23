# AI 创业复刻数据库

一个零依赖、可直接部署到 GitHub Pages 的中文 AI 创业案例库。页面由纯 HTML、CSS 和 JavaScript 构成，案例集中保存在 `data/cases.json`，适合人工协作，也适合 Agent 生成草稿。详情页支持长篇研究所需的事实卡片、时间线、决策日志、增长路径、对比表、中国复制分析、评分矩阵和方法论卡片。

## 目录

```text
.
├─ index.html                 首页、搜索与分类筛选
├─ case.html                  数据驱动的案例详情页
├─ about.html                 研究方法与项目信息
├─ assets/                    样式与页面脚本
├─ data/cases.json            唯一案例数据源
├─ templates/case-template.json
├─ docs/TAXONOMY.md           分类标准
├─ docs/AUTOMATION.md         Agent 自动维护方案
├─ scripts/validate.mjs       数据质量校验
├─ AGENTS.md                  Agent 工作边界
└─ .github/workflows/pages.yml
```

## 本地预览

直接双击 HTML 会被浏览器的本地文件安全策略阻止读取 JSON。请在项目目录运行：

```bash
npm run serve
```

然后打开 `http://localhost:8080`。新增或修改案例后运行：

```bash
npm test
```

## 发布到 GitHub Pages

1. 在 GitHub 新建一个空仓库，例如 `ai-startup-database`。
2. 把本目录的全部文件推送到仓库的 `main` 分支。
3. 打开仓库 Settings → Pages，在 Build and deployment 中选择 **GitHub Actions**。
4. 等待“发布到 GitHub Pages”工作流完成，网址通常是 `https://你的用户名.github.io/ai-startup-database/`。

网站不需要数据库、服务器或付费托管。每次合并到 `main` 后，工作流先校验案例数据，再自动发布。

## 新增案例

1. 复制 `templates/case-template.json` 的对象结构。
2. 填写后追加到 `data/cases.json` 的 `cases` 数组。
3. 草稿使用 `"status": "draft"`，页面不会展示。
4. 人工核验后改为 `"published"`。
5. 运行 `npm test` 并提交。

案例对象可使用 `paragraphs`、`facts`、`timeline`、`cards`、`flow`、`table`、`subsections`、`checklist`、`scorecard` 和 `methods` 等结构化内容组件。完整示例见 `templates/case-template.json`；首页搜索会同时检索案例正文。

详细分类见 `docs/TAXONOMY.md`，自动维护设计见 `docs/AUTOMATION.md`。
