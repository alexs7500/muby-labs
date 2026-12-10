export const CRM_STAGES = [
  'Nuevo prospecto',
  'Pendiente de contacto',
  'Contactado',
  'Reunión programada',
  'Análisis de necesidades',
  'Cotización en preparación',
  'Cotización enviada',
  'En negociación',
  'Ganado',
  'Perdido',
] as const;

export type CrmStage = (typeof CRM_STAGES)[number];

export const CRM_ACTIVITY_TYPES = [
  'activity',
  'communication',
  'internal_note',
  'reminder',
  'next_task',
  'stage_change',
] as const;

export type CrmActivityType = (typeof CRM_ACTIVITY_TYPES)[number];

export const CRM_CHANNELS = [
  'WhatsApp',
  'Email',
  'Llamada',
  'Videollamada',
  'Reunión',
  'Interno',
] as const;

export type CrmChannel = (typeof CRM_CHANNELS)[number];

export const CRM_CURRENCIES = ['USD', 'PEN', 'EUR'] as const;
export type CrmCurrency = (typeof CRM_CURRENCIES)[number];

export const CRM_PRIORITIES = ['Baja', 'Media', 'Alta'] as const;
export type CrmPriority = (typeof CRM_PRIORITIES)[number];

export const CLIENT_TYPES = ['Prospect', 'Active Client', 'Former Client'] as const;
export type ClientType = (typeof CLIENT_TYPES)[number];

export interface CrmClientRow {
  id: string;
  email: string;
  email_normalized: string;
  full_name: string;
  business_name: string | null;
  country: string | null;
  phone: string | null;
  preferred_language: 'en' | 'es';
  client_type: ClientType;
  created_at: string;
  updated_at: string;
}

export interface CrmOpportunityRow {
  id: string;
  client_id: string | null;
  lead_id: string | null;
  title: string;
  owner: string;
  stage: CrmStage;
  estimated_value: number;
  currency: CrmCurrency;
  next_action: string | null;
  next_action_date: string | null;
  priority: CrmPriority;
  source: string;
  lost_reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface CrmActivityRow {
  id: string;
  opportunity_id: string;
  client_id: string | null;
  activity_type: CrmActivityType;
  channel: CrmChannel;
  title: string;
  description: string | null;
  due_at: string | null;
  is_completed: boolean;
  created_by: string;
  created_at: string;
}

export const CRM_ACTIVITY_LABELS: Record<CrmActivityType, string> = {
  activity: 'Actividad',
  communication: 'Comunicación',
  internal_note: 'Nota interna',
  reminder: 'Recordatorio',
  next_task: 'Próxima tarea',
  stage_change: 'Cambio de estado',
};

export const CRM_STAGE_BADGE_CLASSES: Record<CrmStage, string> = {
  'Nuevo prospecto': 'bg-slate-100 text-slate-700 border-slate-200',
  'Pendiente de contacto': 'bg-amber-50 text-amber-800 border-amber-200',
  Contactado: 'bg-sky-50 text-sky-800 border-sky-200',
  'Reunión programada': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  'Análisis de necesidades': 'bg-violet-50 text-violet-800 border-violet-200',
  'Cotización en preparación': 'bg-blue-50 text-blue-800 border-blue-200',
  'Cotización enviada': 'bg-cyan-50 text-cyan-800 border-cyan-200',
  'En negociación': 'bg-orange-50 text-orange-800 border-orange-200',
  Ganado: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Perdido: 'bg-rose-50 text-rose-800 border-rose-200',
};
