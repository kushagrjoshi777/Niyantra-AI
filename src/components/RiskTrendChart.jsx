import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts'
import { INDUSTRY_CONFIG } from '../lib/riskEngine'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#FAF7F0] p-4 border border-[#C8B89A] flex flex-col gap-2 min-w-[140px]">
      <p className="section-label mb-1">{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-none" style={{ background: p.color }} />
            <span className="font-sans text-[10px] uppercase font-bold text-text-secondary">{p.dataKey}</span>
          </div>
          <span className="metric-number text-sm" style={{ color: p.color }}>{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function RiskTrendChart({ riskHistory }) {
  if (!riskHistory || riskHistory.length < 2) {
    return (
      <div className="panel-base flex items-center justify-center h-[500px] bg-[#FAF7F0]">
        <p className="section-label opacity-70 font-bold">Generating Historical Mesh…</p>
      </div>
    )
  }

  const industries = Object.values(INDUSTRY_CONFIG)

  return (
    <div className="panel-base flex flex-col h-full bg-[#FAF7F0]">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E0D8C8]">
        <h3 className="section-label">Temporal Risk Delta</h3>
        <div className="flex items-center gap-6">
          {industries.map(cfg => (
            <div key={cfg.id} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-none" style={{ background: cfg.color }} />
              <span className="section-label text-[7px]">{cfg.label.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={riskHistory} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
            <defs>
              {industries.map(cfg => (
                <linearGradient key={cfg.id} id={`grad-${cfg.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={cfg.color} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={cfg.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>

            <CartesianGrid stroke="#C8B89A" strokeOpacity={0.15} vertical={false} />

            <XAxis
              dataKey="time"
              tick={{ fill: '#1a1a16', fillOpacity: 0.6, fontSize: 9, fontFamily: 'Inter', fontWeight: 600 }}
              axisLine={{ stroke: '#C8B89A', strokeOpacity: 0.3 }}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#1a1a16', fillOpacity: 0.6, fontSize: 9, fontFamily: 'Inter', fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#C8B89A', strokeWidth: 1 }} />

            {industries.map(cfg => (
              <Area
                key={cfg.id}
                type="monotone"
                dataKey={cfg.id}
                stroke={cfg.color}
                strokeWidth={1.5}
                fill={`url(#grad-${cfg.id})`}
                dot={false}
                activeDot={{ r: 3, fill: cfg.color, stroke: '#FAF7F0', strokeWidth: 2 }}
                isAnimationActive={true}
                animationDuration={600}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 flex justify-between items-center opacity-70 font-bold">
        <span className="section-label text-[7px]">Standard Deviation: High</span>
        <span className="section-label text-[7px]">Data Fidelity: 99.8%</span>
      </div>
    </div>
  )
}
