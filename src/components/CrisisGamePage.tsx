import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CheckCircle2, RotateCcw, ShieldAlert, Trophy } from 'lucide-react'
import { CRISIS_ACTS, type CrisisOption } from '../data/labs'

interface CrisisGamePageProps {
  bestScore: number | null
  onFinish: (score: number) => void
  onOpenCoach: (context: string) => void
}

function clamp(v: number) {
  return Math.max(0, Math.min(100, v))
}

export function CrisisGamePage({ bestScore, onFinish, onOpenCoach }: CrisisGamePageProps) {
  const [actIdx, setActIdx] = useState(0)
  const [trust, setTrust] = useState(60)
  const [eng, setEng] = useState(60)
  const [compliance, setCompliance] = useState(60)
  const [picked, setPicked] = useState<CrisisOption | null>(null)
  const [history, setHistory] = useState<{ act: string; label: string; optimal: boolean }[]>([])
  const [done, setDone] = useState(false)

  const act = CRISIS_ACTS[actIdx]

  const choose = (opt: CrisisOption) => {
    if (picked) return
    setPicked(opt)
    setTrust((v) => clamp(v + opt.trustDelta))
    setEng((v) => clamp(v + opt.engDelta))
    setCompliance((v) => clamp(v + opt.complianceDelta))
    setHistory((h) => [...h, { act: act.time, label: opt.label, optimal: Boolean(opt.isOptimal) }])
  }

  const nextAct = () => {
    if (actIdx + 1 < CRISIS_ACTS.length) {
      setActIdx((i) => i + 1)
      setPicked(null)
    } else {
      const score = Math.round((trust + eng + compliance) / 3)
      onFinish(score)
      setDone(true)
    }
  }

  const restart = () => {
    setActIdx(0)
    setTrust(60)
    setEng(60)
    setCompliance(60)
    setPicked(null)
    setHistory([])
    setDone(false)
  }

  const finalScore = Math.round((trust + eng + compliance) / 3)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
              危机演练：12% 幻觉率飙升（4 幕分支剧情）
            </h1>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-secondary)]">
              教学模拟演练
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            基于虚构案例 <strong>ResolveFlow AI</strong> 的灰度首周事故推演，在客户信任、工程协同与合规安全三条状态槽压力下练习止血与复盘。
          </p>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            以下数字与剧情为教学模拟数据，不代表真实产品或行业基准。
          </p>
        </div>
        {bestScore !== null && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium tabular-nums text-[var(--ink)]">
            <Trophy className="h-3.5 w-3.5 text-[var(--warn)]" />
            历史最佳 {bestScore} 分
          </span>
        )}
      </div>

      {/* 三条实时状态槽 */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: '客户信任', val: trust },
          { label: '工程协同', val: eng },
          { label: '合规安全', val: compliance },
        ].map((m) => (
          <div key={m.label} className="rounded-lg border border-[var(--border)] bg-white p-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--ink-secondary)]">{m.label}</span>
              <span
                className={`font-mono font-semibold tabular-nums ${
                  m.val >= 70 ? 'text-[var(--ok)]' : m.val >= 40 ? 'text-[var(--ink)]' : 'text-[var(--danger)]'
                }`}
              >
                {m.val} / 100
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
              <motion.div
                animate={{ width: `${m.val}%` }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="h-full rounded-full"
                style={{
                  backgroundColor: m.val >= 70 ? '#059669' : m.val >= 40 ? '#0b63f6' : '#dc2626',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 剧情主体 */}
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={act.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-[var(--border)] bg-white p-6"
          >
            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <ShieldAlert className="h-3.5 w-3.5 text-[var(--danger)]" />
                第 {act.id} / 4 幕 · {act.time}
              </span>
              <button type="button" onClick={restart} className="hover:text-[var(--ink)]">
                重新开始
              </button>
            </div>
            <h2 className="mt-3 text-lg font-semibold text-[var(--ink)]">{act.title}</h2>
            <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
              {act.situation}
            </p>

            <div className="mt-5 space-y-2.5">
              {act.options.map((opt) => {
                const isSelected = picked?.id === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(picked)}
                    onClick={() => choose(opt)}
                    className={`w-full rounded-lg border px-4 py-3.5 text-left transition-colors ${
                      isSelected
                        ? opt.isOptimal
                          ? 'border-[var(--ok)] bg-[var(--ok-soft)]'
                          : 'border-[var(--danger)] bg-[var(--danger-soft)]'
                        : picked
                          ? 'border-[var(--border)] bg-[var(--surface)]/40 opacity-60'
                          : 'border-[var(--border)] bg-white hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/35'
                    }`}
                  >
                    <p className="text-[13.5px] font-medium text-[var(--ink)]">{opt.label}</p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">{opt.hint}</p>
                  </button>
                )
              })}
            </div>

            {picked && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <div className="max-w-xl">
                  <p
                    className={`text-sm font-semibold ${
                      picked.isOptimal ? 'text-[var(--ok)]' : 'text-[var(--danger)]'
                    }`}
                  >
                    {picked.outcomeTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {picked.feedback}
                  </p>
                  <p className="mt-2 font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
                    本幕影响：客户信任 {picked.trustDelta >= 0 ? `+${picked.trustDelta}` : picked.trustDelta} · 工程协同{' '}
                    {picked.engDelta >= 0 ? `+${picked.engDelta}` : picked.engDelta} · 合规安全{' '}
                    {picked.complianceDelta >= 0 ? `+${picked.complianceDelta}` : picked.complianceDelta}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={nextAct}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
                >
                  <span>{actIdx + 1 < CRISIS_ACTS.length ? '进入下一幕' : '查看复盘档案'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-[var(--border)] bg-white p-6"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-[var(--ok)]" />
              <div>
                <h2 className="text-xl font-semibold text-[var(--ink)]">
                  演练结束 · 综合得分 {finalScore} 分
                </h2>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {finalScore >= 90
                    ? '高水准处置：先止血、早透明、修根因、沉淀自动化回归门禁。'
                    : finalScore >= 60
                      ? '整体可控，建议复盘扣分幕次的响应顺序。'
                      : '出现明显信任或合规失守，强烈建议重玩一遍巩固肌肉记忆。'}
                </p>
              </div>
            </div>

            <div className="mt-5 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
              {history.map((h, i) => (
                <div key={i} className="flex items-center justify-between gap-3 px-4 py-3 text-xs">
                  <div>
                    <span className="font-mono text-[var(--ink-muted)]">{h.act}</span>{' '}
                    <span className="text-[var(--ink)]">{h.label}</span>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-medium ${
                      h.optimal
                        ? 'bg-[var(--ok-soft)] text-[var(--ok)]'
                        : 'bg-[var(--danger-soft)] text-[var(--danger)]'
                    }`}
                  >
                    {h.optimal ? '最优解' : '待改进'}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                再战一次
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenCoach(
                    `我刚完成了 ResolveFlow AI“12% 幻觉率飙升”危机演练，最终得分 ${finalScore}（信任 ${trust} / 工程 ${eng} / 合规 ${compliance}）。我的选择轨迹：\n${history
                      .map((h) => `- ${h.act}：${h.label}（${h.optimal ? '最优' : '待改进'}）`)
                      .join('\n')}\n请帮我总结最需要强化的 1 个危机响应习惯。`,
                  )
                }
                className="rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                把战绩交给一线 FDE 教练复盘
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
