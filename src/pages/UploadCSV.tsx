import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { api } from '../api/mockApi';

export default function UploadCSV(){
  const [text, setText] = useState('');
  const [result, setResult] = useState<string>('');
  const submit = async () => {
    const res = await api.importCSV(text);
    setResult(`Inserted ${res.inserted}, Updated ${res.updated}`);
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
            <h2 className="text-3xl font-bold text-base-content mb-2">Import CSV</h2>
            <p className="text-base-content/70">Upload employee data via CSV format</p>
          </div>
          
          <div className="bg-base-100 dark:bg-base-200 rounded-xl shadow-lg border border-base-300 p-6 space-y-4 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-base-content">CSV Format</div>
                <div className="text-sm text-base-content/70">Header: nip,name,email,jobTitle</div>
              </div>
            </div>
            
            <div>
              <label className="label">
                <span className="label-text font-medium">Paste CSV content here</span>
              </label>
              <textarea 
                value={text} 
                onChange={e=>setText(e.target.value)} 
                rows={10} 
                className="textarea textarea-bordered w-full font-mono text-sm transition-all duration-300 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="nip,name,email,jobTitle&#10;1001,John Doe,john@example.com,Manager&#10;1002,Jane Smith,jane@example.com,Developer"
              />
            </div>
            
            <div className="flex gap-3">
              <button 
                className="btn btn-primary gap-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105" 
                onClick={submit}
                disabled={!text.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Import CSV
              </button>
              <button 
                className="btn btn-outline gap-2 hover:btn-primary transition-all duration-300" 
                onClick={()=>setText('nip,name,email,jobTitle\n1004,New Person,new@example.com,Driver')}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Load Sample
              </button>
            </div>
            
            {result && (
              <div className="alert alert-success shadow-lg mt-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-semibold">{result}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
