import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { useToast } from "@/hooks/use-toast";
import {
  Library,
  Search,
  BookOpen,
  Clock,
  AlertCircle,
  CheckCircle,
  Calendar,
} from "lucide-react";

export default function StudentLibrary() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  // Mock issued books
  const issuedBooks = [
    { id: 1, title: "Database System Concepts", author: "Silberschatz", issueDate: "2024-12-01", dueDate: "2024-12-15", status: "issued" },
    { id: 2, title: "Computer Networks", author: "Tanenbaum", issueDate: "2024-12-05", dueDate: "2024-12-19", status: "issued" },
    { id: 3, title: "Operating System Concepts", author: "Galvin", issueDate: "2024-11-20", dueDate: "2024-12-04", status: "overdue" },
  ];

  // Mock book catalog
  const bookCatalog = [
    { id: 1, isbn: "978-0134685991", title: "Database System Concepts", author: "Silberschatz", category: "Computer Science", available: 3 },
    { id: 2, isbn: "978-0133594140", title: "Computer Networks", author: "Tanenbaum", category: "Computer Science", available: 5 },
    { id: 3, isbn: "978-1118063330", title: "Operating System Concepts", author: "Galvin", category: "Computer Science", available: 2 },
    { id: 4, isbn: "978-0596517748", title: "JavaScript: The Good Parts", author: "Crockford", category: "Programming", available: 4 },
    { id: 5, isbn: "978-0201633610", title: "Design Patterns", author: "Gang of Four", category: "Software Engineering", available: 1 },
    { id: 6, isbn: "978-0132350884", title: "Clean Code", author: "Robert Martin", category: "Software Engineering", available: 6 },
  ];

  // Mock transaction history
  const transactionHistory = [
    { id: 1, title: "Introduction to Algorithms", author: "Cormen", issueDate: "2024-10-01", returnDate: "2024-10-14", fine: 0 },
    { id: 2, title: "Artificial Intelligence", author: "Russell", issueDate: "2024-09-15", returnDate: "2024-10-01", fine: 10 },
    { id: 3, title: "Machine Learning", author: "Mitchell", issueDate: "2024-08-20", returnDate: "2024-09-03", fine: 0 },
  ];

  const filteredBooks = bookCatalog.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const overdueBooks = issuedBooks.filter((book) => book.status === "overdue");
  const totalFines = transactionHistory.reduce((sum, t) => sum + t.fine, 0) + (overdueBooks.length * 5);

  const handleIssue = (bookTitle: string) => {
    toast({
      title: "Book Issue Request",
      description: `Request submitted for "${bookTitle}". Visit the library to collect. (Mock functionality)`,
    });
  };

  const handleReturn = (bookId: number) => {
    toast({
      title: "Return Initiated",
      description: "Please return the book to the library counter. (Mock functionality)",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold">Library</h1>
          <p className="text-muted-foreground">Manage your library books, search catalog, and view history</p>
        </div>

        {/* Overdue Alert */}
        {overdueBooks.length > 0 && (
          <Card className="border-destructive bg-destructive/10">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-destructive p-2">
                <AlertCircle className="h-5 w-5 text-destructive-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Overdue Books</p>
                <p className="text-sm text-muted-foreground">
                  You have {overdueBooks.length} overdue book(s). Please return them to avoid additional fines.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Books Issued</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{issuedBooks.length}</div>
              <p className="text-xs text-muted-foreground">Currently with you</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Overdue</CardTitle>
              <Clock className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{overdueBooks.length}</div>
              <p className="text-xs text-muted-foreground">Needs attention</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Fines</CardTitle>
              <AlertCircle className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">${totalFines}</div>
              <p className="text-xs text-muted-foreground">Pending payment</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Books Returned</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{transactionHistory.length}</div>
              <p className="text-xs text-muted-foreground">This semester</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="issued" className="space-y-4">
          <TabsList>
            <TabsTrigger value="issued">Issued Books</TabsTrigger>
            <TabsTrigger value="catalog">Search Catalog</TabsTrigger>
            <TabsTrigger value="history">Transaction History</TabsTrigger>
          </TabsList>

          <TabsContent value="issued">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Currently Issued Books</CardTitle>
                <CardDescription>Books you have borrowed from the library</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Issue Date</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {issuedBooks.map((book) => (
                      <TableRow key={book.id}>
                        <TableCell className="font-medium">{book.title}</TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell>{book.issueDate}</TableCell>
                        <TableCell>{book.dueDate}</TableCell>
                        <TableCell>
                          {book.status === "overdue" ? (
                            <Badge variant="destructive">
                              <AlertCircle className="mr-1 h-3 w-3" />
                              Overdue
                            </Badge>
                          ) : (
                            <Badge className="bg-success text-success-foreground">
                              <CheckCircle className="mr-1 h-3 w-3" />
                              Issued
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline" onClick={() => handleReturn(book.id)}>
                            Return
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="catalog">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Book Catalog</CardTitle>
                <CardDescription>Search and browse available books</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search by title, author, or category..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ISBN</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Available</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBooks.map((book) => (
                      <TableRow key={book.id}>
                        <TableCell className="font-mono text-sm">{book.isbn}</TableCell>
                        <TableCell className="font-medium">{book.title}</TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{book.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className={book.available > 0 ? "text-success" : "text-destructive"}>
                            {book.available} copies
                          </span>
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            disabled={book.available === 0}
                            onClick={() => handleIssue(book.title)}
                          >
                            Issue
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>Your past library transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Issue Date</TableHead>
                      <TableHead>Return Date</TableHead>
                      <TableHead>Fine</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactionHistory.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-medium">{transaction.title}</TableCell>
                        <TableCell>{transaction.author}</TableCell>
                        <TableCell>{transaction.issueDate}</TableCell>
                        <TableCell>{transaction.returnDate}</TableCell>
                        <TableCell>
                          {transaction.fine > 0 ? (
                            <span className="text-destructive font-medium">${transaction.fine}</span>
                          ) : (
                            <span className="text-success">None</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}