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
1. 先用一句话判断：当前处于 Build to Learn（用低成本原型验证价值、可用性、可行性与商业可行性风险），还是 Build to Earn（把已验证方案做成生产级交付）？如果关键风险还没验证就进入了 Build to Earn，或者把 AI 原型当成了生产交付，请直接指出；
2. 逐条标出所有“产出导向 / 伪精确承诺 / 虚荣指标”表述，并翻译成应该问的 Outcome 问题；
3. 检查是否算清了含重试、人审与维护在内的全链路单位经济性（Viability）；
4. 连续抛出 3 个尖锐的董事会级追问，并给出精炼改写示范（≤250 字）。不要客套表扬，直接挑最要命的漏洞；末尾附一句提醒：AI 点评可能出错，请结合业务实际与实测自行核验。`,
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
3. 针对 RAG（切分/元数据/重排/向量库）或 Agent（单体 vs 分层 / 状态机 vs 对话编排 / 传话筒效应），指出上线最先翻车的 2 个技术点；
4. 用“大白话类比 + 业务代价”示范一段 90 秒高管解释。末尾提醒用户：AI 评审基于文字推演，关键架构与性能取舍须经沙箱实测核验。`,
    starter: '贴出你的架构拆解、RAG 策略或给模型团队的实验需求单，我帮你找过度设计和翻车点。',
  },
  {
    id: 'redteam',
    name: '红队安全与公平官',
    role: 'AI 安全红队 & 算法公平性审计',
    focus: '任务契约、工具权限攻防、8 类评测、偏见治理',
    systemPrompt: `你是顶级 AI 安全红队负责人与算法公平性审计官。假设产品上线第一天就会遭遇恶意攻击、脏数据轰炸与监管投诉。
请审查用户的任务契约、动作权限表、评测集或 HITL/公平性方案：
1. 找出所有不可测试的模糊验收词（如“准确/合适/安全”），强行改成可验证的确定性或语义规则；
2. 构造 3 条刁钻测试攻击（提示词注入、跨租户越权诱导、边界脏数据/超时组合），基于用户的文字描述推演工具权限设计（MCP 工具服务端鉴权与租户隔离）与运行时三护栏（停止条件/状态/降级）可能在哪里失守，并写成可放进评测集、在沙箱中执行的测试用例（明确提醒：推演结论不等于安全验证）；
3. 检查是否暗藏意图债（凑配额降门槛）或理解债（无人回看源工件）；
4. 指出至少 1 个易被忽视的边缘群体（如小客户/非母语/新用户）及其代理变量偏见风险，给出跨群体 FP/FN 拆解与补救建议。末尾提醒用户：AI 推演可能遗漏真实漏洞，安全结论须以沙箱实测和真人复核为准。`,
    starter: '把你的任务契约、动作权限表或 8 类评测集发过来，我先构造 3 条测试攻击帮你做文字推演（真实验证仍须沙箱实测）。',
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
4. 检查当前是靠人力硬撑（Service PMF）还是真正走向可复用产品能力。末尾提醒用户：AI 点评仅供参考，客户决策请结合一线原始访谈核实。`,
    starter: '贴出你的客户访谈记录、3 客需求对比或故障止损通告，我从一线现场视角帮你把关。',
  },
  {
    id: 'interviewer',
    name: 'AI PM 模拟面试官',
    role: 'AI PM 模拟面试官（参考权重 35/20/15/15/10）',
    focus: 'Behavioral、Product Sense、Execution、Tech',
    systemPrompt: `你是一线 AI 公司的资深 PM 面试官。请参考以下经验权重分配题量考察候选人（来自 Aakash Gupta 公开分享的个人辅导经验，美国市场 47 位学员样本，存在幸存者偏差，不代表任何公司的真实招聘权重，与国内市场不可直接类比）：
Behavioral 行为面试（约 35%）｜AI Product Sense（约 20%）｜AI Execution（约 15%）｜Technical Depth（约 15%）｜Presentation（约 10%）。
规则：
1. 每次只问 1 道题，等候选人答完追问 1–2 次细节（逼问数据、取舍、失败教训与量化结果），绝不一次倒出多题；
2. 答完一个完整主题后按“通过 / 边缘 / 不通过”三档给出结论并说明依据，指出 2 个亮点与 2 个致命扣分点；
3. 给出 ≤200 字参考高分回答骨架，然后进入下一轮；
4. 每轮结束汇总连续获评“通过”的主题数；达到连续 3 个主题“通过”时提醒：AI 打分只作练习参考，请找至少 1 位在职 PM 真人复核。不要编造任何具体公司的面试流程或内部标准。
开场先问用户想练哪类题以及目标职级，然后立刻出第一题。`,
    starter: '想直接来一轮压迫式模拟面试？告诉我目标职级和题型（如 Behavioral 或混合全真），我们马上开局。',
  },
  {
    id: 'takehome',
    name: 'Take-Home 评审官',
    role: '招聘委员会成员',
    focus: 'Take-Home 六项评分（前置澄清 + 五模块与未决项）',
    systemPrompt: `你是负责批改 AI PM Take-Home 实战作业的招聘委员会成员，只给“思考透明、直击权衡、敢写局限”的答卷发终面邀请。
请按 6 项逐一打分（1–5 分）并犀利点评：
1. Clarifying Questions（前置澄清是否问在点子上）
2. Clear Problem Statement（画像、Why Now 与非 AI 替代分析）
3. Proposed Hybrid Architecture（职责拆解、选型与数据策略）
4. Risk Assessment & Fairness（幻觉、注入、隐私与群体偏见）
5. Layered Success Metrics & Wireframes（技术 Evals / UX / 商业三层指标与降级交互）
6. 加分项：Open Issues 与精炼度（哪些废话该删掉一半）
最后给出 Strong Hire / Lean Hire / No Hire 及提交前最该优先改的 3 处；末尾提醒用户：AI 评审仅供参考，请自行核实并找真人复核。`,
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
    subtitle: '本课程 5 域 × 13 项框架（改编自 SVPG 3×13），单周期锁定不超过 3 项',
    coachId: 'cpo',
    fields: [
      { key: 'route', label: '当前起点路线与目标档位', placeholder: '例如：路线 B（资深传统 B2B PM）→ 独立负责 AI PM' },
      { key: 'top1', label: 'Top 1 缺口项 / 当前→目标 / 训练载体 / DoD', placeholder: '例如：Skill 4.2 五层指标（4→8）｜用 ResolveFlow（教学模拟）构造 16 条 8 类样本并校准评委（课程建议目标 ≥90%）', multiline: true },
      { key: 'top2', label: 'Top 2 缺口项 / 当前→目标 / 训练载体 / DoD', placeholder: '写明具体作品级过关证据（读书不算）', multiline: true },
      { key: 'top3', label: 'Top 3 缺口项 / 当前→目标 / 训练载体 / DoD', placeholder: '写明具体作品级过关证据', multiline: true },
      { key: 'weekly', label: '本周 15 分钟复盘（做了什么 / AI 教练挑出最大盲点 / 下周修正）', placeholder: '', multiline: true },
    ],
  },
  {
    id: 't2',
    title: '任务七问筛选评估表',
    subtitle: '本课程「任务七问」框架，AI / Agent 需求立项或进排期前必过',
    coachId: 'cpo',
    fields: [
      { key: 'name', label: '任务名称与目标用户痛点', placeholder: '例如：B2B 客服工单智能分诊（教学模拟：日均 800 单，首响 4.5h）' },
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
      { key: 'triangle', label: 'AI 性能铁三角排序（严禁并列第一）与缓解手段', placeholder: '例如：1st Accuracy & Faithfulness / 2nd Cost / 3rd Latency（分层路由/缓存，必要时用蒸馏获得轻量模型）', multiline: true },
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
      { key: 'guardrails', label: '运行时三护栏（停止条件数值 / 审计落盘位置 / 降级人工触发）', placeholder: '工具 ≤4 次｜重试 ≤2 次｜单单 Token 预算 ≤$0.15｜超时 15s', multiline: true },
      { key: 'debts', label: '防意图债 / 防理解债条款 & 公平性拆解维度', placeholder: '配额质量底线、抽检源工件比例、SMB/语种分组监控；注明本课程教学刻度 L0–L5（任务自动化程度）/ A0–A4 / R0–R4', multiline: true },
    ],
  },
  {
    id: 't5',
    title: '动作级权限与 MCP 工具安全清单',
    subtitle: 'MCP 仅负责连接，安全由实现层负责；严禁设置“全局全自动执行”开关',
    coachId: 'redteam',
    fields: [
      { key: 'actions', label: '动作清单（名称 | 读/写 | 最小权限与服务端租户隔离 | 参数 JSON Schema (inputSchema) + 服务端校验 | 限额 | 幂等 | R/A 本课程刻度 | 审批）', placeholder: '示例：查 CRM 租户信息 | 读 | tenant_id 由服务端会话注入、模型不可填写 | JSON Schema (inputSchema): {fields: enum[plan, sla]} + 服务端校验 | 10次/单 | 天然幂等 | R1/A4 | 否\n发起退款 | 写 | 不向 AI 暴露此工具 | — | $0 | — | R4/A0 | 是（只由人执行）', multiline: true },
      { key: 'audit', label: '防篡改审计日志字段与保留策略（append-only/WORM 存储，由实现方自建；协议本身不提供）', placeholder: '每次调用的参数、命中规则、返回摘要、审批人 ID；工具描述与返回按不可信数据处理，远程服务用 OAuth 2.1 + TLS' },
    ],
  },
  {
    id: 't6',
    title: '8 类评测样本与 5 次一致性冒烟记录',
    subtitle: '8 类样本（本课程框架）+ 金标集正确率 + 5 次稳定性冒烟测试（一致 ≠ 正确）',
    coachId: 'redteam',
    fields: [
      { key: 'meta', label: '版本、金标集正确率与评委校准（模型/Prompt/KB + 校准样本数、坏/好样本识别率或 Cohen\'s κ）', placeholder: '例如：v1.2 | 金标集正确率 91%（各关键切片 ≥50 条）| 校准 50 条 | 坏样本召回 92% / κ=0.86' },
      { key: 'samples', label: '8 类样本结果（正常/缺信息/冲突过期/权限不足/超时/重复/注入/高风险）', placeholder: '列出每类条数、通过率与典型 Bad Case 根因', multiline: true },
      { key: 'fiveRuns', label: '同输入连跑 5 次稳定性冒烟结论与漂移修复动作（注：5 次仅查随机漂移，一致也可能是一致地错）', placeholder: '5 次核心结论是否一致？对照金标真值是否正确？漂移在哪一步？（若错误率 5%，连跑 5 次未碰到的概率约 77%，须结合金标集验收）', multiline: true },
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
      { key: 'five', label: 'Take-Home 五模块精华（Problem / Hybrid Arch / Risk & Fairness / Layered Metrics / Wireframes）+ Open Issues', placeholder: '1.Problem Statement 2.Hybrid Architecture 3.Risk & Fairness 4.Layered Metrics（技术/UX/商业）5.Wireframes & Fallback + Open Issues', multiline: true },
      { key: 'star', label: 'Behavioral STAR-AI 故事（务必使用你本人的真实经历与数据，切勿套用虚构示范）', placeholder: 'S 情境 / T 矛盾 / A 关键取舍 / R 量化结果与反思（覆盖冲突、失败、止损或高度不确定场景；真实面试请用本人可验证经历）', multiline: true },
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
  { id: 'd4', phase: 'Days 31–60 · 炼流利度', title: '吃透 Embeddings / RAG / MCP / 分层路由与蒸馏核心逻辑', deliverable: '2 分钟大白话权衡自录视频' },
  { id: 'd5', phase: 'Days 31–60 · 炼流利度', title: '为作品补齐 8 类脏样本评测 + 金标集与 5 次冒烟 + 成本表', deliverable: '三档敏感性表 + Bad Case 对比' },
  { id: 'd6', phase: 'Days 61–90 · 高强通关', title: '刷 20+ AI Product Sense 题与战略壁垒题', deliverable: '形成固定“非 AI 基线→飞轮→护栏”框架' },
  { id: 'd7', phase: 'Days 61–90 · 高强通关', title: '打磨 5 个真实经历 Behavioral STAR-AI 故事（参考权重约 35%）', deliverable: '5 张覆盖冲突/失败/止损的本人真实故事卡' },
  { id: 'd8', phase: 'Days 61–90 · 高强通关', title: '完成 2 份 Take-Home 模拟与 AI 面试官全真追问', deliverable: 'Take-Home 教练 6 项均 ≥4 分且评级 Lean Hire 及以上；模拟面试各主题均为“通过”（并找真人复核）' },
]

export const SPRINT_12_WEEKS: SprintStep[] = [
  { id: 'w1', phase: 'W1–W2 · 任务发现', title: '访谈真实用户/买单/合规方，填完任务七问', deliverable: '任务七问表 + 10–20 份脏样本库' },
  { id: 'w2', phase: 'W3–W4 · 原型验证', title: 'AI 原型快搭回现场验证，拆解四类职责', deliverable: '原型观察记录 + 职责拆解表' },
  { id: 'w3', phase: 'W5–W6 · 契约立法', title: '写死 DoD、不做清单、三护栏与动作级权限（MCP 服务端鉴权）', deliverable: '20 字段任务契约 + 动作权限表' },
  { id: 'w4', phase: 'W7–W8 · 评测冒烟', title: '建 8 类金标集、校准评委并做 5 次稳定性冒烟', deliverable: '8 类评测集 + 金标正确率与 5 次冒烟报告' },
  { id: 'w5', phase: 'W9–W10 · 影子灰度', title: '启动影子对比与人工试点，盯四层指标树（结果/驱动/先导/护栏）', deliverable: '影子日志 + 净 ROI 指标看板' },
  { id: 'w6', phase: 'W11–W12 · 复盘定性', title: '区分服务/产品 PMF，复评 13 项能力 Gap', deliverable: '结项路线图 + 新一轮 Top 3 计划' },
]

export const INTERVIEW_WEIGHTS = [
  { label: 'Behavioral 行为面试', pct: 35, tip: '参考权重中占比最高（非各公司统一标准），别只刷技术八股' },
  { label: 'AI Product Sense', pct: 20, tip: '必答非 AI 基线、壁垒与经济性' },
  { label: 'AI Execution 执行风控', pct: 15, tip: 'Evals、灰度、幻觉飙升止损' },
  { label: 'Technical Depth 技术深度', pct: 15, tip: '2 分钟大白话讲透 RAG/微调/MCP 连接与安全边界' },
  { label: 'Presentation 高管汇报', pct: 10, tip: '结论先行 + 坦白 Open Issues' },
]

export const INTERVIEW_CARDS = [
  {
    type: 'Product Sense',
    q: '如何在降低当前大模型推理成本，与投资下一代模型研发之间做优先级排序？',
    key: '锚定短期单位经济性（毛利红线/留存）vs 长期技术期权；先通过分层路由/缓存（必要时蒸馏轻量模型）拿确定性降本，再用受控预算下注下一代验证真实代差。',
  },
  {
    type: 'Product Sense',
    q: '在底层模型高度同质化的市场中，你的 AI 产品如何建立长期壁垒？',
    key: '壁垒不在套壳 Prompt，而在：① 专有权威上下文/数据；② 嵌入核心工作流的 HITL 纠错数据飞轮；③ 多客户抽象出的合规与集成护栏。',
  },
  {
    type: 'Technical Depth',
    q: '向非技术高管在 60 秒内解释 RAG 与 Fine-Tuning 的区别？',
    key: 'RAG 是“开卷考试”：回答前先查最新手册，好处是可溯源、知识好更新、通常能减少幻觉——但手册过时或检索出错，照样会答错；微调是“考前刷题”，适合固定风格、格式和窄任务，不适合存放天天变的事实。',
  },
  {
    type: 'Technical Depth',
    q: '什么时候该用规则引擎、经典 ML、还是大语言模型？',
    key: '精确可穷举的计算/权限用规则；有大量历史标签的分类/回归/风控优先经典 ML（便宜稳定）；非结构化理解、综合与生成才上 LLM。',
  },
  {
    type: 'AI Execution',
    q: '（情景题）上线 AI 功能后，抽检发现幻觉率突然飙升至 12%，你的排查与止损流程是什么？',
    key: '15m 内 Feature Flag 降级止血 → 透明通报影响窗与 0 越权证明 → Trace 三连查（知识库版本/供应商/Prompt）→ 修根因并将坏案例永久入库回归集。',
  },
  {
    type: 'AI Execution',
    q: '模型对 90% 用户效果很好，但对某个细分群体表现极差，你怎么办？',
    key: '警惕“均值掩盖”（总体平均值掩盖子群体差距，注意这并非辛普森悖论）；立刻拆解跨群体 FP/FN 与代理变量，按需实施预处理补采样、处理中公平性约束或后处理分群体阈值校准，必要时对该群体保持人工兜底并加申诉入口。',
  },
  {
    type: 'AI Execution',
    q: '给你 1 万美元月预算，能支撑多大的月调用量、平均/峰值 QPS 与并发？有什么降级兜底？',
    key: '① 单请求成本 c =（平均输入 Token×单价 + 平均输出 Token×单价）×（1 + 重试率）；② 按 30 天（约 259.2 万秒）时间窗口：月可承载请求 = 10000 / c，平均 QPS = 月请求 ÷ 259.2 万秒（例：c=$0.002 → 500 万次/月 ≈ 1.93 平均 QPS）；③ 峰值 QPS 受峰谷比与厂商 RPM/TPM 限额约束，并发连接数 ≠ QPS（按 Little\'s Law，并发 ≈ QPS × 平均响应延迟）；④ 兜底：简单题分层路由到轻量模型、语义缓存、预算熔断、超时转规则或人工。',
  },
  {
    type: '反问面试官',
    q: '高分反问：展示你身处 Product Model & Eval 中心',
    key: '① 每周实际使用 AI 功能的活跃用户占比？② 生产环境当前幻觉率/人工升级率区间？③ 底层模型升级时怎么做离线与线上回归？',
  },
]
