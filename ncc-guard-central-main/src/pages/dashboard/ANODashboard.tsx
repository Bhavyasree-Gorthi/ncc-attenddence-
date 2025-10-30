import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";
import AttendanceView from "@/components/dashboard/AttendanceView";

const ANODashboard = () => {
  const [selectedView, setSelectedView] = useState<"home" | "attendance">("home");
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
        variant={selectedView === "attendance" ? "default" : "ghost"}
        className="w-full justify-start gap-2"
        onClick={() => setSelectedView("attendance")}
      >
        <Users size={18} />
        View Cadets
      </Button>
    </div>
  );

  const renderContent = () => {
    if (selectedView === "home") {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-2">
              Welcome, Associate NCC Officer (ANO)
            </h2>
            <p className="text-muted-foreground">
              View and manage cadet attendance with appropriate permissions from CO.
            </p>
          </div>
        </div>
      );
    }

    if (selectedView === "attendance") {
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
            <AttendanceView cadetType={selectedType} role="ano" />
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <DashboardLayout role="ANO" sidebar={sidebar}>
      {renderContent()}
    </DashboardLayout>
  );
};

export default ANODashboard;