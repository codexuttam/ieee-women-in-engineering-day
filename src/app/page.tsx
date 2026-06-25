"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Home() {
  const [loadingRole, setLoadingRole] = useState<string | null>(null);

  const handleSelection = (role: string, url: string) => {
    if (loadingRole) return;
    setLoadingRole(role);
    // Simulate delay for premium loading experience before redirecting
    setTimeout(() => {
      window.location.href = url;
    }, 850);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden text-slate-200">
      
      {/* Clean modern dark background */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#050505]">
        {/* Subtle glow effect */}
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none"></div>
      </div>



      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center p-6 sm:p-12 z-10 animate-fade-in relative">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Header Section */}
          <header className="flex flex-col items-center text-center mb-12 select-none">
            {/* Logo & University Name stack */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              <div className="w-24 h-24 relative bg-black/40 rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.05)] flex items-center justify-center overflow-hidden border border-white/10 hover:border-white/20 hover:shadow-[0_0_50px_rgba(255,255,255,0.08)] hover:scale-105 transition-all duration-500">
                <Image 
                  src="/logo.png" 
                  alt="Noida International University Logo" 
                  width={96} 
                  height={96} 
                  className="object-cover w-full h-full opacity-90 hover:opacity-100 transition-opacity" 
                  priority
                />
              </div>
              <div className="text-center sm:text-left max-w-xl">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-1 drop-shadow-sm">
                  Noida International University
                </h2>
                <p className="text-xl sm:text-2xl font-bold text-slate-300 mt-1">
                  School of Engineering and Technology
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-400 tracking-widest uppercase mt-3 flex items-center justify-center sm:justify-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400/80 inline-block shadow-[0_0_10px_rgba(52,211,153,0.5)]"></span>
                  IEEE Student Branch
                </p>
              </div>
            </div>

            {/* Women in Engineering Day Title */}
            <div className="relative inline-flex mb-6 px-7 py-2.5 rounded-full bg-white/5 border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)] backdrop-blur-md">
              <h3 className="text-xs sm:text-sm font-bold text-slate-200 tracking-[0.2em] uppercase flex items-center gap-3">
                <span className="text-emerald-400">⚡</span>
                Women in Engineering Day
                <span className="text-emerald-400">⚡</span>
              </h3>
            </div>

            {/* Date Tag */}
            <p className="text-lg font-medium text-slate-400 tracking-wider mb-6">
              July 7th, 2026
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-5 text-white">
              Welcome
            </h1>
            <p className="text-base sm:text-lg text-slate-400 max-w-lg mx-auto font-medium">
              Please select your role to continue to the correct registration or request form.
            </p>
          </header>

          {/* Cards Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
            
            {/* Student Card */}
            <div className="bg-[#111111]/80 backdrop-blur-xl border border-white/10 rounded-[24px] p-8 sm:p-10 flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2 hover:bg-[#1a1a1a] hover:border-white/20 group relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/5">
                <span className="text-4xl transition-transform duration-500" role="img" aria-label="Student">👩‍🎓</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-white">
                Student
              </h2>
              
              <p className="text-slate-400 mb-8 flex-grow text-sm sm:text-base font-medium">
                Fill out the student appointment and event request form.
              </p>
              
              <button 
                onClick={() => handleSelection("student", "https://docs.google.com/forms/d/e/1FAIpQLSccPOC6-wT8Q4Tv2vIcE-Rpk-T3r_0BzhTLC-XeHTUf9k5Ykw/viewform")}
                disabled={loadingRole !== null}
                className="ripple w-full py-3.5 px-6 bg-white text-black hover:bg-slate-200 disabled:bg-white/50 disabled:text-black/50 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2.5 focus:outline-none focus:ring-4 focus:ring-white/20 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                <span>{loadingRole === "student" ? "Processing..." : "Continue as Student"}</span>
                {loadingRole === "student" && <div className="loader"></div>}
              </button>
            </div>

            {/* Professor Card */}
            <div className="bg-[#111111]/80 backdrop-blur-xl border border-white/10 rounded-[24px] p-8 sm:p-10 flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2 hover:bg-[#1a1a1a] hover:border-white/20 group relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/5">
                <span className="text-4xl transition-transform duration-500" role="img" aria-label="Professor">👩‍🏫</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-white">
                Professor
              </h2>
              
              <p className="text-slate-400 mb-8 flex-grow text-sm sm:text-base font-medium">
                Fill out the faculty appointment and request form.
              </p>
              
              <button 
                onClick={() => handleSelection("professor", "https://docs.google.com/forms/d/e/1FAIpQLSdSIkifj8G75dgIZGoyHbD7LviaRchhmt3ncYEGwi1nefwZeg/viewform")}
                disabled={loadingRole !== null}
                className="ripple w-full py-3.5 px-6 bg-white/10 text-white hover:bg-white/20 border border-white/10 disabled:bg-white/5 disabled:text-white/50 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2.5 focus:outline-none focus:ring-4 focus:ring-white/10 cursor-pointer backdrop-blur-sm"
              >
                <span>{loadingRole === "professor" ? "Processing..." : "Continue as Professor"}</span>
                {loadingRole === "professor" && <div className="loader"></div>}
              </button>
            </div>

          </div>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="py-8 text-center text-slate-500 text-sm z-10 w-full mt-auto border-t border-white/5 bg-black/40 backdrop-blur-xl select-none">
        <p className="font-medium px-4 tracking-wide text-slate-400">
          &copy; 2026 Noida International University • School of Engineering and Technology
        </p>
        <p className="text-xs text-slate-500 mt-2 font-medium tracking-widest uppercase">
          Organized in collaboration with IEEE Student Branch
        </p>
        <p className="mt-4">
          Need help? <a href="#" className="text-slate-300 hover:text-white hover:underline transition-colors font-semibold">Contact the administration office</a>
        </p>
      </footer>
    </div>
  );
}
