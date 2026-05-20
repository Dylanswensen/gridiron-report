import { useState, useEffect } from "react";

// ─── SUPABASE CONFIG ──────────────────────────────────────────────────────────
const SUPABASE_URL = "https://ebdfqhehtvsvuacvxyjl.supabase.co";
const SUPABASE_KEY = "sb_publishable_1KYi-fcZvGmXQYBqLHjemw_SH_87TUZ";

const sb = async (path, method = "GET", body = null) => {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": method === "POST" ? "return=representation" : method === "PATCH" ? "return=representation" : "",
    },
    body: body ? JSON.stringify(body) : null,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
};

// ─── ADMIN PASSWORD ───────────────────────────────────────────────────────────
const ADMIN_PASSWORD = "gridiron2026";

// ─── TEAMS ────────────────────────────────────────────────────────────────────
const TEAMS = [
  "Arizona Cardinals","Atlanta Falcons","Baltimore Ravens","Buffalo Bills",
  "Carolina Panthers","Chicago Bears","Cincinnati Bengals","Cleveland Browns",
  "Dallas Cowboys","Denver Broncos","Detroit Lions","Green Bay Packers",
  "Houston Texans","Indianapolis Colts","Jacksonville Jaguars","Kansas City Chiefs",
  "Las Vegas Raiders","Los Angeles Chargers","Los Angeles Rams","Miami Dolphins",
  "Minnesota Vikings","New England Patriots","New Orleans Saints","New York Giants",
  "New York Jets","Philadelphia Eagles","Pittsburgh Steelers","San Francisco 49ers",
  "Seattle Seahawks","Tampa Bay Buccaneers","Tennessee Titans","Washington Commanders"
];

const TIER_LABELS = {
  "S": { label: "Tier S — Elite / Franchise Cornerstones", color: "#ff4444" },
  "1": { label: "Tier 1 — First Round Locks", color: "#ff8c00" },
  "2": { label: "Tier 2 — Day 1 / Early Day 2", color: "#c9a84c" },
  "3": { label: "Tier 3 — Mid Round Value", color: "#4caf7d" },
  "4": { label: "Tier 4 — Late Round / UDFA", color: "#5a8fc9" },
};

const INITIAL_PROSPECTS = [
  { rank: 1,  name: "Cam Ward",            school: "Miami",          pos: "QB",    grade: 95, tier: "S", writeup: "" },
  { rank: 2,  name: "Travis Hunter",        school: "Colorado",       pos: "CB/WR", grade: 93, tier: "S", writeup: "" },
  { rank: 3,  name: "Abdul Carter",         school: "Penn State",     pos: "EDGE",  grade: 92, tier: "S", writeup: "" },
  { rank: 4,  name: "Mason Graham",         school: "Michigan",       pos: "DT",    grade: 91, tier: "S", writeup: "" },
  { rank: 5,  name: "Will Johnson",         school: "Michigan",       pos: "CB",    grade: 90, tier: "1", writeup: "" },
  { rank: 6,  name: "Tetairoa McMillan",    school: "Arizona",        pos: "WR",    grade: 89, tier: "1", writeup: "" },
  { rank: 7,  name: "Kelvin Banks Jr.",     school: "Texas",          pos: "OT",    grade: 88, tier: "1", writeup: "" },
  { rank: 8,  name: "Jalon Walker",         school: "Georgia",        pos: "LB",    grade: 87, tier: "1", writeup: "" },
  { rank: 9,  name: "Mykel Williams",       school: "Georgia",        pos: "EDGE",  grade: 86, tier: "1", writeup: "" },
  { rank: 10, name: "Shemar Stewart",       school: "Texas A&M",      pos: "EDGE",  grade: 85, tier: "1", writeup: "" },
  { rank: 11, name: "Malaki Starks",        school: "Georgia",        pos: "S",     grade: 84, tier: "1", writeup: "" },
  { rank: 12, name: "Walter Nolen",         school: "Ole Miss",       pos: "DT",    grade: 83, tier: "1", writeup: "" },
  { rank: 13, name: "Demetrius Knight Jr.", school: "South Carolina", pos: "LB",    grade: 82, tier: "1", writeup: "" },
  { rank: 14, name: "Elic Ayomanor",        school: "Stanford",       pos: "WR",    grade: 81, tier: "1", writeup: "" },
  { rank: 15, name: "Tyler Warren",         school: "Penn State",     pos: "TE",    grade: 80, tier: "1", writeup: "" },
  { rank: 16, name: "Maxwell Hairston",     school: "Kentucky",       pos: "CB",    grade: 79, tier: "2", writeup: "" },
  { rank: 17, name: "Jihaad Campbell",      school: "Alabama",        pos: "LB",    grade: 78, tier: "2", writeup: "" },
  { rank: 18, name: "Luther Burden III",    school: "Missouri",       pos: "WR",    grade: 77, tier: "2", writeup: "" },
  { rank: 19, name: "Armand Membou",        school: "Missouri",       pos: "OT",    grade: 76, tier: "2", writeup: "" },
  { rank: 20, name: "Donovan Ezeiruaku",    school: "Boston College", pos: "EDGE",  grade: 75, tier: "2", writeup: "" },
  { rank: 21, name: "Nick Emmanwori",       school: "South Carolina", pos: "S",     grade: 74, tier: "2", writeup: "" },
  { rank: 22, name: "Jaylen Mbakwe",        school: "Iowa",           pos: "S",     grade: 73, tier: "2", writeup: "" },
  { rank: 23, name: "Emeka Egbuka",         school: "Ohio State",     pos: "WR",    grade: 72, tier: "2", writeup: "" },
  { rank: 24, name: "Josh Simmons",         school: "Ohio State",     pos: "OT",    grade: 71, tier: "2", writeup: "" },
  { rank: 25, name: "James Pearce Jr.",     school: "Tennessee",      pos: "EDGE",  grade: 70, tier: "2", writeup: "" },
  { rank: 26, name: "Omarr Norman-Lott",    school: "Tennessee",      pos: "DT",    grade: 69, tier: "2", writeup: "" },
  { rank: 27, name: "Andrew Mukuba",        school: "Texas",          pos: "S",     grade: 68, tier: "2", writeup: "" },
  { rank: 28, name: "Tyleik Williams",      school: "Ohio State",     pos: "DT",    grade: 67, tier: "2", writeup: "" },
  { rank: 29, name: "Jack Sawyer",          school: "Ohio State",     pos: "EDGE",  grade: 66, tier: "2", writeup: "" },
  { rank: 30, name: "Colston Loveland",     school: "Michigan",       pos: "TE",    grade: 65, tier: "2", writeup: "" },
  { rank: 31, name: "Danny Stutsman",       school: "Oklahoma",       pos: "LB",    grade: 64, tier: "2", writeup: "" },
  { rank: 32, name: "Grey Zabel",           school: "North Dakota St",pos: "OG",    grade: 63, tier: "2", writeup: "" },
  { rank: 33, name: "Jonah Savaiinaea",     school: "Arizona",        pos: "OG",    grade: 62, tier: "3", writeup: "" },
  { rank: 34, name: "Quinshon Judkins",     school: "Ohio State",     pos: "RB",    grade: 61, tier: "3", writeup: "" },
  { rank: 35, name: "Kyle Williams",        school: "Washington St",  pos: "WR",    grade: 60, tier: "3", writeup: "" },
  { rank: 36, name: "Alfred Collins",       school: "Texas",          pos: "DT",    grade: 59, tier: "3", writeup: "" },
  { rank: 37, name: "Shedeur Sanders",      school: "Colorado",       pos: "QB",    grade: 58, tier: "3", writeup: "" },
  { rank: 38, name: "Princely Umanmielen",  school: "Ole Miss",       pos: "EDGE",  grade: 57, tier: "3", writeup: "" },
  { rank: 39, name: "Cameron Williams",     school: "Texas",          pos: "OT",    grade: 56, tier: "3", writeup: "" },
  { rank: 40, name: "TreVeyon Henderson",   school: "Ohio State",     pos: "RB",    grade: 55, tier: "3", writeup: "" },
  { rank: 41, name: "Benjamin Morrison",    school: "Notre Dame",     pos: "CB",    grade: 54, tier: "3", writeup: "" },
  { rank: 42, name: "Tre Harris",           school: "Ole Miss",       pos: "WR",    grade: 53, tier: "3", writeup: "" },
  { rank: 43, name: "Kaleb Johnson",        school: "Iowa",           pos: "RB",    grade: 52, tier: "3", writeup: "" },
  { rank: 44, name: "Jack Bech",            school: "TCU",            pos: "WR",    grade: 51, tier: "3", writeup: "" },
  { rank: 45, name: "Deone Walker",         school: "Kentucky",       pos: "DT",    grade: 50, tier: "3", writeup: "" },
  { rank: 46, name: "Aireontae Ersery",     school: "Minnesota",      pos: "OT",    grade: 49, tier: "3", writeup: "" },
  { rank: 47, name: "Azareye'h Thomas",     school: "Florida St",     pos: "CB",    grade: 48, tier: "3", writeup: "" },
  { rank: 48, name: "Kenneth Grant",        school: "Michigan",       pos: "DT",    grade: 47, tier: "3", writeup: "" },
  { rank: 49, name: "Chris Paul Jr.",       school: "Ole Miss",       pos: "CB",    grade: 46, tier: "3", writeup: "" },
  { rank: 50, name: "Darien Porter",        school: "Iowa State",     pos: "CB",    grade: 45, tier: "3", writeup: "" },
  { rank: 51, name: "Tate Ratledge",        school: "Georgia",        pos: "OG",    grade: 44, tier: "3", writeup: "" },
  { rank: 52, name: "Cam Skattebo",         school: "Arizona State",  pos: "RB",    grade: 43, tier: "3", writeup: "" },
  { rank: 53, name: "Jalen Milroe",         school: "Alabama",        pos: "QB",    grade: 42, tier: "3", writeup: "" },
  { rank: 54, name: "Tyler Booker",         school: "Alabama",        pos: "OG",    grade: 41, tier: "3", writeup: "" },
  { rank: 55, name: "Jaylen Reed",          school: "Penn State",     pos: "S",     grade: 40, tier: "3", writeup: "" },
  { rank: 56, name: "Elijah Roberts",       school: "SMU",            pos: "EDGE",  grade: 39, tier: "4", writeup: "" },
  { rank: 57, name: "Patrick Payton",       school: "Florida St",     pos: "EDGE",  grade: 38, tier: "4", writeup: "" },
  { rank: 58, name: "Mike Green",           school: "Marshall",       pos: "EDGE",  grade: 37, tier: "4", writeup: "" },
  { rank: 59, name: "Harold Fannin Jr.",    school: "Bowling Green",  pos: "TE",    grade: 36, tier: "4", writeup: "" },
  { rank: 60, name: "Brashard Smith",       school: "SMU",            pos: "RB",    grade: 35, tier: "4", writeup: "" },
  { rank: 61, name: "Devin Neal",           school: "Kansas",         pos: "RB",    grade: 34, tier: "4", writeup: "" },
  { rank: 62, name: "J.T. Tuimoloau",      school: "Ohio State",     pos: "EDGE",  grade: 33, tier: "4", writeup: "" },
  { rank: 63, name: "Darius Alexander",     school: "Toledo",         pos: "DT",    grade: 32, tier: "4", writeup: "" },
  { rank: 64, name: "Olumide Ekeinde",      school: "Oregon",         pos: "EDGE",  grade: 31, tier: "4", writeup: "" },
  { rank: 65, name: "Shemar Bartholomew",   school: "Florida St",     pos: "CB",    grade: 30, tier: "4", writeup: "" },
  { rank: 66, name: "Kyle Kennard",         school: "Georgia",        pos: "EDGE",  grade: 29, tier: "4", writeup: "" },
  { rank: 67, name: "Dont'e Thornton Jr.",  school: "Tennessee",      pos: "WR",    grade: 28, tier: "4", writeup: "" },
  { rank: 68, name: "Solomon Byrd",         school: "USC",            pos: "EDGE",  grade: 27, tier: "4", writeup: "" },
  { rank: 69, name: "Haynes King",          school: "Georgia Tech",   pos: "QB",    grade: 26, tier: "4", writeup: "" },
  { rank: 70, name: "Marcus Mbow",          school: "Purdue",         pos: "OG",    grade: 25, tier: "4", writeup: "" },
  { rank: 71, name: "Savion Williams",      school: "TCU",            pos: "WR",    grade: 24, tier: "4", writeup: "" },
  { rank: 72, name: "Landon Jackson",       school: "Arkansas",       pos: "EDGE",  grade: 23, tier: "4", writeup: "" },
  { rank: 73, name: "Raheim Sanders",       school: "South Carolina", pos: "RB",    grade: 22, tier: "4", writeup: "" },
  { rank: 74, name: "Josaiah Stewart",      school: "Michigan",       pos: "EDGE",  grade: 21, tier: "4", writeup: "" },
  { rank: 75, name: "Julian Humphrey",      school: "Georgia",        pos: "CB",    grade: 20, tier: "4", writeup: "" },
];

const SAMPLE_ARTICLES = [
  { title: "2026 NFL Draft: Top QB Prospects Ranked", category: "Prospects", tag: "Draft", author: "Staff Writer", date: "May 8, 2026", summary: "A deep dive into the top quarterback prospects entering the 2026 NFL Draft class.", content: "The quarterback position remains the most scrutinized in the draft process. This year's class features several prospects with legitimate first-round grades.", image: "🏈" },
  { title: "Chiefs Dynasty: Can They Three-Peat Again?", category: "Teams", tag: "Analysis", author: "Staff Writer", date: "May 5, 2026", summary: "Kansas City has redefined NFL dynasties. We break down whether the Chiefs have the roster to remain atop the AFC.", content: "Patrick Mahomes continues to be the gravitational center of the NFL universe.", image: "👑" },
  { title: "EDGE Rushers: The Most Valuable Position in 2026", category: "Players", tag: "Position Study", author: "Staff Writer", date: "May 1, 2026", summary: "Pass rushers are commanding record contracts. We examine why elite edge talent is the most coveted asset.", content: "The economics of the NFL have shifted dramatically toward pass rushers.", image: "⚡" },
];

const SAMPLE_HISTORICAL = [
  { year: 2024, name: "Caleb Williams", school: "USC", pos: "QB", tier: "S", my_rank: 1, actual_pick: 1, team: "Chicago Bears", outcome: "Started 16 games as a rookie — 3,541 yards, 20 TDs.", accuracy: "hit" },
  { year: 2024, name: "Marvin Harrison Jr.", school: "Ohio State", pos: "WR", tier: "S", my_rank: 2, actual_pick: 4, team: "Arizona Cardinals", outcome: "Instant starter, 1,023 yards and 8 TDs in rookie year.", accuracy: "hit" },
  { year: 2024, name: "Jayden Daniels", school: "LSU", pos: "QB", tier: "1", my_rank: 4, actual_pick: 2, team: "Washington Commanders", outcome: "OROY — 3,568 passing yards, 25 TD, led team to NFC Championship.", accuracy: "miss" },
];

// ─── TOAST ────────────────────────────────────────────────────────────────────
const Toast = ({ msg, type }) => (
  <div style={{
    position: "fixed", bottom: 28, right: 28, zIndex: 9999,
    background: type === "error" ? "#c0392b" : "#1a2a1a",
    border: `1px solid ${type === "error" ? "#e74c3c" : "#4caf7d"}`,
    color: type === "error" ? "#fff" : "#4caf7d",
    fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, fontWeight: 700,
    letterSpacing: ".08em", padding: "14px 22px", borderRadius: 2,
    boxShadow: "0 4px 24px rgba(0,0,0,.4)", maxWidth: 320,
  }}>{type === "error" ? "⚠ " : "✓ "}{msg}</div>
);

// ─────────────────────────────────────────────────────────────────────────────
export default function NFLSite() {
  const [page, setPage] = useState("home");
  const [articles, setArticles] = useState([]);
  const [prospects, setProspects] = useState([]);
  const [historicalDB, setHistoricalDB] = useState([]);
  const [loading, setLoading] = useState({ articles: true, prospects: true, historical: true });
  const [dbReady, setDbReady] = useState(false);
  const [toast, setToast] = useState(null);

  const [selectedArticle, setSelectedArticle] = useState(null);
  const [selectedProspect, setSelectedProspect] = useState(null);
  const [filterCat, setFilterCat] = useState("All");
  const [prospectFilter, setProspectFilter] = useState("All");
  const [ticker, setTicker] = useState(0);

  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginInput, setLoginInput] = useState("");
  const [loginError, setLoginError] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  const [showUpload, setShowUpload] = useState(false);
  const [showEditProspect, setShowEditProspect] = useState(false);
  const [showAddHistorical, setShowAddHistorical] = useState(false);
  const [showWriteup, setShowWriteup] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [articleSubmitted, setArticleSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const [articleForm, setArticleForm] = useState({ title: "", category: "Players", tag: "", author: "", summary: "", content: "", image: "🏈" });
  const [editingProspect, setEditingProspect] = useState(null);
  const [writeupProspect, setWriteupProspect] = useState(null);
  const [historicalForm, setHistoricalForm] = useState({ year: "2024", name: "", school: "", pos: "QB", tier: "1", my_rank: "", actual_pick: "", team: "", outcome: "", accuracy: "hit" });

  const tickerItems = [
    "🏈 2026 NFL Season Kicks Off September 6th",
    "⚡ Record-breaking EDGE contracts reshaping the market",
    "👑 Chiefs target WR depth in free agency",
    "📊 Combine results are in — who rose their stock?",
    "🔥 Top prospects for 2027 draft already emerging",
    "🏆 Super Bowl LXI set for New Orleans",
  ];

  useEffect(() => {
    const iv = setInterval(() => setTicker(t => (t + 1) % tickerItems.length), 3000);
    return () => clearInterval(iv);
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // ── Seed + Load ────────────────────────────────────────────────────────────
  useEffect(() => { initDB(); }, []);

  const initDB = async () => {
    try {
      // Check if tables have data, seed if empty
      const [arts, pros, hist] = await Promise.all([
        sb("articles?select=id&limit=1"),
        sb("prospects?select=id&limit=1"),
        sb("historical_prospects?select=id&limit=1"),
      ]);

      const seeds = [];
      if (!arts || arts.length === 0) {
        seeds.push(sb("articles", "POST", SAMPLE_ARTICLES));
      }
      if (!pros || pros.length === 0) {
        seeds.push(sb("prospects", "POST", INITIAL_PROSPECTS));
      }
      if (!hist || hist.length === 0) {
        seeds.push(sb("historical_prospects", "POST", SAMPLE_HISTORICAL));
      }
      if (seeds.length > 0) await Promise.all(seeds);

      setDbReady(true);
      await loadAll();
    } catch (e) {
      showToast("Database connection failed. Check your Supabase keys.", "error");
      setLoading({ articles: false, prospects: false, historical: false });
    }
  };

  const loadAll = async () => {
    await Promise.all([loadArticles(), loadProspects(), loadHistorical()]);
  };

  const loadArticles = async () => {
    try {
      const data = await sb("articles?select=*&order=created_at.desc");
      setArticles(data || []);
    } catch (e) { showToast("Failed to load articles", "error"); }
    setLoading(l => ({ ...l, articles: false }));
  };

  const loadProspects = async () => {
    try {
      const data = await sb("prospects?select=*&order=rank.asc");
      setProspects(data || []);
    } catch (e) { showToast("Failed to load prospects", "error"); }
    setLoading(l => ({ ...l, prospects: false }));
  };

  const loadHistorical = async () => {
    try {
      const data = await sb("historical_prospects?select=*&order=year.desc,my_rank.asc");
      setHistoricalDB(data || []);
    } catch (e) { showToast("Failed to load historical data", "error"); }
    setLoading(l => ({ ...l, historical: false }));
  };

  // ── Admin ──────────────────────────────────────────────────────────────────
  const requireAdmin = (action) => {
    if (isAdmin) { action(); return; }
    setPendingAction(() => action);
    setShowLoginModal(true);
  };

  const handleLogin = () => {
    if (loginInput === ADMIN_PASSWORD) {
      setIsAdmin(true); setShowLoginModal(false);
      setLoginInput(""); setLoginError(false);
      if (pendingAction) { pendingAction(); setPendingAction(null); }
    } else { setLoginError(true); }
  };

  // ── Articles ───────────────────────────────────────────────────────────────
  const submitArticle = async () => {
    if (!articleForm.title || !articleForm.content) return;
    setSaving(true);
    try {
      const payload = { ...articleForm, date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) };
      await sb("articles", "POST", [payload]);
      await loadArticles();
      setArticleSubmitted(true);
      setTimeout(() => {
        setArticleSubmitted(false); setShowUpload(false);
        setArticleForm({ title: "", category: "Players", tag: "", author: "", summary: "", content: "", image: "🏈" });
        setPage("articles");
      }, 1600);
      showToast("Article published successfully!");
    } catch (e) { showToast("Failed to publish article", "error"); }
    setSaving(false);
  };

  const deleteArticle = async (id) => {
    setSaving(true);
    try {
      await sb(`articles?id=eq.${id}`, "DELETE");
      setArticles(p => p.filter(a => a.id !== id));
      if (selectedArticle?.id === id) { setSelectedArticle(null); setPage("articles"); }
      setShowDeleteConfirm(null);
      showToast("Article deleted.");
    } catch (e) { showToast("Failed to delete article", "error"); }
    setSaving(false);
  };

  // ── Prospects ──────────────────────────────────────────────────────────────
  const saveProspect = async () => {
    setSaving(true);
    try {
      const { id, rank, name, school, pos, grade, tier, writeup } = editingProspect;
      // Recalculate ranks if rank changed
      const oldProspect = prospects.find(p => p.id === id);
      const newRank = Number(rank);
      const oldRank = oldProspect.rank;

      if (newRank !== oldRank) {
        // Shift other prospects
        const updates = prospects
          .filter(p => p.id !== id)
          .map(p => {
            let r = p.rank;
            if (newRank < oldRank && p.rank >= newRank && p.rank < oldRank) r = p.rank + 1;
            if (newRank > oldRank && p.rank <= newRank && p.rank > oldRank) r = p.rank - 1;
            return { ...p, rank: r };
          });
        await Promise.all(updates.map(p => sb(`prospects?id=eq.${p.id}`, "PATCH", { rank: p.rank })));
      }

      await sb(`prospects?id=eq.${id}`, "PATCH", { rank: newRank, name, school, pos, grade: Number(grade), tier, writeup });
      await loadProspects();
      if (selectedProspect?.id === id) setSelectedProspect(p => ({ ...p, rank: newRank, name, school, pos, grade: Number(grade), tier, writeup }));
      setShowEditProspect(false); setEditingProspect(null);
      showToast("Prospect updated!");
    } catch (e) { showToast("Failed to save prospect", "error"); }
    setSaving(false);
  };

  const moveProspect = async (id, dir) => {
    const sorted = [...prospects].sort((a, b) => a.rank - b.rank);
    const idx = sorted.findIndex(p => p.id === id);
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= sorted.length) return;
    const a = sorted[idx], b = sorted[swapIdx];
    try {
      await Promise.all([
        sb(`prospects?id=eq.${a.id}`, "PATCH", { rank: b.rank }),
        sb(`prospects?id=eq.${b.id}`, "PATCH", { rank: a.rank }),
      ]);
      setProspects(prev => prev.map(p => {
        if (p.id === a.id) return { ...p, rank: b.rank };
        if (p.id === b.id) return { ...p, rank: a.rank };
        return p;
      }));
    } catch (e) { showToast("Failed to reorder", "error"); }
  };

  const saveWriteup = async () => {
    setSaving(true);
    try {
      await sb(`prospects?id=eq.${writeupProspect.id}`, "PATCH", { writeup: writeupProspect.writeup });
      setProspects(prev => prev.map(p => p.id === writeupProspect.id ? { ...p, writeup: writeupProspect.writeup } : p));
      if (selectedProspect?.id === writeupProspect.id) setSelectedProspect(p => ({ ...p, writeup: writeupProspect.writeup }));
      setShowWriteup(false); setWriteupProspect(null);
      showToast("Writeup saved!");
    } catch (e) { showToast("Failed to save writeup", "error"); }
    setSaving(false);
  };

  // ── Historical ─────────────────────────────────────────────────────────────
  const submitHistorical = async () => {
    if (!historicalForm.name) return;
    setSaving(true);
    try {
      const payload = { ...historicalForm, year: Number(historicalForm.year), my_rank: Number(historicalForm.my_rank), actual_pick: Number(historicalForm.actual_pick) };
      await sb("historical_prospects", "POST", [payload]);
      await loadHistorical();
      setShowAddHistorical(false);
      setHistoricalForm({ year: "2024", name: "", school: "", pos: "QB", tier: "1", my_rank: "", actual_pick: "", team: "", outcome: "", accuracy: "hit" });
      showToast("Historical prospect added!");
    } catch (e) { showToast("Failed to add historical prospect", "error"); }
    setSaving(false);
  };

  const deleteHistorical = async (id) => {
    try {
      await sb(`historical_prospects?id=eq.${id}`, "DELETE");
      setHistoricalDB(prev => prev.filter(h => h.id !== id));
      showToast("Entry deleted.");
    } catch (e) { showToast("Failed to delete entry", "error"); }
  };

  // ── Stats ──────────────────────────────────────────────────────────────────
  const totalEvals = historicalDB.length;
  const hits = historicalDB.filter(h => h.accuracy === "hit").length;
  const accuracy = totalEvals ? Math.round((hits / totalEvals) * 100) : 0;
  const sortedProspects = [...prospects].sort((a, b) => a.rank - b.rank);
  const filteredProspects = prospectFilter === "All" ? sortedProspects : sortedProspects.filter(p => p.tier === prospectFilter);
  const filteredArticles = filterCat === "All" ? articles : articles.filter(a => a.category === filterCat);
  const categories = ["All", "Players", "Teams", "Prospects"];

  // ══════════════════════════════════════════════════════════════════════════
  // CSS
  // ══════════════════════════════════════════════════════════════════════════
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700&family=Barlow:wght@300;400;500&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #080b10; color: #e8e8e8; font-family: 'Barlow', sans-serif; min-height: 100vh; }
    :root {
      --gold: #c9a84c; --gold-light: #e8c96e; --dark: #080b10; --dark2: #0d1117; --dark3: #111820;
      --border: rgba(201,168,76,0.2); --muted: #7a8a9a;
    }
    .ticker-bar { background: var(--gold); color: #000; padding: 8px 0; }
    .ticker-inner { display:flex; align-items:center; gap:32px; padding:0 24px; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:13px; letter-spacing:.05em; text-transform:uppercase; }
    .ticker-label { background:#000; color:var(--gold); padding:2px 10px; font-size:11px; letter-spacing:.15em; flex-shrink:0; }
    .header { background:var(--dark2); border-bottom:2px solid var(--gold); position:sticky; top:0; z-index:100; }
    .header-top { display:flex; align-items:center; justify-content:space-between; padding:14px 40px; gap:16px; flex-wrap:wrap; }
    .logo { font-family:'Bebas Neue',sans-serif; font-size:32px; letter-spacing:.12em; color:var(--gold); cursor:pointer; }
    .logo span { color:#fff; }
    .nav { display:flex; gap:2px; align-items:center; flex-wrap:wrap; }
    .nav-btn { background:none; border:none; color:var(--muted); font-family:'Barlow Condensed',sans-serif; font-size:13px; font-weight:600; letter-spacing:.1em; text-transform:uppercase; padding:8px 14px; cursor:pointer; border-bottom:2px solid transparent; transition:color .2s,border-color .2s; }
    .nav-btn:hover,.nav-btn.active { color:var(--gold); border-bottom-color:var(--gold); }
    .header-actions { display:flex; gap:8px; align-items:center; }
    .admin-badge { font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--gold); border:1px solid var(--gold); padding:5px 12px; }
    .btn-gold { background:var(--gold); color:#000; border:none; font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; padding:8px 18px; cursor:pointer; transition:background .2s,transform .1s; }
    .btn-gold:hover { background:var(--gold-light); transform:translateY(-1px); }
    .btn-gold:disabled { opacity:.5; cursor:not-allowed; transform:none; }
    .btn-outline { background:transparent; color:var(--gold); border:1px solid var(--gold); font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; padding:8px 18px; cursor:pointer; transition:all .2s; }
    .btn-outline:hover { background:rgba(201,168,76,.1); }
    .btn-danger { background:#c0392b; color:#fff; border:none; font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; padding:8px 18px; cursor:pointer; transition:background .2s; }
    .btn-danger:hover { background:#e74c3c; }
    .btn-sm { padding:5px 12px; font-size:11px; }
    .btn-icon { background:none; border:1px solid var(--border); color:var(--muted); width:30px; height:30px; display:flex; align-items:center; justify-content:center; cursor:pointer; font-size:14px; transition:all .2s; }
    .btn-icon:hover { color:#fff; border-color:#fff; }
    .hero { position:relative; padding:70px 40px 50px; overflow:hidden; background:var(--dark2); border-bottom:1px solid var(--border); }
    .hero::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse 60% 80% at 70% 50%,rgba(201,168,76,.08) 0%,transparent 60%),repeating-linear-gradient(0deg,transparent,transparent 40px,rgba(201,168,76,.03) 40px,rgba(201,168,76,.03) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(201,168,76,.03) 40px,rgba(201,168,76,.03) 41px); pointer-events:none; }
    .hero-eyebrow { font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:700; letter-spacing:.25em; text-transform:uppercase; color:var(--gold); margin-bottom:14px; display:flex; align-items:center; gap:10px; }
    .hero-eyebrow::after { content:''; display:inline-block; width:40px; height:1px; background:var(--gold); }
    .hero-title { font-family:'Bebas Neue',sans-serif; font-size:clamp(52px,8vw,100px); line-height:.9; color:#fff; letter-spacing:.04em; margin-bottom:20px; }
    .hero-title em { color:var(--gold); font-style:normal; }
    .hero-sub { font-size:15px; color:var(--muted); max-width:460px; line-height:1.6; margin-bottom:36px; font-weight:300; }
    .hero-actions { display:flex; gap:14px; flex-wrap:wrap; }
    .btn-primary { background:var(--gold); color:#000; border:none; font-family:'Barlow Condensed',sans-serif; font-size:14px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; padding:13px 28px; cursor:pointer; transition:all .2s; }
    .btn-primary:hover { background:var(--gold-light); transform:translateY(-2px); }
    .btn-outline-lg { background:transparent; color:var(--gold); border:1px solid var(--gold); font-family:'Barlow Condensed',sans-serif; font-size:14px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; padding:13px 28px; cursor:pointer; transition:all .2s; }
    .btn-outline-lg:hover { background:rgba(201,168,76,.1); transform:translateY(-2px); }
    .hero-stats { display:flex; gap:40px; margin-top:48px; padding-top:36px; border-top:1px solid var(--border); flex-wrap:wrap; }
    .stat-num { font-family:'Bebas Neue',sans-serif; font-size:40px; color:var(--gold); line-height:1; }
    .stat-label { font-family:'Barlow Condensed',sans-serif; font-size:11px; letter-spacing:.15em; text-transform:uppercase; color:var(--muted); margin-top:4px; }
    .hero-badge { position:absolute; right:48px; top:50%; transform:translateY(-50%); width:240px; height:240px; border:2px solid var(--border); border-radius:50%; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; background:rgba(201,168,76,.03); }
    .hero-badge-icon { font-size:64px; line-height:1; }
    .hero-badge-text { font-family:'Bebas Neue',sans-serif; font-size:16px; letter-spacing:.2em; color:var(--gold); }
    .section { padding:52px 40px; }
    .section-header { display:flex; align-items:flex-end; justify-content:space-between; margin-bottom:28px; flex-wrap:wrap; gap:12px; }
    .section-title { font-family:'Bebas Neue',sans-serif; font-size:38px; letter-spacing:.06em; color:#fff; line-height:1; }
    .section-title span { color:var(--gold); }
    .section-line { display:block; width:44px; height:3px; background:var(--gold); margin-top:6px; }
    .see-all { background:none; border:1px solid var(--border); color:var(--muted); font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:600; letter-spacing:.15em; text-transform:uppercase; padding:7px 16px; cursor:pointer; transition:all .2s; }
    .see-all:hover { color:var(--gold); border-color:var(--gold); }
    .cards-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:2px; }
    .cards-grid.featured>:first-child { grid-column:span 2; }
    .article-card { background:var(--dark3); border:1px solid var(--border); transition:all .25s; position:relative; overflow:hidden; }
    .article-card::before { content:''; position:absolute; top:0; left:0; width:3px; height:100%; background:var(--gold); transform:scaleY(0); transition:transform .25s; transform-origin:bottom; }
    .article-card:hover::before { transform:scaleY(1); }
    .article-card:hover { border-color:var(--gold); transform:translateY(-3px); }
    .card-clickable { cursor:pointer; }
    .card-icon { padding:24px 24px 0; font-size:36px; }
    .card-body { padding:14px 24px 24px; }
    .card-meta { display:flex; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap; }
    .card-cat { font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--gold); }
    .card-dot { color:var(--border); font-size:10px; }
    .card-date { font-size:11px; color:var(--muted); font-family:'Barlow Condensed',sans-serif; }
    .card-title { font-family:'Bebas Neue',sans-serif; font-size:24px; line-height:1.1; letter-spacing:.04em; color:#fff; margin-bottom:8px; transition:color .2s; }
    .article-card:hover .card-title { color:var(--gold); }
    .card-summary { font-size:13px; color:var(--muted); line-height:1.6; font-weight:300; }
    .card-tag { display:inline-block; margin-top:14px; background:rgba(201,168,76,.1); border:1px solid rgba(201,168,76,.3); color:var(--gold); font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:600; letter-spacing:.15em; text-transform:uppercase; padding:3px 8px; }
    .card-admin-actions { display:flex; gap:6px; margin-top:10px; }
    .article-page { padding:52px 40px; max-width:860px; margin:0 auto; }
    .back-btn { background:none; border:none; color:var(--gold); font-family:'Barlow Condensed',sans-serif; font-size:13px; font-weight:700; letter-spacing:.15em; text-transform:uppercase; cursor:pointer; display:flex; align-items:center; gap:8px; margin-bottom:36px; padding:0; transition:gap .2s; }
    .back-btn:hover { gap:14px; }
    .article-icon { font-size:60px; margin-bottom:20px; }
    .article-meta { display:flex; align-items:center; gap:14px; margin-bottom:18px; flex-wrap:wrap; }
    .article-cat-badge { background:var(--gold); color:#000; font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; padding:4px 10px; }
    .article-title { font-family:'Bebas Neue',sans-serif; font-size:clamp(36px,6vw,68px); line-height:1; letter-spacing:.04em; color:#fff; margin-bottom:18px; }
    .article-summary { font-size:17px; color:var(--gold-light); line-height:1.6; margin-bottom:28px; padding-bottom:28px; border-bottom:1px solid var(--border); font-weight:300; }
    .article-content { font-size:15px; line-height:1.85; color:#c8d0d8; font-weight:300; white-space:pre-wrap; }
    .filter-tabs { display:flex; gap:2px; margin-bottom:28px; border-bottom:1px solid var(--border); flex-wrap:wrap; }
    .filter-tab { background:none; border:none; color:var(--muted); font-family:'Barlow Condensed',sans-serif; font-size:13px; font-weight:600; letter-spacing:.1em; text-transform:uppercase; padding:10px 18px; cursor:pointer; border-bottom:2px solid transparent; margin-bottom:-1px; transition:all .2s; }
    .filter-tab.active,.filter-tab:hover { color:var(--gold); border-bottom-color:var(--gold); }
    .prospects-hero { padding:52px 40px 36px; background:var(--dark2); border-bottom:1px solid var(--border); }
    .prospect-table { width:100%; border-collapse:collapse; }
    .prospect-table th { background:var(--dark2); border-bottom:2px solid var(--gold); padding:11px 14px; text-align:left; font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--gold); white-space:nowrap; }
    .prospect-table td { padding:13px 14px; border-bottom:1px solid var(--border); font-size:13px; color:#c8d0d8; vertical-align:middle; }
    .prospect-table tr:hover td { background:rgba(201,168,76,.03); }
    .rank-num { font-family:'Bebas Neue',sans-serif; font-size:20px; color:var(--gold); }
    .prospect-name { font-family:'Barlow Condensed',sans-serif; font-size:15px; font-weight:700; color:#fff; }
    .pos-badge { display:inline-block; background:rgba(201,168,76,.12); border:1px solid rgba(201,168,76,.28); color:var(--gold); font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.1em; padding:2px 7px; white-space:nowrap; }
    .grade-bar { display:flex; align-items:center; gap:8px; }
    .grade-track { width:70px; height:4px; background:rgba(255,255,255,.08); border-radius:2px; overflow:hidden; }
    .grade-fill { height:100%; background:var(--gold); border-radius:2px; }
    .tier-badge { display:inline-block; font-family:'Bebas Neue',sans-serif; font-size:15px; letter-spacing:.08em; padding:2px 9px; border-radius:2px; }
    .tier-S { background:rgba(255,68,68,.15); color:#ff4444; border:1px solid rgba(255,68,68,.3); }
    .tier-1 { background:rgba(255,140,0,.15); color:#ff8c00; border:1px solid rgba(255,140,0,.3); }
    .tier-2 { background:rgba(201,168,76,.15); color:var(--gold); border:1px solid rgba(201,168,76,.3); }
    .tier-3 { background:rgba(76,175,125,.15); color:#4caf7d; border:1px solid rgba(76,175,125,.3); }
    .tier-4 { background:rgba(90,143,201,.15); color:#5a8fc9; border:1px solid rgba(90,143,201,.3); }
    .prospect-actions { display:flex; gap:5px; }
    .writeup-text { font-size:12px; color:var(--muted); font-style:italic; max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .tier-divider td { padding:10px 14px 4px; background:transparent; border-bottom:none; }
    .teams-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(180px,1fr)); gap:2px; }
    .team-card { background:var(--dark3); border:1px solid var(--border); padding:22px; transition:all .2s; }
    .team-card:hover { border-color:var(--gold); transform:translateY(-2px); }
    .team-abbr { font-family:'Bebas Neue',sans-serif; font-size:32px; color:var(--gold); letter-spacing:.06em; line-height:1; }
    .team-name { font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:600; color:var(--muted); margin-top:4px; line-height:1.2; }
    .team-conf { font-size:11px; color:rgba(122,138,154,.5); margin-top:7px; font-family:'Barlow Condensed',sans-serif; letter-spacing:.1em; text-transform:uppercase; }
    .hist-header { padding:52px 40px 32px; background:var(--dark2); border-bottom:1px solid var(--border); }
    .accuracy-cards { display:grid; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:2px; margin-bottom:28px; }
    .acc-card { background:var(--dark3); border:1px solid var(--border); padding:22px; }
    .acc-num { font-family:'Bebas Neue',sans-serif; font-size:46px; line-height:1; color:var(--gold); }
    .acc-num.hit { color:#4caf7d; }
    .acc-num.miss { color:#ff4444; }
    .acc-label { font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--muted); margin-top:4px; }
    .hist-table { width:100%; border-collapse:collapse; }
    .hist-table th { background:var(--dark2); border-bottom:2px solid var(--gold); padding:10px 14px; text-align:left; font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--gold); white-space:nowrap; }
    .hist-table td { padding:12px 14px; border-bottom:1px solid var(--border); font-size:13px; color:#c8d0d8; vertical-align:top; }
    .hist-table tr:hover td { background:rgba(201,168,76,.03); }
    .outcome-text { font-size:12px; color:var(--muted); max-width:220px; line-height:1.5; }
    .accuracy-hit { display:inline-flex; align-items:center; gap:5px; font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:700; color:#4caf7d; }
    .accuracy-miss { display:inline-flex; align-items:center; gap:5px; font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:700; color:#ff4444; }
    .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.88); z-index:1000; display:flex; align-items:center; justify-content:center; padding:20px; backdrop-filter:blur(4px); }
    .modal { background:var(--dark3); border:1px solid var(--border); width:100%; max-width:640px; max-height:90vh; overflow-y:auto; position:relative; }
    .modal-lg { max-width:780px; }
    .modal-sm { max-width:420px; }
    .modal-header { padding:24px 28px 20px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; }
    .modal-title { font-family:'Bebas Neue',sans-serif; font-size:28px; letter-spacing:.08em; color:var(--gold); }
    .modal-close { background:none; border:1px solid var(--border); color:var(--muted); width:30px; height:30px; cursor:pointer; font-size:16px; display:flex; align-items:center; justify-content:center; transition:all .2s; }
    .modal-close:hover { color:#fff; border-color:#fff; }
    .modal-body { padding:28px; }
    .modal-footer { padding:18px 28px 24px; display:flex; gap:10px; justify-content:flex-end; border-top:1px solid var(--border); }
    .form-group { margin-bottom:20px; }
    .form-label { display:block; font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--gold); margin-bottom:7px; }
    .form-input,.form-select,.form-textarea { width:100%; background:var(--dark2); border:1px solid rgba(201,168,76,.2); color:#fff; font-family:'Barlow',sans-serif; font-size:13px; padding:10px 14px; outline:none; transition:border-color .2s; appearance:none; }
    .form-input:focus,.form-select:focus,.form-textarea:focus { border-color:var(--gold); }
    .form-textarea { resize:vertical; min-height:110px; }
    .form-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
    .form-row-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:14px; }
    .emoji-row { display:flex; gap:6px; flex-wrap:wrap; }
    .emoji-opt { font-size:26px; width:46px; height:46px; display:flex; align-items:center; justify-content:center; border:2px solid transparent; cursor:pointer; border-radius:4px; background:var(--dark2); transition:all .15s; }
    .emoji-opt:hover { border-color:var(--gold); }
    .emoji-opt.selected { border-color:var(--gold); background:rgba(201,168,76,.1); }
    .success-flash { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:56px; gap:14px; }
    .success-icon { font-size:60px; }
    .success-msg { font-family:'Bebas Neue',sans-serif; font-size:30px; color:var(--gold); letter-spacing:.08em; }
    .login-error { color:#ff4444; font-size:12px; margin-top:6px; font-family:'Barlow Condensed',sans-serif; }
    .range-input { width:100%; accent-color:var(--gold); }
    .loading-row { text-align:center; padding:48px; color:var(--muted); font-family:'Barlow Condensed',sans-serif; font-size:14px; letter-spacing:.1em; }
    .spinner { display:inline-block; width:16px; height:16px; border:2px solid rgba(201,168,76,.3); border-top-color:var(--gold); border-radius:50%; animation:spin .7s linear infinite; margin-right:8px; vertical-align:middle; }
    @keyframes spin { to { transform:rotate(360deg); } }
    .prospect-panel { position:fixed; right:0; top:0; height:100vh; width:440px; background:var(--dark3); border-left:1px solid var(--border); z-index:200; overflow-y:auto; }
    .panel-header { padding:20px 24px; border-bottom:1px solid var(--border); display:flex; align-items:flex-start; justify-content:space-between; position:sticky; top:0; background:var(--dark3); z-index:1; }
    .panel-body { padding:24px; }
    .panel-name { font-family:'Bebas Neue',sans-serif; font-size:34px; color:#fff; letter-spacing:.04em; line-height:1; }
    .panel-school { font-family:'Barlow Condensed',sans-serif; font-size:13px; color:var(--muted); margin-top:4px; }
    .panel-writeup { font-size:14px; line-height:1.75; color:#c8d0d8; font-weight:300; white-space:pre-wrap; }
    .panel-section-title { font-family:'Barlow Condensed',sans-serif; font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--gold); margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid var(--border); }
    .footer { background:var(--dark2); border-top:2px solid var(--gold); padding:32px 40px; margin-top:60px; }
    .footer-inner { display:flex; align-items:center; justify-content:space-between; }
    .footer-logo { font-family:'Bebas Neue',sans-serif; font-size:26px; letter-spacing:.12em; color:var(--gold); }
    .footer-copy { font-size:12px; color:var(--muted); font-family:'Barlow Condensed',sans-serif; }
    @media(max-width:720px){
      .header-top{padding:12px 16px;} .hero{padding:36px 16px;} .hero-badge{display:none;}
      .section{padding:36px 16px;} .article-page{padding:36px 16px;}
      .prospects-hero,.hist-header{padding:36px 16px 24px;}
      .cards-grid.featured>:first-child{grid-column:span 1;}
      .form-row,.form-row-3{grid-template-columns:1fr;}
      .footer{padding:24px 16px;} .footer-inner{flex-direction:column;gap:10px;text-align:center;}
      .prospect-panel{width:100%;top:auto;bottom:0;height:60vh;border-top:1px solid var(--border);border-left:none;}
    }
  `;

  // ══════════════════════════════════════════════════════════════════════════
  // PAGE RENDERS
  // ══════════════════════════════════════════════════════════════════════════

  const renderHome = () => (
    <>
      <div className="hero">
        <div className="hero-eyebrow">Your Source for NFL Coverage</div>
        <h1 className="hero-title">THE<br /><em>GRIDIRON</em><br />REPORT</h1>
        <p className="hero-sub">In-depth analysis, prospect coverage, and team breakdowns from the most passionate voices in football.</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => setPage("articles")}>Read Articles</button>
          <button className="btn-outline-lg" onClick={() => setPage("prospects")}>2026 Prospects</button>
          <button className="btn-outline-lg" onClick={() => setPage("historical")}>Historical DB</button>
        </div>
        <div className="hero-stats">
          <div><div className="stat-num">{articles.length}</div><div className="stat-label">Articles</div></div>
          <div><div className="stat-num">{prospects.length}</div><div className="stat-label">Prospects Ranked</div></div>
          <div><div className="stat-num">{accuracy}%</div><div className="stat-label">Eval Accuracy</div></div>
          <div><div className="stat-num">32</div><div className="stat-label">NFL Teams</div></div>
        </div>
        <div className="hero-badge"><div className="hero-badge-icon">🏈</div><div className="hero-badge-text">SEASON 2026</div></div>
      </div>
      <div className="section">
        <div className="section-header">
          <div><div className="section-title">LATEST <span>ARTICLES</span></div><span className="section-line"></span></div>
          <button className="see-all" onClick={() => setPage("articles")}>View All →</button>
        </div>
        {loading.articles ? <div className="loading-row"><span className="spinner"></span>Loading articles…</div> : (
          <div className="cards-grid featured">
            {articles.slice(0, 3).map(a => (
              <div key={a.id} className="article-card card-clickable" onClick={() => { setSelectedArticle(a); setPage("article"); }}>
                <div className="card-icon">{a.image}</div>
                <div className="card-body">
                  <div className="card-meta"><span className="card-cat">{a.category}</span><span className="card-dot">●</span><span className="card-date">{a.date}</span></div>
                  <div className="card-title">{a.title}</div>
                  <div className="card-summary">{a.summary}</div>
                  {a.tag && <div className="card-tag">{a.tag}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );

  const renderArticles = () => (
    <div className="section">
      <div className="section-header">
        <div><div className="section-title">ALL <span>ARTICLES</span></div><span className="section-line"></span></div>
        {isAdmin && <button className="btn-gold" onClick={() => setShowUpload(true)}>+ Publish Article</button>}
      </div>
      <div className="filter-tabs">
        {categories.map(c => <button key={c} className={`filter-tab ${filterCat === c ? "active" : ""}`} onClick={() => setFilterCat(c)}>{c}</button>)}
      </div>
      {loading.articles ? <div className="loading-row"><span className="spinner"></span>Loading…</div> : (
        <div className="cards-grid">
          {filteredArticles.map(a => (
            <div key={a.id} className="article-card">
              <div className="card-clickable" onClick={() => { setSelectedArticle(a); setPage("article"); }}>
                <div className="card-icon">{a.image}</div>
                <div className="card-body">
                  <div className="card-meta"><span className="card-cat">{a.category}</span><span className="card-dot">●</span><span className="card-date">{a.date}</span></div>
                  <div className="card-title">{a.title}</div>
                  <div className="card-summary">{a.summary}</div>
                  {a.tag && <div className="card-tag">{a.tag}</div>}
                </div>
              </div>
              {isAdmin && (
                <div className="card-body" style={{ paddingTop: 0 }}>
                  <div className="card-admin-actions">
                    <button className="btn-danger btn-sm" onClick={() => setShowDeleteConfirm(a.id)}>🗑 Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderArticlePage = () => {
    if (!selectedArticle) return null;
    return (
      <div className="article-page">
        <button className="back-btn" onClick={() => setPage("articles")}>← Back to Articles</button>
        <div className="article-icon">{selectedArticle.image}</div>
        <div className="article-meta">
          <span className="article-cat-badge">{selectedArticle.category}</span>
          {selectedArticle.tag && <span className="card-tag">{selectedArticle.tag}</span>}
          <span style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'Barlow Condensed',sans-serif" }}>{selectedArticle.date}{selectedArticle.author && ` · ${selectedArticle.author}`}</span>
        </div>
        <h1 className="article-title">{selectedArticle.title}</h1>
        {selectedArticle.summary && <p className="article-summary">{selectedArticle.summary}</p>}
        <div className="article-content">{selectedArticle.content}</div>
        {isAdmin && (
          <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
            <button className="btn-danger" onClick={() => setShowDeleteConfirm(selectedArticle.id)}>🗑 Delete This Article</button>
          </div>
        )}
      </div>
    );
  };

  const renderProspects = () => {
    const tierGroups = Object.keys(TIER_LABELS);
    return (
      <>
        <div className="prospects-hero">
          <div className="section-title">2026 NFL <span>DRAFT BOARD</span></div>
          <span className="section-line"></span>
          <p style={{ color: "var(--muted)", fontSize: 14, maxWidth: 580, lineHeight: 1.6, marginTop: 12, fontWeight: 300 }}>
            75 prospects tiered and ranked. Click any row to see the full scouting writeup.
            {isAdmin && " Admin controls: move up/down, edit grades, add writeups."}
          </p>
        </div>
        <div className="section" style={{ paddingTop: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <div className="filter-tabs" style={{ margin: 0, border: "none" }}>
              {["All", ...Object.keys(TIER_LABELS)].map(t => (
                <button key={t} className={`filter-tab ${prospectFilter === t ? "active" : ""}`} onClick={() => setProspectFilter(t)}>
                  {t === "All" ? "All Tiers" : `Tier ${t}`}
                </button>
              ))}
            </div>
          </div>
          {loading.prospects ? <div className="loading-row"><span className="spinner"></span>Loading prospects…</div> : (
            <div style={{ overflowX: "auto" }}>
              <table className="prospect-table">
                <thead>
                  <tr>
                    <th>#</th><th>Prospect</th><th>School</th><th>Pos</th><th>Tier</th><th>Grade</th><th>Writeup</th>
                    {isAdmin && <th>Controls</th>}
                  </tr>
                </thead>
                <tbody>
                  {tierGroups.map(tier => {
                    const group = filteredProspects.filter(p => p.tier === tier);
                    if (!group.length) return null;
                    return [
                      prospectFilter === "All" && (
                        <tr key={`div-${tier}`} className="tier-divider">
                          <td colSpan={isAdmin ? 8 : 7}>
                            <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: ".12em", color: TIER_LABELS[tier].color, opacity: .85 }}>
                              ▸ {TIER_LABELS[tier].label}
                            </span>
                          </td>
                        </tr>
                      ),
                      ...group.map(p => (
                        <tr key={p.id} style={{ cursor: "pointer" }} onClick={() => setSelectedProspect(selectedProspect?.id === p.id ? null : p)}>
                          <td><span className="rank-num">{p.rank}</span></td>
                          <td><span className="prospect-name">{p.name}</span></td>
                          <td style={{ color: "var(--muted)" }}>{p.school}</td>
                          <td><span className="pos-badge">{p.pos}</span></td>
                          <td><span className={`tier-badge tier-${p.tier}`}>{p.tier}</span></td>
                          <td>
                            <div className="grade-bar">
                              <div className="grade-track"><div className="grade-fill" style={{ width: `${p.grade}%` }}></div></div>
                              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 17, color: "var(--gold)" }}>{p.grade}</span>
                            </div>
                          </td>
                          <td>
                            {p.writeup
                              ? <span className="writeup-text" title={p.writeup}>{p.writeup}</span>
                              : <span style={{ color: "rgba(122,138,154,.35)", fontSize: 12 }}>—</span>}
                          </td>
                          {isAdmin && (
                            <td onClick={e => e.stopPropagation()}>
                              <div className="prospect-actions">
                                <button className="btn-icon" title="Move Up" onClick={() => moveProspect(p.id, -1)}>↑</button>
                                <button className="btn-icon" title="Move Down" onClick={() => moveProspect(p.id, 1)}>↓</button>
                                <button className="btn-icon" title="Edit" onClick={() => { setEditingProspect({ ...p }); setShowEditProspect(true); }}>✏️</button>
                                <button className="btn-icon" title="Writeup" onClick={() => { setWriteupProspect({ ...p }); setShowWriteup(true); }}>📝</button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))
                    ];
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {selectedProspect && (
          <div className="prospect-panel">
            <div className="panel-header">
              <div>
                <div className="panel-name">{selectedProspect.name}</div>
                <div className="panel-school">{selectedProspect.school} · <span className="pos-badge">{selectedProspect.pos}</span></div>
              </div>
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                {isAdmin && (
                  <>
                    <button className="btn-gold btn-sm" onClick={() => { setEditingProspect({ ...selectedProspect }); setShowEditProspect(true); }}>Edit</button>
                    <button className="btn-outline btn-sm" onClick={() => { setWriteupProspect({ ...selectedProspect }); setShowWriteup(true); }}>Writeup</button>
                  </>
                )}
                <button className="btn-icon" onClick={() => setSelectedProspect(null)}>✕</button>
              </div>
            </div>
            <div className="panel-body">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
                {[["Rank", `#${selectedProspect.rank}`], ["Grade", selectedProspect.grade], ["Tier", `Tier ${selectedProspect.tier}`]].map(([l, v]) => (
                  <div key={l} style={{ background: "var(--dark2)", border: "1px solid var(--border)", padding: "12px 14px" }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: "var(--gold)", lineHeight: 1 }}>{v}</div>
                    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 10, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)", marginTop: 3 }}>{l}</div>
                  </div>
                ))}
              </div>
              <div className="panel-section-title">Scouting Report</div>
              {selectedProspect.writeup
                ? <div className="panel-writeup">{selectedProspect.writeup}</div>
                : <div style={{ fontSize: 13, color: "var(--muted)", fontStyle: "italic" }}>{isAdmin ? "No writeup yet — click 'Writeup' to add one." : "No scouting report available yet."}</div>
              }
            </div>
          </div>
        )}
      </>
    );
  };

  const renderTeams = () => {
    const AFC = TEAMS.slice(0, 16), NFC = TEAMS.slice(16);
    const TeamCard = ({ t }) => {
      const parts = t.split(" ");
      const abbr = parts.length > 2 ? parts.slice(-2).map(w => w[0]).join("") : parts.map(w => w[0]).join("");
      return (
        <div className="team-card">
          <div className="team-abbr">{abbr}</div>
          <div className="team-name">{t}</div>
          <div className="team-conf">{AFC.includes(t) ? "AFC" : "NFC"}</div>
        </div>
      );
    };
    return (
      <div className="section">
        <div className="section-header"><div><div className="section-title">NFL <span>TEAMS</span></div><span className="section-line"></span></div></div>
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "var(--muted)", letterSpacing: ".1em", marginBottom: 10 }}>AFC</div>
          <div className="teams-grid">{AFC.map(t => <TeamCard key={t} t={t} />)}</div>
        </div>
        <div>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "var(--muted)", letterSpacing: ".1em", marginBottom: 10 }}>NFC</div>
          <div className="teams-grid">{NFC.map(t => <TeamCard key={t} t={t} />)}</div>
        </div>
      </div>
    );
  };

  const renderHistorical = () => {
    const years = [...new Set(historicalDB.map(h => h.year))].sort((a, b) => b - a);
    return (
      <>
        <div className="hist-header">
          <div className="section-title">HISTORICAL <span>PROSPECT DATABASE</span></div>
          <span className="section-line"></span>
          <p style={{ color: "var(--muted)", fontSize: 14, maxWidth: 580, lineHeight: 1.6, marginTop: 12, fontWeight: 300 }}>
            A public log of past evaluations — track how my tiers and rankings held up against actual NFL draft results and career outcomes.
          </p>
        </div>
        <div className="section" style={{ paddingTop: 36 }}>
          <div className="accuracy-cards">
            <div className="acc-card"><div className="acc-num">{totalEvals}</div><div className="acc-label">Total Evals</div></div>
            <div className="acc-card"><div className="acc-num hit">{hits}</div><div className="acc-label">Accurate Calls</div></div>
            <div className="acc-card"><div className="acc-num miss">{totalEvals - hits}</div><div className="acc-label">Misses</div></div>
            <div className="acc-card"><div className="acc-num">{accuracy}%</div><div className="acc-label">Accuracy Rate</div></div>
          </div>

          {isAdmin && (
            <div style={{ marginBottom: 24 }}>
              <button className="btn-gold" onClick={() => setShowAddHistorical(true)}>+ Add Historical Prospect</button>
            </div>
          )}

          {loading.historical ? <div className="loading-row"><span className="spinner"></span>Loading…</div> : (
            years.map(year => {
              const entries = historicalDB.filter(h => h.year === year);
              const yearHits = entries.filter(e => e.accuracy === "hit").length;
              return (
                <div key={year} style={{ marginBottom: 44 }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: "#fff", letterSpacing: ".06em", marginBottom: 12 }}>
                    {year} <span style={{ color: "var(--gold)" }}>Draft Class</span>
                    <span style={{ fontSize: 13, color: "var(--muted)", fontFamily: "'Barlow Condensed',sans-serif", marginLeft: 12, letterSpacing: ".1em" }}>
                      {yearHits}/{entries.length} accurate
                    </span>
                  </div>
                  <div style={{ overflowX: "auto" }}>
                    <table className="hist-table">
                      <thead>
                        <tr>
                          <th>My Rank</th><th>Prospect</th><th>School</th><th>Pos</th>
                          <th>My Tier</th><th>Actual Pick</th><th>Team</th>
                          <th>Outcome</th><th>Accuracy</th>
                          {isAdmin && <th></th>}
                        </tr>
                      </thead>
                      <tbody>
                        {entries.sort((a, b) => a.my_rank - b.my_rank).map(h => (
                          <tr key={h.id}>
                            <td><span className="rank-num">{h.my_rank}</span></td>
                            <td><span className="prospect-name">{h.name}</span></td>
                            <td style={{ color: "var(--muted)" }}>{h.school}</td>
                            <td><span className="pos-badge">{h.pos}</span></td>
                            <td><span className={`tier-badge tier-${h.tier}`}>{h.tier}</span></td>
                            <td style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18 }}>#{h.actual_pick}</td>
                            <td style={{ fontSize: 12, color: "var(--muted)" }}>{h.team}</td>
                            <td><div className="outcome-text">{h.outcome}</div></td>
                            <td>{h.accuracy === "hit" ? <span className="accuracy-hit">✓ Hit</span> : <span className="accuracy-miss">✗ Miss</span>}</td>
                            {isAdmin && <td><button className="btn-icon" onClick={() => deleteHistorical(h.id)}>🗑</button></td>}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </>
    );
  };

  // ══════════════════════════════════════════════════════════════════════════
  // MODALS
  // ══════════════════════════════════════════════════════════════════════════

  const renderLoginModal = () => (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowLoginModal(false)}>
      <div className="modal modal-sm">
        <div className="modal-header"><div className="modal-title">Admin Login</div><button className="modal-close" onClick={() => setShowLoginModal(false)}>✕</button></div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="Enter admin password…" value={loginInput}
              onChange={e => { setLoginInput(e.target.value); setLoginError(false); }}
              onKeyDown={e => e.key === "Enter" && handleLogin()} autoFocus />
            {loginError && <div className="login-error">Incorrect password. Try again.</div>}
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.6, fontFamily: "'Barlow Condensed',sans-serif" }}>
            Admin access lets you publish/delete articles, edit prospects, manage rankings, and update the historical database.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn-outline" onClick={() => setShowLoginModal(false)}>Cancel</button>
          <button className="btn-gold" onClick={handleLogin}>Login</button>
        </div>
      </div>
    </div>
  );

  const renderUploadModal = () => (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowUpload(false)}>
      <div className="modal modal-lg">
        {articleSubmitted ? (
          <div className="success-flash"><div className="success-icon">✅</div><div className="success-msg">Article Published!</div></div>
        ) : (
          <>
            <div className="modal-header"><div className="modal-title">Publish New Article</div><button className="modal-close" onClick={() => setShowUpload(false)}>✕</button></div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Article Title *</label>
                <input className="form-input" placeholder="Enter a compelling headline…" value={articleForm.title} onChange={e => setArticleForm(f => ({ ...f, title: e.target.value }))} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-select" value={articleForm.category} onChange={e => setArticleForm(f => ({ ...f, category: e.target.value }))}>
                    <option>Players</option><option>Teams</option><option>Prospects</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Tag</label>
                  <input className="form-input" placeholder="e.g. Analysis, Draft, Trade" value={articleForm.tag} onChange={e => setArticleForm(f => ({ ...f, tag: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Author</label>
                <input className="form-input" placeholder="Your name or pen name" value={articleForm.author} onChange={e => setArticleForm(f => ({ ...f, author: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Summary</label>
                <textarea className="form-textarea" style={{ minHeight: 70 }} placeholder="1-2 sentence summary shown on the card…" value={articleForm.summary} onChange={e => setArticleForm(f => ({ ...f, summary: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Full Article Content *</label>
                <textarea className="form-textarea" placeholder="Write your full article here…" value={articleForm.content} onChange={e => setArticleForm(f => ({ ...f, content: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Article Icon</label>
                <div className="emoji-row">
                  {["🏈", "⚡", "👑", "🔥", "📊", "🏆", "💪", "🎯", "📈", "🛡️", "🔍", "💡"].map(e => (
                    <div key={e} className={`emoji-opt ${articleForm.image === e ? "selected" : ""}`} onClick={() => setArticleForm(f => ({ ...f, image: e }))}>{e}</div>
                  ))}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-outline" onClick={() => setShowUpload(false)}>Cancel</button>
              <button className="btn-gold" onClick={submitArticle} disabled={!articleForm.title || !articleForm.content || saving}>
                {saving ? "Publishing…" : "Publish Article"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );

  const renderEditProspectModal = () => {
    if (!editingProspect) return null;
    return (
      <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowEditProspect(false)}>
        <div className="modal modal-lg">
          <div className="modal-header"><div className="modal-title">Edit — {editingProspect.name}</div><button className="modal-close" onClick={() => setShowEditProspect(false)}>✕</button></div>
          <div className="modal-body">
            <div className="form-row">
              <div className="form-group"><label className="form-label">Name</label><input className="form-input" value={editingProspect.name} onChange={e => setEditingProspect(p => ({ ...p, name: e.target.value }))} /></div>
              <div className="form-group"><label className="form-label">School</label><input className="form-input" value={editingProspect.school} onChange={e => setEditingProspect(p => ({ ...p, school: e.target.value }))} /></div>
            </div>
            <div className="form-row-3">
              <div className="form-group"><label className="form-label">Position</label><input className="form-input" value={editingProspect.pos} onChange={e => setEditingProspect(p => ({ ...p, pos: e.target.value }))} /></div>
              <div className="form-group"><label className="form-label">Rank</label><input className="form-input" type="number" min={1} max={75} value={editingProspect.rank} onChange={e => setEditingProspect(p => ({ ...p, rank: e.target.value }))} /></div>
              <div className="form-group">
                <label className="form-label">Tier</label>
                <select className="form-select" value={editingProspect.tier} onChange={e => setEditingProspect(p => ({ ...p, tier: e.target.value }))}>
                  {Object.keys(TIER_LABELS).map(t => <option key={t} value={t}>Tier {t}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Grade: <span style={{ color: "var(--gold)", fontFamily: "'Bebas Neue',sans-serif", fontSize: 22 }}>{editingProspect.grade}</span></label>
              <input className="range-input" type="range" min={1} max={99} value={editingProspect.grade} onChange={e => setEditingProspect(p => ({ ...p, grade: Number(e.target.value) }))} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)", fontFamily: "'Barlow Condensed',sans-serif", marginTop: 4 }}>
                <span>1 — UDFA</span><span>50 — Day 2</span><span>80 — Round 1</span><span>99 — Elite</span>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn-outline" onClick={() => setShowEditProspect(false)}>Cancel</button>
            <button className="btn-gold" onClick={saveProspect} disabled={saving}>{saving ? "Saving…" : "Save Changes"}</button>
          </div>
        </div>
      </div>
    );
  };

  const renderWriteupModal = () => {
    if (!writeupProspect) return null;
    return (
      <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowWriteup(false)}>
        <div className="modal modal-lg">
          <div className="modal-header"><div className="modal-title">Writeup — {writeupProspect.name}</div><button className="modal-close" onClick={() => setShowWriteup(false)}>✕</button></div>
          <div className="modal-body">
            <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16, lineHeight: 1.6 }}>
              Write your scouting report for {writeupProspect.name}. This displays publicly when visitors click on this prospect.
            </p>
            <div className="form-group">
              <label className="form-label">Scouting Report</label>
              <textarea className="form-textarea" style={{ minHeight: 240 }}
                placeholder={`Break down ${writeupProspect.name}'s strengths, weaknesses, NFL fit, comparables, and projection…`}
                value={writeupProspect.writeup}
                onChange={e => setWriteupProspect(p => ({ ...p, writeup: e.target.value }))} />
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn-outline" onClick={() => setShowWriteup(false)}>Cancel</button>
            <button className="btn-gold" onClick={saveWriteup} disabled={saving}>{saving ? "Saving…" : "Save Writeup"}</button>
          </div>
        </div>
      </div>
    );
  };

  const renderAddHistoricalModal = () => (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowAddHistorical(false)}>
      <div className="modal modal-lg">
        <div className="modal-header"><div className="modal-title">Add Historical Prospect</div><button className="modal-close" onClick={() => setShowAddHistorical(false)}>✕</button></div>
        <div className="modal-body">
          <div className="form-row">
            <div className="form-group"><label className="form-label">Prospect Name *</label><input className="form-input" placeholder="e.g. Caleb Williams" value={historicalForm.name} onChange={e => setHistoricalForm(f => ({ ...f, name: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">School</label><input className="form-input" placeholder="e.g. USC" value={historicalForm.school} onChange={e => setHistoricalForm(f => ({ ...f, school: e.target.value }))} /></div>
          </div>
          <div className="form-row-3">
            <div className="form-group"><label className="form-label">Draft Year</label><input className="form-input" type="number" min={2000} max={2030} value={historicalForm.year} onChange={e => setHistoricalForm(f => ({ ...f, year: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Position</label><input className="form-input" placeholder="QB" value={historicalForm.pos} onChange={e => setHistoricalForm(f => ({ ...f, pos: e.target.value }))} /></div>
            <div className="form-group">
              <label className="form-label">My Tier</label>
              <select className="form-select" value={historicalForm.tier} onChange={e => setHistoricalForm(f => ({ ...f, tier: e.target.value }))}>
                {Object.keys(TIER_LABELS).map(t => <option key={t} value={t}>Tier {t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">My Rank</label><input className="form-input" type="number" min={1} placeholder="e.g. 3" value={historicalForm.my_rank} onChange={e => setHistoricalForm(f => ({ ...f, my_rank: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Actual Draft Pick #</label><input className="form-input" type="number" min={1} placeholder="e.g. 1" value={historicalForm.actual_pick} onChange={e => setHistoricalForm(f => ({ ...f, actual_pick: e.target.value }))} /></div>
          </div>
          <div className="form-group"><label className="form-label">NFL Team</label><input className="form-input" placeholder="e.g. Chicago Bears" value={historicalForm.team} onChange={e => setHistoricalForm(f => ({ ...f, team: e.target.value }))} /></div>
          <div className="form-group"><label className="form-label">Career Outcome / Notes</label><textarea className="form-textarea" style={{ minHeight: 80 }} placeholder="How did they perform? Were your expectations met?" value={historicalForm.outcome} onChange={e => setHistoricalForm(f => ({ ...f, outcome: e.target.value }))} /></div>
          <div className="form-group">
            <label className="form-label">Accuracy Assessment</label>
            <div style={{ display: "flex", gap: 12 }}>
              {["hit", "miss"].map(v => (
                <div key={v} onClick={() => setHistoricalForm(f => ({ ...f, accuracy: v }))}
                  style={{ flex: 1, border: `2px solid ${historicalForm.accuracy === v ? (v === "hit" ? "#4caf7d" : "#ff4444") : "var(--border)"}`, padding: "12px 16px", cursor: "pointer", background: historicalForm.accuracy === v ? `rgba(${v === "hit" ? "76,175,125" : "255,68,68"},.1)` : "var(--dark2)", transition: "all .2s" }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: v === "hit" ? "#4caf7d" : "#ff4444", letterSpacing: ".06em" }}>{v === "hit" ? "✓ Accurate Call" : "✗ Miss"}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", fontFamily: "'Barlow Condensed',sans-serif", marginTop: 3 }}>{v === "hit" ? "My tier/rank was correct" : "I was off on this one"}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-outline" onClick={() => setShowAddHistorical(false)}>Cancel</button>
          <button className="btn-gold" onClick={submitHistorical} disabled={!historicalForm.name || saving}>{saving ? "Saving…" : "Add to Database"}</button>
        </div>
      </div>
    </div>
  );

  const renderDeleteConfirm = () => (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowDeleteConfirm(null)}>
      <div className="modal modal-sm">
        <div className="modal-header"><div className="modal-title" style={{ color: "#ff4444" }}>Delete Article</div><button className="modal-close" onClick={() => setShowDeleteConfirm(null)}>✕</button></div>
        <div className="modal-body"><p style={{ color: "#c8d0d8", fontSize: 14, lineHeight: 1.6 }}>Are you sure you want to permanently delete this article? This cannot be undone.</p></div>
        <div className="modal-footer">
          <button className="btn-outline" onClick={() => setShowDeleteConfirm(null)}>Cancel</button>
          <button className="btn-danger" onClick={() => deleteArticle(showDeleteConfirm)} disabled={saving}>{saving ? "Deleting…" : "Delete Permanently"}</button>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════════════════════════════════════════
  // LAYOUT
  // ══════════════════════════════════════════════════════════════════════════
  return (
    <>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", background: "var(--dark)" }}>
        <div className="ticker-bar">
          <div className="ticker-inner">
            <span className="ticker-label">BREAKING</span>
            <span>{tickerItems[ticker]}</span>
          </div>
        </div>

        <header className="header">
          <div className="header-top">
            <div className="logo" onClick={() => setPage("home")}>GRIDIRON<span>REPORT</span></div>
            <nav className="nav">
              {[["home","Home"],["articles","Articles"],["prospects","Prospects"],["historical","Historical DB"],["teams","Teams"]].map(([id, label]) => (
                <button key={id} className={`nav-btn ${page === id || (page === "article" && id === "articles") ? "active" : ""}`} onClick={() => setPage(id)}>{label}</button>
              ))}
            </nav>
            <div className="header-actions">
              {isAdmin ? (
                <>
                  <span className="admin-badge">🔐 Admin</span>
                  {page === "articles" && <button className="btn-gold" onClick={() => setShowUpload(true)}>+ Publish</button>}
                  <button className="btn-outline" onClick={() => setIsAdmin(false)}>Logout</button>
                </>
              ) : (
                <button className="btn-outline" onClick={() => setShowLoginModal(true)}>Admin Login</button>
              )}
            </div>
          </div>
        </header>

        <main>
          {page === "home" && renderHome()}
          {page === "articles" && renderArticles()}
          {page === "article" && renderArticlePage()}
          {page === "prospects" && renderProspects()}
          {page === "historical" && renderHistorical()}
          {page === "teams" && renderTeams()}
        </main>

        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-logo">GRIDIRON REPORT</div>
            <div className="footer-copy">© 2026 Gridiron Report · Your Football Authority</div>
          </div>
        </footer>

        {showLoginModal && renderLoginModal()}
        {showUpload && isAdmin && renderUploadModal()}
        {showEditProspect && isAdmin && renderEditProspectModal()}
        {showWriteup && isAdmin && renderWriteupModal()}
        {showAddHistorical && isAdmin && renderAddHistoricalModal()}
        {showDeleteConfirm && isAdmin && renderDeleteConfirm()}
        {toast && <Toast msg={toast.msg} type={toast.type} />}
      </div>
    </>
  );
}