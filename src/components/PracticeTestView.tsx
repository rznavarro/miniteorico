import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ClipboardList,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Award,
  BarChart2,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  ShieldAlert,
  Play,
  Zap,
} from 'lucide-react';
import { Question, UserProfile, ExamResult } from '../types';
import { getAllQuestions } from '../data/initialBank';
import { CHILEAN_TOPICS } from '../data/chileanTopics';
import { saveExamResult, recordQuestionAnswers } from '../lib/storage';

interface PracticeTestViewProps {
  profile: UserProfile;
  onUpdateProfile: (p: UserProfile) => void;
}

export const PracticeTestView: React.FC<PracticeTestViewProps> = ({
  profile,
  onUpdateProfile,
}) => {
  const [examState, setExamState] = useState<'setup' | 'running' | 'completed'>('setup');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({}); // questionIndex -> selectedOption (1,2,3)
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(45 * 60); // 45 mins
  const [isStrictExam, setIsStrictExam] = useState(true);
  const [lastExamResult, setLastExamResult] = useState<ExamResult | null>(null);

  // Timer effect during exam
  useEffect(() => {
    if (examState !== 'running') return;

    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examState]);

  const handleStartExam = (length: number = 38, strict: boolean = true) => {
    const all = getAllQuestions();
    // Shuffle and pick
    const shuffled = [...all].sort(() => 0.5 - Math.random());
    
    // Ensure we have 38 items (duplicate/repeat if bank has less)
    let selected: Question[] = [];
    while (selected.length < length) {
      selected = [...selected, ...shuffled].slice(0, length);
    }

    setExamQuestions(selected);
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeftSeconds(length === 38 ? 45 * 60 : 15 * 60);
    setIsStrictExam(strict);
    setExamState('running');
  };

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  const handleFinishExam = () => {
    // Calculate Score with double-weight rules
    let totalPointsScored = 0;
    let maxPossiblePoints = 0;
    let totalCorrectCount = 0;

    const topicDesglose: Record<string, { correctas: number; total: number; porcentaje: number }> = {};
    CHILEAN_TOPICS.forEach((t) => {
      topicDesglose[t.name] = { correctas: 0, total: 0, porcentaje: 0 };
    });

    const recordedAnswers: Array<{ question: Question; isCorrect: boolean }> = [];

    examQuestions.forEach((q, idx) => {
      const userSelected = answers[idx];
      const isCorrect = userSelected === q.correcta;
      const weight = q.doble_puntuacion ? 2 : 1;

      maxPossiblePoints += weight;
      if (isCorrect) {
        totalPointsScored += weight;
        totalCorrectCount += 1;
      }

      recordedAnswers.push({ question: q, isCorrect });

      const tName = q.tema || 'General';
      if (!topicDesglose[tName]) {
        topicDesglose[tName] = { correctas: 0, total: 0, porcentaje: 0 };
      }
      topicDesglose[tName].total += 1;
      if (isCorrect) {
        topicDesglose[tName].correctas += 1;
      }
    });

    // Calculate topic percentages
    Object.keys(topicDesglose).forEach((key) => {
      const item = topicDesglose[key];
      item.porcentaje = item.total > 0 ? Math.round((item.correctas / item.total) * 100) : 0;
    });

    // Pass threshold in Chile CONASET: 38/45 pts or 33 correct questions
    const isApproved = totalPointsScored >= 38 || totalCorrectCount >= 33;
    const timeSpent = (examQuestions.length === 38 ? 45 * 60 : 15 * 60) - timeLeftSeconds;

    const result: ExamResult = {
      id: `sim_${Date.now()}`,
      fecha: new Date().toLocaleDateString('es-CL'),
      puntaje: totalPointsScored,
      puntajeMaximo: maxPossiblePoints,
      totalPreguntas: examQuestions.length,
      correctasCount: totalCorrectCount,
      aprobado: isApproved,
      tiempoSegundos: timeSpent,
      desgloseTema: topicDesglose,
    };

    setLastExamResult(result);
    setExamState('completed');

    // Save exam result and answers to storage
    let updated = saveExamResult(profile, result);
    updated = recordQuestionAnswers(updated, recordedAnswers);
    onUpdateProfile(updated);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
      
      {/* 1. Setup / Selection Screen */}
      {examState === 'setup' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-yellow-400 border-2 border-slate-900 text-slate-900 flex items-center justify-center shadow-[3px_3px_0px_rgba(15,23,42,1)]">
              <ClipboardList className="w-8 h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Simulacro Examen Teórico CONASET
            </h1>
            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base font-bold">
              Rinde el examen en formato réplica oficial de la Municipalidad (Clase B en Chile).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            
            {/* Mode 1: Real Exam (38 Questions) */}
            <div className="p-6 sm:p-8 rounded-3xl bg-yellow-400 border-2 border-slate-900 text-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-yellow-400 text-xs font-black border border-slate-800">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Modo Presión Real</span>
                </div>
                <h2 className="text-xl font-black">Simulacro Oficial (38 Preguntas)</h2>
                <p className="text-slate-900 text-xs sm:text-sm leading-relaxed font-bold">
                  38 preguntas aleatorias. 45 minutos máximos. Incluye preguntas de doble puntaje (velocidad, alcohol, sillas infantiles). Mismo sistema que la Dirección de Tránsito.
                </p>
                <ul className="text-xs space-y-1.5 text-slate-900 font-bold pl-4 list-disc">
                  <li>38 preguntas oficial Clase B</li>
                  <li>45 minutos de cronómetro continuo</li>
                  <li>Aprobación con 38 de 45 puntos (o 33/38 aciertos)</li>
                </ul>
              </div>

              <button
                onClick={() => handleStartExam(38, true)}
                className="w-full py-3.5 px-6 rounded-2xl bg-slate-900 text-yellow-400 font-black text-sm border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] hover:bg-slate-800 transition-transform active:translate-y-1 active:shadow-none flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>Iniciar Simulacro Real</span>
              </button>
            </div>

            {/* Mode 2: Quick Practice (10 Questions) */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-xs font-black border border-indigo-300">
                  <Zap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Práctica Expresa</span>
                </div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Práctica Rápida (10 Preguntas)
                </h2>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-bold">
                  Ideal para repasar durante un descanso corto. 10 preguntas aleatorias de todos los temas oficiales CONASET.
                </p>
                <ul className="text-xs space-y-1.5 text-slate-600 dark:text-slate-400 font-bold pl-4 list-disc">
                  <li>10 preguntas express</li>
                  <li>15 minutos de tiempo</li>
                  <li>Ideal para medir conocimientos rápidos</li>
                </ul>
              </div>

              <button
                onClick={() => handleStartExam(10, false)}
                className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 text-white font-black text-sm border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] hover:bg-indigo-700 transition-transform active:translate-y-1 active:shadow-none flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Iniciar Práctica Express</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* 2. Running Exam Interface */}
      {examState === 'running' && (
        <div className="space-y-6">
          {/* Exam Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,1)]">
            <div>
              <span className="text-xs font-black text-slate-900 dark:text-yellow-400">
                Pregunta {currentIndex + 1} de {examQuestions.length}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">
                {Object.keys(answers).length} de {examQuestions.length} respondidas
              </p>
            </div>

            {/* Timer Counter */}
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-mono font-black text-base border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)] ${
                timeLeftSeconds < 300
                  ? 'bg-rose-200 text-slate-900 animate-pulse'
                  : 'bg-yellow-300 text-slate-900'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeLeftSeconds)}</span>
            </div>

            <button
              onClick={handleFinishExam}
              className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-900 dark:text-slate-200 border-2 border-slate-900 text-xs font-black transition-transform active:translate-y-0.5 shadow-[2px_2px_0px_rgba(15,23,42,1)]"
            >
              Finalizar Examen
            </button>
          </div>

          {/* Question Grid Navigator */}
          <div className="flex flex-wrap gap-1.5 p-3 rounded-2xl bg-slate-100 dark:bg-slate-900/60 border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)]">
            {examQuestions.map((_, i) => {
              const isAnswered = answers[i] !== undefined;
              const isCurrent = i === currentIndex;
              return (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-8 h-8 rounded-xl font-black text-xs transition-all border border-slate-900 ${
                    isCurrent
                      ? 'bg-yellow-400 text-slate-900 scale-105 shadow-[1px_1px_0px_rgba(15,23,42,1)]'
                      : isAnswered
                      ? 'bg-emerald-400 text-slate-900'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          {/* Active Exam Question */}
          {(() => {
            const q = examQuestions[currentIndex];
            if (!q) return null;

            return (
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-6">
                
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-slate-600 dark:text-slate-400">
                    Tema: {q.tema}
                  </span>

                  {q.doble_puntuacion && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-black border-2 border-slate-900 shadow-[1px_1px_0px_rgba(15,23,42,1)]">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                      Doble Puntaje (CONASET)
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                  {q.pregunta}
                </h3>

                {/* Multiple choice options */}
                <div className="space-y-3">
                  {[
                    { idx: 1, text: q.alternativa_1 },
                    { idx: 2, text: q.alternativa_2 },
                    { idx: 3, text: q.alternativa_3 },
                  ].map((opt) => {
                    const isSelected = answers[currentIndex] === opt.idx;
                    return (
                      <button
                        key={opt.idx}
                        onClick={() => handleSelectOption(opt.idx)}
                        className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 text-sm sm:text-base font-bold transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-yellow-400 text-slate-900 border-slate-900 font-black shadow-[2px_2px_0px_rgba(15,23,42,1)]'
                            : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-900'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 border border-slate-900 ${
                            isSelected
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

                {/* Prev / Next Buttons */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                    disabled={currentIndex === 0}
                    className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-slate-900 dark:text-slate-200 border-2 border-slate-900 text-xs font-black flex items-center gap-1.5 shadow-[2px_2px_0px_rgba(15,23,42,1)]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Anterior</span>
                  </button>

                  {currentIndex < examQuestions.length - 1 ? (
                    <button
                      onClick={() => setCurrentIndex((prev) => Math.min(examQuestions.length - 1, prev + 1))}
                      className="px-5 py-2.5 rounded-2xl bg-yellow-400 text-slate-900 border-2 border-slate-900 font-black text-xs shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all flex items-center gap-1.5"
                    >
                      <span>Siguiente</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleFinishExam}
                      className="px-6 py-2.5 rounded-2xl bg-emerald-400 text-slate-900 border-2 border-slate-900 font-black text-xs shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all"
                    >
                      Finalizar y Calificar
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 3. Completed Exam Report */}
      {examState === 'completed' && lastExamResult && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-8"
        >
          {/* Result Banner */}
          <div
            className={`p-6 sm:p-8 rounded-3xl text-slate-900 text-center border-2 border-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-4 ${
              lastExamResult.aprobado
                ? 'bg-emerald-300'
                : 'bg-rose-200'
            }`}
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-white border-2 border-slate-900 flex items-center justify-center text-3xl shadow-[2px_2px_0px_rgba(15,23,42,1)]">
              {lastExamResult.aprobado ? '🎉' : '❌'}
            </div>

            <div>
              <span className="uppercase tracking-widest text-xs font-black text-slate-900">
                Resultado Oficial CONASET
              </span>
              <h2 className="text-3xl sm:text-4xl font-black mt-1">
                {lastExamResult.aprobado ? '¡EXAMEN APROBADO!' : 'REPROBADO — Se requiere reestudiar'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm font-black text-slate-900">
              <div>
                <p className="text-xs text-slate-700 font-bold">Puntaje Obtenido</p>
                <p className="text-2xl font-black">
                  {lastExamResult.puntaje} / {lastExamResult.puntajeMaximo} pts
                </p>
              </div>
              <div className="h-8 w-0.5 bg-slate-900 hidden sm:block" />
              <div>
                <p className="text-xs text-slate-700 font-bold">Aciertos</p>
                <p className="text-2xl font-black">
                  {lastExamResult.correctasCount} de {lastExamResult.totalPreguntas} Qs
                </p>
              </div>
              <div className="h-8 w-0.5 bg-slate-900 hidden sm:block" />
              <div>
                <p className="text-xs text-slate-700 font-bold">Tiempo Empleado</p>
                <p className="text-2xl font-black">{formatTime(lastExamResult.tiempoSegundos)}</p>
              </div>
            </div>
          </div>

          {/* Breakdown by Topic */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-yellow-500" />
              <span>Desglose de Acierto por Tema</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(lastExamResult.desgloseTema).map(([topicName, stat]: [string, any]) => {
                if (stat.total === 0) return null;
                const isGood = stat.porcentaje >= 75;
                return (
                  <div
                    key={topicName}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-900 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs font-black text-slate-900 dark:text-slate-100">{topicName}</p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 font-bold">
                        {stat.correctas} de {stat.total} preguntas correctas
                      </p>
                    </div>
                    <span
                      className={`text-xs font-black px-2.5 py-1 rounded-full border border-slate-900 ${
                        isGood
                          ? 'bg-emerald-300 text-slate-900'
                          : 'bg-rose-200 text-slate-900'
                      }`}
                    >
                      {stat.porcentaje}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setExamState('setup')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-yellow-400 text-slate-900 font-black text-sm border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all"
            >
              Rendir Otro Simulacro
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
