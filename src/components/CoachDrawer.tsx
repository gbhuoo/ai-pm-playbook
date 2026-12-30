import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy, KeyRound, Loader2, Send, X } from 'lucide-react'
import { COACHES } from '../data/templatesAndCoaches'
import type { CoachId } from '../data/skills'
import type { ApiSettings } from '../store/usePlaybookStore'
import { ApiKeyDialog } from './ApiKeyDialog'

interface CoachDrawerProps {
  open: boolean
  coachId: CoachId
  contextText: string
  apiSettings: ApiSettings
  onClose: () => void
  onSelectCoach: (id: CoachId) => void
  onUpdateContext: (txt: string) => void
  onSaveApi: (next: ApiSettings) => void
}

interface ChatMsg {
  role: 'user' | 'assistant'
  content: string
}

export function CoachDrawer({
  open,
  coachId,
  contextText,
  apiSettings,
  onClose,
  onSelectCoach,
  onUpdateContext,
  onSaveApi,
}: CoachDrawerProps) {
  const coach = COACHES.find((c) => c.id === coachId) ?? COACHES[0]
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [keyDialogOpen, setKeyDialogOpen] = useState(false)

  useEffect(() => {
    setMessages([])
    setError('')
  }, [coachId])

  const copyPromptBundle = async () => {
    const bundle = `【系统角色指令】\n${coach.systemPrompt}\n\n【我的提交材料】\n${contextText || '（请在这里粘贴你的草稿）'}`
    await navigator.clipboard.writeText(bundle)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const sendToModel = async () => {
    const trimmed = contextText.trim()
    if (!trimmed) return
    if (!apiSettings.apiKey.trim()) {
      setKeyDialogOpen(true)
      return
    }
    const nextHistory: ChatMsg[] = [...messages, { role: 'user', content: trimmed }]
    setMessages(nextHistory)
    onUpdateContext('')
    setLoading(true)
    setError('')

    try {
      let reply = ''
      if (apiSettings.provider === 'gemini') {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          apiSettings.model || 'gemini-2.5-flash',
        )}:generateContent`
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiSettings.apiKey.trim(),
          },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: coach.systemPrompt }] },
            contents: nextHistory.map((m) => ({
              role: m.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: m.content }],
            })),
          }),
        })
        if (!res.ok) throw new Error(`接口返回异常 (${res.status})`)
        const data = await res.json()
        reply = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '未收到回复内容。'
      } else {
        const base = (apiSettings.baseUrl || 'https://api.openai.com/v1').replace(/\/$/, '')
        const res = await fetch(`${base}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiSettings.apiKey.trim()}`,
          },
          body: JSON.stringify({
            model: apiSettings.model || 'gpt-4o-mini',
            messages: [
              { role: 'system', content: coach.systemPrompt },
              ...nextHistory.map((m) => ({ role: m.role, content: m.content })),
            ],
          }),
        })
        if (!res.ok) throw new Error(`接口返回异常 (${res.status})`)
        const data = await res.json()
        reply = data.choices?.[0]?.message?.content ?? '未收到回复内容。'
      }
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch (e) {
      setError(e instanceof Error ? e.message : '调用失败，请检查密钥与网络。')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-[#0b1220]/25"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-lg flex-col border-l border-[var(--border)] bg-white shadow-[0_12px_40px_rgba(11,18,32,0.14)]"
            >
              {/* 顶部栏 */}
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
                <div>
                  <h2 className="text-[15px] font-semibold text-[var(--ink)]">AI Product Coach 工作台</h2>
                  <p className="text-[11.5px] text-[var(--ink-muted)]">
                    {apiSettings.apiKey
                      ? `已启用 BYOK 直连（${apiSettings.model} · ${apiSettings.rememberKey ? '本机记住' : '仅本页会话'}）`
                      : '免配置一键复制模式 · 可选填 Key 直聊'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setKeyDialogOpen(true)}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border)] px-2 text-[11px] font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface)]"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    API
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="关闭 AI 教练面板"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink-secondary)] hover:bg-[var(--surface)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* 6 位教练切换 */}
              <div className="flex flex-wrap gap-1.5 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                {COACHES.map((c) => {
                  const active = c.id === coach.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectCoach(c.id)}
                      className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                          : 'border-[var(--border)] bg-white text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {c.name}
                    </button>
                  )
                })}
              </div>

              {/* 对话 / 角色指令区 */}
              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 text-xs">
                  <p className="font-semibold text-[var(--ink)]">{coach.name} · {coach.role}</p>
                  <p className="mt-1 text-[var(--ink-secondary)]">专长：{coach.focus}</p>
                  <p className="mt-2 leading-relaxed text-[var(--ink)]">{coach.starter}</p>
                </div>

                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'ml-8 border-[var(--accent)]/25 bg-[var(--accent-soft)]/60 text-[var(--ink)]'
                        : 'mr-4 border-[var(--border)] bg-white text-[var(--ink)]'
                    }`}
                  >
                    {m.content}
                  </div>
                ))}

                {loading && (
                  <div className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> 教练正在逐条审查中…
                  </div>
                )}

                {error && (
                  <div className="rounded-md border border-[var(--danger)]/35 bg-[var(--danger-soft)] px-3 py-2 text-xs text-[var(--danger)]">
                    {error}
                  </div>
                )}
              </div>

              {/* 输入与动作区 */}
              <div className="border-t border-[var(--border)] bg-white p-4">
                <textarea
                  rows={4}
                  value={contextText}
                  onChange={(e) => onUpdateContext(e.target.value)}
                  placeholder="粘贴你的提案、任务契约、RAG 策略或回答草稿……"
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 py-2 text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
                />
                <p className="mt-2 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                  隐私与核验提醒：提交内容会发往所选模型服务商（第三方中转可见），请勿粘贴客户隐私、密钥或公司机密；AI 批改可能出错，请自行核实。
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={copyPromptBundle}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[var(--ok)]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? '已复制完整提示词' : '一键复制给任意 AI'}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={sendToModel}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {apiSettings.apiKey ? '直接发送批改' : '填 API 直聊'}
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <ApiKeyDialog
        open={keyDialogOpen}
        settings={apiSettings}
        onClose={() => setKeyDialogOpen(false)}
        onSave={onSaveApi}
      />
    </>
  )
}
