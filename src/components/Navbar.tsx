import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  RotateCcw,
  BarChart3,
  Mic,
  Database,
  Flame,
  User,
  Settings,
  Sparkles,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  profile: UserProfile;
  airtableConnected: boolean;
  onOpenAirtableSettings: () => void;
  onOpenUserModal: () => void;
  onOpenIngestModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  setActiveView,
  profile,
  airtableConnected,
  onOpenAirtableSettings,
  onOpenUserModal,
  onOpenIngestModal,
}) => {
  const [showStreakTooltip, setShowStreakTooltip] = useState(false);

  const navItems = [
    { id: 'daily', label: 'Lección Diaria', icon: BookOpen },
    { id: 'exam', label: 'Simulacro 38 Qs', icon: ClipboardList },
    { id: 'spaced', label: 'Repaso Espaciado', icon: RotateCcw },
    { id: 'stats', label: 'Estadísticas', icon: BarChart3 },
    { id: 'voice', label: 'Método Espejo', icon: Mic },
  ];

  return (
    <>
      {/* Top Desktop & Mobile Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b-2 border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            
            {/* Logo & Brand */}
            <div className="flex items-center gap-2 sm:gap-3 cursor-pointer shrink-0" onClick={() => setActiveView('daily')}>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-yellow-400 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-black shadow-[2px_2px_0px_rgba(15,23,42,1)] shrink-0 hover:translate-x-0.5 hover:translate-y-0.5 transition-transform">
                <span className="text-lg sm:text-xl tracking-tighter">MT</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-black text-slate-900 dark:text-white text-base sm:text-lg tracking-tight whitespace-nowrap">
                  Mini Teórico
                </span>
                <span className="bg-yellow-100 dark:bg-yellow-950/80 text-yellow-900 dark:text-yellow-300 text-[10px] sm:text-xs font-black px-2 sm:px-2.5 py-0.5 rounded-full border border-yellow-300 dark:border-yellow-800 hidden sm:inline-block whitespace-nowrap">
                  Chile Clase B
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-sm font-black transition-all ${
                      isActive
                        ? 'bg-yellow-400 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)]'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-slate-900' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Action Icons & Badges */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              
              {/* AI Book Ingest Trigger */}
              <button
                onClick={onOpenIngestModal}
                title="Cargar o Ingestar Libro del Conductor con IA"
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 border-2 border-slate-900 text-xs font-black hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-transform shadow-[2px_2px_0px_rgba(15,23,42,1)]"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                <span>Cargar Libro IA</span>
              </button>

              {/* Airtable Mode Badge */}
              <button
                onClick={onOpenAirtableSettings}
                title="Configuración de Airtable Backend"
                className={`flex items-center gap-1 px-2 py-1.5 sm:px-3 rounded-2xl text-xs font-black border-2 border-slate-900 transition-transform shadow-[2px_2px_0px_rgba(15,23,42,1)] ${
                  airtableConnected
                    ? 'bg-emerald-400 text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                <Database className={`w-3.5 h-3.5 ${airtableConnected ? 'text-slate-900' : 'text-slate-500'}`} />
                <span className="hidden sm:inline">
                  {airtableConnected ? 'Airtable OK' : 'Conectar Airtable'}
                </span>
              </button>

              {/* Streak Counter (Racha) */}
              <div className="relative">
                <button
                  onClick={() => setShowStreakTooltip(!showStreakTooltip)}
                  className="flex items-center gap-1 px-2 py-1.5 sm:px-3 rounded-2xl bg-amber-400 text-slate-900 border-2 border-slate-900 font-black text-xs sm:text-sm shadow-[2px_2px_0px_rgba(15,23,42,1)] hover:scale-105 transition-transform"
                >
                  <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-600 fill-orange-500 animate-bounce" />
                  <span>{profile.racha_actual}d</span>
                </button>

                {/* Streak Tooltip / Card */}
                {showStreakTooltip && (
                  <div className="absolute right-0 mt-2 w-64 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border-2 border-slate-900 z-50 text-xs">
                    <div className="flex items-center gap-2 mb-2 font-black text-slate-900 dark:text-white">
                      <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
                      <span>¡Racha Diaria!</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 mb-3 font-medium">
                      Llevas <strong className="text-orange-600 font-black">{profile.racha_actual} días</strong> consecutivos estudiando con sesiones cortas.
                    </p>
                    <div className="flex justify-between items-center bg-yellow-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-yellow-200 text-slate-700 text-[11px] font-bold">
                      <span>Racha Máxima:</span>
                      <span className="font-black text-slate-900 dark:text-slate-100">{profile.racha_maxima} días</span>
                    </div>
                  </div>
                )}
              </div>

              {/* User Profile Pill */}
              <button
                onClick={onOpenUserModal}
                className="flex items-center gap-1 px-2 py-1.5 sm:px-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-2 border-slate-900 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-black transition-colors shadow-[2px_2px_0px_rgba(15,23,42,1)]"
              >
                <User className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                <span className="hidden sm:inline max-w-[80px] sm:max-w-[120px] truncate">{profile.nombre || 'Invitado'}</span>
                <ChevronDown className="w-3 h-3 text-slate-500 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Bottom Navigation Bar for Mobile Screens */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t-2 border-slate-900 px-1 py-1.5 flex justify-around items-center shadow-[0px_-4px_0px_rgba(15,23,42,0.1)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
                isActive
                  ? 'bg-yellow-400 text-slate-900 font-black border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)]'
                  : 'text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-slate-900' : 'text-slate-500'}`} />
              <span className="text-[10px] mt-0.5 leading-tight font-black">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
