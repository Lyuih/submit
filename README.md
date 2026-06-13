# Submit — 简历投递记录系统

> 一个纯前端、离线可用的求职进度追踪工具。自定义流程、安排面试、复盘笔记，所有数据安全存储在本地。

## 核心功能

- **投递管理** — 记录每个岗位的投递渠道、简历版本、期望薪资，跟踪完整的招聘流程进度
- **自定义流程模板** — 不硬编码流程步骤。为不同类型公司（大厂/中小厂/外企）创建不同的面试流程模板
- **状态机追踪** — `待反馈 → 流程中 → Offer → 已入职`，任意阶段可标记终止（被拒/默拒/主动放弃），记录完整状态变更时间线
- **面试日历** — 月/周/日三种视图，直观展示所有面试安排
- **浏览器通知** — 面试前自动提醒（可配置提前分钟数）
- **复盘笔记** — 为每次面试/笔试记录复盘，沉淀面经
- **数据导入/导出** — JSON 格式完整备份，一键导出，随时恢复
- **明暗主题** — 暖色调编辑风格（Warm Editorial Noir），支持浅色/深色/跟随系统

## 技术栈

| 层面 | 选型 |
|------|------|
| 框架 | React 19 + TypeScript |
| 构建 | Vite 6 |
| 样式 | Tailwind CSS v4（class-based dark mode） |
| 路由 | React Router v7（懒加载） |
| 状态管理 | Zustand 5（persist 中间件，6 个领域隔离 store） |
| 日期处理 | date-fns v4 |
| 图标 | Lucide React |
| ID 生成 | nanoid |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview
```

开发服务器默认运行在 `http://localhost:5173`。

## 数据模型

```
Company（公司）
  ├─ name, industry, size, location, notes
  │
  ├── Application（投递记录）
  │     ├─ position, source, current_status
  │     ├─ step_results[]      ← 从模板快照，模板修改不影响已有投递
  │     ├─ status_history[]     ← 每次状态变更的时间线
  │     └─ termination_reason   ← 被拒/默拒/主动放弃
  │
  ├── Interview（面试安排）
  │     ├─ scheduled_at, type (视频/电话/现场)
  │     ├─ location_or_link, contact_person
  │     └─ reminder_enabled, reminder_minutes_before
  │
  └── ReviewNote（复盘笔记）
        └─ type (面试前准备/面试复盘/通用), content

ProcessTemplate（流程模板）
  └─ name, steps[{name, type}], is_default
```

### 投递状态机

```
pending_feedback ──→ in_progress ──→ offer ──→ accepted
       │                  │              │
       └──────────────────┴──────────────┘
                 terminated / withdrawn
```

## 项目结构

```
src/
├── types/             # TypeScript 类型定义
│   ├── common.ts      #   共享枚举和基础类型
│   ├── company.ts     #   公司
│   ├── application.ts #   投递记录
│   ├── template.ts    #   流程模板
│   ├── interview.ts   #   面试安排
│   └── review.ts      #   复盘笔记
├── constants/         # 状态标签/颜色、来源选项、默认模板
├── lib/               # 工具函数（ID 生成、日期、clsx、存储、通知）
├── stores/            # Zustand 状态管理（6 个领域隔离 store）
│   ├── companyStore.ts
│   ├── applicationStore.ts
│   ├── templateStore.ts
│   ├── interviewStore.ts
│   ├── reviewStore.ts
│   └── uiStore.ts
├── hooks/             # 自定义 Hooks（通知、提醒、媒体查询、防抖）
├── components/
│   ├── ui/            # 通用 UI 组件（Button, Modal, Card, Toast…）
│   ├── layout/        # 布局组件（Sidebar, Header, ThemeProvider）
│   ├── StatusBadge.tsx
│   ├── StatusTimeline.tsx
│   └── StepProgressBar.tsx
├── features/
│   ├── dashboard/     # 仪表盘（统计卡片、近期面试、最近更新）
│   ├── applications/  # 投递列表/详情/表单
│   ├── companies/     # 公司列表/详情/表单
│   ├── calendar/      # 面试日历（月/周/日视图）
│   └── settings/      # 设置（模板管理、通知、数据导入导出）
├── router/            # 路由定义（懒加载）
├── index.css          # 全局样式 + 设计系统（ink 色板、动画）
├── App.tsx            # 根组件
└── main.tsx           # 入口
```

## 设计系统

采用 **Warm Editorial Noir** 风格：

- **字体**：Noto Serif SC（展示）、DM Sans（正文）、JetBrains Mono（数据）
- **色板**：暖墨色（ink-50~900）为主色，琥珀（accent）为强调色，鼠尾草绿（sage）、陶土红（terra）为辅助色
- **质感**：SVG 噪点纹理覆盖、渐变背景、内阴影、毛玻璃效果
- **动画**：fade-in-up、slide-in-right、shimmer、pulse-glow 交错入场

## 数据持久化

所有数据通过 Zustand `persist` 中间件自动存储到 `localStorage`，6 个 store 分别使用独立的 storage key：

| Store | Key |
|-------|-----|
| 公司 | `submit-companies` |
| 投递 | `submit-applications` |
| 模板 | `submit-templates` |
| 面试 | `submit-interviews` |
| 复盘 | `submit-reviews` |
| 界面 | `ui-storage` |

可在设置页面导出完整 JSON 备份，或导入之前备份的数据。

## 浏览器支持

- Chrome / Edge / Firefox / Safari 最新版本
- 需要支持 `localStorage` 和 `Notification` API（通知功能可选）

---

**MIT License** — 个人使用，欢迎随意修改。
