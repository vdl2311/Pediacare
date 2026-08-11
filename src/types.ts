export type AgeGroup = 'baby' | 'toddler' | 'child' | 'adolescent';

export interface AgeGroupInfo {
  id: AgeGroup;
  label: string;
  ageRange: string;
  icon: string;
  color: string;
  bgLight: string;
  description: string;
}

export interface GrowthRecord {
  date: string;
  ageMonths: number;
  weightKg: number;
  heightCm: number;
  percentileWeight: string;
  percentileHeight: string;
}

export interface VaccineRecord {
  id: string;
  vaccineName: string;
  dose: string;
  dateAdministered: string;
  status: 'completed' | 'pending' | 'overdue';
  nextDoseDate?: string;
  notes?: string;
}

export interface MedicalConsultation {
  id: string;
  date: string;
  doctorName: string;
  doctorCRM: string;
  specialty: string;
  reasonForVisit: string;
  chiefComplaint: string;
  diagnosis: string;
  icdCode?: string;
  vitalSigns: {
    temperature: string;
    heartRate: string;
    bloodPressure?: string;
    oxygenSaturation?: string;
    weightKg: number;
    heightCm: number;
  };
  summaryNotes: string;
  recommendations: string[];
  attachments?: {
    name: string;
    type: string;
    size: string;
  }[];
}

export interface MedicalRecord {
  patientId: string;
  bloodType: string;
  knownAllergies: string[];
  chronicConditions: string[];
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  pediatrician: {
    name: string;
    crm: string;
    phone: string;
    clinic: string;
  };
  consultations: MedicalConsultation[];
  growthHistory: GrowthRecord[];
  vaccinations: VaccineRecord[];
}

export interface Prescription {
  id: string;
  code: string;
  issueDate: string;
  validUntil: string;
  doctorName: string;
  doctorCRM: string;
  status: 'active' | 'completed' | 'cancelled';
  medications: {
    name: string;
    activeIngredient: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
    timeSlots: string[];
    weightBasedDosageNote?: string;
  }[];
  generalInstructions: string;
  digitalSignatureHash: string;
}

export interface PostCareGuidance {
  id: string;
  title: string;
  category: 'fever' | 'respiratory' | 'gastrointestinal' | 'medication_care' | 'general_post_op' | 'nutrition';
  targetAgeGroup: AgeGroup;
  summary: string;
  keyInstructions: string[];
  warningSigns: string[]; // Sinais de alerta para retorno imediato
  kidFriendlyMessage?: string; // Linguagem lúdica adaptada
  recommendedDiet?: string[];
  updatedAt: string;
}

export interface FeedbackItem {
  id: string;
  patientId: string;
  patientName: string;
  authorType: 'responsible' | 'patient';
  authorName: string;
  category: 'atendimento' | 'instalacoes' | 'portal' | 'orientacoes' | 'geral';
  rating: number; // 1 to 5
  satisfactionEmoji?: string;
  subject: string;
  message: string;
  allowContact: boolean;
  isAnonymous: boolean;
  status: 'pending' | 'in_review' | 'responded';
  createdAt: string;
  response?: {
    respondedBy: string;
    respondedAt: string;
    message: string;
  };
}

export interface PatientUser {
  id: string;
  prontuarioCode: string; // Ex: PED-2024-884
  cpfResponsible: string;
  fullName: string;
  dateOfBirth: string; // YYYY-MM-DD
  gender: 'female' | 'male' | 'other';
  responsibleName: string;
  responsibleRelationship: string;
  responsiblePhone: string;
  email: string;
  ageGroup: AgeGroup;
  avatarUrl?: string;
  medicalRecord: MedicalRecord;
  prescriptions: Prescription[];
  feedbacks: FeedbackItem[];
}

export type MainTab = 'home' | 'prontuario' | 'prescricoes' | 'orientacoes' | 'sugestoes';
