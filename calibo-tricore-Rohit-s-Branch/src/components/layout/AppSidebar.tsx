import { useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Home,
  User,
  CreditCard,
  BookOpen,
  Calendar,
  Building2,
  GraduationCap,
  Library,
  MessageSquare,
  Users,
  BarChart3,
  Settings,
  LogOut,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const studentMenuItems = [
  { title: "Dashboard", url: "/student", icon: Home },
  { title: "Profile", url: "/student/profile", icon: User },
  { title: "Fee Management", url: "/student/fees", icon: CreditCard },
  { title: "Courses", url: "/student/courses", icon: BookOpen },
  { title: "Registration", url: "/student/registration", icon: FileText },
  { title: "Hostel", url: "/student/hostel", icon: Building2 },
  { title: "CGPA & Performance", url: "/student/cgpa", icon: GraduationCap },
  { title: "Library", url: "/student/library", icon: Library },
];

const facultyMenuItems = [
  { title: "Dashboard", url: "/faculty", icon: Home },
  { title: "Profile", url: "/faculty/profile", icon: User },
  { title: "Students", url: "/faculty/students", icon: Users },
  { title: "Courses", url: "/faculty/courses", icon: BookOpen },
  { title: "Timetable", url: "/faculty/timetable", icon: Calendar },
];

const adminMenuItems = [
  { title: "Dashboard", url: "/admin", icon: Home },
  { title: "Students", url: "/admin/students", icon: Users },
  { title: "Faculty", url: "/admin/faculty", icon: User },
  { title: "Fees", url: "/admin/fees", icon: CreditCard },
  { title: "Courses", url: "/admin/courses", icon: BookOpen },
  { title: "AI Analytics", url: "/admin/analytics", icon: BarChart3 },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export function AppSidebar() {
  const { role, signOut, user } = useAuth();
  const location = useLocation();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  const menuItems = role === "admin" 
    ? adminMenuItems 
    : role === "faculty" 
    ? facultyMenuItems 
    : studentMenuItems;

  const roleLabel = role === "admin" 
    ? "Administrator" 
    : role === "faculty" 
    ? "Faculty" 
    : "Student";

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground font-bold">
            TE
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-semibold text-sidebar-foreground">TechEdu</span>
              <span className="text-xs text-sidebar-foreground/70">University Portal</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-sidebar-foreground/70">
              {roleLabel} Menu
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    tooltip={item.title}
                  >
                    <NavLink
                      to={item.url}
                      className="flex items-center gap-3"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-sidebar-foreground/70">
              Support
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={location.pathname === "/support"}
                  tooltip="AI Support"
                >
                  <NavLink
                    to="/support"
                    className="flex items-center gap-3"
                    activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>AI Support</span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        {!collapsed && (
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-accent text-sidebar-accent-foreground text-sm font-medium">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-sm text-sidebar-foreground">
                {user?.email}
              </span>
              <span className="text-xs text-sidebar-foreground/70 capitalize">
                {role}
              </span>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size={collapsed ? "icon" : "default"}
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={signOut}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span className="ml-3">Sign Out</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}