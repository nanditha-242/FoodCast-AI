import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { useParams } from 'react-router-dom';
import { api } from '../api/mockApi';

const getStatusBadge = (status: string | undefined) => {
  if (!status || status === 'NONE') {
    return <span className="badge badge-lg badge-ghost">NONE</span>;
  }
  switch (status) {
    case 'ACTIVE':
      return <span className="badge badge-lg badge-success">ACTIVE</span>;
    case 'DUE':
      return <span className="badge badge-lg badge-warning">DUE</span>;
    case 'EXPIRED':
      return <span className="badge badge-lg badge-error">EXPIRED</span>;
    default:
      return <span className="badge badge-lg badge-ghost">{status}</span>;
  }
};

export default function EmployeeDetail(){
  const { id } = useParams();
  const [employee, setEmployee] = useState<any | null>(null);
  useEffect(()=>{ if (id) api.getEmployee(id).then(setEmployee); },[id]);

  const onFile = async (e: any) => {
    const f = e.target.files?.[0];
    if (!f || !id) return;
    await api.uploadCertFile(id, f.name);
    const upd = await api.getEmployee(id);
    setEmployee(upd || null);
    alert('File uploaded (demo). Status updated.');
  };

  if (!employee) return (
    <div className="flex bg-base-100">
      <Sidebar/>
      <div className="flex-1 min-h-screen flex items-center justify-center">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    </div>
  );

  return (
    <div className="flex bg-base-100 transition-colors duration-300">
      <Sidebar/>
      <div className="flex-1 min-h-screen">
        <Topbar onLogout={()=>{ localStorage.removeItem('foodcast_user'); location.href='/login'; }} onToggleTheme={()=>{
          document.documentElement.classList.toggle('dark');
        }} />
        <div className="p-6 bg-base-100 transition-colors duration-300">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-base-content mb-2">Employee Details</h2>
            <p className="text-base-content/70">View and manage employee certification information</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Employee Info Card */}
            <div className="bg-base-100 dark:bg-base-200 rounded-xl shadow-lg border border-base-300 p-6 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-base-content">{employee.name}</h3>
                  <p className="text-base-content/70">{employee.jobTitle}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                  </svg>
                  <div>
                    <div className="text-sm text-base-content/50">NIP</div>
                    <div className="font-mono font-semibold text-base-content">{employee.nip}</div>
                  </div>
                </div>
                {employee.email && (
                  <div className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <div className="text-sm text-base-content/50">Email</div>
                      <div className="font-medium text-base-content">{employee.email}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Certification Card */}
            <div className="bg-base-100 dark:bg-base-200 rounded-xl shadow-lg border border-base-300 p-6 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-base-content">Certification</h3>
                  <p className="text-sm text-base-content/70">Status and validity</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-sm text-base-content/50 mb-2">Status</div>
                  <div>{getStatusBadge(employee.certification?.status)}</div>
                </div>
                {employee.certification?.validUntil && (
                  <div>
                    <div className="text-sm text-base-content/50 mb-2">Valid Until</div>
                    <div className="flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-semibold text-base-content">{employee.certification.validUntil}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-base-300">
                <div className="text-sm text-base-content/50 mb-3">Upload New Certificate</div>
                <label className="btn btn-primary w-full gap-2 cursor-pointer hover:scale-105 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  Choose File
                  <input type="file" onChange={onFile} className="hidden" accept=".pdf,.doc,.docx" />
                </label>
                <p className="text-xs text-base-content/50 mt-2 text-center">PDF, DOC, or DOCX files only</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
