import { ChangeEvent, useState } from 'react';

const sounds = ['细雨声', '远处风声', '木屋白噪音', '夜晚炉火声'];

export default function HealingToolsPage() {
  const [breathing, setBreathing] = useState(false);
  const [mood, setMood] = useState('');

  function handleMoodChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setMood(event.target.value);
  }

  return (
    <main className="page">
      <section className="tools-layout">
        <div className="tools-intro">
          <p className="eyebrow">Small Tools</p>
          <h1>疗愈工具</h1>
          <p>不需要账号，也不需要准备什么。选择一个小练习，让身体先松一点。</p>
        </div>

        <section className="tool-panel tool-panel--breath">
          <div className={breathing ? 'breath-orb breath-orb--active' : 'breath-orb'} aria-hidden="true" />
          <div>
            <p className="eyebrow">3 分钟呼吸</p>
            <h2>把注意力带回身体</h2>
            <p>{breathing ? '正在进行：吸气 4 拍，停 1 拍，呼气 6 拍。' : '按下按钮，跟着更长的呼气慢慢开始。'}</p>
            <div className="tool-actions">
              <button type="button" onClick={() => setBreathing(true)}>
                开始呼吸
              </button>
              <button type="button" onClick={() => setBreathing(false)}>
                重新开始
              </button>
            </div>
          </div>
        </section>

        <section className="tool-panel">
          <p className="eyebrow">Sleep Sounds</p>
          <h2>睡前声音清单</h2>
          <div className="sound-list">
            {sounds.map((sound) => (
              <label key={sound}>
                <input type="checkbox" />
                {sound}
              </label>
            ))}
          </div>
        </section>

        <section className="tool-panel mood-note">
          <p className="eyebrow">Mood Note</p>
          <h2>今日心情小纸条</h2>
          <label htmlFor="mood-note">今日心情</label>
          <textarea
            id="mood-note"
            value={mood}
            onChange={handleMoodChange}
            placeholder="写下一句今天的感受。"
            rows={5}
          />
          <p>这张小纸条只留在当前浏览器里。</p>
        </section>
      </section>
    </main>
  );
}
