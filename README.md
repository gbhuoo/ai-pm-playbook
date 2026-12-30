# AI PM Playbook · AI 产品经理实战交互学习平台

> **别把 AI 产品经理学成名词百科，在这里动手练出肌肉直觉。**

围绕纯行业通用 B2B 沙盒案例 **ResolveFlow AI**（客户支持智能分诊与工单协作助手），集 **「6 集 1080p 3D 原理微课 → 13 轴动态雷达自诊 → 4 大可玩交互微实验 → 4 幕幻觉危机剧本 → 13 项五件套剧本 → 8 套在线表单 → 6 位 AI 教练」** 于一体的开源交互学习平台。

- **在线体验（GCP Always Free 公网部署）**：https://ai-pm-playbook-502082574140.us-central1.run.app
- **60 秒平台宣传片（带 BGM / 无 BGM 双版）**：见 [GitHub Releases · v1.1.1](https://github.com/gbhuoo/ai-pm-playbook/releases/tag/v1.1.1)
- **更新日志**：见 [CHANGELOG.md](./CHANGELOG.md)（含 V1.1 全面专业度审校与 V1.1.1 McKinsey 2026 最新数据更新）
- **开源协议**：[MIT License](./LICENSE)

---

## 界面预览

![概览与 6 集 3D 原理微课剧场](./docs/images/overview.webp)

| 13 轴动态雷达自诊 | MCP 泳道权限与 `$500` 注入攻防 |
| :---: | :---: |
| ![13 轴动态雷达自诊](./docs/images/assessment.webp) | ![MCP 注入攻防](./docs/images/lab-mcp.webp) |

---

## 核心模块

1. **6 集纯代码 3D 原理微课剧场**（`public/media/`，源码位于 `media-src/`，1080p H.264 + 中文神经配音 + 拟音，合计约 24.9 MB）：

| 集数 | 主题 | 核心痛点与隐喻 | 配套实验 / 域 | 时长 |
| :--- | :--- | :--- | :--- | :--- |
| EP01 | 89% 组织在用 AI，为何仅 37% 见到利润影响？ | McKinsey 2026 最新调研（80% 个人提效，AI 高绩效者连续两年停在 6%）+ Output 堆箱 vs Outcomes 飞轮 + 四大风险 | 域一（Skill 1.1） | 0:53 |
| EP02 | AI 性能铁三角与分层路由：守住 `$6.50` 盈亏红线 | 重试率/人审叠加与 `80/20` 分层路由（轻量模型可用蒸馏获取），单单降本 `$4.10`（教学模拟） | Lab 1 铁三角 | 0:48 |
| EP03 | X 光看 RAG：旧文档如何诱发 401 错答？ | 入库语义分块 + 查询 `status=active` 预过滤，对照现行规范答案正确率 `54% → 96%`（教学模拟） | Lab 2 RAG X 光 | 0:45 |
| EP04 | MCP 工具权限与纵深防御：如何拦住一次 `$500` 提示词注入 | MCP 仅是连接协议、安全靠实现层：服务端 `tenant_id` 隔离 + 退款 `A0` 必须人工审批（课程刻度）+ 实现方审计 | Lab 3 MCP 攻防 | 0:49 |
| EP05 | HITL 数据飞轮与偏见防线：别被总体均分骗了 | 均值掩盖（总体约 88%，大客 95% 掩盖 SMB 62%）与双验证器分层告警（教学模拟） | Lab 4 评测与偏见 | 0:45 |
| EP06 | FDE 现场发现与可构建抽象：防止 AI 产品退化成外包 | ≥3 家客户验证共性再入平台底座（课程经验法则），共享内核 + 轻量配置持续降本（教学模拟） | 域五（Skill 5.1） | 0:47 |

2. **双人中文导读播客**（`public/media/playbook-podcast.m4a`，5 分 44 秒，基于 2026 最新数据精要重制，适合通勤听读）。
3. **13 轴动态 SVG 雷达自诊与分流**：含防虚高 4 问校准、入门 / 独立 PM / 资深 PM 三档目标、自动标红 Top 3 短板及 4 类成长路线。
4. **4 大可玩交互微实验**（顶部均内嵌对应可折叠 3D 微课）：
   - **Lab 1 · 性能铁三角推演器**：联动测算单单全成本与 `$6.50` 盈亏红线；
   - **Lab 2 · RAG X 光透视仪**：一键对比 4 档切分与元数据过滤策略；
   - **Lab 3 · MCP 注入攻防**：为 6 步工单配泳道与 `A0–A4` 自主度（本课程教学刻度，见 Playbook 说明），亲手发动注入攻击，再用权限隔离与人工审批拦住它；
   - **Lab 4 · 5 次一致性压测与偏见放大器**：对比模糊 Prompt 漂移 vs 双验证器收敛（连跑多次只是稳定性冒烟测试，不能证明正确），体会总体均值如何掩盖小客户群体的差距。
5. **12% 幻觉率飙升 4 幕分支危机剧本**：在客户信任、工程协同、合规安全三条状态槽下做出实时决策。
6. **13 项五件套剧本 + 90 天 / 12 周冲刺板 + 五维面试抽卡**（完整文字版见 [`playbook/`](./playbook/)）。
7. **8 套在线工具模板与 6 位 AI 教练抽屉**：支持填写导出 Markdown、免配置一键复制，以及可选 BYOK 浏览器直连。

> **BYOK 隐私说明**：AI 教练的 BYOK 模式由你的浏览器直接调用你所选择的模型服务商接口，本站不设后端，不会收到你的 Key 或草稿。请注意：① 你提交的草稿会发送给该模型服务商，请勿粘贴客户隐私、密钥或公司机密；② 如果你在「OpenAI 兼容」模式中填写了第三方 Base URL，该中转服务会看到你的 Key 和内容；③ 默认只在当前标签页会话中保存 Key（关闭标签页即清除），勾选「在本机记住」后才会写入浏览器本地存储，可随时一键清除。

---

## 本地运行与构建

```bash
# 1. 安装依赖（Node.js >= 20, pnpm >= 9）
pnpm install

# 2. 启动本地开发服务器
pnpm dev

# 3. 类型检查与生产构建
pnpm build
```

> 学习进度、自诊结果与模板草稿默认存储在浏览器 `localStorage`，纯前端零后端数据库，开箱即用（API Key 的保存方式见上方 BYOK 隐私说明）。

---

## 一键部署到 Google Cloud（充分利用 Always Free 免费资源）

本仓库内置自包含多阶段 `Dockerfile`、`nginx.conf` 与 `firebase.json`，支持以下两种零/极低成本部署路径：

### 方式一：Cloud Run Always Free（`us-central1`，免费额度以 Google Cloud 官方 Free Tier 页面为准）

```bash
gcloud run deploy ai-pm-playbook \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 256Mi \
  --min-instances 0 \
  --max-instances 2
```

如需将视频分流到 GCS 存储桶（Always Free 额度仅适用于部分美国区域的 Standard 存储，具体以官方 Free Tier 页面为准），构建时传入 `VITE_MEDIA_BASE=https://storage.googleapis.com/<your-bucket>` 即可（见 `src/data/videos.ts`）。

### 方式二：Firebase Hosting 免费全球 CDN

```bash
pnpm build
npx firebase-tools deploy --only hosting
```

---

## 目录结构

```text
.
├── src/                  # React 19 + TS + Tailwind v4 + Motion 前端源码
├── public/media/         # 6 支优化版 1080p 3D 科普视频、封面、字幕及导读播客
├── media-src/            # 6 支 3D 科普动画的纯代码确定性渲染源码
├── playbook/             # 《AI 产品经理通用实战 Playbook V1.1》5 册与完整合集（AI产品经理通用实战Playbook_V1.1_完整合集.md）
├── docs/images/          # README 预览截图
├── Dockerfile            # Cloud Run 自包含多阶段构建镜像
├── nginx.conf            # 静态资源缓存与安全响应头配置
├── firebase.json         # Firebase Hosting 部署配置
└── LICENSE               # MIT License
```

---

## 开源协议与声明

- 本项目以 **[MIT License](./LICENSE)** 协议开源，欢迎自由学习、分享、二次开发与商业使用。
- **ResolveFlow AI 的业务数据均为教学模拟；课程引用的外部调研均注明出处。** 除 EP01 引用的 McKinsey《The State of AI in 2026: On the Road to ROI》（2026 年 8 月，https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai ）调研数据外，平台内演示数据、工单与指标（如 `$6.50` 人工单成本、答案正确率 `54% → 96%`、`12%` 幻觉率、`$500` 退款注入、大客 `95%` / 中小客户 `62%` 等）均来自虚构教学案例 **ResolveFlow AI**，用于演示方法，不代表任何真实产品或行业基准，也不包含任何企业内部资料或真实客户信息。
- `A0–A4`（自主度）、`R0–R4`（风险等级）为本课程的教学刻度，便于练习时统一表达，并非行业标准。
- 代码以 MIT 协议开源；微课中的神经 TTS 配音、程序合成 BGM 与拟音随仓库提供用于学习，如需再分发或商用，请自行核实所用 TTS 服务的条款。
- 欢迎提交 Issue 或 PR 共同完善（见 [CONTRIBUTING.md](./CONTRIBUTING.md)）。
