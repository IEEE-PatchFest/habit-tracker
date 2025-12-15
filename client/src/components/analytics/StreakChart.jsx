import React from 'react'

export default function StreakChart({items}){
  if(!items || items.length===0) return <div className="p-4">No streaks</div>
  const max = Math.max(...items.map(i=>i.streak),1);
  return (
    <div className="bg-slate-800 rounded-xl p-4">
      <h3 className="text-sky-300 font-semibold mb-2">Streaks</h3>
      <div className="space-y-2">
        {items.map(it=> (
          <div key={it.id} className="flex items-center gap-3">
            <div className="flex-1 text-sm text-slate-300 truncate">{it.title}</div>
            <div className="w-48 bg-slate-700 rounded-full h-3 overflow-hidden">
              <div style={{width: `${(it.streak/max)*100}%`}} className="h-3 bg-emerald-400"></div>
            </div>
            <div className="w-12 text-right text-sky-300 font-semibold">{it.streak}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
