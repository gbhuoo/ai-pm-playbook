import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import type { LabId } from '../store/usePlaybookStore'
import { IronTriangleLab } from './labs/IronTriangleLab'
import { RagXrayLab } from './labs/RagXrayLab'
import { McpDefenseLab } from './labs/McpDefenseLab'
import { EvalBiasLab } from './labs/EvalBiasLab'

interface LabsPageProps {
  activeLab: LabId
  onChangeLab: (lab: LabId) => void
  completedLabs: Partial<Record<LabId, boolean>>
  onMarkCompleted: (lab: LabId) => void
}

const LAB_TABS: { id: LabId; label: string }[] = [
  { id: 'iron', label: 'Lab 1 · 性能铁三角' },
  { id: 'rag', label: 'Lab 2 · RAG X 光' },
  { id: 'mcp', label: 'Lab 3 · MCP 注入攻防' },
  { id: 'eval', label: 'Lab 4 · 评测与偏见' },
]

export function LabsPage({ activeLab, onChangeLab, completedLabs, onMarkCompleted }: LabsPageProps) {
  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') onChangeLab(LAB_TABS[(idx + 1) % LAB_TABS.length].id)
    if (e.key === 'ArrowLeft') onChangeLab(LAB_TABS[(idx - 1 + LAB_TABS.length) % LAB_TABS.length].id)
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[var(--border)] pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
          四大交互微实验（ResolveFlow AI 沙盘）
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          用 2 分钟亲手调节参数、发动攻击、制造漂移，比背十页概念记得更牢。
        </p>
      </div>

      {/* 语义 ARIA tablist（Modern Web Guidance 下划线指示） */}
      <div
        role="tablist"
        aria-label="交互微实验切换"
        className="flex gap-1 overflow-x-auto border-b border-[var(--border)]"
      >
        {LAB_TABS.map((tab, idx) => {
          const selected = activeLab === tab.id
          const done = Boolean(completedLabs[tab.id])
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onKeyDown={(e) => onKeyDown(e, idx)}
              onClick={() => onChangeLab(tab.id)}
              className={`tab-underline inline-flex shrink-0 items-center gap-1.5 px-4 py-2.5 text-[13.5px] font-medium transition-colors ${
                selected ? 'text-[var(--accent)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              <span>{tab.label}</span>
              {done && <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ok)]" />}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeLab}
          role="tabpanel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {activeLab === 'iron' && (
            <IronTriangleLab completed={Boolean(completedLabs.iron)} onComplete={() => onMarkCompleted('iron')} />
          )}
          {activeLab === 'rag' && (
            <RagXrayLab completed={Boolean(completedLabs.rag)} onComplete={() => onMarkCompleted('rag')} />
          )}
          {activeLab === 'mcp' && (
            <McpDefenseLab completed={Boolean(completedLabs.mcp)} onComplete={() => onMarkCompleted('mcp')} />
          )}
          {activeLab === 'eval' && (
            <EvalBiasLab completed={Boolean(completedLabs.eval)} onComplete={() => onMarkCompleted('eval')} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
