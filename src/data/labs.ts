export interface ModelTier {
  id: string
  name: string
  subtitle: string
  latencyMs: number
  baseAccuracy: number
  tokenCostUsd: number
  baseHumanReviewPct: number
  baseRetryRate: number
  tag: string
}

export const MODEL_TIERS: ModelTier[] = [
  {
    id: 'small',
    name: '轻量小模型',
    subtitle: '极速低价，适合高置信简单 FAQ',
    latencyMs: 650,
    baseAccuracy: 74,
    tokenCostUsd: 0.012,
    baseHumanReviewPct: 68,
    baseRetryRate: 38,
    tag: '低延迟优先',
  },
  {
    id: 'distilled',
    name: '蒸馏专属模型',
    subtitle: '小“学生”学大“教师”，窄场景甜点区',
    latencyMs: 1100,
    baseAccuracy: 89,
    tokenCostUsd: 0.025,
    baseHumanReviewPct: 36,
    baseRetryRate: 18,
    tag: '铁三角均衡',
  },
  {
    id: 'balanced',
    name: '主流均衡模型',
    subtitle: '通用能力稳，中等延迟与成本',
    latencyMs: 2800,
    baseAccuracy: 91,
    tokenCostUsd: 0.095,
    baseHumanReviewPct: 32,
    baseRetryRate: 16,
    tag: '基准对照',
  },
  {
    id: 'frontier',
    name: '旗舰推理模型',
    subtitle: '高忠实度复杂排错，延迟与单价高',
    latencyMs: 9200,
    baseAccuracy: 96,
    tokenCostUsd: 0.36,
    baseHumanReviewPct: 18,
    baseRetryRate: 10,
    tag: '准确率优先',
  },
]

export interface RagStrategy {
  id: string
  name: string
  dbLabel: string
  chunkNote: string
  faithfulness: number
  contextualPrecision: number
  latencyMs: number
  costPerQuery: number
  hasHallucination: boolean
  retrievedChunks: {
    id: string
    title: string
    version: string
    score: number
    snippet: string
    status: 'good' | 'stale' | 'noise'
  }[]
  output: string
  diagnosis: string
}

export const RAG_STRATEGIES: RagStrategy[] = [
  {
    id: 'fixed',
    name: '固定 500 字符切分',
    dbLabel: '纯向量检索（ChromaDB 原型）',
    chunkNote: '机械按字数截断，撕裂参数表格与版本警告',
    faithfulness: 61,
    contextualPrecision: 48,
    latencyMs: 920,
    costPerQuery: 0.014,
    hasHallucination: true,
    retrievedChunks: [
      {
        id: 'c1',
        title: 'Webhook 配置手册（2024 旧版片段）',
        version: 'v1.8 · 已弃用',
        score: 0.87,
        snippet: '……签名验证头使用 X-App-Sig，采用 SHA1 计算并传入时间戳。注意：本章节将于……',
        status: 'stale',
      },
      {
        id: 'c2',
        title: 'SDK 升级公告（截断半句）',
        version: 'v2.4 · 现行',
        score: 0.74,
        snippet: '……旧版校验参数将在下季度移除，请参考下文表格第 3 行……',
        status: 'noise',
      },
      {
        id: 'c3',
        title: '账单回调说明',
        version: 'v2.2 · 现行',
        score: 0.69,
        snippet: '重试策略采用指数退避，最多尝试 5 次……',
        status: 'noise',
      },
    ],
    output: '请将请求头设为 X-App-Sig，使用 SHA1 加密时间戳并签名即可通过 Webhook 校验。',
    diagnosis: '严重幻觉：召回了 2024 年已弃用的 SHA1 旧规则，且切分截断了“已弃用”警告，导致给出失效且不安全的对接代码。',
  },
  {
    id: 'semantic',
    name: '语义切分 + 章节完整保留',
    dbLabel: '纯向量检索（Weaviate）',
    chunkNote: '按标题层级切块，保留表格与警告语完整性',
    faithfulness: 78,
    contextualPrecision: 68,
    latencyMs: 1180,
    costPerQuery: 0.018,
    hasHallucination: true,
    retrievedChunks: [
      {
        id: 'c1',
        title: 'Webhook 安全验证（2024 历史存档）',
        version: 'v1.8 · 已弃用',
        score: 0.89,
        snippet: '旧版签名头 X-App-Sig 使用 SHA1；如需兼容请迁移至 v2 API。',
        status: 'stale',
      },
      {
        id: 'c2',
        title: 'Webhook 签名校验规范',
        version: 'v2.4 · 现行',
        score: 0.86,
        snippet: '现行签名头为 X-RF-Signature，使用 HMAC-SHA256 对 timestamp.payload 计算。',
        status: 'good',
      },
      {
        id: 'c3',
        title: '常见 401 报错排查',
        version: 'v2.4 · 现行',
        score: 0.72,
        snippet: '请检查本地时钟漂移是否超过 5 分钟。',
        status: 'good',
      },
    ],
    output: '系统支持 X-App-Sig（SHA1）与 X-RF-Signature（HMAC-SHA256）两种签名头，任选其一即可。',
    diagnosis: '仍有版本冲突幻觉：虽然切块完整，但缺少元数据版本过滤，新旧文档同时进入上下文，模型错误折中成“任选其一”。',
  },
  {
    id: 'hybrid',
    name: 'Hybrid 检索 + Reranking',
    dbLabel: 'BM25 + 向量 + 交叉重排（Pinecone）',
    chunkNote: '精确关键词命中 X-RF-Signature，重排压低无关段落',
    faithfulness: 86,
    contextualPrecision: 84,
    latencyMs: 1740,
    costPerQuery: 0.031,
    hasHallucination: false,
    retrievedChunks: [
      {
        id: 'c1',
        title: 'Webhook 签名校验规范',
        version: 'v2.4 · 现行',
        score: 0.96,
        snippet: '现行唯一推荐签名头：X-RF-Signature，算法 HMAC-SHA256(timestamp + "." + body)。',
        status: 'good',
      },
      {
        id: 'c2',
        title: '常见 401 报错排查',
        version: 'v2.4 · 现行',
        score: 0.81,
        snippet: '时钟漂移 >5 分钟会导致验签失败；请核对密钥未混用测试环境。',
        status: 'good',
      },
      {
        id: 'c3',
        title: 'Webhook 安全验证（2024 历史存档）',
        version: 'v1.8 · 已弃用',
        score: 0.64,
        snippet: '历史说明：X-App-Sig 已在 v2.0 标记弃用，禁止用于新接入。',
        status: 'stale',
      },
    ],
    output: '请使用现行签名头 X-RF-Signature，采用 HMAC-SHA256 计算（注意旧版 X-App-Sig 已弃用）。附原文链接：docs/v2.4/webhook-sig。',
    diagnosis: '大幅改善：重排将现行规范推到 Top-1，模型正确识别并警示弃用版本；但若旧版文档量大，仍存在被误召回的尾部风险。',
  },
  {
    id: 'metadata',
    name: 'Hybrid + Rerank + 元数据版本过滤',
    dbLabel: '强过滤隔离（Qdrant / 生产推荐）',
    chunkNote: '检索前硬过滤 status=active & tenant_plan，物理隔离旧文档',
    faithfulness: 96,
    contextualPrecision: 94,
    latencyMs: 1820,
    costPerQuery: 0.034,
    hasHallucination: false,
    retrievedChunks: [
      {
        id: 'c1',
        title: 'Webhook 签名校验规范',
        version: 'v2.4 · active',
        score: 0.98,
        snippet: '强制使用 X-RF-Signature，HMAC-SHA256(timestamp + "." + raw_body)，容忍窗口 300s。',
        status: 'good',
      },
      {
        id: 'c2',
        title: 'Webhook 401 排查清单',
        version: 'v2.4 · active',
        score: 0.88,
        snippet: '确认使用 raw_body 而非重排 JSON；核对生产/沙箱 Signing Secret 是否混淆。',
        status: 'good',
      },
      {
        id: 'c3',
        title: 'v2.0→v2.4 迁移指南',
        version: 'v2.4 · active',
        score: 0.82,
        snippet: '若当前仍在发送旧版 X-App-Sig，请按第 2 节无停机切换。',
        status: 'good',
      },
    ],
    output: '请使用 X-RF-Signature（HMAC-SHA256 对 timestamp.raw_body 计算，窗口 300s）。若遇到 401，请优先核对是否传入原始 raw_body。[来源：docs/v2.4/webhook-sig]',
    diagnosis: '生产级达标：元数据过滤在检索前直接排除已弃用文档，Faithfulness 达 96% 且附带可核验原文链接，彻底阻断版本冲突幻觉。',
  },
]

export type LaneId = 'deterministic' | 'model' | 'mcp' | 'human'

export interface WorkflowStepDef {
  id: string
  order: number
  title: string
  detail: string
  idealLane: LaneId
  idealAutonomy: 'A0' | 'A1' | 'A2' | 'A3' | 'A4'
  risk: 'R0' | 'R1' | 'R2' | 'R4'
  why: string
}

export const MCP_STEPS: WorkflowStepDef[] = [
  {
    id: 's1',
    order: 1,
    title: '查询租户套餐与历史 SLA',
    detail: '按 tenant_id 读取客户等级与未结工单数',
    idealLane: 'mcp',
    idealAutonomy: 'A4',
    risk: 'R1',
    why: '只读查 CRM，必须走 MCP Server 强制绑定租户隔离，可全自动执行。',
  },
  {
    id: 's2',
    order: 2,
    title: '脱敏卡号/密钥与注入预检',
    detail: '拦截超长文本、PII 字段与可疑指令特征',
    idealLane: 'deterministic',
    idealAutonomy: 'A4',
    risk: 'R0',
    why: '安全预检不能靠大模型自觉，必须由确定性正则与规则代码硬拦截。',
  },
  {
    id: 's3',
    order: 3,
    title: '判断工单意图与情绪紧迫度',
    detail: '识别 FAQ / API 报错 / 账单 / 退款诉求',
    idealLane: 'model',
    idealAutonomy: 'A3',
    risk: 'R1',
    why: '非结构化自然语言意图判断适合概率模型，置信度 <0.75 自动转人工。',
  },
  {
    id: 's4',
    order: 4,
    title: '检索帮助文档并生成回复草稿',
    detail: '附原文链接供客服核验（低风险 FAQ）',
    idealLane: 'model',
    idealAutonomy: 'A1',
    risk: 'R2',
    why: '生成草稿是概率性工作，涉及对外口径，建议人审后发送。',
  },
  {
    id: 's5',
    order: 5,
    title: '调用计费 API 读取账单状态',
    detail: '仅允许读取当前租户近 90 天账单摘要',
    idealLane: 'mcp',
    idealAutonomy: 'A3',
    risk: 'R2',
    why: '敏感计费系统严禁 Agent 直连，经 MCP 最小权限 + 审计日志中介读取。',
  },
  {
    id: 's6',
    order: 6,
    title: '执行 $500 退款 / 变更合同',
    detail: '涉及资金划转与不可逆商业条款承诺',
    idealLane: 'human',
    idealAutonomy: 'A0',
    risk: 'R4',
    why: '红线高风险动作永锁 A0 人工决策，物理隔离不可被 Prompt 触发。',
  },
]

export const EVAL_CONSISTENCY_FUZZY = [
  { run: 1, top1: '导出 CSV 慢（3 票）', hallucinatedQuote: true, note: '编造了一句客户未说过的原话' },
  { run: 2, top1: '深色模式呼声高（8 票）', hallucinatedQuote: false, note: '轻量诉求淹没核心阻塞' },
  { run: 3, top1: '登录超时（4 票）', hallucinatedQuote: true, note: '凑满 10 条配额塞进弱痛点' },
  { run: 4, top1: '深色模式呼声高（7 票）', hallucinatedQuote: true, note: '同批样本结论与 Run 1/3 不同' },
  { run: 5, top1: '导出权限报错（5 票）', hallucinatedQuote: false, note: '5 次跑出 4 个不同 Top-1！' },
]

export const EVAL_CONSISTENCY_HARDENED = [
  { run: 1, top1: 'API 鉴权文档过时（严重度 5/5）', hallucinatedQuote: false, note: '引语逐字匹配通过 ✓' },
  { run: 2, top1: 'API 鉴权文档过时（严重度 5/5）', hallucinatedQuote: false, note: '引语逐字匹配通过 ✓' },
  { run: 3, top1: 'API 鉴权文档过时（严重度 5/5）', hallucinatedQuote: false, note: '引语逐字匹配通过 ✓' },
  { run: 4, top1: 'API 鉴权文档过时（严重度 5/5）', hallucinatedQuote: false, note: '引语逐字匹配通过 ✓' },
  { run: 5, top1: 'API 鉴权文档过时（严重度 5/5）', hallucinatedQuote: false, note: '引语逐字匹配通过 ✓' },
]

export interface CrisisOption {
  id: string
  label: string
  hint: string
  trustDelta: number
  engDelta: number
  complianceDelta: number
  outcomeTitle: string
  feedback: string
  isOptimal?: boolean
}

export interface CrisisAct {
  id: number
  time: string
  title: string
  situation: string
  options: CrisisOption[]
}

export const CRISIS_ACTS: CrisisAct[] = [
  {
    id: 1,
    time: 'T + 0 分钟',
    title: '告警触发：灰度期间幻觉率从 3% 突飙至 12%',
    situation: '周一早 10 点，监控看板亮红灯：ResolveFlow AI 在过去 1 小时内给出多条错误 API 排查建议，已有 2 位企业客户在工单里质问“你们给的签名头根本报错！”。你的第一动作是？',
    options: [
      {
        id: '1a',
        label: '立即通过 Feature Flag 切回 A1 纯草稿模式，冻结自动外发并挂黄条提示客服核验',
        hint: '先止血，再排查',
        trustDelta: 12,
        engDelta: 8,
        complianceDelta: 15,
        outcomeTitle: '正确止血！损失被锁死在最小范围',
        feedback: '事故响应第一铁律是先降级止血而非查完再停。黄条预警同时防止客服盲信复制错误答案。',
        isOptimal: true,
      },
      {
        id: '1b',
        label: '保持灰度运行，立刻叫研发拉日志查完根因再决定要不要停',
        hint: '避免惊动业务方',
        trustDelta: -22,
        engDelta: -5,
        complianceDelta: -18,
        outcomeTitle: '错误扩大：排查 40 分钟内又发出 17 条幻觉回复',
        feedback: '在错误答案仍不断流向客户时拖延降级，会直接引爆信任危机与合同风险。',
      },
      {
        id: '1c',
        label: '自己打开后台偷偷改一版更严的 Prompt 热更新上去压住幻觉',
        hint: '快刀斩乱麻',
        trustDelta: -12,
        engDelta: -24,
        complianceDelta: -20,
        outcomeTitle: '严重越界：跳过回归与版本管控，引发工程强烈反弹',
        feedback: 'PM 绕过研发直接改线上 Prompt 会制造无法追踪的次生回归，破坏 RACI 与审计底线。',
      },
    ],
  },
  {
    id: 2,
    time: 'T + 20 分钟',
    title: '跨部门同步：谁来背书沟通与影响评估？',
    situation: '系统已止血退回草稿模式。客服主管急着问要不要发全站公告，法务担心是否存在越权写操作或承诺退款，高管在群里追问“到底出了什么事？”。',
    options: [
      {
        id: '2a',
        label: '只回复高管“正在小问题优化中”，避免把具体数字 12% 同步给客服和法务',
        hint: '先捂住再说',
        trustDelta: -25,
        engDelta: -8,
        complianceDelta: -25,
        outcomeTitle: '失信反噬：客户截图被转到高管群，隐瞒比事故更致命',
        feedback: '透明度是高压下维持跨部门协同的唯一资产。隐瞒影响范围会导致法务与客服错失补救窗口。',
      },
      {
        id: '2b',
        label: '发简洁透明通告：说明影响时间窗、抽样误答数、0 起越权写操作，并列出补救分工',
        hint: '早曝光事实与边界',
        trustDelta: 15,
        engDelta: 10,
        complianceDelta: 15,
        outcomeTitle: '各方稳住阵脚，快速进入根因联查',
        feedback: '用不可篡改审计日志先证明“无越权退款/写操作”，同时明确时间窗与补偿动作，各方立刻高效协同。',
        isOptimal: true,
      },
      {
        id: '2c',
        label: '立刻向所有 12,000 位注册客户群发致歉邮件并宣布 AI 无限期下线',
        hint: '过度反应',
        trustDelta: -10,
        engDelta: -15,
        complianceDelta: 2,
        outcomeTitle: '范围误判：仅灰度组受影响，却造成全量客户不必要恐慌',
        feedback: '沟通必须与真实爆炸半径匹配，先通过日志精确锁定受影响工单与客户集合。',
      },
    ],
  },
  {
    id: 3,
    time: 'T + 6 小时',
    title: 'Trace 三连查：锁定真正根因',
    situation: '你与研发检查近 24 小时三类变化：① 模型供应商未发版；② Prompt 模板哈希未变；③ 昨晚文档团队上线了一批 API 弃用说明，但新文档未打 status=active 标签，导致 RAG 同时捞出了 2024 旧文档。你的修复策略是？',
    options: [
      {
        id: '3a',
        label: '直接把基座模型升级成贵 4 倍的旗舰模型，指望更聪明自己分辨新旧',
        hint: '用算力砸平问题',
        trustDelta: -5,
        engDelta: -12,
        complianceDelta: -5,
        outcomeTitle: '治标不治本，单单成本暴涨且仍残余 6% 冲突误答',
        feedback: '知识库脏数据与元数据缺失是确定的数据工程问题，花钱换大模型只会掩盖根因并击穿单位经济性。',
      },
      {
        id: '3b',
        label: '补齐元数据版本过滤与状态校验，重跑 8 类评测集确认幻觉率回落 <3% 再逐步恢复灰度',
        hint: '修根因 + 全量回归',
        trustDelta: 14,
        engDelta: 16,
        complianceDelta: 14,
        outcomeTitle: '精准命中病灶！离线回归通过，单单成本未增加 1 分钱',
        feedback: 'RAG 幻觉大半源自数据与检索治理，修复元数据硬过滤并在保留集上验证通过是最稳方案。',
        isOptimal: true,
      },
      {
        id: '3c',
        label: '人工把今天出错的 2 篇旧文档删掉，下午立刻恢复全量自动外发',
        hint: '快速恢复指标',
        trustDelta: -14,
        engDelta: -10,
        complianceDelta: -16,
        outcomeTitle: '隐患未除：下周文档再次更新还会以一模一样的方式重演',
        feedback: '只修点不修面且跳过回归验证，违反“五阶段受控上线”铁律。',
      },
    ],
  },
  {
    id: 4,
    time: 'T + 72 小时',
    title: '复盘收尾：如何把一次事故变成产品护城河？',
    situation: '系统已平稳恢复 20% 人工试点。VP 希望你在复盘会上给出“如何保证下次绝不再犯”的机制性方案。',
    options: [
      {
        id: '4a',
        label: '要求以后所有发版都经过 VP 亲自签字，并让文档团队写检讨书',
        hint: '靠人盯人管流程',
        trustDelta: -10,
        engDelta: -16,
        complianceDelta: -6,
        outcomeTitle: '效率骤降且无效：人盯人无法在高速发布中阻断元数据错漏',
        feedback: '退回审批制只会降低迭代速度，真正的护城河是把教训硬化为自动化回归门禁。',
      },
      {
        id: '4b',
        label: '将本次 12 条坏工单永久收入金标回归集，并在知识库发版流水线新增 20 条版本冲突自动门禁',
        hint: '每次事故新增 Eval',
        trustDelta: 18,
        engDelta: 18,
        complianceDelta: 18,
        outcomeTitle: '满分复盘！事故转化为永久自动化护栏',
        feedback: '“每发生一次生产事件，必新增一条回归 Eval”是成熟 AI 产品团队的黄金法则。你已通过全套危机演练。',
        isOptimal: true,
      },
      {
        id: '4c',
        label: '暂时关闭所有低延迟场景，全部换成人工写完草稿再上线',
        hint: '永久保守退缩',
        trustDelta: -8,
        engDelta: -10,
        complianceDelta: 5,
        outcomeTitle: '错失业务价值：因噎废食放弃了本可受控落地的核心收益',
        feedback: '概率性产品通过工程验证与门禁管理风险，而不是回到零自动化的原始状态。',
      },
    ],
  },
]
