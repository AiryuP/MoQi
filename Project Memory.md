# 🌟 [Project Memory] MoQi (墨契) - AI 辅助小说本地编辑器开发规范

## 1. 项目定位与核心技术栈
- **项目名称**: MoQi (墨契) —— 一款面向小说写作的本地优先编辑器，集成 AI 辅助功能。
- **桌面框架**: Electron (主进程 + 渲染进程)
- **前端框架**: Vue 3 (Composition API + TypeScript)
- **构建工具**: Vite (基于 electron-vite 脚手架)
- **编辑器核心**: Tiptap (基于 ProseMirror，支持自定义节点/扩展)
- **状态管理**: Pinia
- **UI 组件库**: Tailwind CSS
- **本地存储**: SQLite (better-sqlite3) + 文件系统 (.json)
- **AI 后端**: OpenAI API (云端) + Ollama (本地)
- **打包工具**: electron-builder

## 2. 为什么选择 Tiptap？
- 封装了 ProseMirror 的复杂 API，提供更友好的 Vue 组件和扩展系统。
- 内置大量常用扩展（字数统计、历史、拖拽等）。
- 方便开发小说专属节点（角色卡片、场景标记、AI 正在生成中的 Loading 块）。
- 性能与灵活性无损，完美支持 10 万字文档的虚拟滚动与不卡顿编辑。

## 3. 核心架构设计
1. **进程分工**
   - 主进程：窗口管理、IPC 路由、文件读写、SQLite 操作、AI 请求代理。
   - 渲染进程：纯 UI 呈现、Tiptap 编辑器、状态管理。
2. **文档存储流 (JSON 驱动)**
   - **章节存储格式**：使用 JSON 存储 Tiptap 编辑器输出的 ProseMirror 文档结构。
   - 每一章独立保存为 `.json` 文件（存放于 `.moqi/documents/`）。
   - **保存流**：调用 `editor.getJSON()` 获取文档 JSON，通过 IPC 写入文件。
   - **加载流**：读取 JSON 文件，调用 `editor.commands.setContent(json)` 恢复。
   - **架构优势**：无损存储自定义节点（角色卡片、对话块等），无需额外解析，与 Tiptap 完美配合。后续可单独开发“导出为 Markdown/Word”功能供用户外部使用。
   - **元数据**：章节的业务元数据（路径、字数、排序、修改时间）统一存放于 SQLite。
3. **AI 集成与通信**
   - 渲染进程通过 `window.ai.request` 发起调用。
   - 主进程统一调用大模型 API，必须支持流式返回 (Server-Sent Events / Stream) 到前端打字机渲染。

## 4. 核心特色：双域三层记忆系统 (MoQi Kairos & Dream Daemon)
受 Claude Code 启发，本项目具备深度的持久化与可演进记忆能力。数据结构严格遵守以下划分：

**域一：全局记忆 (Global Memory - 关注作家)**
- **存储位置:** 系统的 UserData 目录（在主进程中使用 `app.getPath('userData') + '/global_settings.json'` 获取）。
- **内容设计 (柔性约束):**
  1. **底线规则:** 绝不妥协的排斥词库、人称视角限制等防御性规则。
  2. **风格面具库 (Style Personas):** 允许作者随时切换的写作状态（如“激燃战斗”、“冷峻叙事”），按需注入 Prompt 以适应不同剧情基调。

**域二：项目记忆 (Project Memory - 关注小说世界)**
- **存储位置:** 当前小说的 `.moqi/memory.db` (SQLite 数据库)
- **表 1: Layer 2 实体设定层 (`table_lore`):** 存储结构化的角色卡、地点。必须包含生命周期字段（如 `last_updated_chapter`），允许设定随剧情演进而变化。
- **表 2: Layer 3 动态上下文 (`table_context`):** 存储章节摘要 (Summary) 和 伏笔栈 (Foreshadowing)。伏笔必须包含状态字段 (`status: 'open' | 'closed'`)。

**🧠 核心运作机制：Auto Dream (后台潜意识守护进程)**
- **主进程中必须设计一个独立的 Worker (`services/dreamDaemon.ts`)。**
- **触发时机 (包含限流机制，同一时间只运行一个任务):** 
  1. 用户打字空闲 2 分钟（可配置）。
  2. 保存章节后 5 秒防抖触发。
  3. 关闭工作区/退出应用前静默执行。
- **三大核心任务:**
  1. **语义压缩 (Semantic Compression):** 当章节变多时，自动将多个单章摘要浓缩为“卷级/宏观摘要”，防止上下文 Token 爆炸。
  2. **实体进化 (Entity Evolution):** 分析最新章节，自动更新/覆写 `table_lore` 中的角色状态。
  3. **伏笔对冲 (Foreshadowing Resolution):** 扫描最新剧情，自动将已填坑的伏笔状态改为 `closed`。

## 5. 标准目录结构 (关键路径)
请严格遵循 `electron-vite` 的标准 `src` 目录，并注意 `shared` 目录的跨进程共享作用：

moqi/
├── src/
│   ├── main/                    # 🟥 主进程 (Node.js)
│   │   ├── index.ts             # 入口
│   │   ├── ipc/                 # IPC 处理器 (ai.ts, file.ts, db.ts)
│   │   ├── services/            # 核心业务逻辑
│   │   │   ├── aiService.ts     # OpenAI/Ollama 统一接口
│   │   │   ├── memoryService.ts # 同步记忆读写
│   │   │   └── dreamDaemon.ts   # 🧠 Auto Dream 后台守护进程
│   │   └── db/                  # SQLite 初始化与表管理 (database.ts)
│   │
│   ├── preload/                 # 🟨 预加载脚本 (安全桥接层)
│   │   └── index.ts             # 暴露 window.ai, window.api
│   │
│   ├── renderer/                # 🟩 渲染进程 (Vue 3)
│   │   ├── index.html
│   │   ├── src/
│   │   │   ├── main.ts          # Vue 入口
│   │   │   ├── App.vue
│   │   │   ├── components/      # UI 组件 (Editor/, Outline/, AISidebar/)
│   │   │   ├── stores/          # Pinia 状态管理 (editor.ts, ui.ts, ai.ts)
│   │   │   ├── composables/     # Vue Hooks (useEditor.ts, useAIStream.ts)
│   │   │   ├── extensions/      # ✨ Tiptap 自定义扩展 (WordCount, DialogueBlock)
│   │   │   ├── utils/           
│   │   │   └── assets/          # 静态资源与 Tailwind CSS
│   │   
│   └── shared/                  # 🟦 双端共享代码 (极度重要)
│       ├── constants.ts         # IPC 通道名常量
│       └── types.ts             # 跨进程共享的 TS 类型 (如 LoreCard 接口)
│
├── resources/                   # 应用图标、打包资源
├── tests/                       # 单元测试
├── .moqi/                       # 运行时生成的用户工作区 (不提交 Git)
│   ├── documents/               # 章节正文数据 (.json 格式)
│   ├── memory.db                # 项目记忆 SQLite
│   └── config.json              # 工作区独立配置
├── electron.vite.config.ts      # electron-vite 构建配置
├── tailwind.config.js
├── postcss.config.js            # Tailwind 必需
├── package.json
└── project-memory.md            # 本文件

## 6. 开发规范 (致命红线)
- **TypeScript:** 严格模式 (`strict: true`)。Vue 组件使用 `<script setup lang="ts">`。
- **隔离原则:** 绝对禁止在渲染进程 (`src/renderer`) 中出现 `import fs from 'fs'` 等 Node.js 模块。绝对禁止使用 `@electron/remote`。
- **IPC 暴露:** 在 `src/preload/index.ts` 中使用 `contextBridge.exposeInMainWorld`。分类必须清晰，如 `window.api.xxx`、`window.ui.xxx` 、`window.ai.xxx`。
- **UI 与样式:** 优先使用 Tailwind CSS 进行原子化排版。保证沉浸感，预留暗黑模式 (`dark:bg-gray-900` 等)。尽量避免手写复杂 CSS。

## 7. 给 Trae 的执行指令 (行为准则)
1. **不要擅自重构：** 修改代码时，只提供我要求的功能相关的代码，不要擅自重构不相关的大文件。
2. **先规划后执行：** 遇到复杂需求（如新增数据库表），先在对话中用中文输出你的“修改计划”，包括你要改动哪几个文件，以及表结构定义，经我同意后再写代码。
3. **多进程修改意识：** 当收到类似“实现保存文件”的指令时，你必须自动意识到这是一个跨进程需求，需要同时修改 `main`, `preload`, 和 `renderer`。
4. **本地优先：** 用户数据默认不离开本地。
5. **依赖告知：** 若新增 npm 包，请在回答末尾给出安装命令，我习惯使用 yarn（如 `yarn add xxx`）。
6. **注释要求：** 生成的代码应包含必要的 JSDoc 或中文注释，特别是 IPC 通道和复杂业务逻辑。

## 💡 关键说明：
- `renderer/src/extensions/`：存放 Tiptap 自定义扩展，每个扩展一个独立文件。
- `.moqi/`：在用户打开/创建小说工作区时自动生成于该工作区根目录，不放在项目源码内。