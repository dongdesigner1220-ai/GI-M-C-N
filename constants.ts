import { ActivityLevel, Gender, UserProfile } from "./types";

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Guest',
  gender: Gender.FEMALE,
  age: 25,
  height: 165,
  weight: 60,
  targetWeight: 55,
  activityLevel: ActivityLevel.MODERATE,
  country: 'Vietnam'
};

export const MOCK_HISTORY = [
  { date: '2023-10-20', totalCalories: 1800, foods: [] },
  { date: '2023-10-21', totalCalories: 1950, foods: [] },
  { date: '2023-10-22', totalCalories: 1700, foods: [] },
  { date: '2023-10-23', totalCalories: 2100, foods: [] },
  { date: '2023-10-24', totalCalories: 1850, foods: [] },
  { date: '2023-10-25', totalCalories: 1900, foods: [] },
  { date: '2023-10-26', totalCalories: 2000, foods: [] },
];

export const COLORS = {
  primary: '#22c55e', // green-500
  secondary: '#3b82f6', // blue-500
  accent: '#f472b6', // pink-400
  background: '#f9fafb'
};