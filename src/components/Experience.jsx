import { useEffect, useState } from 'react';
import { loadCSV } from '@/lib/csvParser';

export default function Experience({ language }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadCSV('Positions.csv').then(data => {
      // tri décroissant par date de début
      const sorted = data
        .filter(row => row['Company Name'])
        .sort((a, b) => new Date(b['Started On']) - new Date(a['Started On']));
      setJobs(sorted);
    });
  }, []);

  return (
    <section className="my-16 max-w-5xl mx-auto px-4">
      <h3 className="title">{language === 'fr' ? 'Expériences professionnelles' : 'Professional Experience'}</h3>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {jobs.map((job, i) => (
          <article key={i} className="card bg-[var(--color-surface)] rounded-xl p-5 shadow-card transition-transform hover:shadow-cardHover">
            <h4 className="font-title font-medium">{job['Title']}</h4>
            <h5 className="text-sm text-[var(--color-muted)] mb-2">{job['Company Name']} – {job['Location']}</h5>
            <time className="block text-xs text-[var(--color-muted)] mb-3">
              {job['Started On']} – {job['Finished On'] || (language === 'fr' ? 'Présent' : 'Present')}
            </time>
            <p className="text-justify">{job['Description']}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
