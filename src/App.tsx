/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  GraduationCap, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  HelpCircle,
  Trophy
} from 'lucide-react';
import { VERB_DATA, INTERROGATIVES, PARTICLES } from './constants';

type Tab = 'reference' | 'exercises' | 'stats';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('reference');
  const [score, setScore] = useState(0);
  const [totalAttempted, setTotalAttempted] = useState(0);

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1A1A1A] font-sans selection:bg-[#5A5A40] selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#1A1A1A]/10 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#5A5A40] rounded-full flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold tracking-tight">LatinGrammar Master</h1>
              <p className="text-[10px] uppercase tracking-widest opacity-60">prima. Band 2 • Lektion 16</p>
            </div>
          </div>
          
          <div className="flex bg-[#EBEBE6] p-1 rounded-full">
            {(['reference', 'exercises', 'stats'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab 
                    ? 'bg-white shadow-sm text-[#5A5A40]' 
                    : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                }`}
              >
                {tab === 'reference' ? 'Grammatik' : tab === 'exercises' ? 'Übungen' : 'Erfolge'}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'reference' && <GrammarReference key="ref" />}
          {activeTab === 'exercises' && (
            <ExerciseArea 
              key="exe" 
              onScoreUpdate={(correct) => {
                setTotalAttempted(prev => prev + 1);
                if (correct) setScore(prev => prev + 1);
              }} 
            />
          )}
          {activeTab === 'stats' && (
            <StatsView 
              key="stats" 
              score={score} 
              total={totalAttempted} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Floating Score for Exercises */}
      {activeTab === 'exercises' && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#1A1A1A] text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 z-50"
        >
          <div className="flex items-center gap-2">
            <Trophy size={18} className="text-yellow-400" />
            <span className="font-mono text-sm">{score} / {totalAttempted}</span>
          </div>
          <div className="h-4 w-[1px] bg-white/20" />
          <button 
            onClick={() => { setScore(0); setTotalAttempted(0); }}
            className="text-xs uppercase tracking-wider opacity-60 hover:opacity-100 transition-opacity"
          >
            Reset
          </button>
        </motion.div>
      )}
    </div>
  );
}

function GrammarReference() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12"
    >
      <section>
        <h2 className="font-serif text-3xl mb-6 italic underline underline-offset-8 decoration-[#5A5A40]/30">Verben: Das Futur</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#1A1A1A]/5">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#5A5A40] mb-4">a- & e-Konjugation</h3>
            <p className="text-sm mb-6 opacity-70 italic">Tempuszeichen: -b- / -bi- / -bu-</p>
            <table className="w-full text-left font-mono text-sm">
              <thead>
                <tr className="border-b border-[#1A1A1A]/10">
                  <th className="pb-2 opacity-40 font-normal">Pers.</th>
                  <th className="pb-2">Latein</th>
                  <th className="pb-2">Deutsch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]/5">
                <tr><td className="py-2 opacity-40">1. Sg.</td><td className="py-2 font-bold">voca-b-o</td><td className="py-2">ich werde rufen</td></tr>
                <tr><td className="py-2 opacity-40">2. Sg.</td><td className="py-2 font-bold">voca-bi-s</td><td className="py-2">du wirst rufen</td></tr>
                <tr><td className="py-2 opacity-40">3. Sg.</td><td className="py-2 font-bold">voca-bi-t</td><td className="py-2">er wird rufen</td></tr>
                <tr><td className="py-2 opacity-40">1. Pl.</td><td className="py-2 font-bold">voca-bi-mus</td><td className="py-2">wir werden rufen</td></tr>
                <tr><td className="py-2 opacity-40">2. Pl.</td><td className="py-2 font-bold">voca-bi-tis</td><td className="py-2">ihr werdet rufen</td></tr>
                <tr><td className="py-2 opacity-40">3. Pl.</td><td className="py-2 font-bold">voca-bu-nt</td><td className="py-2">sie werden rufen</td></tr>
              </tbody>
            </table>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#1A1A1A]/5">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#5A5A40] mb-4">i- & kons. Konjugation</h3>
            <p className="text-sm mb-6 opacity-70 italic">Tempuszeichen: -e- (Ausnahme 1. Sg: -a-)</p>
            <table className="w-full text-left font-mono text-sm">
              <thead>
                <tr className="border-b border-[#1A1A1A]/10">
                  <th className="pb-2 opacity-40 font-normal">Pers.</th>
                  <th className="pb-2">Latein</th>
                  <th className="pb-2">Deutsch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]/5">
                <tr><td className="py-2 opacity-40">1. Sg.</td><td className="py-2 font-bold text-orange-600">audi-a-m</td><td className="py-2">ich werde hören</td></tr>
                <tr><td className="py-2 opacity-40">2. Sg.</td><td className="py-2 font-bold">audi-e-s</td><td className="py-2">du wirst hören</td></tr>
                <tr><td className="py-2 opacity-40">3. Sg.</td><td className="py-2 font-bold">audi-e-t</td><td className="py-2">er wird hören</td></tr>
                <tr><td className="py-2 opacity-40">1. Pl.</td><td className="py-2 font-bold">audi-e-mus</td><td className="py-2">wir werden hören</td></tr>
                <tr><td className="py-2 opacity-40">2. Pl.</td><td className="py-2 font-bold">audi-e-tis</td><td className="py-2">ihr werdet hören</td></tr>
                <tr><td className="py-2 opacity-40">3. Pl.</td><td className="py-2 font-bold">audi-e-nt</td><td className="py-2">sie werden hören</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-[#5A5A40] text-white p-8 rounded-3xl shadow-lg">
          <h3 className="font-serif text-xl mb-4 italic">Hilfsverb: esse</h3>
          <ul className="font-mono space-y-2 text-sm">
            <li>ero <span className="opacity-50">• ich werde sein</span></li>
            <li>eris <span className="opacity-50">• du wirst sein</span></li>
            <li>erit <span className="opacity-50">• er wird sein</span></li>
            <li>erimus <span className="opacity-50">• wir werden sein</span></li>
            <li>eritis <span className="opacity-50">• ihr werdet sein</span></li>
            <li>erunt <span className="opacity-50">• sie werden sein</span></li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#1A1A1A]/5 md:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#5A5A40] mb-4">Interrogativpronomen</h3>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-xs font-bold opacity-40 mb-2 uppercase">Substantivisch</h4>
              <p className="font-serif text-lg">quis? <span className="text-sm font-sans opacity-60">wer?</span></p>
              <p className="font-serif text-lg">quid? <span className="text-sm font-sans opacity-60">was?</span></p>
            </div>
            <div>
              <h4 className="text-xs font-bold opacity-40 mb-2 uppercase">Adjektivisch</h4>
              <p className="font-serif text-lg">qui / quae / quod?</p>
              <p className="text-sm opacity-60">welcher / welche / welches?</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-[#1A1A1A]/5">
            <h4 className="text-xs font-bold opacity-40 mb-4 uppercase">Fragepartikel</h4>
            <div className="flex gap-4">
              <div className="flex-1 p-3 bg-[#F5F5F0] rounded-xl">
                <p className="font-bold">-ne</p>
                <p className="text-[10px] opacity-60">Offen</p>
              </div>
              <div className="flex-1 p-3 bg-[#F5F5F0] rounded-xl">
                <p className="font-bold">nonne</p>
                <p className="text-[10px] opacity-60">Erwartet "Ja"</p>
              </div>
              <div className="flex-1 p-3 bg-[#F5F5F0] rounded-xl">
                <p className="font-bold">num</p>
                <p className="text-[10px] opacity-60">Erwartet "Nein"</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function ExerciseArea({ onScoreUpdate }: { onScoreUpdate: (correct: boolean) => void }) {
  const [currentExerciseIdx, setCurrentExerciseIdx] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [exercises, setExercises] = useState<any[]>([]);

  useEffect(() => {
    // Generate 10 random exercises from the data
    const generated: any[] = [];
    
    // 5 Verb Tense exercises
    const shuffledVerbs = [...VERB_DATA].sort(() => Math.random() - 0.5);
    shuffledVerbs.slice(0, 5).forEach(verb => {
      generated.push({
        type: 'sort',
        question: `Bestimme das Tempus: "${verb.latin}"`,
        options: ['Präsens', 'Imperfekt', 'Futur', 'Perfekt'],
        correct: verb.tense
      });
    });

    // 2 Particle exercises
    generated.push({
      type: 'particle',
      question: 'Welches Partikel erwartet ein "Ja"?',
      options: ['-ne', 'nonne', 'num'],
      correct: 'nonne'
    });
    generated.push({
      type: 'particle',
      question: 'Welches Partikel wird für eine offene Frage an ein Wort angehängt?',
      options: ['-ne', 'nonne', 'num'],
      correct: '-ne'
    });

    // 3 Interrogative exercises
    const shuffledInter = [...INTERROGATIVES].sort(() => Math.random() - 0.5);
    shuffledInter.slice(0, 3).forEach(inter => {
      generated.push({
        type: 'interrogative',
        question: `Was bedeutet "${inter.latin}"?`,
        options: ['wer', 'was', 'welcher', 'warum', 'wie'].filter(o => o !== inter.german).sort(() => Math.random() - 0.5).slice(0, 3).concat(inter.german).sort(),
        correct: inter.german
      });
    });

    setExercises(generated.sort(() => Math.random() - 0.5));
  }, []);

  const handleAnswer = (option: string) => {
    if (feedback) return;
    setSelectedAnswer(option);
    const isCorrect = option === exercises[currentExerciseIdx].correct;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    onScoreUpdate(isCorrect);
  };

  const nextExercise = () => {
    setFeedback(null);
    setSelectedAnswer(null);
    if (currentExerciseIdx < exercises.length - 1) {
      setCurrentExerciseIdx(prev => prev + 1);
    } else {
      // Loop or finish
      setCurrentExerciseIdx(0);
    }
  };

  if (exercises.length === 0) return null;

  const current = exercises[currentExerciseIdx];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto bg-white p-12 rounded-[40px] shadow-xl border border-[#1A1A1A]/5 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1.5 bg-[#F5F5F0]">
        <motion.div 
          className="h-full bg-[#5A5A40]"
          initial={{ width: 0 }}
          animate={{ width: `${((currentExerciseIdx + 1) / exercises.length) * 100}%` }}
        />
      </div>

      <div className="mb-12">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A40] opacity-40">Aufgabe {currentExerciseIdx + 1}</span>
        <h3 className="font-serif text-3xl mt-2 leading-tight">{current.question}</h3>
      </div>

      <div className="grid gap-4">
        {current.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            disabled={feedback !== null}
            className={`group relative p-6 rounded-2xl border-2 text-left transition-all duration-300 ${
              selectedAnswer === option
                ? feedback === 'correct'
                  ? 'bg-green-50 border-green-500 text-green-700'
                  : 'bg-red-50 border-red-500 text-red-700'
                : feedback !== null && option === current.correct
                ? 'bg-green-50 border-green-500/30 text-green-700'
                : 'bg-white border-[#1A1A1A]/5 hover:border-[#5A5A40] hover:bg-[#F5F5F0]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{option}</span>
              {selectedAnswer === option && (
                feedback === 'correct' ? <CheckCircle2 size={20} /> : <XCircle size={20} />
              )}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 flex justify-end"
          >
            <button 
              onClick={nextExercise}
              className="flex items-center gap-2 bg-[#1A1A1A] text-white px-8 py-4 rounded-full font-bold hover:bg-[#5A5A40] transition-colors shadow-lg"
            >
              Nächste Aufgabe <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function StatsView({ score, total }: { score: number, total: number }) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center space-y-8 py-12"
    >
      <div className="relative inline-block">
        <svg className="w-48 h-48 -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="transparent"
            stroke="#EBEBE6"
            strokeWidth="12"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="88"
            fill="transparent"
            stroke="#5A5A40"
            strokeWidth="12"
            strokeDasharray={552.92}
            initial={{ strokeDashoffset: 552.92 }}
            animate={{ strokeDashoffset: 552.92 - (552.92 * percentage) / 100 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-serif italic">{percentage}%</span>
          <span className="text-[10px] uppercase tracking-widest opacity-40">Genauigkeit</span>
        </div>
      </div>

      <div className="max-w-md mx-auto grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-[#1A1A1A]/5">
          <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Richtig</p>
          <p className="text-3xl font-serif">{score}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-[#1A1A1A]/5">
          <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Gesamt</p>
          <p className="text-3xl font-serif">{total}</p>
        </div>
      </div>

      <p className="font-serif text-xl italic opacity-60">
        {percentage >= 80 ? "Optime! Du bist ein wahrer Latein-Meister." : 
         percentage >= 50 ? "Gut gemacht! Bleib dran." : 
         "Übung macht den Meister. Schau dir die Grammatik noch einmal an."}
      </p>
    </motion.div>
  );
}
