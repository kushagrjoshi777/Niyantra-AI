import React from 'react'

export default function IndustryRiskPanel({ industries }) {
  if (!industries) return null

  return (
    <div className="panel-base flex flex-col h-full bg-[#FAF7F0]">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E0D8C8]">
        <h3 className="section-label">Sector Risk Analysis</h3>
        <span className="font-sans text-[8px] tracking-[0.1em] uppercase text-text-muted">Live Matrix_V2</span>
      </div>

      <div className="space-y-10 flex-1 overflow-y-auto pr-2 scrollbar-custom">
        {Object.values(industries).map((industry) => (
          <div key={industry.id} className="group cursor-default">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                 <span className="text-lg opacity-60 grayscale group-hover:grayscale-0 transition-all font-sans">{industry.icon}</span>
                 <span className="font-sans text-[11px] font-medium tracking-wide text-text-primary">{industry.label}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="metric-number text-xl font-display">{industry.score}</span>
                <span className="font-sans text-[8px] text-text-muted uppercase">Risk</span>
              </div>
            </div>

            {/* Custom 1px/3px Track Bar System */}
            <div className="relative w-full h-[3px] flex items-center">
              {/* The 1px Gray Track */}
              <div className="absolute w-full h-[1px] bg-[#E0D8C8]" />
              {/* The 3px Status Fill */}
              <div 
                className="absolute h-[3px] transition-all duration-700 ease-out"
                style={{ 
                  width: `${industry.score}%`, 
                  backgroundColor: industry.color 
                }} 
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-[#E0D8C8] flex justify-between items-center">
        <div className="flex gap-4">
           {['food', 'electronics', 'pharma'].map(id => (
             <div key={id} className="flex items-center gap-1.5 opacity-70 transition-all">
               <div className="w-1.5 h-1.5 rounded-none" style={{ backgroundColor: industries[id]?.color }} />
               <span className="section-label text-[7px] font-bold">{id}</span>
             </div>
           ))}
        </div>
        <span className="section-label text-[8px] opacity-70 italic font-bold">Aggregated Macro Vectors</span>

      </div>
    </div>
  )
}
