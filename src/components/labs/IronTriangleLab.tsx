import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import { MODEL_TIERS } from '../../data/labs'
import { InlineMicroVideo } from '../InlineMicroVideo'

interface IronTriangleLabProps {
  onComplete: () => void
  completed: boolean
}

const HUMAN_BENCHMARK = 6.5 // 教学模拟数据：纯人工处理单均成本
const TAKEOVER_UNIT = HUMAN_BENCHMARK // 被接管的工单按纯人工全额计，AI 已产生成本不退

function formatAnnualUsd(amount: number): string {
  const sign = amount >= 0 ? '+' : '-'
  const abs = Math.abs(amount)
  if (abs >= 1_000_000) {
    return `${sign}$${(abs / 1_000_000).toFixed(2)}M`
  }
  return `${sign}$${Math.round(abs / 1_000).toLocaleString()}K`
}

export function IronTriangleLab({ onComplete, completed }: IronTriangleLabProps) {
  const [tierId, setTierId] = useState('routed')
  const [retryRate, setRetryRate] = useState(15)
  const [reviewPct, setReviewPct] = useState(32)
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
    const humanReviewCost = (reviewPct / 100) * TAKEOVER_UNIT
    const fixedOpsCost = tier.fixedOpsUsd
    const totalPerTicket = tokenWithRetry + humanReviewCost + fixedOpsCost
    const netSaving = HUMAN_BENCHMARK - totalPerTicket
    const annualSaving = netSaving * dailyVolume * 365
    const effLatency = Math.round(tier.latencyMs * (1 + retryRate / 100))
    const status: 'healthy' | 'tight' | 'loss' =
      totalPerTicket < 3.2 ? 'healthy' : totalPerTicket <= HUMAN_BENCHMARK ? 'tight' : 'loss'
    return {
      tokenWithRetry,
      humanReviewCost,
      fixedOpsCost,
      totalPerTicket,
      netSaving,
      annualSaving,
      effLatency,
      status,
    }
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
              场景：<strong>ResolveFlow AI</strong> 纯人工处理基准假设 <strong>$6.50 / 单</strong>。切换模型档位（含分层路由 80/20）并拖动重试率与人工接管比例，找出健康区、利润偏薄区与倒挂红线。
            </p>
            <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
              以下数字为教学模拟数据，不代表真实产品或行业基准。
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
              <p className="mt-1 text-[11px] text-[var(--ink-muted)]">Prompt 不稳定或工具超时引发串行重试，100% 重试率会把单单 Token 与模型侧耗时直接翻倍。</p>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <label htmlFor="review-range" className="font-medium text-[var(--ink)]">人工接管比例（被接管工单按纯人工 $6.50/单 全额计，AI 已产生成本不退）</label>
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
              <p className="mt-1 text-[11px] text-[var(--ink-muted)]">决定 AI 产品能否守住成本红线的最大杠杆往往不是 API 单价，而是人工接管比例。</p>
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
                <p className="text-[11px] text-[var(--ink-muted)]">模型侧响应延迟（不含人审等待）</p>
                <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--ink)]">
                  {(calc.effLatency / 1000).toFixed(1)}s
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                <p className="text-[11px] text-[var(--ink-muted)]">年化成本变化估算</p>
                <p
                  className={`mt-1 text-xl font-semibold tabular-nums ${
                    calc.annualSaving < 0 ? 'text-[var(--danger)]' : 'text-[var(--ok)]'
                  }`}
                >
                  {formatAnnualUsd(calc.annualSaving)}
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
                  title="人工接管全额分摊"
                />
                <motion.div
                  animate={{ width: `${(calc.fixedOpsCost / maxBar) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="h-full bg-[#0f172a]"
                  title="监控、评测与维护分摊"
                />
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[11px] tabular-nums text-[var(--ink-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" /> Token+重试 ${calc.tokenWithRetry.toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[var(--warn)]" /> 人工接管 ${calc.humanReviewCost.toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#0f172a]" /> 监控维护 ${calc.fixedOpsCost.toFixed(2)}
                </span>
              </div>
            </div>

            {calc.status === 'loss' ? (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--danger)]/35 bg-[var(--danger-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--danger)]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <strong>触发盈亏倒挂警报！</strong> 单单全成本已反超纯人工基准（$6.50）。请降低人工接管比例、压低重试率，改用分层路由或先收敛至高置信 FAQ 子集。
                </span>
              </div>
            ) : calc.status === 'tight' ? (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--warn)]/35 bg-[var(--warn-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--warn)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <strong>利润偏薄：</strong> 一旦模型调价或长尾工单占比上升就容易倒挂。可尝试两种不同降本手段（可组合）：① <strong>分层路由 / 模型级联</strong>——按任务难度把常规请求分给轻量模型、疑难请求升级旗舰模型（无需训练）；② <strong>模型蒸馏</strong>——用大模型（教师）输出训练窄场景小模型（学生），需前期数据与训练投入，不等同于路由。
                </span>
              </div>
            ) : (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--ok)]/30 bg-[var(--ok-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ok)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <strong>商业健康区：</strong> 相对纯人工基准，单单成本降低 ${calc.netSaving.toFixed(2)} / 单（基准准确率参考 {tier.baseAccuracy}%，成本下降不等同于净毛利）。提示：高频 FAQ 看重低延迟，复杂排错需权衡更高准确率与人工兜底。
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
