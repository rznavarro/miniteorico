export type TopicId =
  | 'senales'
  | 'prioridad'
  | 'velocidad'
  | 'seguridad'
  | 'convivencia'
  | 'vehiculo'
  | 'alcohol'
  | 'situaciones';

export interface TopicInfo {
  id: TopicId;
  name: string;
  icon: string;
  color: string;
  bgGradient: string;
  borderColor: string;
  description: string;
  officialOrder: number;
  isDoubleScore: boolean;
}

export interface Question {
  id: string;
  pregunta: string;
  alternativa_1: string;
  alternativa_2: string;
  alternativa_3: string;
  correcta: number; // 1, 2, or 3
  explicacion: string;
  tema: string; // e.g. "Prioridad de Paso" or TopicId
  origen: string; // e.g., "Libro del Conductor CONASET, Pág. 34"
  doble_puntuacion?: boolean;
}

export interface Lesson {
  id: string;
  leccion_id: string;
  titulo: string;
  tema: string;
  contenido: string; // Text or formatted content
  orden: number;
  duracion_min: number; // 2 to 5 min
  diagramaUrl?: string; // Optional visual diagram or illustration
  puntosClave?: string[];
  preguntas: Question[];
}

export interface QuestionRecord {
  aciertos: number;
  fallos: number;
  ultimoIntento: string; // ISO string
  proximoRepaso: string; // YYYY-MM-DD
}

export interface TopicStat {
  totalRespondidas: number;
  correctas: number;
  porcentajeAcierto: number;
}

export interface ExamResult {
  id: string;
  fecha: string;
  puntaje: number; // Total points scored
  puntajeMaximo: number; // E.g., 45 or 38
  totalPreguntas: number;
  correctasCount: number;
  aprobado: boolean;
  tiempoSegundos: number;
  desgloseTema: Record<string, { correctas: number; total: number; porcentaje: number }>;
}

export interface UserProfile {
  usuario_id: string;
  email: string;
  nombre: string;
  esInvitado: boolean;
  racha_actual: number;
  racha_maxima: number;
  ultima_fecha_repaso: string; // YYYY-MM-DD
  historial_dias: string[]; // ['2026-08-10', '2026-08-11', ...]
  lecciones_completadas: string[]; // lesson IDs
  preguntas_respondidas: Record<string, QuestionRecord>;
  estadisticas_tema: Record<string, TopicStat>;
  simulacros_completados: ExamResult[];
}

export interface AirtableCredentials {
  token: string;
  baseId: string;
}

export interface AirtableSyncStatus {
  isConnected: boolean;
  lastSyncTime: string | null;
  mode: 'airtable' | 'local';
  errorMessage?: string;
}

export interface VoiceMirrorNote {
  id: string;
  questionId: string;
  questionTitle: string;
  audioBlobUrl: string;
  createdAt: string;
  selfRating: 'bien' | 'repasar';
}
