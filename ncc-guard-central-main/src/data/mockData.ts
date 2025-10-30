// src/data/mockData.ts
// Mock dataset with full offline CRUD and per-day attendance (30 days).
// Persists to localStorage. Exports default object and named helpers.

export type Cadet = {
  id: string;
  institution_id: string;
  name: string;
  regimental_number: string;
  rank?: string;
  camps_attended?: number;
  camp_names?: string[];
  attendance_class?: string; // D+N (percentage-like)
  attendance_days: boolean[]; // 30 days
  is_present?: boolean;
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
const LS_KEY = "ncc_mock_v2";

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

/* ---------- Base Cadets (from your SQL) ---------- */
/* We'll include the cadets you gave explicitly and then generate extras to reach 40 total. */
const baseCadetsPartial: Omit<Cadet, "id" | "attendance_days" | "created_at" | "updated_at">[] = [
  // SRIT (5)
  {
    institution_id: "inst-srit",
    name: "Cadet Priya Sharma",
    regimental_number: "AP/06/SW/001",
    rank: "Sergeant",
    camps_attended: 4,
    camp_names: ["RDC 2024", "ATC 2024", "ALC 2024", "AAC 2024"],
    attendance_class: "D+25",
    is_present: true,
  },
  {
    institution_id: "inst-srit",
    name: "Cadet Anjali Reddy",
    regimental_number: "AP/06/SW/002",
    rank: "Corporal",
    camps_attended: 3,
    camp_names: ["RDC 2024", "CATC 2024", "ATC 2024"],
    attendance_class: "D+20",
    is_present: true,
  },
  {
    institution_id: "inst-srit",
    name: "Cadet Divya Kumar",
    regimental_number: "AP/06/SW/003",
    rank: "Lance Corporal",
    camps_attended: 2,
    camp_names: ["ATC 2024", "CATC 2024"],
    attendance_class: "D+15",
    is_present: false,
  },
  {
    institution_id: "inst-srit",
    name: "Cadet Sneha Patel",
    regimental_number: "AP/06/SW/004",
    rank: "Cadet",
    camps_attended: 5,
    camp_names: ["RDC 2024", "AITSC 2024", "ATC 2024", "AAC 2024", "MC 2024"],
    attendance_class: "D+28",
    is_present: true,
  },
  {
    institution_id: "inst-srit",
    name: "Cadet Lakshmi Naidu",
    regimental_number: "AP/06/SW/005",
    rank: "Cadet",
    camps_attended: 1,
    camp_names: ["ATC 2024"],
    attendance_class: "D+8",
    is_present: false,
  },

  // JNTUA (5)
  {
    institution_id: "inst-jntua",
    name: "Cadet Kavya Reddy",
    regimental_number: "AP/06/SW/006",
    rank: "Sergeant",
    camps_attended: 6,
    camp_names: ["RDC 2024", "AITSC 2024", "ALC 2024", "AAC 2024", "MC 2024", "CATC 2024"],
    attendance_class: "D+30",
    is_present: true,
  },
  {
    institution_id: "inst-jntua",
    name: "Cadet Meera Singh",
    regimental_number: "AP/06/SW/007",
    rank: "Corporal",
    camps_attended: 3,
    camp_names: ["RDC 2024", "ATC 2024", "AAC 2024"],
    attendance_class: "D+22",
    is_present: true,
  },
  {
    institution_id: "inst-jntua",
    name: "Cadet Neha Agarwal",
    regimental_number: "AP/06/SW/008",
    rank: "Lance Corporal",
    camps_attended: 2,
    camp_names: ["CATC 2024", "ATC 2024"],
    attendance_class: "D+12",
    is_present: true,
  },
  {
    institution_id: "inst-jntua",
    name: "Cadet Pooja Verma",
    regimental_number: "AP/06/SW/009",
    rank: "Cadet",
    camps_attended: 4,
    camp_names: ["RDC 2024", "ATC 2024", "ALC 2024", "CATC 2024"],
    attendance_class: "D+24",
    is_present: true,
  },
  {
    institution_id: "inst-jntua",
    name: "Cadet Riya Joshi",
    regimental_number: "AP/06/SW/010",
    rank: "Cadet",
    camps_attended: 1,
    camp_names: ["ATC 2024"],
    attendance_class: "D+5",
    is_present: false,
  },

  // PVKK (5)
  {
    institution_id: "inst-pvkk",
    name: "Cadet Shalini Gupta",
    regimental_number: "AP/06/SW/011",
    rank: "Sergeant",
    camps_attended: 5,
    camp_names: ["RDC 2024", "AITSC 2024", "ALC 2024", "AAC 2024", "ATC 2024"],
    attendance_class: "D+27",
    is_present: true,
  },
  {
    institution_id: "inst-pvkk",
    name: "Cadet Tanvi Mehta",
    regimental_number: "AP/06/SW/012",
    rank: "Corporal",
    camps_attended: 3,
    camp_names: ["RDC 2024", "ATC 2024", "CATC 2024"],
    attendance_class: "D+18",
    is_present: true,
  },
  {
    institution_id: "inst-pvkk",
    name: "Cadet Uma Desai",
    regimental_number: "AP/06/SW/013",
    rank: "Lance Corporal",
    camps_attended: 2,
    camp_names: ["ATC 2024", "AAC 2024"],
    attendance_class: "D+10",
    is_present: false,
  },
  {
    institution_id: "inst-pvkk",
    name: "Cadet Vani Krishna",
    regimental_number: "AP/06/SW/014",
    rank: "Cadet",
    camps_attended: 4,
    camp_names: ["RDC 2024", "ATC 2024", "ALC 2024", "CATC 2024"],
    attendance_class: "D+23",
    is_present: true,
  },
  {
    institution_id: "inst-pvkk",
    name: "Cadet Yashika Rao",
    regimental_number: "AP/06/SW/015",
    rank: "Cadet",
    camps_attended: 1,
    camp_names: ["ATC 2024"],
    attendance_class: "D+7",
    is_present: false,
  },

  // KSN (5)
  {
    institution_id: "inst-ksn",
    name: "Cadet Zoya Khan",
    regimental_number: "AP/06/SW/016",
    rank: "Sergeant",
    camps_attended: 5,
    camp_names: ["RDC 2024", "AITSC 2024", "ALC 2024", "AAC 2024", "MC 2024"],
    attendance_class: "D+29",
    is_present: true,
  },
  {
    institution_id: "inst-ksn",
    name: "Cadet Aarti Nair",
    regimental_number: "AP/06/SW/017",
    rank: "Corporal",
    camps_attended: 3,
    camp_names: ["RDC 2024", "ATC 2024", "CATC 2024"],
    attendance_class: "D+21",
    is_present: true,
  },
  {
    institution_id: "inst-ksn",
    name: "Cadet Bhavna Iyer",
    regimental_number: "AP/06/SW/018",
    rank: "Lance Corporal",
    camps_attended: 2,
    camp_names: ["ATC 2024", "CATC 2024"],
    attendance_class: "D+14",
    is_present: true,
  },
  {
    institution_id: "inst-ksn",
    name: "Cadet Chitra Pillai",
    regimental_number: "AP/06/SW/019",
    rank: "Cadet",
    camps_attended: 4,
    camp_names: ["RDC 2024", "ATC 2024", "ALC 2024", "AAC 2024"],
    attendance_class: "D+25",
    is_present: true,
  },
  {
    institution_id: "inst-ksn",
    name: "Cadet Diya Menon",
    regimental_number: "AP/06/SW/020",
    rank: "Cadet",
    camps_attended: 1,
    camp_names: ["ATC 2024"],
    attendance_class: "D+6",
    is_present: false,
  },

  // Arts (5)
  {
    institution_id: "inst-arts",
    name: "Cadet Esha Bhat",
    regimental_number: "AP/06/SW/021",
    rank: "Sergeant",
    camps_attended: 6,
    camp_names: ["RDC 2024", "AITSC 2024", "ALC 2024", "AAC 2024", "MC 2024", "CATC 2024"],
    attendance_class: "D+30",
    is_present: true,
  },
  {
    institution_id: "inst-arts",
    name: "Cadet Fatima Begum",
    regimental_number: "AP/06/SW/022",
    rank: "Corporal",
    camps_attended: 3,
    camp_names: ["RDC 2024", "ATC 2024", "AAC 2024"],
    attendance_class: "D+19",
    is_present: true,
  },
  {
    institution_id: "inst-arts",
    name: "Cadet Geetha Rao",
    regimental_number: "AP/06/SW/023",
    rank: "Lance Corporal",
    camps_attended: 2,
    camp_names: ["ATC 2024", "CATC 2024"],
    attendance_class: "D+11",
    is_present: false,
  },
  {
    institution_id: "inst-arts",
    name: "Cadet Harini Reddy",
    regimental_number: "AP/06/SW/024",
    rank: "Cadet",
    camps_attended: 4,
    camp_names: ["RDC 2024", "ATC 2024", "ALC 2024", "CATC 2024"],
    attendance_class: "D+26",
    is_present: true,
  },
  {
    institution_id: "inst-arts",
    name: "Cadet Ishita Sharma",
    regimental_number: "AP/06/SW/025",
    rank: "Cadet",
    camps_attended: 1,
    camp_names: ["ATC 2024"],
    attendance_class: "D+9",
    is_present: false,
  },

  // Sri Vani (5)
  {
    institution_id: "inst-srivani",
    name: "Cadet Jhanvi Malhotra",
    regimental_number: "AP/06/JW/001",
    rank: "Junior Under Officer",
    camps_attended: 3,
    camp_names: ["RDC 2024", "ATC 2024", "CATC 2024"],
    attendance_class: "D+22",
    is_present: true,
  },
  {
    institution_id: "inst-srivani",
    name: "Cadet Khushi Kapoor",
    regimental_number: "AP/06/JW/002",
    rank: "Sergeant",
    camps_attended: 2,
    camp_names: ["ATC 2024", "CATC 2024"],
    attendance_class: "D+16",
    is_present: true,
  },
  {
    institution_id: "inst-srivani",
    name: "Cadet Lavanya Reddy",
    regimental_number: "AP/06/JW/003",
    rank: "Corporal",
    camps_attended: 2,
    camp_names: ["RDC 2024", "ATC 2024"],
    attendance_class: "D+13",
    is_present: false,
  },
  {
    institution_id: "inst-srivani",
    name: "Cadet Mira Patel",
    regimental_number: "AP/06/JW/004",
    rank: "Lance Corporal",
    camps_attended: 3,
    camp_names: ["RDC 2024", "ATC 2024", "CATC 2024"],
    attendance_class: "D+20",
    is_present: true,
  },
  {
    institution_id: "inst-srivani",
    name: "Cadet Nandini Singh",
    regimental_number: "AP/06/JW/005",
    rank: "Cadet",
    camps_attended: 1,
    camp_names: ["ATC 2024"],
    attendance_class: "D+8",
    is_present: false,
  },

  // ZPH (5)
  {
    institution_id: "inst-zph",
    name: "Cadet Ojaswi Kumar",
    regimental_number: "AP/06/JW/006",
    rank: "Junior Under Officer",
    camps_attended: 4,
    camp_names: ["RDC 2024", "ATC 2024", "ALC 2024", "CATC 2024"],
    attendance_class: "D+24",
    is_present: true,
  },
  {
    institution_id: "inst-zph",
    name: "Cadet Prisha Agarwal",
    regimental_number: "AP/06/JW/007",
    rank: "Sergeant",
    camps_attended: 2,
    camp_names: ["ATC 2024", "AAC 2024"],
    attendance_class: "D+15",
    is_present: true,
  },
  {
    institution_id: "inst-zph",
    name: "Cadet Rani Verma",
    regimental_number: "AP/06/JW/008",
    rank: "Corporal",
    camps_attended: 2,
    camp_names: ["CATC 2024", "ATC 2024"],
    attendance_class: "D+12",
    is_present: true,
  },
  {
    institution_id: "inst-zph",
    name: "Cadet Sahana Gupta",
    regimental_number: "AP/06/JW/009",
    rank: "Lance Corporal",
    camps_attended: 3,
    camp_names: ["RDC 2024", "ATC 2024", "CATC 2024"],
    attendance_class: "D+21",
    is_present: true,
  },
  {
    institution_id: "inst-zph",
    name: "Cadet Tanya Mehta",
    regimental_number: "AP/06/JW/010",
    rank: "Cadet",
    camps_attended: 1,
    camp_names: ["ATC 2024"],
    attendance_class: "D+7",
    is_present: false,
  },
];

/* ---------- Expand to 40 cadets if needed ---------- */
function makeId(prefix = "") {
  return prefix + Math.random().toString(36).slice(2, 9);
}
const baseCount = baseCadetsPartial.length; // currently 35 in above list
const needed = Math.max(0, 40 - baseCount);

const generatedExtras: Cadet[] = [];
// Round-robin fill across institutions to create extras
const instIds = institutions.map((i) => i.id);
for (let i = 0; i < needed; i++) {
  const inst = instIds[i % instIds.length];
  const id = makeId("cadet-");
  generatedExtras.push({
    id,
    institution_id: inst,
    name: `New Cadet ${i + 1}`,
    regimental_number: `AP/06/GEN/${100 + i}`,
    rank: "Cadet",
    camps_attended: 0,
    camp_names: [],
    attendance_class: "D+0",
    attendance_days: Array(DAYS).fill(false),
    is_present: false,
    created_at: now(),
    updated_at: now(),
  });
}

/* ---------- Build final cadets array ---------- */
export const cadets: Cadet[] = baseCadetsPartial.map((c) => ({
  id: makeId("cad-"),
  ...c,
  attendance_days: Array(DAYS).fill(false), // per your request: start all days false
  created_at: now(),
  updated_at: now(),
})).concat(generatedExtras);

/* ---------- Users ---------- */
export const users: UserRole[] = [
  { id: "user-co", email: "co@ncc.com", role: "co", password: "1234", name: "CO (Admin)" },
  { id: "user-gci", email: "gci@ncc.com", role: "gci", password: "1234", name: "GCI" },
  { id: "user-ano", email: "ano@ncc.com", role: "ano", password: "1234", name: "ANO" },
  { id: "user-cto", email: "cto@ncc.com", role: "cto", password: "1234", name: "CTO" },
];

/* ---------- Persistence helpers ---------- */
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
    if (parsed && parsed.cadets) {
      // replace cadets array contents
      // keep the exported reference but mutate in place
      cadets.splice(0, cadets.length, ...parsed.cadets);
    }
  } catch (e) {
    console.warn("Failed to load mock data", e);
  }
}
loadState();

/* ---------- Utility & async-sim ---------- */
const sleep = <T,>(v: T, ms = 120) => new Promise<T>((res) => setTimeout(() => res(v), ms));

export async function getAllInstitutions() {
  return sleep(institutions.slice());
}

export async function getInstitutionsByType(type: "sw" | "jw") {
  return sleep(institutions.filter((i) => i.type === type));
}

export async function getCadetsByInstitution(institutionId: string) {
  return sleep(cadets.filter((c) => c.institution_id === institutionId).map((c) => ({ ...c })));
}

/* ---------- CRUD ---------- */

export async function addCadet(partial: Partial<Cadet>) {
  const newCadet: Cadet = {
    id: makeId("cad-"),
    institution_id: partial.institution_id || institutions[0].id,
    name: partial.name || "New Cadet",
    regimental_number: partial.regimental_number || `AP/06/NEW/${Math.floor(Math.random() * 1000)}`,
    rank: partial.rank || "Cadet",
    camps_attended: partial.camps_attended ?? 0,
    camp_names: partial.camp_names ?? [],
    attendance_class: partial.attendance_class ?? "D+0",
    attendance_days: partial.attendance_days ?? Array(DAYS).fill(false),
    is_present: partial.is_present ?? false,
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
  const updated: Cadet = {
    ...cadets[idx],
    ...patch,
    updated_at: now(),
  };
  // If attendance_days changed, ensure length
  if (patch.attendance_days) {
    updated.attendance_days = (patch.attendance_days as boolean[]).slice(0, DAYS);
    updated.attendance_class = `D+${updated.attendance_days.filter(Boolean).length}`;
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
  cadets[idx].is_present = cadets[idx].attendance_days[DAYS - 1] ?? cadets[idx].is_present;
  cadets[idx].updated_at = now();
  saveState();
  return sleep({ ...cadets[idx] });
}

/* ---------- Auth helpers ---------- */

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

/* ---------- Default export ---------- */
const defaultExport = {
  institutions,
  cadets,
  users,
  getAllInstitutions,
  getInstitutionsByType,
  getCadetsByInstitution,
  addCadet,
  editCadet,
  deleteCadet,
  updateCadetAttendance,
  getUserByEmail,
  checkPassword,
  getAggregatedStats,
};

export default defaultExport;
