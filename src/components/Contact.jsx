import { useEffect, useState } from 'react';
import { loadCSV } from '@/lib/csvParser';

export default function Contact({ language }) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    // Email
    loadCSV('Email Addresses.csv').then(d => {
      const primary = d.find(r => r['Primary'] === 'Yes');
      if (primary) setEmail(primary['Email Address']);
    });

    // Phone
    loadCSV('PhoneNumbers.csv').then(d => {
      const work = d.find(r => r['Type']?.toLowerCase() === 'work');
      if (work) setPhone(work['Number']);
    });
  }, []);

  return (
    <section className="my-16 max-w-4xl mx-auto px-4">
      <h3 className="title">{language === 'fr' ? 'Contact' : 'Contact'}</h3>

      <div className="mt-4 space-y-2 text-lg">
        <p>
          <i className="fas fa-envelope mr-2" />{' '}
          <a href={`mailto:${email}`} className="underline">
            {email}
          </a>
        </p>
        <p>
          <i className="fas fa-phone mr-2" /> {phone}
        </p>
        <p>
          <i className="fab fa-linkedin mr-2" />{' '}
          <a
            href="https://www.linkedin.com/in/elkyv/"
            target="_blank"
            rel="noopener"
            className="underline"
          >
            LinkedIn – Elkyv
          </a>
        </p>
      </div>

      {/* ==== FORMULAIRE ==== (Formspree ou votre endpoint) ==== */}
      <form
        action="https://formspree.io/f/yourFormId"
        method="POST"
        className="mt-6 max-w-lg"
      >
        <div className="mb-4">
          <label className="block mb-1 font-medium">
            {language === 'fr' ? 'Nom' : 'Name'}
          </label>
          <input
            type="text"
            name="name"
            required
            className="w-full rounded border border-[var(--color-muted)] p-2"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium">
            {language === 'fr' ? 'Email' : 'Email'}
          </label>
          <input
            type="email"
            name="_replyto"
            required
            className="w-full rounded border border-[var(--color-muted)] p-2"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium">
            {language === 'fr' ? 'Message' : 'Message'}
          </label>
          <textarea
            name="message"
            rows="4"
            required
            className="w-full rounded border border-[var(--color-muted)] p-2"
          />
        </div>
        <button
          type="submit"
          className="btn-primary flex items-center gap-2"
        >
          <i className="fas fa-paper-plane" />
          {language === 'fr' ? 'Envoyer' : 'Send'}
        </button>
      </form>
    </section>
  );
}
