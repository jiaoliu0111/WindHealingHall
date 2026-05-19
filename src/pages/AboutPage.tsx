import AdSlot from '../components/AdSlot';

export default function AboutPage() {
  return (
    <main className="page about-page">
      <section className="about-hero">
        <p className="eyebrow">About</p>
        <h1>关于风愈小厅</h1>
        <p>
          风愈小厅是一份原创自然疗愈杂志，记录草药茶、睡前练习、自然散步、四季厨房和慢生活手账。
        </p>
      </section>

      <section className="about-grid">
        <article>
          <h2>我们发布什么</h2>
          <p>
            我们写安静、实用、可反复阅读的内容：一杯花草茶怎么开始，一个雨天如何入睡，一次十分钟的散步可以观察什么。
          </p>
        </article>
        <article>
          <h2>原创边界</h2>
          <p>
            本站以乡野、纸张、草木、季节和自然光为原创视觉语言，不复刻任何已有角色、场景或设定。
          </p>
        </article>
        <article>
          <h2>品牌合作</h2>
          <p>
            后续会开放品牌合作、联盟推荐、赞助文章和自有付费内容，但所有商业内容都会与正文清楚区分。
          </p>
        </article>
        <article>
          <h2>生活方式参考</h2>
          <p>本站内容用于生活方式参考，不构成医疗建议。如有持续不适，请咨询合格专业人士。</p>
        </article>
      </section>

      <AdSlot />
    </main>
  );
}
