import React, { useState } from 'react';
import { Sparkles, FileText, Upload, CheckCircle2, Loader2, X, Plus } from 'lucide-react';
import { Lesson, Question } from '../types';

interface BookIngestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddIngestedLessons: (lessons: Lesson[]) => void;
}

export const BookIngestionModal: React.FC<BookIngestionModalProps> = ({
  isOpen,
  onClose,
  onAddIngestedLessons,
}) => {
  const [chapterName, setChapterName] = useState('');
  const [pageRange, setPageRange] = useState('');
  const [bookText, setBookText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generatedData, setGeneratedData] = useState<{ tema: string; lecciones: any[] } | null>(null);

  if (!isOpen) return null;

  const handleProcessBookText = async () => {
    if (!bookText || bookText.trim().length < 20) {
      setErrorMsg('Por favor pega al menos un párrafo o extracto del Libro del Conductor CONASET.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setGeneratedData(null);

    try {
      const res = await fetch('/api/ingest-book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookText,
          chapterName,
          pageRange,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error al procesar el texto con Gemini IA');
      }

      setGeneratedData(data.data);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error al procesar el extracto del libro.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmAddLessons = () => {
    if (!generatedData || !generatedData.lecciones) return;

    const newLessons: Lesson[] = generatedData.lecciones.map((l: any, idx: number) => {
      const lessonQuestions: Question[] = (l.preguntas || []).map((q: any, qIdx: number) => ({
        id: `gen_q_${Date.now()}_${idx}_${qIdx}`,
        pregunta: q.pregunta,
        alternativa_1: q.alternativa_1,
        alternativa_2: q.alternativa_2,
        alternativa_3: q.alternativa_3,
        correcta: Number(q.correcta || 1),
        explicacion: q.explicacion,
        tema: generatedData.tema || 'General',
        origen: q.origen || `Libro del Conductor CONASET ${pageRange ? `(Pág. ${pageRange})` : ''}`,
        doble_puntuacion: Boolean(q.doble_puntuacion),
      }));

      return {
        id: `gen_les_${Date.now()}_${idx}`,
        leccion_id: `L_IA_${Date.now().toString().slice(-4)}_${idx}`,
        titulo: l.titulo || 'Lección Ingestada',
        tema: generatedData.tema || 'General',
        contenido: l.contenido,
        orden: Number(l.orden || 10),
        duracion_min: Number(l.duracion_min || 3),
        preguntas: lessonQuestions,
      };
    });

    onAddIngestedLessons(newLessons);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-900 p-6 sm:p-8 w-full max-w-2xl shadow-[8px_8px_0px_rgba(15,23,42,1)] space-y-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-900 dark:text-white border-2 border-slate-900 transition-colors shadow-[2px_2px_0px_rgba(15,23,42,1)] active:translate-y-0.5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-slate-900 border-2 border-slate-900 text-xs font-black mb-2 shadow-[1px_1px_0px_rgba(15,23,42,1)]">
            <Sparkles className="w-3.5 h-3.5 text-slate-900 animate-pulse" />
            <span>IA Book Ingestion • Gemini 3.6 Flash</span>
          </div>

          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            Ingestar Texto del Libro del Conductor
          </h2>
          <p className="text-xs text-slate-700 dark:text-slate-300 font-bold mt-1">
            Estructura automáticamente el libro oficial de CONASET en lecciones cortas y preguntas tipo examen.
          </p>
        </div>

        {/* Form Inputs */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black text-slate-900 dark:text-slate-200 mb-1">
                Capítulo / Nombre del Tema
              </label>
              <input
                type="text"
                placeholder="Ej. Prioridad de Paso en Cruces"
                value={chapterName}
                onChange={(e) => setChapterName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-900 bg-slate-50 dark:bg-slate-800 text-xs font-bold focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-900 dark:text-slate-200 mb-1">
                Rango de Páginas (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. Páginas 32-45"
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-900 bg-slate-50 dark:bg-slate-800 text-xs font-bold focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-900 dark:text-slate-200 mb-1">
              Texto del Libro del Conductor
            </label>
            <textarea
              rows={6}
              placeholder="Pega aquí el texto copiado de las páginas del Libro del Conductor de CONASET Chile..."
              value={bookText}
              onChange={(e) => setBookText(e.target.value)}
              className="w-full p-3.5 rounded-xl border-2 border-slate-900 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-200 text-slate-900 border-2 border-slate-900 text-xs font-black shadow-[2px_2px_0px_rgba(15,23,42,1)]">
              {errorMsg}
            </div>
          )}

          <button
            onClick={handleProcessBookText}
            disabled={isLoading}
            className="w-full py-3.5 px-6 rounded-2xl bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 text-slate-900 border-2 border-slate-900 font-black text-xs shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analizando Libro con Gemini IA...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generar Lección + Preguntas de Examen</span>
              </>
            )}
          </button>
        </div>

        {/* Generated Output Preview */}
        {generatedData && (
          <div className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border-2 border-slate-900 space-y-4 shadow-[3px_3px_0px_rgba(15,23,42,1)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-indigo-900 dark:text-indigo-300 uppercase">
                Tema Clasificado: {generatedData.tema}
              </span>
              <span className="text-xs font-black text-slate-700 dark:text-slate-300">
                {generatedData.lecciones.length} lección(es) generadas
              </span>
            </div>

            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {generatedData.lecciones.map((l: any, i: number) => (
                <div key={i} className="p-3 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-900 text-xs space-y-1">
                  <p className="font-black text-slate-900 dark:text-slate-100">{l.titulo}</p>
                  <p className="text-slate-700 dark:text-slate-300 line-clamp-2 font-bold">{l.contenido}</p>
                  <p className="text-[10px] text-indigo-700 dark:text-indigo-300 font-black">
                    {l.preguntas?.length || 0} preguntas de examen incluidas
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={handleConfirmAddLessons}
              className="w-full py-3 px-4 rounded-xl bg-emerald-300 text-slate-900 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_rgba(15,23,42,1)] active:translate-y-0.5 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Añadir al Banco de Lecciones</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
