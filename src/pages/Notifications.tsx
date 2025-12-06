import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { api } from '../api/mockApi';

export default function Notifications(){
  const [list,setList] = useState<any[]>([]);
  useEffect(()=>{ api.listNotifications().then(setList); },[]);
  
  const getAlertType = (title: string) => {
    if (title.toLowerCase().includes('expired') || title.toLowerCase().includes('error')) {
      return 'alert-error';
    }
    if (title.toLowerCase().includes('due') || title.toLowerCase().includes('warning')) {
      return 'alert-warning';
    }
    if (title.toLowerCase().includes('success') || title.toLowerCase().includes('completed')) {
      return 'alert-success';
    }
    return 'alert-info';
  };

  return (
    <div className="flex bg-base-100 transition-colors duration-300">
      <Sidebar/>
      <div className="flex-1 min-h-screen">
        <Topbar onLogout={()=>{ localStorage.removeItem('foodcast_user'); location.href='/login'; }} onToggleTheme={()=>{
          document.documentElement.classList.toggle('dark');
        }} />
        <div className="p-6 bg-base-100 transition-colors duration-300">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-base-content mb-2">Notifications</h2>
            <p className="text-base-content/70">Stay updated with important alerts and updates</p>
          </div>
          
          <div className="space-y-4">
            {list.length === 0 ? (
              <div className="alert shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-info shrink-0 w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span className="text-base-content/70">No notifications at this time</span>
              </div>
            ) : (
              list.map(n => (
                <div key={n.id} className={`alert ${getAlertType(n.title)} shadow-lg transition-all duration-300 hover:shadow-xl`}>
                  <div className="flex-1">
                    <div className="font-bold text-lg mb-1">{n.title}</div>
                    <div className="text-sm opacity-90">{n.meta}</div>
                  </div>
                  <button className="btn btn-sm btn-ghost gap-2 hover:scale-105 transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Mark read
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
