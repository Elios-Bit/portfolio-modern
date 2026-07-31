import { useEffect, useState } from 'react';
import { loadCSV } from '@/lib/csvParser';

export default function Header({ language, setLanguage }) {
  const [profile, setProfile] = useState(null);
  const [bgImg, setBgImg] = useState('/assets/hero-bg.jpg'); // fallback

  useEffect(() => {
    // Chargement du profil (une ligne)
    loadCSV('Profile.csv').then(data => {
      setProfile(data[0]); // première (et unique) ligne

      // on récupère les liens media (les plus récents)
      fetch(`${import.meta.env.BASE_URL}data/Rich_Media.csv`)
        .then(r => r.text())
        .then(txt => {
          const rows = txt.split('\n').filter(l => l);
          // la première ligne contenant "profile‑background‑photo"
          const bgRow = rows.find(l => l.includes('profile‑background‑photo'));
          const avatarRow = rows.find(l => l.includes('profile‑photo'));
          const getUrl = row => row?.split(',')[2]?.trim();
          if (bgRow) setBgImg(getUrl(bgRow));
          const avatarUrl = getUrl(avatarRow);
          if (avatarUrl) document.querySelector('.avatar').src = avatarUrl;
        });
    });
  }, []);

  if (!profile) return null;

  const headlineFr = profile['Headline'];
  const headlineEn = headlineFr; // pour l’exemple, les deux sont identiques ; vous pouvez traduire si vous voulez

  const industryFr = profile['Industry'];
  const industryEn = industryFr;

  return (
    <header
      className="relative flex h-screen w-full items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="absolute inset-0 bg-[rgba(10,116,218,.55)] mix-blend-multiply" />
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl px-4">
        <img
          className="avatar w-36 h-36 rounded-full border-4 border-[var(--color-primary)] mb-4 shadow-xl"
          src="/assets/avatar.jpg"
          alt="Portrait"
        />
        <h1 className="text-4xl font-title font-bold mb-2">
          {profile['First Name']} {profile['Last Name']}
        </h1>

        {/* --------- HEADLINE (FR / EN) --------- */}
        <h2 className={language === 'fr' ? '' : 'hidden'}>
          {headlineFr}
        </h2>
        <h2 className={language === 'en' ? '' : 'hidden'}>
          {headlineEn}
        </h2>

        {/* --------- INDUSTRY BADGE --------- */}
        <div className="mt-2 flex items-center gap-2 bg-[rgba(255,255,255,.15)] rounded-full px-3 py-1 text-sm">
          <i className="fas fa-building" />
          <span className={language === 'fr' ? '' : 'hidden'}>
            {industryFr}
          </span>
          <span className={language === 'en' ? '' : 'hidden'}>
            {industryEn}
          </span>
        </div>

        {/* --------- BUTTONS --------- */}
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <a
            href="/CV_Elie.pdf"
            className="btn-primary flex items-center gap-2"
          >
            <i className="fas fa-file-download" />
            {language === 'fr' ? 'Télécharger le CV' : 'Download CV'}
          </a>
          <a
            href="https://www.linkedin.com/in/elkyv/"
            target="_blank"
            rel="noopener"
            className="btn-secondary flex items-center gap-2"
          >
            <i className="fab fa-linkedin" />
            {language === 'fr' ? 'LinkedIn' : 'LinkedIn'}
          </a>
          <button
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            className="btn-secondary flex items-center gap-2"
          >
            <i className="fas fa-globe" />
            {language === 'fr' ? 'English' : 'Français'}
          </button>
        </div>
      </div>
    </header>
  );
}
