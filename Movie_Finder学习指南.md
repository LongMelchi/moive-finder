# Movie_Finder 项目学习指南

> 从零开始，分模块、分阶段复现一个 React + TypeScript + Vite 电影搜索应用

---

## 目录

- [一、项目总览](#一项目总览)
- [二、技术栈介绍](#二技术栈介绍)
- [三、项目结构分析](#三项目结构分析)
- [四、学习模块拆分](#四学习模块拆分)
- [五、分阶段复现计划](#五分阶段复现计划)
- [六、Git & GitHub 版本管理策略](#六git--github-版本管理策略)
- [七、各阶段详细操作步骤](#七各阶段详细操作步骤)
  - [阶段 0：项目初始化（脚手架搭建）](#阶段-0项目初始化脚手架搭建)
  - [阶段 1：TypeScript 类型定义](#阶段-1typescript-类型定义)
  - [阶段 2：静态组件 —— MovieCard](#阶段-2静态组件--moviecard)
  - [阶段 3：API 集成 —— SearchMovie](#阶段-3api-集成--searchmovie)
  - [阶段 4：React Router 路由与电影详情页](#阶段-4react-router-路由与电影详情页)
  - [阶段 5：Tailwind CSS 美化样式](#阶段-5tailwind-css-美化样式)
  - [阶段 6：完整集成与收尾](#阶段-6完整集成与收尾)
- [八、Git 全部命令速查表](#八git-全部命令速查表)

---

## 一、项目总览

### 1.1 项目是什么？

**Movie_Finder** 是一个电影搜索 Web 应用，用户输入关键词后可以搜索电影，查看搜索结果列表，点击任意电影可查看详细信息。

### 1.2 数据流全景图

```
┌─────────────────────────────────────────────────────────────────┐
│                         OMDb API                                │
│              https://www.omdbapi.com/?apikey=xxx                │
└──────┬────────────────────────────┬─────────────────────────────┘
       │  ?s=搜索词                 │  ?i=电影ID
       ▼                            ▼
┌──────────────┐            ┌──────────────┐
│ SearchMovie  │            │  ShowMovie   │
│  搜索页面     │            │  详情页面     │
│              │            │              │
│ useState保存  │  点击卡片   │ useParams    │
│ 搜索词+结果   │ ─────────► │ 获取URL中的ID │
│              │            │              │
│ 渲染多个     │            │ 渲染单个     │
│ MovieCard    │            │ 电影详情     │
└──────────────┘            └──────────────┘
```

### 1.3 核心文件清单

| 文件 | 作用 | 涉及知识点 |
|------|------|-----------|
| `src/types/movie.ts` | 定义 Movie 和 MovieDetails 接口 | TypeScript interface |
| `src/components/MovieCard.tsx` | 电影卡片组件 | Props、JSX、Link |
| `src/components/SearchMovie.tsx` | 搜索页面 | useState、axios、异步请求 |
| `src/components/ShowMovie.tsx` | 电影详情页 | useParams、useEffect、axios |
| `src/App.tsx` | 根组件+路由配置 | React Router |
| `src/main.tsx` | 应用入口 | ReactDOM.createRoot |
| `vite.config.ts` | Vite 构建配置 | Vite 插件系统 |
| `src/index.css` | 全局样式入口 | Tailwind CSS |

---

## 二、技术栈介绍

| 技术 | 版本 | 作用 | 为什么选它？ |
|------|------|------|-------------|
| **React** | 18.x | 构建用户界面的 JavaScript 库 | 组件化开发，生态最丰富 |
| **TypeScript** | 5.6.x | 给 JavaScript 加上类型系统 | 编译时发现错误，代码更健壮 |
| **Vite** | 5.x | 前端构建工具 | 开发时极速热更新（HMR） |
| **Tailwind CSS** | 4.x | 原子化 CSS 框架 | 直接在 JSX 中写样式，不用切换文件 |
| **React Router** | 7.x | 前端路由 | 实现页面切换，URL 与组件映射 |
| **Axios** | 1.x | HTTP 请求库 | 比 fetch 更方便，自动处理 JSON |

---

## 三、项目结构分析

```
Movie_Finder/                        ← 项目根目录
├── index.html                       ← HTML 入口，<div id="root">
├── package.json                     ← 依赖和脚本配置
├── vite.config.ts                   ← Vite 配置（Tailwind 插件）
├── tsconfig.json                    ← TS 总配置（引用子配置）
├── tsconfig.app.json                ← 应用代码的 TS 配置
├── tsconfig.node.json               ← Vite/Node 端 TS 配置
├── eslint.config.js                 ← 代码规范检查
├── .gitignore                       ← 忽略 node_modules 等
├── public/
│   └── vite.svg                     ← 网站图标
└── src/                             ← 所有源代码在这里
    ├── main.tsx                     ← 应用启动入口
    ├── App.tsx                      ← 根组件 + 路由定义
    ├── App.css                      ← Tailwind 导入
    ├── index.css                    ← Tailwind 导入
    ├── vite-env.d.ts                ← Vite 类型声明
    ├── types/
    │   └── movie.ts                 ← 电影数据类型定义
    └── components/
        ├── MovieCard.tsx            ← 电影卡片组件
        ├── SearchMovie.tsx          ← 搜索页组件
        └── ShowMovie.tsx            ← 电影详情组件
```

**关键设计原则：**
- `types/` 目录集中管理类型定义（单一数据源）
- `components/` 目录存放所有 React 组件
- 每个组件只做一件事（单一职责）

---

## 四、学习模块拆分

将项目按知识点拆分为 **6 个学习模块**，难度逐步递进：

```
模块 1：TypeScript 基础
  ├── interface（接口定义）
  ├── 类型导出与导入
  └── 基础类型标注（string, number, array）

模块 2：React 组件基础
  ├── 函数组件（Functional Component）
  ├── Props（父传子数据）
  ├── JSX 语法
  └── 组件导入导出

模块 3：React Hooks
  ├── useState（状态管理）
  ├── useEffect（副作用处理）
  └── 事件处理（onClick, onChange）

模块 4：异步数据请求
  ├── axios 安装与使用
  ├── async/await 语法
  ├── try/catch 错误处理
  └── API 数据与 state 结合

模块 5：React Router 路由
  ├── BrowserRouter / Routes / Route
  ├── useParams（读取 URL 参数）
  ├── Link（导航链接）
  └── Navigate（重定向）

模块 6：Tailwind CSS 样式
  ├── 原子化 class 使用
  ├── 响应式设计（md:, lg:）
  ├── hover / transition 效果
  └── Tailwind v4 的 Vite 插件配置
```

---

## 五、分阶段复现计划

每个阶段产出**可独立运行**的代码，并用 Git 分支管理。

```
阶段 0：脚手架搭建          分支: phase-0-scaffold
  └── Vite + React + TS 项目初始化，确认能跑起来

阶段 1：类型定义             分支: phase-1-types
  └── 创建 types/movie.ts，定义 Movie 和 MovieDetails 接口

阶段 2：静态组件             分支: phase-2-movie-card
  └── 创建 MovieCard 组件，用硬编码数据渲染电影卡片

阶段 3：API 集成             分支: phase-3-search
  └── 创建 SearchMovie 组件，接入 OMDb API 搜索电影

阶段 4：路由与详情页         分支: phase-4-routing
  └── 安装 React Router，创建 ShowMovie 详情页，配置路由

阶段 5：样式美化             分支: phase-5-tailwind
  └── 安装 Tailwind CSS，给所有组件添加样式

阶段 6：集成收尾             分支: phase-6-final
  └── 最终检查、优化、完善
```

---

## 六、Git & GitHub 版本管理策略

### 6.1 分支策略

```
main (主分支)
  │
  ├── phase-0-scaffold  ──→ merge
  ├── phase-1-types     ──→ merge
  ├── phase-2-movie-card──→ merge
  ├── phase-3-search    ──→ merge
  ├── phase-4-routing   ──→ merge
  ├── phase-5-tailwind  ──→ merge
  └── phase-6-final     ──→ merge
```

- **main**：始终保持可运行的最新稳定代码
- **phase-N-xxx**：每个阶段的功能开发分支，完成后合并回 main
- 每完成一个阶段，打一个 Git Tag 标记里程碑

### 6.2 Git 三区模型（复习）

```
工作区 (Working Directory)     暂存区 (Staging Area)      仓库 (Repository)
      │                              │                          │
      │  你正在编辑的文件               │  git add 放入             │  git commit 永久存档
      │                              │                          │
      └──────────────────────────────┴──────────────────────────┘
```

### 6.3 每个阶段的标准 Git 工作流

```bash
# 1. 确保在 main 分支且是最新代码
git checkout main
git pull origin main

# 2. 创建功能分支
git checkout -b phase-N-xxx

# 3. 写代码...

# 4. 查看状态
git status

# 5. 添加修改到暂存区
git add .

# 6. 提交
git commit -m "feat: 阶段N - 完成了xxx功能"

# 7. 推送到 GitHub
git push origin phase-N-xxx

# 8. 在 GitHub 上创建 Pull Request，合并到 main

# 9. 本地切回 main，拉取最新代码
git checkout main
git pull origin main

# 10. 删除已完成的功能分支（可选）
git branch -d phase-N-xxx
```

---

## 七、各阶段详细操作步骤

---

### 阶段 0：项目初始化（脚手架搭建）

> **分支**: `phase-0-scaffold`  
> **目标**: 用 Vite 创建 React + TypeScript 项目，确保能运行  
> **知识点**: Vite 脚手架、项目结构认知、npm 包管理

#### 步骤

**1. 创建项目**
```bash
# 在你想放项目的目录下执行
npm create vite@latest movie-finder -- --template react-ts

# 进入项目目录
cd movie-finder
```

**2. 安装依赖**
```bash
npm install
```

**3. 启动开发服务器**
```bash
npm run dev
```

浏览器打开 `http://localhost:5173`，看到 Vite + React 欢迎页面即成功。

**4. 清理模板文件**

删除不需要的模板代码：
- 删除 `src/App.css` 中的默认样式（保留空文件即可）
- 删除 `src/assets/react.svg`（可保留也可删除）
- 清空 `App.tsx` 为最简组件：

```tsx
// src/App.tsx
function App() {
  return (
    <div>
      <h1>Movie Finder</h1>
    </div>
  );
}

export default App;
```

**5. Git 初始化与首次提交**

```bash
# 初始化 Git 仓库（Vite 可能已经帮你做了，检查一下有没有 .git 文件夹）
git init

# 配置用户信息（仅第一次需要）
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"

# 查看状态
git status

# 添加所有文件到暂存区
git add .

# 第一次提交
git commit -m "chore: 初始化项目 - Vite + React + TypeScript 脚手架"

# 关联 GitHub 远程仓库（先在 GitHub 上创建一个空仓库，不要勾选任何初始化选项）
git remote add origin https://github.com/你的用户名/movie-finder.git

# 推送到 GitHub
git push -u origin master
```

#### 涉及指令与含义

| 指令 | 含义 |
|------|------|
| `npm create vite@latest` | 使用 Vite 官方脚手架创建新项目 |
| `npm install` | 根据 package.json 安装所有依赖包 |
| `npm run dev` | 启动 Vite 开发服务器（热更新） |
| `git init` | 在当前目录初始化 Git 仓库，创建 `.git` 隐藏文件夹 |
| `git config --global user.name` | 设置全局 Git 用户名，会记录在每次 commit 中 |
| `git config --global user.email` | 设置全局 Git 邮箱 |
| `git status` | 查看工作区和暂存区的状态：哪些文件改了、哪些已暂存 |
| `git add .` | 把当前目录所有修改过的文件放入暂存区 |
| `git commit -m "..."` | 将暂存区内容提交到仓库，附上说明信息 |
| `git remote add origin <url>` | 把本地仓库和 GitHub 远程仓库关联，"origin" 是别名 |
| `git push -u origin main` | 把本地 main 分支推送到远程 origin，`-u` 建立追踪关系 |

#### 阶段 0 检查清单

- [ ] `npm run dev` 能启动，浏览器能看到页面
- [ ] `git log --oneline` 能看到首次提交记录
- [ ] GitHub 仓库中能看到推送的代码

---

### 阶段 1：TypeScript 类型定义

> **分支**: `phase-1-types`  
> **目标**: 创建电影数据类型，理解 TypeScript interface  
> **知识点**: interface、类型导出/导入

#### 概念讲解

**什么是 interface？**

TypeScript 的核心价值是"类型安全"。`interface` 是定义对象形状（shape）的方式——描述一个对象有哪些属性、每个属性是什么类型。

```typescript
// 定义一个"合同"：Movie 对象必须包含这些属性
interface Movie {
  imdbID: string;   // 电影的唯一 ID
  Title: string;    // 电影名称
  Year: string;     // 上映年份
  Poster: string;   // 海报图片 URL
  Type: string;     // 类型：movie / series / episode
}
```

**为什么要单独放一个 types/movie.ts 文件？**
- 多个组件都需要用到这些类型（单一数据源原则）
- 修改类型时只需要改一个地方
- 项目变大了也容易管理

#### 步骤

**1. 创建功能分支**
```bash
git checkout -b phase-1-types
```

**2. 创建类型定义文件**

新建 `src/types/movie.ts`：

```typescript
export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

export interface MovieDetails extends Movie {
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Runtime: string;
  Released: string;
}
```

**关键知识点：**
- `export`：导出类型，让其他文件可以 `import` 使用
- `extends`：MovieDetails **继承** Movie 的所有属性，再加上自己的属性（DRY 原则）

**3. 在 App.tsx 中导入类型验证**

修改 `src/App.tsx`，用 Movie 类型创建一个测试数据：

```tsx
// src/App.tsx
import { Movie } from './types/movie';

function App() {
  const testMovie: Movie = {
    imdbID: 'tt0111161',
    Title: 'The Shawshank Redemption',
    Year: '1994',
    Poster: 'https://via.placeholder.com/300',
    Type: 'movie',
  };

  return (
    <div>
      <h1>Movie Finder</h1>
      <pre>{JSON.stringify(testMovie, null, 2)}</pre>
    </div>
  );
}

export default App;
```

运行 `npm run dev`，页面会显示测试电影数据的 JSON。

**4. 提交并合并**
```bash
git add .
git commit -m "feat: 添加 Movie 和 MovieDetails 类型定义"
git push origin phase-1-types
```

在 GitHub 上创建 Pull Request 并合并到 main。

```bash
git checkout main
git pull origin main
```

#### 涉及指令与含义

| 指令 | 含义 |
|------|------|
| `git checkout -b phase-1-types` | 创建名为 phase-1-types 的新分支，并切换过去 |
| `git push origin phase-1-types` | 把本地 phase-1-types 分支推送到 GitHub |
| `git checkout main` | 切换回 main 分支 |
| `git pull origin main` | 从 GitHub 拉取 main 分支最新代码并合并到本地 |

#### 阶段 1 检查清单

- [x] `src/types/movie.ts` 文件存在，包含 Movie 和 MovieDetails 接口
- [x] App.tsx 中能正确导入和使用 Movie 类型
- [x] 页面能显示测试数据
- [x] 两个分支都推送到 GitHub

---

### 阶段 2：静态组件 —— MovieCard

> **分支**: `phase-2-movie-card`  
> **目标**: 创建 MovieCard 组件，用硬编码数据验证渲染  
> **知识点**: 函数组件、Props 传参、JSX、组件导入导出

#### 概念讲解

**什么是 Props？**

Props（Properties）是 React 组件之间传递数据的方式，父组件通过属性（attribute）传数据给子组件。

```tsx
// 父组件传递数据
<MovieCard movie={someMovieData} />

// 子组件接收数据
const MovieCard = ({ movie }: { movie: Movie }) => { ... }
```

这就像函数参数——父组件调用子组件时传入参数，子组件用参数渲染内容。

#### 步骤

**1. 创建功能分支**
```bash
git checkout -b phase-2-movie-card
```

**2. 创建 MovieCard 组件**

新建 `src/components/MovieCard.tsx`：

```tsx
import { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div>
      <img
        src={movie.Poster}
        alt={movie.Title}
        style={{ width: '200px', height: '300px', objectFit: 'cover' }}
      />
      <p>{movie.Title}</p>
      <p>{movie.Year}</p>
    </div>
  );
};

export default MovieCard;
```

**代码解析：**
- `interface MovieCardProps`：定义这个组件需要的 Props 类型
- `React.FC<MovieCardProps>`：FC = Function Component，泛型参数指定 Props 类型
- `({ movie })`：解构赋值，从 Props 对象中取出 movie 属性
- `export default MovieCard`：默认导出，方便其他文件导入

**3. 修改 App.tsx 使用 MovieCard**

```tsx
// src/App.tsx
import { Movie } from './types/movie';
import MovieCard from './components/MovieCard';

function App() {
  const testMovies: Movie[] = [
    {
      imdbID: 'tt0111161',
      Title: 'The Shawshank Redemption',
      Year: '1994',
      Poster: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg',
      Type: 'movie',
    },
    {
      imdbID: 'tt0068646',
      Title: 'The Godfather',
      Year: '1972',
      Poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
      Type: 'movie',
    },
  ];

  return (
    <div>
      <h1>Movie Finder</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {testMovies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;
```

**代码解析：**
- `testMovies: Movie[]`：声明一个 Movie 类型的数组
- `.map()`：遍历数组，为每个电影生成一个 MovieCard 组件
- `key={movie.imdbID}`：React 列表渲染必须给每个元素一个唯一 key，用于高效更新

**4. 验证运行**
```bash
npm run dev
```

页面应显示两部电影的卡片。

**5. 提交并合并**
```bash
git add .
git commit -m "feat: 创建 MovieCard 组件，支持电影卡片展示"
git push origin phase-2-movie-card
```

在 GitHub 创建 PR 合并到 main，然后：
```bash
git checkout main
git pull origin main
```

#### 涉及指令与含义

| 指令 | 含义 |
|------|------|
| `git commit -m "feat: ..."` | `feat:` 前缀表示这是一个新功能（feature）的提交 |

#### 阶段 2 检查清单

- [ ] `src/components/MovieCard.tsx` 文件存在
- [ ] MovieCard 能正确接收 Movie 类型的 Props
- [ ] 页面渲染出两张电影卡片
- [ ] 分支已合并到 main

---

### 阶段 3：API 集成 —— SearchMovie

> **分支**: `phase-3-search`  
> **目标**: 创建搜索页面，接入 OMDb API，实现真实电影搜索  
> **知识点**: useState、axios、async/await、try/catch、事件处理

#### 概念讲解

**useState 是什么？**

useState 是 React 最核心的 Hook，让函数组件拥有"记忆"能力——数据变了，页面自动更新。

```tsx
const [searchTerm, setSearchTerm] = useState('');
//    ↑ 当前值     ↑ 修改函数              ↑ 初始值
```

**为什么需要状态？** 普通变量改了不会触发重新渲染，但 state 改了 React 会自动重新渲染组件。

**axios 请求流程：**
```
用户点击 Search → fetchMovies() → axios.get(API_URL) → 等待响应 → setMovies(数据) → 页面重新渲染
```

#### 步骤

**1. 创建功能分支**
```bash
git checkout -b phase-3-search
```

**2. 安装 axios**
```bash
npm install axios
```

**3. 创建 SearchMovie 组件**

新建 `src/components/SearchMovie.tsx`：

```tsx
import { useState } from 'react';
import axios from 'axios';
import MovieCard from './MovieCard';
import { Movie } from '../types/movie';

const SearchMovie = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState('');

  const fetchMovies = async () => {
    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=5228c784&s=${searchTerm}`
      );
      if (response.data.Response === 'True') {
        setMovies(response.data.Search);
        setError('');
      } else {
        setMovies([]);
        setError('No movies found!');
      }
    } catch (err) {
      setError('Failed to fetch movies');
      console.log(err);
    }
  };

  return (
    <div>
      <h1>Movie Search</h1>
      <div>
        <input
          type="text"
          placeholder="Search Movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={fetchMovies}>Search</button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default SearchMovie;
```

**代码解析：**
- `useState('')`：搜索词初始为空字符串
- `useState<Movie[]>([])`：电影列表初始为空数组，泛型 `<Movie[]>` 告诉 TS 这是 Movie 数组
- `async/await`：等待 API 请求完成再继续执行
- `try/catch`：捕获网络错误等异常
- `onChange={(e) => setSearchTerm(e.target.value)}`：输入框每次变化都更新 searchTerm
- `onClick={fetchMovies}`：点击按钮触发搜索
- `{error && <p>...</p>}`：条件渲染，只有 error 非空时才显示

**4. 修改 App.tsx**

```tsx
// src/App.tsx
import SearchMovie from './components/SearchMovie';

function App() {
  return (
    <div>
      <SearchMovie />
    </div>
  );
}

export default App;
```

**5. 验证运行**
```bash
npm run dev
```

搜索 "Batman"、"Star Wars" 等关键词，确认能返回结果。

**6. 提交并合并**
```bash
git add .
git commit -m "feat: 创建 SearchMovie 组件，接入 OMDb API 实现电影搜索"
git push origin phase-3-search
```

GitHub 上创建 PR 合并到 main，再 `git checkout main && git pull origin main`。

#### 涉及指令与含义

| 指令 | 含义 |
|------|------|
| `npm install axios` | 安装 axios HTTP 库，写入 package.json 的 dependencies |

#### 阶段 3 检查清单

- [ ] 输入关键词点击 Search 能搜索到电影
- [ ] 搜索结果以 MovieCard 列表展示
- [ ] 搜不到时有 "No movies found!" 提示
- [ ] 网络错误时有错误提示

---

### 阶段 4：React Router 路由与电影详情页

> **分支**: `phase-4-routing`  
> **目标**: 安装路由、创建电影详情页、实现页面跳转  
> **知识点**: BrowserRouter、Routes、Route、useParams、Link、Navigate、useEffect

#### 概念讲解

**什么是前端路由？**

传统的多页面应用每次跳转都向服务器请求新页面。SPA（单页面应用）通过前端路由，在不刷新页面的情况下切换显示的组件。

```
URL                  →  显示的组件
/movies              →  SearchMovie（搜索页）
/movies/tt0111161    →  ShowMovie（电影详情页）
/                    →  重定向到 /movies
```

**useParams 是什么？**

从 URL 中提取动态参数。例如 `/movies/tt0111161` 中 `tt0111161` 就是 `:id` 参数的值。

**useEffect 是什么？**

在组件渲染后执行"副作用"（side effects）——比如请求 API、操作 DOM。第二个参数 `[id]` 表示当 id 变化时重新执行。

#### 步骤

**1. 创建功能分支**
```bash
git checkout -b phase-4-routing
```

**2. 安装 React Router**
```bash
npm install react-router-dom
```

**3. 创建 ShowMovie 详情页组件**

新建 `src/components/ShowMovie.tsx`：

```tsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { MovieDetails as MovieDetailsType } from '../types/movie';

const ShowMovie = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetailsType | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await axios.get(
          `https://www.omdbapi.com/?apikey=5228c784&i=${id}`
        );
        if (response.data.Response === 'True') {
          setMovie(response.data);
        } else {
          setError('Movie not found');
        }
      } catch (err) {
        setError('Failed to fetch movie details');
        console.log(err);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <div>
      <Link to="/">&larr; Back to Search</Link>
      {movie ? (
        <div>
          <img
            src={movie.Poster}
            alt={movie.Title}
            style={{ width: '300px' }}
          />
          <h1>{movie.Title}</h1>
          <p><strong>Released:</strong> {movie.Released}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Runtime:</strong> {movie.Runtime}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
        </div>
      ) : (
        <p>Loading movie details...</p>
      )}
    </div>
  );
};

export default ShowMovie;
```

**代码解析：**
- `useParams<{ id: string }>()`：从 URL 中获取 id 参数，泛型指定类型
- `useEffect(..., [id])`：id 变化时重新请求电影详情（依赖数组）
- `MovieDetailsType | null`：联合类型，初始值为 null（还没加载到数据）
- `<Link to="/">`：React Router 的导航组件，等同于 `<a>` 但不刷新页面
- `movie ? (...) : (...)`：条件渲染，加载时显示 Loading，加载完后显示详情

**4. 修改 App.tsx 配置路由**

```tsx
// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SearchMovie from './components/SearchMovie';
import ShowMovie from './components/ShowMovie';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/movies" />} />
        <Route path="/movies" element={<SearchMovie />} />
        <Route path="/movies/:id" element={<ShowMovie />} />
      </Routes>
    </Router>
  );
}

export default App;
```

**代码解析：**
- `<Router>`：最外层包裹，提供路由能力
- `<Routes>`：路由规则容器，匹配 URL 并渲染对应组件
- `<Route path="/" element={<Navigate to="/movies" />} />`：访问根路径时重定向到 /movies
- `<Route path="/movies" element={<SearchMovie />} />`：/movies 显示搜索页
- `<Route path="/movies/:id" element={<ShowMovie />} />`：`:id` 是动态参数

**5. 修改 MovieCard 添加跳转链接**

```tsx
// src/components/MovieCard.tsx 中修改
import { Link } from 'react-router-dom';
import { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div>
      <Link to={`/movies/${movie.imdbID}`}>
        <img
          src={movie.Poster}
          alt={movie.Title}
          style={{ width: '200px', height: '300px', objectFit: 'cover' }}
        />
        <p>{movie.Title}</p>
        <p>{movie.Year}</p>
      </Link>
    </div>
  );
};

export default MovieCard;
```

**6. 验证运行**
```bash
npm run dev
```

- 访问 `http://localhost:5173`，应自动重定向到 `/movies`
- 搜索电影后点击卡片，能跳转到详情页
- 详情页有 "Back to Search" 链接可以返回

**7. 提交并合并**
```bash
git add .
git commit -m "feat: 添加 React Router 路由和 ShowMovie 电影详情页"
git push origin phase-4-routing
```

GitHub 创建 PR 合并到 main，然后：
```bash
git checkout main
git pull origin main
```

#### 涉及指令与含义

| 指令 | 含义 |
|------|------|
| `npm install react-router-dom` | 安装 React Router DOM 路由库 |
| 无需新 Git 指令 | — |

#### 阶段 4 检查清单

- [ ] `/` 自动跳转到 `/movies`
- [ ] 搜索电影后结果正常展示
- [ ] 点击电影卡片可跳转到 `/movies/:id`
- [ ] 详情页正确展示电影信息
- [ ] "Back to Search" 能返回搜索页

---

### 阶段 5：Tailwind CSS 美化样式

> **分支**: `phase-5-tailwind`  
> **目标**: 安装 Tailwind CSS，给所有组件添加美观样式  
> **知识点**: Tailwind 原子类、hover/transition 效果、响应式设计

#### 概念讲解

**什么是 Tailwind CSS？**

传统的 CSS 方式：写 HTML，然后在 `.css` 文件中写样式，两者分离。
Tailwind 方式：用预定义的 class 直接在 HTML 中写样式，所见即所得。

```html
<!-- 传统方式 -->
<button class="submit-btn">Submit</button>
<!-- .css 文件中: .submit-btn { background: blue; color: white; padding: 12px; } -->

<!-- Tailwind 方式 -->
<button class="bg-blue-500 text-white px-4 py-3 rounded-lg">Submit</button>
```

优势：
- 不用在 HTML 和 CSS 文件之间来回切换
- class 名是约定好的，团队协作不需要命名规范争论
- 响应式设计很简单：加 `md:`、`lg:` 前缀即可

#### 步骤

**1. 创建功能分支**
```bash
git checkout -b phase-5-tailwind
```

**2. 安装 Tailwind CSS v4**
```bash
npm install tailwindcss @tailwindcss/vite
```

**3. 配置 Vite 插件**

修改 `vite.config.ts`：

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**4. 配置 Tailwind 入口**

修改 `src/index.css`（删除原有内容）：

```css
@import "tailwindcss";
```

修改 `src/App.css`（删除原有内容）：

```css
@import "tailwindcss";
```

**5. 美化 SearchMovie 组件**

```tsx
// src/components/SearchMovie.tsx
import { useState } from 'react';
import axios from 'axios';
import MovieCard from './MovieCard';
import { Movie } from '../types/movie';

const SearchMovie = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState('');

  const fetchMovies = async () => {
    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=5228c784&s=${searchTerm}`
      );
      if (response.data.Response === 'True') {
        setMovies(response.data.Search);
        setError('');
      } else {
        setMovies([]);
        setError('No movies found!');
      }
    } catch (err) {
      setError('Failed to fetch movies');
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-6">
        Movie Search
      </h1>
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search Movies..."
          className="border border-gray-300 p-3 rounded-lg w-96 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          onClick={fetchMovies}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg transition-all"
        >
          Search
        </button>
      </div>
      {error && <p className="text-red-500 font-semibold">{error}</p>}
      <div className="flex flex-wrap justify-center gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default SearchMovie;
```

**Tailwind class 对照表（部分）：**

| class | 含义 |
|-------|------|
| `min-h-screen` | 最小高度 = 屏幕高度 |
| `bg-gray-100` | 背景色浅灰 |
| `p-6` | padding: 1.5rem (24px) |
| `flex` | display: flex |
| `flex-col` | flex-direction: column |
| `items-center` | align-items: center |
| `text-4xl` | font-size: 2.25rem |
| `font-extrabold` | font-weight: 800 |
| `mb-6` | margin-bottom: 1.5rem |
| `gap-4` | gap: 1rem |
| `rounded-lg` | border-radius: 0.5rem |
| `w-96` | width: 24rem (384px) |
| `shadow-sm` | 小阴影 |
| `focus:outline-none` | 聚焦时去掉默认边框 |
| `focus:ring-2` | 聚焦时显示 2px 的环 |
| `hover:bg-blue-600` | 鼠标悬停时背景变深蓝 |
| `transition-all` | 所有属性过渡动画 |

**6. 美化 MovieCard 组件**

```tsx
// src/components/MovieCard.tsx
import { Link } from 'react-router-dom';
import { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div className="bg-white shadow-lg hover:shadow-xl transition-all rounded-lg overflow-hidden w-60">
      <Link to={`/movies/${movie.imdbID}`} className="block">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full h-80 object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="p-4 text-center">
          <p className="text-lg font-semibold text-gray-800">
            {movie.Title}
          </p>
          <p className="text-gray-600">{movie.Year}</p>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
```

**7. 美化 ShowMovie 组件**

```tsx
// src/components/ShowMovie.tsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { MovieDetails as MovieDetailsType } from '../types/movie';

const ShowMovie = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetailsType | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await axios.get(
          `https://www.omdbapi.com/?apikey=5228c784&i=${id}`
        );
        if (response.data.Response === 'True') {
          setMovie(response.data);
        } else {
          setError('Movie not found');
        }
      } catch (err) {
        setError('Failed to fetch movie details');
        console.log(err);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (error) {
    return (
      <p className="p-6 text-red-500 font-semibold">{error}</p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Link
        to="/"
        className="text-blue-500 font-semibold hover:underline"
      >
        &larr; Back to Search
      </Link>
      {movie ? (
        <div className="mt-6 flex flex-col md:flex-row items-center md:items-start gap-8 bg-white shadow-md rounded-lg p-6">
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-80 h-auto rounded-lg shadow-md"
          />
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-gray-800">
              {movie.Title}
            </h1>
            <p className="text-lg text-gray-600">
              <strong>Released:</strong> {movie.Released}
            </p>
            <p className="text-lg text-gray-600">
              <strong>Genre:</strong> {movie.Genre}
            </p>
            <p className="text-lg text-gray-600">
              <strong>Director:</strong> {movie.Director}
            </p>
            <p className="text-lg text-gray-600">
              <strong>Actors:</strong> {movie.Actors}
            </p>
            <p className="text-lg text-gray-600">
              <strong>Runtime:</strong> {movie.Runtime}
            </p>
            <p className="text-lg text-gray-700 mt-4">
              <strong>Plot:</strong> {movie.Plot}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-gray-600 mt-6">Loading movie details...</p>
      )}
    </div>
  );
};

export default ShowMovie;
```

**8. 验证运行**
```bash
npm run dev
```

搜索电影，检查页面样式，包括 hover 效果、响应式布局等。

**9. 提交并合并**
```bash
git add .
git commit -m "feat: 集成 Tailwind CSS，美化全部组件样式"
git push origin phase-5-tailwind
```

GitHub 创建 PR 合并到 main，再 `git checkout main && git pull origin main`。

#### 涉及指令与含义

| 指令 | 含义 |
|------|------|
| `npm install tailwindcss @tailwindcss/vite` | 安装 Tailwind CSS 核心库和 Vite 插件 |

#### 阶段 5 检查清单

- [ ] 搜索页面有背景色、卡片有阴影效果
- [ ] 搜索按钮有 hover 变色效果
- [ ] 电影卡片有 hover 放大效果
- [ ] 电影详情页在移动端是上下布局，桌面端是左右布局

---

### 阶段 6：完整集成与收尾

> **分支**: `phase-6-final`  
> **目标**: 最终检查、确保一切正常、清理代码、打标签  
> **知识点**: 项目收尾、Git Tag

#### 步骤

**1. 创建功能分支**
```bash
git checkout -b phase-6-final
```

**2. 最终检查清单**
- [ ] `index.html` 的 `<title>` 改为 "Movie Finder"
- [ ] 所有 TypeScript 类型正确，无 `any` 类型
- [ ] `import` 路径正确
- [ ] 搜索、跳转、返回功能正常
- [ ] 错误状态有提示
- [ ] 加载状态有 Loading 提示
- [ ] `.gitignore` 包含 `node_modules` 和 `dist`

**3. 确认 index.html 标题**

```html
<title>Movie Finder</title>
```

**4. 验证构建**
```bash
# TypeScript 类型检查 + Vite 构建
npm run build

# 预览构建产物
npm run preview
```

**5. 提交、合并、打标签**
```bash
git add .
git commit -m "chore: 项目收尾 - 完善标题、最终检查"
git push origin phase-6-final
```

GitHub 创建 PR 合并到 main。

```bash
git checkout main
git pull origin main

# 给最终版本打标签
git tag v1.0.0 -m "v1.0.0: Movie Finder 完整版"

# 推送标签到 GitHub
git push origin v1.0.0
```

#### 涉及指令与含义

| 指令 | 含义 |
|------|------|
| `npm run build` | 执行 TypeScript 类型检查 + Vite 生产构建 |
| `npm run preview` | 本地预览构建产物 |
| `git tag v1.0.0 -m "..."` | 在当前位置创建一个标签（里程碑），附上说明 |
| `git push origin v1.0.0` | 把标签推送到 GitHub |

#### 阶段 6 检查清单

- [ ] `npm run build` 构建成功
- [ ] `npm run preview` 预览功能正常
- [ ] Git Tag v1.0.0 已推送到 GitHub

---

## 八、Git 全部命令速查表

### 8.1 基础配置（仅需一次）

| 命令 | 含义 |
|------|------|
| `git config --global user.name "你的名字"` | 设置用户名，出现在每次提交记录中 |
| `git config --global user.email "你的邮箱"` | 设置邮箱，出现在每次提交记录中 |

### 8.2 仓库操作（极高频 ★★★★★）

| 命令 | 含义 |
|------|------|
| `git status` | **最常用**：查看工作区和暂存区的状态 |
| `git add <文件名>` | 把指定文件放入暂存区 |
| `git add .` | 把所有修改过的文件放入暂存区 |
| `git commit -m "feat: 说明"` | 将暂存区内容提交到仓库，附上说明 |
| `git push` | 把本地提交推送到远程仓库（GitHub） |
| `git pull` | 从远程仓库拉取最新代码并合并到本地 |
| `git log --oneline` | 查看简洁版提交历史 |

### 8.3 分支操作（高频 ★★★★）

| 命令 | 含义 |
|------|------|
| `git branch` | 查看所有本地分支（`*` 表示当前分支） |
| `git checkout -b <分支名>` | **创建并切换**到新分支（推荐） |
| `git checkout <分支名>` | 切换到已有分支 |
| `git merge <分支名>` | 将指定分支合并到当前分支 |
| `git branch -d <分支名>` | 删除已合并的分支 |
| `git branch -D <分支名>` | 强制删除分支（即使未合并） |

### 8.4 远程仓库操作（高频 ★★★★）

| 命令 | 含义 |
|------|------|
| `git clone <url>` | 克隆远程仓库到本地（第一次获取项目） |
| `git remote add origin <url>` | 关联远程仓库（"origin" 是别名） |
| `git remote -v` | 查看关联的远程仓库地址 |
| `git push -u origin main` | 首次推送并建立追踪（之后只需 `git push`） |
| `git push origin <分支名>` | 推送指定分支到远程 |

### 8.5 撤销与回退（中频 ★★★）

| 命令 | 含义 |
|------|------|
| `git reset HEAD~1` | 撤销最近一次 commit（改动保留在工作区） |
| `git checkout -- <文件名>` | 丢弃工作区某个文件的修改 |
| `git stash` | 临时保存未提交的改动（切换任务时用） |
| `git stash pop` | 恢复之前 stash 的改动 |

### 8.6 标签与查看（中频 ★★★）

| 命令 | 含义 |
|------|------|
| `git tag v1.0.0 -m "说明"` | 创建一个带说明的标签 |
| `git push origin v1.0.0` | 推送标签到远程仓库 |
| `git diff` | 查看工作区和暂存区的具体差异 |
| `git remote -v` | 查看远程仓库地址 |

### 8.7 Commit Message 规范

```
feat:     新功能
fix:      Bug 修复
docs:     文档修改
style:    代码格式（不影响功能）
refactor: 代码重构（功能不变）
chore:    构建/工具/依赖相关
test:     测试相关
```
