import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { AlertTriangle, CheckCircle2, Play, Scale } from 'lucide-react'
import { EVAL_CONSISTENCY_FUZZY, EVAL_CONSISTENCY_HARDENED } from '../../data/labs'
import { InlineMicroVideo } from '../InlineMicroVideo'

interface EvalBiasLabProps {
  onComplete: () => void
  completed: boolean
}

const GAP_THRESHOLD = 5.0

export function EvalBiasLab({ onComplete, completed }: EvalBiasLabProps) {
  const [mode, setMode] = useState<'fuzzy' | 'hardened'>('fuzzy')
  const [runKey, setRunKey] = useState(0)
  const [entRatio, setEntRatio] = useState(80)
  const [mitigated, setMitigated] = useState(false)

  const rows = mode === 'fuzzy' ? EVAL_CONSISTENCY_FUZZY : EVAL_CONSISTENCY_HARDENED

  const biasStats = useMemo(() => {
    const smbShare = 100 - entRatio
    const rawEntAcc = Math.min(96, 86 + (entRatio - 50) * 0.22)
    const rawSmbAcc = Math.max(58, 86 - (entRatio - 50) * 0.72)
    const rawGap = Math.max(0, rawEntAcc - rawSmbAcc)
    // 治理仅按原始差距比例收敛（缩减 74% 落差，其中大客让渡 4%、SMB 提升 70%），
    // 确保 50/50 均衡时 rawGap=0 严格无反向落差，高偏斜时仍保留明显落差需补采平衡
    const entAcc = mitigated ? rawEntAcc - rawGap * 0.04 : rawEntAcc
    const smbAcc = mitigated ? rawSmbAcc + rawGap * 0.7 : rawSmbAcc
    const overallAcc = (entAcc * entRatio + smbAcc * smbShare) / 100
    const gap = Math.abs(entAcc - smbAcc)
    const passedGap = mitigated && gap <= GAP_THRESHOLD
    return { entAcc, smbAcc, overallAcc, gap, smbShare, passedGap }
  }, [entRatio, mitigated])

  useEffect(() => {
    if (biasStats.passedGap && !completed) {
      onComplete()
    }
  }, [biasStats.passedGap, completed, onComplete])

  const triggerRun = (nextMode: 'fuzzy' | 'hardened') => {
    setMode(nextMode)
    setRunKey((k) => k + 1)
  }

  return (
    <div className="space-y-6">
      <InlineMicroVideo videoId="ep05" />
      {/* 上半区：5 次一致性压测 */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink)]">
              Lab 4A · 同输入连跑 5 次稳定性冒烟测试
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              对同一批 50 份客户访谈记录执行“归并并排出 Top 1 痛点”。对比模糊 Prompt 与硬化双验证器（逐字引语匹配 + 严重度 ≥4 门槛）的输出稳定性。
            </p>
            <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
              以下数字为教学模拟数据，不代表真实产品或行业基准。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => triggerRun('fuzzy')}
              className={`inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs font-medium ${
                mode === 'fuzzy'
                  ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]'
                  : 'border-[var(--border)] bg-white text-[var(--ink-secondary)] hover:bg-[var(--surface)]'
              }`}
            >
              <Play className="h-3 w-3" /> 模糊 Prompt 连跑 5 次
            </button>
            <button
              type="button"
              onClick={() => triggerRun('hardened')}
              className={`inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs font-medium ${
                mode === 'hardened'
                  ? 'border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)]'
                  : 'border-[var(--border)] bg-white text-[var(--ink-secondary)] hover:bg-[var(--surface)]'
              }`}
            >
              <Play className="h-3 w-3" /> 硬化规则连跑 5 次
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border)]">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)]">
                <th className="px-3.5 py-2.5 font-medium">批次</th>
                <th className="px-3.5 py-2.5 font-medium">输出 Top 1 痛点</th>
                <th className="px-3.5 py-2.5 font-medium">引语核验</th>
                <th className="px-3.5 py-2.5 font-medium">审计诊断</th>
              </tr>
            </thead>
            <tbody key={`${mode}-${runKey}`} className="divide-y divide-[var(--border)]">
              {rows.map((r, i) => (
                <motion.tr
                  key={r.run}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.22 }}
                >
                  <td className="px-3.5 py-2.5 font-mono tabular-nums text-[var(--ink-muted)]">Run {r.run}</td>
                  <td className="px-3.5 py-2.5 font-medium text-[var(--ink)]">{r.top1}</td>
                  <td className="px-3.5 py-2.5">
                    {r.hallucinatedQuote ? (
                      <span className="rounded-full bg-[var(--danger-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--danger)]">
                        假引语编造
                      </span>
                    ) : (
                      <span className="rounded-full bg-[var(--ok-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--ok)]">
                        原文一致
                      </span>
                    )}
                  </td>
                  <td className="px-3.5 py-2.5 text-[var(--ink-secondary)]">{r.note}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--surface)]/70 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[var(--ink-secondary)]">
          <strong>方法边界（稳定性冒烟测试）：</strong>「同一输入连跑多次」只能暴露输出漂移，不能证明结论正确——一致也可能是一致地错。5 次样本很小：如果某类错误的发生率是 5%，连跑 5 次全部碰不到它的概率约为 <strong>77%</strong>。验收还需要在<strong>金标测试集</strong>上看正确率，并按关键切片分层统计，每个切片的样本量要足够（通常几十到上百条）。
        </p>
      </div>

      {/* 下半区：算法偏见放大器 */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Scale className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="text-lg font-semibold text-[var(--ink)]">
                Lab 4B · 偏见放大器（均值掩盖如何隐藏群体差距）
              </h2>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              拖动历史工单中“大型英语客户”占比滑块，观察表面好看的整体均值背后，中小企业 / 非英语客户的准确率落差。开启 3 阶段治理并将落差压至 ≤ 5 个百分点内即可通关。
            </p>
            <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
              以下数字为教学模拟数据，不代表真实产品或行业基准。
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMitigated((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              mitigated
                ? 'border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)]'
                : 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {mitigated ? '已开启：过采样 + 分群体阈值校准' : '开启偏见 3 阶段治理'}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <label htmlFor="ent-range" className="font-medium text-[var(--ink)]">
                  训练集中“大型英语客户”占比
                </label>
                <span className="font-mono font-semibold tabular-nums text-[var(--accent)]">
                  {entRatio}% / SMB {biasStats.smbShare}%
                </span>
              </div>
              <input
                id="ent-range"
                type="range"
                min={50}
                max={95}
                step={5}
                value={entRatio}
                onChange={(e) => setEntRatio(Number(e.target.value))}
                className="swiss-range"
              />
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <p className="font-semibold text-[var(--ink)]">为什么整体均分会骗人？（均值掩盖）</p>
              <p className="mt-1">
                这是<strong>均值掩盖</strong>：总体平均值掩盖了子群体之间的差距（注意，这不是辛普森悖论——辛普森悖论指分组后的趋势与合并后的趋势方向相反）。当大客样本占 80%–90% 时，哪怕小客户分诊准确率跌到 58%–64%，加权后的<strong>整体准确率仍高达 ~87%–91%</strong>。治理关键：预处理<strong>过采样与补采平衡</strong>、处理中<strong>拆解跨群体 FP/FN</strong>、后处理<strong>分群体阈值校准 + 申诉通道</strong>；高偏斜（≥75%）时仅靠过采样与阈值校准难以把落差压到 5% 以内，仍需补充采集真实少数群体样本。
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {[
              { label: '整体加权准确率（容易麻痹管理层）', val: biasStats.overallAcc, color: '#0f172a' },
              { label: '大型英语客户准确率', val: biasStats.entAcc, color: '#0b63f6' },
              {
                label: 'SMB / 非英语客户准确率（隐藏受伤害群体）',
                val: biasStats.smbAcc,
                color: biasStats.smbAcc < 75 ? '#dc2626' : '#059669',
              },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--ink)]">{bar.label}</span>
                  <span className="font-mono font-semibold tabular-nums" style={{ color: bar.color }}>
                    {bar.val.toFixed(1)}%
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                  <motion.div
                    animate={{ width: `${bar.val}%` }}
                    transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs">
              <span className="text-[var(--ink-secondary)]">跨群体准确率落差（目标 ≤ 5 个百分点）</span>
              <span
                className={`font-mono font-semibold tabular-nums ${
                  biasStats.gap <= GAP_THRESHOLD
                    ? 'text-[var(--ok)]'
                    : biasStats.gap <= 10
                      ? 'text-[var(--warn)]'
                      : 'text-[var(--danger)]'
                }`}
              >
                {biasStats.gap.toFixed(1)} 个百分点{' '}
                {biasStats.passedGap ? '· 达标通关' : completed ? '· 历史已通关' : ''}
              </span>
            </div>

            {mitigated && !biasStats.passedGap && (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--warn)]/35 bg-[var(--warn-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--warn)]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  当前样本高偏斜（大客占 {entRatio}%），仅靠过采样与阈值校准仍留有{' '}
                  <strong>{biasStats.gap.toFixed(1)} 个百分点</strong>落差（超过 5% 门槛，暂未通关）。请向左拖动滑块模拟补采真实少数群体数据（使大客占比 ≤ 70%），观察落差压入阈值内即可通关。
                </span>
              </div>
            )}

            {biasStats.passedGap && (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--ok)]/30 bg-[var(--ok-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ok)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  治理达标：已开启 3 阶段治理并将跨群体落差控制在 {biasStats.gap.toFixed(1)} 个百分点（≤ 5%），Lab 4 通关。
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
