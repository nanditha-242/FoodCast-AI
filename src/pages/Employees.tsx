import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { api } from '../api/mockApi';
import { Link } from 'react-router-dom';

const getStatusBadge = (status: string | undefined) => {
  if (!status || status === 'NONE') {
    return <span className="badge badge-ghost">NONE</span>;
  }
  switch (status) {
    case 'ACTIVE':
      return <span className="badge badge-success">ACTIVE</span>;
    case 'DUE':
      return <span className="badge badge-warning">DUE</span>;
    case 'EXPIRED':
      return <span className="badge badge-error">EXPIRED</span>;
    default:
      return <span className="badge badge-ghost">{status}</span>;
  }
};

export default function Employees(){
  const [list,setList] = useState<any[]>([]);
  useEffect(()=>{ api.listEmployees().then(setList); },[]);
  return (
    <div className="flex bg-base-100 transition-colors duration-300">
      <Sidebar/>
      <div className="flex-1 min-h-screen">
        <Topbar onLogout={()=>{ localStorage.removeItem('foodcast_user'); location.href='/login'; }} onToggleTheme={()=>{
          document.documentElement.classList.toggle('dark');
        }} />
        <div className="p-6 bg-base-100 transition-colors duration-300">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-3xl font-bold text-base-content mb-2">Employees</h2>
              <p className="text-base-content/70">Manage employee certifications and details</p>
            </div>
            <Link to="/upload-csv" className="btn btn-primary gap-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Import CSV
            </Link>
          </div>

          <div className="bg-base-100 dark:bg-base-200 rounded-xl shadow-lg border border-base-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead className="bg-base-200 dark:bg-base-300">
                  <tr>
                    <th className="text-base-content font-semibold">NIP</th>
                    <th className="text-base-content font-semibold">Name</th>
                    <th className="text-base-content font-semibold">Job Title</th>
                    <th className="text-base-content font-semibold">Certification Status</th>
                    <th className="text-base-content font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {list.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-base-content/50">No employees found</td>
                    </tr>
                  ) : (
                    list.map(e=>(
                      <tr key={e.id} className="hover:bg-base-200 dark:hover:bg-base-300 transition-colors duration-200">
                        <td className="font-mono text-sm">{e.nip}</td>
                        <td className="font-medium">{e.name}</td>
                        <td className="text-base-content/70">{e.jobTitle}</td>
                        <td>{getStatusBadge(e.certification?.status)}</td>
                        <td>
                          <Link 
                            to={`/employees/${e.id}`} 
                            className="btn btn-ghost btn-sm gap-2 hover:btn-primary transition-all duration-300"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            View
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
