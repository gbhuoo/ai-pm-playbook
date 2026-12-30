import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Activity,
  BookOpen,
  Compass,
  FileText,
  FlaskConical,
  Menu,
  MessageSquareCode,
  ShieldAlert,
  X,
} from 'lucide-react'
import type { NavId } from '../store/usePlaybookStore'

interface LayoutProps {
  activeNav: NavId
  onNavigate: (nav: NavId) => void
  onOpenCoach: () => void
  completedLabCount: number
  crisisPassed: boolean
  children: ReactNode
}

const NAV_ITEMS: { id: NavId; label: string; desc: string; icon: typeof Compass }[] = [
  { id: 'overview', label: '学习概览与视听', desc: '3D 动画与导读播客', icon: Compass },
  { id: 'assessment', label: '13 项雷达自诊', desc: '锁定 Top 3 短板与路线', icon: Activity },
  { id: 'labs', label: '四大交互微实验', desc: '铁三角 / RAG / MCP / Evals', icon: FlaskConical },
  { id: 'crisis', label: '幻觉危机演练', desc: '12% 飙升 4 幕分支剧本', icon: ShieldAlert },
  { id: 'playbook', label: '五件套剧本与冲刺', desc: '13 项能力、90天与面试', icon: BookOpen },
  { id: 'templates', label: '在线模板工作台', desc: '8 套表单导出与批改', icon: FileText },
]

export function Layout({
  activeNav,
  onNavigate,
  onOpenCoach,
  completedLabCount,
  crisisPassed,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSelect = (id: NavId) => {
    onNavigate(id)
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white text-[var(--ink)]">
      {/* 固定顶部极简导航栏 */}
      <header className="sticky top-0 z-30 h-14 border-b border-[var(--border)] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink-secondary)] hover:bg-[var(--surface)] lg:hidden"
              aria-label="展开导航菜单"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => handleSelect('overview')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--ink)] text-xs font-semibold text-white">
                AI
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-[var(--ink)]">
                AI 产品经理实战 Playbook
              </span>
            </button>
            <span className="hidden rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-secondary)] sm:inline-block">
              通用版 V1.1
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-4 text-xs text-[var(--ink-secondary)] md:flex">
              <span className="tabular-nums">
                微实验 <strong className="font-semibold text-[var(--ink)]">{completedLabCount}/4</strong>
              </span>
              <span className="h-3 w-px bg-[var(--border)]" />
              <span className="tabular-nums">
                危机演练{' '}
                <strong className={crisisPassed ? 'font-semibold text-[var(--ok)]' : 'font-semibold text-[var(--ink)]'}>
                  {crisisPassed ? '已通关' : '待挑战'}
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenCoach}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <MessageSquareCode className="h-3.5 w-3.5" />
              <span>AI 教练工作台</span>
            </button>
            <a
              href="https://github.com/gbhuoo/ai-pm-playbook"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub 开源仓库：gbhuoo/ai-pm-playbook"
              aria-label="访问 GitHub 开源仓库 gbhuoo/ai-pm-playbook"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-white px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 fill-current"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              <span className="hidden font-mono text-[11.5px] xl:inline">gbhuoo/ai-pm-playbook</span>
              <span className="hidden sm:inline xl:hidden">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1400px]">
        {/* 桌面端固定左侧清爽导航 */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] px-3 py-5 lg:block">
          <nav aria-label="主导航" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeNav === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`relative flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                    active
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--ink-secondary)] hover:bg-white/70 hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg border border-[var(--border)] bg-white shadow-[0_1px_2px_rgba(11,18,32,0.04)]"
                    />
                  )}
                  <Icon className="relative z-10 mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.8} />
                  <span className="relative z-10 flex flex-col">
                    <span className="text-[13.5px] font-medium leading-tight">{item.label}</span>
                    <span className="mt-0.5 text-[11.5px] leading-tight text-[var(--ink-muted)]">
                      {item.desc}
                    </span>
                  </span>
                </button>
              )
            })}
          </nav>

          <div className="mt-8 rounded-lg border border-[var(--border)] bg-white p-3.5">
            <p className="text-xs font-semibold text-[var(--ink)]">贯通沙盒案例（教学模拟）</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              全站实验与范例统一围绕虚构案例 <strong>ResolveFlow AI</strong>（B2B 客户支持智能分诊助手，相关数字均为教学模拟），帮你看透从立项到 Evals 上线的完整因果链。
            </p>
          </div>
        </aside>

        {/* 移动端抽屉导航 */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 top-14 z-20 bg-[#0b1220]/30 lg:hidden"
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                className="fixed bottom-0 left-0 top-14 z-30 w-68 border-r border-[var(--border)] bg-[var(--surface)] px-3 py-5 lg:hidden"
              >
                <nav aria-label="移动端导航" className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon
                    const active = activeNav === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item.id)}
                        className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          active
                            ? 'border border-[var(--border)] bg-white text-[var(--accent)]'
                            : 'text-[var(--ink-secondary)] hover:bg-white/70'
                        }`}
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.8} />
                        <span className="flex flex-col">
                          <span className="text-[13.5px] font-medium">{item.label}</span>
                          <span className="mt-0.5 text-[11.5px] text-[var(--ink-muted)]">{item.desc}</span>
                        </span>
                      </button>
                    )
                  })}
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* 主内容区 */}
        <main className="flex min-h-[calc(100vh-3.5rem)] min-w-0 flex-1 flex-col px-4 py-7 sm:px-8 lg:px-10 lg:py-9">
          <div className="mx-auto w-full max-w-5xl flex-1">{children}</div>
          <footer className="mx-auto mt-12 w-full max-w-5xl border-t border-[var(--border)] pt-5 text-xs leading-relaxed text-[var(--ink-muted)]">
            <p>
              <strong className="font-medium text-[var(--ink-secondary)]">教学模拟数据声明：</strong>
              本课程中 ResolveFlow AI 的所有业务数据、指标与金额（如 $6.50 人工单成本、答案正确率 54% → 96%、12% 幻觉率、$500 退款注入、大客 95% / 中小客户 62% 等）均为教学模拟数据，用于演示方法，不代表任何真实产品或行业基准。
            </p>
            <p className="mt-1.5 text-[11px]">
              AI 产品经理实战 Playbook · 通用版 V1.1（2026-12-30 专业度审校修订版）
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
