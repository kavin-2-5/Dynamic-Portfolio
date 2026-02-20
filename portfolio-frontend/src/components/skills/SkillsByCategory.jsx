import { usePortfolio } from '../../context/PortfolioContext';

export default function SkillsByCategory() {
  const { skills } = usePortfolio();

  const grouped = skills.reduce((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  const ordered = Object.keys(grouped).sort((a, b) => {
    if (a === 'Programming Languages') return -1;
    if (b === 'Programming Languages') return 1;
    return a.localeCompare(b);
  });

  return (
    <div className="space-y-6">
      {ordered.map(cat => (
        <section key={cat} className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">{cat}</h3>
          <div className="flex flex-wrap gap-3">
            {grouped[cat].map(s => (
              <span key={s.id} className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">
                {s.name}
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
