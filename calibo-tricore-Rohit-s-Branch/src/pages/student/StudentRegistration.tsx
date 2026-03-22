import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { AlertCircle, Calendar, CheckCircle, Clock, Plus, Minus } from "lucide-react";

export default function StudentRegistration() {
  const { toast } = useToast();
  const [selectedCourses, setSelectedCourses] = useState<string[]>([
    "CS301", "CS302", "CS303", "CS304", "MA301", "HS301"
  ]);

  // Mock registration data
  const registrationStatus = {
    semester: 6,
    status: "open",
    deadline: "2025-01-15",
    minCredits: 15,
    maxCredits: 24,
  };

  const availableCourses = [
    { code: "CS401", name: "Machine Learning", credits: 4, faculty: "Dr. Anderson", prereq: "CS301", available: true },
    { code: "CS402", name: "Cloud Computing", credits: 3, faculty: "Prof. Martinez", prereq: "CS302", available: true },
    { code: "CS403", name: "Cyber Security", credits: 4, faculty: "Dr. Thompson", prereq: "CS302", available: true },
    { code: "CS404", name: "Mobile App Development", credits: 3, faculty: "Prof. Garcia", prereq: "CS303", available: true },
    { code: "MA401", name: "Linear Algebra", credits: 3, faculty: "Dr. Lee", prereq: "MA301", available: true },
    { code: "HS401", name: "Technical Writing", credits: 2, faculty: "Prof. Clark", prereq: null, available: true },
  ];

  const currentlyRegistered = [
    { code: "CS301", name: "Database Systems", credits: 4 },
    { code: "CS302", name: "Computer Networks", credits: 3 },
    { code: "CS303", name: "Software Engineering", credits: 4 },
    { code: "CS304", name: "Operating Systems", credits: 4 },
    { code: "MA301", name: "Discrete Mathematics", credits: 3 },
    { code: "HS301", name: "Professional Ethics", credits: 2 },
  ];

  const totalCredits = currentlyRegistered.reduce((sum, c) => sum + c.credits, 0);

  const handleAddCourse = (code: string) => {
    toast({
      title: "Course Added",
      description: `${code} has been added to your registration. (Mock functionality)`,
    });
  };

  const handleDropCourse = (code: string) => {
    toast({
      title: "Course Dropped",
      description: `${code} has been removed from your registration. (Mock functionality)`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Academic Registration</h1>
            <p className="text-muted-foreground">Manage your course registrations for upcoming semester</p>
          </div>
        </div>

        {/* Registration Status */}
        <Card className="border-info bg-info/10">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-info p-2">
                <Calendar className="h-5 w-5 text-info-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Semester {registrationStatus.semester} Registration</p>
                <p className="text-sm text-muted-foreground">
                  Registration is <span className="text-success font-medium">OPEN</span> until {registrationStatus.deadline}
                </p>
              </div>
            </div>
            <Badge className="bg-success text-success-foreground">
              <CheckCircle className="mr-1 h-3 w-3" />
              Active
            </Badge>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Current Credits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCredits}</div>
              <p className="text-xs text-muted-foreground">
                Min: {registrationStatus.minCredits} | Max: {registrationStatus.maxCredits}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Registered Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentlyRegistered.length}</div>
              <p className="text-xs text-muted-foreground">For Semester 5</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Available to Add</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{availableCourses.length}</div>
              <p className="text-xs text-muted-foreground">For Semester 6</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Deadline</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{registrationStatus.deadline}</div>
              <p className="text-xs text-muted-foreground">28 days remaining</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Currently Registered */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Currently Registered - Semester 5</CardTitle>
              <CardDescription>Your current course registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentlyRegistered.map((course) => (
                    <TableRow key={course.code}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{course.code}</p>
                          <p className="text-sm text-muted-foreground">{course.name}</p>
                        </div>
                      </TableCell>
                      <TableCell>{course.credits}</TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                          onClick={() => handleDropCourse(course.code)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-4 flex justify-between border-t pt-4">
                <span className="font-semibold">Total Credits</span>
                <span className="font-bold">{totalCredits}</span>
              </div>
            </CardContent>
          </Card>

          {/* Available Courses */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Available Courses - Semester 6</CardTitle>
              <CardDescription>Courses available for next semester registration</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {availableCourses.map((course) => (
                    <TableRow key={course.code}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{course.code}</p>
                          <p className="text-sm text-muted-foreground">{course.name}</p>
                          {course.prereq && (
                            <p className="text-xs text-muted-foreground">Prereq: {course.prereq}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{course.credits}</TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-success hover:bg-success hover:text-success-foreground"
                          onClick={() => handleAddCourse(course.code)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Registration Guidelines */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-warning" />
              Registration Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Minimum {registrationStatus.minCredits} credits and maximum {registrationStatus.maxCredits} credits per semester</li>
              <li>• Ensure all prerequisite courses are completed before registering</li>
              <li>• Course drop deadline is one week after classes begin</li>
              <li>• Contact your academic advisor for special course load requests</li>
              <li>• Fee payment must be completed within 7 days of registration</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}