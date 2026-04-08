import { School, Users, BookOpen, AlertTriangle, Zap, Shield, BarChart3, RefreshCw, UsersRound, ArrowRight, CheckCircle2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { icon: School, label: "Total Classrooms", value: "48", change: "+4 this month", color: "text-info bg-info/10" },
  { icon: Users, label: "Active Faculty", value: "124", change: "+12 this semester", color: "text-primary bg-accent" },
  { icon: BookOpen, label: "Subjects", value: "86", change: "Across 8 departments", color: "text-warning bg-warning/10" },
  { icon: AlertTriangle, label: "Conflicts Detected", value: "7", change: "3 resolved today", color: "text-destructive bg-destructive/10" },
];

const features = [
  { icon: Zap, title: "Automated Scheduling", desc: "Generate optimal schedules automatically based on room capacity, faculty availability, and subject requirements.", color: "text-primary bg-accent" },
  { icon: Shield, title: "Conflict Detection", desc: "Instantly detect double-booking, faculty overlaps, and room conflicts before they cause problems.", color: "text-destructive bg-destructive/10" },
  { icon: RefreshCw, title: "Smart Suggestions", desc: "Get intelligent alternative time slots and classroom recommendations when conflicts are detected.", color: "text-primary bg-accent" },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Track room utilization, faculty workload, and scheduling efficiency with detailed analytics.", color: "text-warning bg-warning/10" },
  { icon: RefreshCw, title: "Real-time Updates", desc: "All changes sync instantly across the system, keeping everyone informed of schedule modifications.", color: "text-destructive bg-destructive/10" },
  { icon: UsersRound, title: "Multi-user Access", desc: "Role-based access control for administrators, department heads, and faculty members.", color: "text-info bg-info/10" },
];

const conflicts = [
  { title: "Room Double-Booking", desc: "Room 203 is booked for both CS101 and MATH202 at 10:00 AM", suggestion: "Move CS101 to Room 205 (Available)", status: "Pending", statusColor: "text-warning bg-warning/10" },
  { title: "Faculty Overlap", desc: "Dr. Smith is scheduled for two classes at 2:00 PM", suggestion: "Rescheduled DBMS to 4:00 PM slot", status: "Resolved", statusColor: "text-success bg-success/10" },
  { title: "Time Slot Conflict", desc: "Lab session overlaps with mandatory department meeting", suggestion: "Shift lab to Wednesday 3:00 PM", status: "Pending", statusColor: "text-warning bg-warning/10" },
];

const scheduleItems = [
  { subject: "Data Structures", room: "Room 101", faculty: "Dr. Smith", time: "09:00 - 10:30" },
  { subject: "Database Systems", room: "Room 203", faculty: "Prof. Johnson", time: "11:00 - 12:30" },
  { subject: "Web Development", room: "Lab 03", faculty: "Dr. Williams", time: "14:00 - 15:30" },
];

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-20">
      {/* Hero */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-medium mb-6">
            <Zap className="w-3.5 h-3.5" /> Intelligent Scheduling System
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-foreground leading-tight">
            Smart Classroom<br />
            <span className="text-primary">Scheduler</span>
          </h1>
          <p className="mt-4 text-muted-foreground leading-relaxed max-w-lg">
            Automate classroom scheduling and detect conflicts in advance. Classify conflict types and get intelligent suggestions for alternative classrooms or time slots.
          </p>
          <ul className="mt-6 space-y-2">
            {["Automated Schedule Generation", "Real-time Conflict Detection", "Smart Alternative Suggestions"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary" /> {t}
              </li>
            ))}
          </ul>
          <div className="flex gap-3 mt-8">
            <Link to="/scheduler" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Start Scheduling <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/conflicts" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-accent transition-colors">
              View Conflicts
            </Link>
          </div>
        </div>

        {/* Schedule Preview Card */}
        <div className="bg-card rounded-2xl shadow-elevated border border-border p-6 relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-foreground">Today's Schedule</h3>
            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-success/10 text-success">98% Efficiency</span>
          </div>
          <div className="space-y-3">
            {scheduleItems.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-secondary border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-10 rounded-full gradient-primary" />
                  <div>
                    <p className="font-medium text-sm text-foreground">{item.subject}</p>
                    <p className="text-xs text-muted-foreground">{item.room} • {item.faculty}</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-primary">{item.time}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 bg-accent rounded-xl p-3">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">3 Conflicts Resolved</p>
              <p className="text-[10px] text-muted-foreground">This week</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-card rounded-2xl border border-border p-5 shadow-card hover:shadow-elevated transition-shadow">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-muted-foreground">{s.change}</span>
              <p className="text-2xl font-bold font-display text-foreground mt-1">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          );
        })}
      </section>

      {/* Features */}
      <section className="text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium mb-4">Key Features</span>
        <h2 className="font-display text-3xl font-bold text-foreground">
          Everything You Need for<br /><span className="text-primary italic">Efficient Scheduling</span>
        </h2>
        <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-sm">
          Our comprehensive scheduling system addresses all the challenges faced by educational institutions in managing classrooms and faculty schedules.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-card rounded-2xl border border-border p-6 text-left hover:shadow-elevated transition-shadow group">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Conflict Resolution */}
      <section className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium mb-4">Conflict Resolution</span>
          <h2 className="font-display text-3xl font-bold text-foreground">
            Detect & Resolve<br /><span className="text-primary italic">Scheduling Conflicts</span>
          </h2>
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed max-w-md">
            Our intelligent system automatically identifies conflicts and classifies them by type. Get smart suggestions for alternative classrooms, time slots, or faculty assignments to resolve issues quickly.
          </p>
          <ul className="mt-5 space-y-2.5">
            {["Double-booking detection for classrooms", "Faculty availability verification", "Time slot overlap identification", "Automatic alternative suggestions"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary" /> {t}
              </li>
            ))}
          </ul>
          <Link to="/conflicts" className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
            View All Conflicts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="space-y-4">
          {conflicts.map((c, i) => (
            <div key={i} className="bg-card rounded-2xl border border-border p-5 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                  </div>
                  <h4 className="font-semibold text-sm text-foreground">{c.title}</h4>
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.statusColor}`}>{c.status}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-1">{c.desc}</p>
              <p className="text-xs"><span className="text-primary font-medium">Suggestion:</span> <span className="text-muted-foreground">{c.suggestion}</span></p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-2">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="font-display font-bold text-foreground">Smart<span className="text-primary">Scheduler</span></span>
        </div>
        <p>Smart Classroom Scheduler with Conflict Detection</p>
        <p>Built with <span className="font-medium text-foreground">React</span> • <span className="font-medium text-foreground">TypeScript</span> • <span className="font-medium text-foreground">Tailwind</span></p>
      </footer>
    </div>
  );
};

export default Dashboard;
