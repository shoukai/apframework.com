# Agent 回复门禁校准实验

本实验分为两部分：固定回放验证三类确定性断言；固定 judge 替身隔离验证 Promptfoo threshold 语义。真实 Claude CLI 评分的已完成结果保存在 `claude-report.json`，重新运行需要本机安装并登录 Claude Code CLI。

## 环境

- Node.js 22+
- npm
- Promptfoo 0.127.0，由 package-lock.json 固定
- 真实 Claude 评分另外需要 Claude Code CLI 已登录

## 安装和运行

```bash
npm ci
npm run configs
npm run gate
npm run threshold
```

两个命令返回 Promptfoo 退出码 `100` 是预期的：用例集包含故意构造的反例，目的是观察哪些断言会误报或漏报，而不是把这批正负样本当作要求全绿的生产门禁。查看 `demo/.runs/deterministic.json` 和 `demo/.runs/threshold-semantics.json` 可检查逐例结果。

## 真实 Claude CLI 评分

已有批次见 `claude-report.json`。CLI 命令在本机运行，但评分依赖已登录的 CLI 及其模型服务可用；这不是完全离线的本地推理，也不保证重跑逐字得到相同判定。需要重新评分时，在本机已登录 Claude Code CLI 的环境运行：

```bash
python3 claude-calibrate.py live new-report.json --model sonnet
python3 claude-calibrate.py report new-report.json
```

真实模型调用可能返回无法解析或不完整的批次；脚本将这类结果记录为无判定，不将其强行改成通过或失败。评分标签是预设教学标签，不是独立人工金标准。

## 限制

14 个合成交接样本只用于展示检查器的行为差异，不代表生产流量或通用模型准确率。固定 judge 仅测试 Promptfoo 0.127.0 的框架解析和 threshold 语义，不是模型评分。
