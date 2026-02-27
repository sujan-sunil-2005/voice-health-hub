export type Severity = "mild" | "moderate" | "severe";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  symptoms: string[];
  severity: Severity;
  possibleCondition: string;
  duration: string;
  transcript: string;
  date: string;
}

export interface TranscribeResponse {
  transcript: string;
}

export interface ExtractResponse {
  symptoms: string[];
  duration: string;
  severity: Severity;
  possibleCondition: string;
}

export interface AuthUser {
  email: string;
  name: string;
}
