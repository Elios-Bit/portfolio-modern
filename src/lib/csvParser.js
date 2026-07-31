import Papa from 'papaparse';

/**
 * Charge un CSV depuis le dossier public/data et renvoie un tableau d'objets.
 * @param {string} fileName   ex: "Profile.csv"
 * @returns {Promise<Array<Object>>}
 */
export async function loadCSV(fileName) {
  const response = await fetch(`${import.meta.env.BASE_URL}data/${fileName}`);
  const csvText = await response.text();

  // Papa configuration : ignore les lignes vides, conserve les en‑têtes
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      trimHeaders: true,
      complete: results => resolve(results.data),
      error: err => reject(err)
    });
  });
}
