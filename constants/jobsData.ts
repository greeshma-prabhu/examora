export interface Job {
  id: number;
  org: string;
  title: string;
  posts: string | null;
  deadline?: string | null;
  eligible?: boolean;
  category?: string | null;
  source?: string | null;
  source_url?: string | null;
  start_date?: string | null;
  last_date?: string | null;
}

export const allJobs: Job[] = [
  // SSC
  { id: 1, org: "Staff Selection Commission", title: "SSC CGL 2025 — Group B & C", posts: "17,727", deadline: "Apr 21", eligible: true, category: "SSC" },
  { id: 2, org: "Staff Selection Commission", title: "SSC CHSL 2025 — LDC & DEO", posts: "3,712", deadline: "Apr 30", eligible: true, category: "SSC" },
  { id: 3, org: "Staff Selection Commission", title: "SSC MTS 2025 — Multi Tasking Staff", posts: "9,583", deadline: "May 10", eligible: true, category: "SSC" },
  { id: 4, org: "Staff Selection Commission", title: "SSC GD Constable 2025", posts: "26,146", deadline: "May 20", eligible: false, category: "SSC" },
  { id: 5, org: "Staff Selection Commission", title: "SSC CPO 2025 — SI & ASI", posts: "4,187", deadline: "Jun 1", eligible: true, category: "SSC" },

  // Banking
  { id: 6, org: "State Bank of India", title: "SBI Clerk Prelims 2025", posts: "13,735", deadline: "Apr 28", eligible: true, category: "Banking" },
  { id: 7, org: "State Bank of India", title: "SBI PO 2025", posts: "600", deadline: "May 5", eligible: true, category: "Banking" },
  { id: 8, org: "IBPS", title: "IBPS PO 2025", posts: "3,517", deadline: "Apr 28", eligible: true, category: "Banking" },
  { id: 9, org: "IBPS", title: "IBPS Clerk 2025", posts: "6,128", deadline: "May 12", eligible: true, category: "Banking" },
  { id: 10, org: "IBPS", title: "IBPS RRB PO 2025", posts: "9,995", deadline: "May 25", eligible: true, category: "Banking" },

  // UPSC
  { id: 14, org: "Union Public Service Commission", title: "UPSC Civil Services 2025", posts: "1,105", deadline: "May 21", eligible: false, category: "UPSC" },
  { id: 15, org: "Union Public Service Commission", title: "UPSC CDS 2025 — I", posts: "457", deadline: "May 5", eligible: true, category: "UPSC" },
  { id: 16, org: "Union Public Service Commission", title: "UPSC NDA 2025 — II", posts: "404", deadline: "Jun 3", eligible: false, category: "UPSC" },

  // Railways
  { id: 19, org: "Railway Recruitment Board", title: "RRB NTPC 2025 — Graduate Posts", posts: "11,558", deadline: "May 10", eligible: true, category: "Railways" },
  { id: 20, org: "Railway Recruitment Board", title: "RRB ALP 2025 — Loco Pilot", posts: "5,696", deadline: "May 18", eligible: true, category: "Railways" },
  { id: 21, org: "Railway Recruitment Board", title: "RRB Group D 2025", posts: "32,438", deadline: "Jun 5", eligible: true, category: "Railways" },

  // Defence
  { id: 24, org: "Indian Army", title: "Army Agniveer 2025", posts: "40,000", deadline: "May 5", eligible: true, category: "Defence" },
  { id: 25, org: "Indian Navy", title: "Navy Agniveer SSR 2025", posts: "2,800", deadline: "May 8", eligible: true, category: "Defence" },
  { id: 26, org: "Indian Air Force", title: "IAF Agniveer Vayu 2025", posts: "3,500", deadline: "May 15", eligible: true, category: "Defence" },

  // State PSC
  { id: 29, org: "Karnataka PSC", title: "KPSC Group A & B 2025", posts: "1,243", deadline: "May 3", eligible: true, category: "State PSC" },
  { id: 30, org: "Maharashtra PSC", title: "MPSC Rajyaseva 2025", posts: "806", deadline: "May 12", eligible: true, category: "State PSC" },
  { id: 31, org: "Tamil Nadu PSC", title: "TNPSC Group 2 2025", posts: "2,189", deadline: "May 19", eligible: true, category: "State PSC" },

  // Teaching
  { id: 36, org: "NVS", title: "Navodaya Vidyalaya TGT 2025", posts: "1,377", deadline: "May 6", eligible: true, category: "Teaching" },
  { id: 37, org: "KVS", title: "Kendriya Vidyalaya PGT 2025", posts: "3,000", deadline: "May 14", eligible: false, category: "Teaching" },
  { id: 38, org: "NTA", title: "UGC NET June 2025", posts: "Qualifying", deadline: "May 20", eligible: true, category: "Teaching" },

  // Police
  { id: 40, org: "CRPF", title: "CRPF Constable Technical 2025", posts: "9,212", deadline: "May 9", eligible: true, category: "Police" },
  { id: 41, org: "BSF", title: "BSF Head Constable 2025", posts: "1,526", deadline: "May 16", eligible: true, category: "Police" },
  { id: 42, org: "CISF", title: "CISF Constable Fire 2025", posts: "1,130", deadline: "May 23", eligible: true, category: "Police" },

  // PSU
  { id: 44, org: "BHEL", title: "BHEL Apprentice 2025", posts: "1,000", deadline: "May 7", eligible: true, category: "PSU" },
  { id: 45, org: "ONGC", title: "ONGC Junior Assistant 2025", posts: "988", deadline: "May 17", eligible: true, category: "PSU" },
  { id: 46, org: "NTPC", title: "NTPC Apprentice 2025", posts: "939", deadline: "May 26", eligible: true, category: "PSU" },

  // Post Office
  { id: 49, org: "India Post", title: "India Post GDS 2025", posts: "44,228", deadline: "May 30", eligible: true, category: "Post Office" },
  { id: 50, org: "India Post", title: "India Post Postman 2025", posts: "2,357", deadline: "Jun 16", eligible: true, category: "Post Office" },
];
