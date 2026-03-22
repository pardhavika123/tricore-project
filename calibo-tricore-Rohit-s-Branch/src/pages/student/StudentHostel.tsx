import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Utensils, CreditCard, FileText, AlertCircle, CheckCircle } from "lucide-react";

export default function StudentHostel() {
  // Mock hostel data
  const hostelData = {
    hostelName: "Block A - Engineering Hostel",
    roomNumber: "A-204",
    roomType: "Double Sharing",
    floor: "2nd Floor",
    messPlan: "Regular Vegetarian",
    checkInDate: "2024-08-01",
    status: "Active",
    warden: "Mr. Robert Wilson",
    wardenContact: "+1 (555) 987-6543",
  };

  const hostelFees = {
    roomRent: 3000,
    messFee: 1500,
    maintenanceFee: 300,
    electricityFee: 200,
    total: 5000,
    paid: 5000,
    due: 0,
    status: "paid",
  };

  const hostelRules = [
    "Hostel curfew is 10:00 PM on weekdays and 11:00 PM on weekends",
    "Guests are allowed only in the common area between 4:00 PM - 8:00 PM",
    "Maintain cleanliness in rooms and common areas",
    "Report any maintenance issues to the hostel office immediately",
    "No cooking appliances allowed in rooms",
    "Wi-Fi is available 24/7 - Report connectivity issues to IT help desk",
    "Laundry facilities available from 7:00 AM - 9:00 PM",
  ];

  const notices = [
    { id: 1, title: "Water Supply Interruption", date: "Dec 16, 2024", type: "Maintenance" },
    { id: 2, title: "Mess Menu Updated for Winter", date: "Dec 14, 2024", type: "General" },
    { id: 3, title: "Annual Hostel Day - Dec 25", date: "Dec 10, 2024", type: "Event" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold">Hostel Management</h1>
          <p className="text-muted-foreground">View your hostel details, fees, and important notices</p>
        </div>

        {/* Status Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Room</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{hostelData.roomNumber}</div>
              <p className="text-xs text-muted-foreground">{hostelData.roomType}</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Hostel</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">Block A</div>
              <p className="text-xs text-muted-foreground">{hostelData.floor}</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Mess Plan</CardTitle>
              <Utensils className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">Vegetarian</div>
              <p className="text-xs text-muted-foreground">Regular Plan</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Fee Status</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Badge className="bg-success text-success-foreground">
                <CheckCircle className="mr-1 h-3 w-3" />
                Paid
              </Badge>
              <p className="mt-1 text-xs text-muted-foreground">${hostelFees.total} / semester</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="details" className="space-y-4">
          <TabsList>
            <TabsTrigger value="details">Room Details</TabsTrigger>
            <TabsTrigger value="fees">Hostel Fees</TabsTrigger>
            <TabsTrigger value="rules">Rules & Regulations</TabsTrigger>
            <TabsTrigger value="notices">Notices</TabsTrigger>
          </TabsList>

          <TabsContent value="details">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Hostel & Room Details</CardTitle>
                <CardDescription>Your accommodation information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold mb-3">Room Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Hostel Name</span>
                          <span>{hostelData.hostelName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Room Number</span>
                          <span>{hostelData.roomNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Room Type</span>
                          <span>{hostelData.roomType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Floor</span>
                          <span>{hostelData.floor}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Check-in Date</span>
                          <span>{hostelData.checkInDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status</span>
                          <Badge className="bg-success text-success-foreground">{hostelData.status}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold mb-3">Warden Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Warden</span>
                          <span>{hostelData.warden}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Contact</span>
                          <span>{hostelData.wardenContact}</span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold mb-3">Mess Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Mess Plan</span>
                          <span>{hostelData.messPlan}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Breakfast</span>
                          <span>7:00 AM - 9:00 AM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Lunch</span>
                          <span>12:00 PM - 2:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Dinner</span>
                          <span>7:00 PM - 9:00 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fees">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Hostel Fee Details</CardTitle>
                <CardDescription>Your hostel fee breakdown for the current semester</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-lg border p-4">
                    <h3 className="font-semibold mb-4">Fee Breakdown</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Room Rent</span>
                        <span>${hostelFees.roomRent.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Mess Fee</span>
                        <span>${hostelFees.messFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Maintenance</span>
                        <span>${hostelFees.maintenanceFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Electricity</span>
                        <span>${hostelFees.electricityFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t pt-3 font-semibold">
                        <span>Total</span>
                        <span>${hostelFees.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <h3 className="font-semibold mb-4">Payment Status</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Amount</span>
                        <span>${hostelFees.total.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Paid Amount</span>
                        <span className="text-success">${hostelFees.paid.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Due Amount</span>
                        <span>${hostelFees.due.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t pt-3">
                        <span className="font-semibold">Status</span>
                        <Badge className="bg-success text-success-foreground">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Fully Paid
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rules">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Hostel Rules & Regulations
                </CardTitle>
                <CardDescription>Please adhere to these guidelines during your stay</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {hostelRules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3 rounded-lg border p-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium">
                        {index + 1}
                      </span>
                      <span className="text-sm">{rule}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notices">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Hostel Notices
                </CardTitle>
                <CardDescription>Important announcements and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notices.map((notice) => (
                    <div key={notice.id} className="flex items-start justify-between rounded-lg border p-4">
                      <div>
                        <p className="font-medium">{notice.title}</p>
                        <p className="text-sm text-muted-foreground">{notice.date}</p>
                      </div>
                      <Badge variant="secondary">{notice.type}</Badge>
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