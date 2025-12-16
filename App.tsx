import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Profile from './pages/Profile';
import CalorieCalculator from './pages/CalorieCalculator';
import FoodSuggestions from './pages/FoodSuggestions';
import MealPlanner from './pages/MealPlanner';
import Progress from './pages/Progress';
import Settings from './pages/Settings';
import { AppProvider } from './context/AppContext';

const App: React.FC = () => {
  return (
    <AppProvider>
        <HashRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="home" element={<Navigate to="/" replace />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="calculator" element={<CalorieCalculator />} />
                    <Route path="suggestions" element={<FoodSuggestions />} />
                    <Route path="planner" element={<MealPlanner />} />
                    <Route path="progress" element={<Progress />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>
        </HashRouter>
    </AppProvider>
  );
};

export default App;