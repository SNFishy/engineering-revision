// EngRev game layer: badges, weekly quests, spaced review scheduling.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U, S = ER.S;

  const T = () => ER.totals();
  const tPlayed = () => Object.keys(S.trainers).filter(k => S.trainers[k].plays > 0).length;
  const tPerfect = () => Object.values(S.trainers).filter(t => t.best === 10).length;
  const fieldTrainersPlayed = f => (ER.trainers[f] || []).filter(t => S.trainers[t.id] && S.trainers[t.id].plays).length;
  const chRead = f => (ER.notes[f] || []).filter(c => S.chapters[f + "/" + c.id]).length;
  const cardsKnown = () => Object.values(S.cards).filter(c => c.int >= 7).length;

  ER.BADGES = [
    { id: "first", e: "🔩", n: "First Bolt", d: "Answer your first question", t: () => T().ans >= 1 },
    { id: "q100", e: "🧮", n: "Century", d: "Answer 100 questions", t: () => T().ans >= 100 },
    { id: "q500", e: "📊", n: "Number Cruncher", d: "Answer 500 questions", t: () => T().ans >= 500 },
    { id: "q2000", e: "🏭", n: "Production Line", d: "Answer 2,000 questions", t: () => T().ans >= 2000 },
    { id: "perfect", e: "🎯", n: "Tight Tolerance", d: "Score 10/10 in a trainer", t: () => tPerfect() >= 1 },
    { id: "perfect10", e: "💎", n: "Zero Defects", d: "10/10 in ten different trainers", t: () => tPerfect() >= 10 },
    { id: "t25", e: "🧰", n: "Toolbox", d: "Try 25 different trainers", t: () => tPlayed() >= 25 },
    { id: "t100", e: "🏆", n: "Every Tool in the Shop", d: "Try 100 different trainers", t: () => tPlayed() >= 100 },
    { id: "mech", e: "✈️", n: "Flight Ready", d: "Try every Mechanical & Aerospace trainer", t: () => fieldTrainersPlayed("mech") >= 25 },
    { id: "civil", e: "🌉", n: "Bridge Builder", d: "Try every Civil & Structural trainer", t: () => fieldTrainersPlayed("civil") >= 25 },
    { id: "elec", e: "🔌", n: "Live Wire", d: "Try every Electrical & Electronics trainer", t: () => fieldTrainersPlayed("elec") >= 25 },
    { id: "robo", e: "🦾", n: "Servo Master", d: "Try every Robotics trainer", t: () => fieldTrainersPlayed("robo") >= 25 },
    { id: "cadt", e: "📐", n: "Fully Constrained", d: "Try every CAD trainer", t: () => fieldTrainersPlayed("cad") >= (ER.trainers.cad || []).length && (ER.trainers.cad || []).length > 0 },
    { id: "read1", e: "📖", n: "Bookworm", d: "Finish reading a chapter", t: () => Object.keys(S.chapters).length >= 1 },
    { id: "readall", e: "📚", n: "Read the Manual", d: "Read every chapter in one field", t: () => ER.fields.some(f => (ER.notes[f.id] || []).length && chRead(f.id) >= ER.notes[f.id].length) },
    { id: "cards50", e: "🗂️", n: "Card Shark", d: "Get 50 flashcards to a week-long interval", t: () => cardsKnown() >= 50 },
    { id: "daily", e: "⭐", n: "Daily Habit", d: "Finish a Daily 10", t: () => Object.values(S.days).some(d => d.daily) },
    { id: "streak3", e: "🔥", n: "On a Roll", d: "Study 3 days in a row", t: () => ER.streak() >= 3 },
    { id: "streak7", e: "🌋", n: "Week of Work", d: "Study 7 days in a row", t: () => ER.streak() >= 7 },
    { id: "streak30", e: "☄️", n: "Unstoppable", d: "Study 30 days in a row", t: () => ER.streak() >= 30 },
    { id: "hour", e: "⏱️", n: "Clocked In", d: "Study for an hour in total", t: () => T().secs >= 3600 },
    { id: "hours10", e: "🕰️", n: "Overtime", d: "Study for 10 hours in total", t: () => T().secs >= 36000 },
    { id: "mock", e: "📝", n: "Exam Conditions", d: "Finish a mock exam", t: () => Object.values(S.days).some(d => d.k_mock) },
    { id: "mock80", e: "🥇", n: "First-Class", d: "Score 80%+ on a mock exam", t: () => (S.mocks || []).some(m => m.pct >= 80) },
    { id: "allfields", e: "🌐", n: "Polymath", d: "Answer questions in all five areas", t: () => ER.fields.every(f => (T().f[f.id] || {}).ans > 0) },
    { id: "lvl5", e: "🎖️", n: "Level 5", d: "Reach level 5", t: () => ER.levelInfo().lvl >= 5 },
    { id: "lvl15", e: "👑", n: "Level 15", d: "Reach level 15", t: () => ER.levelInfo().lvl >= 15 },
  ];
  let checking = false;
  ER.checkBadges = () => {
    if (checking) return; checking = true;
    try {
      for (const b of ER.BADGES) if (!S.badges[b.id]) { let ok = false; try { ok = b.t(); } catch (e) {} if (ok) { S.badges[b.id] = U.today(); ER.toast(b.e + " Badge: " + b.n); S.xp += 25; ER.day().xp += 25; } }
      ER.save();
    } finally { checking = false; }
  };

  // ---------- weekly quests ----------
  const QPOOL = [
    { id: "ans50", n: "Answer 50 questions", goal: 50, ic: "❓", v: w => w.ans },
    { id: "ans100", n: "Answer 100 questions", goal: 100, ic: "❓", v: w => w.ans },
    { id: "focus2", n: "Study for 2 hours", goal: 120, ic: "⏱", v: w => Math.floor(w.secs / 60) },
    { id: "trainers10", n: "Finish 10 trainer rounds", goal: 10, ic: "🎯", v: w => w.k_trainer || 0 },
    { id: "daily5", n: "Finish the Daily 10 on 5 days", goal: 5, ic: "⭐", v: w => w.daily || 0 },
    { id: "cards40", n: "Review 40 flashcards", goal: 40, ic: "🗂", v: w => w.k_card || 0 },
    { id: "qb30", n: "Answer 30 Question Bank questions", goal: 30, ic: "📋", v: w => w.k_qb || 0 },
    { id: "mock1", n: "Finish a mock exam", goal: 1, ic: "📝", v: w => w.k_mockdone || 0 },
    { id: "ok40", n: "Get 40 answers right", goal: 40, ic: "✅", v: w => w.ok },
  ];
  ER.weekly = () => {
    const wk = U.weekKey();
    const h = U.hash(wk);
    const picks = []; let k = h;
    while (picks.length < 3) { const q = QPOOL[k % QPOOL.length]; if (!picks.includes(q)) picks.push(q); k = Math.floor(k / 7) + 13; }
    const w = { ans: 0, ok: 0, secs: 0 };
    for (let d = 0; d < 7; d++) { const day = S.days[U.addDays(wk, d)]; if (!day) continue; for (const key in day) if (typeof day[key] === "number") w[key] = (w[key] || 0) + day[key]; }
    return picks.map(q => { const v = Math.min(q.goal, q.v(w)); const done = v >= q.goal; const qk = wk + ":" + q.id; if (done && !S.quests[qk]) { S.quests[qk] = 1; S.xp += 50; ER.toast("🏁 Quest complete: " + q.n + " (+50 XP)"); ER.save(); } return Object.assign({ v, done }, q); });
  };

  // ---------- spaced review (SM-2 style) ----------
  ER.dueCards = (field) => {
    const today = U.today();
    const all = field ? (ER.cards[field] || []) : ER.fields.flatMap(f => ER.cards[f.id] || []);
    const due = all.filter(c => S.cards[c.id] && S.cards[c.id].due <= today);
    const fresh = all.filter(c => !S.cards[c.id]);
    return { due, fresh, all };
  };
  ER.gradeCard = (c, g) => { // g: 0 again, 1 hard, 2 good, 3 easy
    const r = S.cards[c.id] || { ef: 2.5, int: 0, reps: 0 };
    if (g === 0) { r.reps = 0; r.int = 0; r.ef = Math.max(1.3, r.ef - 0.2); }
    else {
      r.reps++;
      r.int = r.reps === 1 ? (g === 3 ? 3 : 1) : r.reps === 2 ? (g === 1 ? 3 : 6) : Math.round(r.int * (g === 1 ? 1.2 : g === 3 ? r.ef * 1.3 : r.ef));
      r.ef = Math.max(1.3, r.ef + (g === 1 ? -0.15 : g === 3 ? 0.15 : 0));
    }
    r.due = U.addDays(U.today(), r.int); r.last = U.today();
    S.cards[c.id] = r;
    ER.answer(c.field, g >= 2, "card");
    ER.addXP(g >= 2 ? 2 : 1, "card");
  };
})();
