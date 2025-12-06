import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound(){
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 transition-colors duration-300">
      <div className="text-center p-8">
        <div className="mb-6">
          <div className="inline-flex p-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-2xl mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">404</h1>
        <p className="text-xl text-base-content/70 mb-2">Page not found</p>
        <p className="text-base-content/50 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-primary gap-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Go Home
        </Link>
      </div>
    </div>
  );
}
