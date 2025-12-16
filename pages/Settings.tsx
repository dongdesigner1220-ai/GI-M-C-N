import React from 'react';
import { useApp } from '../context/AppContext';

const Settings: React.FC = () => {
  const { resetData } = useApp();

  const handleReset = () => {
    if (confirm("Are you sure? This will delete all your local data.")) {
        resetData();
        window.location.reload();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
       <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
       
       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
         <h3 className="font-bold text-gray-800 mb-4">Data Management</h3>
         <p className="text-sm text-gray-500 mb-4">
            All data is currently stored locally on your device. 
            Resetting will clear your profile, history, and current logs.
         </p>
         <button 
            onClick={handleReset}
            className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors"
         >
            Reset All Data
         </button>
       </div>

       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
         <h3 className="font-bold text-gray-800 mb-4">Notifications</h3>
         <div className="flex items-center justify-between py-2">
            <span className="text-gray-700">Daily Reminder</span>
            <div className="w-11 h-6 bg-green-200 rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
            </div>
         </div>
         <div className="flex items-center justify-between py-2">
             <span className="text-gray-700">Meal Suggestions</span>
             <div className="w-11 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
            </div>
         </div>
       </div>
    </div>
  );
};

export default Settings;