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

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (open) {
      setDraft(settings)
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(draft)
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
          密钥仅保存在你的浏览器本地 <code className="font-mono">localStorage</code>，请求直发你选择的官方接口，不经过任何第三方服务器。不填也可一键复制提示词到任意对话工具。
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
              <option value="gemini">Google Gemini API</option>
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
              onChange={(e) => setDraft((p) => ({ ...p, apiKey: e.target.value }))}
              placeholder="留空则保持免配置复制模式"
              className="w-full rounded-md border border-[var(--border-strong)] px-3 py-2 font-mono text-xs"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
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
      </form>
    </dialog>
  )
}
