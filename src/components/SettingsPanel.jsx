import { motion, AnimatePresence } from 'framer-motion'
import { X, Sliders, Check, Eye, EyeOff } from 'lucide-react'
import { useSettings } from '../contexts/SettingsContext'
import { INDUSTRY_CONFIG } from '../lib/riskEngine'

export default function SettingsPanel({ isOpen, onClose }) {
  const { 
    industriesEnabled, toggleIndustry, 
    sensitivity, setSensitivity,
    alertsEnabled, setAlertsEnabled 
  } = useSettings()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-[#1a1a16]/40 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 250 }}
            className="fixed right-0 top-0 bottom-0 w-[400px] z-[110] bg-[#FAF7F0] border-l border-[#C8B89A] flex flex-col"
          >
            {/* Top Rule system */}
            <div className="h-[3px] bg-[#1a1a16] w-full" />
            <div className="h-[1px] bg-[#B89A4A] w-full" />

            {/* Header */}
            <div className="flex items-center justify-between p-10 border-b border-[#E0D8C8]">
              <div className="flex items-center gap-4">
                <Sliders size={18} className="text-[#1a1a16]" />
                <h2 className="font-display text-2xl text-[#1a1a16]">Mesh Configuration</h2>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 border border-[#C8B89A] flex items-center justify-center hover:bg-[#1a1a16] hover:text-[#FAF7F0] transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-10 flex-1 overflow-y-auto space-y-12 scrollbar-custom">
              
              {/* Monitored Industries */}
              <section>
                <div className="section-label mb-6">Monitored Sectors</div>
                <div className="grid grid-cols-1 gap-3">
                  {Object.values(INDUSTRY_CONFIG).map(cfg => {
                    const active = industriesEnabled[cfg.id]
                    return (
                      <div 
                        key={cfg.id}
                        onClick={() => toggleIndustry(cfg.id)}
                        className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                          active ? 'bg-[#F5F0E8] border-[#B89A4A]' : 'opacity-40 grayscale border-[#C8B89A]'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-xl">{cfg.icon}</span>
                          <span className="font-sans text-[11px] font-bold tracking-wide uppercase">{cfg.label}</span>
                        </div>
                        <div className={`w-10 h-5 border flex items-center px-0.5 transition-colors ${active ? 'border-[#B89A4A]' : 'border-[#C8B89A]'}`}>
                          <motion.div 
                            layout
                            className={`w-3.5 h-3.5 ${active ? 'bg-[#B89A4A]' : 'bg-[#C8B89A]'}`}
                            animate={{ x: active ? 20 : 0 }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              {/* Sensitivity Multiplier */}
              <section>
                <div className="section-label mb-6">Risk Sensitivity</div>
                <div className="flex border border-[#C8B89A]">
                  {[
                    { label: 'Relaxed', value: 0.8 },
                    { label: 'Normal', value: 1.0 },
                    { label: 'Strict', value: 1.2 },
                  ].map((lvl, i) => (
                    <button
                      key={lvl.label}
                      onClick={() => setSensitivity(lvl.value)}
                      className={`flex-1 py-3 text-[9px] font-bold tracking-[0.2em] uppercase transition-all ${
                        sensitivity === lvl.value 
                          ? 'bg-[#1a1a16] text-[#FAF7F0]' 
                          : 'bg-[#F5F0E8] text-text-muted hover:bg-[#FAF7F0]'
                      } ${i < 2 ? 'border-r border-[#C8B89A]' : ''}`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
                <p className="font-sans text-[9px] text-text-muted mt-4 leading-relaxed uppercase tracking-wider font-medium">
                  Modulates the weighted baseline for the Niyantra predictive engine.
                </p>
              </section>

              {/* Alerts Toggle */}
              <section>
                <div className="section-label mb-6">Autonomous Intelligence</div>
                <div 
                  onClick={() => setAlertsEnabled(!alertsEnabled)}
                  className="flex items-center justify-between p-5 bg-[#F5F0E8] border border-[#C8B89A] cursor-pointer hover:border-[#1a1a16] transition-all"
                >
                  <div className="flex items-center gap-4">
                    {alertsEnabled ? <Eye size={18} className="text-[#4A7A4A]" /> : <EyeOff size={18} className="text-text-muted" />}
                    <div>
                      <div className="font-sans text-[11px] font-bold tracking-wide uppercase">Institutional Alerts</div>
                      <div className="font-sans text-[9px] text-text-muted mt-1 uppercase font-medium">Enable real-time interruption modals</div>
                    </div>
                  </div>
                  <div className={`w-10 h-5 border flex items-center px-0.5 transition-colors ${alertsEnabled ? 'border-[#4A7A4A]' : 'border-[#C8B89A]'}`}>
                    <motion.div 
                      layout
                      className={`w-3.5 h-3.5 ${alertsEnabled ? 'bg-[#4A7A4A]' : 'bg-[#C8B89A]'}`}
                      animate={{ x: alertsEnabled ? 20 : 0 }}
                    />
                  </div>
                </div>
              </section>

            </div>
            
            <div className="p-10 border-t border-[#E0D8C8] bg-[#F5F0E8]">
               <span className="section-label text-[8px] opacity-40 italic block text-center">
                 Institutional OS Configuration Mesh_v2.4
               </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
