import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import SmallStat from '../components/SmallStat';
import { api } from '../api/mockApi';
import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, LinearScale, CategoryScale, PointElement, LineElement, BarElement, Tooltip, Legend, Filler } from 'chart.js';
ChartJS.register(LinearScale, CategoryScale, PointElement, LineElement, BarElement, Tooltip, Legend, Filler);

export default function Dashboard(){
  const [employees, setEmployees] = useState<any[]>([]);
  const [forecast, setForecast] = useState<number[]>([]);
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  
  useEffect(()=>{ 
    api.listEmployees().then(setEmployees); 
    api.getForecast(14).then(setForecast); 
  }, []);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const due = employees.filter(e => e.certification && e.certification.status === 'DUE').length;
  const expired = employees.filter(e => e.certification && e.certification.status === 'EXPIRED').length;

  const textColor = isDark ? '#e5e7eb' : '#1f2937';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

  const chartData = {
    labels: forecast.map((_,i)=>`T+${i+1}`),
    datasets: [{ 
      label: 'Predicted Demand', 
      data: forecast, 
      borderWidth: 3,
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: (context: any) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.05)');
        return gradient;
      },
      tension: 0.4,
      fill: true,
      pointRadius: 4,
      pointHoverRadius: 6,
      pointBackgroundColor: 'rgb(59, 130, 246)',
      pointBorderColor: '#fff',
      pointBorderWidth: 2
    }]
  };

  const barData = {
    labels: employees.map(e=>e.name),
    datasets: [{ 
      label: 'Cert Status', 
      data: employees.map(e => e.certification ? (e.certification.status==='EXPIRED'?0:1) : 0),
      backgroundColor: (context: any) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(6, 182, 212, 0.8)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.4)');
        return gradient;
      },
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        labels: {
          color: textColor,
          font: { size: 12, weight: '500' as const }
        }
      },
      tooltip: {
        backgroundColor: isDark ? 'rgba(31, 41, 55, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        titleColor: textColor,
        bodyColor: textColor,
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor }
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor }
      }
    }
  };

  return (
    <div className="flex bg-base-100 transition-colors duration-300">
      <Sidebar/>
      <div className="flex-1 min-h-screen">
        <Topbar onLogout={()=>{ localStorage.removeItem('foodcast_user'); location.href='/login'; }} onToggleTheme={()=>{
          document.documentElement.classList.toggle('dark');
        }} />
        <div className="p-6 space-y-6 bg-base-100 transition-colors duration-300">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-base-content">Dashboard</h1>
            <p className="text-base-content/70">Overview of your certification management system</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SmallStat label="Total Employees" value={employees.length}/>
            <SmallStat label="Due within 6 months" value={due}/>
            <SmallStat label="Expired" value={expired}/>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-base-100 dark:bg-base-200 p-6 rounded-xl shadow-lg border border-base-300 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-base-content">Demand Forecast</h3>
              </div>
              <div className="h-64">
                <Line data={chartData as any} options={chartOptions as any}/>
              </div>
            </div>

            <div className="bg-base-100 dark:bg-base-200 p-6 rounded-xl shadow-lg border border-base-300 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-base-content">Certifications Overview</h3>
              </div>
              <div className="h-64">
                <Bar data={barData as any} options={chartOptions as any}/>
              </div>
            </div>
          </div>

          <div className="bg-base-100 dark:bg-base-200 p-6 rounded-xl shadow-lg border border-base-300 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-base-content">Quick List: Due/Expired</h3>
            </div>
            <div className="divide-y divide-base-300">
              {employees.filter(e => e.certification && (e.certification.status==='DUE' || e.certification.status==='EXPIRED')).length === 0 ? (
                <div className="py-8 text-center text-base-content/50">No employees with due or expired certifications</div>
              ) : (
                employees.filter(e => e.certification && (e.certification.status==='DUE' || e.certification.status==='EXPIRED')).map(e => (
                  <div key={e.id} className="py-4 flex justify-between items-center hover:bg-base-200 dark:hover:bg-base-300 transition-colors duration-200 rounded-lg px-2">
                    <div>
                      <div className="font-semibold text-base-content">{e.name}</div>
                      <div className="text-sm text-base-content/60">{e.jobTitle} • {e.nip}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`badge ${e.certification?.status === 'EXPIRED' ? 'badge-error' : 'badge-warning'}`}>
                        {e.certification?.status}
                      </span>
                      <span className="text-sm text-base-content/70">{e.certification?.validUntil}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
