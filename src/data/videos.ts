import type { LabId } from '../store/usePlaybookStore'
import type { DomainId } from './skills'

export type VideoId = 'ep01' | 'ep02' | 'ep03' | 'ep04' | 'ep05' | 'ep06'

export const MEDIA_VERSION = '1.1.1'

export interface MicroVideo {
  id: VideoId
  ep: string
  title: string
  shortTitle: string
  subtitle: string
  duration: string
  file: string
  poster: string
  srt: string
  highlights: string[]
  labId?: LabId
  domainId?: DomainId
  skillId?: string
}

export function resolveMediaUrl(filename: string): string {
  const sep = filename.includes('?') ? '&' : '?'
  const versioned = `${filename}${sep}v=${MEDIA_VERSION}`
  const externalBase = (import.meta.env.VITE_MEDIA_BASE as string | undefined)?.trim()
  if (externalBase) {
    return `${externalBase.replace(/\/$/, '')}/${versioned}`
  }
  const base = import.meta.env.BASE_URL || './'
  const normalized = base.endsWith('/') ? base : `${base}/`
  return `${normalized}media/${versioned}`
}

export const MICRO_VIDEOS: MicroVideo[] = [
  {
    id: 'ep01',
    ep: 'EP01',
    title: '89% 组织在用 AI，为何仅 37% 见到利润影响？',
    shortTitle: '价值悖论与成果飞轮',
    subtitle: 'McKinsey 2026 调研：89% 常态用 AI、80% 个人提效，仅 37% 见 EBIT 正向影响（高绩效者连续两年停在 6%）',
    duration: '0:53',
    file: 'value-paradox-explainer.mp4',
    poster: 'value-paradox-explainer-poster.webp',
    srt: 'value-paradox-explainer.srt',
    highlights: ['个人提效 vs 企业利润', 'Outcomes 成果飞轮', '四大风险护盾'],
    domainId: 'd1',
    skillId: '1.1',
  },
  {
    id: 'ep02',
    ep: 'EP02',
    title: 'AI 性能铁三角与分层路由：守住 $6.50 盈亏红线',
    shortTitle: '铁三角与分层路由',
    subtitle: '拆解重试率与人审隐性成本，用 80/20 分层路由（小模型可用蒸馏获取）单单降本 $4.10（ResolveFlow AI 教学模拟）',
    duration: '0:48',
    file: 'iron-triangle-explainer.mp4',
    poster: 'iron-triangle-explainer-poster.webp',
    srt: 'iron-triangle-explainer.srt',
    highlights: ['隐性重试成本', '$6.50 人工基准线', '80/20 分层路由'],
    labId: 'iron',
    domainId: 'd2',
    skillId: '2.1',
  },
  {
    id: 'ep03',
    ep: 'EP03',
    title: 'X 光看 RAG：旧文档如何诱发 401 错答？',
    shortTitle: 'RAG 检索治理',
    subtitle: '看清硬切分与旧文档检索污染：入库语义分块 + 查询 status=active 过滤让答案正确率升至 96%（ResolveFlow AI 教学模拟）',
    duration: '0:45',
    file: 'rag-xray-explainer.mp4',
    poster: 'rag-xray-explainer-poster.webp',
    srt: 'rag-xray-explainer.srt',
    highlights: ['过期文档检索污染', '语义分块 + 预过滤', '54% → 96% 答案正确率'],
    labId: 'rag',
    domainId: 'd2',
    skillId: '2.2',
  },
  {
    id: 'ep04',
    ep: 'EP04',
    title: 'MCP 工具权限与纵深防御：如何拦住一次 $500 提示词注入',
    shortTitle: 'MCP 权限与纵深防御',
    subtitle: 'MCP 仅是连接协议、inputSchema 不防注入：拆解服务端 tenant_id 隔离、A0–A4 课程刻度分级与实现方审计（ResolveFlow AI 教学模拟）',
    duration: '0:49',
    file: 'mcp-security-explainer.mp4',
    poster: 'mcp-security-explainer-poster.webp',
    srt: 'mcp-security-explainer.srt',
    highlights: ['MCP 仅连工具不防注入', '服务端 tenant_id 隔离', '退款锁死 A0 人审（课程刻度）'],
    labId: 'mcp',
    domainId: 'd2',
    skillId: '2.3',
  },
  {
    id: 'ep05',
    ep: 'EP05',
    title: 'HITL 数据飞轮与偏见防线：别被总体均分骗了',
    shortTitle: '飞轮与偏见治理',
    subtitle: '揭开大客 95% 掩盖 SMB 62% 的均值掩盖盲区（总体约 88%），用双验证器与分层告警拉平至 91%+（ResolveFlow AI 教学模拟）',
    duration: '0:45',
    file: 'hitl-flywheel-explainer.mp4',
    poster: 'hitl-flywheel-explainer-poster.webp',
    srt: 'hitl-flywheel-explainer.srt',
    highlights: ['均值掩盖（95% vs 62%）', 'HITL 分层金标集', '双验证器切片告警'],
    labId: 'eval',
    domainId: 'd4',
    skillId: '4.1',
  },
  {
    id: 'ep06',
    ep: 'EP06',
    title: 'FDE 现场发现与可构建抽象：防止 AI 产品退化成外包',
    shortTitle: 'FDE 平台抽象',
    subtitle: '≥3 家验证共性再入平台底座（课程经验法则），用共享内核 + 轻量配置持续压缩定制成本（ResolveFlow AI 教学模拟）',
    duration: '0:47',
    file: 'fde-abstraction-explainer.mp4',
    poster: 'fde-abstraction-explainer-poster.webp',
    srt: 'fde-abstraction-explainer.srt',
    highlights: ['防定制外包泥潭', '≥3 家共性抽象法则', '边际成本持续下降'],
    domainId: 'd5',
    skillId: '5.1',
  },
]

export function getVideoById(id: VideoId): MicroVideo {
  return MICRO_VIDEOS.find((v) => v.id === id) ?? MICRO_VIDEOS[0]
}
