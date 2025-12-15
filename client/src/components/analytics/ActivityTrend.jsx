import React from 'react'

export default function ActivityTrend({data, width=600, height=160}){
  if(!data || data.length===0) return <div className="p-4">No activity</div>

  const max = Math.max(...data.map(d=>d.count), 1);
  const padding = 12;
  const w = width;
  const h = height;
  const stepX = (w - padding*2) / (data.length - 1);

  const points = data.map((d,i)=>{
    const x = padding + i * stepX;
    const y = padding + (1 - d.count / max) * (h - padding*2);
    return [x,y];
  });

  const path = points.map((p,i)=> (i===0?`M ${p[0]} ${p[1]}`:`L ${p[0]} ${p[1]}`)).join(' ');

  const areaPath = path + ` L ${padding + (data.length-1)*stepX} ${h-padding} L ${padding} ${h-padding} Z`;

  return (
    <div className="bg-slate-800 rounded-xl p-4">
      <h3 className="text-sky-300 font-semibold mb-2">Activity Trend</h3>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="160" preserveAspectRatio="none">
        <defs>
          <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#g1)" />
        <path d={path} fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p,i)=>(
          <circle key={i} cx={p[0]} cy={p[1]} r={2.5} fill="#06b6d4" />
        ))}
      </svg>
    </div>
  )
}
