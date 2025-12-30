
export interface MaturityLevel {
  level: number;
  label: string;
  description: string;
}

export interface SocialDriver {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface AssessmentData {
  [driverId: string]: number;
}

export type AssessmentReport = {
  userId: string;
  responses: {
    driverKey: string;
    driverName: string;
    score: number;
    level: string;
  }[];
  totalScore: number;
  averageScore: number;
  maturityLevel: string;
  reflection?: string;
  createdAt?: string;
};

