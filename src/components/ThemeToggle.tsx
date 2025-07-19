
import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed top-6 right-6 z-50">
      {/* Traveling light effect container */}
      <div className="absolute inset-0 rounded-full overflow-hidden">
        {/* Main traveling light */}
        <div className="absolute inset-0 rounded-full animate-neon-circle opacity-60" 
             style={{
               background: theme === 'light' 
                 ? `conic-gradient(from 0deg, transparent 70%, #374151 75%, #1f2937 85%, transparent 90%)`
                 : `conic-gradient(from 0deg, transparent 70%, #1e40af 75%, #3b82f6 85%, transparent 90%)`,
               padding: '2px'
             }}>
          <div className="w-full h-full bg-transparent rounded-full"></div>
        </div>
        
        {/* Secondary traveling light */}
        <div className="absolute inset-0 rounded-full animate-neon-circle-delayed opacity-40" 
             style={{
               background: theme === 'light'
                 ? `conic-gradient(from 180deg, transparent 75%, #6b7280 85%, transparent 90%)`
                 : `conic-gradient(from 180deg, transparent 75%, #60a5fa 85%, transparent 90%)`,
               padding: '1px'
             }}>
          <div className="w-full h-full bg-transparent rounded-full"></div>
        </div>
      </div>
      
      {/* Floating button */}
      <button
        onClick={toggleTheme}
        className={`relative p-3 bg-background/90 backdrop-blur-md border-2 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 text-foreground hover:bg-accent hover:text-accent-foreground font-mono group ${
          theme === 'light' 
            ? 'border-gray-300 hover:shadow-gray-500/20' 
            : 'border-border hover:shadow-blue-400/20'
        }`}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {/* Glow effect on hover */}
        <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          theme === 'light'
            ? 'bg-gradient-to-r from-gray-400/20 to-gray-600/20'
            : 'bg-gradient-to-r from-blue-400/20 to-blue-600/20'
        }`}></div>
        
        {/* Icon */}
        <div className="relative z-10">
          {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
        </div>
      </button>
    </div>
  );
};

export default ThemeToggle;
