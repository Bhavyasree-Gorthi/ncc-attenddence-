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
import { Plus, Edit, Trash2, Upload } from "lucide-react";

interface Props {
  cadetType: "sw" | "jw";
  role: string; // 'co' | 'ano' etc.
}

const DAYS = 30;
const DAY_LABELS = Array.from({ length: DAYS }, (_, i) => `D+${i + 1}`);

// Camp type and example camps data
type Camp = {
  id: string;
  name: string;
  picture_url: string;
};

const CAMPS: Camp[] = [
  { id: "camp-rdc", name: "RDC", picture_url: "/images/camps/rdc.jpg" },
  { id: "camp-atc", name: "ATC", picture_url: "/images/camps/atc.jpg" },
  { id: "camp-catc", name: "CATC", picture_url: "/images/camps/catc.jpg" },
];

const AttendanceView = ({ cadetType, role }: Props) => {
  // States from your code
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [selectedInstitution, setSelectedInstitution] = useState<string | null>(null);
  const [cadets, setCadets] = useState<Cadet[]>([]);
  const [loadingInst, setLoadingInst] = useState(true);
  const [loadingCadets, setLoadingCadets] = useState(false);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Cadet | null>(null);
  const [newCadet, setNewCadet] = useState({
    name: "",
    regimental_number: "",
    rank: "",
    camps_attended: 0,
    camp_names: "",
  });
  const [addingInstitution, setAddingInstitution] = useState(false);
  const [newInstitutionName, setNewInstitutionName] = useState("");
  const [newInstitutionType, setNewInstitutionType] = useState<"sw" | "jw">(cadetType);

  // Camps section states
  const [selectedCamp, setSelectedCamp] = useState<string | null>(null);
  const [campInstitutions, setCampInstitutions] = useState<Institution[]>([]);
  const [selectedCampInstitution, setSelectedCampInstitution] = useState<string | null>(null);
  const [campCadets, setCampCadets] = useState<Cadet[]>([]);

  const { toast } = useToast();

  /* -------- Load Institutions -------- */
  const loadInstitutions = useCallback(async () => {
    setLoadingInst(true);
    try {
      const data = await mockData.getInstitutionsByType(cadetType);
      setInstitutions(data);
      setNewInstitutionType(cadetType);
    } catch (e) {
      toast({ title: "Error", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoadingInst(false);
    }
  }, [cadetType, toast]);

  /* -------- Load Cadets -------- */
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

  useEffect(() => {
    loadInstitutions();
  }, [loadInstitutions]);

  useEffect(() => {
    loadCadets();
  }, [loadCadets]);

  /* -------- Camps institutions update -------- */
  useEffect(() => {
    if (!selectedCamp) {
      setCampInstitutions([]);
      setSelectedCampInstitution(null);
      setCampCadets([]);
      return;
    }
    // For demo, allow all institutions for all camps; adjust logic as needed
    setCampInstitutions(institutions);
    setSelectedCampInstitution(null);
    setCampCadets([]);
  }, [selectedCamp, institutions]);

  /* -------- Filter cadets for camp & institution -------- */
  useEffect(() => {
    if (!selectedCamp || !selectedCampInstitution) {
      setCampCadets([]);
      return;
    }
    const campName = CAMPS.find((c) => c.id === selectedCamp)?.name ?? "";
    const filtered = cadets.filter(
      (cadet) =>
        cadet.institution_id === selectedCampInstitution &&
        cadet.camp_names.includes(campName)
    );
    setCampCadets(filtered);
  }, [selectedCamp, selectedCampInstitution, cadets]);

  /* -------- Toggle Attendance -------- */
  const toggleCell = (cadetId: string, dayIndex: number) => {
    if (role !== "co" && role !== "ano") {
      toast({ title: "No permission", description: "You cannot edit attendance." });
      return;
    }
    setCadets((prev) =>
      prev.map((c) => {
        if (c.id !== cadetId) return c;
        const days = c.attendance_days.slice();
        days[dayIndex] = !days[dayIndex];
        return {
          ...c,
          attendance_days: days,
          attendance_class: `D+${days.filter(Boolean).length}`,
          is_present: days[DAYS - 1],
        };
      })
    );
  };

  /* -------- Upload Attendance -------- */
  const handleUpload = async () => {
    if (!selectedInstitution) {
      toast({ title: "Select an institution first" });
      return;
    }
    try {
      await mockData.saveAttendance(selectedInstitution, cadets);
      toast({
        title: "Attendance Uploaded",
        description:
          role === "ano"
            ? "Your changes are now saved until you leave this page."
            : "All changes have been saved permanently.",
      });
    } catch (e) {
      toast({ title: "Upload failed", description: (e as Error).message, variant: "destructive" });
    }
  };

  /* -------- Download Attendance CSV -------- */
  const downloadAttendance = () => {
    if (!selectedInstitution) {
      toast({ title: "Select an institution first" });
      return;
    }
    if (cadets.length === 0) {
      toast({ title: "No cadets to download" });
      return;
    }
    const headers = [
      "Name",
      "Regimental Number",
      "Rank",
      "Camps Attended",
      "Camp Names",
      ...DAY_LABELS,
    ];

    const rows = cadets.map((c) => [
      c.name,
      c.regimental_number,
      c.rank || "",
      c.camps_attended?.toString() || "0",
      c.camp_names?.join("; ") || "",
      ...c.attendance_days.map((p) => (p ? "Present" : "Absent")),
    ]);

    const csvContent =
      [headers.join(","), ...rows.map((r) => r.map((f) => `"${f}"`).join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${selectedInst?.name}-attendance.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /* -------- Add Cadet -------- */
  const submitAdd = async () => {
    if (!selectedInstitution) {
      toast({ title: "Select institution" });
      return;
    }
    if (!newCadet.name || !newCadet.regimental_number) {
      toast({ title: "Missing fields" });
      return;
    }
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
      setNewCadet({
        name: "",
        regimental_number: "",
        rank: "",
        camps_attended: 0,
        camp_names: "",
      });
      toast({ title: "Cadet added successfully" });
    } catch (e) {
      toast({ title: "Add failed", description: (e as Error).message, variant: "destructive" });
    }
  };

  /* -------- Edit Cadet -------- */
  const submitEdit = async () => {
    if (!editing) return;
    if (role !== "co") {
      toast({
        title: "Permission denied",
        description: "Only CO can edit cadet details.",
        variant: "destructive",
      });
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

  /* -------- Delete Cadet -------- */
  const handleDelete = async (cadetId: string) => {
    if (role !== "co") {
      toast({ title: "Permission denied", description: "Only CO can delete cadets." });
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

  /* -------- Add Institution -------- */
  const addInstitution = async () => {
    if (!newInstitutionName.trim()) {
      toast({ title: "Enter name" });
      return;
    }
    const newInst: Institution = {
      id: `inst-${Math.random().toString(36).slice(2, 9)}`,
      name: newInstitutionName.trim(),
      type: newInstitutionType,
      created_at: new Date().toISOString(),
    };
    setInstitutions((prev) => [...prev, newInst]);

    if (mockData.institutions && Array.isArray(mockData.institutions)) {
      mockData.institutions.push(newInst);
      if (mockData.saveState) {
        mockData.saveState();
      }
    }

    setAddingInstitution(false);
    setNewInstitutionName("");
    toast({ title: `${newInstitutionType === "sw" ? "College" : "School"} added` });
  };

  /* -------- Delete Institution -------- */
  const deleteInstitution = (instId: string) => {
    if (!confirm("Are you sure you want to delete this?")) return;
    setInstitutions((prev) => prev.filter((i) => i.id !== instId));
    if (mockData.institutions && Array.isArray(mockData.institutions)) {
      const idx = mockData.institutions.findIndex((i) => i.id === instId);
      if (idx !== -1) {
        mockData.institutions.splice(idx, 1);
        if (mockData.saveState) {
          mockData.saveState();
        }
      }
    }
    toast({ title: `${cadetType === "sw" ? "College" : "School"} deleted` });
  };

  /* -------- Charts -------- */
  const buildCharts = () => {
    const present = cadets.filter((c) => c.attendance_days[DAYS - 1] ?? c.is_present).length;
    const absent = cadets.length - present;
    const pie = [
      { name: "Present", value: present, color: "#22c55e" },
      { name: "Absent", value: absent, color: "#ef4444" },
    ];
    const low = cadets.filter((c) => c.attendance_days.filter(Boolean).length < 6).length;
    const medium = cadets.filter(
      (c) =>
        c.attendance_days.filter(Boolean).length >= 6 &&
        c.attendance_days.filter(Boolean).length < 15
    ).length;
    const high = cadets.filter((c) => c.attendance_days.filter(Boolean).length >= 15).length;
    const perf = [
      { name: "Below 20%", value: low, color: "#ef4444" },
      { name: "20-50%", value: medium, color: "#eab308" },
      { name: "Above 50%", value: high, color: "#22c55e" },
    ];
    return { pie, perf };
  };

  const { pie, perf } = buildCharts();
  const selectedInst = institutions.find((i) => i.id === selectedInstitution);

  /* -------- Institution Selection and Add/Delete UI -------- */
  if (!selectedInstitution) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            Select {cadetType === "sw" ? "College" : "School"}
          </h2>
          <div className="flex gap-2">
            <Button onClick={() => setAddingInstitution(true)}>
              + Add {cadetType === "sw" ? "College" : "School"}
            </Button>
          </div>
        </div>

        {addingInstitution && (
          <div className="p-4 border rounded space-y-4 max-w-md">
            <input
              type="text"
              placeholder={cadetType === "sw" ? "College Name" : "School Name"}
              value={newInstitutionName}
              onChange={(e) => setNewInstitutionName(e.target.value)}
              className="w-full border px-2 py-1 rounded"
              required
            />
            <select
              value={newInstitutionType}
              onChange={(e) => setNewInstitutionType(e.target.value as "sw" | "jw")}
              className="w-full border px-2 py-1 rounded"
            >
              <option value="sw">College</option>
              <option value="jw">School</option>
            </select>
            <div className="flex gap-2 justify-end">
              <Button variant="secondary" onClick={() => setAddingInstitution(false)}>
                Cancel
              </Button>
              <Button onClick={addInstitution}>Add</Button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loadingInst ? (
            <div>Loading...</div>
          ) : (
            institutions.map((inst) => (
              <Card
                key={inst.id}
                className="p-6 cursor-pointer hover:shadow flex justify-between items-center"
                onClick={() => setSelectedInstitution(inst.id)}
              >
                <h3 className="text-lg font-semibold">{inst.name}</h3>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteInstitution(inst.id);
                  }}
                >
                  Delete
                </Button>
              </Card>
            ))
          )}
        </div>
      </div>
    );
  }

  /* -------- Main Attendance Render -------- */
  return (
    <div className="space-y-6">
      {/* Attendance Section */}
      <div className="flex items-center justify-between">
        <div>
          <Button variant="outline" onClick={() => setSelectedInstitution(null)}>
            ← Back
          </Button>
          <h2 className="text-2xl font-bold mt-2">{selectedInst?.name}</h2>
        </div>
        <div className="flex gap-2">
          {(role === "co" || role === "ano") && (
            <>
              <Button onClick={() => setAdding(true)} className="gap-2">
                <Plus /> Add Cadet
              </Button>
              <Button onClick={handleUpload} className="gap-2">
                <Upload /> Upload Attendance
              </Button>
              {role === "co" && (
                <Button onClick={downloadAttendance} className="gap-2">
                  Download Attendance
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      <Card className="p-2 overflow-auto max-h-[300px]">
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
                <TableHead key={d} className="text-xs whitespace-nowrap">
                  {d}
                </TableHead>
              ))}
              <TableHead>%</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loadingCadets ? (
              <TableRow>
                <TableCell colSpan={DAYS + 9}>Loading...</TableCell>
              </TableRow>
            ) : (
              cadets.map((c, i) => {
                const presentCount = c.attendance_days.filter(Boolean).length;
                const pct = Math.round((presentCount / DAYS) * 100);
                return (
                  <TableRow key={c.id}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>{c.regimental_number}</TableCell>
                    <TableCell>{c.rank}</TableCell>
                    <TableCell>{c.camps_attended ?? 0}</TableCell>
                    <TableCell>{c.camp_names?.join(", ") ?? "-"}</TableCell>

                    {c.attendance_days.map((present, dayIdx) => (
                      <TableCell key={dayIdx} className="p-1 text-center">
                        <button
                          onClick={() => toggleCell(c.id, dayIdx)}
                          className="px-2 py-1 rounded text-xs"
                        >
                          <span
                            className={`${
                              present ? "bg-green-600" : "bg-red-600"
                            } text-white px-2 rounded`}
                          >
                            {present ? "P" : "A"}
                          </span>
                        </button>
                      </TableCell>
                    ))}

                    <TableCell>{pct}%</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          c.is_present
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {c.is_present ? "P" : "A"}
                      </span>
                    </TableCell>
                    <TableCell>
                      {role === "co" ? (
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditing(c)}
                          >
                            <Edit size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(c.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      ) : (
                        <div className="text-gray-400 text-xs italic">Edit in-session</div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <h3 className="font-semibold mb-2">Present / Absent</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pie} dataKey="value" cx="50%" cy="50%" outerRadius={70} label>
                {pie.map((p, i) => (
                  <Cell key={i} fill={p.color} />
                ))}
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
                {perf.map((p, i) => (
                  <Cell key={i} fill={p.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Camps Section Below Attendance */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Camps</h3>

        <div className="flex gap-4 items-center mb-4 w-full max-w-xl">
          <select
            value={selectedCamp || ""}
            onChange={(e) => setSelectedCamp(e.target.value || null)}
            className="border rounded p-2 flex-grow"
          >
            <option value="">Select Camp</option>
            {CAMPS.map((camp) => (
              <option key={camp.id} value={camp.id}>
                {camp.name}
              </option>
            ))}
          </select>

          {campInstitutions.length > 0 && (
            <select
              value={selectedCampInstitution || ""}
              onChange={(e) => setSelectedCampInstitution(e.target.value || null)}
              className="border rounded p-2 flex-grow"
            >
              <option value="">Select College/School</option>
              {campInstitutions.map((inst) => (
                <option key={inst.id} value={inst.id}>
                  {inst.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {selectedCamp && (
          <img
            src={CAMPS.find((camp) => camp.id === selectedCamp)?.picture_url}
            alt="Camp"
            className="mb-4 max-w-xs rounded shadow"
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {campCadets.length > 0 ? (
            campCadets.map((cadet) => (
              <Card key={cadet.id} className="p-4 flex items-center gap-4">
                <img
                  src={cadet.picture_url || "/images/default-cadet.jpg"}
                  alt={cadet.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">{cadet.name}</h4>
                  <p>Regimental No: {cadet.regimental_number}</p>
                  <p>Rank: {cadet.rank}</p>
                  <p>
                    Camps Attended: {cadet.camps_attended} - {cadet.camp_names.join(", ")}
                  </p>
                </div>
              </Card>
            ))
          ) : (
            <p className="text-gray-500 italic">No cadets found for this camp and institution.</p>
          )}
        </div>
      </div>

      {/* Add Cadet Modal */}
      {adding && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-lg font-bold mb-4">Add Cadet</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitAdd();
              }}
              className="space-y-3"
            >
              <input
                type="text"
                value={newCadet.name}
                onChange={(e) => setNewCadet({ ...newCadet, name: e.target.value })}
                placeholder="Name"
                required
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                value={newCadet.regimental_number}
                onChange={(e) =>
                  setNewCadet({ ...newCadet, regimental_number: e.target.value })
                }
                placeholder="Regimental Number"
                required
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                value={newCadet.rank}
                onChange={(e) => setNewCadet({ ...newCadet, rank: e.target.value })}
                placeholder="Rank"
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                value={newCadet.camps_attended}
                onChange={(e) =>
                  setNewCadet({ ...newCadet, camps_attended: Number(e.target.value) })
                }
                placeholder="Number of Camps Attended"
                className="w-full border p-2 rounded"
                min={0}
              />
              <input
                type="text"
                value={newCadet.camp_names}
                onChange={(e) => setNewCadet({ ...newCadet, camp_names: e.target.value })}
                placeholder="Camp Names (comma separated)"
                className="w-full border p-2 rounded"
              />
              <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={() => setAdding(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Cadet Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-lg font-bold mb-4">Edit Cadet</h3>
            <div className="space-y-2">
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                placeholder="Name"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                value={editing.regimental_number}
                onChange={(e) => setEditing({ ...editing, regimental_number: e.target.value })}
                placeholder="Regimental Number"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                value={editing.rank || ""}
                onChange={(e) => setEditing({ ...editing, rank: e.target.value })}
                placeholder="Rank"
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                value={editing.camps_attended ?? 0}
                onChange={(e) =>
                  setEditing({ ...editing, camps_attended: +e.target.value })
                }
                placeholder="Number of Camps Attended"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                value={editing.camp_names?.join(", ") || ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    camp_names: e.target.value.split(",").map((s) => s.trim()),
                  })
                }
                placeholder="Camp Names (comma separated)"
                className="w-full border p-2 rounded"
              />
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button onClick={() => setEditing(null)} variant="secondary">
                Cancel
              </Button>
              <Button onClick={submitEdit}>Save</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceView;
