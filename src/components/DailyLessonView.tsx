import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  Flame,
  Clock,
  Mic,
  RotateCcw,
  Award,
  ChevronRight,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { Lesson, Question, UserProfile } from '../types';
import { getTopicByName } from '../data/chileanTopics';
import { markLessonCompleted, recordQuestionAnswers } from '../lib/storage';
import { pushUserProgressAirtable } from '../lib/airtable';

interface DailyLessonViewProps {
  lessons: Lesson[];
  profile: UserProfile;
  onUpdateProfile: (p: UserProfile) => void;
  onOpenVoiceMirror: (question: Question) => void;
  onNavigateToExam: () => void;
}

export const DailyLessonView: React.FC<DailyLessonViewProps> = ({
  lessons,
  profile,
  onUpdateProfile,
  onOpenVoiceMirror,
  onNavigateToExam,
}) => {
  // Find recommended lesson (first non-completed or lesson 0)
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState<'reading' | 'quiz' | 'completed'>('reading');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Array<{ question: Question; isCorrect: boolean }>>([]);

  useEffect(() => {
    // Find first uncompleted lesson
    const uncompletedIdx = lessons.findIndex((l) => !profile.lecciones_completadas.includes(l.id));
    if (uncompletedIdx !== -1) {
      setSelectedLessonIndex(uncompletedIdx);
    }
  }, [lessons, profile.lecciones_completadas]);

  const currentLesson = lessons[selectedLessonIndex] || lessons[0];
  const topicInfo = getTopicByName(currentLesson?.tema || 'General');

  const handleStartQuiz = () => {
    setCurrentStep('quiz');
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setQuizScore(0);
    setUserAnswers([]);
  };

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);

    const question = currentLesson.preguntas[currentQuestionIndex];
    const isCorrect = selectedOption === question.correcta;

    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
    }

    setUserAnswers((prev) => [...prev, { question, isCorrect }]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentLesson.preguntas.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      // Quiz Finished!
      setCurrentStep('completed');

      // Update storage and streak
      let updated = recordQuestionAnswers(profile, userAnswers);
      updated = markLessonCompleted(updated, currentLesson.id);
      onUpdateProfile(updated);

      // Async push to Airtable if configured
      pushUserProgressAirtable(updated);
    }
  };

  const isCompleted = profile.lecciones_completadas.includes(currentLesson?.id || '');

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
      
      {/* Top Banner: Today's Recommended Lesson */}
      <div className="relative overflow-hidden rounded-3xl bg-yellow-400 border-2 border-slate-900 p-6 sm:p-8 text-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,1)]">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/20 rounded-full blur-xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-slate-900 text-yellow-400 px-3.5 py-1 rounded-full text-xs font-black mb-3 border border-slate-800">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>Lección Diaria de Hoy • 2-5 min</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2 text-slate-900">
              {currentLesson?.titulo || 'Lección Corta CONASET'}
            </h1>
            <p className="text-slate-800 text-sm sm:text-base max-w-xl font-bold">
              Aprende con chunking: contenido sintetizado del Libro del Conductor para rendir el examen teórico Clase B.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)]">
            <div className="w-12 h-12 rounded-xl bg-yellow-400 border-2 border-slate-900 flex items-center justify-center font-black text-2xl shadow-xs">
              🔥
            </div>
            <div>
              <p className="text-xs text-slate-600 font-bold">Tu Racha Actual</p>
              <p className="text-xl font-black text-slate-900">{profile.racha_actual} Días Seguidos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Selector Tabs (Horizontal Carousel / Grid) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-yellow-500" />
            <span>Módulos de Estudio ({lessons.length})</span>
          </h2>
          <span className="text-xs text-slate-700 dark:text-slate-300 font-bold">
            {profile.lecciones_completadas.length} / {lessons.length} completadas
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {lessons.map((les, idx) => {
            const isDone = profile.lecciones_completadas.includes(les.id);
            const isSelected = idx === selectedLessonIndex;
            return (
              <button
                key={les.id}
                onClick={() => {
                  setSelectedLessonIndex(idx);
                  setCurrentStep('reading');
                }}
                className={`p-3 rounded-2xl border-2 text-left transition-all relative ${
                  isSelected
                    ? 'bg-yellow-400 text-slate-900 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)] scale-102 font-black'
                    : isDone
                    ? 'bg-emerald-100 text-emerald-950 border-slate-900 font-bold shadow-[2px_2px_0px_rgba(15,23,42,1)]'
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-900 font-bold'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-black ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}>
                    L0{idx + 1}
                  </span>
                  {isDone && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-900' : 'text-emerald-600'}`}
                    />
                  )}
                </div>
                <p className="text-xs font-bold line-clamp-1">{les.titulo}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Active Lesson Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-900 p-6 sm:p-8 shadow-[6px_6px_0px_rgba(15,23,42,1)]">
        
        {/* Step 1: Reading View */}
        {currentStep === 'reading' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Header / Meta */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black px-3.5 py-1 rounded-full border-2 border-slate-900 bg-yellow-100 text-slate-900 shadow-[1px_1px_0px_rgba(15,23,42,1)]">
                  {currentLesson.tema}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300 font-bold">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  {currentLesson.duracion_min || 3} min de lectura
                </span>
              </div>

              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-900 bg-emerald-300 px-3 py-1 rounded-full border-2 border-slate-900 shadow-[1px_1px_0px_rgba(15,23,42,1)]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Completada
                </span>
              )}
            </div>

            {/* Lesson Body Content */}
            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 leading-relaxed font-normal text-base sm:text-lg">
              <div className="whitespace-pre-line font-serif sm:font-sans">
                {currentLesson.contenido}
              </div>
            </div>

            {/* Key Takeaways */}
            {currentLesson.puntosClave && currentLesson.puntosClave.length > 0 && (
              <div className="p-5 rounded-2xl bg-yellow-50 dark:bg-yellow-950/30 border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 dark:text-yellow-300 font-black text-sm">
                  <Lightbulb className="w-4 h-4 text-amber-500 fill-amber-400" />
                  <span>Puntos Clave del Examen:</span>
                </div>
                <ul className="space-y-1.5 pl-6 list-disc text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                  {currentLesson.puntosClave.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Bar */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-2 border-slate-100 dark:border-slate-800">
              <button
                onClick={() => onOpenVoiceMirror(currentLesson.preguntas[0])}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-900 dark:text-indigo-200 border-2 border-slate-900 text-xs font-black shadow-[2px_2px_0px_rgba(15,23,42,1)] transition-transform active:translate-y-0.5"
              >
                <Mic className="w-4 h-4 text-indigo-600" />
                <span>Método Espejo (Grabar Audio)</span>
              </button>

              <button
                onClick={handleStartQuiz}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black text-sm border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all"
              >
                <span>Comenzar Práctica ({currentLesson.preguntas.length} Preguntas)</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Practice Quiz */}
        {currentStep === 'quiz' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Quiz Progress Header */}
            <div className="flex items-center justify-between text-xs font-black text-slate-600 dark:text-slate-300">
              <span>
                Pregunta {currentQuestionIndex + 1} de {currentLesson.preguntas.length}
              </span>
              <div className="flex gap-1.5">
                {currentLesson.preguntas.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2.5 rounded-full transition-all border border-slate-900 ${
                      i === currentQuestionIndex
                        ? 'bg-yellow-400 w-8'
                        : i < currentQuestionIndex
                        ? 'bg-emerald-400 w-6'
                        : 'bg-slate-200 dark:bg-slate-700 w-6'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Active Question */}
            {(() => {
              const q = currentLesson.preguntas[currentQuestionIndex];
              const isCorrect = selectedOption === q.correcta;

              return (
                <div className="space-y-6">
                  {/* Double Score Tag if applicable */}
                  {q.doble_puntuacion && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-900 border-2 border-slate-900 shadow-[1px_1px_0px_rgba(15,23,42,1)] text-xs font-black">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                      <span>Pregunta de Doble Puntaje CONASET</span>
                    </div>
                  )}

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                    {q.pregunta}
                  </h3>

                  {/* Multiple Choice Options */}
                  <div className="space-y-3">
                    {[
                      { index: 1, text: q.alternativa_1 },
                      { index: 2, text: q.alternativa_2 },
                      { index: 3, text: q.alternativa_3 },
                    ].map((opt) => {
                      let btnStyle =
                        'bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-900';

                      if (isAnswerSubmitted) {
                        if (opt.index === q.correcta) {
                          btnStyle =
                            'bg-emerald-300 text-slate-900 border-2 border-slate-900 font-black shadow-[2px_2px_0px_rgba(15,23,42,1)]';
                        } else if (opt.index === selectedOption) {
                          btnStyle =
                            'bg-rose-200 text-slate-900 border-2 border-slate-900 line-through font-bold';
                        }
                      } else if (selectedOption === opt.index) {
                        btnStyle =
                          'bg-yellow-300 text-slate-900 border-2 border-slate-900 font-black shadow-[2px_2px_0px_rgba(15,23,42,1)]';
                      }

                      return (
                        <button
                          key={opt.index}
                          onClick={() => handleSelectOption(opt.index)}
                          disabled={isAnswerSubmitted}
                          className={`w-full text-left p-4 sm:p-5 rounded-2xl text-sm sm:text-base font-bold transition-all flex items-start gap-3 ${btnStyle}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 border border-slate-900 ${
                              selectedOption === opt.index
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {opt.index === 1 ? 'A' : opt.index === 2 ? 'B' : 'C'}
                          </span>
                          <span className="flex-1 mt-0.5">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Box after Answer Submission */}
                  {isAnswerSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] space-y-2 ${
                        isCorrect
                          ? 'bg-emerald-100 text-slate-900'
                          : 'bg-rose-100 text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-black text-sm">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                            <span>¡Respuesta Correcta!</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-rose-700" />
                            <span>Respuesta Incorrecta</span>
                          </>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed font-bold">{q.explicacion}</p>
                      <p className="text-[11px] font-black opacity-80 pt-1">
                        Fuente: {q.origen}
                      </p>
                    </motion.div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4">
                    <button
                      onClick={() => onOpenVoiceMirror(q)}
                      className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-700 dark:text-indigo-400 hover:underline"
                    >
                      <Mic className="w-4 h-4" />
                      <span>Grabar explicación con Método Espejo</span>
                    </button>

                    {!isAnswerSubmitted ? (
                      <button
                        onClick={handleSubmitAnswer}
                        disabled={selectedOption === null}
                        className="px-6 py-3 rounded-2xl bg-yellow-400 disabled:opacity-50 hover:bg-yellow-500 text-slate-900 font-black text-sm border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all"
                      >
                        Comprobar Respuesta
                      </button>
                    ) : (
                      <button
                        onClick={handleNextQuestion}
                        className="px-6 py-3 rounded-2xl bg-slate-900 text-white font-black text-sm border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2"
                      >
                        <span>
                          {currentQuestionIndex < currentLesson.preguntas.length - 1
                            ? 'Siguiente Pregunta'
                            : 'Ver Resultado'}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}

        {/* Step 3: Lesson Completed Celebration */}
        {currentStep === 'completed' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-6"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-yellow-400 border-2 border-slate-900 flex items-center justify-center text-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)]">
              <Award className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                ¡Lección Completada!
              </h3>
              <p className="text-slate-700 dark:text-slate-300 text-sm mt-1 font-bold">
                Lograste <strong className="text-emerald-600 font-black">{quizScore} de {currentLesson.preguntas.length}</strong> aciertos. ¡Tu racha aumentó!
              </p>
            </div>

            <div className="inline-flex items-center gap-2 bg-amber-400 border-2 border-slate-900 text-slate-900 px-4 py-2 rounded-2xl text-sm font-black shadow-[2px_2px_0px_rgba(15,23,42,1)]">
              <Flame className="w-5 h-5 text-orange-600 fill-orange-500" />
              <span>Racha actualizada: {profile.racha_actual} Días</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                onClick={() => setCurrentStep('reading')}
                className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-2 border-slate-900 font-black text-sm shadow-[2px_2px_0px_rgba(15,23,42,1)]"
              >
                Releer Lección
              </button>

              <button
                onClick={onNavigateToExam}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all"
              >
                Rendir Simulacro Completo (38 Qs)
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
