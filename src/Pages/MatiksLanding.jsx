import React from 'react';
import { useNavigate } from "react-router-dom";

export default function MatiksLanding() {

    const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
            </svg>
          </div>
        </div>
        <nav className="flex gap-8">
          <a href="#" className="text-gray-300 hover:text-white transition">Blogs</a>
          <a href="#" className="text-gray-300 hover:text-white transition">Privacy Policy</a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-8">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="space-y-8">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-sm tracking-[0.3em] text-gray-400 font-medium">MATIKS</h1>
                <div className="h-px bg-emerald-500 w-32"></div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-6xl lg:text-7xl font-black leading-tight">
                MAKING MATH<br />
                A <span className="text-emerald-400">SPORT</span>
              </h2>
              
              <p className="text-lg text-gray-400 max-w-md leading-relaxed">
                Matiks is a community for mathletes, turning math into<br />
                an accessible, exciting sport for everyone.
              </p>
            </div>

            <button className="group flex items-center gap-3 bg-transparent border-2 border-emerald-400 hover:text-gray-900 cursor-pointer hover:bg-emerald-400 text-white px-6 py-4 rounded-xl transition-all duration-300 " onClick={() => navigate('/SignupPage')}>
              {/* <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg> */}
              <span className="font-semibold">Continue to Sign Up</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>

          {/* Right Side - Illustration Card */}
          <div className="relative">
            <div className="rounded-3xl p-8 shadow-2xl border border-gray-700">
              {/* Decorative pencil
              <div className="absolute top-8 left-12 rotate-45">
                <div className="w-3 h-24 bg-gradient-to-b from-orange-300 to-orange-400 rounded-full"></div>
              </div> */}

              {/* Panda Character */}
              <div className="flex flex-col items-center justify-center space-y-4">
                {/* Speech bubble */}
                <img src="https://assets-v2.lottiefiles.com/a/46ef1528-a41b-11ee-a79c-6b92c18b54d9/DndFMoDax1.gif" width={400} alt="" />


                {/* Text */}
                <div className="text-center pt-8">
                  <div className="text-white text-lg font-bold space-y-1">
                    <div className="flex items-center justify-center gap-2">
                      <span className="tracking-wider">YOU'RE FAST. BUT HOW?</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="tracking-wider">LET'S FIND OUT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex justify-center items-center px-8 py-6">
        <a href="#" className="text-green-300 hover:text-white transition text-sm">
          Privacy Policy
        </a>
      </footer>
    </div>
  );
}