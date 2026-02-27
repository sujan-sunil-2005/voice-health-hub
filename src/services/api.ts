import type { Patient, TranscribeResponse, ExtractResponse } from "@/types/patient";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// Simulated delay
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Mock data
const mockPatients: Patient[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    age: 45,
    gender: "female",
    symptoms: ["Headache", "Fatigue", "Nausea"],
    severity: "moderate",
    possibleCondition: "Migraine",
    duration: "3 days",
    transcript: "Patient reports persistent headache for the past three days with accompanying fatigue and occasional nausea.",
    date: "2025-02-25",
  },
  {
    id: "2",
    name: "Michael Chen",
    age: 62,
    gender: "male",
    symptoms: ["Chest Pain", "Shortness of Breath"],
    severity: "severe",
    possibleCondition: "Angina Pectoris",
    duration: "1 week",
    transcript: "Patient experiencing chest pain and shortness of breath, worsening with physical activity over the past week.",
    date: "2025-02-24",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    age: 28,
    gender: "female",
    symptoms: ["Sore Throat", "Cough"],
    severity: "mild",
    possibleCondition: "Upper Respiratory Infection",
    duration: "2 days",
    transcript: "Patient presents with sore throat and dry cough starting two days ago. No fever reported.",
    date: "2025-02-23",
  },
  {
    id: "4",
    name: "James Williams",
    age: 55,
    gender: "male",
    symptoms: ["Joint Pain", "Swelling", "Stiffness"],
    severity: "moderate",
    possibleCondition: "Rheumatoid Arthritis",
    duration: "2 weeks",
    transcript: "Patient reports joint pain and swelling in both hands, with morning stiffness lasting over an hour.",
    date: "2025-02-22",
  },
  {
    id: "5",
    name: "Aisha Patel",
    age: 34,
    gender: "female",
    symptoms: ["Abdominal Pain", "Bloating"],
    severity: "mild",
    possibleCondition: "Irritable Bowel Syndrome",
    duration: "5 days",
    transcript: "Patient describes intermittent abdominal pain and bloating, particularly after meals.",
    date: "2025-02-21",
  },
];

export async function transcribeAudio(_audio: File | Blob): Promise<TranscribeResponse> {
  await delay(2000);
  return {
    transcript:
      "Patient reports experiencing persistent headaches for the past three days, accompanied by mild fatigue and occasional nausea. The headache is primarily located in the frontal region and worsens in the afternoon. Over-the-counter pain medication provides temporary relief.",
  };
}

export async function extractSymptoms(_transcript: string): Promise<ExtractResponse> {
  await delay(1500);
  return {
    symptoms: ["Headache", "Fatigue", "Nausea"],
    duration: "3 days",
    severity: "moderate",
    possibleCondition: "Tension Headache / Migraine",
  };
}

export async function savePatient(patient: Omit<Patient, "id" | "date">): Promise<Patient> {
  await delay(1000);
  return {
    ...patient,
    id: Math.random().toString(36).substring(7),
    date: new Date().toISOString().split("T")[0],
  };
}

export async function getPatients(): Promise<Patient[]> {
  await delay(800);
  return mockPatients;
}

export async function loginUser(email: string, _password: string): Promise<{ user: { email: string; name: string } }> {
  await delay(1000);
  if (email === "test@test.com") {
    throw new Error("Invalid credentials");
  }
  return {
    user: { email, name: email.split("@")[0].replace(/\./g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) },
  };
}
