import type { CaseFile } from "./cases";

const firstNames = ["Alya", "Bima", "Citra", "Damar", "Elara", "Fajar", "Gita", "Haris", "Intan", "Jovan", "Keira", "Luthfi", "Mira", "Nadia", "Raka", "Satria", "Tara", "Vino"];
const lastNames = ["Adinata", "Baskara", "Cakra", "Dewantara", "Firmansyah", "Gunawan", "Halim", "Iskandar", "Kusuma", "Mahendra", "Nugraha", "Pratama", "Santoso", "Wijaya"];
const sites = ["North Archive", "Harbor Annex", "Research Wing", "Records Vault", "West Operations"];
const pick = <T,>(items: T[], n: number) => items[n % items.length];
function rng(seed: number) { let x = seed >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
function hash(input: string) { let h = 2166136261; for (const c of input) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
function quote(s: string) { return `'${s.replaceAll("'", "''")}'`; }

export function generateCase(seedInput: string | number, difficulty: "EASY" | "MEDIUM" | "HARD" | "EXPERT" = "MEDIUM"): CaseFile {
  const seed = typeof seedInput === "number" ? seedInput >>> 0 : hash(seedInput);
  const random = rng(seed);
  const shuffled = [...firstNames].sort(() => random() - .5);
  const people = shuffled.slice(0, 5).map((first, i) => `${first} ${pick(lastNames, Math.floor(random() * lastNames.length) + i)}`);
  const targetIndex = Math.floor(random() * people.length);
  const target = people[targetIndex];
  const site = pick(sites, Math.floor(random() * sites.length));
  const date = new Date(Date.UTC(2026, Math.floor(random() * 10), 1 + Math.floor(random() * 25)));
  const day = date.toISOString().slice(0, 10);
  const startHour = 20 + Math.floor(random() * 3);
  const suspiciousTime = `${day} ${String(startHour).padStart(2, "0")}:${String(Math.floor(random() * 60)).padStart(2, "0")}:00`;
  const rows = people.map((name, i) => {
    const suspicious = i === targetIndex;
    const ip = `10.${Math.floor(random() * 200) + 20}.${Math.floor(random() * 200) + 10}.${Math.floor(random() * 200) + 10}`;
    return { id: i + 1, name, department: pick(["Archives", "Finance", "Operations", "Security", "Research"], Math.floor(random() * 5)), badge_code: `BDG-${String(4100 + Math.floor(random() * 5000))}`, ip, site: suspicious ? site : pick(sites.filter(x => x !== site), Math.floor(random() * (sites.length - 1))), event_time: suspicious ? suspiciousTime : `${day} ${String(8 + Math.floor(random() * 9)).padStart(2, "0")}:${String(Math.floor(random() * 60)).padStart(2, "0")}:00`, access_status: suspicious ? "GRANTED" : pick(["GRANTED", "DENIED"], Math.floor(random() * 2)), event_type: suspicious ? "VAULT_EXPORT" : pick(["BADGE_SCAN", "DOCUMENT_VIEW", "LOGIN"], Math.floor(random() * 3)) };
  });
  // Keep all decoys from accidentally matching the full target criteria.
  rows.forEach((r, i) => { if (i !== targetIndex && r.event_type === "VAULT_EXPORT") r.event_type = "DOCUMENT_VIEW"; });
  const seedSql = `CREATE TABLE personnel(id INTEGER PRIMARY KEY, name TEXT NOT NULL, department TEXT, badge_code TEXT);\nCREATE TABLE access_events(id INTEGER PRIMARY KEY, personnel_id INTEGER, source_ip TEXT, site TEXT, event_time TEXT, access_status TEXT, event_type TEXT, FOREIGN KEY(personnel_id) REFERENCES personnel(id));\n${rows.map(r => `INSERT INTO personnel VALUES(${r.id},${quote(r.name)},${quote(r.department)},${quote(r.badge_code)});`).join("\n")}\n${rows.map(r => `INSERT INTO access_events VALUES(${r.id},${r.id},${quote(r.ip)},${quote(r.site)},${quote(r.event_time)},${quote(r.access_status)},${quote(r.event_type)});`).join("\n")}`;
  const solution = `SELECT p.name, p.department, p.badge_code, e.source_ip, e.site, e.event_time, e.access_status FROM personnel p JOIN access_events e ON e.personnel_id = p.id WHERE e.event_type = 'VAULT_EXPORT' AND e.access_status = 'GRANTED' AND e.site = ${quote(site)} AND e.event_time >= ${quote(`${day} 20:00:00`)} ORDER BY e.event_time DESC;`;
  const title = ["The Rotating Badge", "Archive After Dark", "The Vault Export", "Access Without Witnesses", "The Midnight Manifest"][Math.floor(random() * 5)];
  const levels = { EASY: "ROOKIE", MEDIUM: "INTERMEDIATE", HARD: "ADVANCED", EXPERT: "EXPERT" } as const;
  const objective = difficulty === "EASY" ? "Find the granted vault export and identify the employee, badge, and source IP." : "Correlate personnel records with access events. Isolate the after-hours granted VAULT_EXPORT at the restricted site and identify the account and source IP.";
  return {
    id: `generated-${seed.toString(16)}-${difficulty.toLowerCase()}`,
    title: `${title} / ${seed.toString(16).toUpperCase()}`,
    subtitle: "A procedurally generated access anomaly",
    difficulty: levels[difficulty],
    briefing: `A restricted ${site} export was recorded after normal operating hours. Several personnel accessed the facility that day. Reconstruct the event from the relational access logs; a badge scan alone is not proof of the export.`,
    objective,
    tables: ["personnel", "access_events"],
    solution,
    suspect: target,
    motive: "Unauthorized restricted-data export",
    timestamp: suspiciousTime,
    hints: ["Inspect access_events and compare event_type, access_status, site, and event_time. Do not assume every badge scan is suspicious.", "Join access_events to personnel using personnel_id. Narrow the search to a granted VAULT_EXPORT at the restricted site after 20:00.", solution],
    seed: seedSql,
  };
}

export function dailySeed(date = new Date()) { return `casefile-daily-${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`; }
