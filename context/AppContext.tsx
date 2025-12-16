import React, { createContext, useContext, useEffect, useState } from 'react';
import { DailyIntake, FoodItem, MealPlan, UserProfile } from '../types';
import { DEFAULT_PROFILE, MOCK_HISTORY } from '../constants';

interface AppContextType {
  profile: UserProfile;
  updateProfile: (p: UserProfile) => void;
  todayIntake: DailyIntake;
  addFoodToToday: (food: FoodItem) => void;
  mealPlan: MealPlan | null;
  setMealPlan: (plan: MealPlan) => void;
  history: DailyIntake[];
  resetData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [todayIntake, setTodayIntake] = useState<DailyIntake>({
    date: new Date().toISOString().split('T')[0],
    foods: [],
    totalCalories: 0
  });
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [history, setHistory] = useState<DailyIntake[]>(MOCK_HISTORY);

  // Load from local storage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('nutri_profile');
    if (savedProfile) setProfile(JSON.parse(savedProfile));

    const savedIntake = localStorage.getItem('nutri_today');
    if (savedIntake) setTodayIntake(JSON.parse(savedIntake));
    
    const savedPlan = localStorage.getItem('nutri_plan');
    if (savedPlan) setMealPlan(JSON.parse(savedPlan));
  }, []);

  // Save changes
  useEffect(() => {
    localStorage.setItem('nutri_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('nutri_today', JSON.stringify(todayIntake));
  }, [todayIntake]);

  useEffect(() => {
    if (mealPlan) localStorage.setItem('nutri_plan', JSON.stringify(mealPlan));
  }, [mealPlan]);

  const updateProfile = (p: UserProfile) => setProfile(p);

  const addFoodToToday = (food: FoodItem) => {
    setTodayIntake(prev => ({
      ...prev,
      foods: [...prev.foods, food],
      totalCalories: prev.totalCalories + food.calories
    }));
  };

  const resetData = () => {
    setProfile(DEFAULT_PROFILE);
    setTodayIntake({ date: new Date().toISOString().split('T')[0], foods: [], totalCalories: 0 });
    setMealPlan(null);
    localStorage.clear();
  };

  return (
    <AppContext.Provider value={{ 
      profile, 
      updateProfile, 
      todayIntake, 
      addFoodToToday, 
      mealPlan, 
      setMealPlan,
      history,
      resetData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};