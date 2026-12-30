import { useEffect, useRef, useState } from 'react'
import type { ApiSettings } from '../store/usePlaybookStore'

interface ApiKeyDialogProps {
  open: boolean
  settings: ApiSettings
  onClose: () => void
  onSave: (next: ApiSettings) => void
}

export function ApiKeyDialog({ open, settings, onClose, onSave }: ApiKeyDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const [draft, setDraft] = useState<ApiSettings>(settings)
  const [clearedNotice, setClearedNotice] = useState(false)

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (open) {
      setDraft({ ...settings, rememberKey: Boolean(settings.rememberKey) })
      setClearedNotice(false)
      if (!dlg.open) dlg.showModal()
    } else if (dlg.open) {
      dlg.close()
    }
  }, [open, settings])

  const handleClose = () => {
    const dlg = ref.current
    if (dlg) {
      dlg.returnValue = ''
    }
    onClose()
  }

  const handleClearKey = () => {
    const next: ApiSettings = {
      ...draft,
      apiKey: '',
      rememberKey: false,
    }
    setDraft(next)
    onSave(next)
    setClearedNotice(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = draft.apiKey.trim()
    onSave({
      ...draft,
      apiKey: trimmed,
      rememberKey: Boolean(draft.rememberKey) && Boolean(trimmed),
    })
    onClose()
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="api-dialog-title"
      onClose={handleClose}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-[var(--border)] bg-white p-0 text-[var(--ink)] shadow-[0_18px_48px_rgba(11,18,32,0.18)]"
    >
      <form onSubmit={handleSubmit} className="p-6">
        <h1 id="api-dialog-title" className="text-base font-semibold text-[var(--ink)]">
          配置本地 AI 教练 API（BYOK 可选）
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
          AI 教练的 BYOK 模式由你的浏览器直接调用你所选择的模型服务商接口，本站不设后端，不会收到你的 Key 或草稿。请注意：① 你提交的草稿会发送给该模型服务商，请勿粘贴客户隐私、密钥或公司机密；② 如果你在「OpenAI 兼容」模式中填写了第三方 Base URL，该中转服务会看到你的 Key 和内容；③ 默认只在当前标签页会话中保存 Key（关闭标签页即清除），勾选「在本机记住」后才会写入浏览器本地存储，可随时一键清除。
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-muted)]">
          建议使用设了额度上限、可随时吊销的专用 Key；不填也可使用免配置一键复制模式。
        </p>

        <div className="mt-4 space-y-3.5 text-xs">
          <div>
            <label htmlFor="api-provider" className="mb-1 block font-medium text-[var(--ink)]">接口类型</label>
            <select
              id="api-provider"
              value={draft.provider}
              onChange={(e) => {
                const provider = e.target.value as 'gemini' | 'openai'
                setDraft((p) => ({
                  ...p,
                  provider,
                  model: provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini',
                }))
              }}
              className="w-full rounded-md border border-[var(--border-strong)] bg-white px-3 py-2 text-xs"
            >
              <option value="gemini">Google Gemini API（通过 x-goog-api-key 请求头直连）</option>
              <option value="openai">OpenAI 兼容接口（Chat Completions）</option>
            </select>
          </div>

          {draft.provider === 'openai' && (
            <div>
              <label htmlFor="api-base" className="mb-1 block font-medium text-[var(--ink)]">Base URL</label>
              <input
                id="api-base"
                type="url"
                value={draft.baseUrl}
                onChange={(e) => setDraft((p) => ({ ...p, baseUrl: e.target.value }))}
                placeholder="https://api.openai.com/v1"
                className="w-full rounded-md border border-[var(--border-strong)] px-3 py-2 font-mono text-xs"
              />
              <p className="mt-1 text-[11px] leading-relaxed text-[var(--warn)]">
                提示：若填写第三方中转 Base URL，该中转服务会看到你的 Key 和提交的全部内容。
              </p>
            </div>
          )}

          <div>
            <label htmlFor="api-model" className="mb-1 block font-medium text-[var(--ink)]">模型名称</label>
            <input
              id="api-model"
              type="text"
              value={draft.model}
              onChange={(e) => setDraft((p) => ({ ...p, model: e.target.value }))}
              className="w-full rounded-md border border-[var(--border-strong)] px-3 py-2 font-mono text-xs"
            />
          </div>

          <div>
            <label htmlFor="api-key" className="mb-1 block font-medium text-[var(--ink)]">API Key</label>
            <input
              id="api-key"
              type="password"
              autoFocus
              value={draft.apiKey}
              onChange={(e) => {
                setClearedNotice(false)
                setDraft((p) => ({ ...p, apiKey: e.target.value }))
              }}
              placeholder="留空则保持免配置复制模式"
              className="w-full rounded-md border border-[var(--border-strong)] px-3 py-2 font-mono text-xs"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-xs">
            <input
              type="checkbox"
              checked={Boolean(draft.rememberKey)}
              onChange={(e) => setDraft((p) => ({ ...p, rememberKey: e.target.checked }))}
              className="mt-0.5 h-3.5 w-3.5 rounded border-[var(--border-strong)] accent-[var(--accent)]"
            />
            <span className="leading-relaxed text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink)]">在本机记住 Key</strong>（写入浏览器 <code className="font-mono">localStorage</code>）。默认不勾选，仅保存在当前标签页会话（<code className="font-mono">sessionStorage</code>），关闭标签页即清除；共用电脑请勿勾选。
            </span>
          </label>

          {clearedNotice && (
            <p className="rounded-md border border-[var(--ok)]/30 bg-[var(--ok-soft)] px-3 py-2 text-[11.5px] text-[var(--ok)]">
              已同步清除当前标签页会话与本机浏览器存储中的 API Key。
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleClearKey}
            disabled={!draft.apiKey.trim() && !settings.apiKey.trim()}
            className="rounded-md border border-[var(--danger)]/35 bg-white px-3 py-1.5 text-xs font-medium text-[var(--danger)] hover:bg-[var(--danger-soft)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            清除 Key
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
            >
              取消
            </button>
            <button
              type="submit"
              className="rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
            >
              保存配置
            </button>
          </div>
        </div>
      </form>
    </dialog>
  )
}
