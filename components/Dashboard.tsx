import React from 'react';
import { HRAnalysisResponse } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import ReactMarkdown from 'react-markdown';

interface DashboardProps {
  data: HRAnalysisResponse;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ data, onReset }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header Summary */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Analysis Complete</h1>
          <p className="text-slate-300">Target Salary: <span className="text-green-400 font-bold">¥10,000+</span> / month</p>
          <div className="mt-4 flex gap-4">
             <div className="bg-white/10 px-4 py-2 rounded-lg">
                <div className="text-xs text-slate-400">Est. Prep Time</div>
                <div className="text-xl font-bold text-yellow-400">{data.learningPath.totalHours} Hours</div>
             </div>
             <div className="bg-white/10 px-4 py-2 rounded-lg">
                <div className="text-xs text-slate-400">Salary Range (Predicted)</div>
                <div className="text-xl font-bold text-green-400">¥{data.salaryPrediction.min} - ¥{data.salaryPrediction.max}</div>
             </div>
          </div>
        </div>
        <button 
          onClick={onReset}
          className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors border border-white/20"
        >
          New Assessment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main HR Report - Markdown */}
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">
                   Market Reality Check
                </h3>
                <div className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600 prose-strong:text-slate-900">
                    <ReactMarkdown>{data.markdownReport}</ReactMarkdown>
                </div>
            </div>

            {/* Learning Path */}
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6 flex justify-between items-center">
                   <span>Skills Roadmap to 10k</span>
                   <span className="text-sm font-normal text-slate-500 bg-slate-100 px-3 py-1 rounded-full">Total: {data.learningPath.totalHours} hrs</span>
                </h3>
                <div className="space-y-6">
                    {data.learningPath.phases.map((phase, idx) => (
                        <div key={idx} className="relative pl-6 border-l-2 border-slate-200 last:border-0">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white"></div>
                            <h4 className="font-bold text-slate-800 mb-3">{phase.phaseName}</h4>
                            <div className="grid gap-3">
                                {phase.skills.map((skill, sIdx) => (
                                    <div key={sIdx} className="flex flex-col md:flex-row md:items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-100">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-slate-700">{skill.name}</span>
                                                <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider ${
                                                    skill.priority === 'High' ? 'bg-red-100 text-red-600' : 
                                                    skill.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                                                }`}>
                                                    {skill.priority}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500 mt-1">{skill.reason}</p>
                                        </div>
                                        <div className="mt-2 md:mt-0 flex items-center gap-2 text-sm text-slate-600 font-mono whitespace-nowrap">
                                            <span className="bg-white px-2 py-1 rounded border border-slate-200 shadow-sm">{skill.hours}h</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Charts Sidebar */}
        <div className="lg:col-span-1 space-y-8">
            {data.marketStats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <h3 className="text-sm font-bold text-slate-700 mb-2">{stat.title}</h3>
                    <p className="text-xs text-slate-500 mb-6">{stat.description}</p>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stat.data} layout="horizontal" margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" tick={{fontSize: 10, fill: '#64748b'}} interval={0} height={40} />
                                <YAxis tick={{fontSize: 10, fill: '#64748b'}} />
                                <Tooltip 
                                    cursor={{fill: '#f1f5f9'}}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30}>
                                    {stat.data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#60a5fa'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            ))}

            <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
                <h3 className="font-bold text-indigo-900 mb-2">💡 Quick Tips from HR</h3>
                <ul className="text-sm text-indigo-800 space-y-2 list-disc pl-4">
                    <li>Double-Non degrees are filtered out by machines at ByteDance/Alibaba automatically for junior roles usually. Aim for "腰部大厂" (Mid-tier giants) or Startups series B+.</li>
                    <li>GitHub contributions > GPA for you.</li>
                    <li>Internships are not optional. No internship = No job.</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;