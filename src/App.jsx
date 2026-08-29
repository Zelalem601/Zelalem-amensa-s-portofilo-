
import React from 'react';
import { Terminal, Cpu } from 'lucide-react';

const App = () => {
  return (
    <div className="min-h-screen p-8 flex flex-col items-center justify-center">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Zelalem Amensa</h1>
        <p className="text-xl text-slate-400">Full-Stack Software Engineer</p>
      </header>

      <main className="max-w-2xl w-full space-y-8 flex-grow">
        <section className="bg-slate-900 p-6 rounded-lg border border-slate-800">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Terminal size={24} className="text-blue-500" />
            Core Projects
          </h2>
          <ul className="list-disc list-inside space-y-3 text-slate-300">
            <li>
              <strong className="text-slate-100">Hotel Audit System:</strong> Full-stack automated financial reconciliation platform.
            </li>
            <li>
              <strong className="text-slate-100">Fetan Bingo:</strong> Telegram Mini App with automated user verification.
            </li>
          </ul>
        </section>
      </main>

      <footer className="mt-12 text-center">
        <div className="text-xs text-slate-600 mt-6">
          © {new Date().getFullYear()} Zelalem Amensa. Engineered with React & Tailwind CSS.
        </div>
      </footer>
    </div>
  );
};

export default App;