import { useEffect, useState } from 'react';
import { loadCSV } from '@/lib/csvParser';

export default function Education({ language }) {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    loadCSV('Education.csv').then(data => setSchools(data));
  }, []);

  return (
    <section className="my-16 max-w-4xl mx-auto px-4">
      <h3 className="title">{language === 'fr' ? 'Formation' : 'Education'}</h3>
      <ul className="mt-6 space-y-4">
        {schools.map((s, i) => (
          <li key={i} className="flex flex-col md:flex-row md:justify-between">
            <div>
              <strong>{s['School Name']}</strong>
              {s['Degree Name'] && <span> — {s['Degree Name']}</span>}
            </div>
            <span className="text-sm text-[var(--color-muted)]">
              {s['Start Date']} – {s['End Date'] || (language === 'fr' ? "Aujourd’hui" : "Present")}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
