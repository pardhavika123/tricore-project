import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { GraduationCap, TrendingUp, Award, BookOpen } from "lucide-react";

export default function StudentCGPA() {
  // Mock SGPA data
  const sgpaHistory = [
    { semester: "Sem 1", sgpa: 3.50, credits: 18 },
    { semester: "Sem 2", sgpa: 3.65, credits: 18 },
    { semester: "Sem 3", sgpa: 3.70, credits: 20 },
    { semester: "Sem 4", sgpa: 3.85, credits: 18 },
    { semester: "Sem 5", sgpa: 3.90, credits: 20 },
  ];

  // Mock grade distribution
  const gradeDistribution = [
    { grade: "A+", count: 8, color: "hsl(var(--chart-1))" },
    { grade: "A", count: 12, color: "hsl(var(--chart-2))" },
    { grade: "B+", count: 6, color: "hsl(var(--chart-3))" },
    { grade: "B", count: 4, color: "hsl(var(--chart-4))" },
    { grade: "C+", count: 2, color: "hsl(var(--chart-5))" },
  ];

  // Calculate CGPA
  const totalCredits = sgpaHistory.reduce((sum, s) => sum + s.credits, 0);
  const totalGradePoints = sgpaHistory.reduce((sum, s) => sum + (s.sgpa * s.credits), 0);
  const cgpa = (totalGradePoints / totalCredits).toFixed(2);

  // Performance stats
  const stats = {
    cgpa: parseFloat(cgpa),
    totalCredits,
    completedCourses: 32,
    highestSGPA: Math.max(...sgpaHistory.map(s => s.sgpa)).toFixed(2),
    percentile: 92,
  };

  const getGradeColor = (cgpa: number) => {
    if (cgpa >= 3.7) return "text-success";
    if (cgpa >= 3.3) return "text-info";
    if (cgpa >= 3.0) return "text-warning";
    return "text-destructive";
  };

  const getGradeLetter = (cgpa: number) => {
    if (cgpa >= 3.9) return "A+";
    if (cgpa >= 3.7) return "A";
    if (cgpa >= 3.3) return "B+";
    if (cgpa >= 3.0) return "B";
    if (cgpa >= 2.7) return "C+";
    return "C";
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold">CGPA & Performance</h1>
          <p className="text-muted-foreground">Track your academic progress and performance metrics</p>
        </div>

        {/* Main Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="shadow-card col-span-2 md:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className={`text-5xl font-bold ${getGradeColor(stats.cgpa)}`}>
                  {stats.cgpa.toFixed(2)}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Current CGPA</p>
                <Badge className="mt-2 bg-primary text-primary-foreground text-lg px-4 py-1">
                  Grade: {getGradeLetter(stats.cgpa)}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Credits</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCredits}</div>
              <p className="text-xs text-muted-foreground">Credits earned</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Highest SGPA</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{stats.highestSGPA}</div>
              <p className="text-xs text-muted-foreground">Semester 5</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Class Percentile</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Top {100 - stats.percentile}%</div>
              <p className="text-xs text-muted-foreground">Among 120 students</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* SGPA Trend Chart */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>SGPA Trend</CardTitle>
              <CardDescription>Your semester-wise SGPA progression</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sgpaHistory}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="semester" className="text-xs" />
                    <YAxis domain={[0, 4]} className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="sgpa"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Credits per Semester */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Credits per Semester</CardTitle>
              <CardDescription>Credit hours completed each semester</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sgpaHistory}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="semester" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="credits" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Grade Distribution & Summary */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Grade Distribution</CardTitle>
              <CardDescription>Distribution of grades across all courses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {gradeDistribution.map((item) => (
                  <div key={item.grade} className="flex items-center gap-4">
                    <div className="w-12 font-semibold">{item.grade}</div>
                    <div className="flex-1">
                      <div className="h-4 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${(item.count / 32) * 100}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                    <div className="w-12 text-right text-sm text-muted-foreground">
                      {item.count} courses
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Semester Summary</CardTitle>
              <CardDescription>Detailed view of each semester's performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sgpaHistory.map((sem, index) => (
                  <div
                    key={sem.semester}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{sem.semester}</p>
                        <p className="text-sm text-muted-foreground">{sem.credits} credits</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-bold ${getGradeColor(sem.sgpa)}`}>
                        {sem.sgpa.toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground">SGPA</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}