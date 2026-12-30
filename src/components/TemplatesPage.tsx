import { useState } from 'react'
import { Check, Copy, Download, MessageSquareCode } from 'lucide-react'
import { TEMPLATES } from '../data/templatesAndCoaches'
import type { CoachId } from '../data/skills'

interface TemplatesPageProps {
  drafts: Record<string, Record<string, string>>
  onFieldChange: (templateId: string, key: string, value: string) => void
  onOpenCoach: (coachId: CoachId, context: string) => void
}

export function TemplatesPage({ drafts, onFieldChange, onOpenCoach }: TemplatesPageProps) {
  const [activeId, setActiveId] = useState(TEMPLATES[0].id)
  const [copied, setCopied] = useState(false)

  const tpl = TEMPLATES.find((t) => t.id === activeId) ?? TEMPLATES[0]
  const curDraft = drafts[tpl.id] ?? {}

  const buildMarkdown = () => {
    const lines = [`# ${tpl.title}`, `> ${tpl.subtitle}`, '']
    for (const f of tpl.fields) {
      lines.push(`## ${f.label}`)
      lines.push((curDraft[f.key] ?? '').trim() || '_（待填写）_')
      lines.push('')
    }
    return lines.join('\n')
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(buildMarkdown())
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleDownload = () => {
    const blob = new Blob([buildMarkdown()], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${tpl.id}-${tpl.title.replace(/\s+/g, '-')}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[var(--border)] pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
          8 套在线可填模板工作台
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          所有草稿自动保存在本机浏览器，填完可一键导出 Markdown，或直接带上下文召唤 AI 教练批改。模板结构与 A0–A4 / R0–R4 刻度为本课程教学框架（非行业标准）；提交给 AI 前请删除客户隐私、密钥与公司机密，并遵守所在组织的 AI 使用政策。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 左侧模板列表 */}
        <div className="space-y-1.5 lg:col-span-4">
          {TEMPLATES.map((t, i) => {
            const active = t.id === activeId
            const filledCount = t.fields.filter((f) => Boolean(drafts[t.id]?.[f.key]?.trim())).length
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveId(t.id)}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/60'
                    : 'border-[var(--border)] bg-white hover:bg-[var(--surface)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[var(--ink-muted)]">T{i + 1}</span>
                  <span className="tabular-nums text-[var(--ink-muted)]">
                    {filledCount}/{t.fields.length} 已填
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] font-semibold text-[var(--ink)]">{t.title}</p>
              </button>
            )
          })}
        </div>

        {/* 右侧表单编辑 */}
        <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
            <div>
              <h2 className="text-lg font-semibold text-[var(--ink)]">{tpl.title}</h2>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">{tpl.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-white px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[var(--ok)]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? '已复制 MD' : '复制 MD'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-white px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
              >
                <Download className="h-3.5 w-3.5" />
                导出 .md
              </button>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {tpl.fields.map((f) => (
              <div key={f.key}>
                <label
                  htmlFor={`${tpl.id}-${f.key}`}
                  className="mb-1.5 block text-xs font-semibold text-[var(--ink)]"
                >
                  {f.label}
                </label>
                {f.multiline ? (
                  <textarea
                    id={`${tpl.id}-${f.key}`}
                    rows={4}
                    value={curDraft[f.key] ?? ''}
                    onChange={(e) => onFieldChange(tpl.id, f.key, e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 py-2 text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
                  />
                ) : (
                  <input
                    id={`${tpl.id}-${f.key}`}
                    type="text"
                    value={curDraft[f.key] ?? ''}
                    onChange={(e) => onFieldChange(tpl.id, f.key, e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end border-t border-[var(--border)] pt-4">
            <button
              type="button"
              onClick={() => onOpenCoach(tpl.coachId, `以下是我刚填写的《${tpl.title}》，请按你的专业角色严格批改：\n\n${buildMarkdown()}`)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <MessageSquareCode className="h-3.5 w-3.5" />
              带上下文召唤对应 AI 教练批改
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
