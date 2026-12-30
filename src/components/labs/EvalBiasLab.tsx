import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { CheckCircle2, Play, Scale } from 'lucide-react'
import { EVAL_CONSISTENCY_FUZZY, EVAL_CONSISTENCY_HARDENED } from '../../data/labs'
import { InlineMicroVideo } from '../InlineMicroVideo'

interface EvalBiasLabProps {
  onComplete: () => void
  completed: boolean
}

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
    const entAcc = mitigated ? Math.min(93, rawEntAcc - 1.2) : rawEntAcc
    const smbAcc = mitigated ? Math.min(91, rawSmbAcc + 19) : rawSmbAcc
    const overallAcc = (entAcc * entRatio + smbAcc * smbShare) / 100
    const gap = Math.abs(entAcc - smbAcc)
    return { entAcc, smbAcc, overallAcc, gap, smbShare }
  }, [entRatio, mitigated])

  const triggerRun = (nextMode: 'fuzzy' | 'hardened') => {
    setMode(nextMode)
    setRunKey((k) => k + 1)
    if (nextMode === 'hardened' && mitigated) onComplete()
  }

  return (
    <div className="space-y-6">
      <InlineMicroVideo videoId="ep05" />
      {/* 上半区：5 次一致性压测 */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink)]">
              Lab 4A · 同输入连跑 5 次一致性压测
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              对同一批 50 份客户访谈记录执行“归并并排出 Top 1 痛点”。比较模糊目标 vs 硬化双验证器（逐字引语匹配 + 严重度 ≥4 门槛）的收敛效果。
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
      </div>

      {/* 下半区：算法偏见放大器 */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Scale className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="text-lg font-semibold text-[var(--ink)]">
                Lab 4B · 偏见放大器（整体准确率如何掩盖群体伤害）
              </h2>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              拖动历史工单中“大型英语客户”占比滑块，观察表面好看的整体准确率背后，中小企业 / 非英语客户的误判有多惨烈。
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setMitigated((v) => !v)
              onComplete()
            }}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              mitigated
                ? 'border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)]'
                : 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {mitigated ? '已开启：过采样 + 分群体阈值校准' : '一键开启偏见 3 阶段治理'}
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
              <p className="font-semibold text-[var(--ink)]">为什么整体均分会骗人？</p>
              <p className="mt-1">
                当大客样本占 80%–90% 时，哪怕小客户分诊准确率跌到 60%，加权后的<strong>整体准确率仍高达 ~86%–90%</strong>。治理关键：预处理<strong>过采样</strong>、处理中<strong>拆解跨群体 FP/FN</strong>、后处理<strong>分群体阈值校准 + 申诉通道</strong>。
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
              <span className="text-[var(--ink-secondary)]">跨群体准确率落差（目标 &lt; 5%）</span>
              <span
                className={`font-mono font-semibold tabular-nums ${
                  biasStats.gap > 10 ? 'text-[var(--danger)]' : 'text-[var(--ok)]'
                }`}
              >
                {biasStats.gap.toFixed(1)} 个百分点 {completed ? '· 已通关' : ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
