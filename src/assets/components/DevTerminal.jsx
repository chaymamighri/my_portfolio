import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

// Modifie ici les commandes et leurs réponses.
const commands = [
  { cmd: "git status", output: "✅ Available for work\nOpen to: full-time · freelance\nMode: remote · hybrid · on-site" },
  { cmd: "git add .", output: "📦 Skills and motivation staged" },
  {
    cmd: 'git commit -m "Ready for new challenges, keep learning, keep growing."',
    output: "✨ 1 new goal committed",
  },
  { cmd: "git push", output: "🚀Pushed with full energy!" },
];

export default function DevTerminal() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);

  const { cmd, output } = commands[index];
  const done = reduce || typed >= cmd.length;

  // La commande s'écrit lettre par lettre.
  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setTyped((t) => t + 1), 45);
    return () => clearTimeout(timer);
  }, [typed, done]);

  const next = () => {
    setTyped(0);
    setIndex((i) => (i + 1) % commands.length);
  };

  return (
    <div
      className="mt-3 overflow-hidden rounded-xl border border-emerald-500/40
        bg-slate-950 text-left font-mono text-[11px] shadow-lg shadow-emerald-500/25"
    >
      {/* Barre du haut avec les trois points */}
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-900 px-2.5 py-2"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
        <span className="ml-2 text-[10px] text-slate-400">bash</span>
        <span className="ml-auto text-[10px] text-slate-400">
          {index + 1}/{commands.length}
        </span>
      </div>

      <div className="p-2.5">
        <div className="min-h-[86px] leading-4">
          <p className="break-words text-emerald-400">
            $ {done ? cmd : cmd.slice(0, typed)}
            <span className="ml-0.5 animate-pulse motion-reduce:animate-none">
              ▋
            </span>
          </p>
          {done && <p className="mt-1 whitespace-pre-line text-slate-200">{output}</p>}
        </div>

        <span aria-live="polite" className="sr-only">
          {cmd} : {output}
        </span>

        {/* Bouton Entrée, en bas à droite */}
        <button
          type="button"
          onClick={next}
          aria-label="Run next command"
          className="ml-auto mt-1 flex h-7 w-10 items-center justify-center rounded-md
          border border-slate-700 text-base text-emerald-400 transition
          hover:border-emerald-400 hover:bg-emerald-500/10 active:scale-95
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          ↵
        </button>
      </div>
    </div>
  );
}