// src/pages/dashboard/CODashboard.tsx
import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Users, ChevronRight } from "lucide-react";
import AttendanceView from "@/components/dashboard/AttendanceView";

const CODashboard = () => {
  const [selectedView, setSelectedView] = useState<"home" | "sw" | "jw">("home");
  const [selectedType, setSelectedType] = useState<"sw" | "jw" | null>(null);

  const sidebar = (
    <div className="p-4 space-y-2">
      <h2 className="text-lg font-bold text-sidebar-foreground mb-4">Navigation</h2>
      <Button
        variant={selectedView === "home" ? "default" : "ghost"}
        className="w-full justify-start"
        onClick={() => {
          setSelectedView("home");
          setSelectedType(null);
        }}
      >
        Dashboard Home
      </Button>
      <Button
        variant={selectedView === "sw" || selectedView === "jw" ? "default" : "ghost"}
        className="w-full justify-start gap-2"
        onClick={() => setSelectedView("sw")}
      >
        <Users size={18} />
        Cadets Attendance
        <ChevronRight size={16} className="ml-auto" />
      </Button>
    </div>
  );

  const renderContent = () => {
    if (selectedView === "home") {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-2">
              Welcome, Commanding Officer
            </h2>
            <p className="text-muted-foreground">
              Manage cadet attendance, permissions, and battalion operations from this dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card p-6 rounded-lg border-2 border-border shadow-sm">
              <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setSelectedView("sw");
                    setSelectedType("sw");
                  }}
                >
                  View SW Cadets
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setSelectedView("jw");
                    setSelectedType("jw");
                  }}
                >
                  View JW Cadets
                </Button>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border-2 border-border shadow-sm">
              <h3 className="text-lg font-semibold mb-2">Statistics</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Cadets:</span>
                  <span className="font-bold">—</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">SW Cadets:</span>
                  <span className="font-bold">—</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">JW Cadets:</span>
                  <span className="font-bold">—</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">Use the Attendance view to see live stats and update attendance.</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (selectedView === "sw") {
      return (
        <div className="space-y-4">
          <Button
            variant="outline"
            onClick={() => setSelectedType(null)}
            className="mb-4"
          >
            ← Back to Selection
          </Button>

          {!selectedType ? (
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-primary">Select Cadet Type</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-24 text-lg"
                  onClick={() => setSelectedType("sw")}
                >
                  Senior Wing (SW) Cadets
                </Button>
                <Button
                  variant="outline"
                  className="h-24 text-lg"
                  onClick={() => setSelectedType("jw")}
                >
                  Junior Wing (JW) Cadets
                </Button>
              </div>
            </div>
          ) : (
            <AttendanceView cadetType={selectedType} role="co" />
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <DashboardLayout role="CO" sidebar={sidebar}>
      {renderContent()}
    </DashboardLayout>
  );
};

export default CODashboard;
