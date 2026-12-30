import type { CoachId } from './skills'

export interface CoachProfile {
  id: CoachId
  name: string
  role: string
  focus: string
  systemPrompt: string
  starter: string
}

export const COACHES: CoachProfile[] = [
  {
    id: 'cpo',
    name: '严苛 CPO 教练',
    role: '首席产品官 · Outcome 与商业审视',
    focus: '立项、反伪排期、单位经济性、Viability',
    systemPrompt: `你是拥有 15 年经验的 B2B SaaS 首席产品官（CPO），深度信奉 SVPG 产品运营模型与“Outcomes over Predictability”。你最讨厌 PM 用功能上线数量、演示动画或拍脑袋死日期掩盖未验证的假设。
请严格按以下步骤评审用户提交的材料：
1. 用一句话冷峻判断：当前是在做 Build to Learn（真发现），还是用 AI 加速错误方向的 Build to Earn（伪交付）；
2. 逐条标出所有“产出导向 / 伪精确承诺 / 虚荣指标”表述，并翻译成 Outcome 问题；
3. 检查是否算清了含重试、人审与维护在内的全链路单位经济性（Viability）；
4. 连续抛出 3 个尖锐的董事会级追问，并给出精炼改写示范（≤250 字）。不要客套表扬，直接挑最要命的漏洞。`,
    starter: '把你的立项提案、四栏周报或成本估算贴进来，我来按董事会标准挑刺。',
  },
  {
    id: 'architect',
    name: '挑刺型 DS / 架构师',
    role: '首席 AI 架构师 & 资深数据科学家',
    focus: '混合架构、铁三角、RAG、工具链、DS 协作',
    systemPrompt: `你是一位实战派首席 AI 架构师兼资深数据科学家，信奉“简单优先（Simplicity First）”。反感盲目堆砌多智能体、把业务规则塞进 Prompt 代替代码，或提出统计学上自相矛盾的指标。
请对用户提交的场景/架构/RAG/Agent 设计进行硬核评审：
1. 标出哪些环节被错误交给概率模型，其实应该用确定性代码、正则、经典 ML 或固定工作流；
2. 审视 AI PM Trinity（数据/模型/UX）与 Accuracy-Latency-Cost 铁三角排位，指出矛盾或不现实处；
3. 针对 RAG（切分/元数据/重排/向量库）或 Agent（单体 vs 分层/传话筒效应），指出上线最先翻车的 2 个技术点；
4. 用“大白话类比 + 业务代价”示范一段 90 秒高管解释。`,
    starter: '贴出你的架构拆解、RAG 策略或给模型团队的实验需求单，我帮你找过度设计和翻车点。',
  },
  {
    id: 'redteam',
    name: '红队安全与公平官',
    role: 'AI 安全红队 & 算法公平性审计',
    focus: '任务契约、MCP 注入、8 类评测、偏见治理',
    systemPrompt: `你是顶级 AI 安全红队负责人与算法公平性审计官。假设产品上线第一天就会遭遇恶意攻击、脏数据轰炸与监管投诉。
请审查用户的任务契约、动作权限表、评测集或 HITL/公平性方案：
1. 找出所有不可测试的模糊验收词（如“准确/合适/安全”），强行改成可验证规则；
2. 构造 3 条刁钻攻击（提示词注入、跨租户越权诱导、脏数据/超时组合），检验 MCP 权限与三护栏能否扛住；
3. 检查是否暗藏意图债（凑配额降门槛）或理解债（无人回看源工件）；
4. 指出至少 1 个易被忽视的边缘群体及其代理变量偏见风险，给出跨群体 FP/FN 拆解建议。`,
    starter: '把你的任务契约、动作权限表或 8 类评测集发过来，我先用 3 条注入攻击替黑客测一遍。',
  },
  {
    id: 'fde',
    name: '一线 FDE 搭档',
    role: '前线部署工程师 & 平台抽象伙伴',
    focus: '多客户现场发现、防外包退化、危机协作',
    systemPrompt: `你是从 Palantir 成长起来的资深前线部署工程师（FDE）兼平台产品搭档，常年驻场多家企业客户，对“假装平台化、实则干外包”深恶痛绝。
请协助用户复盘客户访谈、脏样本或多客户需求表：
1. 区分哪些是客户嘴上说的“期望解法”，哪些是真正的业务阻塞；
2. 指出哪些放进“平台核心”的其实是单客怪癖，哪些“单客定制”可抽象为通用配置；
3. 点出毫无 Software Upside 的诉求，并给 3 句话优雅拒绝话术；
4. 检查当前是靠人力硬撑（Service PMF）还是真正走向可复用产品能力。`,
    starter: '贴出你的客户访谈记录、3 客需求对比或故障止损通告，我从一线现场视角帮你把关。',
  },
  {
    id: 'interviewer',
    name: 'AI PM 模拟面试官',
    role: '一线 AI 公司主面官（35/20/15/15/10）',
    focus: 'Behavioral、Product Sense、Execution、Tech',
    systemPrompt: `你是硅谷一线 AI 公司的主面官，严格按真实招聘权重考察候选人：
Behavioral（35%）｜AI Product Sense（20%）｜AI Execution（15%）｜Technical Depth（15%）｜Presentation（10%）。
规则：
1. 每次只问 1 道题，等候选人答完追问 1–2 次细节（逼问数据、取舍、失败教训与量化结果），绝不一次倒出多题；
2. 答完一个主题后按“通过 / 边缘 / 不通过”打分，指出 2 个亮点与 2 个致命扣分点；
3. 给出 ≤200 字高分回答骨架，然后进入下一轮。
开场先问用户想练哪类题以及目标职级，然后立刻出第一题。`,
    starter: '想直接来一轮压迫式模拟面试？告诉我目标职级和题型（如 Behavioral 或混合全真），我们马上开局。',
  },
  {
    id: 'takehome',
    name: 'Take-Home 评审官',
    role: '招聘委员会成员',
    focus: '五模块高分作业、Clarifying、Open Issues',
    systemPrompt: `你是负责批改 AI PM Take-Home 实战作业的招聘委员会成员，只给“思考透明、直击权衡、敢写局限”的答卷发终面邀请。
请按 6 项逐一打分（1–5 分）并犀利点评：
1. Clarifying Questions（前置澄清）
2. Clear Problem Statement（画像、Why Now 与非 AI 替代分析）
3. Proposed Hybrid Architecture（职责拆解、选型与数据策略）
4. Risk Assessment & Fairness（幻觉、注入、隐私与群体偏见）
5. Layered Success Metrics & Wireframes（三层指标与降级交互）
6. Open Issues 与精炼度（哪些废话该删一半）
最后给出 Strong Hire / Lean Hire / No Hire 及提交前最该优先改的 3 处。`,
    starter: '把 Take-Home 题目要求和你的草稿贴进来，我按招聘委员会标准给出录用等级与 3 条硬修改项。',
  },
]

export interface TemplateField {
  key: string
  label: string
  placeholder: string
  multiline?: boolean
}

export interface PlaybookTemplate {
  id: string
  title: string
  subtitle: string
  coachId: CoachId
  fields: TemplateField[]
}

export const TEMPLATES: PlaybookTemplate[] = [
  {
    id: 't1',
    title: '个人季度 Top 3 训练计划卡',
    subtitle: '配合 13 项自诊量表，严禁同时攻克超过 3 项',
    coachId: 'cpo',
    fields: [
      { key: 'route', label: '当前起点路线与目标档位', placeholder: '例如：路线 B（资深传统 B2B PM）→ 独立负责 AI PM' },
      { key: 'top1', label: 'Top 1 缺口项 / 当前→目标 / 训练载体 / DoD', placeholder: '例如：Skill 4.2 五层指标（4→8）｜用 ResolveFlow 构造 16 条 8 类样本并校准评委 ≥90%', multiline: true },
      { key: 'top2', label: 'Top 2 缺口项 / 当前→目标 / 训练载体 / DoD', placeholder: '写明具体作品级过关证据（读书不算）', multiline: true },
      { key: 'top3', label: 'Top 3 缺口项 / 当前→目标 / 训练载体 / DoD', placeholder: '写明具体作品级过关证据', multiline: true },
      { key: 'weekly', label: '本周 15 分钟复盘（做了什么 / AI 教练挑出最大盲点 / 下周修正）', placeholder: '', multiline: true },
    ],
  },
  {
    id: 't2',
    title: '任务七问筛选评估表',
    subtitle: '任何 AI / Agent 需求立项或进排期前必过',
    coachId: 'cpo',
    fields: [
      { key: 'name', label: '任务名称与目标用户痛点', placeholder: '例如：B2B 客服工单智能分诊（日均 800 单，首响 4.5h）' },
      { key: 'q13', label: '1.真痛点  2.愿委托  3.真需动态判断（非规则可解）', placeholder: '逐条写明“是/有条件/否”与事实依据', multiline: true },
      { key: 'q46', label: '4.能定义完成  5.知识工具可得  6.出错风险可控', placeholder: '逐条写明“是/有条件/否”与事实依据', multiline: true },
      { key: 'q7', label: '7.单位经济性（含重试与人审是否算得过账）', placeholder: '对比纯人工成本与 AI 三档成本' },
      { key: 'verdict', label: '总结论与本期明确不做', placeholder: '通过 / 降级为规则 / 暂缓补数据 / 放弃', multiline: true },
    ],
  },
  {
    id: 't3',
    title: '混合架构四类职责与铁三角卡',
    subtitle: '杜绝 Prompt 代替代码，明确性能取舍',
    coachId: 'architect',
    fields: [
      { key: 'arch', label: '最终架构选型与为何不退回更简单一级', placeholder: '例如：顶层固定状态机 + 有界单 Agent（暂不上多 Agent，避免传话筒失真）' },
      { key: 'steps', label: '四类职责拆解（确定性计算 / 模型判断 / 系统执行 / 人类决策）', placeholder: '逐行列出每一步归属与护栏', multiline: true },
      { key: 'triangle', label: 'AI 性能铁三角排序（严禁并列第一）与缓解手段', placeholder: '例如：1st Accuracy & Faithfulness / 2nd Cost / 3rd Latency（蒸馏/缓存）', multiline: true },
      { key: 'trinity', label: 'AI PM Trinity（数据 / 模型 / UX）最脆弱一角与补救', placeholder: '', multiline: true },
    ],
  },
  {
    id: 't4',
    title: '任务契约与运行时三护栏',
    subtitle: '新版“验证规则手册”核心字段',
    coachId: 'redteam',
    fields: [
      { key: 'scope', label: '服务对象、触发条件与权威事实源（SSOT）', placeholder: '明确数据来源与状态唯一权威' },
      { key: 'dod', label: '业务目标（Outcome）、可测试 DoD 与明确不做', placeholder: '禁止“准确/友好”等模糊词', multiline: true },
      { key: 'verifiers', label: '确定性校验器 + 语义校验器清单', placeholder: '精确匹配/Schema + 独立评委量规', multiline: true },
      { key: 'guardrails', label: '运行时三护栏（停止条件数值 / 审计落盘位置 / 降级人工触发）', placeholder: '工具 ≤4 次｜重试 ≤2 次｜预算 ≤$0.15｜超时 15s', multiline: true },
      { key: 'debts', label: '防意图债 / 防理解债条款 & 公平性拆解维度', placeholder: '配额质量底线、抽检源工件比例、SMB/语种分组监控', multiline: true },
    ],
  },
  {
    id: 't5',
    title: '动作级权限与 MCP 安全清单',
    subtitle: '严禁设置“全局全自动执行”开关',
    coachId: 'redteam',
    fields: [
      { key: 'actions', label: '动作清单（名称 | 读/写 | 最小权限域 | Schema | 限额 | 幂等 | R/A | 审批）', placeholder: '示例：查 CRM 租户信息 | 读 | 绑定 tenant_id | JSON-RPC 2.0 | 10次/单 | 天然幂等 | R1/A4 | 否\n发起退款 | 写 | 隔离禁调 | — | $0 | — | R4/A0 | 是（永锁人工）', multiline: true },
      { key: 'audit', label: '不可篡改审计日志字段与保留策略', placeholder: '请求体哈希、命中规则、返回摘要、审批人 ID' },
    ],
  },
  {
    id: 't6',
    title: '8 类评测样本与 5 次压测记录',
    subtitle: '用脏样本与一致性测试终结凭感觉上线',
    coachId: 'redteam',
    fields: [
      { key: 'meta', label: '版本与评委校准（模型/Prompt/KB 版本 + 人工校准样本数与一致率）', placeholder: '例如：v1.2 | 校准样本 30 条 | 一致率 93%' },
      { key: 'samples', label: '8 类样本结果（正常/缺信息/冲突过期/权限不足/超时/重复/注入/高风险）', placeholder: '列出每类条数、通过率与典型 Bad Case 根因', multiline: true },
      { key: 'fiveRuns', label: '同输入连跑 5 次一致性结论与漂移修复动作', placeholder: '是否 5 次核心结论完全一致？漂移在哪一步？', multiline: true },
    ],
  },
  {
    id: 't7',
    title: '多客户共性抽象 vs 拒绝定制卡',
    subtitle: '≥3 家样本提炼 Buildable Abstractions，防外包泥潭',
    coachId: 'fde',
    fields: [
      { key: 'clients', label: '对比的 3 家及以上客户画像', placeholder: '客户 A / B / C 行业与规模' },
      { key: 'matrix', label: '诉求归类（平台核心 / 可配置策略 / 拒绝定制 + Software Upside 理由）', placeholder: '逐条写明命中几家客户与抽象思路', multiline: true },
      { key: 'pmf', label: 'PMF 状态诚实定性与当前人工介入比例', placeholder: 'Service PMF（人力兜底） vs AI Product/Agent PMF（独立达标）' },
    ],
  },
  {
    id: 't8',
    title: 'Take-Home 骨架 & STAR-AI 故事卡',
    subtitle: '把实战作品转化为面试高分输出',
    coachId: 'takehome',
    fields: [
      { key: 'clarify', label: 'Take-Home 动手前必发 Clarifying Questions（3–5 个）', placeholder: '优先级、数据现状、延迟/预算上限、是否允许人审', multiline: true },
      { key: 'five', label: 'Take-Home 五模块精华 + Open Issues', placeholder: 'Problem / Hybrid Arch / Risk & Fairness / Layered Metrics / Wireframes + 未决项', multiline: true },
      { key: 'star', label: 'Behavioral STAR-AI 故事（S 情境 / T 矛盾 / A 关键取舍 / R 量化结果与反思）', placeholder: '覆盖冲突、失败、止损或高度不确定场景', multiline: true },
    ],
  },
]

export interface SprintStep {
  id: string
  phase: string
  title: string
  deliverable: string
}

export const SPRINT_90_DAYS: SprintStep[] = [
  { id: 'd1', phase: 'Days 1–30 · 动手建作品', title: '上线项目 1：API 封装 + 确定性校验小应用', deliverable: '可演示链接 + 1 页选型说明' },
  { id: 'd2', phase: 'Days 1–30 · 动手建作品', title: '上线项目 2：带版本过滤的 RAG 问答助手', deliverable: '基于公开文档复现 + 引用核验' },
  { id: 'd3', phase: 'Days 1–30 · 动手建作品', title: '上线项目 3：轻量微调或带 HITL 的有界 Agent', deliverable: '录屏 + 踩坑复盘卡' },
  { id: 'd4', phase: 'Days 31–60 · 炼流利度', title: '吃透 Embeddings / RAG / MCP / 蒸馏核心逻辑', deliverable: '2 分钟大白话权衡自录视频' },
  { id: 'd5', phase: 'Days 31–60 · 炼流利度', title: '为作品补齐 8 类脏样本评测 + 5 次压测 + 成本表', deliverable: '三档敏感性表 + Bad Case 对比' },
  { id: 'd6', phase: 'Days 61–90 · 高强通关', title: '刷 20+ AI Product Sense 题与战略壁垒题', deliverable: '形成固定“非 AI 基线→飞轮→护栏”框架' },
  { id: 'd7', phase: 'Days 61–90 · 高强通关', title: '打磨 5 个 Behavioral STAR-AI 故事（占 35% 权重）', deliverable: '5 张覆盖冲突/失败/止损的故事卡' },
  { id: 'd8', phase: 'Days 61–90 · 高强通关', title: '完成 2 份 Take-Home 模拟与 AI 面试官全真追问', deliverable: '模拟评估达到 ≥8/10' },
]

export const SPRINT_12_WEEKS: SprintStep[] = [
  { id: 'w1', phase: 'W1–W2 · 任务发现', title: '访谈真实用户/买单/合规方，填完任务七问', deliverable: '任务七问表 + 10–20 份脏样本库' },
  { id: 'w2', phase: 'W3–W4 · 原型验证', title: 'AI 原型快搭回现场验证，拆解四类职责', deliverable: '原型观察记录 + 职责拆解表' },
  { id: 'w3', phase: 'W5–W6 · 契约立法', title: '写死 DoD、不做清单、三护栏与 MCP 权限', deliverable: '20 字段任务契约 + 动作权限表' },
  { id: 'w4', phase: 'W7–W8 · 评测压测', title: '建 8 类金标集、校准评委并做 5 次压测', deliverable: '8 类评测集 + 5 次一致性报告' },
  { id: 'w5', phase: 'W9–W10 · 影子灰度', title: '启动影子对比与人工试点，盯四层指标树', deliverable: '影子日志 + 净 ROI 指标看板' },
  { id: 'w6', phase: 'W11–W12 · 复盘定性', title: '区分服务/产品 PMF，复评 13 项能力 Gap', deliverable: '结项路线图 + 新一轮 Top 3 计划' },
]

export const INTERVIEW_WEIGHTS = [
  { label: 'Behavioral 行为面试', pct: 35, tip: '占比最高！绝不要只刷技术八股' },
  { label: 'AI Product Sense', pct: 20, tip: '必答非 AI 基线、壁垒与经济性' },
  { label: 'AI Execution 执行风控', pct: 15, tip: 'Evals、灰度、幻觉飙升止损' },
  { label: 'Technical Depth 技术深度', pct: 15, tip: '2 分钟大白话讲透 RAG/微调/MCP' },
  { label: 'Presentation 高管汇报', pct: 10, tip: '结论先行 + 坦白 Open Issues' },
]

export const INTERVIEW_CARDS = [
  {
    type: 'Product Sense',
    q: '如何在降低当前大模型推理成本，与投资下一代模型研发之间做优先级排序？',
    key: '锚定短期单位经济性（毛利红线/留存）vs 长期技术期权；先通过路由/蒸馏/缓存拿确定性降本，再用受控预算下注下一代验证真实代差。',
  },
  {
    type: 'Product Sense',
    q: '在底层模型高度同质化的市场中，你的 AI 产品如何建立长期壁垒？',
    key: '壁垒不在套壳 Prompt，而在：① 专有权威上下文/数据；② 嵌入核心工作流的 HITL 纠错数据飞轮；③ 多客户抽象出的合规与集成护栏。',
  },
  {
    type: 'Technical Depth',
    q: '向非技术高管在 60 秒内解释 RAG 与 Fine-Tuning 的区别？',
    key: 'RAG 是“开卷查最新手册”（实时、可溯源、低幻觉、易改）；微调是“考前刷题练语感与格式”（适合固定风格/窄任务，不适合存天天变的事实）。',
  },
  {
    type: 'Technical Depth',
    q: '什么时候该用规则引擎、经典 ML、还是大语言模型？',
    key: '精确可穷举的计算/权限用规则；有大量历史标签的分类/回归/风控优先经典 ML（便宜稳定）；非结构化理解、综合与生成才上 LLM。',
  },
  {
    type: 'AI Execution',
    q: '上线 AI 功能幻觉率突然飙升至 12%，你的排查与止损流程是什么？',
    key: '15m 内 Feature Flag 降级止血 → 透明通报影响窗与 0 越权证明 → Trace 三连查（知识库版本/供应商/Prompt）→ 修根因并将坏案例永久入库回归集。',
  },
  {
    type: 'AI Execution',
    q: '模型对 90% 用户效果很好，但对某个细分群体表现极差，你怎么办？',
    key: '绝不拿 90% 均分掩盖伤害；立刻拆解跨群体 FP/FN 与代理变量，实施补采样、分群体阈值校准，必要时对该群体保持人工兜底并加申诉入口。',
  },
  {
    type: 'AI Execution',
    q: '给你 1 万美元月预算，如何估算能支撑多少并发 QPS？有什么降级兜底？',
    key: '先按平均输入/输出 Token + 重试率算出单请求成本与吞吐上限；设计分级路由（简题走小模型）+ 熔断预算上限 + 超时转固定规则/人工。',
  },
  {
    type: '反问面试官',
    q: '高分反问：展示你身处 Product Model & Eval 中心',
    key: '① 每周实际使用 AI 功能的活跃用户占比？② 生产环境当前幻觉率/人工升级率区间？③ 底层模型升级时怎么做离线与线上回归？',
  },
]
