import { TopicInfo } from '../types';

export const CHILEAN_TOPICS: TopicInfo[] = [
  {
    id: 'senales',
    name: 'Señalización de Tránsito',
    icon: 'OctagonAlert',
    color: 'text-amber-600 dark:text-amber-400',
    bgGradient: 'from-amber-500/10 to-orange-500/10 dark:from-amber-500/20 dark:to-orange-500/20',
    borderColor: 'border-amber-200 dark:border-amber-800',
    description: 'Señales reglamentarias, de advertencia de peligro, informativas y demarcaciones viales.',
    officialOrder: 1,
    isDoubleScore: false,
  },
  {
    id: 'prioridad',
    name: 'Prioridad de Paso',
    icon: 'GitFork',
    color: 'text-blue-600 dark:text-blue-400',
    bgGradient: 'from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
    description: 'Reglas de preferencia en cruces, rotondas, virajes, incorporación a la vía y vehículos de emergencia.',
    officialOrder: 2,
    isDoubleScore: false,
  },
  {
    id: 'velocidad',
    name: 'Límites de Velocidad',
    icon: 'Gauge',
    color: 'text-rose-600 dark:text-rose-400',
    bgGradient: 'from-rose-500/10 to-red-500/10 dark:from-rose-500/20 dark:to-red-500/20',
    borderColor: 'border-rose-200 dark:border-rose-800',
    description: 'Límites urbanos (50 km/h), zonas escolares (30 km/h), carreteras (100-120 km/h) y distancia de frenado.',
    officialOrder: 3,
    isDoubleScore: true, // Double score in CONASET exam!
  },
  {
    id: 'seguridad',
    name: 'Conducción Segura',
    icon: 'ShieldCheck',
    color: 'text-emerald-600 dark:text-emerald-400',
    bgGradient: 'from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/20 dark:to-teal-500/20',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
    description: 'Uso de cinturón de seguridad, Ley de Cunas (Sistemas de Retención Infantil), casco y distancia de reacción.',
    officialOrder: 4,
    isDoubleScore: true,
  },
  {
    id: 'convivencia',
    name: 'Convivencia Vial',
    icon: 'Users',
    color: 'text-purple-600 dark:text-purple-400',
    bgGradient: 'from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20',
    borderColor: 'border-purple-200 dark:border-purple-800',
    description: 'Respeto a peatones, ciclistas (distancia 1.5m), empatía en la vía y prevención de la agresividad.',
    officialOrder: 5,
    isDoubleScore: false,
  },
  {
    id: 'vehiculo',
    name: 'Funcionamiento del Vehículo',
    icon: 'Wrench',
    color: 'text-cyan-600 dark:text-cyan-400',
    bgGradient: 'from-cyan-500/10 to-blue-500/10 dark:from-cyan-500/20 dark:to-blue-500/20',
    borderColor: 'border-cyan-200 dark:border-cyan-800',
    description: 'Frenos ABS, presión de neumáticos, luces obligatorias, amortiguadores y mantenimiento preventivo.',
    officialOrder: 6,
    isDoubleScore: false,
  },
  {
    id: 'alcohol',
    name: 'Alcohol, Drogas y Cansancio',
    icon: 'Wine',
    color: 'text-red-600 dark:text-red-400',
    bgGradient: 'from-red-500/10 to-amber-500/10 dark:from-red-500/20 dark:to-amber-500/20',
    borderColor: 'border-red-200 dark:border-red-800',
    description: 'Ley Emilia, Ley Alcoholes (0.3 a 0.8 g/l bajo la influencia; >0.8 g/l estado de ebriedad) y fatiga.',
    officialOrder: 7,
    isDoubleScore: true, // Double score in CONASET exam!
  },
  {
    id: 'situaciones',
    name: 'Situaciones Hipotéticas y Leyes',
    icon: 'HelpCircle',
    color: 'text-indigo-600 dark:text-indigo-400',
    bgGradient: 'from-indigo-500/10 to-violet-500/10 dark:from-indigo-500/20 dark:to-violet-500/20',
    borderColor: 'border-indigo-200 dark:border-indigo-800',
    description: 'Conducción con lluvia, nieve, niebla, reventón de neumático, fallas mecánicas y responsabilidad legal.',
    officialOrder: 8,
    isDoubleScore: false,
  },
];

export function getTopicByName(name: string): TopicInfo {
  const found = CHILEAN_TOPICS.find(
    (t) => t.name.toLowerCase() === name.toLowerCase() || t.id.toLowerCase() === name.toLowerCase()
  );
  return (
    found || {
      id: 'situaciones',
      name: name || 'General',
      icon: 'BookOpen',
      color: 'text-slate-600',
      bgGradient: 'from-slate-500/10 to-gray-500/10',
      borderColor: 'border-slate-200',
      description: 'Conceptos del Libro del Conductor CONASET Chile.',
      officialOrder: 9,
      isDoubleScore: false,
    }
  );
}
