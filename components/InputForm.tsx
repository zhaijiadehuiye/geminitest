import React, { useState } from 'react';
import { UserProfile, JobDirection } from '../types';

interface InputFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [profile, setProfile] = useState<UserProfile>({
    universityType: 'Double-Non',
    year: 'Senior (2025 Grad)',
    direction: JobDirection.BACKEND_JAVA,
    currentSkills: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(profile);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto border border-slate-100">
      <div className="mb-6 border-b border-slate-100 pb-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-blue-600 text-white p-1 rounded text-sm">HR</span>
          Candidate Profile Assessment
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Tell me your background. I'll give you the brutal truth and a plan.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">University Tier</label>
            <select
              className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 bg-white"
              value={profile.universityType}
              onChange={(e) => setProfile({ ...profile, universityType: e.target.value as any })}
            >
              <option value="985/211">985 / 211 Project</option>
              <option value="Double-Non">Double-Non (Ordinary Undergraduate)</option>
              <option value="Overseas">Overseas University</option>
              <option value="Other">Vocational / Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Current Year</label>
            <select
              className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 bg-white"
              value={profile.year}
              onChange={(e) => setProfile({ ...profile, year: e.target.value })}
            >
              <option value="Freshman">Freshman (Year 1)</option>
              <option value="Sophomore">Sophomore (Year 2)</option>
              <option value="Junior">Junior (Year 3)</option>
              <option value="Senior (2025 Grad)">Senior (Graduating Soon)</option>
              <option value="Graduated">Already Graduated</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Target Direction</label>
          <select
            className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 bg-white"
            value={profile.direction}
            onChange={(e) => setProfile({ ...profile, direction: e.target.value as JobDirection })}
          >
            {Object.values(JobDirection).map((dir) => (
              <option key={dir} value={dir}>{dir}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Current Skills & Concerns</label>
          <textarea
            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 min-h-[100px]"
            placeholder="e.g., I know basic Java syntax and made a simple CRUD app. I'm worried about the algorithm interviews..."
            value={profile.currentSkills}
            onChange={(e) => setProfile({ ...profile, currentSkills: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition-all ${
            isLoading
              ? 'bg-slate-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transform active:scale-[0.99]'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Market Data...
            </span>
          ) : (
            'Generate Career Analysis Report'
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;