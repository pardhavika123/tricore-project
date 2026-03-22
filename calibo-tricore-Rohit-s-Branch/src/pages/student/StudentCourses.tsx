import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, BookOpen, User, Clock, MapPin } from "lucide-react";

export default function StudentCourses() {
  const [selectedSemester, setSelectedSemester] = useState("5");

  // Mock registered courses
  const registeredCourses = [
    { code: "CS301", name: "Database Systems", faculty: "Dr. Smith", credits: 4, schedule: "Mon, Wed 9:00 AM", room: "Room 201" },
    { code: "CS302", name: "Computer Networks", faculty: "Prof. Johnson", credits: 3, schedule: "Tue, Thu 11:00 AM", room: "Room 105" },
    { code: "CS303", name: "Software Engineering", faculty: "Dr. Williams", credits: 4, schedule: "Mon, Wed 2:00 PM", room: "Lab 301" },
    { code: "CS304", name: "Operating Systems", faculty: "Prof. Brown", credits: 4, schedule: "Tue, Thu 9:00 AM", room: "Room 302" },
    { code: "MA301", name: "Discrete Mathematics", faculty: "Dr. Davis", credits: 3, schedule: "Fri 10:00 AM", room: "Room 401" },
    { code: "HS301", name: "Professional Ethics", faculty: "Prof. Wilson", credits: 2, schedule: "Wed 4:00 PM", room: "Room 102" },
  ];

  // Timetable data
  const timetable = [
    { day: "Monday", slots: [
      { time: "9:00 AM", course: "CS301", name: "Database Systems", room: "201" },
      { time: "2:00 PM", course: "CS303", name: "Software Engineering", room: "Lab 301" },
    ]},
    { day: "Tuesday", slots: [
      { time: "9:00 AM", course: "CS304", name: "Operating Systems", room: "302" },
      { time: "11:00 AM", course: "CS302", name: "Computer Networks", room: "105" },
    ]},
    { day: "Wednesday", slots: [
      { time: "9:00 AM", course: "CS301", name: "Database Systems", room: "201" },
      { time: "2:00 PM", course: "CS303", name: "Software Engineering", room: "Lab 301" },
      { time: "4:00 PM", course: "HS301", name: "Professional Ethics", room: "102" },
    ]},
    { day: "Thursday", slots: [
      { time: "9:00 AM", course: "CS304", name: "Operating Systems", room: "302" },
      { time: "11:00 AM", course: "CS302", name: "Computer Networks", room: "105" },
    ]},
    { day: "Friday", slots: [
      { time: "10:00 AM", course: "MA301", name: "Discrete Mathematics", room: "401" },
    ]},
  ];

  const courseColors: Record<string, string> = {
    "CS301": "bg-chart-1",
    "CS302": "bg-chart-2",
    "CS303": "bg-chart-3",
    "CS304": "bg-chart-4",
    "MA301": "bg-chart-5",
    "HS301": "bg-primary",
  };

  const totalCredits = registeredCourses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Courses</h1>
            <p className="text-muted-foreground">View your registered courses and timetable</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedSemester} onValueChange={setSelectedSemester}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select semester" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">Semester 5</SelectItem>
                <SelectItem value="4">Semester 4</SelectItem>
                <SelectItem value="3">Semester 3</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Print Timetable
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Registered Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{registeredCourses.length}</div>
              <p className="text-xs text-muted-foreground">Semester {selectedSemester}</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Credits</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCredits}</div>
              <p className="text-xs text-muted-foreground">Credit hours</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Classes/Week</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">11</div>
              <p className="text-xs text-muted-foreground">Lecture sessions</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="courses" className="space-y-4">
          <TabsList>
            <TabsTrigger value="courses">Registered Courses</TabsTrigger>
            <TabsTrigger value="timetable">Weekly Timetable</TabsTrigger>
          </TabsList>

          <TabsContent value="courses">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Registered Courses - Semester {selectedSemester}</CardTitle>
                <CardDescription>Your enrolled courses for the current semester</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course Code</TableHead>
                      <TableHead>Course Name</TableHead>
                      <TableHead>Faculty</TableHead>
                      <TableHead>Credits</TableHead>
                      <TableHead>Schedule</TableHead>
                      <TableHead>Room</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registeredCourses.map((course) => (
                      <TableRow key={course.code}>
                        <TableCell>
                          <Badge variant="outline" className={`${courseColors[course.code]} text-primary-foreground border-0`}>
                            {course.code}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{course.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            {course.faculty}
                          </div>
                        </TableCell>
                        <TableCell>{course.credits}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            {course.schedule}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            {course.room}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timetable">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Weekly Timetable</CardTitle>
                <CardDescription>Your class schedule for the week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {timetable.map((day) => (
                    <div key={day.day} className="rounded-lg border p-4">
                      <h3 className="font-semibold mb-3">{day.day}</h3>
                      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {day.slots.map((slot, index) => (
                          <div
                            key={index}
                            className={`rounded-lg p-3 ${courseColors[slot.course]} text-primary-foreground`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant="secondary" className="bg-background/20 text-inherit">
                                {slot.time}
                              </Badge>
                              <span className="text-sm font-medium">{slot.course}</span>
                            </div>
                            <p className="font-medium">{slot.name}</p>
                            <p className="text-sm opacity-90">Room {slot.room}</p>
                          </div>
                        ))}
                        {day.slots.length === 0 && (
                          <p className="text-muted-foreground col-span-full">No classes scheduled</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}