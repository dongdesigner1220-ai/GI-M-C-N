import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateDailyMealPlan } from '../services/geminiService';
import { Loader2, RefreshCw } from 'lucide-react';
import { FoodItem } from '../types';

const MealPlanner: React.FC = () => {
  const { profile, mealPlan, setMealPlan } = useApp();
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      // Calculate simplistic TDEE for param
      const tdee = 2000; // Use actual function in real implementation from util
      const newPlan = await generateDailyMealPlan(profile, tdee);
      setMealPlan(newPlan);
    } catch (e) {
      alert("Error generating plan. Check API Key or try again.");
    } finally {
      setLoading(false);
    }
  };

  const MealSection = ({ title, items }: { title: string, items: FoodItem[] }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-4">
      <h3 className="font-bold text-lg text-green-800 mb-3 border-b border-gray-100 pb-2">{title}</h3>
      {items.length === 0 ? (
        <p className="text-gray-400 italic text-sm">No items suggested.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li key={i} className="flex justify-between items-start text-sm">
              <span className="text-gray-700 font-medium">{item.name}</span>
              <span className="text-gray-500 font-semibold ml-2">{item.calories} kcal</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Meal Planner</h2>
            <p className="text-gray-500">AI-generated plan based on {profile.country} cuisine.</p>
        </div>
        <button 
          onClick={handleGenerate} 
          disabled={loading}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors shadow-sm"
        >
          {loading ? <Loader2 className="animate-spin" size={18}/> : <RefreshCw size={18}/>}
          {mealPlan ? 'Regenerate' : 'Generate Plan'}
        </button>
      </div>

      {loading && (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <Loader2 className="animate-spin mx-auto text-green-500 mb-4" size={40} />
            <p className="text-gray-600">Consulting with AI Nutritionist...</p>
        </div>
      )}

      {!loading && mealPlan && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MealSection title="Breakfast" items={mealPlan.breakfast} />
            <MealSection title="Lunch" items={mealPlan.lunch} />
            <MealSection title="Dinner" items={mealPlan.dinner} />
            <MealSection title="Snack" items={mealPlan.snack} />
          </div>
          
          <div className="mt-4 p-4 bg-blue-50 text-blue-800 rounded-xl text-center text-sm font-medium">
            Total Estimated: {
                [...mealPlan.breakfast, ...mealPlan.lunch, ...mealPlan.dinner, ...mealPlan.snack]
                .reduce((acc, curr) => acc + curr.calories, 0)
            } kcal
          </div>
        </div>
      )}

      {!loading && !mealPlan && (
        <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-2xl">
            <p className="text-gray-400">No plan for tomorrow yet. Click generate!</p>
        </div>
      )}
    </div>
  );
};

export default MealPlanner;