# Model Structure

[模型架构](https://xuujii.github.io/model-structure/) · [前沿技术](https://xuujii.github.io/model-structure/research.html) · [趋势分析](https://xuujii.github.io/model-structure/trends.html)

公开站点使用 GitHub Pages 和原生 JavaScript。浏览无需登录。可直接打开 index.html。定时任务在维护者本机的 Codex 运行，依赖本机可用、网络和 Git 授权。网页自身不调用模型服务。

## 数据约定

- catalog.js 中 models 记录发布或快照日期 when、逐项核实日期 checked、官方来源及权重状态。specs 以完整模型名为键，branch 表示最新标签的范围。口径不明可省略字段。terms 的 id 用作永久锚点。新增版本保留旧行，并核对相关技术编号。
- research-data.js 按北京时间已结束自然周升序追加。允许 items 为空。按公开日期归期，补发迟到的周刊时条目注明实际入榜日 added。research-baseline.js 保存首次回顾，和周刊按 id 合并。重复记录沿用同一标题、日期、团队、评分。禁止改写历史周刊。
- research-rating.js 的 firstRatings 为每个稳定 id 保存首次五维分值。顺序为突破 25、收益 25、采用 25、通用性 15、证据 10。按实测收益、独立复现、生产采用、硬件和任务限制取舍。每项必须是上限内的整数，合计 85、70、50、30 分分别对应 5、4、3、2 心的下限。分值属于编辑判断。保持原始 score 和首评分项不变。
- research-reviews.js 逐月追加完整快照。每项给出 points、score、why 和 sources。任何分项改变都要引入具体公开证据，即使总分不变。无新增依据时保留原分并说明。年度榜按技术公开年，周榜展示首评，月度名次变化对比最近两个完整快照。

```js
// 格式示意。每次须包含当前所有技术。
{date:'YYYY-MM-DD', entries:{id:{points:[20,20,16,12,8],score:4,why:'说明原因',sources:[['证据标题','https://example.org/paper']]}}}
```

## 观察池

watchlist.json 仅保留在维护机器并由 Git 忽略。更换机器应先迁移此文件。新建独立环境可初始化为 []。不把未入选条目和研究草稿放到站点。每项示例如下。

```json
{"id":"sample","title":"研究名称","url":"https://example.org/paper","date":"2026-12-01","firstSeen":"2026-12-13","reason":"需要验证的问题","checks":[]}
```

从 firstSeen 起 30、90 天复查，之后每 90 天继续跟踪未决项目。在 checks 追加含 date、why 的记录，可附 sources。结案时填写 status 为 archived 或 promoted。转正的历史技术使用原 id 追加到 research-rating.js 的 additions，结构和周刊技术相同，另填入榜日 added 和首评分项，按原公开年进入年度榜。未到期可提前转正。月评也回看近 90 天的重要漏项。

## 发布与验证

1. 编辑前检查 git status 和 git pull --ff-only，避免覆盖本地或远端编辑。仅更新相关数据。使用 Node 22+ 运行 node check-research.cjs。每周加 --weekly，月评加 --require-complete-review，日常增量更新加 --protect-history。校验覆盖分值、证据格式、自然周、复评、观察池、词条和排序。链接能否访问、证据质量及原文含义需另行核实。
2. 可选执行 python check-ui.py（需要 Python Playwright 和 Edge）。验证模型对比、技术详情、锚点、切榜、趋势及移动布局。
3. 使用 PowerShell 7 执行 ./publish-pages.ps1 -Mode Weekly -Message '发布本周技术周刊'。每月模型核对用 Monthly，月评用 Review，年度整理用 Annual，全站升级用 Release。附加 -CheckOnly 可只检查。脚本限定文件、检查远端基线、运行校验、提交并普通推送。若推送失败，保留本地提交并核对 git status 与远端，再重试普通推送。不要强推。
4. 等 GitHub Pages 部署完成后运行 python check-ui.py https://xuujii.github.io/model-structure/ 并核对本次更新。推送成功不等于部署成功。发布前校验失败时线上仍保留旧版。
