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
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import {
  CreditCard,
  Download,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  Calendar,
  FileText,
} from "lucide-react";

export default function StudentFees() {
  const { toast } = useToast();
  const [selectedSemester, setSelectedSemester] = useState("5");

  // Mock fee structure
  const feeStructure = {
    tuitionFee: 15000,
    hostelFee: 5000,
    libraryFee: 500,
    labFee: 1000,
    miscellaneousFee: 500,
    total: 22000,
  };

  // Mock payment history
  const paymentHistory = [
    { id: 1, semester: 4, amount: 22000, status: "paid", date: "2024-06-15", method: "Online", transactionId: "TXN001234" },
    { id: 2, semester: 3, amount: 21500, status: "paid", date: "2024-01-10", method: "Bank Transfer", transactionId: "TXN001198" },
    { id: 3, semester: 2, amount: 21000, status: "paid", date: "2023-06-20", method: "Online", transactionId: "TXN001102" },
    { id: 4, semester: 1, amount: 20500, status: "paid", date: "2023-01-12", method: "Cash", transactionId: "TXN001056" },
  ];

  // Current dues
  const currentDues = {
    semester: 5,
    amount: 22000,
    paid: 19500,
    due: 2500,
    dueDate: "2024-12-20",
    status: "pending",
  };

  const handlePayNow = () => {
    toast({
      title: "Payment Gateway",
      description: "Redirecting to payment gateway... (Mock functionality)",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-success text-success-foreground"><CheckCircle className="mr-1 h-3 w-3" />Paid</Badge>;
      case "pending":
        return <Badge className="bg-warning text-warning-foreground"><Clock className="mr-1 h-3 w-3" />Pending</Badge>;
      case "overdue":
        return <Badge variant="destructive"><AlertCircle className="mr-1 h-3 w-3" />Overdue</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Fee Management</h1>
            <p className="text-muted-foreground">View fee structure, payment status, and transaction history</p>
          </div>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download Receipt
          </Button>
        </div>

        {/* Due Alert */}
        {currentDues.due > 0 && (
          <Card className="border-warning bg-warning/10">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-warning p-2">
                  <AlertCircle className="h-5 w-5 text-warning-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Outstanding Dues</p>
                  <p className="text-sm text-muted-foreground">
                    You have ${currentDues.due.toLocaleString()} pending for Semester {currentDues.semester}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p className="font-semibold">{currentDues.dueDate}</p>
                </div>
                <Button onClick={handlePayNow}>
                  Pay Now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Fee</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${feeStructure.total.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Semester {selectedSemester}</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Paid Amount</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">${currentDues.paid.toLocaleString()}</div>
              <Progress value={(currentDues.paid / feeStructure.total) * 100} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Due</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">${currentDues.due.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Due by {currentDues.dueDate}</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Payment Status</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {getStatusBadge(currentDues.status)}
              <p className="mt-2 text-xs text-muted-foreground">Semester {currentDues.semester}</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="structure" className="space-y-4">
          <TabsList>
            <TabsTrigger value="structure">Fee Structure</TabsTrigger>
            <TabsTrigger value="history">Payment History</TabsTrigger>
            <TabsTrigger value="dues">Current Dues</TabsTrigger>
          </TabsList>

          <TabsContent value="structure">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Fee Structure - Semester {selectedSemester}</CardTitle>
                <CardDescription>Detailed breakdown of fees for the current semester</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fee Type</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Tuition Fee</TableCell>
                      <TableCell className="text-right">${feeStructure.tuitionFee.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Hostel Fee</TableCell>
                      <TableCell className="text-right">${feeStructure.hostelFee.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Library Fee</TableCell>
                      <TableCell className="text-right">${feeStructure.libraryFee.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Lab Fee</TableCell>
                      <TableCell className="text-right">${feeStructure.labFee.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Miscellaneous Fee</TableCell>
                      <TableCell className="text-right">${feeStructure.miscellaneousFee.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow className="font-bold">
                      <TableCell>Total</TableCell>
                      <TableCell className="text-right">${feeStructure.total.toLocaleString()}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>Your previous fee payments</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Semester</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Transaction ID</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paymentHistory.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell>Semester {payment.semester}</TableCell>
                        <TableCell>${payment.amount.toLocaleString()}</TableCell>
                        <TableCell>{payment.date}</TableCell>
                        <TableCell>{payment.method}</TableCell>
                        <TableCell className="font-mono text-sm">{payment.transactionId}</TableCell>
                        <TableCell>{getStatusBadge(payment.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dues">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Current Dues</CardTitle>
                <CardDescription>Outstanding payments for the current semester</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border p-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Semester {currentDues.semester} Dues</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Fee</span>
                          <span className="font-medium">${feeStructure.total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Paid Amount</span>
                          <span className="font-medium text-success">${currentDues.paid.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-t pt-3">
                          <span className="font-semibold">Outstanding Due</span>
                          <span className="font-bold text-warning">${currentDues.due.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center rounded-lg bg-muted p-6">
                      <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-sm text-muted-foreground">Payment Due Date</p>
                      <p className="text-2xl font-bold">{currentDues.dueDate}</p>
                      <Button className="mt-4" onClick={handlePayNow}>
                        <CreditCard className="mr-2 h-4 w-4" />
                        Pay ${currentDues.due.toLocaleString()}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}