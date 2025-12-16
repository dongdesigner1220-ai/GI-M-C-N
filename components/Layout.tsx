import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, User, Camera, ChefHat, Calendar, TrendingUp, Settings } from 'lucide-react';

const Layout: React.FC = () => {
  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> },
    { name: 'Calc', path: '/calculator', icon: <Camera size={20} /> },
    { name: 'Suggest', path: '/suggestions', icon: <ChefHat size={20} /> },
    { name: 'Plan', path: '/planner', icon: <Calendar size={20} /> },
    { name: 'Progress', path: '/progress', icon: <TrendingUp size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
                <div className="bg-green-100 p-2 rounded-full">
                    <ChefHat className="text-green-600" size={24} />
                </div>
                <span className="font-bold text-xl text-gray-800 tracking-tight">NutriPlan<span className="text-green-600">AI</span></span>
            </div>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-green-600 bg-green-50'
                        : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'
                    }`
                  }
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
        
        {/* Mobile Nav (Horizontal Scroll) */}
        <div className="md:hidden overflow-x-auto bg-white border-t border-gray-100 no-scrollbar">
            <div className="flex px-2 py-2 space-x-2 min-w-max">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex flex-col items-center justify-center min-w-[60px] p-2 rounded-lg text-xs font-medium transition-colors ${
                                isActive ? 'text-green-600 bg-green-50' : 'text-gray-500'
                            }`
                        }
                    >
                        {item.icon}
                        <span className="mt-1">{item.name}</span>
                    </NavLink>
                ))}
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;