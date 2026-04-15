import React from 'react'

export default function FinancialRiskPanel({ financialRisk }) {
  if (!financialRisk) return null
  const { min, max } = financialRisk
  
  const formatCurrency = (val) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`
    return `$${val.toFixed(0)}`
  }

  const avgLoss = (min + max) / 2
  const riskColor = avgLoss > 10000000 ? '#8A4A3A' : avgLoss > 5000000 ? '#B89A4A' : '#4A7A4A'

  return (
    <div className="panel-base flex flex-col h-full bg-[#FAF7F0]">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E0D8C8]">
        <h3 className="section-label">Financial Exposure Mesh</h3>
        <span className="section-label text-[8px] opacity-70 italic font-bold">Real-Time VAR Model</span>
      </div>

      <div className="flex flex-col gap-6 flex-1">
        <div className="flex flex-col gap-2">
          <span className="section-label text-[#8a8272]">Revenue-at-Risk</span>
          <div className="flex items-baseline gap-4">
            <span className="metric-number text-5xl text-[#1a1a16] tracking-tighter">
              {formatCurrency(min)}
            </span>
            <span className="font-display text-2xl text-[#1a1a16] opacity-30">—</span>
            <span className="metric-number text-5xl tracking-tighter" style={{ color: riskColor }}>
              {formatCurrency(max)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-4 pt-6 border-t border-[#E0D8C8]">
          <div className="flex flex-col gap-2">
            <span className="section-label">Daily Baseline</span>
            <span className="metric-number text-2xl text-text-primary">$4.2M</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="section-label font-bold text-[#8A4A3A]">Projected Margin Delta</span>
            <span className="metric-number text-2xl" style={{ color: riskColor }}>-2.4%</span>
          </div>
        </div>
      </div>

      {/* Institutional Progress Track */}
      <div className="mt-10 relative h-[3px] flex items-center">
        <div className="absolute w-full h-[1px] bg-[#E0D8C8]" />
        <div 
          className="absolute h-[3px] transition-all duration-1000 ease-out"
          style={{ 
            width: `${Math.min(100, (avgLoss / 20000000) * 100)}%`, 
            backgroundColor: riskColor 
          }} 
        />
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-[#B89A4A] rounded-none opacity-60 animate-pulse" />
          <span className="font-sans text-[8px] text-[#1a1a16] opacity-60 uppercase tracking-widest font-bold">
            Alpha_VAR Simulation Active
          </span>
        </div>
        <span className="metric-number text-[10px] text-[#1a1a16] opacity-60 font-bold uppercase tracking-tight">
          ISO-31000 Compliant
        </span>
      </div>
    </div>
  )
}
