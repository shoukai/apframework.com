第 11 篇《Agent 回归门禁怎样才可信：确定性断言、LLM Judge 与校准》随文复跑材料

cases.json：14 条合成交接回复样本和预设教学标签；不是独立人工金标准。
claude-report.json：本机 Claude Code CLI 评分记录，含有效批次与无判定批次。
promptfooconfig.threshold-semantics.json + fixed-judge.cjs：固定评分器替身，仅验证 Promptfoo 0.127.0 threshold 语义，不代表真实模型。
package.json + package-lock.json：Promptfoo 0.127.0 与锁定依赖。
judge-calibration-cover.jpg：正文头图。

注意：这不是独立可复现的完整运行目录。确定性断言和 threshold 复跑还需要 demo 中的 checks.cjs、reply-provider.cjs、gate.mjs、build-configs.cjs 等文件；真实 Claude CLI 评分还依赖本机已登录的 Claude Code CLI。文章将“复跑材料”作为支持文件，不声称附件包单独可运行。
