import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  CreditCard,
  BookOpen,
  Building2,
  TrendingUp,
  Calendar,
  Bell,
  ArrowRight,
} from "lucide-react";

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock data for demonstration
  const stats = {
    cgpa: 3.75,
    feeDues: 2500,
    registeredCourses: 6,
    hostelStatus: "Active",
  };

  const quickActions = [
    { title: "Fee Management", icon: CreditCard, path: "/student/fees", color: "bg-chart-1" },
    { title: "My Courses", icon: BookOpen, path: "/student/courses", color: "bg-chart-2" },
    { title: "Hostel", icon: Building2, path: "/student/hostel", color: "bg-chart-3" },
    { title: "CGPA", icon: GraduationCap, path: "/student/cgpa", color: "bg-chart-4" },
  ];

  const announcements = [
    { id: 1, title: "Mid-term Exam Schedule Released", date: "Dec 15, 2024", type: "Academic" },
    { id: 2, title: "Library Hours Extended", date: "Dec 14, 2024", type: "General" },
    { id: 3, title: "Fee Payment Deadline - Dec 20", date: "Dec 12, 2024", type: "Fees" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Welcome Section */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, {user?.user_metadata?.full_name || "Student"}!
            </h1>
            <p className="text-muted-foreground">
              Here's an overview of your academic progress and important updates.
            </p>
          </div>
          <Button onClick={() => navigate("/support")} className="w-fit">
            <Bell className="mr-2 h-4 w-4" />
            Need Help?
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-card hover:shadow-card-hover transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Current CGPA
              </CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.cgpa.toFixed(2)}</div>
              <div className="flex items-center text-xs text-success">
                <TrendingUp className="mr-1 h-3 w-3" />
                +0.15 from last semester
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-card-hover transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Fee Dues
              </CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.feeDues.toLocaleString()}</div>
              <Badge variant="destructive" className="mt-1">
                Due by Dec 20
              </Badge>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-card-hover transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Registered Courses
              </CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.registeredCourses}</div>
              <p className="text-xs text-muted-foreground">18 total credits</p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-card-hover transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Hostel Status
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.hostelStatus}</div>
              <p className="text-xs text-muted-foreground">Room: A-204</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Quick Actions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Access your most used features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {quickActions.map((action) => (
                  <Button
                    key={action.title}
                    variant="outline"
                    className="h-auto flex-col gap-2 p-4 hover:bg-accent/50"
                    onClick={() => navigate(action.path)}
                  >
                    <div className={`rounded-lg p-2 ${action.color}`}>
                      <action.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="text-sm font-medium">{action.title}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Announcements */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Recent Announcements</CardTitle>
              <CardDescription>Stay updated with university news</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="flex items-start justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{announcement.title}</p>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {announcement.date}
                        </span>
                      </div>
                    </div>
                    <Badge variant="secondary">{announcement.type}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Schedule */}
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Your classes for today</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate("/student/courses")}>
              View Full Timetable
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { time: "9:00 AM", course: "CS301 - Database Systems", room: "Room 201", faculty: "Dr. Smith" },
                { time: "11:00 AM", course: "CS302 - Computer Networks", room: "Room 105", faculty: "Prof. Johnson" },
                { time: "2:00 PM", course: "CS303 - Software Engineering", room: "Lab 301", faculty: "Dr. Williams" },
              ].map((schedule, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-16 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <span className="text-xs font-medium">
                        {schedule.time.split(" ")[0]}
                      </span>
                      <span className="text-xs">
                        {schedule.time.split(" ")[1]}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{schedule.course}</p>
                      <p className="text-sm text-muted-foreground">
                        {schedule.room} • {schedule.faculty}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">Upcoming</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}