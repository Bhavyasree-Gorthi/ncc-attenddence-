// src/components/AttendanceView.tsx
import { useEffect, useState, useCallback } from "react";
import mockData, { Cadet, Institution } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Plus, Edit, Trash2 } from "lucide-react";

interface Props {
  cadetType: "sw" | "jw";
  role: string; // 'co' full, 'ano' add-only
}

const DAYS = 30;
const DAY_LABELS = Array.from({ length: DAYS }, (_, i) => `D+${i + 1}`);

const AttendanceView = ({ cadetType, role }: Props) => {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [selectedInstitution, setSelectedInstitution] = useState<string | null>(null);
  const [cadets, setCadets] = useState<Cadet[]>([]);
  const [loadingInst, setLoadingInst] = useState(true);
  const [loadingCadets, setLoadingCadets] = useState(false);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Cadet | null>(null);
  const [newCadet, setNewCadet] = useState({ name: "", regimental_number: "", rank: "", camps_attended: 0, camp_names: "" });

  const { toast } = useToast();

  // --- Load Institutions ---
  const loadInstitutions = useCallback(async () => {
    setLoadingInst(true);
    try {
      const data = await mockData.getInstitutionsByType(cadetType);
      setInstitutions(data);
    } catch (e) {
      toast({ title: "Error", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoadingInst(false);
    }
  }, [cadetType, toast]);

  // --- Load Cadets ---
  const loadCadets = useCallback(async () => {
    if (!selectedInstitution) return;
    setLoadingCadets(true);
    try {
      const data = await mockData.getCadetsByInstitution(selectedInstitution);
      const normalized = data.map((c) => ({
        ...c,
        attendance_days: c.attendance_days ?? Array(DAYS).fill(false),
      }));
      setCadets(normalized);
    } catch (e) {
      toast({ title: "Error", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoadingCadets(false);
    }
  }, [selectedInstitution, toast]);

  useEffect(() => { loadInstitutions(); }, [loadInstitutions]);
  useEffect(() => { loadCadets(); }, [loadCadets]);

  // --- Toggle attendance ---
  const toggleCell = async (cadetId: string, dayIndex: number) => {
    if (role === "ano") {
      const cadet = cadets.find((c) => c.id === cadetId);
      const current = cadet?.attendance_days?.[dayIndex];
      // Allow ANO: only set absent (false) to present (true)
      if (!current) {
        setCadets((prev) =>
          prev.map((c) => {
            if (c.id !== cadetId) return c;
            const days = [...(c.attendance_days ?? Array(DAYS).fill(false))];
            days[dayIndex] = true;
            return { ...c, attendance_days: days };
          })
        );
        try {
          const days = cadet ? (cadet.attendance_days ?? Array(DAYS).fill(false)).slice() : Array(DAYS).fill(false);
          days[dayIndex] = true;
          const updated = await mockData.updateCadetAttendance(cadetId, days);
          setCadets((prev) => prev.map((p) => (p.id === cadetId ? updated : p)));
        } catch (e) {
          toast({ title: "Save failed", description: (e as Error).message, variant: "destructive" });
          await loadCadets();
        }
      } else {
        toast({
          title: "Permission denied",
          description: "ANO can only mark attendance from absent to present once.",
          variant: "destructive",
        });
      }
      return;
    }
    if (role !== "co") {
      toast({ title: "Permission denied", description: "Only CO can edit attendance.", variant: "destructive" });
      return;
    }
    // CO: can freely toggle
    setCadets((prev) => prev.map((c) => {
      if (c.id !== cadetId) return c;
      const days = (c.attendance_days ?? Array(DAYS).fill(false)).slice();
      days[dayIndex] = !days[dayIndex];
      return { ...c, attendance_days: days, attendance_class: `D+${days.filter(Boolean).length}` };
    }));
    try {
      const cadet = cadets.find((c) => c.id === cadetId);
      const days = cadet ? (cadet.attendance_days ?? Array(DAYS).fill(false)).slice() : Array(DAYS).fill(false);
      days[dayIndex] = !days[dayIndex];
      const updated = await mockData.updateCadetAttendance(cadetId, days);
      setCadets((prev) => prev.map((p) => (p.id === cadetId ? updated : p)));
    } catch (e) {
      toast({ title: "Save failed", description: (e as Error).message, variant: "destructive" });
      await loadCadets();
    }
  };

  // --- Add Cadet ---
  const submitAdd = async () => {
    if (!selectedInstitution) return toast({ title: "Select institution" });
    if (!newCadet.name || !newCadet.regimental_number) return toast({ title: "Missing fields" });
    try {
      const created = await mockData.addCadet({
        institution_id: selectedInstitution,
        name: newCadet.name,
        regimental_number: newCadet.regimental_number,
        rank: newCadet.rank || "Cadet",
        camps_attended: newCadet.camps_attended,
        camp_names: newCadet.camp_names.split(",").map((s) => s.trim()),
        attendance_days: Array(DAYS).fill(false),
      });
      setCadets((prev) => [created, ...prev]);
      setAdding(false);
      setNewCadet({ name: "", regimental_number: "", rank: "", camps_attended: 0, camp_names: "" });
      toast({ title: "Cadet added successfully" });
    } catch (e) {
      toast({ title: "Add failed", description: (e as Error).message, variant: "destructive" });
    }
  };

  // --- Edit Cadet ---
  const submitEdit = async () => {
    if (!editing) return;
    if (role !== "co") {
      toast({ title: "Permission denied", description: "Only CO can edit cadets.", variant: "destructive" });
      return;
    }
    try {
      const updated = await mockData.editCadet(editing.id, editing);
      setCadets((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      setEditing(null);
      toast({ title: "Cadet updated" });
    } catch (e) {
      toast({ title: "Update failed", description: (e as Error).message, variant: "destructive" });
    }
  };

  // --- Delete Cadet ---
  const handleDelete = async (cadetId: string) => {
    if (role !== "co") {
      toast({ title: "Permission denied", description: "Only CO can delete cadets.", variant: "destructive" });
      return;
    }
    if (!confirm("Delete this cadet?")) return;
    try {
      await mockData.deleteCadet(cadetId);
      setCadets((prev) => prev.filter((c) => c.id !== cadetId));
      toast({ title: "Cadet deleted" });
    } catch (e) {
      toast({ title: "Delete failed", description: (e as Error).message, variant: "destructive" });
    }
  };

  // --- Charts ---
  const buildCharts = () => {
    const present = cadets.filter((c) => c.attendance_days[DAYS - 1] ?? c.is_present).length;
    const absent = cadets.length - present;
    const pie = [
      { name: "Present", value: present, color: "#22c55e" },
      { name: "Absent", value: absent, color: "#ef4444" },
    ];
    const low = cadets.filter((c) => (c.attendance_days.filter(Boolean).length / DAYS) < 0.2).length;
    const medium = cadets.filter((c) => {
      const p = c.attendance_days.filter(Boolean).length / DAYS;
      return p >= 0.2 && p < 0.5;
    }).length;
    const high = cadets.filter((c) => (c.attendance_days.filter(Boolean).length / DAYS) >= 0.5).length;
    const perf = [
      { name: "Below 20%", value: low, color: "#ef4444" },
      { name: "20-50%", value: medium, color: "#eab308" },
      { name: "Above 50%", value: high, color: "#22c55e" },
    ];
    return { pie, perf };
  };

  const selectedInst = institutions.find((i) => i.id === selectedInstitution);
  const { pie, perf } = buildCharts();

  // --- Institution List View ---
  if (!selectedInstitution) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Select {cadetType === "sw" ? "College" : "School"}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loadingInst ? (
            <div>Loading...</div>
          ) : (
            institutions.map((inst) => (
              <Card key={inst.id} className="p-6 cursor-pointer hover:shadow" onClick={() => setSelectedInstitution(inst.id)}>
                <h3 className="text-lg font-semibold">{inst.name}</h3>
              </Card>
            ))
          )}
        </div>
      </div>
    );
  }

  // --- Cadet Table View ---
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Button variant="outline" onClick={() => setSelectedInstitution(null)}>← Back</Button>
          <h2 className="text-2xl font-bold mt-2">{selectedInst?.name}</h2>
        </div>
        {(role === "co" || role === "ano") && (
          <Button onClick={() => setAdding(true)} className="gap-2">
            <Plus /> Add Cadet
          </Button>
        )}
      </div>

      <Card className="p-2 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Reg No.</TableHead>
              <TableHead>Rank</TableHead>
              <TableHead>No. of Camps</TableHead>
              <TableHead>Camp Names</TableHead>
              {DAY_LABELS.map((d) => (
                <TableHead key={d} className="text-xs whitespace-nowrap">{d}</TableHead>
              ))}
              <TableHead>%</TableHead>
              <TableHead>Status</TableHead>
              {(role === "co" || role === "ano") && <TableHead>Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loadingCadets ? (
              <TableRow><TableCell colSpan={DAYS + 9}>Loading cadets...</TableCell></TableRow>
            ) : cadets.length === 0 ? (
              <TableRow><TableCell colSpan={DAYS + 9}>No cadets found</TableCell></TableRow>
            ) : (
              cadets.map((c, i) => {
                const presentCount = c.attendance_days.filter(Boolean).length;
                const pct = Math.round((presentCount / DAYS) * 100);
                const lastPresent = c.attendance_days[DAYS - 1] ?? c.is_present;
                return (
                  <TableRow key={c.id}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>{c.regimental_number}</TableCell>
                    <TableCell>{c.rank}</TableCell>
                    <TableCell>{c.camps_attended ?? 0}</TableCell>
                    <TableCell>{c.camp_names?.join(", ") ?? "-"}</TableCell>
                    {c.attendance_days.map((present, dayIndex) => (
                      <TableCell key={dayIndex} className="p-1 text-center">
                        <button
                          onClick={() => toggleCell(c.id, dayIndex)}
                          disabled={
                            (role === "ano" && present) || role === "ano" && editing // ANO: only allow click if day is 'A', never on 'P'
                          }
                          className={`px-2 py-1 rounded text-xs ${
                            (role === "co" || (role === "ano" && !present)) ? "cursor-pointer" : "cursor-not-allowed opacity-50"
                          }`}
                        >
                          <span className={present ? "bg-green-600 text-white px-2" : "bg-red-600 text-white px-2"}>
                            {present ? "P" : "A"}
                          </span>
                        </button>
                      </TableCell>
                    ))}
                    <TableCell>{pct}%</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs ${lastPresent ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                        {lastPresent ? "P" : "A"}
                      </span>
                    </TableCell>
                    {role === "co" && (
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setEditing(c)}><Edit size={16} /></Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(c.id)}><Trash2 size={16} /></Button>
                        </div>
                      </TableCell>
                    )}
                    {role === "ano" && (
                      <TableCell className="text-xs text-muted-foreground italic">Add-only</TableCell>
                    )}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <h3 className="font-semibold mb-2">Present / Absent</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pie} dataKey="value" cx="50%" cy="50%" outerRadius={70} label>
                {pie.map((p, i) => <Cell key={i} fill={p.color} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-4">
          <h3 className="font-semibold mb-2">Attendance Performance</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={perf} dataKey="value" cx="50%" cy="50%" outerRadius={70} label>
                {perf.map((p, i) => <Cell key={i} fill={p.color} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Add Modal */}
      {adding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <Card className="w-full max-w-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl">Add Cadet</h3>
              <Button variant="ghost" onClick={() => setAdding(false)}>Close</Button>
            </div>
            <div className="space-y-3">
              <div><label>Name</label><input className="w-full border px-3 py-2" value={newCadet.name} onChange={(e) => setNewCadet({ ...newCadet, name: e.target.value })} /></div>
              <div><label>Regimental Number</label><input className="w-full border px-3 py-2" value={newCadet.regimental_number} onChange={(e) => setNewCadet({ ...newCadet, regimental_number: e.target.value })} /></div>
              <div><label>Rank</label><input className="w-full border px-3 py-2" value={newCadet.rank} onChange={(e) => setNewCadet({ ...newCadet, rank: e.target.value })} /></div>
              <div><label>No. of Camps Attended</label><input type="number" className="w-full border px-3 py-2" value={newCadet.camps_attended} onChange={(e) => setNewCadet({ ...newCadet, camps_attended: Number(e.target.value) })} /></div>
              <div><label>Camp Names (comma separated)</label><input className="w-full border px-3 py-2" value={newCadet.camp_names} onChange={(e) => setNewCadet({ ...newCadet, camp_names: e.target.value })} /></div>
              <div className="flex justify-end gap-2"><Button variant="ghost" onClick={() => setAdding(false)}>Cancel</Button><Button onClick={submitAdd}>Add</Button></div>
            </div>
          </Card>
        </div>
      )}

      {/* Edit Modal only for 'co' */}
      {editing && role === "co" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <Card className="w-full max-w-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl">Edit Cadet</h3>
              <Button variant="ghost" onClick={() => setEditing(null)}>Close</Button>
            </div>
            <div className="space-y-3">
              <div><label>Name</label><input className="w-full border px-3 py-2" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div><label>Regimental Number</label><input className="w-full border px-3 py-2" value={editing.regimental_number} onChange={(e) => setEditing({ ...editing, regimental_number: e.target.value })} /></div>
              <div><label>Rank</label><input className="w-full border px-3 py-2" value={editing.rank} onChange={(e) => setEditing({ ...editing, rank: e.target.value })} /></div>
              <div>
                <label>No. of Camps Attended</label>
                <input
                  type="number"
                  className="w-full border px-3 py-2"
                  value={editing.camps_attended ?? 0}
                  onChange={(e) =>
                    setEditing({ ...editing, camps_attended: Number(e.target.value) })
                  }
                />
              </div>

              <div>
                <label>Camp Names (comma separated)</label>
                <input
                  className="w-full border px-3 py-2"
                  value={editing.camp_names?.join(", ") ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      camp_names: e.target.value.split(",").map((s) => s.trim()),
                    })
                  }
                />
              </div>
              <div className="mt-2">
                <h4 className="font-medium mb-2">Attendance (click to toggle)</h4>
                <div className="overflow-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr>
                        {DAY_LABELS.map((d) => (
                          <th key={d} className="text-xs p-1">{d}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {editing.attendance_days?.map((present, idx) => (
                          <td key={idx} className="p-1 text-center">
                            <button
                              onClick={() => {
                                const copy = (editing.attendance_days ?? Array(DAYS).fill(false)).slice();
                                copy[idx] = !copy[idx];
                                setEditing({ ...editing, attendance_days: copy });
                              }}
                              className={`px-2 py-1 rounded text-xs ${
                                present ? "bg-green-600 text-white" : "bg-red-600 text-white"
                              }`}
                            >
                              {present ? "P" : "A"}
                            </button>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
                <Button onClick={submitEdit}>Save</Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AttendanceView;
