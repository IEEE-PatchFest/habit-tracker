export function formatISO(d){
  const date = d instanceof Date ? d : new Date(d);
  return date.toISOString().split('T')[0];
}

export function dateRange(startISO, endISO){
  const out = [];
  const s = new Date(startISO);
  const e = new Date(endISO);
  for(let d = new Date(s); d <= e; d.setDate(d.getDate()+1)){
    out.push(formatISO(new Date(d)));
  }
  return out;
}

export function completionsPerDay(habits, startISO, endISO){
  const range = dateRange(startISO, endISO);
  const map = Object.fromEntries(range.map(d=>[d,0]));
  habits.forEach(h=>{
    if(!h.progress || !Array.isArray(h.progress)) return;
    h.progress.forEach(p => {
      const iso = p;
      if(map.hasOwnProperty(iso)) map[iso]++;
    });
  });
  return range.map(d => ({date:d, count: map[d] || 0}));
}

export function streaksDistribution(habits){
  return habits.map(h => ({id: h.id, title: h.title, streak: h.currentStreak || 0}));
}

export function heatmapData(habits, startISO, endISO){
  const arr = completionsPerDay(habits, startISO, endISO);
  return arr;
}
