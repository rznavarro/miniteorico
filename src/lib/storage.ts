import {
  UserProfile,
  ExamResult,
  AirtableCredentials,
  VoiceMirrorNote,
  Question,
  QuestionRecord,
  TopicStat,
} from '../types';
import { getAllQuestions, INITIAL_LESSONS } from '../data/initialBank';
import { CHILEAN_TOPICS } from '../data/chileanTopics';

const PROFILE_KEY = 'miniteorico_user_profile_v1';
const AIRTABLE_KEY = 'miniteorico_airtable_creds_v1';
const VOICE_NOTES_KEY = 'miniteorico_voice_notes_v1';

export function getTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createInitialProfile(email = 'invitado@miniteorico.cl', nombre = 'Conductor Invitado', esInvitado = true): UserProfile {
  const initialTopicStats: Record<string, TopicStat> = {};
  CHILEAN_TOPICS.forEach((t) => {
    initialTopicStats[t.name] = {
      totalRespondidas: 0,
      correctas: 0,
      porcentajeAcierto: 0,
    };
  });

  return {
    usuario_id: `usr_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    email,
    nombre,
    esInvitado,
    racha_actual: 1,
    racha_maxima: 1,
    ultima_fecha_repaso: getTodayString(),
    historial_dias: [getTodayString()],
    lecciones_completadas: [],
    preguntas_respondidas: {},
    estadisticas_tema: initialTopicStats,
    simulacros_completados: [],
  };
}

export function getUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) {
      const fresh = createInitialProfile();
      localStorage.setItem(PROFILE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed: UserProfile = JSON.parse(raw);
    
    // Auto recalculate streak on load
    return updateStreakCheck(parsed);
  } catch (err) {
    console.error('Error loading user profile:', err);
    return createInitialProfile();
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (err) {
    console.error('Error saving user profile:', err);
  }
}

function updateStreakCheck(profile: UserProfile): UserProfile {
  const today = getTodayString();
  const lastDateStr = profile.ultima_fecha_repaso;

  if (!lastDateStr) {
    profile.ultima_fecha_repaso = today;
    profile.racha_actual = 1;
    profile.historial_dias = [today];
    return profile;
  }

  if (lastDateStr === today) {
    // Already did activity today
    return profile;
  }

  // Calculate days difference
  const lastDate = new Date(lastDateStr);
  const currentDate = new Date(today);
  const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    // Yesterday was active, keep streak active
  } else if (diffDays > 1) {
    // Missed one or more days, reset streak to 0 until user does a lesson today
    profile.racha_actual = 0;
  }

  return profile;
}

export function registerUserActivityToday(profile: UserProfile): UserProfile {
  const today = getTodayString();
  const lastDateStr = profile.ultima_fecha_repaso;

  if (lastDateStr === today) {
    // Already registered today
    saveUserProfile(profile);
    return profile;
  }

  const lastDate = lastDateStr ? new Date(lastDateStr) : null;
  const currentDate = new Date(today);

  if (lastDate) {
    const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      profile.racha_actual += 1;
    } else {
      profile.racha_actual = 1;
    }
  } else {
    profile.racha_actual = 1;
  }

  if (profile.racha_actual > profile.racha_maxima) {
    profile.racha_maxima = profile.racha_actual;
  }

  profile.ultima_fecha_repaso = today;
  if (!profile.historial_dias.includes(today)) {
    profile.historial_dias.push(today);
  }

  saveUserProfile(profile);
  return profile;
}

export function recordQuestionAnswers(
  profile: UserProfile,
  answers: Array<{ question: Question; isCorrect: boolean }>
): UserProfile {
  const today = getTodayString();
  
  // Create next review date (3 days later if failed, 7 days if correct)
  const nextReviewCorrect = new Date();
  nextReviewCorrect.setDate(nextReviewCorrect.getDate() + 7);
  const nextReviewFail = new Date();
  nextReviewFail.setDate(nextReviewFail.getDate() + 2);

  const formatStr = (d: Date) => d.toISOString().split('T')[0];

  answers.forEach(({ question, isCorrect }) => {
    const qId = question.id;
    const existing: QuestionRecord = profile.preguntas_respondidas[qId] || {
      aciertos: 0,
      fallos: 0,
      ultimoIntento: new Date().toISOString(),
      proximoRepaso: today,
    };

    if (isCorrect) {
      existing.aciertos += 1;
      existing.proximoRepaso = formatStr(nextReviewCorrect);
    } else {
      existing.fallos += 1;
      existing.proximoRepaso = formatStr(nextReviewFail);
    }

    existing.ultimoIntento = new Date().toISOString();
    profile.preguntas_respondidas[qId] = existing;

    // Update Topic Stat
    const topicName = question.tema || 'General';
    const topicStat = profile.estadisticas_tema[topicName] || {
      totalRespondidas: 0,
      correctas: 0,
      porcentajeAcierto: 0,
    };

    topicStat.totalRespondidas += 1;
    if (isCorrect) topicStat.correctas += 1;
    topicStat.porcentajeAcierto = Math.round(
      (topicStat.correctas / topicStat.totalRespondidas) * 100
    );

    profile.estadisticas_tema[topicName] = topicStat;
  });

  // Activity registered
  return registerUserActivityToday(profile);
}

export function markLessonCompleted(profile: UserProfile, lessonId: string): UserProfile {
  if (!profile.lecciones_completadas.includes(lessonId)) {
    profile.lecciones_completadas.push(lessonId);
  }
  return registerUserActivityToday(profile);
}

export function saveExamResult(profile: UserProfile, result: ExamResult): UserProfile {
  profile.simulacros_completados.unshift(result);
  saveUserProfile(profile);
  return registerUserActivityToday(profile);
}

// Spaced repetition queue generator
export function getSpacedRepetitionQuestions(profile: UserProfile): Question[] {
  const allQs = getAllQuestions();
  const today = getTodayString();

  // Find failed or due questions first
  const failedOrDueIds = new Set<string>();
  const unseenIds: string[] = [];

  allQs.forEach((q) => {
    const record = profile.preguntas_respondidas[q.id];
    if (!record) {
      unseenIds.push(q.id);
    } else if (record.fallos > 0 || record.proximoRepaso <= today) {
      failedOrDueIds.add(q.id);
    }
  });

  const selectedQuestions: Question[] = [];

  // Add failed or due questions first
  allQs.forEach((q) => {
    if (failedOrDueIds.has(q.id)) {
      selectedQuestions.push(q);
    }
  });

  // If less than 10, fill with unseen or random questions
  if (selectedQuestions.length < 10) {
    allQs.forEach((q) => {
      if (!selectedQuestions.some((sq) => sq.id === q.id)) {
        selectedQuestions.push(q);
      }
    });
  }

  return selectedQuestions.slice(0, 10);
}

// Airtable Creds Storage
export function getAirtableCredentials(): AirtableCredentials | null {
  try {
    const raw = localStorage.getItem(AIRTABLE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
}

export function saveAirtableCredentials(creds: AirtableCredentials | null): void {
  if (!creds) {
    localStorage.removeItem(AIRTABLE_KEY);
  } else {
    localStorage.setItem(AIRTABLE_KEY, JSON.stringify(creds));
  }
}

// Voice Mirror Storage
export function getVoiceNotes(): VoiceMirrorNote[] {
  try {
    const raw = localStorage.getItem(VOICE_NOTES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveVoiceNote(note: VoiceMirrorNote): VoiceMirrorNote[] {
  const existing = getVoiceNotes();
  const updated = [note, ...existing];
  try {
    localStorage.setItem(VOICE_NOTES_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Error saving voice note:', e);
  }
  return updated;
}
