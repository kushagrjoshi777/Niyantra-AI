import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { INDUSTRY_CONFIG, PRODUCT_MAP, getRecommendations } from '../lib/riskEngine'
import { AlertTriangle, TrendingUp, Package, Clock, X, Info } from 'lucide-react'

const ISSUE_ICONS = {
  delay: <Clock size={11} />,
  shortage: <Package size={11} />,
  'price spike': <TrendingUp size={11} />,
  default: <AlertTriangle size={11} />,
}

function getIssueIcon(text) {
  const lower = text.toLowerCase()
  if (lower.includes('delay')) return ISSUE_ICONS.delay
  if (lower.includes('shortage') || lower.includes('short')) return ISSUE_ICONS.shortage
  if (lower.includes('price') || lower.includes('cost') || lower.includes('tariff')) return ISSUE_ICONS['price spike']
  return ISSUE_ICONS.default
}

function AlertModal({ alert, onClose }) {
  if (!alert) return null
  const recs = getRecommendations(alert.ind.level)
  const mainRec = recs[0]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#1a1a16]/40 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.98, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#FAF7F0] w-full max-w-lg border border-[#C8B89A] flex flex-col relative"
        >
          {/* Top Rule system */}
          <div className="h-[3px] bg-[#1a1a16] w-full" />
          <div className="h-[1px] bg-[#B89A4A] w-full" />
          
          <button onClick={onClose} className="absolute top-6 right-6 text-text-muted hover:text-text-primary transition-colors">
             <X size={18} />
          </button>

          <div className="p-10">
            <div className="flex items-start gap-6 mb-10 pb-6 border-b border-[#E0D8C8]">
              <div className="w-16 h-16 border border-[#C8B89A] bg-[#F5F0E8] flex items-center justify-center text-3xl grayscale">
                {alert.icon}
              </div>
              <div className="flex-1">
                <span className="section-label mb-2 block">{alert.cfg.label} Segment</span>
                <h3 className="font-display text-2xl text-[#1a1a16] leading-tight">{alert.label}</h3>
              </div>
              <div className="text-right">
                <span className="metric-number text-4xl" style={{ color: alert.ind.color }}>{alert.ind.score}</span>
                <span className="section-label block mt-1">Severity: {alert.ind.level}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="flex flex-col gap-2">
                <span className="section-label">Disruption Intelligence</span>
                <p className="font-sans text-[11px] leading-relaxed text-text-secondary italic">
                  "{alert.ind.predictedIssue}"
                </p>
              </div>
              <div className="flex flex-col gap-2">
                 <span className="section-label">Capital Exposure</span>
                 <span className="metric-number text-xl text-[#B89A4A]">$X,XXX,XXX</span>
              </div>
            </div>

            {mainRec && (
              <div className="p-6 bg-[#F5F0E8] border border-[#C8B89A] border-l-[3px]" style={{ borderLeftColor: alert.ind.color }}>
                 <span className="section-label mb-3 block">Mitigation Strategy</span>
                 <div className="flex items-start gap-4">
                   <span className="text-2xl mt-0.5">{mainRec.icon}</span>
                   <p className="font-sans text-[11px] text-text-primary leading-relaxed uppercase tracking-wider font-medium">
                     {mainRec.text}
                   </p>
                 </div>
              </div>
            )}
            
            <button 
              onClick={onClose}
              className="w-full mt-10 py-4 bg-[#1a1a16] text-[#FAF7F0] text-[10px] tracking-[0.2em] font-medium uppercase hover:bg-[#2a2a26] transition-all"
            >
              Acknowledge & Sync to Terminal
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function ProductAlertsPanel({ industries }) {
  const [activeAlert, setActiveAlert] = useState(null)
  if (!industries) return null

  const alerts = []
  for (const [indId, products] of Object.entries(PRODUCT_MAP)) {
    const cfg = INDUSTRY_CONFIG[indId]
    const ind = industries[indId]
    if (!ind) continue
    for (const product of products) {
      alerts.push({ ...product, indId, cfg, ind })
    }
  }

  alerts.sort((a, b) => b.ind.score - a.ind.score)

  return (
    <>
      <div className="panel-base flex flex-col h-full bg-[#FAF7F0]">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E0D8C8]">
          <h3 className="section-label text-[#1a1a16]">Product Alerts</h3>
          <span className="section-label text-[#8a8272]">Live Monitor</span>
        </div>

        <div className="space-y-4 flex-1 overflow-y-auto pr-2 scrollbar-custom">
          {alerts.map((a) => (
            <div
              key={a.id}
              onClick={() => setActiveAlert(a)}
              className="group flex items-center justify-between p-4 bg-[#F5F0E8] border border-[#C8B89A] border-l-[3px] cursor-pointer hover:bg-[#FAF7F0] hover:border-[#B89A4A] transition-all"
              style={{ borderLeftColor: a.ind.color }}
            >
              <div className="flex items-center gap-4">
                <div className="text-xl grayscale group-hover:grayscale-0 transition-colors">
                  {a.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-sans text-[11px] font-bold tracking-wide text-text-primary">{a.label}</span>
                    <span className="font-sans text-[8px] text-text-muted uppercase tracking-[0.1em]">{a.cfg.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span style={{ color: a.ind.color }}>{getIssueIcon(a.ind.predictedIssue)}</span>
                    <span className="font-sans text-[9px] text-text-secondary leading-tight truncate max-w-[120px] uppercase font-medium">
                      {a.ind.predictedIssue}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="metric-number text-xl mb-1" style={{ color: a.ind.color }}>
                  {a.ind.score}
                </div>
                <div className="section-label text-[7px]" style={{ color: a.ind.color }}>{a.ind.level}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {activeAlert && <AlertModal alert={activeAlert} onClose={() => setActiveAlert(null)} />}
    </>
  )
}
