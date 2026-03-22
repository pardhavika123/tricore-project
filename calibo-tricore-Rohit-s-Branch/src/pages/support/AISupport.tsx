import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { MessageSquare, Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  category?: string;
  timestamp: Date;
}

const categories = ["Admissions", "Fees", "Courses", "Hostel", "Library", "Academics", "General"];

const mockResponses: Record<string, string> = {
  admissions: "For admission-related queries, please visit the Admissions Office (Block A, Room 101) or email admissions@techedu.edu. Office hours: 9 AM - 5 PM.",
  fees: "Fee payments can be made online through the student portal or at the Finance Office. The deadline for this semester is December 20, 2024.",
  courses: "For course registration, add/drop requests, or academic queries, please contact your academic advisor or visit the Registrar's Office.",
  hostel: "Hostel-related queries can be addressed to the Hostel Warden. For room allocation or mess issues, visit the Hostel Office.",
  library: "Library hours: Mon-Sat 8 AM - 10 PM. For book issues, fines, or membership, visit the Library Help Desk.",
  academics: "For academic concerns, grade appeals, or transcripts, contact the Academic Affairs Office or your Department Head.",
  general: "Thank you for reaching out! For general inquiries, please visit the Student Services Center or call our helpline at 1800-TECHEDU.",
};

export default function AISupport() {
  const { user, role } = useAuth();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: "assistant", content: "Hello! I'm TechEdu's AI Support Assistant. How can I help you today? You can ask about Admissions, Fees, Courses, Hostel, Library, Academics, or any general queries.", timestamp: new Date() }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const detectCategory = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.includes("admission") || lower.includes("enroll")) return "admissions";
    if (lower.includes("fee") || lower.includes("payment") || lower.includes("dues")) return "fees";
    if (lower.includes("course") || lower.includes("class") || lower.includes("timetable")) return "courses";
    if (lower.includes("hostel") || lower.includes("room") || lower.includes("mess")) return "hostel";
    if (lower.includes("library") || lower.includes("book")) return "library";
    if (lower.includes("grade") || lower.includes("cgpa") || lower.includes("exam")) return "academics";
    return "general";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const category = detectCategory(input);
    const userMessage: Message = { id: Date.now(), role: "user", content: input, category, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const response = mockResponses[category];
      const assistantMessage: Message = { id: Date.now() + 1, role: "assistant", content: response, category, timestamp: new Date() };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-8rem)] flex-col animate-fade-in">
        <div className="mb-4">
          <h1 className="text-3xl font-bold">AI Support</h1>
          <p className="text-muted-foreground">24/7 AI-powered assistance for your queries</p>
        </div>

        <Card className="flex-1 flex flex-col shadow-card">
          <CardHeader className="border-b">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-lg">TechEdu AI Assistant</CardTitle>
                <p className="text-sm text-muted-foreground">Always here to help</p>
              </div>
            </div>
          </CardHeader>

          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex max-w-[80%] gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${message.role === "user" ? "bg-primary" : "bg-muted"}`}>
                      {message.role === "user" ? <User className="h-4 w-4 text-primary-foreground" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={`rounded-lg p-3 ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                      {message.category && message.role === "user" && (
                        <Badge variant="secondary" className="mb-2 text-xs capitalize">{message.category}</Badge>
                      )}
                      <p className="text-sm">{message.content}</p>
                      <p className={`mt-1 text-xs ${message.role === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">Typing...</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <CardContent className="border-t p-4">
            <div className="flex gap-2">
              <Input placeholder="Type your question..." value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === "Enter" && handleSend()} disabled={isLoading} />
              <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Badge key={cat} variant="outline" className="cursor-pointer hover:bg-muted" onClick={() => setInput(`I have a question about ${cat.toLowerCase()}`)}>
                  {cat}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}