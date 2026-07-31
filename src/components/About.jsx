import { useEffect, useState } from 'react';
import { loadCSV } from '@/lib/csvParser';

export default function About({ language }) {
  const [summary, setSummary] = useState('');

  useEffect(() => {
    loadCSV('Profile.csv').then(data => {
      const txt = data[0]['Summary'] || '';
      setSummary(txt);
    });
  }, []);

  // Le texte du résumé contient déjà les deux langues séparées par « ⸻ ».
  const [fr, en] = summary.split('⸻');

  return (
    <section className="my-16 max-w-4xl mx-auto px-4">
      <h3 className="title">{language === 'fr' ? 'À propos de moi' : 'About Me'}</h3>
      <p className="mt-4 text-justify leading-relaxed text-[var(--color-muted)]">
        {language === 'fr' ? fr?.trim() : en?.trim()}
      </p>
    </section>
  );
}
