import React, { useState, useEffect } from 'react';

export default function Topbar({ onLogout, onToggleTheme } : { onLogout: ()=>void, onToggleTheme: ()=>void }) {
  const raw = localStorage.getItem('foodcast_user');
  const user = raw ? JSON.parse(raw) : null;
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const handleToggle = () => {
    onToggleTheme();
    setIsDark(!isDark);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-base-100 dark:bg-base-200 border-b border-base-300 transition-all duration-300 shadow-sm">
      <div className="flex items-center gap-4">
        <button 
          className="btn btn-ghost btn-circle transition-all duration-300 hover:bg-primary/10 hover:scale-110" 
          onClick={handleToggle} 
          title="Toggle theme"
        >
          {isDark ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
        <div className="font-semibold text-base-content transition-colors duration-300">Welcome{user? `, ${user.username}` : ''}</div>
      </div>
      <div className="flex items-center gap-3">
        <button className="btn btn-ghost transition-all duration-300 hover:bg-primary/10 hover:text-primary" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}
