import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Pause, Trash2, CheckCircle2, RotateCcw, X, Volume2 } from 'lucide-react';
import { Question, VoiceMirrorNote } from '../types';
import { getVoiceNotes, saveVoiceNote } from '../lib/storage';

interface VoiceMirrorModalProps {
  question: Question | null;
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceMirrorModal: React.FC<VoiceMirrorModalProps> = ({
  question,
  isOpen,
  onClose,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [voiceNotes, setVoiceNotes] = useState<VoiceMirrorNote[]>([]);
  const [selfRating, setSelfRating] = useState<'bien' | 'repasar' | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      setVoiceNotes(getVoiceNotes());
      setAudioUrl(null);
      setIsRecording(false);
      setRecordingSeconds(0);
      setSelfRating(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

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
      questionId: question?.id || 'gen',
      questionTitle: question?.pregunta || 'Concepto General de Tránsito',
      audioBlobUrl: audioUrl,
      createdAt: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
      selfRating: rating,
    };

    const updated = saveVoiceNote(newNote);
    setVoiceNotes(updated);
    setSelfRating(rating);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-900 p-6 sm:p-8 w-full max-w-lg shadow-[8px_8px_0px_rgba(15,23,42,1)] space-y-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-900 dark:text-white border-2 border-slate-900 transition-colors shadow-[2px_2px_0px_rgba(15,23,42,1)] active:translate-y-0.5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title & Concept */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-slate-900 border-2 border-slate-900 text-xs font-black mb-2 shadow-[1px_1px_0px_rgba(15,23,42,1)]">
            <Mic className="w-3.5 h-3.5 text-slate-900" />
            <span>Método Espejo (Autoevaluación)</span>
          </div>

          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            Explícalo en Voz Alta
          </h2>
          <p className="text-xs text-slate-700 dark:text-slate-300 font-bold mt-1">
            Grábate respondiendo y explicando con tus propias palabras la norma. Luego escúchate y evalúa si lo entendiste bien.
          </p>
        </div>

        {/* Question Prompt */}
        {question && (
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border-2 border-slate-900 space-y-1 shadow-[2px_2px_0px_rgba(15,23,42,1)]">
            <span className="text-[11px] font-black text-indigo-900 dark:text-indigo-300 uppercase">
              Pregunta / Concepto a Explicar:
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-slate-100">
              {question.pregunta}
            </p>
          </div>
        )}

        {/* Recording Controls */}
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-900 text-center space-y-4 shadow-[3px_3px_0px_rgba(15,23,42,1)]">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="w-16 h-16 mx-auto rounded-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 border-2 border-slate-900 flex items-center justify-center shadow-[3px_3px_0px_rgba(15,23,42,1)] transition-transform hover:scale-105 active:translate-y-1 active:shadow-none"
            >
              <Mic className="w-8 h-8" />
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="w-16 h-16 mx-auto rounded-full bg-rose-400 text-slate-900 border-2 border-slate-900 flex items-center justify-center shadow-[3px_3px_0px_rgba(15,23,42,1)] animate-pulse"
            >
              <Square className="w-7 h-7 fill-slate-900 text-slate-900" />
            </button>
          )}

          <div>
            <p className="text-xs font-black text-slate-900 dark:text-slate-100">
              {isRecording ? `Grabando... ${recordingSeconds}s` : audioUrl ? 'Grabación Lista' : 'Presiona el micrófono para hablar'}
            </p>
          </div>

          {/* Audio Player */}
          {audioUrl && (
            <div className="space-y-3 pt-2">
              <audio src={audioUrl} controls className="w-full h-10 rounded-xl border border-slate-900" />

              {/* Self-Rating Buttons */}
              <div className="space-y-2">
                <p className="text-xs font-black text-slate-700 dark:text-slate-300">¿Cómo sientes tu explicación?</p>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => handleSaveNote('bien')}
                    className={`flex-1 py-2 px-3 rounded-xl border-2 border-slate-900 text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                      selfRating === 'bien'
                        ? 'bg-emerald-300 text-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)]'
                        : 'bg-emerald-100 text-slate-900'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Me quedó claro</span>
                  </button>

                  <button
                    onClick={() => handleSaveNote('repasar')}
                    className={`flex-1 py-2 px-3 rounded-xl border-2 border-slate-900 text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                      selfRating === 'repasar'
                        ? 'bg-amber-300 text-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)]'
                        : 'bg-amber-100 text-slate-900'
                    }`}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Necesito reestudiar</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Saved Notes List */}
        {voiceNotes.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase">Mis Notas de Voz Guardadas</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {voiceNotes.map((note) => (
                <div
                  key={note.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-900 flex items-center justify-between text-xs"
                >
                  <div className="truncate max-w-[200px]">
                    <p className="font-black truncate text-slate-900 dark:text-slate-100">{note.questionTitle}</p>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 font-bold">{note.createdAt}</span>
                  </div>

                  <audio src={note.audioBlobUrl} controls className="h-8 w-32 border border-slate-900 rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
