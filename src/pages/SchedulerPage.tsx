import { CalendarClock, Plus } from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const times = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];

const scheduleData: Record<string, Record<string, { subject: string; room: string; faculty: string } | null>> = {
  Monday: { "09:00": { subject: "CS101", room: "R101", faculty: "Dr. Smith" }, "11:00": { subject: "MATH202", room: "R203", faculty: "Prof. Johnson" }, "14:00": { subject: "CS301", room: "L03", faculty: "Dr. Williams" } },
  Tuesday: { "10:00": { subject: "PHY101", room: "R102", faculty: "Prof. Davis" }, "13:00": { subject: "EC201", room: "L01", faculty: "Dr. Brown" } },
  Wednesday: { "09:00": { subject: "CS201", room: "R203", faculty: "Prof. Johnson" }, "11:00": { subject: "CS101", room: "R101", faculty: "Dr. Smith" }, "15:00": { subject: "MATH202", room: "R305", faculty: "Prof. Taylor" } },
  Thursday: { "10:00": { subject: "CS301", room: "L03", faculty: "Dr. Williams" }, "14:00": { subject: "EC201", room: "L01", faculty: "Dr. Brown" } },
  Friday: { "09:00": { subject: "PHY101", room: "R102", faculty: "Prof. Davis" }, "13:00": { subject: "CS201", room: "R203", faculty: "Prof. Johnson" } },
};

const SchedulerPage = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Scheduler</h1>
        <p className="text-sm text-muted-foreground">Weekly timetable overview</p>
      </div>
      <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-primary-foreground font-medium text-sm">
        <Plus className="w-4 h-4" /> New Schedule
      </button>
    </div>

    <div className="bg-card rounded-2xl border border-border overflow-x-auto shadow-card">
      <table className="w-full text-xs min-w-[700px]">
        <thead>
          <tr className="border-b border-border bg-secondary">
            <th className="p-3 text-left font-medium text-muted-foreground w-20">Time</th>
            {days.map(d => <th key={d} className="p-3 text-left font-medium text-muted-foreground">{d}</th>)}
          </tr>
        </thead>
        <tbody>
          {times.map(t => (
            <tr key={t} className="border-b border-border last:border-0">
              <td className="p-3 font-medium text-muted-foreground">{t}</td>
              {days.map(d => {
                const cell = scheduleData[d]?.[t];
                return (
                  <td key={d} className="p-2">
                    {cell ? (
                      <div className="bg-accent rounded-lg p-2">
                        <p className="font-semibold text-accent-foreground">{cell.subject}</p>
                        <p className="text-muted-foreground">{cell.room} • {cell.faculty}</p>
                      </div>
                    ) : null}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default SchedulerPage;
