import React from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Camera, Calendar, Utensils } from 'lucide-react';

const Home: React.FC = () => {
  const { profile, todayIntake } = useApp();
  const navigate = useNavigate();

  // Basic BMR Calculation (Mifflin-St Jeor)
  const calculateTDEE = () => {
    if (!profile) return 2000;
    const { weight, height, age, gender, activityLevel } = profile;
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    bmr += gender === 'Male' ? 5 : -161;

    const activityMap: Record<string, number> = {
      'Sedentary': 1.2,
      'Lightly Active': 1.375,
      'Moderately Active': 1.55,
      'Very Active': 1.725
    };
    
    return Math.round(bmr * (activityMap[activityLevel] || 1.2));
  };

  const tdee = calculateTDEE();
  const remaining = tdee - todayIntake.totalCalories;
  const progressPercent = Math.min(100, (todayIntake.totalCalories / tdee) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Hello, {profile.name}!</h1>
        <p className="text-gray-500">Let's keep your nutrition on track today.</p>
      </div>

      {/* Hero Stats Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-center">
        <div className="flex-1 w-full">
            <div className="flex justify-between items-end mb-2">
                <div>
                    <span className="text-4xl font-bold text-gray-900">{todayIntake.totalCalories}</span>
                    <span className="text-gray-500 ml-1">/ {tdee} kcal</span>
                </div>
                <div className={`text-sm font-semibold ${remaining < 0 ? 'text-red-500' : 'text-green-600'}`}>
                    {remaining} remaining
                </div>
            </div>
            {/* Progress Bar */}
            <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                <div 
                    className={`h-full rounded-full transition-all duration-500 ${remaining < 0 ? 'bg-red-500' : 'bg-green-500'}`}
                    style={{ width: `${progressPercent}%` }}
                />
            </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button 
            onClick={() => navigate('/calculator')}
            className="flex flex-col items-center justify-center p-6 bg-green-50 rounded-xl border border-green-100 hover:bg-green-100 transition-colors group"
        >
            <div className="bg-white p-3 rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <Camera className="text-green-600" size={24} />
            </div>
            <span className="font-semibold text-green-900">Add Food</span>
            <span className="text-xs text-green-700 mt-1">Scan or Type</span>
        </button>

        <button 
            onClick={() => navigate('/suggestions')}
            className="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors group"
        >
             <div className="bg-white p-3 rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <Utensils className="text-blue-600" size={24} />
            </div>
            <span className="font-semibold text-blue-900">Get Suggestions</span>
            <span className="text-xs text-blue-700 mt-1">Based on macros</span>
        </button>

        <button 
            onClick={() => navigate('/planner')}
            className="flex flex-col items-center justify-center p-6 bg-purple-50 rounded-xl border border-purple-100 hover:bg-purple-100 transition-colors group"
        >
             <div className="bg-white p-3 rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <Calendar className="text-purple-600" size={24} />
            </div>
            <span className="font-semibold text-purple-900">Meal Plan</span>
            <span className="text-xs text-purple-700 mt-1">Auto-generated</span>
        </button>
      </div>

      {/* Today's Log Preview */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-800">Today's Meals</h2>
            <button onClick={() => navigate('/progress')} className="text-sm text-green-600 hover:underline">View History</button>
        </div>
        
        {todayIntake.foods.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
                No food logged yet.
            </div>
        ) : (
            <div className="space-y-3">
                {todayIntake.foods.map((food, idx) => (
                    <div key={`${food.id}-${idx}`} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0">
                        <div>
                            <p className="font-medium text-gray-800">{food.name}</p>
                            <p className="text-xs text-gray-500">{food.quantity || '1 serving'}</p>
                        </div>
                        <span className="font-bold text-gray-700">{food.calories} kcal</span>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default Home;