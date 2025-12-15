import React from 'react'

export default function Heatmap({data, columns=7}){
  if(!data || data.length===0) return <div className="p-4">No data</div>
  const rows = [];
  for(let i=0;i<data.length;i+=columns){
    rows.push(data.slice(i,i+columns));
  }

  const max = Math.max(...data.map(d=>d.count),1);

  return (
    <div className="bg-slate-800 rounded-xl p-4">
      <h3 className="text-sky-300 font-semibold mb-2">Activity Heatmap</h3>
      <div className="space-y-1">
        {rows.map((r,ri)=> (
          <div key={ri} className="flex gap-1">
            {r.map((cell,ci)=>{
              const intensity = cell.count === 0 ? 0 : Math.round((cell.count/max)*9);
              const bg = intensity === 0 ? 'bg-slate-700' : `bg-sky-500 bg-opacity-${Math.min(90, intensity*10)}`;
              return (
                <div key={ci} title={`${cell.date}: ${cell.count}`} className={`w-6 h-6 rounded-sm ${bg} flex items-center justify-center text-xs text-white`}></div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
