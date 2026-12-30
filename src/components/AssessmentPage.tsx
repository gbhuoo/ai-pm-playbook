import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  CheckSquare,
  Compass,
  RotateCcw,
  Square,
} from 'lucide-react'
import {
  ANTI_INFLATION_CHECKS,
  ROUTES,
  SKILLS,
  TARGET_LABELS,
  type RouteId,
  type SkillPlay,
  type TargetLevel,
} from '../data/skills'
import type { LabId } from '../store/usePlaybookStore'

interface AssessmentPageProps {
  scores: Record<string, number>
  targetLevel: TargetLevel
  selectedRoute: RouteId
  antiInflation: Record<string, boolean>
  topGaps: { skill: SkillPlay; target: number; current: number; gap: number }[]
  onScoreChange: (id: string, val: number) => void
  onTargetChange: (level: TargetLevel) => void
  onRouteChange: (route: RouteId) => void
  onToggleCheck: (id: string) => void
  onReset: () => void
  onJumpToSkill: (id: string) => void
  onJumpToLab: (lab: LabId) => void
}

function buildPolygonPoints(values: number[], cx: number, cy: number, maxR: number) {
  const n = values.length
  return values
    .map((v, i) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2
      const r = (Math.max(0, Math.min(10, v)) / 10) * maxR
      return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`
    })
    .join(' ')
}

export function AssessmentPage({
  scores,
  targetLevel,
  selectedRoute,
  antiInflation,
  topGaps,
  onScoreChange,
  onTargetChange,
  onRouteChange,
  onToggleCheck,
  onReset,
  onJumpToSkill,
  onJumpToLab,
}: AssessmentPageProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const cx = 195
  const cy = 195
  const maxR = 132

  const currentValues = useMemo(() => SKILLS.map((s) => scores[s.id] ?? 5), [scores])
  const targetValues = useMemo(() => SKILLS.map((s) => s.targets[targetLevel]), [targetLevel])
  const currentPts = useMemo(() => buildPolygonPoints(currentValues, cx, cy, maxR), [currentValues])
  const targetPts = useMemo(() => buildPolygonPoints(targetValues, cx, cy, maxR), [targetValues])

  const currentRoute = useMemo(
    () => ROUTES.find((r) => r.id === selectedRoute) ?? ROUTES[1],
    [selectedRoute],
  )
  const currentRouteTop3Set = useMemo(
    () => new Set(currentRoute.prioritySkills.slice(0, 3)),
    [currentRoute],
  )

  const checkedCount = ANTI_INFLATION_CHECKS.filter((c) => antiInflation[c.id]).length
  const hoveredSkill = hoveredIdx !== null ? SKILLS[hoveredIdx] : null

  const highScoreSkills = useMemo(
    () => SKILLS.filter((s) => (scores[s.id] ?? 5) >= 6),
    [scores],
  )
  const expertScoreSkills = useMemo(
    () => SKILLS.filter((s) => (scores[s.id] ?? 5) >= 8),
    [scores],
  )
  const uncheckedChecks = useMemo(
    () => ANTI_INFLATION_CHECKS.filter((c) => !antiInflation[c.id]),
    [antiInflation],
  )
  const positiveTopGaps = useMemo(() => topGaps.filter((g) => g.gap > 0), [topGaps])

  // 根据用户当前各项缺口计算 4 条路线的优先项平均正向缺口，得出透明的参考对照
  const recommendedRoute = useMemo(() => {
    const gapMap = new Map(
      SKILLS.map((s) => [s.id, Math.max(0, s.targets[targetLevel] - (scores[s.id] ?? 5))]),
    )
    let best: { route: (typeof ROUTES)[number]; avgGap: number } | null = null
    for (const r of ROUTES) {
      const sum = r.prioritySkills.reduce((acc, sid) => acc + (gapMap.get(sid) ?? 0), 0)
      const avgGap = sum / r.prioritySkills.length
      if (avgGap > 0 && (!best || avgGap > best.avgGap)) {
        best = { route: r, avgGap }
      }
    }
    return best
  }, [scores, targetLevel])

  const needsC3Calibration = !antiInflation['c3'] && highScoreSkills.length > 0
  const needsExpertCalibration = !needsC3Calibration && checkedCount <= 1 && expertScoreSkills.length > 0

  return (
    <div className="space-y-8">
      {/* 页头 + 目标档位切换 */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
            13 项能力雷达自诊与分流
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            三步完成自诊：<strong>① 先认领你的背景起点与目标档位</strong> → <strong>② 自查校准并逐项打分</strong> → <strong>③ 锁定 Top 3 缺口直接开练</strong>。本量表为 5 域 × 13 项本课程框架，改编自 SVPG《Coaching Tools: The Assessment》（原版 3 支柱 × 13 项）。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['entry', 'ic', 'senior'] as TargetLevel[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={targetLevel === lvl}
              onClick={() => onTargetChange(lvl)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                targetLevel === lvl
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-white text-[var(--ink-secondary)] hover:bg-[var(--surface)]'
              }`}
            >
              目标：{TARGET_LABELS[lvl]}
            </button>
          ))}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            重置
          </button>
        </div>
      </div>

      {/* Step 1：置顶认领起点分流路线 */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 items-center rounded bg-[var(--accent)] px-1.5 font-mono text-[11px] font-semibold text-white">
                STEP 1
              </span>
              <h2 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                先认领你的起点分流路线
              </h2>
            </div>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              不同背景切入 AI PM，最怕“补错短板”。<strong>点击任意卡片即刻切换并自动保存</strong>，下方滑块与五件套剧本将同步标出你的优先项。
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)]/70 px-3 py-1 text-xs font-medium text-[var(--accent)]">
            <Check className="h-3.5 w-3.5" />
            <span>
              当前已选：{currentRoute.label} · {currentRoute.persona}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {ROUTES.map((r) => {
            const active = selectedRoute === r.id
            const isRecommended = recommendedRoute?.route.id === r.id
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={active}
                onClick={() => onRouteChange(r.id)}
                className={`group rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/45 ring-1 ring-[var(--accent)]/30'
                    : 'border-[var(--border)] bg-white hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[14.5px] font-semibold text-[var(--ink)]">
                    {r.label} · {r.persona}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    {isRecommended && (
                      <span className="rounded-full border border-[var(--border-strong)] bg-white px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                        缺口最匹配
                      </span>
                    )}
                    {active ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[11px] font-medium text-white">
                        <Check className="h-3 w-3" />
                        已选中
                      </span>
                    ) : (
                      <span className="rounded-full border border-transparent px-2 py-0.5 text-[11px] text-[var(--ink-muted)] group-hover:border-[var(--border)] group-hover:bg-white group-hover:text-[var(--ink-secondary)]">
                        点击切换
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink)]">优势：</strong>{r.strength}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <strong className="text-[var(--danger)]">陷阱：</strong>{r.trap}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink)]">优先剧本：</strong>
                  <span className="font-mono text-[11.5px]">{r.prioritySkills.join(' → ')}</span>
                  <span className="text-[var(--ink-muted)]">（每期聚焦前 3 项）</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  作品突破口：{r.portfolioAngle}
                </p>
              </button>
            )
          })}
        </div>
      </section>

      {/* Step 2：防虚高 4 问校准条 */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center rounded bg-[var(--ink)] px-1.5 font-mono text-[11px] font-semibold text-white">
              STEP 2
            </span>
            <AlertCircle className="h-4 w-4 text-[var(--warn)]" />
            <h2 className="text-sm font-semibold text-[var(--ink)]">
              打分前自问 4 个防虚高校准问题（避免把“听过概念”当成“会做”）
            </h2>
          </div>
          <span className="text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
            已勾选 {checkedCount}/4
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
          以下 4 问为自查提醒，不会自动修改你的原始打分；自评难免偏差，建议对照三档行为标尺，请同事、导师或 AI 教练复核。
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {ANTI_INFLATION_CHECKS.map((item) => {
            const on = Boolean(antiInflation[item.id])
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => onToggleCheck(item.id)}
                className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs leading-relaxed transition-colors ${
                  on
                    ? 'border-[var(--accent)]/40 bg-white text-[var(--ink)]'
                    : 'border-[var(--border)] bg-white/60 text-[var(--ink-secondary)] hover:bg-white'
                }`}
              >
                {on ? (
                  <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                ) : (
                  <Square className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                )}
                <span>{item.text}</span>
              </button>
            )
          })}
        </div>

        {/* 动态高估校准提醒卡片（自查提醒，不自动改分） */}
        {needsC3Calibration && (
          <div className="mt-3 rounded-lg border border-[var(--warn)]/40 bg-[var(--warn-soft)]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink)]">
            <p className="font-semibold text-[var(--warn)]">
              高估校准提醒（自查提醒，不自动修改你的原始打分）
            </p>
            <p className="mt-1 text-[var(--ink-secondary)]">
              你尚未勾选第 3 问「经过真实脏数据或高压追问考验」，但有{' '}
              <strong className="text-[var(--ink)]">{highScoreSkills.length} 项</strong>（
              {highScoreSkills.map((s) => s.id).join('、')}）自评 ≥6 分。如果仅跑通过快乐路径 Demo，建议对照三档行为标尺将对应项复核至 5 分以下，或补充真实脏样本验证后再评。
            </p>
          </div>
        )}
        {needsExpertCalibration && (
          <div className="mt-3 rounded-lg border border-[var(--warn)]/40 bg-[var(--warn-soft)]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink)]">
            <p className="font-semibold text-[var(--warn)]">
              高分证据核验提醒（自查提醒，不自动修改你的原始打分）
            </p>
            <p className="mt-1 text-[var(--ink-secondary)]">
              当前仅勾选 {checkedCount}/4 项校准问题，但有{' '}
              <strong className="text-[var(--ink)]">{expertScoreSkills.length} 项</strong>（
              {expertScoreSkills.map((s) => s.id).join('、')}）处于专家档（8–10 分）。建议结合作品证据、无标准答案取舍与大白话高管解释重新复核。
            </p>
          </div>
        )}
        {!needsC3Calibration && !needsExpertCalibration && checkedCount === 4 && (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-[var(--ok)]/30 bg-[var(--ok-soft)]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ok)]" />
            <span>
              已完成全部 4 项证据自查（自查提醒，不自动修改原始打分）。仍建议对照三档标尺，请同事、导师或 AI 教练做一次交叉复核。
            </span>
          </div>
        )}
        {!needsC3Calibration && !needsExpertCalibration && checkedCount < 4 && (
          <div className="mt-3 rounded-lg border border-[var(--border)] bg-white px-3.5 py-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            尚有 {uncheckedChecks.length} 项校准证据未勾选（例如：
            {uncheckedChecks[0]?.text.slice(0, 22)}…），拖动高分滑块时请重点自查（自查提醒，不自动修改你的原始打分）。
          </div>
        )}
      </section>

      {/* Step 3：雷达图诊断处方 + 13 项滑块面板 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center rounded bg-[var(--ink)] px-1.5 font-mono text-[11px] font-semibold text-white">
              STEP 3
            </span>
            <h2 className="text-base font-semibold tracking-tight text-[var(--ink)]">
              逐项打分并生成你的诊断处方
            </h2>
          </div>
          <p className="text-xs text-[var(--ink-muted)]">
            右侧带「{currentRoute.label}优先」标签的是你所选路线本周期的重点能力项
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-20 rounded-xl border border-[var(--border)] bg-white p-5">
              <div className="flex items-center justify-between text-xs text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink)]">13 轴能力轮廓图</span>
                <span className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" /> 当前
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-0 w-3 border-t border-dashed border-[#64748b]" /> 目标
                  </span>
                </span>
              </div>

              <svg viewBox="0 0 390 390" className="mx-auto mt-2 w-full max-w-[380px]">
                {[2, 4, 6, 8, 10].map((ring) => (
                  <polygon
                    key={ring}
                    points={buildPolygonPoints(Array(SKILLS.length).fill(ring), cx, cy, maxR)}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth={ring === 10 ? 1.2 : 0.8}
                  />
                ))}
                {SKILLS.map((s, i) => {
                  const angle = (Math.PI * 2 * i) / SKILLS.length - Math.PI / 2
                  const x2 = cx + maxR * Math.cos(angle)
                  const y2 = cy + maxR * Math.sin(angle)
                  const lx = cx + (maxR + 24) * Math.cos(angle)
                  const ly = cy + (maxR + 24) * Math.sin(angle)
                  const isTopGap = topGaps.some((g) => g.skill.id === s.id && g.gap > 0)
                  return (
                    <g
                      key={s.id}
                      onMouseEnter={() => setHoveredIdx(i)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className="cursor-pointer"
                    >
                      <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#e2e8f0" strokeWidth={0.9} />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10.5}
                        fontWeight={isTopGap || hoveredIdx === i ? 700 : 500}
                        fill={isTopGap ? '#dc2626' : hoveredIdx === i ? '#0b63f6' : '#475569'}
                      >
                        {s.id}
                      </text>
                    </g>
                  )
                })}
                {/* 目标轮廓虚线 */}
                <motion.polygon
                  animate={{ points: targetPts }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  fill="rgba(100,116,139,0.06)"
                  stroke="#64748b"
                  strokeWidth={1.4}
                  strokeDasharray="4 3"
                />
                {/* 当前得分实线 */}
                <motion.polygon
                  animate={{ points: currentPts }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  fill="rgba(11,99,246,0.16)"
                  stroke="#0b63f6"
                  strokeWidth={2}
                />
                {SKILLS.map((s, i) => {
                  const val = scores[s.id] ?? 5
                  const angle = (Math.PI * 2 * i) / SKILLS.length - Math.PI / 2
                  const r = (val / 10) * maxR
                  const px = cx + r * Math.cos(angle)
                  const py = cy + r * Math.sin(angle)
                  const isTopGap = topGaps.some((g) => g.skill.id === s.id && g.gap > 0)
                  return (
                    <motion.circle
                      key={`dot-${s.id}`}
                      animate={{ cx: px, cy: py }}
                      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      r={hoveredIdx === i ? 5 : 3.5}
                      fill={isTopGap ? '#dc2626' : '#0b63f6'}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                    />
                  )
                })}
              </svg>

              <div className="mt-2 min-h-[40px] rounded-md bg-[var(--surface)] px-3 py-2 text-xs text-[var(--ink-secondary)]">
                {hoveredSkill ? (
                  <span>
                    <strong className="text-[var(--ink)]">{hoveredSkill.id} {hoveredSkill.title}</strong>：当前{' '}
                    <strong className="tabular-nums">{scores[hoveredSkill.id]}</strong> / 目标{' '}
                    <strong className="tabular-nums">{hoveredSkill.targets[targetLevel]}</strong>
                  </span>
                ) : (
                  <span>悬停编号可查看维度详情；红字标注为你当前最大的 Top 3 缺口。</span>
                )}
              </div>

              {/* Top 3 锁定行动 */}
              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <p className="text-xs font-semibold text-[var(--ink)]">
                  {positiveTopGaps.length > 0
                    ? '本周期锁定 Top 3 缺口（单周期建议不超过 3 项）'
                    : '当前 13 项已全部达到该目标档位'}
                </p>
                {positiveTopGaps.length === 0 ? (
                  <div className="mt-2.5 rounded-lg border border-[var(--ok)]/30 bg-[var(--ok-soft)]/50 px-3 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    你当前自评在「{TARGET_LABELS[targetLevel]}」目标下已无正向缺口。可切换更高目标档位，或对照上方 4 个校准问题复核原始打分；右侧仍可点击任意能力巩固练习。
                  </div>
                ) : (
                  <div className="mt-2.5 space-y-2">
                    {positiveTopGaps.map(({ skill, gap, current, target }, idx) => (
                      <div
                        key={skill.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[var(--ink)]">
                            #{idx + 1} · {skill.id} {skill.title}
                          </p>
                          <p className="text-[11px] tabular-nums text-[var(--ink-muted)]">
                            {current} → {target}（缺口 +{gap}）
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {skill.relatedLab && (
                            <button
                              type="button"
                              onClick={() => onJumpToLab(skill.relatedLab!)}
                              className="rounded border border-[var(--border-strong)] bg-white px-2 py-1 text-[11px] font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              实验
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onJumpToSkill(skill.id)}
                            className="inline-flex items-center gap-0.5 rounded bg-[var(--accent)] px-2 py-1 text-[11px] font-medium text-white hover:bg-[var(--accent-hover)]"
                          >
                            开练
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 当前已选定路线摘要与缺口交叉对照 */}
              <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] text-[var(--ink-muted)]">当前起点路线（已自动保存）</p>
                    <p className="mt-0.5 truncate font-semibold text-[var(--ink)]">
                      {currentRoute.label} · {currentRoute.persona}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToSkill(currentRoute.prioritySkills[0])}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[var(--accent)] px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-[var(--accent-hover)]"
                  >
                    从 {currentRoute.prioritySkills[0]} 开练
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {recommendedRoute && recommendedRoute.route.id !== selectedRoute && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-[11.5px] text-[var(--ink-secondary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Compass className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                      <span>
                        缺口对照：按你当前打分，
                        <strong className="text-[var(--ink)]">{recommendedRoute.route.label}</strong>{' '}
                        平均缺口最高（{recommendedRoute.avgGap.toFixed(1)} 分）
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onRouteChange(recommendedRoute.route.id)}
                      className="shrink-0 rounded border border-[var(--border-strong)] bg-white px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      改为{recommendedRoute.route.label}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 右侧 13 项滑块 */}
          <div className="space-y-2 lg:col-span-7">
            {SKILLS.map((s) => {
              const val = scores[s.id] ?? 5
              const target = s.targets[targetLevel]
              const gap = target - val
              const isTop = topGaps.some((g) => g.skill.id === s.id && g.gap > 0)
              const isRoutePriority = currentRouteTop3Set.has(s.id)
              return (
                <div
                  key={s.id}
                  className={`rounded-lg border px-4 py-3 transition-colors ${
                    isTop ? 'border-[var(--danger)]/35 bg-[var(--danger-soft)]/30' : 'border-[var(--border)] bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                      <span className="font-mono text-xs text-[var(--ink-muted)]">{s.id}</span>
                      <span className="text-[13.5px] font-medium text-[var(--ink)]">{s.title}</span>
                      {isRoutePriority && (
                        <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10.5px] font-medium text-[var(--accent)]">
                          {currentRoute.label}优先
                        </span>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2 text-xs tabular-nums">
                      <span className="text-[var(--ink-muted)]">目标 {target}</span>
                      <span className="w-7 text-right font-semibold text-[var(--ink)]">{val}</span>
                      <span
                        className={`w-12 rounded-full py-0.5 text-center text-[11px] font-medium ${
                          gap >= 4
                            ? 'bg-[var(--danger-soft)] text-[var(--danger)]'
                            : gap > 0
                              ? 'bg-[var(--warn-soft)] text-[var(--warn)]'
                              : 'bg-[var(--ok-soft)] text-[var(--ok)]'
                        }`}
                      >
                        {gap > 0 ? `-${gap}` : '达标'}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={val}
                      aria-label={`${s.title} 自评分`}
                      onChange={(e) => onScoreChange(s.id, Number(e.target.value))}
                      className="swiss-range"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
