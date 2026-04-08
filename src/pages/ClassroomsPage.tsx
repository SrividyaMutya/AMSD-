import { School, Plus, Search } from "lucide-react";

const rooms = [
  { id: "R101", name: "Room 101", capacity: 60, type: "Lecture Hall", status: "Available" },
  { id: "R203", name: "Room 203", capacity: 40, type: "Classroom", status: "Occupied" },
  { id: "L01", name: "Lab 01", capacity: 30, type: "Computer Lab", status: "Available" },
  { id: "R305", name: "Room 305", capacity: 50, type: "Lecture Hall", status: "Maintenance" },
  { id: "L03", name: "Lab 03", capacity: 35, type: "Computer Lab", status: "Occupied" },
  { id: "R102", name: "Room 102", capacity: 45, type: "Classroom", status: "Available" },
];

const statusColor: Record<string, string> = {
  Available: "text-success bg-success/10",
  Occupied: "text-warning bg-warning/10",
  Maintenance: "text-destructive bg-destructive/10",
};

const ClassroomsPage = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Classrooms</h1>
        <p className="text-sm text-muted-foreground">Manage all classrooms and labs</p>
      </div>
      <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-primary-foreground font-medium text-sm">
        <Plus className="w-4 h-4" /> Add Room
      </button>
    </div>

    <div className="relative mb-6 max-w-sm">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      <input placeholder="Search classrooms..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {rooms.map((r) => (
        <div key={r.id} className="bg-card rounded-2xl border border-border p-5 shadow-card hover:shadow-elevated transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-info/10 flex items-center justify-center">
              <School className="w-5 h-5 text-info" />
            </div>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColor[r.status]}`}>{r.status}</span>
          </div>
          <h3 className="font-display font-semibold text-foreground">{r.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{r.type} • Capacity: {r.capacity}</p>
        </div>
      ))}
    </div>
  </div>
);

export default ClassroomsPage;
