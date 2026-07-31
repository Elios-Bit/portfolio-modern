import { useEffect, useState } from 'react';
import { loadCSV } from '@/lib/csvParser';

export default function FollowedCompanies({ language }) {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    loadCSV('Company Follows.csv').then(data => setCompanies(data));
  }, []);

  return (
    <section className="my-16 max-w-5xl mx-auto px-4">
      <h3 className="title">
        {language === 'fr' ? 'Organisations suivies' : 'Followed Companies'}
      </h3>

      <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {companies.map((c, i) => (
          <li
            key={i}
            className="flex items-center gap-2 rounded-lg bg-[var(--color-surface)] p-3 shadow-card"
          >
            <img
              src="/assets/logo-placeholder.png"
              alt={`${c['Organization']} logo`}
              className="w-8 h-8 object-contain"
            />
            <span className="text-sm">{c['Organization']}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
