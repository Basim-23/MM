import React from 'react';
import Link from 'next/link';
import { BookOpen, User, GraduationCap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center relative overflow-hidden p-4">
      
      {/* Cinematic Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50rem] h-[50rem] bg-accent/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="z-10 text-center max-w-3xl w-full">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-accent to-accent-hover flex items-center justify-center shadow-2xl shadow-accent/20">
            <BookOpen className="text-white w-10 h-10" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-white font-heading mb-6 tracking-tight">
          ألفـــــا <span className="text-accent">التعليمية</span>
        </h1>
        <p className="text-lg text-slate-400 mb-12 max-w-xl mx-auto leading-relaxed">
          المنصة الأقوى في مصر للثانوية العامة. نظام متكامل للطلاب والمدرسين يضمن لك الوصول إلى القمة بخطوات واضحة ومدروسة.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Student Gateway */}
          <Link href="/student/dashboard" className="glass-effect rounded-3xl p-8 hover-lift border border-white/10 group hover:border-accent/50 transition-all flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 font-heading">دخول الطالب</h2>
            <p className="text-sm text-slate-400">تابع دروسك، امتحن، ونافس زملائك على لوحة الشرف</p>
          </Link>

          {/* Teacher Gateway */}
          <Link href="/teacher/dashboard" className="glass-effect rounded-3xl p-8 hover-lift border border-white/10 group hover:border-blue-500/50 transition-all flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <User className="w-8 h-8 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 font-heading">دخول المعلم</h2>
            <p className="text-sm text-slate-400">ادرس للآلاف، ارفع محتواك، وتابع أرباحك وإحصائياتك مجاناً</p>
          </Link>
        </div>
      </div>
      
      <div className="absolute bottom-8 text-slate-500 text-sm font-medium z-10">
        نسخة تجريبية مبدئية - Thanaweya Educational Platform © 2026
      </div>
    </div>
  );
}
