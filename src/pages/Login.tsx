import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login(){
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const auth = useAuth();
  const nav = useNavigate();

  const submit = async (e: any) => {
    e.preventDefault();
    await auth.login(u,p);
    nav('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center auth-bg relative">
      <div className="w-full max-w-6xl p-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Logo and tagline */}
          <div className="hidden lg:flex flex-col items-center justify-center text-center text-white p-8">
            <div className="mb-8">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-xl shadow-2xl">
                  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
                    <rect width="48" height="48" rx="12" fill="white"/>
                    <path d="M14 28c3-6 10-10 18-6" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent">
                FoodCast AI
              </h1>
              <p className="text-xl text-white/90 mb-2">Smart Demand Forecasting</p>
              <p className="text-white/70">Predict, optimize, and transform your supply chain</p>
            </div>
            <div className="mt-8 p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl">
              <div className="text-white font-semibold text-lg">Fast. Smart. Sustainable.</div>
            </div>
          </div>

          {/* Right side - Login card */}
          <div className="w-full flex justify-center lg:justify-end">
            <div className="w-full max-w-md p-8 backdrop-blur-xl bg-white/30 dark:bg-black/30 rounded-2xl shadow-2xl border border-white/20 dark:border-white/10">
              <div className="flex justify-center mb-6 lg:hidden">
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
                  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
                    <rect width="48" height="48" rx="8" fill="white"/>
                    <path d="M14 28c3-6 10-10 18-6" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <div className="text-center mb-2 lg:hidden">
                <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  FoodCast AI
                </h1>
                <p className="text-sm text-base-content/70">Smart Demand Forecasting</p>
              </div>

              <h3 className="text-2xl font-bold mb-6 text-base-content text-center lg:text-left">Sign in to your account</h3>
              <form onSubmit={submit} className="flex flex-col gap-4">
                <div>
                  <label className="label">
                    <span className="label-text font-medium">Username</span>
                  </label>
                  <input 
                    value={u} 
                    onChange={e=>setU(e.target.value)} 
                    placeholder="Enter your username" 
                    className="input input-bordered w-full transition-all duration-300 focus:ring-2 focus:ring-primary focus:border-primary" 
                  />
                </div>
                <div>
                  <label className="label">
                    <span className="label-text font-medium">Password</span>
                  </label>
                  <input 
                    value={p} 
                    onChange={e=>setP(e.target.value)} 
                    placeholder="Enter your password" 
                    type="password" 
                    className="input input-bordered w-full transition-all duration-300 focus:ring-2 focus:ring-primary focus:border-primary" 
                  />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <label className="cursor-pointer label">
                    <span className="label-text">Remember me</span>
                    <input type="checkbox" className="checkbox checkbox-primary" />
                  </label>
                  <button 
                    type="submit" 
                    className="btn btn-primary px-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-r from-blue-500 to-cyan-500 border-none"
                  >
                    Sign in
                  </button>
                </div>
              </form>

              <div className="mt-6 p-4 rounded-lg bg-base-200/50 dark:bg-base-300/50 backdrop-blur-sm">
                <div className="text-sm text-base-content/70">
                  <span className="font-semibold">Demo tip:</span> Use <code className="px-2 py-1 rounded bg-base-300 dark:bg-base-200 font-mono">admin</code> as username to demo superadmin.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
