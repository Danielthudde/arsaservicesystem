
export function qs(sel, el=document){ return el.querySelector(sel); }
export function qsa(sel, el=document){ return Array.from(el.querySelectorAll(sel)); }

export function fmtDate(d){
  if (!d) return "";
  const dt = (d instanceof Date) ? d : new Date(d);
  if (Number.isNaN(dt.getTime())) return "";
  const yyyy = dt.getFullYear();
  const mm = String(dt.getMonth()+1).padStart(2,"0");
  const dd = String(dt.getDate()).padStart(2,"0");
  return `${yyyy}-${mm}-${dd}`;
}

export function humanDate(d){
  if (!d) return "—";
  const dt = (d instanceof Date) ? d : new Date(d);
  if (Number.isNaN(dt.getTime())) return "—";
  return dt.toLocaleDateString(undefined, { year:"numeric", month:"short", day:"2-digit" });
}

export function escapeHTML(str=""){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

export function toast(msg){
  let el = document.querySelector(".toast");
  if(!el){
    el = document.createElement("div");
    el.className="toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(()=> el.classList.remove("show"), 2200);
}

export function badgeToday(lastUpdated){
  if(!lastUpdated) return "—";
  const now = new Date();
  const sameDay = now.toDateString() === lastUpdated.toDateString();
  return sameDay ? "Today" : lastUpdated.toLocaleDateString();
}

export function statusClass(status){
  const s = (status||"").toLowerCase();
  if (s.includes("done") || s.includes("closed")) return "success";
  if (s.includes("wait")) return "warn";
  if (s.includes("cancel")) return "danger";
  if (s.includes("progress")) return "";
  if (s.includes("open")) return "";
  return "";
}

export function priorityClass(priority){
  const p = (priority||"").toLowerCase();
  if (p.includes("high")) return "danger";
  if (p.includes("medium")) return "warn";
  if (p.includes("low")) return "success";
  return "";
}
