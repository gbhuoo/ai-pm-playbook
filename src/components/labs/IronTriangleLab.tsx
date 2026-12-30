import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import { MODEL_TIERS } from '../../data/labs'
import { InlineMicroVideo } from '../InlineMicroVideo'

interface IronTriangleLabProps {
  onComplete: () => void
  completed: boolean
}

const HUMAN_BENCHMARK = 6.5
const HUMAN_REVIEW_UNIT = 2.0
const MONITORING_FIXED = 0.22

export function IronTriangleLab({ onComplete, completed }: IronTriangleLabProps) {
  const [tierId, setTierId] = useState('distilled')
  const [retryRate, setRetryRate] = useState(20)
  const [reviewPct, setReviewPct] = useState(35)
  const [dailyVolume, setDailyVolume] = useState(800)

  const tier = MODEL_TIERS.find((t) => t.id === tierId) ?? MODEL_TIERS[1]

  const selectTier = (id: string) => {
    const next = MODEL_TIERS.find((t) => t.id === id)
    if (!next) return
    setTierId(id)
    setRetryRate(next.baseRetryRate)
    setReviewPct(next.baseHumanReviewPct)
  }

  const calc = useMemo(() => {
    const tokenWithRetry = tier.tokenCostUsd * (1 + retryRate / 100)
    const humanReviewCost = (reviewPct / 100) * HUMAN_REVIEW_UNIT
    const totalPerTicket = tokenWithRetry + humanReviewCost + MONITORING_FIXED
    const netSaving = HUMAN_BENCHMARK - totalPerTicket
    const annualSaving = netSaving * dailyVolume * 365
    const effLatency = Math.round(tier.latencyMs * (1 + (retryRate / 100) * 0.6))
    const status: 'healthy' | 'tight' | 'loss' =
      totalPerTicket < 3.2 ? 'healthy' : totalPerTicket <= HUMAN_BENCHMARK ? 'tight' : 'loss'
    return { tokenWithRetry, humanReviewCost, totalPerTicket, netSaving, annualSaving, effLatency, status }
  }, [tier, retryRate, reviewPct, dailyVolume])

  const maxBar = Math.max(HUMAN_BENCHMARK, calc.totalPerTicket) * 1.15

  return (
    <div className="space-y-6">
      <InlineMicroVideo videoId="ep02" />
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink)]">
              Lab 1 · AI 性能铁三角与单单盈亏红线
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              场景：<strong>ResolveFlow AI</strong> 人工平均成本 <strong>$6.50 / 单</strong>。切换模型档位并拖动重试率与人工审核比例，找出铁三角甜点区与倒挂红线。
            </p>
          </div>
          <button
            type="button"
            onClick={onComplete}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              completed
                ? 'border-[var(--ok)]/40 bg-[var(--ok-soft)] text-[var(--ok)]'
                : 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {completed ? '已标记掌握' : '验证明白，标记通关'}
          </button>
        </div>

        {/* 模型档位选择 */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {MODEL_TIERS.map((t) => {
            const active = t.id === tierId
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTier(t.id)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/60'
                    : 'border-[var(--border)] bg-[var(--surface)]/50 hover:bg-[var(--surface)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[13px] font-semibold text-[var(--ink)]">{t.name}</span>
                  <span className="rounded-full border border-[var(--border)] bg-white px-1.5 py-0.5 text-[10.5px] text-[var(--ink-secondary)]">
                    {t.tag}
                  </span>
                </div>
                <p className="mt-1 text-[11.5px] leading-snug text-[var(--ink-secondary)]">{t.subtitle}</p>
                <p className="mt-2 font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
                  {t.baseAccuracy}% · {(t.latencyMs / 1000).toFixed(1)}s · ${t.tokenCostUsd.toFixed(3)}
                </p>
              </button>
            )
          })}
        </div>

        {/* 滑块 + 实时指标 */}
        <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <label htmlFor="retry-range" className="font-medium text-[var(--ink)]">平均失败重试率</label>
                <span className="font-mono font-semibold tabular-nums text-[var(--accent)]">{retryRate}%</span>
              </div>
              <input
                id="retry-range"
                type="range"
                min={0}
                max={120}
                step={5}
                value={retryRate}
                onChange={(e) => setRetryRate(Number(e.target.value))}
                className="swiss-range"
              />
              <p className="mt-1 text-[11px] text-[var(--ink-muted)]">Prompt 不稳定或工具超时会把单单 Token 与耗时直接翻倍。</p>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <label htmlFor="review-range" className="font-medium text-[var(--ink)]">人工审核 / 接管比例（按 $2.00/单 分摊）</label>
                <span className="font-mono font-semibold tabular-nums text-[var(--accent)]">{reviewPct}%</span>
              </div>
              <input
                id="review-range"
                type="range"
                min={0}
                max={100}
                step={5}
                value={reviewPct}
                onChange={(e) => setReviewPct(Number(e.target.value))}
                className="swiss-range"
              />
              <p className="mt-1 text-[11px] text-[var(--ink-muted)]">决定 AI 产品能否盈利的最大变量往往不是 API 单价，而是人审率。</p>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <label htmlFor="vol-range" className="font-medium text-[var(--ink)]">日均工单规模</label>
                <span className="font-mono font-semibold tabular-nums text-[var(--ink)]">{dailyVolume.toLocaleString()} 单/天</span>
              </div>
              <input
                id="vol-range"
                type="range"
                min={200}
                max={5000}
                step={100}
                value={dailyVolume}
                onChange={(e) => setDailyVolume(Number(e.target.value))}
                className="swiss-range"
              />
            </div>
          </div>

          {/* 实时测算与条形图 */}
          <div className="space-y-4 lg:col-span-6">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                <p className="text-[11px] text-[var(--ink-muted)]">单单综合全成本</p>
                <p
                  className={`mt-1 text-xl font-semibold tabular-nums ${
                    calc.status === 'loss'
                      ? 'text-[var(--danger)]'
                      : calc.status === 'tight'
                        ? 'text-[var(--warn)]'
                        : 'text-[var(--ink)]'
                  }`}
                >
                  ${calc.totalPerTicket.toFixed(2)}
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                <p className="text-[11px] text-[var(--ink-muted)]">有效响应延迟</p>
                <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--ink)]">
                  {(calc.effLatency / 1000).toFixed(1)}s
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                <p className="text-[11px] text-[var(--ink-muted)]">年化净节省估算</p>
                <p
                  className={`mt-1 text-xl font-semibold tabular-nums ${
                    calc.annualSaving < 0 ? 'text-[var(--danger)]' : 'text-[var(--ok)]'
                  }`}
                >
                  {calc.annualSaving >= 0 ? '+' : '-'}${Math.abs(calc.annualSaving / 10000).toFixed(1)}万
                </p>
              </div>
            </div>

            {/* 成本构成对比条 */}
            <div className="space-y-2.5 rounded-lg border border-[var(--border)] bg-white p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--ink-secondary)]">纯人工处理基准</span>
                <span className="font-mono font-medium tabular-nums">$6.50</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <div
                  className="h-full rounded-full bg-[#94a3b8]"
                  style={{ width: `${(HUMAN_BENCHMARK / maxBar) * 100}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--ink)]">当前 AI 方案全成本拆解</span>
                <span className="font-mono font-semibold tabular-nums">${calc.totalPerTicket.toFixed(2)}</span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <motion.div
                  animate={{ width: `${(calc.tokenWithRetry / maxBar) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="h-full bg-[var(--accent)]"
                  title="模型 Token + 重试"
                />
                <motion.div
                  animate={{ width: `${(calc.humanReviewCost / maxBar) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="h-full bg-[var(--warn)]"
                  title="人工复核分摊"
                />
                <motion.div
                  animate={{ width: `${(MONITORING_FIXED / maxBar) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="h-full bg-[#0f172a]"
                  title="监控与重训维护"
                />
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[11px] tabular-nums text-[var(--ink-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" /> Token+重试 ${calc.tokenWithRetry.toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[var(--warn)]" /> 人审 ${calc.humanReviewCost.toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#0f172a]" /> 监控维护 ${MONITORING_FIXED.toFixed(2)}
                </span>
              </div>
            </div>

            {calc.status === 'loss' ? (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--danger)]/35 bg-[var(--danger-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--danger)]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <strong>触发盈亏倒挂警报！</strong> 单单全成本已反超人工基准（$6.50）。请立即降级为更轻模型、压低重试率，或收敛范围至高置信 FAQ 子集。
                </span>
              </div>
            ) : calc.status === 'tight' ? (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--warn)]/35 bg-[var(--warn-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--warn)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <strong>利润偏薄：</strong> 一旦模型涨价或长尾工单占比上升极易倒挂，建议尝试“蒸馏专属模型 + 大小模型分级路由”。
                </span>
              </div>
            ) : (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--ok)]/30 bg-[var(--ok-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ok)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <strong>商业健康区：</strong> 净省 ${calc.netSaving.toFixed(2)} / 单（基准准确度参考 {tier.baseAccuracy}%）。提示：FAQ 求低延迟，复杂排错应切更高忠实度模型。
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
