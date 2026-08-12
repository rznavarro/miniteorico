import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, CheckCircle2, RotateCcw, Sparkles, Volume2, HelpCircle, BookOpen } from 'lucide-react';
import { Question, VoiceMirrorNote } from '../types';
import { getVoiceNotes, saveVoiceNote } from '../lib/storage';
import { INITIAL_LESSONS } from '../data/initialBank';

interface VoiceMirrorViewProps {
  onOpenVoiceMirrorModal: (q: Question) => void;
}

export const VoiceMirrorView: React.FC<VoiceMirrorViewProps> = ({ onOpenVoiceMirrorModal }) => {
  const [selectedQuestion, setSelectedQuestion] = useState<Question>(INITIAL_LESSONS[0].preguntas[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [voiceNotes, setVoiceNotes] = useState<VoiceMirrorNote[]>([]);
  const [selfRating, setSelfRating] = useState<'bien' | 'repasar' | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    setVoiceNotes(getVoiceNotes());
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      setAudioUrl(null);

      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      alert('No se pudo acceder al micrófono. Por favor permite el acceso al micrófono en tu navegador.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const handleSaveNote = (rating: 'bien' | 'repasar') => {
    if (!audioUrl) return;

    const newNote: VoiceMirrorNote = {
      id: `vn_${Date.now()}`,
      questionId: selectedQuestion.id,
      questionTitle: selectedQuestion.pregunta,
      audioBlobUrl: audioUrl,
      createdAt: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
      selfRating: rating,
    };

    const updated = saveVoiceNote(newNote);
    setVoiceNotes(updated);
    setSelfRating(rating);
  };

  // Get sample questions across all initial lessons
  const sampleQuestions = INITIAL_LESSONS.flatMap((l) => l.preguntas).slice(0, 8);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-yellow-400 border-2 border-slate-900 p-6 sm:p-8 text-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,1)] space-y-3">
        <div className="inline-flex items-center gap-2 bg-slate-900 text-yellow-400 px-3.5 py-1 rounded-full text-xs font-black border border-slate-800">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          <span>Método Espejo • Técnica Feynman</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
          Aprende Explicando en Voz Alta
        </h1>
        <p className="text-slate-800 font-bold text-sm sm:text-base max-w-2xl">
          Estudios de neurociencia demuestran que si puedes explicar una norma de tránsito con tus propias palabras en menos de 60 segundos, la fijas en tu memoria a largo plazo para el examen teórico CONASET.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Practice Topic Selector */}
        <div className="md:col-span-1 space-y-3">
          <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-yellow-500" />
            <span>Elige un Tema para Explicar</span>
          </h2>

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {sampleQuestions.map((q) => {
              const isSelected = selectedQuestion.id === q.id;
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setSelectedQuestion(q);
                    setAudioUrl(null);
                    setSelfRating(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? 'bg-yellow-400 text-slate-900 border-slate-900 font-black shadow-[2px_2px_0px_rgba(15,23,42,1)]'
                      : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-900 font-bold'
                  }`}
                >
                  <p className="text-xs line-clamp-2">{q.pregunta}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Audio Recorder & Self Evaluation */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-900 p-6 shadow-[6px_6px_0px_rgba(15,23,42,1)] space-y-6">
            
            {/* Active Question Prompt */}
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border-2 border-slate-900 space-y-1 shadow-[2px_2px_0px_rgba(15,23,42,1)]">
              <span className="text-[11px] font-black text-indigo-900 dark:text-indigo-300 uppercase">
                Concepto Seleccionado:
              </span>
              <p className="text-sm font-black text-slate-900 dark:text-slate-100">
                {selectedQuestion.pregunta}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-bold pt-1">
                Respuesta correcta: <strong className="text-emerald-700 dark:text-emerald-400 font-black">{selectedQuestion[`alternativa_${selectedQuestion.correcta}` as keyof Question] as string}</strong>
              </p>
            </div>

            {/* Recorder Interface */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-900 text-center space-y-4 shadow-[3px_3px_0px_rgba(15,23,42,1)]">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="w-20 h-20 mx-auto rounded-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 border-2 border-slate-900 flex items-center justify-center shadow-[4px_4px_0px_rgba(15,23,42,1)] transition-transform hover:scale-105 active:translate-y-1 active:shadow-none"
                >
                  <Mic className="w-10 h-10" />
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="w-20 h-20 mx-auto rounded-full bg-rose-400 text-slate-900 border-2 border-slate-900 flex items-center justify-center shadow-[4px_4px_0px_rgba(15,23,42,1)] animate-pulse"
                >
                  <Square className="w-8 h-8 fill-slate-900 text-slate-900" />
                </button>
              )}

              <div>
                <p className="text-sm font-black text-slate-900 dark:text-slate-100">
                  {isRecording
                    ? `Grabando explicación... ${recordingSeconds}s`
                    : audioUrl
                    ? 'Grabación Lista para Escuchar'
                    : 'Presiona el micrófono para empezar a hablar'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-0.5">
                  Recomendado: 20 - 45 segundos por concepto.
                </p>
              </div>

              {/* Audio Controls */}
              {audioUrl && (
                <div className="space-y-4 pt-2">
                  <audio src={audioUrl} controls className="w-full h-11 rounded-xl border-2 border-slate-900" />

                  <div className="space-y-2">
                    <p className="text-xs font-black text-slate-800 dark:text-slate-200">
                      Escúchate y autoevalúate:
                    </p>
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={() => handleSaveNote('bien')}
                        className={`flex-1 py-3 px-4 rounded-xl border-2 border-slate-900 text-xs font-black flex items-center justify-center gap-2 transition-all ${
                          selfRating === 'bien'
                            ? 'bg-emerald-300 text-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] scale-102'
                            : 'bg-emerald-100 text-slate-900 hover:bg-emerald-200'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Explicación Clara</span>
                      </button>

                      <button
                        onClick={() => handleSaveNote('repasar')}
                        className={`flex-1 py-3 px-4 rounded-xl border-2 border-slate-900 text-xs font-black flex items-center justify-center gap-2 transition-all ${
                          selfRating === 'repasar'
                            ? 'bg-amber-300 text-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,1)] scale-102'
                            : 'bg-amber-100 text-slate-900 hover:bg-amber-200'
                        }`}
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Debo Volver a Repasar</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Saved Recordings */}
            {voiceNotes.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase">
                  Mis Grabaciones Recientes ({voiceNotes.length})
                </h3>
                <div className="space-y-2.5 max-h-48 overflow-y-auto">
                  {voiceNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-3 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-900 flex items-center justify-between gap-3 text-xs shadow-[2px_2px_0px_rgba(15,23,42,1)]"
                    >
                      <div className="truncate flex-1">
                        <p className="font-black text-slate-900 dark:text-slate-100 truncate">
                          {note.questionTitle}
                        </p>
                        <span className="text-[10px] font-bold text-slate-500">
                          {note.createdAt} • {note.selfRating === 'bien' ? 'Claridad Alta' : 'Pendiente de Repaso'}
                        </span>
                      </div>

                      <audio src={note.audioBlobUrl} controls className="h-8 w-36 border border-slate-900 rounded-lg shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
