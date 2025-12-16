import React from 'react';
import { Coffee, Sun, Moon, Zap, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FoodItem } from '../types';

const FoodSuggestions: React.FC = () => {
    const { addFoodToToday } = useApp();

    const suggestions = [
        {
            category: "Breakfast",
            icon: <Coffee size={20} className="text-orange-500"/>,
            items: [
                { id: 's1', name: 'Oatmeal with Berries', calories: 350 },
                { id: 's2', name: 'Greek Yogurt Parfait', calories: 250 },
                { id: 's3', name: 'Avocado Toast', calories: 400 }
            ]
        },
        {
            category: "Lunch",
            icon: <Sun size={20} className="text-yellow-500"/>,
            items: [
                { id: 's4', name: 'Grilled Chicken Salad', calories: 450 },
                { id: 's5', name: 'Quinoa Bowl', calories: 500 },
                { id: 's6', name: 'Turkey Wrap', calories: 380 }
            ]
        },
        {
            category: "Dinner",
            icon: <Moon size={20} className="text-blue-500"/>,
            items: [
                { id: 's7', name: 'Baked Salmon & Asparagus', calories: 550 },
                { id: 's8', name: 'Stir-fried Tofu & Veggies', calories: 400 },
            ]
        },
        {
            category: "Snack",
            icon: <Zap size={20} className="text-purple-500"/>,
            items: [
                { id: 's9', name: 'Almonds (30g)', calories: 170 },
                { id: 's10', name: 'Apple', calories: 95 },
            ]
        }
    ];

    const handleAdd = (item: any) => {
        addFoodToToday({ ...item, id: `sug-${Date.now()}` });
        alert("Added to your log!");
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Food Suggestions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {suggestions.map((section) => (
                    <div key={section.category} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-4 border-b pb-2 border-gray-50">
                            {section.icon}
                            <h3 className="font-bold text-gray-800">{section.category}</h3>
                        </div>
                        <div className="space-y-3">
                            {section.items.map(item => (
                                <div key={item.id} className="flex justify-between items-center text-sm">
                                    <div className="text-gray-700">
                                        <p className="font-medium">{item.name}</p>
                                        <span className="text-xs text-gray-400">{item.calories} kcal</span>
                                    </div>
                                    <button 
                                        onClick={() => handleAdd(item)}
                                        className="text-green-600 hover:bg-green-50 p-1.5 rounded-md transition-colors"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FoodSuggestions;