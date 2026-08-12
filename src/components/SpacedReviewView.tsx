import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, CheckCircle2, XCircle, ChevronRight, Lightbulb, Sparkles } from 'lucide-react';
import { Question, UserProfile } from '../types';
import { getSpacedRepetitionQuestions, recordQuestionAnswers } from '../lib/storage';

interface SpacedReviewViewProps {
  profile: UserProfile;
  onUpdateProfile: (p: UserProfile) => void;
}

export const SpacedReviewView: React.FC<SpacedReviewViewProps> = ({
  profile,
  onUpdateProfile,
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const queue = getSpacedRepetitionQuestions(profile);
    setQuestions(queue);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsFinished(false);
  }, []);

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);

    const q = questions[currentIndex];
    const isCorrect = selectedOption === q.correcta;
    if (isCorrect) setScore((prev) => prev + 1);

    // Record in profile
    const updated = recordQuestionAnswers(profile, [{ question: q, isCorrect }]);
    onUpdateProfile(updated);
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-500 flex items-center justify-center text-2xl">
          ✨
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          ¡Sin preguntas pendientes de repaso!
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm">
          Has respondido acertadamente a tus preguntas o aún no registras fallos. Completa más lecciones diarias o simulacros para alimentar el repaso espaciado.
        </p>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const isCorrect = selectedOption === currentQ.correcta;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 border-2 border-slate-900 text-xs font-black shadow-[1px_1px_0px_rgba(15,23,42,1)]">
            <RotateCcw className="w-3.5 h-3.5 text-indigo-600" />
            <span>Repaso Espaciado Inteligente</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            Refuerzo de Preguntas Falladas
          </h1>
        </div>

        <span className="text-xs font-black text-slate-700 dark:text-slate-300">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      {!isFinished ? (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-6">
          <span className="text-xs font-black text-slate-500">
            Tema: {currentQ.tema}
          </span>

          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            {currentQ.pregunta}
          </h2>

          <div className="space-y-3">
            {[
              { idx: 1, text: currentQ.alternativa_1 },
              { idx: 2, text: currentQ.alternativa_2 },
              { idx: 3, text: currentQ.alternativa_3 },
            ].map((opt) => {
              let btnStyle =
                'bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-900';

              if (isAnswerSubmitted) {
                if (opt.idx === currentQ.correcta) {
                  btnStyle =
                    'bg-emerald-300 text-slate-900 border-2 border-slate-900 font-black shadow-[2px_2px_0px_rgba(15,23,42,1)]';
                } else if (opt.idx === selectedOption) {
                  btnStyle =
                    'bg-rose-200 text-slate-900 border-2 border-slate-900 line-through font-bold';
                }
              } else if (selectedOption === opt.idx) {
                btnStyle =
                  'bg-yellow-400 text-slate-900 border-2 border-slate-900 font-black shadow-[2px_2px_0px_rgba(15,23,42,1)]';
              }

              return (
                <button
                  key={opt.idx}
                  onClick={() => handleSelectOption(opt.idx)}
                  disabled={isAnswerSubmitted}
                  className={`w-full text-left p-4 rounded-2xl text-sm font-bold transition-all flex items-start gap-3 ${btnStyle}`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs shrink-0 border border-slate-900 ${
                      selectedOption === opt.idx
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {opt.idx === 1 ? 'A' : opt.idx === 2 ? 'B' : 'C'}
                  </span>
                  <span className="flex-1 mt-0.5">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {isAnswerSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)] space-y-2 text-xs sm:text-sm font-bold ${
                isCorrect
                  ? 'bg-emerald-100 text-slate-900'
                  : 'bg-rose-100 text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 font-black">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>¡Superaste este error anterior!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-700" />
                    <span>Respuesta Incorrecta — Revisa el concepto</span>
                  </>
                )}
              </div>
              <p className="leading-relaxed">{currentQ.explicacion}</p>
            </motion.div>
          )}

          <div className="pt-2 flex justify-end">
            {!isAnswerSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="px-5 py-2.5 rounded-2xl bg-yellow-400 disabled:opacity-50 hover:bg-yellow-500 text-slate-900 font-black text-xs border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)] active:translate-y-0.5"
              >
                Comprobar
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-5 py-2.5 rounded-2xl bg-slate-900 text-white font-black text-xs border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)] flex items-center gap-1.5 active:translate-y-0.5"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border-2 border-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-yellow-400 border-2 border-slate-900 text-slate-900 flex items-center justify-center text-2xl shadow-[2px_2px_0px_rgba(15,23,42,1)]">
            🏆
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Sesión de Repaso Completada
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm font-bold">
            Acertaste <strong className="text-indigo-600 font-black">{score} de {questions.length}</strong> preguntas reforzadas.
          </p>
          <button
            onClick={() => {
              const queue = getSpacedRepetitionQuestions(profile);
              setQuestions(queue);
              setCurrentIndex(0);
              setSelectedOption(null);
              setIsAnswerSubmitted(false);
              setScore(0);
              setIsFinished(false);
            }}
            className="px-6 py-3 rounded-2xl bg-yellow-400 text-slate-900 font-black text-sm border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all"
          >
            Hacer Otro Repaso
          </button>
        </div>
      )}
    </div>
  );
};
