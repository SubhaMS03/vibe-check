import Link from "next/link";
import { GENRES, type Genre } from "../lib/puzzles";

export default function Home() {
  const genres = Object.entries(GENRES) as [Genre, typeof GENRES[Genre]][];

  return (
    <main className="min-h-screen flex flex-col max-w-xl mx-auto px-4">
      <nav className="border-b-2 border-black py-5 text-center">
        <div className="font-black text-2xl uppercase tracking-widest">Vibe Check</div>
        <div className="font-mono text-xs opacity-50 mt-1">Daily emoji puzzle · Pick your vibe</div>
      </nav>

      <div className="flex-1 py-10">
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">🎯</div>
          <h1 className="font-black text-3xl uppercase tracking-tight mb-2">What&apos;s Your Vibe Today?</h1>
          <p className="font-mono text-sm opacity-60">Pick a genre. Guess the emoji puzzle. New puzzles every day.</p>
        </div>

        <div className="grid grid-cols-2 gap-0 mb-10">
          {genres.map(([key, genre]) => (
            <Link
              key={key}
              href={`/play?genre=${key}`}
              className="border-2 border-black p-6 -mt-[2px] -ml-[2px] hover:bg-black hover:text-white transition-colors group text-center"
            >
              <div className="text-5xl mb-3">{genre.emoji}</div>
              <div className="font-black text-lg uppercase tracking-widest mb-1">{genre.label}</div>
              <div className="font-mono text-xs opacity-60 group-hover:opacity-80">{genre.description}</div>
            </Link>
          ))}
        </div>

        <div className="border-2 border-black p-5">
          <div className="font-black uppercase tracking-widest text-sm mb-3 border-b-2 border-black pb-3">How to Play</div>
          <div className="space-y-2 font-mono text-sm opacity-70">
            <div className="flex gap-3"><span>1.</span><span>Pick the genre that matches your mood</span></div>
            <div className="flex gap-3"><span>2.</span><span>Look at the emoji clue</span></div>
            <div className="flex gap-3"><span>3.</span><span>Choose the right answer from 4 options</span></div>
            <div className="flex gap-3"><span>4.</span><span>3 wrong guesses = game over</span></div>
            <div className="flex gap-3"><span>5.</span><span>Come back tomorrow for new puzzles!</span></div>
          </div>
        </div>
      </div>

      <footer className="border-t-2 border-black py-5 text-center">
        <span className="font-mono text-xs opacity-40">Vibe Check · A new puzzle every day</span>
      </footer>
    </main>
  );
}
