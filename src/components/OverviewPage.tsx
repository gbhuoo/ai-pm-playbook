import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Headphones,
  Play,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import type { LabId, NavId } from '../store/usePlaybookStore'
import type { SkillPlay } from '../data/skills'
import { MICRO_VIDEOS, resolveMediaUrl, type VideoId } from '../data/videos'

interface OverviewPageProps {
  onNavigate: (nav: NavId) => void
  onJumpToLab: (lab: LabId) => void
  onJumpToSkill: (id: string) => void
  topGaps: { skill: SkillPlay; target: number; current: number; gap: number }[]
  completedLabs: Partial<Record<LabId, boolean>>
  crisisBestScore: number | null
  sprintDone: number
  sprintTotal: number
}

export function OverviewPage({
  onNavigate,
  onJumpToLab,
  onJumpToSkill,
  topGaps,
  completedLabs,
  crisisBestScore,
  sprintDone,
  sprintTotal,
}: OverviewPageProps) {
  const [podcastSrc, setPodcastSrc] = useState<string | null>(null)
  const [activeVideoId, setActiveVideoId] = useState<VideoId>('ep01')
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({})

  const activeVideo = MICRO_VIDEOS.find((v) => v.id === activeVideoId) ?? MICRO_VIDEOS[0]

  useEffect(() => {
    let active = true
    const candidates = [
      resolveMediaUrl('playbook-podcast.m4a'),
      resolveMediaUrl('playbook-podcast.mp3'),
    ]
    ;(async () => {
      for (const url of candidates) {
        try {
          const res = await fetch(url, { method: 'HEAD' })
          const ct = res.headers.get('content-type') ?? ''
          if (res.ok && (ct.startsWith('audio') || ct.includes('octet-stream') || ct.includes('mp4'))) {
            if (active) setPodcastSrc(url)
            return
          }
        } catch {
          // 忽略探测失败
        }
      }
    })()
    return () => {
      active = false
    }
  }, [])

  const labCount = Object.values(completedLabs).filter(Boolean).length

  const handleJumpFromVideo = () => {
    if (activeVideo.labId) {
      onJumpToLab(activeVideo.labId)
    } else if (activeVideo.skillId) {
      onJumpToSkill(activeVideo.skillId)
    } else {
      onNavigate('playbook')
    }
  }

  return (
    <div className="space-y-10">
      {/* 极简科技白 Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-[var(--border)] pb-8"
      >
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-[2.5rem] sm:leading-[1.15]">
          别把 AI 产品经理学成名词百科，
          <br className="hidden sm:block" />
          在这里动手练出肌肉直觉。
        </h1>
        <p className="mt-4 max-w-[68ch] text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
          围绕通用 B2B 虚构沙盒案例 <strong>ResolveFlow AI</strong>（V1.1 修订版，业务数字均为教学模拟），通过「6 集 3D 原理微课 → 4 大交互微实验 → 教学危机模拟演练 → 13 项五件套剧本 → AI 教练批改」闭环，帮助你从功能交付思维转向概率性 AI 产品设计与评估实践。
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('assessment')}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Activity className="h-4 w-4" />
            <span>开始 10 分钟雷达自诊</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onJumpToLab('mcp')}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-white px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
          >
            <FlaskConical className="h-4 w-4 text-[var(--accent)]" />
            <span>直接体验 MCP 攻防实验</span>
          </button>
        </div>

        {/* 简洁四项学习进度条 */}
        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-[var(--border)] pt-6 sm:grid-cols-4">
          <div>
            <p className="text-xs text-[var(--ink-muted)]">Top 3 待攻克</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--ink)]">
              {topGaps[0]?.skill.id ?? '—'} 等 3 项
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--ink-muted)]">交互微实验通关</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--ink)]">
              {labCount} / 4
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--ink-muted)]">危机演练最高分</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--ink)]">
              {crisisBestScore !== null ? `${crisisBestScore} 分` : '未挑战'}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--ink-muted)]">冲刺任务完成</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--ink)]">
              {sprintDone} / {sprintTotal}
            </p>
          </div>
        </div>
      </motion.section>

      {/* 6 集 3D 原理微课剧场 + 双人中文播客 */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
              6 集 3D 原理微课剧场 · {activeVideo.ep} {activeVideo.shortTitle}
            </h2>
            <button
              type="button"
              onClick={handleJumpFromVideo}
              className="text-xs font-medium text-[var(--accent)] hover:underline"
            >
              {activeVideo.labId ? '看完去对应实验实战 →' : '看完打开对应五件套 →'}
            </button>
          </div>

          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            {!videoFailed[activeVideo.id] ? (
              <video
                key={activeVideo.id}
                controls
                playsInline
                preload="metadata"
                poster={resolveMediaUrl(activeVideo.poster)}
                onError={() =>
                  setVideoFailed((prev) => ({ ...prev, [activeVideo.id]: true }))
                }
                className="aspect-video w-full bg-white object-contain"
              >
                <source src={resolveMediaUrl(activeVideo.file)} type="video/mp4" />
              </video>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-3 px-6 text-center">
                <Play className="h-8 w-8 text-[var(--ink-muted)]" />
                <p className="text-sm text-[var(--ink-secondary)]">
                  暂未加载到 <code className="font-mono text-xs">{activeVideo.file}</code>，请稍后重试。
                </p>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-white px-4 py-3 text-xs text-[var(--ink-secondary)]">
              <span>{activeVideo.subtitle}</span>
              <span className="shrink-0 tabular-nums text-[var(--ink-muted)]">
                1080p 3D · {activeVideo.duration}
              </span>
            </div>
          </div>

          {/* 6 集紧凑剧集切换条 */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {MICRO_VIDEOS.map((vid) => {
              const active = vid.id === activeVideoId
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideoId(vid.id)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]/70'
                      : 'border-[var(--border)] bg-white hover:bg-[var(--surface)]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                    <span className={active ? 'font-semibold text-[var(--accent)]' : 'text-[var(--ink-muted)]'}>
                      {vid.ep}
                    </span>
                    <span className="text-[var(--ink-muted)]">{vid.duration}</span>
                  </div>
                  <p className="mt-1 truncate text-[12.5px] font-medium text-[var(--ink)]">
                    {vid.shortTitle}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* 右侧：导读播客 + 当前 Top 3 快捷入口 */}
        <div className="flex flex-col gap-6 lg:col-span-4">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center gap-2 text-[var(--ink)]">
              <Headphones className="h-4 w-4 text-[var(--accent)]" />
              <h3 className="text-[14.5px] font-semibold">双人中文导读播客</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              基于《AI 产品经理通用实战 Playbook V1.1》2026 数据更新精要生成的双人通勤音频导读（5:44，由 NotebookLM 语音合成）。
            </p>
            {podcastSrc ? (
              <audio controls preload="metadata" src={podcastSrc} className="mt-4 w-full" />
            ) : (
              <div className="mt-4 rounded-lg border border-dashed border-[var(--border-strong)] bg-white px-3.5 py-3 text-xs leading-relaxed text-[var(--ink-muted)]">
                正在检测导读音频 <code className="font-mono">playbook-podcast.m4a</code>，若离线预览请确认静态媒体路径已就绪。
              </div>
            )}
          </div>

          <div className="flex-1 rounded-xl border border-[var(--border)] bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[14.5px] font-semibold text-[var(--ink)]">当前 Top 3 优先短板</h3>
              <button
                type="button"
                onClick={() => onNavigate('assessment')}
                className="text-xs font-medium text-[var(--accent)] hover:underline"
              >
                重新自诊
              </button>
            </div>
            <ul className="mt-3 divide-y divide-[var(--border)]">
              {topGaps.map(({ skill, current, target, gap }) => (
                <li key={skill.id} className="py-2.5 first:pt-1 last:pb-0">
                  <button
                    type="button"
                    onClick={() => onJumpToSkill(skill.id)}
                    className="group flex w-full items-center justify-between gap-3 text-left"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                        {skill.id} {skill.title}
                      </p>
                      <p className="mt-0.5 text-xs tabular-nums text-[var(--ink-muted)]">
                        当前 {current} → 目标 {target}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums ${
                        gap >= 4
                          ? 'bg-[var(--danger-soft)] text-[var(--danger)]'
                          : gap > 0
                            ? 'bg-[var(--warn-soft)] text-[var(--warn)]'
                            : 'bg-[var(--ok-soft)] text-[var(--ok)]'
                      }`}
                    >
                      {gap > 0 ? `差 ${gap}` : '达标'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 四大微实验快速索引 */}
      <section className="space-y-4 border-t border-[var(--border)] pt-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
              先看懂，再亲手把它玩崩
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              4 个紧扣 ResolveFlow AI 的交互微实验（教学模拟数据），顶部均内嵌对应 3D 原理微课；外加 1 场 12% 幻觉率飙升教学危机演练。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('labs')}
            className="shrink-0 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            打开全部实验 →
          </button>
        </div>

        <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
          {[
            {
              id: 'iron' as LabId,
              title: 'Lab 1 · AI 性能铁三角与分层路由推演器（配套 EP02）',
              desc: '切换轻量 / 分层路由（80/20）/ 均衡 / 旗舰档位，拖动重试率、人工接管比例与日均单量，观察单单全成本何时击穿 $6.50 人工基准（教学模拟数据）。',
              done: Boolean(completedLabs.iron),
            },
            {
              id: 'rag' as LabId,
              title: 'Lab 2 · RAG 切分与元数据过滤 X 光透视仪（配套 EP03）',
              desc: '一键对比 4 档策略，亲眼看 2024 旧文档如何污染检索导致错答，加上状态过滤后答案正确率如何回到 96%（教学模拟数据）。',
              done: Boolean(completedLabs.rag),
            },
            {
              id: 'mcp' as LabId,
              title: 'Lab 3 · MCP 泳道权限配置与 $500 注入攻防（配套 EP04）',
              desc: '为工单 6 步分配职责泳道（含服务端鉴权接口）与 A0–A4 自主度（本课程教学刻度），发动 $500 提示词注入攻击检验纵深防线。',
              done: Boolean(completedLabs.mcp),
            },
            {
              id: 'eval' as LabId,
              title: 'Lab 4 · 5 次稳定性冒烟测试与偏见放大器（配套 EP05）',
              desc: '对比模糊 Prompt 漂移与双验证器收敛；拖动大客英文工单占比，体验样本失衡（代表性偏差）如何被均值掩盖，以及三阶段校准效果。',
              done: Boolean(completedLabs.eval),
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onJumpToLab(item.id)}
              className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--surface)]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[14.5px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {item.title}
                  </span>
                  {item.done && <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--ok)]" />}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.desc}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => onNavigate('crisis')}
            className="group flex w-full items-center justify-between gap-4 bg-[var(--surface)]/60 px-5 py-4 text-left transition-colors hover:bg-[var(--surface)]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[var(--danger)]" />
                <span className="text-[14.5px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                  危机模拟 · 灰度首周幻觉率飙升至 12%（4 幕教学演练）
                </span>
                {crisisBestScore !== null && (
                  <span className="rounded-full bg-[var(--ok-soft)] px-2 py-0.5 text-[11px] font-medium tabular-nums text-[var(--ok)]">
                    最佳 {crisisBestScore}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                在客户信任、工程协同与合规安全三条状态槽下做出关键决策，练出止血、透明通报与回归沉淀的事故响应习惯（教学模拟演练）。
              </p>
            </div>
            <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          </button>
        </div>
      </section>
    </div>
  )
}
