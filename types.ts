export enum JobDirection {
  BACKEND_JAVA = "Backend (Java)",
  BACKEND_GO = "Backend (Go/C++)",
  FRONTEND = "Frontend (React/Vue)",
  FULLSTACK = "Fullstack",
  AI_ENGINEERING = "AI/LLM Engineering"
}

export interface SkillNode {
  name: string;
  hours: number;
  priority: 'High' | 'Medium' | 'Low';
  reason: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  category?: string;
}

export interface HRAnalysisResponse {
  markdownReport: string;
  marketStats: {
    title: string;
    data: ChartDataPoint[];
    xAxisLabel: string;
    yAxisLabel: string;
    description: string;
  }[];
  learningPath: {
    totalHours: number;
    phases: {
      phaseName: string;
      skills: SkillNode[];
    }[];
  };
  salaryPrediction: {
    min: number;
    max: number;
    confidence: number;
  };
}

export interface UserProfile {
  universityType: '985/211' | 'Double-Non' | 'Overseas' | 'Other';
  year: string;
  direction: JobDirection;
  currentSkills: string;
}