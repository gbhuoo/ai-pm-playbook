import type { LabId } from '../store/usePlaybookStore'
import type { DomainId } from './skills'

export type VideoId = 'ep01' | 'ep02' | 'ep03' | 'ep04' | 'ep05' | 'ep06'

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
  const externalBase = (import.meta.env.VITE_MEDIA_BASE as string | undefined)?.trim()
  if (externalBase) {
    return `${externalBase.replace(/\/$/, '')}/${filename}`
  }
  const base = import.meta.env.BASE_URL || './'
  const normalized = base.endsWith('/') ? base : `${base}/`
  return `${normalized}media/${filename}`
}

export const MICRO_VIDEOS: MicroVideo[] = [
  {
    id: 'ep01',
    ep: 'EP01',
    title: '为什么 88% 企业用 AI，只有 39% 见真效？',
    shortTitle: '价值悖论与成果飞轮',
    subtitle: '区分产出陷阱（Output）与业务成果（Outcomes），动手前先过四大风险护盾',
    duration: '0:33',
    file: 'value-paradox-explainer.mp4',
    poster: 'value-paradox-explainer-poster.webp',
    srt: 'value-paradox-explainer.srt',
    highlights: ['88% vs 39% 鸿沟', 'Outcomes 成果飞轮', '四大风险护盾'],
    domainId: 'd1',
    skillId: '1.1',
  },
  {
    id: 'ep02',
    ep: 'EP02',
    title: 'AI 性能铁三角与模型蒸馏：守住 $6.50 盈亏红线',
    shortTitle: '铁三角与模型蒸馏',
    subtitle: '拆解重试率与人审隐性成本，用 80/20 分层路由把单单成本压回健康甜点区',
    duration: '0:32',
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
    title: 'X 光看 RAG：旧文档如何诱发 401 幻觉？',
    shortTitle: 'RAG 元数据过滤',
    subtitle: '亲眼看清硬切分与过期文档污染，加上 status=active 过滤让忠实度飙升至 96%',
    duration: '0:32',
    file: 'rag-xray-explainer.mp4',
    poster: 'rag-xray-explainer-poster.webp',
    srt: 'rag-xray-explainer.srt',
    highlights: ['过期文档污染', '512 字硬切截断', '54% → 96% 忠实度'],
    labId: 'rag',
    domainId: 'd2',
    skillId: '2.2',
  },
  {
    id: 'ep04',
    ep: 'EP04',
    title: 'MCP 安全隔离：如何拦住一次 $500 提示词注入攻击',
    shortTitle: 'MCP 安全隔离',
    subtitle: '拆解裸连数据库风险、JSON-RPC 强校验网关、动作级 A0–A4 分级与审计闭环',
    duration: '0:33',
    file: 'mcp-security-explainer.mp4',
    poster: 'mcp-security-explainer-poster.webp',
    srt: 'mcp-security-explainer.srt',
    highlights: ['裸连风险警示', 'JSON-RPC 强校验', '退款锁死 A0 人审'],
    labId: 'mcp',
    domainId: 'd2',
    skillId: '2.3',
  },
  {
    id: 'ep05',
    ep: 'EP05',
    title: 'HITL 数据飞轮与偏见防线：别被总体均分骗了',
    shortTitle: '飞轮与偏见治理',
    subtitle: '揭开大客权重掩盖 SMB 崩盘的辛普森悖论，用双验证器与分层告警拉平 91%+',
    duration: '0:32',
    file: 'hitl-flywheel-explainer.mp4',
    poster: 'hitl-flywheel-explainer-poster.webp',
    srt: 'hitl-flywheel-explainer.srt',
    highlights: ['95% 掩盖 62%', 'HITL 黄金评测集', '双验证器切片告警'],
    labId: 'eval',
    domainId: 'd4',
    skillId: '4.1',
  },
  {
    id: 'ep06',
    ep: 'EP06',
    title: 'FDE 现场发现与可构建抽象：防止 AI 产品退化成外包',
    shortTitle: 'FDE 平台抽象',
    subtitle: '连续 3 家共性痛点才入平台底座，用共享内核 + 轻量配置实现规模化复利',
    duration: '0:32',
    file: 'fde-abstraction-explainer.mp4',
    poster: 'fde-abstraction-explainer-poster.webp',
    srt: 'fde-abstraction-explainer.srt',
    highlights: ['防定制泥潭', '3 客抽象棱镜', '边际成本趋近 0'],
    domainId: 'd5',
    skillId: '5.1',
  },
]

export function getVideoById(id: VideoId): MicroVideo {
  return MICRO_VIDEOS.find((v) => v.id === id) ?? MICRO_VIDEOS[0]
}
