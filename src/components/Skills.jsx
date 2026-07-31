import { useEffect, useState } from 'react';
import { loadCSV } from '@/lib/csvParser';

export default function Skills({ language }) {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    loadCSV('Skills.csv').then(data => setSkills(data.map(r => r['Name'])));
  }, []);

  return (
    <section className="my-16 max-w-5xl mx-auto px-4">
      <h3 className="title">{language === 'fr' ? 'Compétences' : 'Skills'}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="rounded-full bg-[var(--color-primary)] text-white px-3 py-1 text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
