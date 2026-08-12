import React, { useState, useEffect } from 'react';
import { Database, CheckCircle2, AlertCircle, Copy, Check, Loader2, X, ExternalLink } from 'lucide-react';
import { testAirtableConnection, AIRTABLE_SCHEMA_GUIDE } from '../lib/airtable';
import { getAirtableCredentials, saveAirtableCredentials } from '../lib/storage';

interface AirtableSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnectionStatusChange: (connected: boolean) => void;
}

export const AirtableSettingsModal: React.FC<AirtableSettingsModalProps> = ({
  isOpen,
  onClose,
  onConnectionStatusChange,
}) => {
  const [token, setToken] = useState('');
  const [baseId, setBaseId] = useState('');
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      const creds = getAirtableCredentials();
      if (creds) {
        setToken(creds.token);
        setBaseId(creds.baseId);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);

    const result = await testAirtableConnection(token, baseId);
    setTestResult(result);
    setIsTesting(false);

    if (result.success) {
      saveAirtableCredentials({ token, baseId });
      onConnectionStatusChange(true);
    } else {
      onConnectionStatusChange(false);
    }
  };

  const handleUseLocalMode = () => {
    saveAirtableCredentials(null);
    setToken('');
    setBaseId('');
    setTestResult({
      success: true,
      message: 'Modo Local Storage activo. La app funcionará rápida y 100% interactiva.',
    });
    onConnectionStatusChange(false);
  };

  const handleCopyTableSchema = (tableObj: any, index: number) => {
    const text = JSON.stringify(tableObj, null, 2);
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-900 p-6 sm:p-8 w-full max-w-xl shadow-[8px_8px_0px_rgba(15,23,42,1)] space-y-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-900 dark:text-white border-2 border-slate-900 transition-colors shadow-[2px_2px_0px_rgba(15,23,42,1)] active:translate-y-0.5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-300 text-slate-900 border-2 border-slate-900 text-xs font-black mb-2 shadow-[1px_1px_0px_rgba(15,23,42,1)]">
            <Database className="w-3.5 h-3.5 text-slate-900" />
            <span>Configuración Backend Airtable</span>
          </div>

          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            Conectar con Tu Base de Airtable
          </h2>
          <p className="text-xs text-slate-700 dark:text-slate-300 font-bold mt-1">
            Ingresa tu Personal Access Token y Base ID para que las lecciones, preguntas y progreso se guarden directamente en Airtable.
          </p>
        </div>

        {/* Form Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-black text-slate-900 dark:text-slate-200 mb-1">
              Airtable Personal Access Token (PAT)
            </label>
            <input
              type="password"
              placeholder="patXXXXXXXXXXXXXX.XXXXXXXXXXXXXX"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-900 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-900 dark:text-slate-200 mb-1">
              Airtable Base ID
            </label>
            <input
              type="text"
              placeholder="appXXXXXXXXXXXXXX"
              value={baseId}
              onChange={(e) => setBaseId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-900 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          {testResult && (
            <div
              className={`p-3.5 rounded-xl text-xs font-black flex items-center gap-2 border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)] ${
                testResult.success
                  ? 'bg-emerald-300 text-slate-900'
                  : 'bg-rose-200 text-slate-900'
              }`}
            >
              {testResult.success ? (
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-slate-900 shrink-0" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <button
              onClick={handleTestConnection}
              disabled={isTesting || !token || !baseId}
              className="flex-1 py-3 px-4 rounded-2xl bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 text-slate-900 border-2 border-slate-900 font-black text-xs shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2"
            >
              {isTesting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verificando...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Probar y Guardar Conexión</span>
                </>
              )}
            </button>

            <button
              onClick={handleUseLocalMode}
              className="py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-900 dark:text-slate-200 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_rgba(15,23,42,1)] active:translate-y-0.5"
            >
              Usar Modo Local
            </button>
          </div>
        </div>

        {/* Schema Guide Accordion / Box */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-900 space-y-3 shadow-[2px_2px_0px_rgba(15,23,42,1)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-900 dark:text-slate-100">
              Estructura de Tablas Requeridas en Airtable
            </span>
            <a
              href="https://airtable.com"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-black text-indigo-700 dark:text-indigo-300 flex items-center gap-1 hover:underline"
            >
              <span>Airtable.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <p className="text-[11px] text-slate-700 dark:text-slate-300 font-bold leading-relaxed">
            Para que la sincronización funcione en Airtable, crea una Base con estas 3 tablas exactas:
          </p>

          <div className="space-y-2">
            {AIRTABLE_SCHEMA_GUIDE.tables.map((t, idx) => (
              <div
                key={t.name}
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-900 text-xs space-y-1"
              >
                <div className="flex items-center justify-between font-black text-slate-900 dark:text-slate-100">
                  <span>Tabla: {t.name}</span>
                  <button
                    onClick={() => handleCopyTableSchema(t, idx)}
                    className="text-[10px] text-slate-700 dark:text-slate-300 hover:text-slate-900 font-bold flex items-center gap-1"
                  >
                    {copiedIndex === idx ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedIndex === idx ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 font-mono font-bold">
                  Campos: {t.fields.map((f) => f.name).join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
