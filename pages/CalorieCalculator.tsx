import React, { useRef, useState } from 'react';
import { Camera, Search, Plus, Loader2 } from 'lucide-react';
import { identifyFoodFromImage } from '../services/geminiService';
import { FoodItem } from '../types';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const CalorieCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'camera' | 'manual'>('camera');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<FoodItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { addFoodToToday } = useApp();
  const navigate = useNavigate();

  // Handle Image Upload
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
        analyzeImage(base64.split(',')[1]); // Send only the data part
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (base64: string) => {
    setLoading(true);
    setResults([]);
    try {
      const identifiedFoods = await identifyFoodFromImage(base64);
      setResults(identifiedFoods);
    } catch (err) {
      alert("Failed to identify food. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddFood = (food: FoodItem) => {
    addFoodToToday(food);
    alert(`Added ${food.name} to your daily log!`);
    navigate('/home');
  };

  // Manual input state
  const [manualName, setManualName] = useState('');
  const [manualCal, setManualCal] = useState('');

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName || !manualCal) return;
    const food: FoodItem = {
      id: `man-${Date.now()}`,
      name: manualName,
      calories: Number(manualCal)
    };
    handleAddFood(food);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">Calorie Calculator</h2>
        <p className="text-gray-500">Snap a photo or type to log your meals.</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-200">
        <button
          onClick={() => setActiveTab('camera')}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'camera' ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          Photo Recognition
        </button>
        <button
          onClick={() => setActiveTab('manual')}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'manual' ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          Manual Input
        </button>
      </div>

      {activeTab === 'camera' ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          {!imagePreview ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <Camera size={48} className="text-gray-400 mb-2" />
              <p className="text-gray-500 font-medium">Click to upload or take a photo</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden max-h-64">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button 
                    onClick={() => { setImagePreview(null); setResults([]); }}
                    className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
                >
                    X
                </button>
              </div>
              
              {loading && (
                <div className="flex items-center justify-center py-8">
                    <Loader2 className="animate-spin text-green-600 mr-2" />
                    <span className="text-gray-600">Analyzing with Gemini AI...</span>
                </div>
              )}

              {!loading && results.length > 0 && (
                <div className="space-y-2">
                    <h3 className="font-semibold text-gray-800">Results:</h3>
                    {results.map((food) => (
                        <div key={food.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <div>
                                <p className="font-medium text-gray-900">{food.name}</p>
                                <div className="text-xs text-gray-500 flex gap-2">
                                    <span>{food.calories} kcal</span>
                                    {food.protein && <span>P: {food.protein}g</span>}
                                    {food.carbs && <span>C: {food.carbs}g</span>}
                                    {food.fat && <span>F: {food.fat}g</span>}
                                </div>
                            </div>
                            <button 
                                onClick={() => handleAddFood(food)}
                                className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700"
                            >
                                <Plus size={18} />
                            </button>
                        </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <form onSubmit={handleManualAdd} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Food Name</label>
                    <div className="relative">
                        <input 
                            type="text" 
                            value={manualName} 
                            onChange={e => setManualName(e.target.value)} 
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                            placeholder="e.g. Banana"
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Calories</label>
                    <input 
                        type="number" 
                        value={manualCal} 
                        onChange={e => setManualCal(e.target.value)} 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                        placeholder="e.g. 105"
                    />
                </div>
                <button 
                    type="submit" 
                    className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                    Add Entry
                </button>
            </form>
        </div>
      )}
    </div>
  );
};

export default CalorieCalculator;