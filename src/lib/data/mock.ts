import type {
  User, Patient, Appointment, VitalSign, Medication, HealthRecord,
  AIInsight, ChatMessage, Notification, DashboardStats
} from "../types";

export const currentUser: User = {
  id: "doc_001",
  email: "dr.sarah.chen@lumina.health",
  name: "Dr. Sarah Chen",
  role: "doctor",
  specialty: "Internal Medicine",
  createdAt: "2023-06-12T09:00:00Z",
};

export const patients: Patient[] = [
  { id: "pat_001", name: "James Wilson", email: "j.wilson@email.com", phone: "+1 555-0101", dateOfBirth: "1985-03-14", gender: "male", bloodType: "A+", status: "active", lastVisit: "2026-11-28", conditions: ["Hypertension", "Type 2 Diabetes"], allergies: ["Penicillin"], avatarColor: "#3B82F6" },
  { id: "pat_002", name: "Maria Garcia", email: "m.garcia@email.com", phone: "+1 555-0102", dateOfBirth: "1992-07-22", gender: "female", bloodType: "O-", status: "active", lastVisit: "2026-11-25", conditions: ["Asthma"], allergies: ["Peanuts", "Latex"], avatarColor: "#EC4899" },
  { id: "pat_003", name: "Robert Kim", email: "r.kim@email.com", phone: "+1 555-0103", dateOfBirth: "1978-11-05", gender: "male", bloodType: "B+", status: "active", lastVisit: "2026-11-20", conditions: ["Hyperlipidemia"], allergies: [], avatarColor: "#10B981" },
  { id: "pat_004", name: "Emily Thompson", email: "e.thompson@email.com", phone: "+1 555-0104", dateOfBirth: "1998-01-30", gender: "female", bloodType: "AB+", status: "active", lastVisit: "2026-11-15", conditions: ["Anxiety", "Migraine"], allergies: ["Sulfa drugs"], avatarColor: "#8B5CF6" },
  { id: "pat_005", name: "David Patel", email: "d.patel@email.com", phone: "+1 555-0105", dateOfBirth: "1965-09-18", gender: "male", bloodType: "A-", status: "active", lastVisit: "2026-11-10", conditions: ["COPD", "Hypertension", "Osteoarthritis"], allergies: ["Codeine"], avatarColor: "#F59E0B" },
  { id: "pat_006", name: "Sophia Martinez", email: "s.martinez@email.com", phone: "+1 555-0106", dateOfBirth: "2001-04-12", gender: "female", bloodType: "O+", status: "pending", lastVisit: undefined, conditions: [], allergies: [], avatarColor: "#EF4444" },
  { id: "pat_007", name: "Michael Brown", email: "m.brown@email.com", phone: "+1 555-0107", dateOfBirth: "1980-12-03", gender: "male", bloodType: "B-", status: "active", lastVisit: "2026-10-28", conditions: ["GERD"], allergies: ["Aspirin"], avatarColor: "#06B6D4" },
  { id: "pat_008", name: "Olivia Lee", email: "o.lee@email.com", phone: "+1 555-0108", dateOfBirth: "1995-06-25", gender: "female", bloodType: "A+", status: "active", lastVisit: "2026-11-22", conditions: ["Hypothyroidism"], allergies: [], avatarColor: "#84CC16" },
];

export const appointments: Appointment[] = [
  { id: "apt_001", patientId: "pat_001", patientName: "James Wilson", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "video", status: "scheduled", date: "2026-12-02", time: "09:00", duration: 30, reason: "Diabetes follow-up", notes: "Review HbA1c results" },
  { id: "apt_002", patientId: "pat_002", patientName: "Maria Garcia", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "in_person", status: "scheduled", date: "2026-12-02", time: "10:30", duration: 45, reason: "Asthma control review", location: "Clinic Room 3" },
  { id: "apt_003", patientId: "pat_004", patientName: "Emily Thompson", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "video", status: "scheduled", date: "2026-12-02", time: "14:00", duration: 30, reason: "Migraine management" },
  { id: "apt_004", patientId: "pat_005", patientName: "David Patel", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "in_person", status: "scheduled", date: "2026-12-03", time: "11:00", duration: 45, reason: "COPD & BP check", location: "Clinic Room 1" },
  { id: "apt_005", patientId: "pat_003", patientName: "Robert Kim", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "phone", status: "scheduled", date: "2026-12-03", time: "15:30", duration: 20, reason: "Lab results discussion" },
  { id: "apt_006", patientId: "pat_008", patientName: "Olivia Lee", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "follow_up", status: "completed", date: "2026-11-28", time: "09:30", duration: 30, reason: "Thyroid medication review" },
  { id: "apt_007", patientId: "pat_001", patientName: "James Wilson", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "in_person", status: "completed", date: "2026-11-20", time: "10:00", duration: 40, reason: "Annual physical", location: "Clinic Room 2" },
  { id: "apt_008", patientId: "pat_007", patientName: "Michael Brown", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "video", status: "cancelled", date: "2026-11-25", time: "16:00", duration: 30, reason: "GERD symptoms" },
  { id: "apt_009", patientId: "pat_002", patientName: "Maria Garcia", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "video", status: "completed", date: "2026-11-18", time: "11:00", duration: 25, reason: "Asthma flare-up" },
  { id: "apt_010", patientId: "pat_005", patientName: "David Patel", doctorId: "doc_001", doctorName: "Dr. Sarah Chen", type: "in_person", status: "completed", date: "2026-11-12", time: "14:30", duration: 45, reason: "Joint pain evaluation", location: "Clinic Room 4" },
];

export const vitals: VitalSign[] = [
  { id: "vit_001", patientId: "pat_001", recordedAt: "2026-11-28T09:15:00Z", heartRate: 78, bloodPressureSystolic: 138, bloodPressureDiastolic: 88, temperature: 98.4, oxygenSaturation: 97, respiratoryRate: 16, weight: 198, height: 70 },
  { id: "vit_002", patientId: "pat_002", recordedAt: "2026-11-25T10:40:00Z", heartRate: 92, bloodPressureSystolic: 118, bloodPressureDiastolic: 76, temperature: 98.6, oxygenSaturation: 95, respiratoryRate: 18, weight: 142 },
  { id: "vit_003", patientId: "pat_005", recordedAt: "2026-11-12T14:45:00Z", heartRate: 84, bloodPressureSystolic: 145, bloodPressureDiastolic: 92, temperature: 98.2, oxygenSaturation: 93, respiratoryRate: 20, weight: 210 },
  { id: "vit_004", patientId: "pat_004", recordedAt: "2026-11-15T11:20:00Z", heartRate: 72, bloodPressureSystolic: 112, bloodPressureDiastolic: 70, temperature: 98.5, oxygenSaturation: 99, respiratoryRate: 14, weight: 128 },
  { id: "vit_005", patientId: "pat_003", recordedAt: "2026-11-20T09:00:00Z", heartRate: 68, bloodPressureSystolic: 132, bloodPressureDiastolic: 82, temperature: 98.3, oxygenSaturation: 98, respiratoryRate: 15, weight: 185 },
  { id: "vit_006", patientId: "pat_008", recordedAt: "2026-11-28T09:35:00Z", heartRate: 74, bloodPressureSystolic: 120, bloodPressureDiastolic: 78, temperature: 98.4, oxygenSaturation: 99, respiratoryRate: 14, weight: 135 },
];

export const medications: Medication[] = [
  { id: "med_001", patientId: "pat_001", name: "Metformin", dosage: "500 mg", frequency: "Twice daily", startDate: "2024-03-15", status: "active", prescribedBy: "Dr. Sarah Chen", instructions: "Take with meals" },
  { id: "med_002", patientId: "pat_001", name: "Lisinopril", dosage: "10 mg", frequency: "Once daily", startDate: "2024-03-15", status: "active", prescribedBy: "Dr. Sarah Chen" },
  { id: "med_003", patientId: "pat_002", name: "Albuterol Inhaler", dosage: "90 mcg", frequency: "As needed", startDate: "2023-08-01", status: "active", prescribedBy: "Dr. Sarah Chen", instructions: "2 puffs every 4-6 hrs as needed" },
  { id: "med_004", patientId: "pat_002", name: "Fluticasone", dosage: "110 mcg", frequency: "Twice daily", startDate: "2025-01-10", status: "active", prescribedBy: "Dr. Sarah Chen" },
  { id: "med_005", patientId: "pat_005", name: "Amlodipine", dosage: "5 mg", frequency: "Once daily", startDate: "2023-11-20", status: "active", prescribedBy: "Dr. Sarah Chen" },
  { id: "med_006", patientId: "pat_005", name: "Tiotropium", dosage: "18 mcg", frequency: "Once daily", startDate: "2024-06-01", status: "active", prescribedBy: "Dr. Sarah Chen" },
  { id: "med_007", patientId: "pat_004", name: "Sumatriptan", dosage: "50 mg", frequency: "As needed", startDate: "2025-04-12", status: "active", prescribedBy: "Dr. Sarah Chen", instructions: "At onset of migraine" },
  { id: "med_008", patientId: "pat_008", name: "Levothyroxine", dosage: "75 mcg", frequency: "Once daily", startDate: "2024-09-01", status: "active", prescribedBy: "Dr. Sarah Chen", instructions: "Take on empty stomach" },
  { id: "med_009", patientId: "pat_003", name: "Atorvastatin", dosage: "20 mg", frequency: "Once daily at night", startDate: "2025-02-18", status: "active", prescribedBy: "Dr. Sarah Chen" },
  { id: "med_010", patientId: "pat_007", name: "Omeprazole", dosage: "20 mg", frequency: "Once daily", startDate: "2025-07-01", status: "active", prescribedBy: "Dr. Sarah Chen" },
];

export const healthRecords: HealthRecord[] = [
  { id: "rec_001", patientId: "pat_001", type: "lab", title: "HbA1c & Lipid Panel", date: "2026-11-22", provider: "LabCorp", summary: "HbA1c 7.2% (improved from 7.8%). LDL 118 mg/dL. Continue current regimen.", severity: "moderate" },
  { id: "rec_002", patientId: "pat_002", type: "note", title: "Asthma Progress Note", date: "2026-11-25", provider: "Dr. Sarah Chen", summary: "Patient reports improved control with current inhaler regimen. Peak flow improved.", severity: "low" },
  { id: "rec_003", patientId: "pat_005", type: "imaging", title: "Chest X-Ray", date: "2026-11-10", provider: "Radiology Associates", summary: "Mild hyperinflation consistent with COPD. No acute infiltrate.", severity: "moderate", attachments: 2 },
  { id: "rec_004", patientId: "pat_004", type: "note", title: "Migraine Follow-up", date: "2026-11-15", provider: "Dr. Sarah Chen", summary: "Frequency reduced to 2-3 per month. Sumatriptan effective. Discuss preventive options next visit.", severity: "low" },
  { id: "rec_005", patientId: "pat_001", type: "lab", title: "Comprehensive Metabolic Panel", date: "2026-11-20", provider: "LabCorp", summary: "Creatinine 1.1, eGFR 78. Electrolytes within normal limits.", severity: "low" },
  { id: "rec_006", patientId: "pat_008", type: "lab", title: "TSH & Free T4", date: "2026-11-20", provider: "Quest Diagnostics", summary: "TSH 2.4 mIU/L (normal). Free T4 within range. Dose adequate.", severity: "low" },
  { id: "rec_007", patientId: "pat_003", type: "lab", title: "Lipid Panel", date: "2026-11-05", provider: "LabCorp", summary: "Total cholesterol 198, LDL 112, HDL 52, Triglycerides 140. Good response to statin.", severity: "low" },
  { id: "rec_008", patientId: "pat_005", type: "note", title: "COPD Management Note", date: "2026-11-12", provider: "Dr. Sarah Chen", summary: "Stable on tiotropium. Encouraged pulmonary rehab referral and smoking cessation resources.", severity: "moderate" },
];

export const insights: AIInsight[] = [
  { id: "ins_001", type: "risk", title: "Elevated BP trend — James Wilson", content: "Last 3 readings show systolic BP averaging 138. Consider lifestyle counseling or dose adjustment of Lisinopril at next visit.", severity: "warning", actionable: true, actionLabel: "View patient", createdAt: "2026-11-29T08:00:00Z", isRead: false },
  { id: "ins_002", type: "medication", title: "Potential interaction check", content: "David Patel is on Amlodipine + Tiotropium. No major interaction flagged, but monitor for increased heart rate.", severity: "info", actionable: true, actionLabel: "Review meds", createdAt: "2026-11-28T14:00:00Z", isRead: false },
  { id: "ins_003", type: "lifestyle", title: "Asthma control improving — Maria Garcia", content: "Symptom frequency and rescue inhaler use down 40% over 90 days. Continue current controller therapy.", severity: "success", actionable: false, createdAt: "2026-11-26T11:00:00Z", isRead: true },
  { id: "ins_004", type: "symptom", title: "Follow-up suggested — Emily Thompson", content: "Patient reported 4 migraine days last month. Preventive therapy discussion may be beneficial.", severity: "info", actionable: true, actionLabel: "Open chart", createdAt: "2026-11-25T09:30:00Z", isRead: false },
  { id: "ins_005", type: "general", title: "Today's schedule is light", content: "You have 3 appointments today. 1 video, 1 in-person, 1 phone. No critical lab alerts pending.", severity: "info", actionable: false, createdAt: "2026-12-01T07:00:00Z", isRead: true },
];

export const chatHistory: ChatMessage[] = [
  { id: "msg_001", role: "assistant", content: "Hello Dr. Chen. I'm Lumina AI, your clinical assistant. I can help with patient summaries, differential suggestions, medication checks, and guideline references. How can I assist you today?", timestamp: "2026-12-01T08:00:00Z" },
  { id: "msg_002", role: "user", content: "Summarize James Wilson's recent status", timestamp: "2026-12-01T08:01:00Z" },
  { id: "msg_003", role: "assistant", content: "James Wilson (40M, A+):\n• Conditions: Hypertension, Type 2 Diabetes\n• Last visit: Nov 28, 2026\n• Latest vitals: BP 138/88, HR 78, SpO2 97%\n• Labs: HbA1c 7.2% (improved), LDL 118\n• Meds: Metformin 500mg BID, Lisinopril 10mg daily\n• AI note: BP trend slightly elevated — consider review at upcoming Dec 2 video visit.", timestamp: "2026-12-01T08:01:20Z" },
];

export const notifications: Notification[] = [
  { id: "not_001", title: "Upcoming appointment", message: "James Wilson — Video visit in 45 minutes", type: "info", isRead: false, createdAt: "2026-12-02T08:15:00Z", link: "/appointments" },
  { id: "not_002", title: "Lab result ready", message: "New HbA1c result for James Wilson", type: "success", isRead: false, createdAt: "2026-11-22T16:00:00Z", link: "/records" },
  { id: "not_003", title: "AI Risk Alert", message: "Elevated BP trend detected for James Wilson", type: "warning", isRead: false, createdAt: "2026-11-29T08:00:00Z", link: "/ai-advisor" },
  { id: "not_004", title: "Appointment cancelled", message: "Michael Brown cancelled Nov 25 video visit", type: "info", isRead: true, createdAt: "2026-11-24T10:00:00Z", link: "/appointments" },
];

export function getDashboardStats(): DashboardStats {
  const today = "2026-12-02";
  return {
    upcomingAppointments: appointments.filter(a => a.status === "scheduled").length,
    activePatients: patients.filter(p => p.status === "active").length,
    todayAppointments: appointments.filter(a => a.date === today && a.status === "scheduled").length,
    pendingRecords: healthRecords.filter(r => r.severity === "moderate" || r.severity === "high").length,
    recentAppointments: appointments.filter(a => a.status === "scheduled").slice(0, 5),
    recentVitals: vitals.slice(0, 4),
    insights: insights.slice(0, 3),
    medicationsDue: medications.filter(m => m.status === "active").slice(0, 4),
  };
}

export const statusColors: Record<string, string> = {
  scheduled: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  cancelled: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  no_show: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  in_progress: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  inactive: "bg-zinc-100 text-zinc-600",
  pending: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
};

export const typeLabels: Record<string, string> = {
  video: "Video Visit",
  in_person: "In-Person",
  phone: "Phone",
  follow_up: "Follow-up",
};
