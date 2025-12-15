import React, {useMemo, useState} from 'react'
import { useOutletContext } from 'react-router-dom'
import { formatISO, completionsPerDay, streaksDistribution, heatmapData } from '../utils/analytics'
import ActivityTrend from '../components/analytics/ActivityTrend'
import StreakChart from '../components/analytics/StreakChart'
import Heatmap from '../components/analytics/Heatmap'

export default function Analytics(){
  const {habits} = useOutletContext();
  const today = new Date();
  const defaultEnd = formatISO(today);
  const defaultStart = formatISO(new Date(today.getFullYear(), today.getMonth(), today.getDate()-29));
  const [start, setStart] = useState(defaultStart);
  const [end, setEnd] = useState(defaultEnd);

  const rangeData = useMemo(()=> completionsPerDay(habits, start, end), [habits, start, end]);
  const streaks = useMemo(()=> streaksDistribution(habits), [habits]);
  const heat = useMemo(()=> heatmapData(habits, start, end), [habits, start, end]);

  return (
    <div className="p-4">
      <h2 className="text-3xl font-extrabold text-sky-300 mb-4">Analytics</h2>

      <div className="flex gap-3 items-center mb-4">
        <label className="text-sm text-slate-400">From</label>
        <input type="date" value={start} onChange={e=>setStart(e.target.value)} className="p-2 rounded-md bg-slate-800 border border-slate-700" />
        <label className="text-sm text-slate-400">To</label>
        <input type="date" value={end} onChange={e=>setEnd(e.target.value)} className="p-2 rounded-md bg-slate-800 border border-slate-700" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ActivityTrend data={rangeData} />
          <div className="mt-4">
            <Heatmap data={heat} />
          </div>
        </div>

        <div>
          <StreakChart items={streaks} />
        </div>
      </div>
    </div>
  )
}
