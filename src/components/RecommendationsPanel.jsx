import React from 'react'

const PRIORITY_STYLES = {
  Urgent: { color: '#8A4A3A', bg: 'rgba(138, 74, 58, 0.05)', border: 'rgba(138, 74, 58, 0.2)' },
  High:   { color: '#B89A4A', bg: 'rgba(184, 154, 74, 0.05)',  border: 'rgba(184, 154, 74, 0.2)' },
  Medium: { color: '#C8A87A', bg: 'rgba(200, 168, 122, 0.05)', border: 'rgba(200, 168, 122, 0.2)' },
  Low:    { color: '#4A7A4A', bg: 'rgba(74, 122, 74, 0.05)',  border: 'rgba(74, 122, 74, 0.2)' },
  Info:   { color: '#7A7268', bg: 'rgba(122, 114, 104, 0.05)', border: 'rgba(122, 114, 104, 0.2)' },
}

export default function RecommendationsPanel({ recommendations }) {
  if (!recommendations || recommendations.length === 0) return null

  return (
    <div className="panel-base flex flex-col h-full bg-[#FAF7F0]">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E0D8C8]">
        <h3 className="section-label text-[#1a1a16]">Proactive Mitigation</h3>
        <span className="section-label text-[8px] opacity-70 italic font-bold">Generated Intelligence</span>
      </div>


      <div className="space-y-4 flex-1 overflow-y-auto pr-2 scrollbar-custom">
        {recommendations.map((rec) => {
          const style = PRIORITY_STYLES[rec.priority] || PRIORITY_STYLES.Info
          return (
            <div
              key={rec.text}
              className="group flex flex-col p-4 bg-[#F5F0E8] border border-[#C8B89A] border-l-[3px] transition-all"
              style={{ borderLeftColor: style.color }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                   <span className="text-xl grayscale group-hover:grayscale-0 transition-all">{rec.icon}</span>
                   <span className="font-sans text-[8px] tracking-[0.2em] font-bold uppercase" style={{ color: style.color }}>
                     {rec.priority} PRIORITY
                   </span>
                </div>
              </div>
              <p className="font-sans text-[11px] leading-relaxed text-text-primary uppercase tracking-wide font-medium">
                {rec.text}
              </p>
            </div>
          )
        })}
      </div>

      <div className="mt-8 pt-4 border-t border-[#E0D8C8] flex justify-center">
        <span className="section-label text-[7px] opacity-70 uppercase tracking-[0.3em] font-bold">
          Niyantra Decision Support Mesh
        </span>
      </div>
    </div>
  )
}
