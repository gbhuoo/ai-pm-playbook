export type TargetLevel = 'entry' | 'ic' | 'senior'

export type DomainId = 'd1' | 'd2' | 'd3' | 'd4' | 'd5'

export type RouteId = 'A' | 'B' | 'C' | 'D'

export type CoachId = 'cpo' | 'architect' | 'redteam' | 'fde' | 'interviewer' | 'takehome'

export interface DomainInfo {
  id: DomainId
  shortName: string
  name: string
  summary: string
  exampleTitle: string
  exampleSummary: string
  exampleItems: { label: string; detail: string; status?: 'ok' | 'warn' | 'danger' }[]
  relatedLab?: 'iron' | 'rag' | 'mcp' | 'eval'
}

export interface SkillPlay {
  id: string
  domain: DomainId
  title: string
  tagline: string
  targets: Record<TargetLevel, number>
  rubric: {
    novice: string
    competent: string
    expert: string
  }
  keyInsights: string[]
  practiceOnJob: string
  practiceSandbox: string
  coachId: CoachId
  coachPrompt: string
  dod: string
  pitfall: string
  relatedLab?: 'iron' | 'rag' | 'mcp' | 'eval'
}

export interface RouteInfo {
  id: RouteId
  label: string
  persona: string
  strength: string
  trap: string
  prioritySkills: string[]
  portfolioAngle: string
}

export const DOMAINS: DomainInfo[] = [
  {
    id: 'd1',
    shortName: '认知与商业',
    name: '能力域一：认知重塑与商业战场判断',
    summary: '分清产出与成果，破解“可预测性执念”，把含重试与人审的 AI 全链路账本算清楚。',
    exampleTitle: 'ResolveFlow AI · 1 页立项商业可行性与反伪排期提案',
    exampleSummary: '面对 VP of Support“6 周全量上线、80% 自动解决率”的指令，改写为“2 周发现窗 + 三道门禁 + 三档单位成本敏感性表”（以下业务数据与金额均为教学模拟数据，不代表真实产品或行业基准）。',
    exampleItems: [
      { label: '目标重构', detail: '聚焦占总工单 55% 的 FAQ 与已知 API 报错，12 周内将首响从 4.5h 压至 <15m，减少工程打断 40%。', status: 'ok' },
      { label: '乐观情景', detail: '20% 人审、低重试 → 单单综合成本 $0.70（对比人工 $6.50，净省 $5.80/单）。', status: 'ok' },
      { label: '基准情景', detail: '45% 人审、25% 重试 → 单单综合成本 $1.78（净省 $4.72/单，盈亏健康）。', status: 'ok' },
      { label: '悲观情景', detail: '75% 人审、长上下文失控 → $5.88/单，濒临倒挂，触发止损并回退辅助草稿模式。', status: 'danger' },
      { label: '明确不做', detail: '本期不做自动退款、改账单、承诺新功能交期；数据脱敏且禁用于基座模型训练。', status: 'warn' },
    ],
    relatedLab: 'iron',
  },
  {
    id: 'd2',
    shortName: '智能与技术',
    name: '能力域二：智能产品本质与技术流利度',
    summary: '以确定性×概率性混合架构、AI PM Trinity、铁三角权衡、RAG，以及工具调用的最小权限设计守住技术与安全底线。',
    exampleTitle: 'ResolveFlow AI · 混合系统 6 步拆解与铁三角权衡卡',
    exampleSummary: '用顶层确定性状态机 + 有界单 Agent 覆盖工单分诊；计算、鉴权与脱敏归代码，退款设为 A0（不向 AI 暴露退款工具，只由人执行）。括号内 A/R 为本课程教学刻度（A0–A4、R0–R4 为本课程的教学刻度，便于练习时统一表达，并非行业标准），定义见 Skill 2.3。',
    exampleItems: [
      { label: 'Step 1 · 确定性 + 只读工具调用', detail: 'MCP 工具服务（服务端鉴权）查 CRM 套餐与 SLA；tenant_id 由服务端从会话中注入，不信任模型传入的值，禁止跨租户（A4 / R1）。', status: 'ok' },
      { label: 'Step 2 · 确定性预检', detail: '正则/字典做 PII 脱敏；对疑似提示词注入只做标记和降权（降低风险的启发式过滤，拦不全），真正的防线是后续的最小权限与写操作人工审批（A4 / R1）。', status: 'ok' },
      { label: 'Step 3 · 概率分类', detail: '轻量模型判意图与情绪，经人工标注校准后的置信度 <0.75 直接转人工，不直接使用模型自报的置信度（A3 / R1）。', status: 'warn' },
      { label: 'Step 4–5 · RAG 与引用核验', detail: 'Hybrid RAG + 元数据版本过滤 + Rerank，链接有效性逐字校验（A2 / R2）。', status: 'ok' },
      { label: 'Step 6 · 分层授权执行', detail: '打标签 A3/R1；FAQ 草稿人审后发 A1/R2；退款与合同设为 A0/R4，只由人执行。', status: 'danger' },
    ],
    relatedLab: 'mcp',
  },
  {
    id: 'd3',
    shortName: '发现与战法',
    name: '能力域三：发现工艺与一线客户战法',
    summary: '严分 Build to Learn 与 Build to Earn；沉入多客户现场采集脏样本，提炼可复用平台抽象，远离外包泥潭。',
    exampleTitle: 'ResolveFlow AI · 任务七问过关 + 3 家客户抽象决策表',
    exampleSummary: '对比开发者 API、电商 SaaS、财税合规 SaaS 三家客户诉求，严守“3 客重复即平台化、无 Software Upside 即拒绝”。',
    exampleItems: [
      { label: '套餐等级决定 SLA（3/3）', detail: '归入平台核心能力，通过标准 CRM 映射字段抽象。', status: 'ok' },
      { label: '引用对应版本文档（3/3）', detail: '归入平台核心能力，沉淀为统一 RAG 元数据与引用校验器。', status: 'ok' },
      { label: '高风险词强制转人（3/3）', detail: '抽象为可配置策略引擎（各家触发词与审批人不同）。', status: 'ok' },
      { label: '客户 C 法务双签（1/3）', detail: '不硬编码“双签”，抽象为通用 N 级人工审批工作流节点。', status: 'warn' },
      { label: '对接旧版 Erlang 排班脚本', detail: '毫无 Software Upside，果断拒绝核心定制，改提供标准 Webhook。', status: 'danger' },
    ],
  },
  {
    id: 'd4',
    shortName: '评估与治理',
    name: '能力域四：评估体系、循环规则、飞轮与治理',
    summary: '把 PRD 升级为“验证规则手册”，用五层指标、8 类评测样本、金标集正确率 + 多次运行稳定性冒烟测试与偏见 3 阶段治理护航上线。',
    exampleTitle: 'ResolveFlow AI · 任务契约三护栏 + 8 类评测与偏见防线',
    exampleSummary: '明确 DoD、停机预算数值、双验证器配置，并按客户规模（SMB/Enterprise）与语种拆解误判与升级率。',
    exampleItems: [
      { label: '护栏 ① 停止条件', detail: '工具调用 ≤4 次、模型重试 ≤2 次、单单 Token 预算 ≤$0.15、超时 15s 即中止。', status: 'ok' },
      { label: '护栏 ② 外部审计状态', detail: '中间轨迹、命中文档 ID、置信度与人工改写 Diff 全部脱敏落盘。', status: 'ok' },
      { label: '护栏 ③ 降级转人工', detail: '超时、经校准的置信度 <0.75 或两次引用校验失败 → 转人工并附摘要。', status: 'warn' },
      { label: '8 类评测样本全覆盖', detail: '1 类正常样本 + 7 类脏样本/边界样本：缺信息 / 冲突过期 / 权限不足 / 工具超时 / 重复请求 / 恶意注入 / 高风险动作（本课程框架）。', status: 'ok' },
      { label: '跨群体偏见防线', detail: '监控 SMB 与非英语工单升级率；若某群体升级率比整体均值高出 15 个百分点以上，触发补采样与检索优化。', status: 'danger' },
    ],
    relatedLab: 'eval',
  },
  {
    id: 'd5',
    shortName: '协作与工具',
    name: '能力域五：跨职能协作与全栈工具工作流',
    summary: '当好数据科学家“战略向导”、跑通 FDE 四闭环、消除灰区扯皮，并搭建含可观测性的最小 AI PM 工具链。',
    exampleTitle: 'ResolveFlow AI · 灰区 RACI + 12% 幻觉飙升止损剧本',
    exampleSummary: '严守“PM 禁直接改线上 Prompt、研发禁放宽权限”；故障发生 15 分钟内先 Feature Flag 止血，再 Trace 查根因。',
    exampleItems: [
      { label: 'T+0~15m 先止血', detail: 'Feature Flag 切回 A1 纯草稿模式，冻结外发并挂黄条提醒客服核对链接。', status: 'danger' },
      { label: 'T+15~30m 透明通报', detail: '同步工程、FDE、客服与法务影响窗口；确认 0 起越权写操作。', status: 'warn' },
      { label: 'T+1~24h 三连查', detail: '锁定根因：昨晚 API 弃用文档发版未刷新元数据标签，RAG 捞出旧文档。', status: 'ok' },
      { label: 'T+24~72h 防复发', detail: '修复过滤器并全量回归；12 条坏工单永久入库金标集，新增发版回归门禁。', status: 'ok' },
    ],
  },
]

export const SKILLS: SkillPlay[] = [
  {
    id: '1.1',
    domain: 'd1',
    title: '运营模型诊断与反“可预测性”心智',
    tagline: '破除“产出充沛、成果稀缺”，用发现时间窗与阶段门化解死日期压力。',
    targets: { entry: 6, ic: 8, senior: 9 },
    rubric: {
      novice: '把上线功能数量和按期履约当成绩；面对“6 周上线且准确率 98%”只会硬答应并拼命排期。',
      competent: '能区分 Project 与 Product 模型；汇报主动展示待解问题、验证证据与已放弃路径，拒绝虚荣指标。',
      expert: '能用“发现时间窗 + 分阶段门禁”化解高管可预测性焦虑，叫停“用 AI 在错误方向跑得更快”的需求。',
    },
    keyInsights: [
      'Marty Cagan（SVPG）的判断：AI 自动化交付工作流后，交付型 PO 与纯协调 Feature PM 空间可能收缩，具备发现与 Viability 判断能力的赋能型 PM 会更稀缺（这是观点预测，不是统计结论）。',
      'McKinsey《The State of AI in 2026: On the Road to ROI》（2026 年 8 月）调研显示：89% 的组织已在至少一个业务职能中常态化使用 AI，80% 的受访者反馈提升了个人工作效率，但只有 37% 报告 AI 对企业整体 EBIT（息税前利润）产生了可衡量正向影响（连续两年处于 ROI 平台期）；将 ≥5% EBIT 归因于 AI 的「AI 高绩效者」连续两年停在约 6%，其核心差异在于深度重构业务工作流与运营模式；约 20% 组织首次反馈 AI 运营成本已制约使用。',
      '本课程的观点是：员工个人用上 AI 不等于企业创造业务结果，PM 要把 AI 锚定到可衡量的业务成果与工作流重构上（这是课程立场，用于回应调研揭示的个人提效与企业利润落差）。',
    ],
    practiceOnJob: '把下一次周报或评审开场改写为四栏成果体：待解问题 → 本周验证证据 → 已证伪/砍掉的想法 → 下一步下注与所需授权。',
    practiceSandbox: '模拟 CEO 要求“6 周全量上线 AI 客服并保证 95% 自动解决率”，写 1 页回复邮件将其重构为“2 周发现窗 + 三道阶段门禁”。',
    coachId: 'cpo',
    coachPrompt: '请以严苛 CPO 视角审查我的四栏周报或立项提案，指出所有 Output 思维与伪精确承诺，并给出 3 个尖锐董事会追问与 ≤250 字改写示范。',
    dod: '无“已完成功能=成功”表述；至少包含 1 条主动放弃的低价值假设及理由；写明退出/止损条件。',
    pitfall: '把“反可预测性”误解成拒绝任何时间节点——正确做法是承诺短周期发现时间盒，而非未经验证的结果指标。',
  },
  {
    id: '1.2',
    domain: 'd1',
    title: 'AI 单位经济性与商业可行性测算',
    tagline: '算清含重试、人审、检索与维护在内的单任务全成本与合规红线。',
    targets: { entry: 5, ic: 7, senior: 9 },
    rubric: {
      novice: '估 AI 成本只看一次 LLM API 单价，遗漏重试、RAG、人工审核与监控维护成本。',
      competent: '能建出三档（乐观/基准/悲观）单任务全成本表，算出盈亏平衡点并列出版权、隐私与法律红线。',
      expert: '能联动分层路由 / 模型级联（模型蒸馏可作为获得轻量模型的配套手段）与定价模式优化毛利，在财务和法务评审前提前堵住商业漏洞。',
    },
    keyInsights: [
      '单次成功任务全成本 = (调用 Token + 检索/工具) × (1 + 重试率) + 人工复核分摊 + 监控重训分摊。',
      '概率性 AI 的推理成本是持续可变 COGS，决定盈利与否的往往是人工接管率与多轮重试失控。',
    ],
    practiceOnJob: '为负责的 1 个 AI 功能建立三档全成本敏感性账本，并明确列出 3 条可执行合规红线（脱敏/数据归属/责任边界）。',
    practiceSandbox: '在 Lab 1「性能铁三角」中调节 ResolveFlow AI（教学模拟数据）的重试率与人审比例，记录何时会逼近 $6.50 人工成本红线并写 1 页止损结论。',
    coachId: 'cpo',
    coachPrompt: '请扮演 CFO + 法务负责人联合攻击我的 AI 成本模型：我漏算了哪些隐性可变成本？哪个假设变差 30% 会毛利倒挂？有哪些合规一票否决隐患？',
    dod: '含乐观/基准/悲观三档测算、盈亏平衡条件以及 ≥3 条具体可执行合规条款。',
    pitfall: '把省下的人工时间直接当 ROI，忘记扣除 AI 自身的持续推理、人审与监控维护成本。',
    relatedLab: 'iron',
  },
  {
    id: '2.1',
    domain: 'd2',
    title: '确定性 × 概率性混合设计与 AI PM Trinity',
    tagline: '严守“简单优先”阶梯，把计算和权限锁在代码里，把判断交给模型。',
    targets: { entry: 6, ic: 8, senior: 9 },
    rubric: {
      novice: '习惯把一切逻辑塞进 Prompt 让模型“自觉遵守”，或因受监管而一刀切拒绝概率性方案。',
      competent: '能用 AI PM Trinity（数据/模型/UX）审视方案，按四类职责（确定性/模型/系统执行/人类决策）拆解任务。',
      expert: '能一眼看穿不该用大模型的需求，设计优雅的置信度表达、可解释溯源与一键回退体验。',
    },
    keyInsights: [
      'Marty Cagan（SVPG《Creating Intelligent Products》）以 Waymo 为例指出：多数有价值的智能产品会是确定性与概率性的混合体（a blend of both）。',
      '简单优先阶梯：纯规则 → 单次调用+RAG → 固定工作流 → 有界单 Agent → 多 Agent（须评测证明收益）。',
    ],
    practiceOnJob: '把正在做的需求拆成 6–10 步，逐行标注属于四类职责中的哪一类，并写出“为何不退回上一档更简单架构”。',
    practiceSandbox: '为“自动筛简历 / 续约预警 / 工单分诊”分别选型最简单架构，并画出各自 AI PM Trinity 最脆弱一角。',
    coachId: 'architect',
    coachPrompt: '请以崇尚简单优先的首席架构师身份审查我的四类职责拆解表：哪些步骤被错误交给大模型？是否存在过度设计成 Agent 的嫌疑？',
    dod: '金额计算与权限校验归确定性代码或服务端执行，高危写操作须人工审批；至少含 1 处置信度/降级交互。',
    pitfall: '把写一段长 System Prompt 叮嘱模型别越权当成安全边界——Prompt 不是权限系统，代码和网关才是。',
  },
  {
    id: '2.2',
    domain: 'd2',
    title: 'AI 性能铁三角与 RAG / 向量库决策',
    tagline: '明确 Accuracy / Latency / Cost 排序，搞懂切分、重排与元数据过滤。',
    targets: { entry: 6, ic: 8, senior: 9 },
    rubric: {
      novice: '只听过“RAG 比微调便宜”，说不清 Chunking、Reranking 和向量库如何影响体验，总想三者全要。',
      competent: '能为场景明确排定铁三角第 1/2/3 位，理解 Semantic/Recursive/Hybrid 切分、Hybrid RAG、HyDE 与按约束做向量库选型。',
      expert: '能快速定位“检索失败 vs 生成幻觉”，用分层路由 / 模型级联（按任务难度把请求分给不同档位的模型）破解性能死结，必要时以模型蒸馏获得轻量模型。',
    },
    keyInsights: [
      '向量库选型先看约束而不是品牌：数据主权（能否自托管）、规模与并发、是否需要混合检索/元数据过滤、团队运维能力、成本。常见起点：POC 可用 Chroma 或 pgvector；生产可评估 Pinecone（全托管）、Qdrant / Weaviate / Milvus（托管或自托管均可）或现有 Elasticsearch/OpenSearch。工具仅为示例，按团队现有技术栈与合规要求选择；同类开源方案同样可行。',
      'Garbage In, Garbage Out：文档版本过时冲突时，加元数据过滤与 Reranking 远比盲目扩大 Top-K 有效。',
    ],
    practiceOnJob: '选出知识库 10 份含表格和版本变更的文档，设计切分策略、元数据过滤字段（版本号/生效期/权限）与铁三角优先级。',
    practiceSandbox: '打开 Lab 2「RAG X 光透视仪」，依次对比 4 档策略如何解决 2024 旧参数文档被召回导致的答错（这属于检索问题），再用自己的文档做一次切分对照笔记。',
    coachId: 'architect',
    coachPrompt: '请扮演资深 RAG 工程师审视我的切分、元数据与向量库方案：遇到表格或版本冲突在哪翻车？到底该用 RAG、长上下文还是微调？',
    dod: '铁三角明确排出 1/2/3 顺序（禁并列第一）；能 100 字大白话讲清 RAG vs Fine-Tuning 边界。',
    pitfall: '知识库自身过时冲突却怪大模型幻觉太重；盲目用微调灌入天天变化的业务事实。',
    relatedLab: 'rag',
  },
  {
    id: '2.3',
    domain: 'd2',
    title: 'Agent 架构、工具调用安全与三把教学刻度',
    tagline: '用服务端权限校验、租户隔离与动作级审批守住权限边界，MCP 只负责标准化接入。',
    targets: { entry: 5, ic: 7, senior: 9 },
    rubric: {
      novice: '觉得多智能体酷就想搭七八个角色开会；让 Agent 直连数据库；把“能跑多步”等同于“该全自动”。',
      competent: '懂 LangGraph / CrewAI / AutoGen 边界与分层架构，能用最小权限、服务端校验、高危动作人工审批、防篡改审计日志（由实现方自建），再配合本课程的 L/A/R 三把教学刻度设防。',
      expert: '坚持先做强单 Agent 基线，能预判传话筒效应与智能体风暴，按单个动作精细掌控放权节奏。',
    },
    keyInsights: [
      'LangGraph 适合强控制合规生产（状态机+HITL），CrewAI 适合快速角色协作 MVP，AutoGen 适合早期对话探索研究（注：2025 年 10 月微软已发布 Microsoft Agent Framework 作为后继，AutoGen 已进入维护模式，新项目建议直接评估替代方案）。工具仅为示例，按团队现有技术栈与合规要求选择；同类开源方案同样可行。',
      'GoalAct（2025）在 LegalAgentBench 上用“持续更新的全局规划 + 分层技能执行”，相对 ReAct 等基线平均提升约 12.22% 成功率；注意这是单 Agent 规划结构的收益，不能等同于“拆成多个 Agent”的收益，滥拆反而会引发传话筒式上下文失真。',
      'MCP（Model Context Protocol）是让模型应用以统一方式连接外部工具与数据的连接协议，消息格式基于 JSON-RPC 2.0。协议本身不提供安全保证，用户同意、授权与工具安全都要由 Host（客户端应用）和 Server（工具服务）的实现负责。工具的 inputSchema（JSON Schema）只约束参数的结构和类型，挡不住藏在自然语言里的提示词注入。',
      '实践中的纵深防御：① 最小权限、按动作授权，读写分开；② 服务端校验与租户隔离，tenant_id 等身份上下文由服务端从会话中注入，不信任模型传入的值；③ 把工具描述和工具返回当作不可信数据，防范工具投毒和间接注入；④ 高危写操作（退款、删除、对外承诺）必须人工审批；⑤ 远程服务使用 OAuth 2.1 与 TLS，第三方或不受信的 Server 放进沙箱运行；⑥ 审计日志记录每次工具调用的参数与结果，防篡改存储由实现方自建，协议本身不提供。',
      '自主度 A0–A4（本课程教学刻度）：A0 AI 不得执行，只能由人完成（例如退款审批）；A1 AI 起草或建议，人逐条审核后由人执行；A2 AI 执行前须经人审批（关键节点逐次批准）；A3 AI 自主执行，人事后抽检，且操作可回滚；A4 AI 全自主执行，人只看监控与告警。近似对照 Feng、McDonald、Zhang《Levels of Autonomy for AI Agents》（Knight First Amendment Institute，2025）的五级（L1 操作者 / L2 协作者 / L3 顾问 / L4 审批者 / L5 观察者）：A1≈L2，A2≈L4，A3≈L4–L5 之间（事后抽检），A4≈L5；A0 表示该动作不委托给 AI，框架中无直接对应。',
      '风险等级 R0–R4（本课程教学刻度）：R0 只读公开信息，无影响；R1 只读内部数据，影响很小；R2 可撤销的写操作，影响单个客户体验；R3 涉及资金、合同或对外承诺，出错后可以补救；R4 不可逆或高合规风险，例如资金转出、跨租户数据、法律承诺。另有「任务自动化程度 L0–L5（参考 Epoch AI 的自动化分级思路，本课程简化版）」。三把刻度彼此独立。A0–A4、R0–R4 为本课程的教学刻度，便于练习时统一表达，并非行业标准。',
    ],
    practiceOnJob: '为产品 3–5 个外部 API 动作编写《动作级权限与工具契约表》，写清读写域、参数 JSON Schema（inputSchema）与服务端校验、限额、幂等去重与 R/A 刻度。',
    practiceSandbox: '在 Lab 3「MCP 攻防实验室」中完成 6 步工单泳道分配，再模拟一次 $500 退款提示词注入，检验你的权限设计能否挡住越权动作（教学模拟）。',
    coachId: 'redteam',
    coachPrompt: '请扮演专攻 Agentic 安全的红队架构师，构造 2 条藏在客户附件里的提示词注入攻击，基于我的文字描述推演我的工具权限设计与三刻度是否存在全局开关漏洞（推演结论不等于安全验证）。',
    dod: '无任何“全局自动执行”开关；每个写操作具备独立权限、幂等去重、审批门槛与审计日志。',
    pitfall: '以为“让 A 模型审 B 模型”就足够安全；以为接上 MCP 就有了安全边界；忽略只读动作跨租户泄露同样属于高风险事故。',
    relatedLab: 'mcp',
  },
  {
    id: '3.1',
    domain: 'd3',
    title: 'Build to Learn 快速原型与任务七问筛选',
    tagline: '在写生产代码之前，用低成本原型和真实脏样本测出值不值得做。',
    targets: { entry: 6, ic: 8, senior: 9 },
    rubric: {
      novice: '写完长 PRD 直接排开发，或用 AI 工具做了个漂亮 Demo 就宣布产品验证成功。',
      competent: '立项必过任务七问；严分 Build to Learn 与 Build to Earn，能用 Cursor / v0 / Replit 在几天内搭出验证原型。',
      expert: '擅长用极低成本的绿野仙踪原型（Wizard of Oz）验证委托与付费意愿，精准区分已证与未证风险。',
    },
    keyInsights: [
      'SVPG 的产品运营模型中，发现阶段“为了学习而构建”（Build to Learn：原型与实验），交付阶段“为了收益而构建”（Build to Earn：把已验证的方案做成可规模化的生产级产品）。风险在于关键风险未验证就进入 Build to Earn，或把 AI 原型当成生产交付。',
      'AI 原型再像成品，也不包含生产级权限、安全、审计、并发、回滚与可维护性。',
      '任务七问（本课程框架）：真痛点、愿委托、真需动态判断、能定义完成、知识工具可得、风险可控、经济性成立。',
    ],
    practiceOnJob: '下个需求进排期前填完任务七问，花 ≤2 小时做可点击原型找 3 位目标用户试跑，记下犹豫和质疑瞬间。',
    practiceSandbox: '用 Cursor / v0 等原型工具搭一个 ResolveFlow AI 最小工单演示页，录 90 秒视频并列出 3 条“原型未覆盖但上线前必须补齐”项。',
    coachId: 'cpo',
    coachPrompt: '请以反感伪验证的产品发现教练身份审查我的任务七问与原型计划：哪一关回答最空洞？有没有更便宜的 1 小时测试法？给我 3 个非诱导性测试任务。',
    dod: '完整答完七问且含 ≥1 份真实用户观察；明确写出 Demo 未覆盖的生产风险。',
    pitfall: '拿同事/朋友夸奖 Demo 当市场验证——只有真实目标用户面对脏数据时的反应才算数。',
  },
  {
    id: '3.2',
    domain: 'd3',
    title: 'FDE 式一线深度发现与平台化抽象',
    tagline: '像前线部署工程师一样沉入多家客户现场，提炼 Buildable Abstractions。',
    targets: { entry: 4, ic: 7, senior: 9 },
    rubric: {
      novice: '靠问卷和二手转述理解需求；碰到大客户定制照单全收，把产品变成一地碎片的项目外包。',
      competent: '能深入客户桌面采脏样本；跑完 ≥3 家客户后提炼可构建的抽象（Buildable Abstractions）。',
      expert: '能果断切断毫无 Software Upside 的定制蔓延；严分人工兜底的 Service PMF 与独立 AI Product PMF。',
    },
    keyInsights: [
      '从业者经验：FDE 驻场 + 平台回流闭环有助于加快企业采纳、提升留存、降低部署后支持负载（暂无公开统计口径，以自有数据为准）；但如果不做平台抽象，容易退化成外包。',
      '两条防退化铁律：为 3 家不同客户写了相似脚本立刻抽象进平台；切断无 Software Upside 的极小众定制。',
    ],
    practiceOnJob: '跟随一线实施/客服旁听 3 家不同客户真实桌面操作，带回脱敏脏样本并填写《共性抽象 vs 拒绝定制卡》。',
    practiceSandbox: '挑 3 家不同垂直领域的 SaaS 帮助中心，模拟各自对 ResolveFlow AI 的 9 条诉求，做“平台核心 / 可配置 / 拒绝定制”三栏归类。',
    coachId: 'fde',
    coachPrompt: '请以 Palantir 出身的资深 FDE 视角审查我的 3 客需求对比表：哪些其实是单客怪癖？哪条毫无 Software Upside 该拒绝？给我 3 句优雅拒绝话术。',
    dod: '对比样本 ≥3 家；平台核心项均有跨客复用依据；至少含 1 条明确拒绝定制项并诚实标注人工兜底比例。',
    pitfall: '把 1 家大客户的苛刻流程当全市场标准；用幕后疯狂堆人力代运营掩盖产品自动化不足。',
  },
  {
    id: '4.1',
    domain: 'd4',
    title: '任务契约与循环验证规则立法',
    tagline: '把静态 PRD 进化为可测试的验证规则手册，写死运行时三件护栏。',
    targets: { entry: 5, ic: 8, senior: 9 },
    rubric: {
      novice: 'PRD 对 AI 只写“智能识别并准确回复”；让同一个模型自评打分，上线前只测 3 条顺畅样例。',
      competent: '能写含 DoD、明确不做与三件运行时护栏的任务契约，区分 Verification 与 Validation，并在金标集正确率之外跑通多次运行稳定性冒烟测试。',
      expert: '能把软检查硬化为结构化规则，提前堵死意图债（Intent debt）与理解债（Comprehension debt）。',
    },
    keyInsights: [
      'Abhineet Gupta 在其 Loop Engineering（循环工程，个人博客术语）中提出：检查不会比它依据的规则更强。验证（Verification）在构建与运行中内联发生；确认（Validation）指在投入构建之前，于发现阶段验证价值、可用性、可行性与商业可行性风险。',
      '「同一输入连跑多次」是稳定性冒烟测试：它能暴露输出漂移，但不能证明正确，一致也可能是一致地错。5 次样本很小：如果某类错误的发生率是 5%，连跑 5 次全部碰不到它的概率约为 77%。验收还需要在金标测试集上看正确率，并按关键切片分层统计，每个切片的样本量要足够（通常几十到上百条）。',
      '部署前写死三护栏：停止条件（次数/预算/超时）、外部审计状态、降级转人工退路。',
    ],
    practiceOnJob: '挑 1 个 AI 任务写完 20 字段任务契约 + 三护栏数值，选 5–10 条真实输入连跑 5 次记录漂移率，并对照金标真值看是否正确。',
    practiceSandbox: '在 Lab 4 上半区运行“模糊 Prompt vs 硬化双验证器”5 次一致性冒烟测试，复盘为何配额型指令会诱发意图债。',
    coachId: 'redteam',
    coachPrompt: '请审查我的任务契约与验证规则：标出所有不可测试的模糊词并改写成规则；哪些语义检查可硬化为代码？是否暗藏意图债或理解债？',
    dod: '无模糊验收词；同时含确定性 + 语义检查；写死重试/Token 预算/超时数值；附金标集正确率与 5 次一致性冒烟记录。',
    pitfall: '设“每批产出 10 条洞察”配额却不设严重度门槛，诱导模型凑数灌入低质量结果。',
    relatedLab: 'eval',
  },
  {
    id: '4.2',
    domain: 'd4',
    title: '五层指标体系与 LLM-as-a-Judge 评测工程',
    tagline: '用 8 类评测样本保留测试集和经人工校准的评委，终结凭感觉发版。',
    targets: { entry: 6, ic: 8, senior: 9 },
    rubric: {
      novice: '只看整体准确率或主观感觉；无固定评测集，改完 Prompt 抽看两条就发版。',
      competent: '掌握分类/生成/RAG/单 Agent/多 Agent 五层指标，能搭 8 类评测样本集并用人工标注校准评委（分别看坏样本与好样本识别率，课程建议目标 ≥90%）。',
      expert: '把 Precision/Recall 误报漏报代价直接翻译成业务财务账，建持续回归流水线防修一坏三。',
    },
    keyInsights: [
      '8 类评测样本（本课程框架）：1 类正常样本 + 7 类脏样本/边界样本（信息缺失 / 冲突过期 / 权限不足 / 工具超时 / 重复请求 / 恶意注入 / 高风险动作）。',
      '四段式 LLM-as-a-Judge（角色 → 上下文 → 好坏定义 → 输出标签）须用人工标注样本校准：起步至少几十条并覆盖足量坏样本，分别看“坏样本识别率”和“好样本识别率”（或 Cohen\'s κ），不要只看总一致率（课程建议目标 ≥90%，按风险调整）。',
      '指标定义：忠实度（Faithfulness，RAGAS 口径）= 回答中的陈述能被检索到的上下文支持的比例，不衡量上下文本身是否正确或过期；答案正确率（Answer Correctness）= 对照标准答案或现行规范判定回答是否正确；上下文精确度（Context Precision）= 检索结果中相关片段是否排在前面；幻觉率 = 含有无依据或与事实不符陈述的回答占比（须写明分母和判定方法）；高危幻觉 = 会造成资金、合规或安全后果的错误陈述，按零容忍管理并触发降级。',
    ],
    practiceOnJob: '拉取真实样本凑齐 8 类（每类 ≥3 条）盲标真值，跑一遍四段式评委对比一致率并分析误判根因。',
    practiceSandbox: '构造 16 条 ResolveFlow AI 模拟工单覆盖 8 类，对比小模型与大模型的幻觉率、Faithfulness 与单次成本。',
    coachId: 'redteam',
    coachPrompt: '请扮演 AI 评测负责人诊断我的 8 类样本与 LLM 评委 Prompt：哪一类样本太温室？帮我补 3 条刁钻反例并优化评分边界。',
    dod: '完整覆盖 8 类场景；写明评委与人工校准结果（坏样本/好样本识别率或 Cohen\'s κ）；同时包含技术、UX 与业务代价指标。',
    pitfall: '把调试用样例直接当保留测试集自嗨；改 Prompt 后不跑全量回归。',
    relatedLab: 'eval',
  },
  {
    id: '4.3',
    domain: 'd4',
    title: 'HITL 数据飞轮、受控上线与算法偏见治理',
    tagline: '把每次人工改错变成数据护城河，拆解跨群体错误率守护公平底线。',
    targets: { entry: 5, ic: 7, senior: 9 },
    rubric: {
      novice: '把 HITL 当成丢人的临时补丁；Demo 过关就全量放开；从不检查小众群体是否被误伤。',
      competent: '能把人工纠错沉淀为高质量标注回流（监控 Model Drift）；规范执行五阶段上线门禁与偏见 3 阶段治理。',
      expert: '能在 Equalized odds、Demographic parity 等冲突定义间显式权衡，设计用户申诉与红队常驻机制。',
    },
    keyInsights: [
      '上线五阶段（本课程框架）：离线沙箱 → 影子运行 → 人工审核试点 → 限定自动执行 → 持续运营（四层指标树：结果层 / 驱动层 / 先导层 / 护栏层，总数 ≤8 个，护栏一票否决；注意它和 Skill 4.2 按系统类型划分的“五层指标”不是一回事）。',
      '不能只看整体准确率：先按群体拆解 FP/FN 做度量；再选干预——预处理（重采样/补数据）、处理中（训练时加公平性约束）、后处理（分群体阈值校准）；外加红队测试与用户申诉作为持续治理机制。',
    ],
    practiceOnJob: '设计本产品 HITL 纠错回流字段表（原输出/最终版/拒绝原因/上下文 ID）与五阶段放行及一键回滚门禁卡。',
    practiceSandbox: '打开 Lab 4 下半区「偏见放大器」，拖动大客英文工单占比观察 SMB 误判率飙升，再开启过采样与阈值校准验证收敛。',
    coachId: 'redteam',
    coachPrompt: '请审查我的 HITL 飞轮、五阶段放行门槛与偏见方案：纠错数据缺什么关键字段？哪个边缘群体最易被代理变量误伤？',
    dod: '五阶段每阶含定量进出门禁与回滚条件；至少 1 项跨群体 FP/FN 拆解与明确申诉交互。',
    pitfall: '以为“不输入国家/性别字段”就零偏见——语言习惯、付费额与工单长度都是隐性代理变量。',
    relatedLab: 'eval',
  },
  {
    id: '5.1',
    domain: 'd5',
    title: '与数据科学家及算法/工程同频协作',
    tagline: '扮演“战略向导”：把业务目标转成模型指标，读懂 SQL 与执行 Trace。',
    targets: { entry: 5, ic: 7, senior: 9 },
    rubric: {
      novice: '甩一句“把准确率做到 95%”给算法；看不懂评估报告、混淆矩阵或执行轨迹。',
      competent: '主导 Precision vs Recall 权衡并转译成 UX；联合定最低上线阈值；读得懂基础 SQL、Notebook 与 Trace。',
      expert: '能与 DS/工程结成信任同盟，精准把握非线性实验周期，评审会上直击数据与架构死穴。',
    },
    keyInsights: [
      'PM 不是去抢调参活，而是确保技术实验锚定真实业务结果并译成用户体验设计。',
      '掌握“共同语言”只需做到技术流利度（能读 Trace、评估表与基础 SQL），无需手写反向传播。',
    ],
    practiceOnJob: '与 1 位数据科学家或 AI 工程师交流 30 分钟，确认当前最卡脖子的数据问题、3 类最易翻车边缘输入与 P/R 业务代价。',
    practiceSandbox: '用 AI 生成一份 50 条工单模拟测试日志，练写 ≤200 字的“非技术高管可读结论 + 下一步实验建议”。',
    coachId: 'architect',
    coachPrompt: '请扮演被外行 PM 逼疯的资深数据科学家审查我的实验需求单：哪里写得太含糊？是否提出统计学自相矛盾的指标？',
    dod: '写清最低可行性能门槛、Precision/Recall 倾向理由及数据就绪度；能定位 1 份 Trace 中的故障步。',
    pitfall: '越界指挥算法选 Loss 函数，或反过来当甩手掌柜把业务权衡全推给工程师猜。',
  },
  {
    id: '5.2',
    domain: 'd5',
    title: '与 FDE / 法务 / 高管的预期与闭环对齐',
    tagline: '运转一线四大协同闭环，用透明止损与证据化复盘建立跨部门信任。',
    targets: { entry: 4, ic: 7, senior: 9 },
    rubric: {
      novice: '要上线才通知法务和安全；忽视一线故障回流，或高管催进度就立刻放弃门禁。',
      competent: '顺畅运转 AI PM × FDE 四闭环（漂移回流/合规适配/洞察转路线图/现场 Eval 校准），上线前拉齐法务财务。',
      expert: '成为业务与技术间的“罗塞塔石碑”，把危机事件转化为增强团队信任的透明复盘与回归门禁。',
    },
    keyInsights: [
      '早曝光风险，晚承诺日期：法务看脱敏与红队，财务看三档全成本，高管看“已证实/未证实/下一步下注”。',
      '灰区铁律：PM 禁绕过研发直接改线上 Prompt；每发生一次生产事故必新增一条回归 Eval 测试。',
    ],
    practiceOnJob: '画出项目《灰区 RACI 决策表》（提示词内容/版本发布/金标维护/自主升级会签/安全否决），消灭无人认领区。',
    practiceSandbox: '前往「危机演练」通关 ResolveFlow AI 的 12% 幻觉率飙升 4 幕分支剧本（教学模拟演练），并导出你的 72 小时复盘要点。',
    coachId: 'fde',
    coachPrompt: '请扮演客户成功 VP + 安全官审查我的幻觉飙升止损通告与 72 小时复盘：止血是否及时？沟通有没有法律承诺隐患？',
    dod: 'RACI 覆盖全部关键灰区；危机剧本严格遵循“先止血降级 → 透明通报 → 查根因 → 沉淀 Eval”。',
    pitfall: '出事后先偷偷改一版 Prompt 试图蒙混过关，而非第一时间降级止血与透明同步。',
  },
  {
    id: '5.3',
    domain: 'd5',
    title: '2026 全栈 AI PM 工具链与提效工作流',
    tagline: '搭通“原型 + 可观测 + 评测”最小闭环，把重复杂活压缩下来，腾给发现。',
    targets: { entry: 6, ic: 8, senior: 8 },
    rubric: {
      novice: '只拿 ChatGPT 润色文档，从没搭过带 API 的原型，也没碰过任何 LLM 可观测/评测工具。',
      competent: '熟练串联原型（Cursor/v0）、协作/分析与 LLM 可观测评测（LangSmith/PromptLayer/DeepEval）最小个人闭环。',
      expert: '克制工具堆砌癖，确保所有提效工作流内嵌“人工抽检源工件”，腾出时间做深度客户判断。',
    },
    keyInsights: [
      '从业者经验：AI 原生工作流可把整理与起草类工作从天级压到小时级（效果因任务而异，须配人工抽检）；请用自己的前后耗时实测作为证据。',
      '工具链中 AI PM 最常漏掉的一环不是写文档神器，而是 LLM 可观测性与回归评测中间件。',
      '工具仅为示例，按团队现有技术栈与合规要求选择；同类开源方案同样可行。',
    ],
    practiceOnJob: '挑 1 项每周最耗时的重复整理工作，搭成“结构化输入 → AI 归类 → 确定性校验 → 20% 人工抽检”半自动流。',
    practiceSandbox: '周末搭通个人最小全栈链：Notion（契约）+ Cursor/v0（界面）+ LangSmith 或表格 Trace（日志）+ 16 条样本评测表。',
    coachId: 'architect',
    coachPrompt: '请以实用主义 Full-Stack AI PM 导师身份审计我的工具清单：哪些是伪提效？是不是漏了 LLM 可观测与回归评测环节？',
    dod: '亲手跑通至少 1 次带调用日志/Trace 的原型 + 批量评估；提效流必含人工抽检防理解债。',
    pitfall: '沉迷收藏新工具测评、买一堆订阅，却从未完整评测并复盘过哪怕 1 个可运行小项目。',
  },
]

export const ROUTES: RouteInfo[] = [
  {
    id: 'A',
    label: '路线 A',
    persona: '功能型 PM / 专职 PO',
    strength: '推进节奏稳、文档规整、跨部门协调熟练',
    trap: '跳过产品发现直接学 Prompt/框架，沦为“AI 项目协调员”',
    prioritySkills: ['1.1', '3.1', '2.1', '4.1'],
    portfolioAngle: '重点展示如何用验证证据推翻拍脑袋需求，并写出可执行任务契约与护栏。',
  },
  {
    id: 'B',
    label: '路线 B',
    persona: '资深传统 B2B / SaaS PM',
    strength: '懂行业、客户痛点、商业化与干系人博弈',
    trap: '用确定性思维验收概率产品，把漂亮 Demo 当上线',
    prioritySkills: ['2.1', '2.2', '2.3', '4.2', '4.3'],
    portfolioAngle: '重点展示混合架构拆解、性能铁三角权衡、8 类评测集与净 ROI 敏感性账本。',
  },
  {
    id: 'C',
    label: '路线 C',
    persona: '研发 / 算法 / FDE 转 AI PM',
    strength: '懂 API、RAG、代码与原型快搭，技术可信度高',
    trap: '陷入技术洁癖，跳过“值不值得做”与商业可行性',
    prioritySkills: ['1.1', '1.2', '3.1', '3.2', '5.2'],
    portfolioAngle: '重点展示“为什么没有用最复杂的架构”以及如何量化客户业务结果。',
  },
  {
    id: 'D',
    label: '路线 D',
    persona: '运营 / CSM / 咨询顾问转 PM',
    strength: '手握真实脏数据、客户隐性痛点与一线纠错经验',
    trap: '停留在逐客救火与人工代运营，缺乏产品化抽象',
    prioritySkills: ['2.1', '3.2', '4.1', '4.2', '5.3'],
    portfolioAngle: '重点展示如何把手工 SOP 提炼为多客户复用的规则、契约与评测集。',
  },
]

export const ANTI_INFLATION_CHECKS = [
  { id: 'c1', text: '我能拿出真实作品证据（文档 / 原型 / 成本表 / 复盘），而不只是看过文章或视频' },
  { id: 'c2', text: '我曾亲手做过无标准答案的取舍（如否决一个不该用 AI 的需求）' },
  { id: 'c3', text: '我的方案经过真实脏数据或高压追问考验（如果只跑通过快乐路径 Demo，建议各项不超过 5 分）' },
  { id: 'c4', text: '我能在 2 分钟内用大白话向非技术高管讲清背后的代价与风险' },
]

export const TARGET_LABELS: Record<TargetLevel, string> = {
  entry: '入门转型',
  ic: '独立负责 PM',
  senior: '资深 Senior PM',
}
