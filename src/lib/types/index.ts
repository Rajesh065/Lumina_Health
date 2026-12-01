export type AppointmentStatus = "scheduled" | "completed" | "cancelled" | "no_show" | "in_progress";
export type AppointmentType = "video" | "in_person" | "phone" | "follow_up";
export type PatientStatus = "active" | "inactive" | "pending";
export type RecordType = "lab" | "imaging" | "note" | "prescription" | "vital" | "allergy" | "condition";
export type Severity = "low" | "moderate" | "high" | "critical";
export type MedicationStatus = "active" | "completed" | "discontinued";

export interface User {
  id: string;
  email: string;
  name: string;
  role: "patient" | "doctor" | "admin" | "nurse";
  avatar?: string;
  specialty?: string;
  createdAt: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: "male" | "female" | "other";
  bloodType?: string;
  status: PatientStatus;
  lastVisit?: string;
  conditions: string[];
  allergies: string[];
  avatarColor: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  type: AppointmentType;
  status: AppointmentStatus;
  date: string;
  time: string;
  duration: number;
  reason: string;
  notes?: string;
  location?: string;
}

export interface VitalSign {
  id: string;
  patientId: string;
  recordedAt: string;
  heartRate: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  temperature: number;
  oxygenSaturation: number;
  respiratoryRate: number;
  weight?: number;
  height?: number;
}

export interface Medication {
  id: string;
  patientId: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  status: MedicationStatus;
  prescribedBy: string;
  instructions?: string;
}

export interface HealthRecord {
  id: string;
  patientId: string;
  type: RecordType;
  title: string;
  date: string;
  provider: string;
  summary: string;
  severity?: Severity;
  attachments?: number;
}

export interface AIInsight {
  id: string;
  type: "symptom" | "risk" | "medication" | "lifestyle" | "general";
  title: string;
  content: string;
  severity: "info" | "warning" | "success" | "critical";
  actionable: boolean;
  actionLabel?: string;
  createdAt: string;
  isRead: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface DashboardStats {
  upcomingAppointments: number;
  activePatients: number;
  todayAppointments: number;
  pendingRecords: number;
  recentAppointments: Appointment[];
  recentVitals: VitalSign[];
  insights: AIInsight[];
  medicationsDue: Medication[];
}

export interface NavItem {
  title: string;
  href: string;
  icon: string;
}
