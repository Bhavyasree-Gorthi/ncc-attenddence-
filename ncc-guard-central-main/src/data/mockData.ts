// src/data/mockData.ts
// Mock dataset with full offline CRUD and per-day attendance (30 days).
// Persists to localStorage. Used for CO/ANO dashboards with Upload functionality.

export type Cadet = {
  id: string;
  institution_id: string;
  name: string;
  regimental_number: string;
  rank?: string;
  camps_attended?: number;
  camp_names?: string[];
  attendance_class?: string;
  attendance_days: boolean[];
  is_present?: boolean;
  picture_url?: string;
  created_at?: string;
  updated_at?: string;
};

export type Institution = {
  id: string;
  name: string;
  type: "sw" | "jw";
  created_at?: string;
};

export type UserRole = {
  id: string;
  email: string;
  role: "co" | "gci" | "ano" | "cto";
  password: string;
  name?: string;
};

const now = () => new Date().toISOString();
const DAYS = 30;
const LS_KEY = "ncc_mock_v3";

/* ---------- Institutions ---------- */
export const institutions: Institution[] = [
  { id: "inst-srit", name: "SRIT College", type: "sw", created_at: now() },
  { id: "inst-jntua", name: "JNTUA College", type: "sw", created_at: now() },
  { id: "inst-pvkk", name: "PVKK College", type: "sw", created_at: now() },
  { id: "inst-ksn", name: "KSN Degree College", type: "sw", created_at: now() },
  { id: "inst-arts", name: "Arts College", type: "sw", created_at: now() },
  { id: "inst-srivani", name: "Sri Vani High School", type: "jw", created_at: now() },
  { id: "inst-zph", name: "ZPH School", type: "jw", created_at: now() },
];

/* ---------- Helper Functions ---------- */
function makeId(prefix = "") {
  return prefix + Math.random().toString(36).slice(2, 9);
}

function randomAttendance(): boolean[] {
  return Array.from({ length: DAYS }, () => Math.random() > 0.3);
}

/* ---------- Initial Cadet Dataset ---------- */
export const cadets: Cadet[] = [];

for (let i = 0; i < 40; i++) {
  const inst = institutions[i % institutions.length];
  const presentDays = randomAttendance();
  cadets.push({
    id: makeId("cad-"),
    institution_id: inst.id,
    name: `Cadet ${inst.name.split(" ")[0]} ${i + 1}`,
    regimental_number: `AP/06/${inst.type.toUpperCase()}/${(i + 1)
      .toString()
      .padStart(3, "0")}`,
    rank: ["Cadet", "Corporal", "Sergeant", "Lance Corporal"][i % 4],
    camps_attended: Math.floor(Math.random() * 5),
    camp_names: ["RDC", "ATC", "CATC", "ALC", "AAC"]
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.floor(Math.random() * 3) + 1),
    attendance_days: presentDays,
    attendance_class: `D+${presentDays.filter(Boolean).length}`,
    is_present: presentDays[DAYS - 1],
    created_at: now(),
    updated_at: now(),
  });
}

/* ---------- Users ---------- */
export const users: UserRole[] = [
  { id: "user-co", email: "co@ncc.com", role: "co", password: "1234", name: "CO (Admin)" },
  { id: "user-gci", email: "gci@ncc.com", role: "gci", password: "1234", name: "GCI" },
  { id: "user-ano", email: "ano@ncc.com", role: "ano", password: "1234", name: "ANO" },
  { id: "user-cto", email: "cto@ncc.com", role: "cto", password: "1234", name: "CTO" },
];

/* ---------- Persistence ---------- */
function saveState() {
  try {
    const payload = { institutions, cadets, users };
    localStorage.setItem(LS_KEY, JSON.stringify(payload));
  } catch (e) {
    console.warn("Failed to save mock data", e);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed?.cadets) {
      cadets.splice(0, cadets.length, ...parsed.cadets);
    }
  } catch (e) {
    console.warn("Failed to load mock data", e);
  }
}
loadState();

/* ---------- Utils ---------- */
const sleep = <T,>(v: T, ms = 100) => new Promise<T>((res) => setTimeout(() => res(v), ms));

/* ---------- Institution API ---------- */
export async function getAllInstitutions() {
  return sleep([...institutions]);
}

export async function getInstitutionsByType(type: "sw" | "jw") {
  return sleep(institutions.filter((i) => i.type === type));
}

/* ---------- Cadet API ---------- */
export async function getCadetsByInstitution(institutionId: string) {
  return sleep(cadets.filter((c) => c.institution_id === institutionId).map((c) => ({ ...c })));
}

export async function addCadet(partial: Partial<Cadet>) {
  const newCadet: Cadet = {
    id: makeId("cad-"),
    institution_id: partial.institution_id!,
    name: partial.name || "New Cadet",
    regimental_number:
      partial.regimental_number || `AP/06/NEW/${Math.floor(Math.random() * 1000)}`,
    rank: partial.rank || "Cadet",
    camps_attended: partial.camps_attended ?? 0,
    camp_names: partial.camp_names ?? [],
    attendance_days: partial.attendance_days ?? Array(DAYS).fill(false),
    attendance_class: partial.attendance_class ?? "D+0",
    is_present: false,
    created_at: now(),
    updated_at: now(),
  };
  cadets.unshift(newCadet);
  saveState();
  return sleep({ ...newCadet });
}

export async function editCadet(cadetId: string, patch: Partial<Cadet>) {
  const idx = cadets.findIndex((c) => c.id === cadetId);
  if (idx === -1) throw new Error("Cadet not found");
  const updated = {
    ...cadets[idx],
    ...patch,
    updated_at: now(),
  };
  if (patch.attendance_days) {
    updated.attendance_class = `D+${patch.attendance_days.filter(Boolean).length}`;
  }
  cadets[idx] = updated;
  saveState();
  return sleep({ ...updated });
}

export async function deleteCadet(cadetId: string) {
  const idx = cadets.findIndex((c) => c.id === cadetId);
  if (idx === -1) throw new Error("Cadet not found");
  const removed = cadets.splice(idx, 1)[0];
  saveState();
  return sleep(removed);
}

export async function updateCadetAttendance(cadetId: string, attendance_days: boolean[]) {
  const idx = cadets.findIndex((c) => c.id === cadetId);
  if (idx === -1) throw new Error("Cadet not found");
  cadets[idx].attendance_days = attendance_days.slice(0, DAYS);
  cadets[idx].attendance_class = `D+${cadets[idx].attendance_days.filter(Boolean).length}`;
  cadets[idx].is_present = cadets[idx].attendance_days[DAYS - 1];
  cadets[idx].updated_at = now();
  saveState();
  return sleep({ ...cadets[idx] });
}

/* ---------- Save Attendance for Institution ---------- */
export async function saveAttendance(institutionId: string, updatedCadets: Cadet[]) {
  const ids = updatedCadets.map((c) => c.id);
  for (let i = 0; i < cadets.length; i++) {
    if (cadets[i].institution_id === institutionId && ids.includes(cadets[i].id)) {
      const newC = updatedCadets.find((c) => c.id === cadets[i].id)!;
      cadets[i] = {
        ...cadets[i],
        attendance_days: [...newC.attendance_days],
        attendance_class: `D+${newC.attendance_days.filter(Boolean).length}`,
        is_present: newC.attendance_days[DAYS - 1],
        updated_at: now(),
      };
    }
  }
  saveState();
  return sleep(true);
}

/* ---------- Auth ---------- */
export async function getUserByEmail(email: string) {
  const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase()) || null;
  return sleep(u);
}

export async function checkPassword(email: string, password: string) {
  const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase());
  if (!u) return sleep(null);
  return sleep(u.password === password ? u : null);
}

/* ---------- Aggregates ---------- */
export async function getAggregatedStats(cadetType: "sw" | "jw") {
  const insts = institutions.filter((i) => i.type === cadetType);
  const instIds = insts.map((i) => i.id);
  const filtered = cadets.filter((c) => instIds.includes(c.institution_id));
  const total = filtered.length;
  const presentToday = filtered.filter((c) => c.attendance_days[DAYS - 1] ?? c.is_present).length;
  return {
    totalCadets: total,
    presentToday,
    absentToday: total - presentToday,
    cadets: filtered.map((c) => ({ ...c })),
    institutions: insts.map((i) => ({ ...i })),
  };
}

/* ---------- Default Export ---------- */
export default {
  institutions,
  cadets,
  users,
  saveState,
  getAllInstitutions,
  getInstitutionsByType,
  getCadetsByInstitution,
  addCadet,
  editCadet,
  deleteCadet,
  updateCadetAttendance,
  saveAttendance, // ✅ newly added
  getUserByEmail,
  checkPassword,
  getAggregatedStats,
};
