const items = [
  'Stone Ground',
  'Sun Cured',
  'Single Origin',
  'No Additives',
  'Lab Tested',
  'Hand Harvested',
  'Family Owned · Est. 1987',
  'Direct from Erode',
];

export function TrustBar() {
  return (
    <section className="bg-earth-700 border-y border-cream-200/10 py-5 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-10 flex items-center gap-10 text-cream-100/80 text-[11px] tracking-widest2 uppercase">
            {item}
            <span className="text-turmeric-300">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
