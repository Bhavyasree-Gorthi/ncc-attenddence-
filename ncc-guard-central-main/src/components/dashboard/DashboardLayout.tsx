// src/components/DashboardLayout.tsx
import { ReactNode, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LogOut, Menu, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import nccLogo from "@/assets/ncc-logo.png";

interface DashboardLayoutProps {
  children: ReactNode;
  role: string;
  sidebar: ReactNode;
}

type Session = {
  id: string;
  email: string;
  role: string;
  name?: string;
  loggedAt?: string;
};

const getSession = (): Session | null => {
  try {
    const raw = localStorage.getItem("ncc_session");
    if (!raw) return null;
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
};

const DashboardLayout = ({ children, role, sidebar }: DashboardLayoutProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [session, setSession] = useState<Session | null>(getSession());

  useEffect(() => {
    // Check local session, redirect to login if not present
    const s = getSession();
    setSession(s);
    if (!s) {
      navigate("/login");
    } else {
      // If role param does not match session role, still allow viewing (user wanted dashboards visible)
      // But if you want to enforce strict role -> route matching, you can uncomment:
      // if (s.role !== role) navigate(`/dashboard/${s.role}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("ncc_session");
    setSession(null);
    toast({
      title: "Logged Out Successfully",
    });
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <img src={nccLogo} alt="NCC Logo" className="h-10 w-10" />
            <div>
              <h1 className="text-xl font-bold">{(session?.role || role).toUpperCase()} Dashboard</h1>
              <p className="text-xs opacity-90">6 Andhra Girls Battalion</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="secondary"
            size="sm"
            className="gap-2"
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:sticky top-[73px] left-0 h-[calc(100vh-73px)] bg-sidebar border-r border-sidebar-border w-64 transition-transform duration-300 ease-in-out z-40 overflow-y-auto`}
        >
          {sidebar}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
