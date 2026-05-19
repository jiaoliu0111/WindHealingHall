# Wind Healing Hall Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first version of Wind Healing Hall / 风愈小厅 as an original countryside natural-healing magazine website with rich sample content, subtle monetization surfaces, and lightweight healing tools.

**Architecture:** Use a static React application with local editorial data, client-side routing, focused reusable components, and no backend dependency. Keep content, layout, page composition, and interactive tools separated so the site can later move to a CMS, ad network, or paid-content system without rewriting the visual experience.

**Tech Stack:** Vite, React, TypeScript, React Router, Vitest, React Testing Library, global CSS with design tokens, Playwright or Browser verification for responsive visual QA.

---

## Scope Check

The approved spec covers one coherent first release: a static content-rich magazine site. The first build intentionally excludes accounts, payments, CMS integration, live ad network integration, and real email provider integration.

## File Structure

Create this structure:

```text
/Users/song/Documents/WindHealingHall/
  .gitignore
  index.html
  package.json
  tsconfig.json
  tsconfig.app.json
  tsconfig.node.json
  vite.config.ts
  src/
    App.tsx
    main.tsx
    data/
      editorial.ts
    components/
      AdSlot.tsx
      ArticleCard.tsx
      CategoryPill.tsx
      Footer.tsx
      Header.tsx
      NewsletterForm.tsx
      SectionHeading.tsx
    pages/
      AboutPage.tsx
      ArticleDetailPage.tsx
      ArticlesPage.tsx
      HealingToolsPage.tsx
      HomePage.tsx
    styles/
      global.css
    test/
      setup.ts
  docs/
    superpowers/
      specs/2026-05-19-wind-healing-hall-design.md
      plans/2026-05-19-wind-healing-hall-implementation.md
```

Responsibilities:

- `src/data/editorial.ts`: all sample categories, articles, daily note, affiliate recommendations, and article lookup helpers.
- `src/components/*`: reusable presentational and layout pieces only.
- `src/pages/*`: page-level composition and page-specific interactions.
- `src/styles/global.css`: design tokens, base typography, responsive layout, utility classes, and component styles.
- `src/test/setup.ts`: browser-like test environment setup.

## Task 1: Scaffold the React App

**Files:**
- Create: `/Users/song/Documents/WindHealingHall/package.json`
- Create: `/Users/song/Documents/WindHealingHall/index.html`
- Create: `/Users/song/Documents/WindHealingHall/vite.config.ts`
- Create: `/Users/song/Documents/WindHealingHall/tsconfig.json`
- Create: `/Users/song/Documents/WindHealingHall/tsconfig.app.json`
- Create: `/Users/song/Documents/WindHealingHall/tsconfig.node.json`
- Create: `/Users/song/Documents/WindHealingHall/.gitignore`
- Create: `/Users/song/Documents/WindHealingHall/src/main.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/App.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/styles/global.css`
- Create: `/Users/song/Documents/WindHealingHall/src/test/setup.ts`

- [ ] **Step 1: Create package and Vite config files**

Create `package.json`:

```json
{
  "name": "wind-healing-hall",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 0.0.0.0",
    "build": "tsc -b && vite build",
    "preview": "vite preview --host 0.0.0.0",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^4.4.1",
    "vite": "^6.3.5",
    "typescript": "~5.8.3",
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "react-router-dom": "^7.6.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/react": "^19.1.4",
    "@types/react-dom": "^19.1.5",
    "jsdom": "^26.1.0",
    "vitest": "^3.1.3"
  }
}
```

Create `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="风愈小厅是关于草药、睡眠、散步、四季饮食和慢生活的原创自然疗愈杂志。"
    />
    <title>风愈小厅 | Wind Healing Hall</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Create `tsconfig.json`:

```json
{
  "files": [],
  "references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.node.json" }]
}
```

Create `tsconfig.app.json`:

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "types": ["vitest/globals"]
  },
  "include": ["src"]
}
```

Create `tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "types": ["vitest"]
  },
  "include": ["vite.config.ts"]
}
```

Create `vite.config.ts`:

```ts
/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    globals: true,
  },
});
```

- [ ] **Step 2: Install dependencies**

Run:

```bash
npm install
```

Expected: `node_modules/` and `package-lock.json` are created from `package.json`.

- [ ] **Step 3: Add test setup**

Create `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 4: Add repository ignore rules**

Create or update `.gitignore`:

```gitignore
node_modules
dist
.DS_Store
docs/.DS_Store
docs/superpowers/.DS_Store
*.local
```

- [ ] **Step 5: Replace starter app with a minimal routing shell**

Set `src/main.tsx`:

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
```

Set `src/App.tsx`:

```tsx
import { Route, Routes } from 'react-router-dom';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<main>风愈小厅</main>} />
    </Routes>
  );
}
```

- [ ] **Step 6: Add base CSS tokens**

Set `src/styles/global.css` with the design tokens from the spec:

```css
:root {
  color: #2f4637;
  background: #faf7ef;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans SC", "PingFang SC", sans-serif;
  --sage: #8faf8a;
  --straw: #efe2c3;
  --linen: #faf7ef;
  --terracotta: #c9794a;
  --mist: #a9c5cc;
  --ink: #2f4637;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

a {
  color: inherit;
}
```

- [ ] **Step 7: Verify scaffold**

Run:

```bash
npm run build
npm test
```

Expected: build succeeds, and Vitest exits successfully even before app tests are added.

- [ ] **Step 8: Commit scaffold**

Run:

```bash
git add .gitignore index.html package.json package-lock.json tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts src
git commit -m "chore: scaffold Wind Healing Hall app"
```

## Task 2: Add Editorial Data and Tests

**Files:**
- Create: `/Users/song/Documents/WindHealingHall/src/data/editorial.ts`
- Create: `/Users/song/Documents/WindHealingHall/src/data/editorial.test.ts`

- [ ] **Step 1: Write failing editorial tests**

Create `src/data/editorial.test.ts`:

```ts
import { articles, categories, getArticleBySlug, getRelatedArticles } from './editorial';

describe('editorial data', () => {
  it('defines the six approved magazine categories', () => {
    expect(categories.map((category) => category.name)).toEqual([
      '睡眠木屋',
      '草药茶室',
      '四季厨房',
      '散步笔记',
      '呼吸练习',
      '乡野手账',
    ]);
  });

  it('includes enough launch articles for a rich first page', () => {
    expect(articles.length).toBeGreaterThanOrEqual(12);
    expect(articles.every((article) => article.slug && article.readingTime)).toBe(true);
  });

  it('finds articles by slug', () => {
    expect(getArticleBySlug('rainy-night-sleep-rituals')?.title).toBe('雨天睡不着时，可以做的五件小事');
  });

  it('returns related articles from the same category without the current article', () => {
    const related = getRelatedArticles('rainy-night-sleep-rituals');
    expect(related.every((article) => article.slug !== 'rainy-night-sleep-rituals')).toBe(true);
    expect(related.length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Run the failing tests**

Run:

```bash
npm test -- src/data/editorial.test.ts
```

Expected: FAIL because `src/data/editorial.ts` does not exist.

- [ ] **Step 3: Implement editorial data**

Create `src/data/editorial.ts` with these exported types and helpers:

```ts
export type CategoryId = 'sleep' | 'herbal' | 'kitchen' | 'walks' | 'breath' | 'notebook';

export type Category = {
  id: CategoryId;
  name: string;
  summary: string;
};

export type Article = {
  slug: string;
  categoryId: CategoryId;
  title: string;
  excerpt: string;
  readingTime: string;
  publishedAt: string;
  author: string;
  imageTone: string;
  featured?: boolean;
  body: string[];
};

export const categories: Category[] = [
  { id: 'sleep', name: '睡眠木屋', summary: '睡前仪式、夜间焦虑与安稳入睡的小练习。' },
  { id: 'herbal', name: '草药茶室', summary: '花草茶、香气和温和的日常饮品。' },
  { id: 'kitchen', name: '四季厨房', summary: '顺着季节吃一点温暖、清淡、舒服的东西。' },
  { id: 'walks', name: '散步笔记', summary: '在城市和乡野之间，重新看见草木与风。' },
  { id: 'breath', name: '呼吸练习', summary: '短冥想、白噪音和三分钟就能开始的放松。' },
  { id: 'notebook', name: '乡野手账', summary: '晨间、房间、纸笔和慢下来的生活秩序。' },
];

export const todayNote = '今晚睡前，把手机放远一点，给窗边留三分钟风声。';

export const articles: Article[] = [
  {
    slug: 'rainy-night-sleep-rituals',
    categoryId: 'sleep',
    title: '雨天睡不着时，可以做的五件小事',
    excerpt: '把雨声留给窗外，把身体慢慢带回被窝里。',
    readingTime: '6 分钟',
    publishedAt: '2026-05-19',
    author: '风愈编辑室',
    imageTone: '雨夜、木窗、温茶、亚麻被褥',
    featured: true,
    body: [
      '雨夜会放大很多声音，也会放大白天没有说完的心事。',
      '先把房间的光线降下来，再让手边只留下水、纸笔和一盏小灯。',
      '如果思绪很多，可以写下三句话：我现在感觉什么，我需要什么，明天再处理什么。',
    ],
  },
  {
    slug: 'chamomile-room-reset',
    categoryId: 'herbal',
    title: '一杯洋甘菊茶之前，先让房间慢下来',
    excerpt: '茶不是魔法，但它可以成为一个温柔的开始。',
    readingTime: '5 分钟',
    publishedAt: '2026-05-18',
    author: '风愈编辑室',
    imageTone: '洋甘菊、木桌、茶杯、纸张纹理',
    featured: true,
    body: ['泡茶前，先收起桌面上最吵的三样东西。', '让水声、杯子和香气成为身体能听懂的信号。'],
  },
  {
    slug: 'late-spring-flower-walk',
    categoryId: 'walks',
    title: '春末散步：观察路边野花的十分钟',
    excerpt: '不必走很远，只要把眼睛放低一点。',
    readingTime: '4 分钟',
    publishedAt: '2026-05-16',
    author: '风愈编辑室',
    imageTone: '小路、野花、浅蓝天空、布鞋',
    featured: true,
    body: ['给自己十分钟，不听播客，也不急着拍照。', '看一朵花如何站在风里，常常比很多建议更有用。'],
  },
  {
    slug: 'three-light-morning-rituals',
    categoryId: 'notebook',
    title: '把早晨变轻的三个小仪式',
    excerpt: '醒来后的前十五分钟，决定一天的边缘是否柔软。',
    readingTime: '5 分钟',
    publishedAt: '2026-05-15',
    author: '风愈编辑室',
    imageTone: '晨光、手账、窗帘、温水',
    body: ['先喝水，再开窗，最后写下今天只需要完成的一件小事。'],
  },
  {
    slug: 'warm-oat-kitchen',
    categoryId: 'kitchen',
    title: '胃口很轻的早晨，可以煮一碗温燕麦',
    excerpt: '让早餐像一条慢慢铺开的毯子。',
    readingTime: '4 分钟',
    publishedAt: '2026-05-14',
    author: '风愈编辑室',
    imageTone: '燕麦、蜂蜜、木勺、陶碗',
    body: ['温热、柔软、简单，是疲惫早晨更容易接受的味道。'],
  },
  {
    slug: 'three-minute-breath',
    categoryId: 'breath',
    title: '三分钟呼吸：把注意力从屏幕带回身体',
    excerpt: '吸气四拍，停一拍，呼气六拍。',
    readingTime: '3 分钟',
    publishedAt: '2026-05-13',
    author: '风愈编辑室',
    imageTone: '风、浅色纸张、圆形节奏',
    body: ['不需要做得完美，只需要让下一次呼气比吸气更长一点。'],
  },
  {
    slug: 'lavender-before-bed',
    categoryId: 'herbal',
    title: '薰衣草香气适合放在哪里',
    excerpt: '香气应该轻轻出现，而不是占满整个房间。',
    readingTime: '4 分钟',
    publishedAt: '2026-05-12',
    author: '风愈编辑室',
    imageTone: '薰衣草、亚麻布、床头柜',
    body: ['把香气放远一点，让它像背景，而不是命令。'],
  },
  {
    slug: 'quiet-desk-evening',
    categoryId: 'notebook',
    title: '晚上的书桌，只留下三样东西',
    excerpt: '少一点物品，心也更容易回家。',
    readingTime: '4 分钟',
    publishedAt: '2026-05-11',
    author: '风愈编辑室',
    imageTone: '书桌、台灯、铅笔、便签',
    body: ['一盏灯、一本本子、一杯水，已经足够让夜晚开始变安静。'],
  },
  {
    slug: 'summer-mint-water',
    categoryId: 'kitchen',
    title: '夏天的薄荷水，不必做得复杂',
    excerpt: '清凉可以很简单，像一片叶子落进杯子里。',
    readingTime: '3 分钟',
    publishedAt: '2026-05-10',
    author: '风愈编辑室',
    imageTone: '薄荷、玻璃杯、厨房窗台',
    body: ['薄荷、温水或凉水、几分钟等待，就是一杯轻盈的下午。'],
  },
  {
    slug: 'city-tree-walk',
    categoryId: 'walks',
    title: '在城市里找一棵熟悉的树',
    excerpt: '重复经过的地方，也可以成为自然观察。',
    readingTime: '5 分钟',
    publishedAt: '2026-05-09',
    author: '风愈编辑室',
    imageTone: '街角树影、长椅、纸袋',
    body: ['每周看同一棵树一次，你会更容易意识到季节正在移动。'],
  },
  {
    slug: 'soft-rain-sound-list',
    categoryId: 'breath',
    title: '适合睡前的柔和声音清单',
    excerpt: '让声音成为边界，而不是刺激。',
    readingTime: '4 分钟',
    publishedAt: '2026-05-08',
    author: '风愈编辑室',
    imageTone: '雨声、窗、旧收音机、被角',
    body: ['雨声、远处风声、低频白噪音，都适合放在很小的音量。'],
  },
  {
    slug: 'simple-herbal-shelf',
    categoryId: 'herbal',
    title: '给新手的三种温和草本',
    excerpt: '从常见、好入口、容易坚持的选择开始。',
    readingTime: '6 分钟',
    publishedAt: '2026-05-07',
    author: '风愈编辑室',
    imageTone: '草本罐、标签、木架',
    body: ['洋甘菊、薄荷、柠檬草，适合作为草本茶室的第一层架子。'],
  },
];

export function getCategory(categoryId: CategoryId) {
  return categories.find((category) => category.id === categoryId);
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string) {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  return articles
    .filter((article) => article.categoryId === current.categoryId && article.slug !== slug)
    .slice(0, 3);
}
```

- [ ] **Step 4: Verify editorial tests pass**

Run:

```bash
npm test -- src/data/editorial.test.ts
```

Expected: PASS for all four editorial tests.

- [ ] **Step 5: Commit editorial data**

Run:

```bash
git add src/data
git commit -m "feat: add editorial content data"
```

## Task 3: Build Routing, Header, Footer, and Shared Components

**Files:**
- Create: `/Users/song/Documents/WindHealingHall/src/components/Header.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/components/Footer.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/components/ArticleCard.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/components/CategoryPill.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/components/SectionHeading.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/components/NewsletterForm.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/components/AdSlot.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/AboutPage.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/ArticleDetailPage.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/ArticlesPage.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/HealingToolsPage.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/HomePage.tsx`
- Modify: `/Users/song/Documents/WindHealingHall/src/App.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/App.test.tsx`

- [ ] **Step 1: Write failing shell tests**

Create `src/App.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App shell', () => {
  it('renders the brand and main navigation', () => {
    render(<App />, { wrapper: MemoryRouter });
    expect(screen.getByText('风愈小厅')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '文章' })).toHaveAttribute('href', '/articles');
    expect(screen.getByRole('link', { name: '疗愈工具' })).toHaveAttribute('href', '/tools');
    expect(screen.getByRole('link', { name: '关于' })).toHaveAttribute('href', '/about');
  });
});
```

- [ ] **Step 2: Run shell test to verify it fails**

Run:

```bash
npm test -- src/App.test.tsx
```

Expected: FAIL because shared shell components and routes do not exist yet.

- [ ] **Step 3: Create shared component APIs**

Implement:

- `Header.tsx` with brand link, desktop navigation, and compact mobile-friendly nav.
- `Footer.tsx` with original-content statement, column links, and collaboration contact copy.
- `ArticleCard.tsx` accepting `{ article, featured?: boolean }`.
- `CategoryPill.tsx` accepting `{ label, active?: boolean, to?: string, onClick?: () => void }`.
- `SectionHeading.tsx` accepting `{ eyebrow, title, description }`.
- `NewsletterForm.tsx` with email input and local success message after submit.
- `AdSlot.tsx` accepting `{ label?: string }` and rendering a quiet sponsored-content frame.

Use named CSS classes in `global.css`; do not introduce a component library.

- [ ] **Step 4: Wire full routes**

Update `src/App.tsx`:

```tsx
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import AboutPage from './pages/AboutPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ArticlesPage from './pages/ArticlesPage';
import HealingToolsPage from './pages/HealingToolsPage';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <div className="site-shell">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/articles/:slug" element={<ArticleDetailPage />} />
        <Route path="/tools" element={<HealingToolsPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
      <Footer />
    </div>
  );
}
```

During this task, create temporary page components that render their page names so route imports compile. Later tasks will replace each page body.

- [ ] **Step 5: Verify shell test passes**

Run:

```bash
npm test -- src/App.test.tsx
npm run build
```

Expected: App shell test passes and the build succeeds.

- [ ] **Step 6: Commit app shell**

Run:

```bash
git add src
git commit -m "feat: add site shell and shared components"
```

## Task 4: Implement the Home Page

**Files:**
- Modify: `/Users/song/Documents/WindHealingHall/src/pages/HomePage.tsx`
- Modify: `/Users/song/Documents/WindHealingHall/src/styles/global.css`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/HomePage.test.tsx`

- [ ] **Step 1: Write failing homepage tests**

Create `src/pages/HomePage.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';

describe('HomePage', () => {
  it('renders the approved hero, today note, categories, tools, and newsletter', () => {
    render(<HomePage />, { wrapper: MemoryRouter });
    expect(screen.getByRole('heading', { name: '风愈小厅' })).toBeInTheDocument();
    expect(screen.getByText('给疲惫的日子，留一盏乡野的灯。')).toBeInTheDocument();
    expect(screen.getByText('今日风信')).toBeInTheDocument();
    expect(screen.getByText('睡眠木屋')).toBeInTheDocument();
    expect(screen.getByText('3 分钟呼吸计时器')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '订阅' })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run homepage test to verify it fails**

Run:

```bash
npm test -- src/pages/HomePage.test.tsx
```

Expected: FAIL because the temporary homepage does not include approved content.

- [ ] **Step 3: Build homepage sections**

Implement `HomePage.tsx` with:

- Full first screen hero using text and CSS-generated countryside illustration shapes: paper panel, herb bundle, sun patch, window line, and field band.
- `今日风信` note using `todayNote`.
- Six category entry cards from `categories`.
- Featured article grid using `articles.filter((article) => article.featured)`.
- Tool preview cards for breathing timer, sleep sound checklist, and mood note.
- Newsletter signup using `NewsletterForm`.

Keep the hero image original and abstract; use no protected names, character references, or lookalike elements.

- [ ] **Step 4: Add homepage styling**

Extend `global.css` with:

- `.hero`, `.hero__content`, `.hero__art`, `.today-note`
- `.category-grid`, `.category-card`
- `.article-grid`, `.tool-preview-grid`
- responsive rules for `max-width: 760px`

Use the spec palette exactly, keep cards at `8px` radius or less, and avoid decorative gradient blobs.

- [ ] **Step 5: Verify homepage**

Run:

```bash
npm test -- src/pages/HomePage.test.tsx
npm run build
```

Expected: homepage test passes and the build succeeds.

- [ ] **Step 6: Commit homepage**

Run:

```bash
git add src/pages/HomePage.tsx src/pages/HomePage.test.tsx src/styles/global.css
git commit -m "feat: build magazine homepage"
```

## Task 5: Implement Article Listing and Article Detail Pages

**Files:**
- Modify: `/Users/song/Documents/WindHealingHall/src/pages/ArticlesPage.tsx`
- Modify: `/Users/song/Documents/WindHealingHall/src/pages/ArticleDetailPage.tsx`
- Modify: `/Users/song/Documents/WindHealingHall/src/styles/global.css`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/ArticlesPage.test.tsx`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/ArticleDetailPage.test.tsx`

- [ ] **Step 1: Write failing article listing tests**

Create `src/pages/ArticlesPage.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ArticlesPage from './ArticlesPage';

describe('ArticlesPage', () => {
  it('filters articles by search text', async () => {
    render(<ArticlesPage />, { wrapper: MemoryRouter });
    await userEvent.type(screen.getByLabelText('搜索文章'), '洋甘菊');
    expect(screen.getByText('一杯洋甘菊茶之前，先让房间慢下来')).toBeInTheDocument();
    expect(screen.queryByText('春末散步：观察路边野花的十分钟')).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Write failing article detail tests**

Create `src/pages/ArticleDetailPage.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ArticleDetailPage from './ArticleDetailPage';

describe('ArticleDetailPage', () => {
  it('renders article content, quiet ad slot, and related articles', () => {
    render(
      <MemoryRouter initialEntries={['/articles/rainy-night-sleep-rituals']}>
        <Routes>
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: '雨天睡不着时，可以做的五件小事' })).toBeInTheDocument();
    expect(screen.getByText('内容支持位')).toBeInTheDocument();
    expect(screen.getByText('继续读下去')).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run article tests to verify they fail**

Run:

```bash
npm test -- src/pages/ArticlesPage.test.tsx src/pages/ArticleDetailPage.test.tsx
```

Expected: FAIL because article pages are still temporary.

- [ ] **Step 4: Implement `ArticlesPage.tsx`**

Add:

- Page heading and intro copy.
- Category filter buttons for all categories plus `全部`.
- Search input with label `搜索文章`.
- Featured article block.
- Filtered article grid using `ArticleCard`.
- Newsletter/sidebar area with popular topic chips.

- [ ] **Step 5: Implement `ArticleDetailPage.tsx`**

Add:

- Slug lookup with `useParams`.
- Friendly not-found state with link back to `/articles`.
- Category, date, author, reading time, title, excerpt, and body paragraphs.
- One `AdSlot` after the opening paragraph with label `内容支持位`.
- One bottom recommendation section with heading `继续读下去`.
- Newsletter callout and affiliate disclosure copy: `推荐内容会保持克制，并与正文清楚区分。`

- [ ] **Step 6: Add article page styling**

Extend `global.css` with:

- `.article-listing`, `.article-toolbar`, `.article-search`
- `.article-detail`, `.article-meta`, `.article-body`
- `.ad-slot`, `.related-grid`
- mobile rules that keep line length comfortable and prevent overlap.

- [ ] **Step 7: Verify article pages**

Run:

```bash
npm test -- src/pages/ArticlesPage.test.tsx src/pages/ArticleDetailPage.test.tsx
npm run build
```

Expected: both article tests pass and the build succeeds.

- [ ] **Step 8: Commit article pages**

Run:

```bash
git add src/pages/ArticlesPage.tsx src/pages/ArticleDetailPage.tsx src/pages/ArticlesPage.test.tsx src/pages/ArticleDetailPage.test.tsx src/styles/global.css
git commit -m "feat: add article browsing and reading pages"
```

## Task 6: Implement Healing Tools Page

**Files:**
- Modify: `/Users/song/Documents/WindHealingHall/src/pages/HealingToolsPage.tsx`
- Modify: `/Users/song/Documents/WindHealingHall/src/styles/global.css`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/HealingToolsPage.test.tsx`

- [ ] **Step 1: Write failing healing tools tests**

Create `src/pages/HealingToolsPage.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HealingToolsPage from './HealingToolsPage';

describe('HealingToolsPage', () => {
  it('runs the breathing timer interaction and saves a local mood note', async () => {
    render(<HealingToolsPage />);
    expect(screen.getByRole('heading', { name: '疗愈工具' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '开始呼吸' }));
    expect(screen.getByText(/正在进行/)).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('今日心情'), '今天想早点休息');
    expect(screen.getByDisplayValue('今天想早点休息')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run tools test to verify it fails**

Run:

```bash
npm test -- src/pages/HealingToolsPage.test.tsx
```

Expected: FAIL because tool interactions are not implemented.

- [ ] **Step 3: Implement the tools page**

Add three sections:

- Breathing timer: button label `开始呼吸`, state text `正在进行：吸气 4 拍，停 1 拍，呼气 6 拍。`, reset button label `重新开始`.
- Sleep sound checklist: checkboxes for `细雨声`, `远处风声`, `木屋白噪音`, `夜晚炉火声`.
- Mood note: textarea label `今日心情`, local state only, helper text `这张小纸条只留在当前浏览器里。`

Do not add account login, cloud persistence, or audio playback in the first version.

- [ ] **Step 4: Add tool page styling**

Extend `global.css` with:

- `.tools-layout`, `.tool-panel`, `.breath-orb`
- `.sound-list`, `.mood-note`
- reduced-motion friendly styles under `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 5: Verify healing tools**

Run:

```bash
npm test -- src/pages/HealingToolsPage.test.tsx
npm run build
```

Expected: tools test passes and the build succeeds.

- [ ] **Step 6: Commit healing tools**

Run:

```bash
git add src/pages/HealingToolsPage.tsx src/pages/HealingToolsPage.test.tsx src/styles/global.css
git commit -m "feat: add lightweight healing tools"
```

## Task 7: Implement About Page, Monetization Components, and Editorial Safety Copy

**Files:**
- Modify: `/Users/song/Documents/WindHealingHall/src/pages/AboutPage.tsx`
- Modify: `/Users/song/Documents/WindHealingHall/src/components/AdSlot.tsx`
- Modify: `/Users/song/Documents/WindHealingHall/src/styles/global.css`
- Create: `/Users/song/Documents/WindHealingHall/src/pages/AboutPage.test.tsx`

- [ ] **Step 1: Write failing About page test**

Create `src/pages/AboutPage.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import AboutPage from './AboutPage';

describe('AboutPage', () => {
  it('states the editorial purpose, originality boundary, collaboration route, and medical disclaimer', () => {
    render(<AboutPage />);
    expect(screen.getByText(/原创自然疗愈杂志/)).toBeInTheDocument();
    expect(screen.getByText(/不复刻任何已有角色、场景或设定/)).toBeInTheDocument();
    expect(screen.getByText(/品牌合作/)).toBeInTheDocument();
    expect(screen.getByText(/不构成医疗建议/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run About test to verify it fails**

Run:

```bash
npm test -- src/pages/AboutPage.test.tsx
```

Expected: FAIL because the About page is still temporary.

- [ ] **Step 3: Implement `AboutPage.tsx`**

Include:

- What Wind Healing Hall is.
- Editorial promise: calm, useful, original countryside natural-healing content.
- Originality statement: `不复刻任何已有角色、场景或设定。`
- Cooperation copy for future sponsored articles, affiliate recommendations, and paid content.
- Medical disclaimer: `本站内容用于生活方式参考，不构成医疗建议。`

- [ ] **Step 4: Refine `AdSlot.tsx`**

Ensure every ad or support slot:

- Uses label `内容支持位` by default.
- Includes copy: `这里预留给未来的广告、联盟推荐或品牌合作内容。`
- Has `aria-label="内容支持位"` for accessibility.

- [ ] **Step 5: Verify About and monetization copy**

Run:

```bash
npm test -- src/pages/AboutPage.test.tsx
npm run build
```

Expected: About page test passes and the build succeeds.

- [ ] **Step 6: Commit About and monetization copy**

Run:

```bash
git add src/pages/AboutPage.tsx src/pages/AboutPage.test.tsx src/components/AdSlot.tsx src/styles/global.css
git commit -m "feat: add about page and monetization copy"
```

## Task 8: Final Responsive QA and Browser Verification

**Files:**
- Modify as needed: `/Users/song/Documents/WindHealingHall/src/styles/global.css`
- Create: `/Users/song/Documents/WindHealingHall/docs/verification/2026-05-19-first-build.md`

- [ ] **Step 1: Run full automated verification**

Run:

```bash
npm test
npm run build
```

Expected: all tests pass and production build succeeds.

- [ ] **Step 2: Start the dev server**

Run:

```bash
npm run dev
```

Expected: Vite prints a local URL such as `http://localhost:5173/`.

- [ ] **Step 3: Verify in browser at desktop and mobile widths**

Open the local URL and check:

- `/` shows the hero, categories, featured articles, tools preview, and newsletter without overlapping text.
- `/articles` search and category filters work.
- `/articles/rainy-night-sleep-rituals` shows article body, quiet ad slot, related articles, and newsletter callout.
- `/tools` breathing interaction, sound checklist, and mood note work.
- `/about` displays originality, collaboration, and disclaimer copy.

Use these viewport targets:

- Desktop: `1440 x 900`
- Tablet: `820 x 1180`
- Mobile: `390 x 844`

- [ ] **Step 4: Record verification**

Create `docs/verification/2026-05-19-first-build.md`:

```markdown
# First Build Verification

Date: 2026-05-19

## Commands

- `npm test`: passed
- `npm run build`: passed
- `npm run dev`: served local site successfully

## Browser QA

- Desktop 1440 x 900: passed
- Tablet 820 x 1180: passed
- Mobile 390 x 844: passed

## Checked Pages

- `/`
- `/articles`
- `/articles/rainy-night-sleep-rituals`
- `/tools`
- `/about`

## Notes

The first build preserves the approved original countryside natural-healing direction, keeps monetization surfaces quiet, and avoids protected names, characters, settings, or recognizable compositions.
```

- [ ] **Step 5: Commit final verification fixes**

Run:

```bash
git add src docs/verification/2026-05-19-first-build.md
git commit -m "test: verify first website build"
```

## Plan Self-Review

Spec coverage:

- Static first release: covered by Tasks 1-8.
- Home page: covered by Task 4.
- Article listing and detail pages: covered by Task 5.
- Healing tools page: covered by Task 6.
- About page: covered by Task 7.
- Sample local editorial data: covered by Task 2.
- Quiet ad and affiliate surfaces: covered by Tasks 5 and 7.
- Responsive visual QA: covered by Task 8.
- Non-infringement rules: covered by Tasks 4, 7, and 8.
- Out-of-scope exclusions: preserved in Tasks 1-8 by avoiding accounts, payments, CMS, real ads, and real email integration.

Placeholder scan:

- The plan contains no unfinished sections, deferred requirements, or undefined functions.

Type consistency:

- `CategoryId`, `Category`, and `Article` are defined in Task 2 and reused consistently in later tasks.
- Route paths are defined in Task 3 and used consistently in later tasks.
