import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";

const allConflicts = [
  { title: "Room Double-Booking", desc: "Room 203 is booked for both CS101 and MATH202 at 10:00 AM", suggestion: "Move CS101 to Room 205 (Available)", status: "Pending", type: "Room" },
  { title: "Faculty Overlap", desc: "Dr. Smith is scheduled for two classes at 2:00 PM", suggestion: "Rescheduled DBMS to 4:00 PM slot", status: "Resolved", type: "Faculty" },
  { title: "Time Slot Conflict", desc: "Lab session overlaps with mandatory department meeting", suggestion: "Shift lab to Wednesday 3:00 PM", status: "Pending", type: "Time" },
  { title: "Room Capacity Exceeded", desc: "Room 102 (cap 45) assigned 60-student CS101 class", suggestion: "Move to Room 101 (cap 60)", status: "Pending", type: "Room" },
  { title: "Faculty Double-Booking", desc: "Prof. Johnson scheduled for CS201 and MATH202 at 11 AM Wed", suggestion: "Move MATH202 to Thursday 11 AM", status: "Resolved", type: "Faculty" },
  { title: "Lab Equipment Conflict", desc: "Two sections need Lab 01 hardware on Friday 9 AM", suggestion: "Shift Section B to Lab 03", status: "Pending", type: "Room" },
  { title: "Break Time Violation", desc: "Dr. Williams has 4 consecutive hours without break", suggestion: "Insert 30-min gap at 12:00 PM", status: "Resolved", type: "Time" },
];

const statusIcon: Record<string, JSX.Element> = {
  Pending: <Clock className="w-4 h-4 text-warning" />,
  Resolved: <CheckCircle2 className="w-4 h-4 text-success" />,
};

const statusColor: Record<string, string> = {
  Pending: "text-warning bg-warning/10",
  Resolved: "text-success bg-success/10",
};

const typeColor: Record<string, string> = {
  Room: "text-info bg-info/10",
  Faculty: "text-primary bg-accent",
  Time: "text-warning bg-warning/10",
};

const ConflictsPage = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Conflicts</h1>
        <p className="text-sm text-muted-foreground">Detect and resolve scheduling conflicts</p>
      </div>
      <div className="flex gap-3 text-xs">
        <span className="px-3 py-1.5 rounded-full bg-warning/10 text-warning font-medium">{allConflicts.filter(c => c.status === "Pending").length} Pending</span>
        <span className="px-3 py-1.5 rounded-full bg-success/10 text-success font-medium">{allConflicts.filter(c => c.status === "Resolved").length} Resolved</span>
      </div>
    </div>

    <div className="space-y-4">
      {allConflicts.map((c, i) => (
        <div key={i} className="bg-card rounded-2xl border border-border p-5 shadow-card hover:shadow-elevated transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">{c.title}</h3>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${typeColor[c.type]}`}>{c.type} Conflict</span>
              </div>
            </div>
            <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${statusColor[c.status]}`}>
              {statusIcon[c.status]} {c.status}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-1 ml-12">{c.desc}</p>
          <p className="text-xs ml-12"><span className="text-primary font-medium">Suggestion:</span> <span className="text-muted-foreground">{c.suggestion}</span></p>
        </div>
      ))}
    </div>
  </div>
);

export default ConflictsPage;
