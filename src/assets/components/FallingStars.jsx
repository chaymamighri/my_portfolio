import { useReducedMotion } from "motion/react";

// Positions calculées une seule fois : elles ne changent pas à chaque rendu.
const STARS = Array.from({ length: 35 }, (_, i) => ({
  left: (i * 37.7) % 100, // position horizontale (%)
  size: 8 + ((i * 7) % 9), // 8 à 16 px
  duration: 8 + ((i * 5) % 9), // 8 à 16 s
  delay: -((i * 2.3) % 16), // négatif : étoiles déjà réparties au chargement
  opacity: 0.35 + ((i * 3) % 5) * 0.1, // 0.35 à 0.75
  drift: ((i * 13) % 41) - 20, // léger décalage latéral (px)
  symbol: i % 3 === 0 ? "✧" : "✦",
}));

export default function FallingStars() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <style>{`
        @keyframes star-fall {
          from { transform: translate3d(0, -5%, 0); }
          to   { transform: translate3d(var(--drift), 105%, 0); }
        }
      `}</style>

      {STARS.map((star, i) => (
        // La colonne fait toute la hauteur : 105% = bas de la section.
        <div
          key={i}
          className={`absolute inset-y-0 ${i % 2 ? "hidden sm:block" : ""}`}
          style={{
            left: `${star.left}%`,
            "--drift": `${star.drift}px`,
            animation: `star-fall ${star.duration}s linear ${star.delay}s infinite`,
          }}
        >
          <span
            className="block leading-none text-emerald-500 dark:text-emerald-300"
            style={{ fontSize: star.size, opacity: star.opacity }}
          >
            {star.symbol}
          </span>
        </div>
      ))}
    </div>
  );
}