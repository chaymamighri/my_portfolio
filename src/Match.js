import { faq } from "./faqData.js";

const normalize = (text) =>
  " " + text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();

export const fallback =
  "Je n'ai pas encore de réponse à cette question. Essayez une des suggestions ci-dessous ou contactez Chayma directement.";

// vrai si les deux mots diffèrent d'une seule faute de frappe au maximum
function isClose(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return (
    a.slice(i + 1) === b.slice(i + 1) || // lettre remplacée
    a.slice(i) === b.slice(i + 1) || // lettre oubliée
    a.slice(i + 1) === b.slice(i) // lettre en trop
  );
}

function scoreKeyword(text, words, keyword) {
  const k = normalize(keyword);
  const word = k.trim();
  // les mots très courts doivent être exacts (ui, cv, api...)
  if (word.length <= 3) return words.includes(word) ? word.length : 0;
  if (text.includes(k)) return word.length;
  const typo = word.length >= 6 && words.some((w) => isClose(w.replace(/s$/, ""), word));
  return typo ? word.length - 2 : 0;
}

export function findAnswer(input) {
  const text = normalize(input);
  const words = text.trim().split(" ");
  let best = null;
  let bestScore = 0;
  for (const item of faq) {
    let score = item.keywords.reduce((sum, k) => sum + scoreKeyword(text, words, k), 0);
    // "Bonjour, quelles sont ses compétences ?" doit répondre sur les compétences
    if (item.suggest === false) score /= 100;
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }
  return best ? best.answer : fallback;
}