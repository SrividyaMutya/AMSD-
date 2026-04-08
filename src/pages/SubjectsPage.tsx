import { BookOpen, Plus, Search } from "lucide-react";

const subjects = [
  { code: "CS101", name: "Data Structures", dept: "Computer Science", credits: 4, semester: 3 },
  { code: "MATH202", name: "Linear Algebra", dept: "Mathematics", credits: 3, semester: 4 },
  { code: "CS201", name: "Database Systems", dept: "Computer Science", credits: 4, semester: 5 },
  { code: "PHY101", name: "Engineering Physics", dept: "Physics", credits: 3, semester: 1 },
  { code: "CS301", name: "Web Development", dept: "Computer Science", credits: 3, semester: 6 },
  { code: "EC201", name: "Digital Electronics", dept: "Electronics", credits: 4, semester: 4 },
];

const SubjectsPage = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Subjects</h1>
        <p className="text-sm text-muted-foreground">Manage subjects and course details</p>
      </div>
      <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-primary-foreground font-medium text-sm">
        <Plus className="w-4 h-4" /> Add Subject
      </button>
    </div>

    <div className="relative mb-6 max-w-sm">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      <input placeholder="Search subjects..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>

    <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-secondary">
            <th className="text-left p-4 font-medium text-muted-foreground">Code</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Subject</th>
            <th className="text-left p-4 font-medium text-muted-foreground hidden sm:table-cell">Department</th>
            <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Credits</th>
            <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Semester</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s) => (
            <tr key={s.code} className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors">
              <td className="p-4 font-medium text-primary">{s.code}</td>
              <td className="p-4 text-foreground">{s.name}</td>
              <td className="p-4 text-muted-foreground hidden sm:table-cell">{s.dept}</td>
              <td className="p-4 text-muted-foreground hidden md:table-cell">{s.credits}</td>
              <td className="p-4 text-muted-foreground hidden md:table-cell">Sem {s.semester}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default SubjectsPage;
