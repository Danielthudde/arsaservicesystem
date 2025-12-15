
import { loadDB, saveDB, resetDB, getLastUpdated } from "./storage.js";
import { SEED_DB } from "./seed.js";
import { qs, qsa, badgeToday } from "./utils.js";

export function ensureDB(){
  let db = loadDB();
  if(!db){
    resetDB(SEED_DB);
    db = loadDB();
  }
  return db;
}

export function wireLayout(){
  // active nav by path
  const path = location.pathname.split("/").pop() || "index.html";
  qsa(".nav a").forEach(a=>{
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });

  // last updated badge
  const last = getLastUpdated();
  const badge = qs("#lastUpdated");
  if(badge) badge.textContent = badgeToday(last);

  // top search → search.html?q=...
  const input = qs("#globalSearch");
  if(input){
    input.addEventListener("keydown", (e)=>{
      if(e.key === "Enter"){
        const q = input.value.trim();
        if(!q) return;
        location.href = `search.html?q=${encodeURIComponent(q)}`;
      }
    });
  }

  // reset db (dev)
  const resetBtn = qs("#resetDbBtn");
  if(resetBtn){
    resetBtn.addEventListener("click", ()=>{
      resetDB(SEED_DB);
      location.reload();
    });
  }
}

export function updateDB(mutator){
  const db = ensureDB();
  const updated = mutator(structuredClone(db)) || db;
  saveDB(updated);
  return updated;
}
