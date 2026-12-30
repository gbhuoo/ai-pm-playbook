import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, CheckCircle2, Database, FileWarning } from 'lucide-react'
import { RAG_STRATEGIES } from '../../data/labs'
import { InlineMicroVideo } from '../InlineMicroVideo'

interface RagXrayLabProps {
  onComplete: () => void
  completed: boolean
}

export function RagXrayLab({ onComplete, completed }: RagXrayLabProps) {
  const [strategyId, setStrategyId] = useState('fixed')
  const [seenIds, setSeenIds] = useState<Set<string>>(() => new Set(['fixed']))

  const strat = RAG_STRATEGIES.find((s) => s.id === strategyId) ?? RAG_STRATEGIES[0]

  const handlePick = (id: string) => {
    setStrategyId(id)
    const next = new Set(seenIds)
    next.add(id)
    setSeenIds(next)
    if (id === 'metadata' && next.size >= 3) {
      onComplete()
    }
  }

  return (
    <div className="space-y-4">
      <InlineMicroVideo videoId="ep03" />
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[var(--ink)]">
            Lab 2 · RAG 切分与元数据过滤 X 光透视仪
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
            模拟客户提问：<strong>“我的 Webhook 签名校验一直报 401，到底应该用什么请求头和加密算法？”</strong> 依次切换 4 档策略，看清幻觉从哪一步诞生、又在哪一步被消灭。
          </p>
        </div>
        <button
          type="button"
          onClick={onComplete}
          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
            completed
              ? 'border-[var(--ok)]/40 bg-[var(--ok-soft)] text-[var(--ok)]'
              : 'border-[var(--border-strong)] bg-white text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {completed ? '已通关' : '切换至生产级即可通关'}
        </button>
      </div>

      {/* 4 档策略切换 */}
      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {RAG_STRATEGIES.map((s, idx) => {
          const active = s.id === strategyId
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handlePick(s.id)}
              className={`rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]/70'
                  : 'border-[var(--border)] bg-[var(--surface)]/50 hover:bg-[var(--surface)]'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] tabular-nums text-[var(--ink-muted)]">
                <span>策略 {idx + 1}/4</span>
                <span className={s.hasHallucination ? 'text-[var(--danger)]' : 'text-[var(--ok)]'}>
                  {s.hasHallucination ? '有幻觉' : '安全'}
                </span>
              </div>
              <p className="mt-1 text-[13px] font-semibold text-[var(--ink)]">{s.name}</p>
            </button>
          )
        })}
      </div>

      {/* 左右分栏 X 光透视 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={strat.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-6 lg:grid-cols-12"
        >
          {/* 左侧：召回 Top-3 */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                <Database className="h-3.5 w-3.5 text-[var(--accent)]" />
                Top-3 检索召回片段透视
              </span>
              <span className="text-[var(--ink-muted)]">{strat.dbLabel}</span>
            </div>

            <div className="space-y-2.5">
              {strat.retrievedChunks.map((ck, i) => (
                <div
                  key={ck.id}
                  className={`rounded-lg border p-3.5 ${
                    ck.status === 'stale'
                      ? 'border-[var(--danger)]/40 bg-[var(--danger-soft)]/50'
                      : ck.status === 'noise'
                        ? 'border-[var(--warn)]/40 bg-[var(--warn-soft)]/40'
                        : 'border-[var(--border)] bg-[var(--surface)]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--ink)]">
                      #{i + 1} · {ck.title}
                    </span>
                    <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] tabular-nums">
                      <span
                        className={`rounded px-1.5 py-0.5 ${
                          ck.status === 'stale'
                            ? 'bg-white text-[var(--danger)]'
                            : ck.status === 'noise'
                              ? 'bg-white text-[var(--warn)]'
                              : 'bg-white text-[var(--ok)]'
                        }`}
                      >
                        {ck.version}
                      </span>
                      <span className="text-[var(--ink-secondary)]">sim {ck.score.toFixed(2)}</span>
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">{ck.snippet}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[var(--ink-muted)]">策略特征：{strat.chunkNote}</p>
          </div>

          {/* 右侧：模型输出与指标 */}
          <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="text-[11px] text-[var(--ink-muted)]">Faithfulness 忠实度</p>
                  <p
                    className={`mt-1 text-2xl font-semibold tabular-nums ${
                      strat.faithfulness >= 90
                        ? 'text-[var(--ok)]'
                        : strat.faithfulness >= 80
                          ? 'text-[var(--warn)]'
                          : 'text-[var(--danger)]'
                    }`}
                  >
                    {strat.faithfulness}%
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="text-[11px] text-[var(--ink-muted)]">检索精确度</p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums text-[var(--ink)]">
                    {strat.contextualPrecision}%
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-[var(--border)] bg-white p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--ink)]">模型最终回复草稿</span>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
                    {(strat.latencyMs / 1000).toFixed(2)}s · ${strat.costPerQuery.toFixed(3)}
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--ink)]">“{strat.output}”</p>
              </div>
            </div>

            <div
              className={`flex items-start gap-2 rounded-lg border px-3.5 py-3 text-xs leading-relaxed ${
                strat.hasHallucination
                  ? 'border-[var(--danger)]/35 bg-[var(--danger-soft)] text-[var(--danger)]'
                  : 'border-[var(--ok)]/30 bg-[var(--ok-soft)] text-[var(--ok)]'
              }`}
            >
              {strat.hasHallucination ? (
                <FileWarning className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{strat.diagnosis}</span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>启示：绝大多数“大模型幻觉”，根本原因都在文档版本管理与元数据过滤缺失。</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      </div>
    </div>
  )
}
