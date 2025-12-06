import React from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function Settings(){
  const brdPath = "/mnt/data/BRD Sistem Manajemen Sertifikasi Pegawai – Bank Mega.pdf";
  return (
    <div className="flex bg-base-100 transition-colors duration-300">
      <Sidebar/>
      <div className="flex-1 min-h-screen">
        <Topbar onLogout={()=>{ localStorage.removeItem('foodcast_user'); location.href='/login'; }} onToggleTheme={()=>{
          document.documentElement.classList.toggle('dark');
        }} />
        <div className="p-6 bg-base-100 transition-colors duration-300">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-base-content mb-2">Settings</h2>
            <p className="text-base-content/70">Configure your application preferences</p>
          </div>
          
          <div className="bg-base-100 dark:bg-base-200 rounded-xl shadow-lg border border-base-300 p-6 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-base-content">System Configuration</h3>
            </div>
            
            <div className="alert alert-info mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span className="font-semibold">Demo Mode</span>
              <span className="text-sm">This is a demo interface. No backend settings are available.</span>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text font-semibold text-base-content">Reference BRD</span>
                </label>
                <div className="mt-2 p-4 rounded-lg bg-base-200 dark:bg-base-300 border border-base-300">
                  <code className="break-all text-sm font-mono text-base-content/80">{brdPath}</code>
                </div>
                <div className="mt-3 text-sm text-base-content/60">
                  You can transform this path to a URL in your environment. The UI includes this link for reference purposes.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
