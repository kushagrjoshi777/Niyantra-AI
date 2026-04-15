import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cloud, Thermometer, Truck, Newspaper, RefreshCw, AlertTriangle, ExternalLink } from 'lucide-react'

function DataCard({ icon, label, value, sub, color, updating, source }) {
  return (
    <div className="p-6 bg-[#F5F0E8] border border-[#C8B89A] flex flex-col gap-4 relative">
      {source && (
        <div className="absolute top-0 right-0 border-l border-b border-[#C8B89A] px-2 py-0.5 bg-[#FAF7F0]">
          <span className="section-label text-[6px] tracking-widest">{source}</span>
        </div>
      )}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-[#1a1a16] opacity-60 grayscale">
            {icon}
          </div>
          <span className="section-label text-[9px]">{label}</span>
        </div>
        {updating && <RefreshCw size={10} className="text-[#B89A4A] animate-spin" />}
      </div>
      <div>
        <div className="metric-number text-2xl text-[#1a1a16] leading-none mb-1">{value}</div>
        {sub && <div className="font-sans text-[9px] uppercase tracking-wider text-text-muted font-bold">{sub}</div>}
      </div>
    </div>
  )
}

function NewsKeyword({ keyword }) {
  return (
    <span className="px-2 py-0.5 border border-[#C8B89A] text-[7px] font-bold uppercase tracking-widest bg-[#FAF7F0] text-text-secondary">
      {keyword}
    </span>
  )
}

export default function LiveDataPanel({ liveData, lastUpdated }) {
  if (!liveData) {
    return (
      <div className="panel-base flex items-center justify-center h-[500px] bg-[#FAF7F0]">
        <div className="flex items-center gap-3">
          <RefreshCw size={14} className="animate-spin text-[#B89A4A]" />
          <span className="section-label opacity-70 uppercase tracking-[0.2em] font-bold">Synchronizing Telemetry…</span>
        </div>
      </div>
    )
  }

  const { weather, traffic, news } = liveData

  return (
    <div className="panel-base flex flex-col h-full bg-[#FAF7F0]">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E0D8C8]">
        <h3 className="section-label">Real-Time Telemetry</h3>
        {lastUpdated && (
          <span className="section-label text-[8px] opacity-40">
            TS_{lastUpdated.toLocaleTimeString('en-US', { hour12: false })}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        <DataCard icon={<Cloud size={14} />} label="Surface Matrix" value={`${weather.condition}`} sub={weather.source} source={weather.source} color="#7A7268" />
        <DataCard icon={<Thermometer size={14} />} label="Thermal Index" value={`${weather.temperature}°C`} sub={`Risk: ${weather.rain}%`} source={weather.source} color="#8A4A3A" />
        <DataCard icon={<Truck size={14} />} label="Transit Load" value={`${traffic.congestion}%`} sub={`${traffic.level}`} source={traffic.source} color="#B89A4A" />
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#C8B89A]/40">
          <div className="flex items-center gap-3">
            <Newspaper size={14} className="text-[#1a1a16] opacity-60" />
            <span className="section-label text-[#1a1a16]">Intelligence Signals</span>
          </div>
          {news?.limitReached && (
            <div className="flex items-center gap-2 px-2 py-0.5 border border-[#8A4A3A] bg-[#8A4A3A]/5">
              <AlertTriangle size={10} className="text-[#8A4A3A]" />
              <span className="section-label text-[#8A4A3A] text-[7px]">Buffer Exceeded</span>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 pr-3 scrollbar-custom">
          {(!news?.articles || news.articles.length === 0) ? (
            <div className="py-12 border border-dashed border-[#C8B89A] flex items-center justify-center">
              <span className="section-label text-[8px] opacity-30 italic">No significant signals present.</span>
            </div>
          ) : (
            news.articles.map((article, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#F5F0E8] border border-[#C8B89A] group hover:border-[#1a1a16] transition-all relative"
              >
                <div className="flex items-start justify-between gap-6 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                       <span className="section-label text-[8px] opacity-70 tracking-[0.2em]">{news.source}</span>
                       <div className="w-1 h-1 bg-[#C8B89A] opacity-60" />
                       <span className="section-label text-[8px] opacity-70">{new Date(article.publishedAt || Date.now()).toLocaleDateString()}</span>
                    </div>

                    <h4 className="font-sans text-[12px] font-bold leading-relaxed text-[#1a1a16] uppercase tracking-wide group-hover:text-[#B89A4A] transition-colors">
                      {article.headline}
                    </h4>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="px-3 py-1 border border-[#1a1a16] bg-[#FAF7F0] text-[9px] font-bold">
                       <span className="section-label text-[7px] mr-1.5 opacity-70">VAR:</span>
                       <span className={article.score > 70 ? 'text-[#8A4A3A]' : 'text-[#4A7A4A]'}>{article.score}</span>
                    </div>
                  </div>
                </div>
                
                <p className="font-sans text-[10px] text-text-secondary leading-relaxed italic mb-6">
                  "{article.description}"
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {article.keywords.slice(0, 3).map(kw => <NewsKeyword key={kw} keyword={kw} />)}
                  </div>
                  <a 
                    href={article.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center border border-[#C8B89A] bg-[#FAF7F0] hover:bg-[#1a1a16] hover:text-[#FAF7F0] hover:border-[#1a1a16] transition-all"
                  >
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
