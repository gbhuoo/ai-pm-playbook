import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  CheckSquare,
  ChevronDown,
  FlaskConical,
  MessageSquareCode,
  Search,
  Shuffle,
  Square,
} from 'lucide-react'
import { DOMAINS, ROUTES, SKILLS, type CoachId, type DomainId, type RouteId } from '../data/skills'
import {
  INTERVIEW_CARDS,
  INTERVIEW_WEIGHTS,
  SPRINT_12_WEEKS,
  SPRINT_90_DAYS,
} from '../data/templatesAndCoaches'
import type { LabId } from '../store/usePlaybookStore'
import { InlineMicroVideo } from './InlineMicroVideo'

interface PlaybookPageProps {
  focusSkillId: string | null
  onClearFocus: () => void
  selectedRoute: RouteId
  checkedSprint90: Record<string, boolean>
  checkedSprint12: Record<string, boolean>
  onToggleSprint90: (id: string) => void
  onToggleSprint12: (id: string) => void
  onOpenCoach: (coachId: CoachId, context?: string) => void
  onJumpToLab: (lab: LabId) => void
}

export function PlaybookPage({
  focusSkillId,
  onClearFocus,
  selectedRoute,
  checkedSprint90,
  checkedSprint12,
  onToggleSprint90,
  onToggleSprint12,
  onOpenCoach,
  onJumpToLab,
}: PlaybookPageProps) {
  const [section, setSection] = useState<'skills' | 'sprint' | 'interview'>('skills')
  const [domainFilter, setDomainFilter] = useState<DomainId | 'all'>('all')
  const [query, setQuery] = useState('')
  const [openSkillId, setOpenSkillId] = useState<string | null>(focusSkillId ?? '1.1')
  const [practiceTrack, setPracticeTrack] = useState<'onjob' | 'sandbox'>('sandbox')
  const [sprintTab, setSprintTab] = useState<'90d' | '12w'>('90d')
  const [cardIdx, setCardIdx] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)

  useEffect(() => {
    if (focusSkillId) {
      setSection('skills')
      setDomainFilter('all')
      setQuery('')
      setOpenSkillId(focusSkillId)
      onClearFocus()
    }
  }, [focusSkillId, onClearFocus])

  const routeInfo = ROUTES.find((r) => r.id === selectedRoute)

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SKILLS.filter((s) => {
      if (domainFilter !== 'all' && s.domain !== domainFilter) return false
      if (!q) return true
      return (
        s.id.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q)
      )
    })
  }, [domainFilter, query])

  const activeDomainExample = domainFilter !== 'all' ? DOMAINS.find((d) => d.id === domainFilter) : null
  const sprintSteps = sprintTab === '90d' ? SPRINT_90_DAYS : SPRINT_12_WEEKS
  const sprintChecked = sprintTab === '90d' ? checkedSprint90 : checkedSprint12
  const toggleSprint = sprintTab === '90d' ? onToggleSprint90 : onToggleSprint12
  const sprintDone = sprintSteps.filter((s) => sprintChecked[s.id]).length
  const card = INTERVIEW_CARDS[cardIdx]

  return (
    <div className="space-y-6">
      <div className="border-b border-[var(--border)] pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
          五件套剧本、周期冲刺与面试抽卡
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          包含 5 域 × 13 项核心能力五件套闭环（本课程框架，改编自 SVPG 3×13）、双轨冲刺进度板与五维面试参考真题。
        </p>
      </div>

      {/* 顶部语义 tabs */}
      <div role="tablist" aria-label="剧本模块切换" className="flex gap-1 border-b border-[var(--border)]">
        {[
          { id: 'skills' as const, label: '13 项五件套剧本' },
          { id: 'sprint' as const, label: '90 天 / 12 周冲刺板' },
          { id: 'interview' as const, label: '五维面试参考权重与抽卡' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={section === t.id}
            onClick={() => setSection(t.id)}
            className={`tab-underline px-4 py-2.5 text-[13.5px] font-medium transition-colors ${
              section === t.id ? 'text-[var(--accent)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {section === 'skills' && (
        <div className="space-y-5">
          {/* 过滤 + 搜索 + 双轨切换 */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setDomainFilter('all')}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  domainFilter === 'all'
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-white'
                    : 'border-[var(--border)] bg-white text-[var(--ink-secondary)] hover:bg-[var(--surface)]'
                }`}
              >
                全部 13 项
              </button>
              {DOMAINS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDomainFilter(d.id)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    domainFilter === d.id
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border)] bg-white text-[var(--ink-secondary)] hover:bg-[var(--surface)]'
                  }`}
                >
                  {d.shortName}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[var(--ink-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索编号或关键词…"
                className="w-full rounded-md border border-[var(--border)] bg-white py-1.5 pl-8 pr-3 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </div>
          </div>

          {routeInfo && domainFilter === 'all' && !query && (
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs text-[var(--ink-secondary)]">
              当前分流 <strong className="text-[var(--ink)]">{routeInfo.label}（{routeInfo.persona}）</strong>
              ：优先攻克 <strong>{routeInfo.prioritySkills.join(' → ')}</strong>
              <span className="text-[var(--ink-muted)]">（每期最多取前 3 项）</span>
            </div>
          )}

          {/* 域级 3D 原理导学微课 */}
          {(domainFilter === 'all' || domainFilter === 'd1') && (
            <InlineMicroVideo videoId="ep01" />
          )}
          {domainFilter === 'd2' && (
            <div className="space-y-2">
              <InlineMicroVideo videoId="ep02" />
              <InlineMicroVideo videoId="ep03" />
            </div>
          )}
          {(domainFilter === 'd3' || domainFilter === 'd5') && (
            <InlineMicroVideo videoId="ep06" />
          )}
          {domainFilter === 'd4' && <InlineMicroVideo videoId="ep05" />}

          {/* 练习轨切换 */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[var(--ink-muted)]">练习轨道显示：</span>
            <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5">
              {[
                { id: 'sandbox' as const, label: '零资源个人沙盒轨' },
                { id: 'onjob' as const, label: '在岗实战轨' },
              ].map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setPracticeTrack(tr.id)}
                  className={`relative rounded px-2.5 py-1 text-xs font-medium ${
                    practiceTrack === tr.id ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {practiceTrack === tr.id && (
                    <motion.span
                      layoutId="track-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded bg-white shadow-[0_1px_2px_rgba(11,18,32,0.06)]"
                    />
                  )}
                  <span className="relative z-10">{tr.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 剧本折叠清单 */}
          <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
            {filteredSkills.map((s) => {
              const open = openSkillId === s.id
              const isPriority = routeInfo?.prioritySkills.includes(s.id)
              return (
                <div key={s.id}>
                  <button
                    type="button"
                    onClick={() => setOpenSkillId(open ? null : s.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[var(--surface)]/60"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                          Skill {s.id}
                        </span>
                        <span className="text-[14.5px] font-semibold text-[var(--ink)]">{s.title}</span>
                        {isPriority && (
                          <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--accent)]">
                            当前路线优先
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[var(--ink-secondary)]">{s.tagline}</p>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key={`body-${s.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="space-y-4 border-t border-[var(--border)] bg-[var(--surface)]/45 px-5 py-5 text-xs">
                          {/* ① 三档行为标尺 */}
                          <div>
                            <p className="mb-2 font-semibold text-[var(--ink)]">① 三档行为标尺</p>
                            <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                              {[
                                { label: '新手 (1–4)', text: s.rubric.novice, tone: 'text-[var(--ink-secondary)]' },
                                { label: '胜任 (5–7)', text: s.rubric.competent, tone: 'text-[var(--accent)]' },
                                { label: '专家 (8–10)', text: s.rubric.expert, tone: 'text-[var(--ok)]' },
                              ].map((r) => (
                                <div key={r.label} className="rounded-lg border border-[var(--border)] bg-white p-3">
                                  <p className={`text-[11px] font-semibold ${r.tone}`}>{r.label}</p>
                                  <p className="mt-1 leading-relaxed text-[var(--ink-secondary)]">{r.text}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* ② 最小输入 */}
                          <div>
                            <p className="mb-1.5 font-semibold text-[var(--ink)]">② 最小高信噪比输入</p>
                            <ul className="space-y-1 leading-relaxed text-[var(--ink-secondary)]">
                              {s.keyInsights.map((k, i) => (
                                <li key={i}>• {k}</li>
                              ))}
                            </ul>
                          </div>

                          {/* ③ 刻意练习 */}
                          <div className="rounded-lg border border-[var(--border)] bg-white p-3.5">
                            <p className="font-semibold text-[var(--ink)]">
                              ③ 刻意练习 · {practiceTrack === 'sandbox' ? '零资源个人沙盒轨' : '在岗实战轨'}
                            </p>
                            <p className="mt-1.5 leading-relaxed text-[var(--ink)]">
                              {practiceTrack === 'sandbox' ? s.practiceSandbox : s.practiceOnJob}
                            </p>
                          </div>

                          {/* ④⑤ DoD + 走偏 + 操作按钮 */}
                          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <div className="rounded-lg border border-[var(--ok)]/25 bg-[var(--ok-soft)]/50 p-3">
                              <p className="font-semibold text-[var(--ok)]">⑤ DoD 作品验收标准</p>
                              <p className="mt-1 leading-relaxed text-[var(--ink)]">{s.dod}</p>
                            </div>
                            <div className="rounded-lg border border-[var(--warn)]/30 bg-[var(--warn-soft)]/50 p-3">
                              <p className="font-semibold text-[var(--warn)]">常见走偏陷阱</p>
                              <p className="mt-1 leading-relaxed text-[var(--ink)]">{s.pitfall}</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => onOpenCoach(s.coachId, `正在练习 Skill ${s.id} ${s.title}。\n任务提示：${s.coachPrompt}\n\n我的练习草稿：\n`)}
                              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
                            >
                              <MessageSquareCode className="h-3.5 w-3.5" />
                              ④ 召唤 AI 教练批改草稿
                            </button>
                            {s.relatedLab && (
                              <button
                                type="button"
                                onClick={() => onJumpToLab(s.relatedLab!)}
                                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
                              >
                                <FlaskConical className="h-3.5 w-3.5 text-[var(--accent)]" />
                                打开关联交互实验
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* 选中域时呈现 ResolveFlow AI 标杆范例 */}
          {activeDomainExample && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="text-sm font-semibold text-[var(--ink)]">
                  标杆交付范例 · {activeDomainExample.exampleTitle}
                </h3>
                <span className="text-[11px] text-[var(--ink-muted)]">
                  （ResolveFlow AI 为虚构案例，所有金额、比例均为教学模拟数据）
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {activeDomainExample.exampleSummary}
              </p>
              <div className="mt-3 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-white">
                {activeDomainExample.exampleItems.map((it) => (
                  <div key={it.label} className="grid grid-cols-1 gap-1 px-4 py-2.5 text-xs sm:grid-cols-12 sm:gap-3">
                    <span
                      className={`font-semibold sm:col-span-4 ${
                        it.status === 'danger'
                          ? 'text-[var(--danger)]'
                          : it.status === 'warn'
                            ? 'text-[var(--warn)]'
                            : 'text-[var(--ink)]'
                      }`}
                    >
                      {it.label}
                    </span>
                    <span className="leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">{it.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {section === 'sprint' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5">
              {[
                { id: '90d' as const, label: '零资源 90 天转型冲刺' },
                { id: '12w' as const, label: '在岗 12 周作品通关' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSprintTab(t.id)}
                  className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    sprintTab === t.id ? 'bg-white text-[var(--ink)] shadow-[0_1px_2px_rgba(11,18,32,0.06)]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <span className="text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
              已完成 <strong className="text-[var(--accent)]">{sprintDone}</strong> / {sprintSteps.length}
            </span>
          </div>

          <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
            {sprintSteps.map((step) => {
              const checked = Boolean(sprintChecked[step.id])
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => toggleSprint(step.id)}
                  className="flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-[var(--surface)]"
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ok)]" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                  )}
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[var(--ink-muted)]">{step.phase}</p>
                    <p className={`mt-0.5 text-[14px] font-medium ${checked ? 'text-[var(--ink-muted)] line-through' : 'text-[var(--ink)]'}`}>
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">产出证据：{step.deliverable}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {section === 'interview' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 五维权重可视化 */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-[var(--border)] bg-white p-5">
              <h2 className="text-[15px] font-semibold text-[var(--ink)]">AI PM 面试五维参考权重</h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                据 Aakash Gupta 公开分享的个人辅导经验（美国市场，47 位学员样本，存在幸存者偏差，与国内市场不可直接类比），他观察到面试评估的侧重大致为 35 / 20 / 15 / 15 / 10。本课程仅把它作为备考参考，不代表任何公司的真实招聘权重。
              </p>
              <div className="mt-4 space-y-3">
                {INTERVIEW_WEIGHTS.map((w) => (
                  <div key={w.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[var(--ink)]">{w.label}</span>
                      <span className="font-mono font-semibold tabular-nums text-[var(--accent)]">{w.pct}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(w.pct / 35) * 100}%`,
                          backgroundColor: w.pct === 35 ? '#0b63f6' : '#334155',
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-[var(--ink-muted)]">{w.tip}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenCoach('interviewer', '我想开始一轮 AI PM 混合全真模拟面试，目标岗位是独立负责 AI PM。请出第一题。')}
                className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                <MessageSquareCode className="h-3.5 w-3.5" />
                进入 AI 模拟面试间
              </button>
            </div>
          </div>

          {/* 高频真题翻转抽卡 */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-xl border border-[var(--border)] bg-white p-6">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-medium text-[var(--ink-secondary)]">
                  {card.type} · 第 {cardIdx + 1} / {INTERVIEW_CARDS.length} 题
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCardIdx((i) => (i + 1) % INTERVIEW_CARDS.length)
                    setShowAnswer(false)
                  }}
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  换一题
                </button>
              </div>

              <h3 className="mt-5 min-h-[72px] text-lg font-semibold leading-snug text-[var(--ink)]">
                {card.q}
              </h3>

              <AnimatePresence mode="wait">
                {showAnswer ? (
                  <motion.div
                    key="ans"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)]/50 p-4 text-xs leading-relaxed text-[var(--ink)]"
                  >
                    <p className="font-semibold text-[var(--accent)]">高分答题骨架</p>
                    <p className="mt-1.5">{card.key}</p>
                  </motion.div>
                ) : (
                  <div className="mt-4 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-4 text-center text-xs text-[var(--ink-muted)]">
                    先自己口头组织 60 秒回答，再点击下方按钮对照高分公式。
                  </div>
                )}
              </AnimatePresence>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowAnswer((v) => !v)}
                  className="rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-medium text-white hover:bg-[#1e293b]"
                >
                  {showAnswer ? '隐藏参考公式' : '查看高分答题公式'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCoach('interviewer', `请就这道真题考我并逐层追问：\n「${card.q}」\n\n我的初步回答：\n`)}
                  className="rounded-md border border-[var(--border-strong)] bg-white px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
                >
                  让面试官追问这道题
                </button>
              </div>
              <p className="mt-4 border-t border-[var(--border)] pt-3 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                诚信与数据提示：情景题与示范案例中的业务数字均为教学模拟；真实面试（尤其是 Behavioral STAR 故事）务必使用你本人的真实经历与可验证数据。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
