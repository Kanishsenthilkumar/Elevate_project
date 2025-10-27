import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-full border border-theme-border hover:border-theme-border-hover bg-theme-bg-secondary hover:bg-theme-bg-tertiary transition-all duration-300 group"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <div className="relative w-5 h-5">
        {/* Sun icon for light mode */}
        <Sun 
          className={`absolute inset-0 w-5 h-5 text-theme-accent transition-all duration-300 ${
            theme === 'light' 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 -rotate-90 scale-50'
          }`}
        />
        
        {/* Moon icon for dark mode */}
        <Moon 
          className={`absolute inset-0 w-5 h-5 text-theme-accent transition-all duration-300 ${
            theme === 'dark' 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 rotate-90 scale-50'
          }`}
        />
      </div>
      
      {/* Tooltip */}
      <div className="absolute right-0 top-full mt-2 px-2 py-1 bg-theme-bg-tertiary border border-theme-border rounded text-xs text-theme-text-secondary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </div>
    </button>
  );
}