type AdSlotProps = {
  label?: string;
};

export default function AdSlot({ label = '内容支持位' }: AdSlotProps) {
  return (
    <aside className="ad-slot" aria-label="内容支持位">
      <p className="eyebrow">{label}</p>
      <p>这里预留给未来的广告、联盟推荐或品牌合作内容。</p>
    </aside>
  );
}
