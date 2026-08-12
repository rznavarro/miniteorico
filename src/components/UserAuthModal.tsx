import React, { useState } from 'react';
import { User, Mail, Sparkles, CheckCircle2, X } from 'lucide-react';
import { UserProfile } from '../types';
import { createInitialProfile, saveUserProfile } from '../lib/storage';

interface UserAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onUpdateProfile: (p: UserProfile) => void;
}

export const UserAuthModal: React.FC<UserAuthModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
}) => {
  const [email, setEmail] = useState(profile.email || '');
  const [nombre, setNombre] = useState(profile.nombre || '');

  if (!isOpen) return null;

  const handleSaveUser = (isGuest: boolean) => {
    let updated: UserProfile;
    if (isGuest) {
      updated = createInitialProfile('invitado@miniteorico.cl', 'Conductor Invitado', true);
    } else {
      updated = {
        ...profile,
        email: email || 'usuario@miniteorico.cl',
        nombre: nombre || 'Conductor Registrado',
        esInvitado: false,
      };
    }

    saveUserProfile(updated);
    onUpdateProfile(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-900 p-6 sm:p-8 w-full max-w-md shadow-[8px_8px_0px_rgba(15,23,42,1)] space-y-6 relative">
        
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
            <User className="w-3.5 h-3.5 text-slate-900" />
            <span>Perfil de Usuario</span>
          </div>

          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            Ingreso Rápido
          </h2>
          <p className="text-xs text-slate-700 dark:text-slate-300 font-bold mt-1">
            Guarda tus estadísticas, racha y lecciones completadas bajo tu perfil.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-black text-slate-900 dark:text-slate-200 mb-1">
              Nombre de Conductor
            </label>
            <input
              type="text"
              placeholder="Ej. Joaquín Navarro"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-900 bg-slate-50 dark:bg-slate-800 text-xs font-bold focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-900 dark:text-slate-200 mb-1">
              Correo Electrónico (Opcional)
            </label>
            <input
              type="email"
              placeholder="joaquin@ejemplo.cl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-900 bg-slate-50 dark:bg-slate-800 text-xs font-bold focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          <button
            onClick={() => handleSaveUser(false)}
            className="w-full py-3.5 px-6 rounded-2xl bg-yellow-400 hover:bg-yellow-500 text-slate-900 border-2 border-slate-900 font-black text-xs shadow-[3px_3px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Guardar Perfil Personal</span>
          </button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t-2 border-slate-900" />
            <span className="flex-shrink mx-3 text-[11px] font-black text-slate-500 uppercase">o</span>
            <div className="flex-grow border-t-2 border-slate-900" />
          </div>

          <button
            onClick={() => handleSaveUser(true)}
            className="w-full py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-900 dark:text-slate-200 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_rgba(15,23,42,1)] active:translate-y-0.5"
          >
            Continuar como Invitado
          </button>
        </div>
      </div>
    </div>
  );
};
