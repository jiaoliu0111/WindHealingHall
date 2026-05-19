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
    slug: 'linen-bedtime-light',
    categoryId: 'sleep',
    title: '睡前半小时，把灯光调成亚麻色',
    excerpt: '不是强迫自己立刻入睡，而是先让房间知道夜晚来了。',
    readingTime: '4 分钟',
    publishedAt: '2026-05-15',
    author: '风愈编辑室',
    imageTone: '亚麻灯罩、床边书、温暖暗光',
    body: ['睡前的光线越像提醒，身体越容易慢慢停靠。', '把主灯关掉，留一盏低处的小灯，给夜晚一个柔软的入口。'],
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
