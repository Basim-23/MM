import React from 'react';
import { BookOpen, Users, DollarSign, UploadCloud, Video, BarChart3, Settings, LogOut, CheckCircle2 } from 'lucide-react';

export default function TeacherDashboard() {
  return (
    <div className="min-h-screen bg-primary text-foreground font-sans flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-primary-light border-l border-white/5 flex flex-col items-center py-8 px-4 hidden md:flex relative z-10">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent to-accent-hover flex items-center justify-center shadow-lg">
            <BookOpen className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold font-heading text-white">ألـفـــــا للمُعَلِّم</h1>
        </div>

        <nav className="w-full space-y-2">
          <NavItem icon={<BarChart3 />} label="لوحة التحكم" active />
          <NavItem icon={<Video />} label="إدارة المحتوى" />
          <NavItem icon={<Users />} label="الطلاب والمتابعة" />
          <NavItem icon={<CheckCircle2 />} label="الامتحانات والواجبات" />
          <NavItem icon={<DollarSign />} label="الأرباح" />
        </nav>

        <div className="mt-auto w-full space-y-2">
          <NavItem icon={<Settings />} label="الإعدادات" />
          <NavItem icon={<LogOut />} label="تسجيل الخروج" />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute top-[-10%] right-[-10%] w-[50rem] h-[50rem] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

        {/* Header */}
        <header className="h-20 flex items-center justify-between px-8 border-b border-white/5 z-10 glass-effect">
          <h2 className="text-xl font-bold text-white font-heading">لوحة التحكم السريعة</h2>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-bold py-2 px-4 rounded-xl transition-all shadow-lg hover-lift">
              <UploadCloud className="w-4 h-4" />
              رفع درس جديد
            </button>
            <div className="w-10 h-10 rounded-full border-2 border-white/10 overflow-hidden bg-primary-light flex items-center justify-center">
              <span className="font-bold text-slate-300">أ.م</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 z-10 space-y-8">
          
          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard title="إجمالي الطلاب" value="1,450" trend="+12 هذا الأسبوع" icon={<Users />} color="text-blue-400" bg="bg-blue-400/10" />
            <MetricCard title="الدورات النشطة" value="8" trend="كل الدورات مكتملة" icon={<Video />} color="text-emerald-400" bg="bg-emerald-400/10" />
            <MetricCard title="الامتحانات المُسلمة" value="3,210" trend="45 بحاجة للمراجعة" icon={<CheckCircle2 />} color="text-purple-400" bg="bg-purple-400/10" />
            <MetricCard title="أرباح الشهر" value="جنيه 45,200" trend="+15% مقارنة بالشهر الماضي" icon={<DollarSign />} color="text-accent" bg="bg-accent/10" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Active Courses Details */}
            <section className="col-span-1 lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white font-heading">دوراتي الأخيرة</h3>
                <button className="text-sm font-semibold text-accent hover:underline">إدارة الكل</button>
              </div>
              
              <div className="bg-primary-light border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <table className="w-full text-right text-sm">
                  <thead className="bg-black/20 text-slate-400 border-b border-white/5">
                    <tr>
                      <th className="py-4 px-6 font-medium">اسم الدورة</th>
                      <th className="py-4 px-6 font-medium">عدد الطلاب</th>
                      <th className="py-4 px-6 font-medium">المبيعات</th>
                      <th className="py-4 px-6 font-medium">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <CourseRow 
                      title="الفيزياء كاملاً - الوحدة الأولى والثانية" 
                      students="850" 
                      revenue="جنيه 25,500" 
                      status="مكتمل" 
                    />
                    <CourseRow 
                      title="المراجعة النهائية (ليالي الامتحان)" 
                      students="420" 
                      revenue="جنيه 12,600" 
                      status="نشط" 
                      highlight
                    />
                    <CourseRow 
                      title="كورس التأسيس في الفيزياء" 
                      students="180" 
                      revenue="جنيه 7,100" 
                      status="مكتمل" 
                    />
                  </tbody>
                </table>
              </div>
            </section>

            {/* Quick Actions / Activity */}
            <section className="space-y-6">
               <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white font-heading">إجراءات سريعة</h3>
              </div>
              
              <div className="space-y-4">
                <ActionCard 
                  title="إنشاء امتحان جديد" 
                  desc="اختر من بنك الأسئلة أو أضف أسئلة جديدة" 
                  icon={<CheckCircle2 className="w-6 h-6 text-purple-400" />} 
                  bg="from-primary-light to-purple-900/20"
                />
                <ActionCard 
                  title="إنشاء كود سنتر" 
                  desc="توليد أكواد بيع كروت السنتر المطبوعة" 
                  icon={<DollarSign className="w-6 h-6 text-emerald-400" />} 
                  bg="from-primary-light to-emerald-900/20"
                />
                <ActionCard 
                  title="البث المباشر (Zoom)" 
                  desc="جدولة حصة مراجعة مباشرة مع الطلاب" 
                  icon={<Video className="w-6 h-6 text-blue-400" />} 
                  bg="from-primary-light to-blue-900/20"
                />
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
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${active ? 'bg-white/10 text-white border-r-4 border-accent' : 'text-slate-400 hover:bg-white/5 hover:text-white border-r-4 border-transparent'}`}>
      {React.cloneElement(icon as React.ReactElement, { className: `w-5 h-5 ${active ? 'text-accent' : ''}` })}
      <span>{label}</span>
    </button>
  );
}

function MetricCard({ title, value, trend, icon, color, bg }: any) {
  return (
    <div className="bg-primary-light border border-white/5 rounded-2xl p-6 hover-lift relative overflow-hidden group">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${bg} ${color}`}>
          {icon}
        </div>
      </div>
      <div>
        <h4 className="text-slate-400 text-sm mb-1">{title}</h4>
        <div className="text-2xl font-bold text-white font-heading">{value}</div>
        <p className={`text-xs mt-2 ${trend.includes('+') ? 'text-emerald-400' : 'text-slate-500'}`}>{trend}</p>
      </div>
    </div>
  );
}

function CourseRow({ title, students, revenue, status, highlight = false }: any) {
  return (
    <tr className={`hover:bg-white/5 transition-colors ${highlight ? 'bg-accent/5' : ''}`}>
      <td className="py-4 px-6 text-slate-200 font-medium">{title}</td>
      <td className="py-4 px-6 text-slate-400">{students}</td>
      <td className="py-4 px-6 font-semibold text-emerald-400">{revenue}</td>
      <td className="py-4 px-6">
        <span className={`px-2 py-1 rounded-md text-xs font-bold ${status === 'نشط' ? 'bg-accent/20 text-accent' : 'bg-white/10 text-slate-400'}`}>
          {status}
        </span>
      </td>
    </tr>
  );
}

function ActionCard({ title, desc, icon, bg }: any) {
  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-l ${bg} border border-white/5 hover:border-white/20 transition-all cursor-pointer flex items-center gap-4 hover-lift`}>
      <div className="p-3 bg-black/20 rounded-xl">
        {icon}
      </div>
      <div>
        <h4 className="text-white font-bold mb-1">{title}</h4>
        <p className="text-xs text-slate-400">{desc}</p>
      </div>
    </div>
  );
}
