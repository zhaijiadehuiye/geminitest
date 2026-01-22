import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, HRAnalysisResponse } from "../types";

const parseJSONFromText = (text: string): any => {
  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("No JSON found");
  } catch (e) {
    console.error("Failed to parse JSON from Gemini response", e);
    return null;
  }
};

export const fetchHRAdvice = async (profile: UserProfile): Promise<HRAnalysisResponse> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please set process.env.API_KEY");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Role: You are a Senior HR Director (Tech Recruiter) at a top-tier Chinese Internet company (like Alibaba, ByteDance, Tencent). You are known for being brutally honest, data-driven, and pragmatic.
    
    Context: A student has approached you asking: "Are standards getting stricter? How can a 'Double-Non' (双非 - non-elite university) student get a starting salary of 10,000 RMB?"

    User Profile:
    - University Tier: ${profile.universityType}
    - Year: ${profile.year}
    - Target Role: ${profile.direction}
    - Current Skills/Status: ${profile.currentSkills}

    Task: Provide a detailed analysis and learning roadmap.
    
    Requirements:
    1. **Reality Check**: Analyze if standards are stricter. Cite "real" (simulated based on your training data) trends from reports like Boss Zhipin, Lagou, or annual HR hiring stats. Mention the "Headcount vs Resume" ratio.
    2. **The 10k Standard**: Define exactly what technical capability equals 10k RMB for a Double-Non grad. It's not just syntax; it's project depth.
    3. **Learning Path**: Breakdown skills with ESTIMATED HOURS.
    4. **Data**: Provide data points for charts.

    Output Format:
    Return a JSON object strictly matching this schema, followed by nothing else.
    {
      "markdownReport": "A string containing the text analysis in Markdown format. Use headings, bold text, and bullet points. Be professional but strict.",
      "marketStats": [
        {
          "title": "Resume Pass Rate by University Tier (2024)",
          "xAxisLabel": "University Type",
          "yAxisLabel": "Pass Rate %",
          "description": "The drop in screening pass rates for non-985/211 candidates.",
          "data": [
            {"name": "985", "value": 35},
            {"name": "211", "value": 20},
            {"name": "Double-Non", "value": 4},
            {"name": "Vocational", "value": 1}
          ]
        },
        {
          "title": "Salary vs. Project Depth (Backend)",
          "xAxisLabel": "Skill Depth",
          "yAxisLabel": "Avg Offer (RMB)",
          "description": "Correlation between specific tech stack depth and salary.",
          "data": [
             {"name": "CRUD Only", "value": 6000},
             {"name": "High Concurrency", "value": 11000},
             {"name": "Source Code Read", "value": 14000},
             {"name": "Distributed Sys", "value": 18000}
          ]
        }
      ],
      "learningPath": {
        "totalHours": 800,
        "phases": [
          {
            "phaseName": "Foundation (The Filter)",
            "skills": [
              {"name": "Java Core / JVM", "hours": 60, "priority": "High", "reason": "Must pass coding test"},
              {"name": "DSA (LeetCode)", "hours": 100, "priority": "High", "reason": "The absolute barrier to entry"}
            ]
          }
        ]
      },
      "salaryPrediction": {
        "min": 8000,
        "max": 12000,
        "confidence": 85
      }
    }
    
    IMPORTANT: 
    - Adjust the 'marketStats' and 'learningPath' dynamically based on the user's chosen direction (${profile.direction}). 
    - For example, if Frontend, focus on React/Vue principles, not JVM.
    - Be specific about hours. 10k usually requires ~600-1000 hours of deliberate practice for non-elites.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response");

    const data = parseJSONFromText(text);
    if (!data) throw new Error("Invalid JSON format");

    return data as HRAnalysisResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};