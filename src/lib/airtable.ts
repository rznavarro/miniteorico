import { Lesson, Question, UserProfile, AirtableCredentials, AirtableSyncStatus } from '../types';
import { INITIAL_LESSONS, getAllQuestions } from '../data/initialBank';
import { getAirtableCredentials } from './storage';

export async function checkServerAirtableConfig(): Promise<{ configured: boolean; baseId?: string }> {
  try {
    const res = await fetch('/api/airtable/config');
    if (!res.ok) return { configured: false };
    const data = await res.json();
    return {
      configured: data.configuredOnServer,
      baseId: data.baseId,
    };
  } catch {
    return { configured: false };
  }
}

export async function testAirtableConnection(
  overrideToken?: string,
  overrideBaseId?: string
): Promise<{ success: boolean; message: string }> {
  try {
    const localCreds = getAirtableCredentials();
    const token = overrideToken || localCreds?.token;
    const baseId = overrideBaseId || localCreds?.baseId;

    const res = await fetch('/api/airtable/proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        endpoint: 'Lecciones?maxRecords=1',
        method: 'GET',
        overrideToken: token,
        overrideBaseId: baseId,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      if (res.status === 404) {
        return {
          success: false,
          message: 'Base de Airtable encontrada, pero no existe la tabla "Lecciones". Crea las tablas según la guía.',
        };
      }
      return {
        success: false,
        message: data?.airtableError?.error?.message || data?.error || 'Error al conectar con Airtable',
      };
    }

    return {
      success: true,
      message: '¡Conexión con Airtable exitosa! Las tablas están sincronizadas.',
    };
  } catch (err: any) {
    return {
      success: false,
      message: err?.message || 'Error de red al conectar con Airtable',
    };
  }
}

export async function fetchLessonsAirtable(): Promise<Lesson[]> {
  try {
    const localCreds = getAirtableCredentials();
    const res = await fetch('/api/airtable/proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        endpoint: 'Lecciones?sort%5B0%5D%5Bfield%5D=orden&sort%5B0%5D%5Bdirection%5D=asc',
        method: 'GET',
        overrideToken: localCreds?.token,
        overrideBaseId: localCreds?.baseId,
      }),
    });

    if (!res.ok) {
      return INITIAL_LESSONS;
    }

    const data = await res.json();
    if (!data.records || !Array.isArray(data.records) || data.records.length === 0) {
      return INITIAL_LESSONS;
    }

    // Fetch Questions to map to lessons
    const questions = await fetchQuestionsAirtable();

    const mappedLessons: Lesson[] = data.records.map((rec: any, idx: number) => {
      const f = rec.fields;
      const tema = f.tema || f.Tema || 'General';
      const lessonQuestions = questions.filter(
        (q) => q.tema.toLowerCase() === tema.toLowerCase()
      );

      return {
        id: rec.id || `air_les_${idx}`,
        leccion_id: f.leccion_id || f.id || `L0${idx + 1}`,
        titulo: f.titulo || f.Titulo || f.contenido?.slice(0, 30) || `Lección ${idx + 1}`,
        tema,
        contenido: f.contenido || f.Contenido || '',
        orden: Number(f.orden || f.Orden || idx + 1),
        duracion_min: Number(f.duracion_min || 3),
        preguntas: lessonQuestions.length > 0 ? lessonQuestions : INITIAL_LESSONS[0].preguntas,
      };
    });

    return mappedLessons;
  } catch (err) {
    console.warn('Fallback to local initial lessons:', err);
    return INITIAL_LESSONS;
  }
}

export async function fetchQuestionsAirtable(): Promise<Question[]> {
  try {
    const localCreds = getAirtableCredentials();
    const res = await fetch('/api/airtable/proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        endpoint: 'Preguntas',
        method: 'GET',
        overrideToken: localCreds?.token,
        overrideBaseId: localCreds?.baseId,
      }),
    });

    if (!res.ok) {
      return getAllQuestions();
    }

    const data = await res.json();
    if (!data.records || !Array.isArray(data.records) || data.records.length === 0) {
      return getAllQuestions();
    }

    return data.records.map((rec: any, idx: number) => {
      const f = rec.fields;
      return {
        id: rec.id || `air_q_${idx}`,
        pregunta: f.pregunta || f.Pregunta || 'Pregunta de examen',
        alternativa_1: f.alternativa_1 || f.Alternativa_1 || 'Opción A',
        alternativa_2: f.alternativa_2 || f.Alternativa_2 || 'Opción B',
        alternativa_3: f.alternativa_3 || f.Alternativa_3 || 'Opción C',
        correcta: Number(f.correcta || f.Correcta || 1),
        explicacion: f.explicacion || f.Explicacion || 'Fundamento de la norma de tránsito CONASET.',
        tema: f.tema || f.Tema || 'General',
        origen: f.origen || f.Origen || 'Libro del Conductor CONASET Chile',
        doble_puntuacion: Boolean(f.doble_puntuacion || f.DoblePuntuacion),
      };
    });
  } catch (err) {
    console.warn('Fallback to local initial questions:', err);
    return getAllQuestions();
  }
}

export async function pushUserProgressAirtable(profile: UserProfile): Promise<boolean> {
  try {
    const localCreds = getAirtableCredentials();

    // Loop over each topic stat to post/update Progreso_Usuario in Airtable
    const records = Object.entries(profile.estadisticas_tema).map(([tema, stat]) => ({
      fields: {
        usuario_id: profile.usuario_id,
        tema,
        '% de acierto': stat.porcentajeAcierto,
        'última fecha de repaso': profile.ultima_fecha_repaso,
        racha_actual: profile.racha_actual,
      },
    }));

    if (records.length === 0) return true;

    const res = await fetch('/api/airtable/proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        endpoint: 'Progreso_Usuario',
        method: 'POST',
        body: { records: records.slice(0, 10) },
        overrideToken: localCreds?.token,
        overrideBaseId: localCreds?.baseId,
      }),
    });

    return res.ok;
  } catch (err) {
    console.error('Error syncing user progress to Airtable:', err);
    return false;
  }
}

export const AIRTABLE_SCHEMA_GUIDE = {
  tables: [
    {
      name: 'Lecciones',
      fields: [
        { name: 'leccion_id', type: 'Single line text' },
        { name: 'titulo', type: 'Single line text' },
        { name: 'tema', type: 'Single select (los 8 temas oficiales)' },
        { name: 'contenido', type: 'Long text' },
        { name: 'orden', type: 'Number' },
        { name: 'duracion_min', type: 'Number' },
      ],
    },
    {
      name: 'Preguntas',
      fields: [
        { name: 'pregunta', type: 'Long text' },
        { name: 'alternativa_1', type: 'Single line text' },
        { name: 'alternativa_2', type: 'Single line text' },
        { name: 'alternativa_3', type: 'Single line text' },
        { name: 'correcta', type: 'Number (1, 2 o 3)' },
        { name: 'explicacion', type: 'Long text' },
        { name: 'tema', type: 'Single line text' },
        { name: 'origen', type: 'Single line text' },
        { name: 'doble_puntuacion', type: 'Checkbox' },
      ],
    },
    {
      name: 'Progreso_Usuario',
      fields: [
        { name: 'usuario_id', type: 'Single line text' },
        { name: 'tema', type: 'Single line text' },
        { name: '% de acierto', type: 'Number' },
        { name: 'última fecha de repaso', type: 'Date' },
        { name: 'racha_actual', type: 'Number' },
      ],
    },
  ],
};
