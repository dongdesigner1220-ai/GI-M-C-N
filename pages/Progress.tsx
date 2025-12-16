import React from 'react';
import { useApp } from '../context/AppContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const Progress: React.FC = () => {
  const { history, profile } = useApp();

  const data = history.map(h => ({
    name: h.date.slice(5), // MM-DD
    calories: h.totalCalories,
  }));

  return (
    <div className="space-y-8">
       <h2 className="text-2xl font-bold text-gray-800">Your Progress</h2>

       {/* Calorie Trend */}
       <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
         <h3 className="font-bold text-gray-700 mb-6">Calorie Intake History</h3>
         <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="calories" 
                        stroke="#22c55e" 
                        strokeWidth={3}
                        dot={{ fill: '#22c55e', strokeWidth: 2 }}
                    />
                </LineChart>
            </ResponsiveContainer>
         </div>
       </div>

       {/* Weight (Mock Visualization for now as we don't store historical weight in this simpler schema) */}
       <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
         <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-700">Weight Goal</h3>
            <span className="text-sm text-gray-500">Target: {profile.targetWeight} kg</span>
         </div>
         <div className="flex items-center gap-4">
            <div className="text-center">
                <p className="text-xs text-gray-400">Current</p>
                <p className="text-3xl font-bold text-gray-800">{profile.weight} <span className="text-sm font-normal">kg</span></p>
            </div>
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                {/* Visual filler */}
                <div className="h-full bg-blue-500 w-3/4 rounded-full"></div>
            </div>
            <div className="text-center">
                <p className="text-xs text-gray-400">Goal</p>
                <p className="text-3xl font-bold text-gray-800">{profile.targetWeight} <span className="text-sm font-normal">kg</span></p>
            </div>
         </div>
       </div>
    </div>
  );
};

export default Progress;