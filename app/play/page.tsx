'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getDailyPuzzle, getPuzzleDay, GENRES, type Genre, type Puzzle } from '../../lib/puzzles';

const STORAGE_KEY = 'vibecheck_results';
const MAX_WRONG = 3;

interface StoredResult {
  puzzleId: string;
  date: string;
  won: boolean;
  attempts: number;
}

function GameContent() {
  const params = useSearchParams();
  const genre = (params.get('genre') as Genre) || 'spiritual';
  const genreInfo = GENRES[genre] || GENRES.spiritual;

  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [wrongGuesses, setWrongGuesses] = useState<string[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [alreadyPlayed, setAlreadyPlayed] = useState(false);
  const [streak, setStreak] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  useEffect(() => {
    const p = getDailyPuzzle(genre);
    setPuzzle(p);

    const stored = localStorage.getItem(STORAGE_KEY);
    const results: StoredResult[] = stored ? JSON.parse(stored) : [];
    const today = new Date().toDateString();
    const todayResult = results.find(r => r.puzzleId === p.id && r.date === today);

    if (todayResult) {
      setAlreadyPlayed(true);
      setGameOver(true);
      setWon(todayResult.won);
    }

    // streak = days played in a row
    let s = 0;
    const now = new Date();
    for (let i = 0; i < 60; i++) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const found = results.find(r => r.date === d.toDateString());
      if (found) s++;
      else if (i > 0) break;
    }
    setStreak(s);
  }, [genre]);

  const handleGuess = (option: string) => {
    if (gameOver || !puzzle) return;
    setSelected(option);

    if (option === puzzle.answer) {
      setWon(true);
      setGameOver(true);
      saveResult(true, wrongGuesses.length + 1);
    } else {
      const newWrong = [...wrongGuesses, option];
      setWrongGuesses(newWrong);
      setShakeKey(k => k + 1);
      if (newWrong.length >= MAX_WRONG) {
        setGameOver(true);
        setWon(false);
        saveResult(false, MAX_WRONG);
      }
    }
  };

  const saveResult = (didWin: boolean, attempts: number) => {
    if (!puzzle) return;
    const stored = localStorage.getItem(STORAGE_KEY);
    const results: StoredResult[] = stored ? JSON.parse(stored) : [];
    const today = new Date().toDateString();
    if (!results.find(r => r.puzzleId === puzzle.id && r.date === today)) {
      results.push({ puzzleId: puzzle.id, date: today, won: didWin, attempts });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    }
  };

  const handleShare = () => {
    if (!puzzle) return;
    const day = getPuzzleDay();
    const hearts = won
      ? '✅' + '❌'.repeat(wrongGuesses.length)
      : '❌'.repeat(MAX_WRONG);
    const text = `Vibe Check #${day} — ${genreInfo.label}\n${puzzle.emojis}\n${hearts}\n${won ? `Got it in ${wrongGuesses.length + 1} tries!` : 'Lost this one...'}\nvibecheck.app`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!puzzle) return null;

  const heartsLeft = MAX_WRONG - wrongGuesses.length;

  return (
    <main className="min-h-screen flex flex-col max-w-xl mx-auto px-4">
      {/* NAV */}
      <nav className="border-b-2 border-black py-4 flex items-center justify-between">
        <Link href="/" className="font-black text-lg uppercase tracking-widest">Vibe Check</Link>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs border-2 border-black px-2 py-1">{genreInfo.emoji} {genreInfo.label}</span>
          <span className="font-mono text-xs opacity-50">{streak} 🔥</span>
        </div>
      </nav>

      <div className="flex-1 py-8">
        {/* Puzzle number + hearts */}
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-xs opacity-40">Puzzle #{getPuzzleDay()}</span>
          <div className="flex gap-1">
            {Array.from({ length: MAX_WRONG }).map((_, i) => (
              <span key={i} className="text-xl">{i < heartsLeft && !gameOver ? '❤️' : '🖤'}</span>
            ))}
          </div>
        </div>

        {/* Emoji display */}
        <div
          key={shakeKey}
          className={`border-2 border-black p-8 text-center mb-6 ${shakeKey > 0 && !won ? 'shake' : ''}`}
        >
          <div className="font-mono text-xs uppercase tracking-widest opacity-40 mb-4">Decode these emojis</div>
          <div className="emoji-display mb-4">{puzzle.emojis}</div>
          <div className="font-mono text-xs opacity-50 italic">Hint: {puzzle.hint}</div>
        </div>

        {/* Options */}
        {!gameOver ? (
          <div className="grid grid-cols-1 gap-0 mb-6">
            {puzzle.options.map((option, i) => {
              const isWrong = wrongGuesses.includes(option);
              return (
                <button
                  key={option}
                  onClick={() => handleGuess(option)}
                  disabled={isWrong}
                  className={`border-2 border-black px-6 py-4 text-left font-bold uppercase tracking-wide text-sm transition-colors -mt-[2px]
                    ${isWrong
                      ? 'bg-gray-100 opacity-40 line-through cursor-not-allowed'
                      : 'hover:bg-black hover:text-white cursor-pointer'
                    }`}
                >
                  <span className="opacity-40 mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>
                  {option}
                </button>
              );
            })}
          </div>
        ) : (
          /* Result */
          <div className="border-2 border-black mb-6">
            <div className={`px-6 py-5 text-center ${won ? 'bg-black text-white' : 'bg-gray-100'}`}>
              <div className="text-4xl mb-2">{won ? '🎉' : '😞'}</div>
              <div className="font-black text-2xl uppercase tracking-widest">
                {won ? 'Correct!' : 'Better luck tomorrow'}
              </div>
              {won && <div className="font-mono text-sm opacity-70 mt-1">Solved in {wrongGuesses.length + 1} {wrongGuesses.length === 0 ? 'try' : 'tries'}</div>}
            </div>
            <div className="p-6">
              <div className="font-mono text-xs uppercase tracking-widest opacity-40 mb-2">The answer was</div>
              <div className="font-black text-2xl mb-4">{puzzle.answer}</div>
              <div className="flex gap-3">
                <button onClick={handleShare} className="flex-1 border-2 border-black py-3 font-black uppercase tracking-widest text-sm hover:bg-black hover:text-white transition-colors">
                  {copied ? '✓ Copied!' : 'Share Result'}
                </button>
                <Link href="/" className="border-2 border-black px-4 py-3 font-bold uppercase text-sm hover:bg-black hover:text-white transition-colors">
                  ← Vibes
                </Link>
              </div>
              {alreadyPlayed && (
                <p className="font-mono text-xs opacity-40 text-center mt-4">You already played today. New puzzle tomorrow!</p>
              )}
            </div>
          </div>
        )}

        {/* Other genres */}
        {!gameOver && (
          <div className="border-2 border-black p-4">
            <div className="font-mono text-xs uppercase tracking-widest opacity-40 mb-3">Also play today</div>
            <div className="flex gap-2 flex-wrap">
              {(Object.entries(GENRES) as [Genre, typeof GENRES[Genre]][])
                .filter(([k]) => k !== genre)
                .map(([k, g]) => (
                  <Link key={k} href={`/play?genre=${k}`} className="border-2 border-black px-3 py-1 font-mono text-xs hover:bg-black hover:text-white transition-colors">
                    {g.emoji} {g.label}
                  </Link>
                ))}
            </div>
          </div>
        )}

        {/* Countdown after game over */}
        {gameOver && <NextPuzzleTimer />}
      </div>

      <footer className="border-t-2 border-black py-5 text-center">
        <Link href="/" className="font-mono text-xs opacity-40 hover:opacity-100">← Back to all vibes</Link>
      </footer>
    </main>
  );
}

function NextPuzzleTimer() {
  const [timeLeft, setTimeLeft] = useState('');
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      const diff = tomorrow.getTime() - now.getTime();
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${h}h ${m}m ${s}s`);
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="border-2 border-black p-4 text-center mt-4">
      <div className="font-mono text-xs uppercase tracking-widest opacity-40 mb-1">Next puzzle in</div>
      <div className="font-black text-2xl">{timeLeft}</div>
    </div>
  );
}

export default function PlayPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono">Loading...</div>}>
      <GameContent />
    </Suspense>
  );
}
