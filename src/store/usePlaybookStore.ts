import { useCallback, useEffect, useState } from 'react'
import { SKILLS, type CoachId, type RouteId, type TargetLevel } from '../data/skills'

export type NavId = 'overview' | 'assessment' | 'labs' | 'crisis' | 'playbook' | 'templates'
export type LabId = 'iron' | 'rag' | 'mcp' | 'eval'

export interface ApiSettings {
  provider: 'gemini' | 'openai'
  apiKey: string
  baseUrl: string
  model: string
  rememberKey?: boolean
}

export interface PersistedState {
  targetLevel: TargetLevel
  scores: Record<string, number>
  selectedRoute: RouteId
  antiInflation: Record<string, boolean>
  completedLabs: Partial<Record<LabId, boolean>>
  crisisBestScore: number | null
  checkedSprint90: Record<string, boolean>
  checkedSprint12: Record<string, boolean>
  templateDrafts: Record<string, Record<string, string>>
  apiSettings: ApiSettings
}

const STORAGE_KEY = 'ai_pm_playbook_web_v1'
const SESSION_API_KEY_STORAGE = 'ai_pm_playbook_web_v1_session_api_key'
const LOCAL_API_KEY_STORAGE = 'ai_pm_playbook_web_v1_local_api_key'

const DEFAULT_SCORES: Record<string, number> = Object.fromEntries(
  SKILLS.map((s) => [s.id, s.domain === 'd1' ? 5 : s.domain === 'd2' ? 4 : s.domain === 'd3' ? 4 : s.domain === 'd4' ? 3 : 5]),
)

const DEFAULT_STATE: PersistedState = {
  targetLevel: 'ic',
  scores: DEFAULT_SCORES,
  selectedRoute: 'B',
  antiInflation: {},
  completedLabs: {},
  crisisBestScore: null,
  checkedSprint90: {},
  checkedSprint12: {},
  templateDrafts: {},
  apiSettings: {
    provider: 'gemini',
    apiKey: '',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gemini-2.5-flash',
    rememberKey: false,
  },
}

function persistApiKey(apiKey: string, rememberKey: boolean) {
  const trimmed = apiKey.trim()
  try {
    if (!trimmed) {
      sessionStorage.removeItem(SESSION_API_KEY_STORAGE)
      localStorage.removeItem(LOCAL_API_KEY_STORAGE)
      return
    }
    if (rememberKey) {
      localStorage.setItem(LOCAL_API_KEY_STORAGE, trimmed)
      sessionStorage.removeItem(SESSION_API_KEY_STORAGE)
    } else {
      sessionStorage.setItem(SESSION_API_KEY_STORAGE, trimmed)
      localStorage.removeItem(LOCAL_API_KEY_STORAGE)
    }
  } catch {
    // 忽略存储配额或隐私模式限制
  }
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as Partial<PersistedState>) : {}
    const parsedApi = parsed.apiSettings ?? ({} as Partial<ApiSettings>)

    let resolvedKey = ''
    let rememberKey = false

    const sessionKey = sessionStorage.getItem(SESSION_API_KEY_STORAGE)?.trim() ?? ''
    const localKey = localStorage.getItem(LOCAL_API_KEY_STORAGE)?.trim() ?? ''
    const legacyKey = parsedApi.apiKey?.trim() ?? ''

    if (localKey) {
      resolvedKey = localKey
      rememberKey = true
    } else if (sessionKey) {
      resolvedKey = sessionKey
      rememberKey = false
    } else if (legacyKey) {
      // 安全迁移：历史版本存入主 localStorage 的 Key 迁至当前标签页 sessionStorage，避免继续默认落盘
      resolvedKey = legacyKey
      rememberKey = false
    }

    return {
      ...DEFAULT_STATE,
      ...parsed,
      scores: { ...DEFAULT_SCORES, ...(parsed.scores ?? {}) },
      apiSettings: {
        ...DEFAULT_STATE.apiSettings,
        ...parsedApi,
        apiKey: resolvedKey,
        rememberKey,
      },
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function usePlaybookStore() {
  const [state, setState] = useState<PersistedState>(loadState)
  const [activeNav, setActiveNav] = useState<NavId>('overview')
  const [activeLab, setActiveLab] = useState<LabId>('iron')
  const [focusSkillId, setFocusSkillId] = useState<string | null>(null)
  const [coachOpen, setCoachOpen] = useState(false)
  const [activeCoachId, setActiveCoachId] = useState<CoachId>('cpo')
  const [coachContext, setCoachContext] = useState('')

  useEffect(() => {
    const rememberKey = Boolean(state.apiSettings.rememberKey) && Boolean(state.apiSettings.apiKey.trim())
    persistApiKey(state.apiSettings.apiKey, rememberKey)
    try {
      // 主进度快照绝不落盘明文 apiKey
      const safeState: PersistedState = {
        ...state,
        apiSettings: {
          ...state.apiSettings,
          apiKey: '',
          rememberKey,
        },
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeState))
    } catch {
      // 忽略配额限制
    }
  }, [state])

  const setScore = useCallback((skillId: string, val: number) => {
    setState((prev) => ({
      ...prev,
      scores: { ...prev.scores, [skillId]: Math.max(1, Math.min(10, val)) },
    }))
  }, [])

  const setTargetLevel = useCallback((targetLevel: TargetLevel) => {
    setState((prev) => ({ ...prev, targetLevel }))
  }, [])

  const setSelectedRoute = useCallback((selectedRoute: RouteId) => {
    setState((prev) => ({ ...prev, selectedRoute }))
  }, [])

  const toggleAntiInflation = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      antiInflation: { ...prev.antiInflation, [id]: !prev.antiInflation[id] },
    }))
  }, [])

  const markLabCompleted = useCallback((lab: LabId) => {
    setState((prev) =>
      prev.completedLabs[lab]
        ? prev
        : { ...prev, completedLabs: { ...prev.completedLabs, [lab]: true } },
    )
  }, [])

  const recordCrisisScore = useCallback((score: number) => {
    setState((prev) => ({
      ...prev,
      crisisBestScore: prev.crisisBestScore === null ? score : Math.max(prev.crisisBestScore, score),
    }))
  }, [])

  const toggleSprint90 = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      checkedSprint90: { ...prev.checkedSprint90, [id]: !prev.checkedSprint90[id] },
    }))
  }, [])

  const toggleSprint12 = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      checkedSprint12: { ...prev.checkedSprint12, [id]: !prev.checkedSprint12[id] },
    }))
  }, [])

  const setTemplateField = useCallback((templateId: string, key: string, value: string) => {
    setState((prev) => ({
      ...prev,
      templateDrafts: {
        ...prev.templateDrafts,
        [templateId]: {
          ...(prev.templateDrafts[templateId] ?? {}),
          [key]: value,
        },
      },
    }))
  }, [])

  const setApiSettings = useCallback((apiSettings: ApiSettings) => {
    const trimmedKey = apiSettings.apiKey.trim()
    const rememberKey = Boolean(apiSettings.rememberKey) && Boolean(trimmedKey)
    persistApiKey(trimmedKey, rememberKey)
    setState((prev) => ({
      ...prev,
      apiSettings: {
        ...apiSettings,
        apiKey: trimmedKey,
        rememberKey,
      },
    }))
  }, [])

  const openCoach = useCallback((coachId: CoachId, context = '') => {
    setActiveCoachId(coachId)
    setCoachContext(context)
    setCoachOpen(true)
  }, [])

  const jumpToLab = useCallback((lab: LabId) => {
    setActiveLab(lab)
    setActiveNav('labs')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const jumpToSkill = useCallback((skillId: string) => {
    setFocusSkillId(skillId)
    setActiveNav('playbook')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const navigate = useCallback((nav: NavId) => {
    setActiveNav(nav)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const resetAll = useCallback(() => {
    setState(DEFAULT_STATE)
  }, [])

  const topGaps = [...SKILLS]
    .map((s) => {
      const target = s.targets[state.targetLevel]
      const current = state.scores[s.id] ?? 5
      return { skill: s, target, current, gap: target - current }
    })
    .sort((a, b) => (b.gap !== a.gap ? b.gap - a.gap : b.target - a.target))
    .slice(0, 3)

  return {
    state,
    activeNav,
    activeLab,
    setActiveLab,
    focusSkillId,
    setFocusSkillId,
    coachOpen,
    setCoachOpen,
    activeCoachId,
    setActiveCoachId,
    coachContext,
    setCoachContext,
    topGaps,
    setScore,
    setTargetLevel,
    setSelectedRoute,
    toggleAntiInflation,
    markLabCompleted,
    recordCrisisScore,
    toggleSprint90,
    toggleSprint12,
    setTemplateField,
    setApiSettings,
    openCoach,
    jumpToLab,
    jumpToSkill,
    navigate,
    resetAll,
  }
}
