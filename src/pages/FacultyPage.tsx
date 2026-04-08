import { Users, Plus, Search, Mail } from "lucide-react";

const faculty = [
  { name: "Dr. Smith", dept: "Computer Science", subjects: 4, email: "smith@univ.edu" },
  { name: "Prof. Johnson", dept: "Mathematics", subjects: 3, email: "johnson@univ.edu" },
  { name: "Dr. Williams", dept: "Computer Science", subjects: 5, email: "williams@univ.edu" },
  { name: "Prof. Davis", dept: "Physics", subjects: 2, email: "davis@univ.edu" },
  { name: "Dr. Brown", dept: "Electronics", subjects: 3, email: "brown@univ.edu" },
  { name: "Prof. Taylor", dept: "Mathematics", subjects: 4, email: "taylor@univ.edu" },
];

const FacultyPage = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Faculty</h1>
        <p className="text-sm text-muted-foreground">Manage faculty members and assignments</p>
      </div>
      <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-primary-foreground font-medium text-sm">
        <Plus className="w-4 h-4" /> Add Faculty
      </button>
    </div>

    <div className="relative mb-6 max-w-sm">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      <input placeholder="Search faculty..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {faculty.map((f, i) => (
        <div key={i} className="bg-card rounded-2xl border border-border p-5 shadow-card hover:shadow-elevated transition-shadow">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              {f.name.split(" ").map(w => w[0]).join("")}
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground text-sm">{f.name}</h3>
              <p className="text-xs text-muted-foreground">{f.dept}</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{f.subjects} subjects</span>
            <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {f.email}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default FacultyPage;
