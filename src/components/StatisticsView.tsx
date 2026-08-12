import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, Award, Flame, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';
import { UserProfile } from '../types';
import { CHILEAN_TOPICS } from '../data/chileanTopics';

interface StatisticsViewProps {
  profile: UserProfile;
}

export const StatisticsView: React.FC<StatisticsViewProps> = ({ profile }) => {
  // Calculate total questions answered
  const totalAnswered: number = Object.values(profile.estadisticas_tema).reduce<number>(
    (acc: number, curr: any) => acc + (curr?.totalRespondidas || 0),
    0
  );
  const totalCorrect: number = Object.values(profile.estadisticas_tema).reduce<number>(
    (acc: number, curr: any) => acc + (curr?.correctas || 0),
    0
  );

  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  // Find weakest topic
  let weakestTopic: { name: string; pct: number } | null = null;
  CHILEAN_TOPICS.forEach((t) => {
    const stat = profile.estadisticas_tema[t.name];
    if (stat && stat.totalRespondidas >= 2) {
      if (!weakestTopic || stat.porcentajeAcierto < weakestTopic.pct) {
        weakestTopic = { name: t.name, pct: stat.porcentajeAcierto };
      }
    }
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-slate-900 border-2 border-slate-900 text-xs font-black shadow-[1px_1px_0px_rgba(15,23,42,1)]">
          <BarChart3 className="w-3.5 h-3.5 text-slate-900" />
          <span>Dashboard de Progreso CONASET</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
          Estadísticas por Tema
        </h1>
      </div>

      {/* Hero Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Precision */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,1)] space-y-1">
          <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">Precisión General</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {overallAccuracy}%
          </p>
          <p className="text-[11px] text-slate-500 font-bold">
            {totalCorrect} de {totalAnswered} respuestas
          </p>
        </div>

        {/* Card 2: Streak */}
        <div className="p-5 rounded-3xl bg-amber-400 border-2 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,1)] text-slate-900 space-y-1">
          <p className="text-xs text-slate-900 font-bold">Racha Actual</p>
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-orange-600 fill-orange-500" />
            <p className="text-2xl sm:text-3xl font-black text-slate-900">
              {profile.racha_actual}d
            </p>
          </div>
          <p className="text-[11px] text-slate-900 font-extrabold">Máxima: {profile.racha_maxima} días</p>
        </div>

        {/* Card 3: Lessons done */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,1)] space-y-1">
          <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">Lecciones Diarias</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {profile.lecciones_completadas.length}
          </p>
          <p className="text-[11px] text-slate-500 font-bold">Completadas con éxito</p>
        </div>

        {/* Card 4: Exams done */}
        <div className="p-5 rounded-3xl bg-indigo-100 dark:bg-indigo-950/80 border-2 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,1)] text-slate-900 dark:text-white space-y-1">
          <p className="text-xs text-indigo-900 dark:text-indigo-200 font-bold">Simulacros Rendidos</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {profile.simulacros_completados.length}
          </p>
          <p className="text-[11px] text-indigo-800 dark:text-indigo-300 font-extrabold">
            {profile.simulacros_completados.filter((s) => s.aprobado).length} Aprobados
          </p>
        </div>
      </div>

      {/* Weakest Spot Banner */}
      {weakestTopic && (weakestTopic as any).pct < 70 && (
        <div className="p-4 rounded-2xl bg-rose-200 text-slate-900 border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" />
          <div className="text-xs sm:text-sm font-bold">
            <span className="font-black">Punto Débil Detectado: </span>
            <span>
              Tienes un acierto de sólo <strong className="font-black">{weakestTopic.pct}%</strong> en{' '}
              <strong className="underline">{(weakestTopic as any).name}</strong>. Te recomendamos hacer una sesión de Repaso Espaciado.
            </span>
          </div>
        </div>
      )}

      {/* Topic Accuracy Breakdown */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-6">
        <h2 className="text-lg font-black text-slate-900 dark:text-white">
          Dominio por Tema (Los 8 Ejes de CONASET)
        </h2>

        <div className="space-y-4">
          {CHILEAN_TOPICS.map((topic) => {
            const stat = profile.estadisticas_tema[topic.name] || {
              totalRespondidas: 0,
              correctas: 0,
              porcentajeAcierto: 0,
            };

            const pct = stat.porcentajeAcierto;
            const barColor =
              pct >= 80 ? 'bg-emerald-400' : pct >= 60 ? 'bg-yellow-400' : 'bg-rose-300';

            return (
              <div key={topic.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-black text-slate-800 dark:text-slate-200">
                    {topic.name}
                  </span>
                  <span className="font-black text-slate-900 dark:text-slate-100">
                    {pct}% ({stat.correctas}/{stat.totalRespondidas})
                  </span>
                </div>

                <div className="w-full h-3.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-900 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 border-r border-slate-900 ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* History of Completed Exams */}
      {profile.simulacros_completados.length > 0 && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-slate-900 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-4">
          <h2 className="text-lg font-black text-slate-900 dark:text-white">
            Historial de Simulacros Rendidos
          </h2>

          <div className="space-y-2.5">
            {profile.simulacros_completados.map((sim) => (
              <div
                key={sim.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-900 flex items-center justify-between text-xs sm:text-sm"
              >
                <div>
                  <p className="font-black text-slate-900 dark:text-white">
                    Simulacro ({sim.totalPreguntas} Preguntas)
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">{sim.fecha}</p>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-block font-black px-3 py-1 rounded-full text-xs border border-slate-900 ${
                      sim.aprobado
                        ? 'bg-emerald-300 text-slate-900'
                        : 'bg-rose-200 text-slate-900'
                    }`}
                  >
                    {sim.aprobado ? 'APROBADO' : 'REPROBADO'} • {sim.puntaje}/{sim.puntajeMaximo} pts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
