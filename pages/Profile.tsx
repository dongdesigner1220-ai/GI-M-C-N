import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ActivityLevel, Gender } from '../types';

const Profile: React.FC = () => {
  const { profile, updateProfile } = useApp();
  const [formData, setFormData] = useState(profile);
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'height' || name === 'weight' || name === 'targetWeight' ? Number(value) : value
    }));
    setSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Personal Profile</h2>
        <p className="text-gray-500">Update your metrics to get accurate calorie recommendations.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Display Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
            </div>
            
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Country</label>
                <input required type="text" name="country" value={formData.country} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none">
                    {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                </select>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Age</label>
                <input required type="number" name="age" value={formData.age} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Height (cm)</label>
                <input required type="number" name="height" value={formData.height} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Current Weight (kg)</label>
                <input required type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Target Weight (kg)</label>
                <input required type="number" name="targetWeight" value={formData.targetWeight} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
            </div>

             <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Activity Level</label>
                <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none">
                    {Object.values(ActivityLevel).map(l => <option key={l} value={l}>{l}</option>)}
                </select>
            </div>
        </div>

        <div className="pt-4 flex items-center justify-between">
            <button type="submit" className="px-6 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors shadow-sm">
                Save Changes
            </button>
            {saved && <span className="text-green-600 font-medium animate-pulse">Saved successfully!</span>}
        </div>
      </form>
    </div>
  );
};

export default Profile;