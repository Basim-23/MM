import React from 'react';
import { BookOpen, Trophy, Bell, PlayCircle, Layers, Search, LayoutDashboard, User, CheckCircle2 } from 'lucide-react';

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-primary text-foreground font-sans flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-primary-light border-l border-white/5 flex flex-col items-center py-8 px-4 hidden md:flex">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent to-accent-hover flex items-center justify-center shadow-lg">
            <BookOpen className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold font-heading text-white">ألـفـــــا للتعليم</h1>
        </div>

        <nav className="w-full space-y-2">
          <NavItem icon={<LayoutDashboard />} label="الرئيسية" active />
          <NavItem icon={<PlayCircle />} label="دوراتي" />
          <NavItem icon={<CheckCircle2 />} label="الامتحانات" />
          <NavItem icon={<Trophy />} label="لوحة الشرف" />
        </nav>

        <div className="mt-auto w-full glass-effect rounded-2xl p-4 flex flex-col items-center text-center gap-2">
          <span className="text-xs text-slate-300">طالب متميز للمركز الأول هذا الشهر؟</span>
          <button className="bg-accent hover:bg-accent-hover text-white text-sm font-semibold py-2 px-4 rounded-xl w-full transition-all">
            تصفح التحديات
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Decorative Gradients (Muted for dark elegance) */}
        <div className="absolute top-0 right-1/4 w-[40rem] h-[30rem] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[30rem] h-[30rem] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

        {/* Top Header */}
        <header className="h-20 flex items-center justify-between px-8 border-b border-white/5 z-10 glass-effect">
          <div className="relative w-96 hidden lg:block">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="ابحث عن دروس، فصول، أو واجبات..." 
              className="w-full bg-primary/50 border border-white/10 rounded-full py-2 pr-10 pl-4 text-sm text-slate-200 focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Trophy className="w-4 h-4 text-accent" />
              <span className="text-sm font-bold text-accent">1,250 نقطة</span>
            </div>
            
            <button className="relative text-slate-300 hover:text-white transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-primary"></span>
            </button>
            
            <div className="flex items-center gap-3 border-r border-white/10 pr-6">
              <div className="text-left hidden sm:block">
                <p className="text-sm font-bold text-white">عبد الرحمن أحمد</p>
                <p className="text-xs text-slate-400">الصف الثالث الثانوي</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary-light border-2 border-accent flex items-center justify-center overflow-hidden">
                <User className="text-slate-300 w-6 h-6" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 z-10 space-y-8">
          
          {/* Hero / Continue Watching */}
          <section className="relative w-full rounded-3xl bg-gradient-to-r from-primary-light to-primary border border-white/10 p-8 shadow-2xl overflow-hidden hover-lift flex items-center justify-between">
            <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-accent/20 to-transparent pointer-events-none" />
            
            <div className="z-10 max-w-2xl">
              <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-bold mb-4">
                متابعة التعلم
              </span>
              <h2 className="text-3xl font-heading font-bold text-white mb-2">الفصل الثالث: الحث الكهرومغناطيسي</h2>
              <p className="text-slate-400 mb-6 text-sm">فيزياء - م. محمد عبد المعبود • درس 2: القوة الدافعة الكهربية المستحثة</p>
              
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 bg-gradient-to-r from-accent to-accent-hover text-white font-bold py-3 px-6 rounded-xl hover:scale-105 transition-transform shadow-lg shadow-accent/20">
                  <PlayCircle className="w-5 h-5" />
                  استكمال الفيديو
                </button>
                <span className="text-sm text-slate-400 font-medium">متبقي 45 دقيقة</span>
              </div>
            </div>
            
            <div className="hidden lg:flex w-40 h-40 rounded-full border-[8px] border-primary/50 justify-center items-center relative">
              <svg className="absolute w-full h-full -rotate-90">
                <circle cx="50%" cy="50%" r="46%" className="stroke-white/10" strokeWidth="12" fill="none" />
                <circle cx="50%" cy="50%" r="46%" className="stroke-accent" strokeWidth="12" fill="none" strokeDasharray="300" strokeDashoffset="100" strokeLinecap="round" />
              </svg>
              <span className="text-3xl font-bold text-white">65%</span>
            </div>
          </section>

          {/* Grid Layout for Courses & Leaderboard */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            
            {/* My Courses */}
            <section className="xl:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white font-heading">دوراتي الحالية</h3>
                <button className="text-accent text-sm font-semibold hover:underline">عرض الكل</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CourseCard 
                  title="مراجعة الكيمياء العضوية" 
                  teacher="أ. خالد صقر" 
                  progress={30} 
                  totalLessons={24} 
                  completed={8} 
                  color="from-purple-500/20 to-primary-light" 
                  accent="text-purple-400"
                />
                <CourseCard 
                  title="النحو والصرف للمرحلة الثالثة" 
                  teacher="أ. رضا الفاروق" 
                  progress={85} 
                  totalLessons={15} 
                  completed={13} 
                  color="from-emerald-500/20 to-primary-light" 
                  accent="text-emerald-400"
                />
              </div>
            </section>

            {/* Leaderboard */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white font-heading">لوحة الشرف (الفيزياء)</h3>
                <Trophy className="w-5 h-5 text-accent" />
              </div>
              
              <div className="bg-primary-light border border-white/5 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent to-accent-hover" />
                
                <div className="space-y-5">
                  <LeaderboardRow rank={1} name="يوسف محمد" score="3,450" isCurrentUser={false} />
                  <LeaderboardRow rank={2} name="مريم أحمد" score="3,210" isCurrentUser={false} />
                  <LeaderboardRow rank={3} name="عبد الرحمن أحمد (أنت)" score="3,100" isCurrentUser={true} />
                  <LeaderboardRow rank={4} name="عمر طارق" score="2,980" isCurrentUser={false} />
                  <LeaderboardRow rank={5} name="سارة حسام" score="2,800" isCurrentUser={false} />
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}

// Sub-components
function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${active ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
      {React.cloneElement(icon as React.ReactElement, { className: `w-5 h-5 ${active ? 'text-accent' : ''}` })}
      <span>{label}</span>
    </button>
  );
}

function CourseCard({ title, teacher, progress, totalLessons, completed, color, accent }: any) {
  return (
    <div className={`bg-gradient-to-br ${color} border border-white/5 rounded-2xl p-6 hover-lift relative overflow-hidden group cursor-pointer`}>
      <div className="mb-4">
        <h4 className="text-lg font-bold text-white mb-1 group-hover:text-accent transition-colors">{title}</h4>
        <p className="text-sm text-slate-400">{teacher}</p>
      </div>
      
      <div className="space-y-2 mt-8">
        <div className="flex justify-between text-xs font-semibold">
          <span className={accent}>{progress}% مكتمل</span>
          <span className="text-slate-400">{completed} من {totalLessons} درس</span>
        </div>
        <div className="h-2 w-full bg-primary rounded-full overflow-hidden">
          <div className={`h-full bg-current ${accent} rounded-full`} style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

function LeaderboardRow({ rank, name, score, isCurrentUser }: any) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isCurrentUser ? 'bg-accent/10 border border-accent/20' : 'hover:bg-white/5'}`}>
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${rank === 1 ? 'bg-yellow-500/20 text-yellow-400' : rank === 2 ? 'bg-slate-300/20 text-slate-300' : rank === 3 ? 'bg-orange-500/20 text-orange-400' : 'bg-white/5 text-slate-400'}`}>
          {rank}
        </div>
        <span className={`font-semibold text-sm ${isCurrentUser ? 'text-accent font-bold' : 'text-slate-200'}`}>{name}</span>
      </div>
      <span className="text-sm font-bold text-slate-400">{score}</span>
    </div>
  );
}
