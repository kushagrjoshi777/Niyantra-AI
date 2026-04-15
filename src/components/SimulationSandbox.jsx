import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Zap, Wind, ShieldAlert } from 'lucide-react'
import { SCENARIO_TEMPLATES } from '../lib/riskEngine'

export default function SimulationSandbox({ activeScenario, triggerScenario, clearScenario }) {
  const scenarios = Object.values(SCENARIO_TEMPLATES)
  
  const icons = {
    STRIKE: <Zap size={14} />,
    HURRICANE: <Wind size={14} />,
    CYBER: <ShieldAlert size={14} />
  }

  return (
    <div className="panel-base flex flex-col h-full bg-[#FAF7F0]">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E0D8C8]">
        <div>
          <h3 className="section-label text-[#1a1a16] mb-1">Scenario Sandbox</h3>
          <span className="section-label text-[8px] opacity-70 italic font-bold">Predictive Vector Modeling</span>
        </div>
        
        {activeScenario && (
          <div className="flex items-center gap-2 border border-[#B89A4A] px-3 py-1 bg-[#FAF7F0]">
            <div className="w-1.5 h-1.5 bg-[#B89A4A] animate-pulse" />
            <span className="section-label text-[#B89A4A] text-[7px]">Active Model</span>
          </div>
        )}
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2 scrollbar-custom">
        {scenarios.map((scenario) => {
          const isActive = activeScenario?.id === scenario.id
          return (
            <div
              key={scenario.id}
              onClick={() => isActive ? clearScenario() : triggerScenario(scenario)}
              className={`p-6 border cursor-pointer transition-all flex flex-col ${
                isActive 
                  ? 'bg-[#FAF7F0] border-[#B89A4A] border-l-[3px]' 
                  : 'bg-[#F5F0E8] border-[#C8B89A] hover:border-[#1a1a16]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 border flex items-center justify-center transition-colors ${
                    isActive ? 'border-[#B89A4A] bg-[#FAF7F0] text-[#B89A4A]' : 'border-[#C8B89A] bg-[#F5F0E8] text-text-muted'
                  }`}>
                    {icons[scenario.id]}
                  </div>
                  <div>
                    <h4 className={`font-sans text-[11px] font-bold tracking-wide uppercase mb-2 ${isActive ? 'text-[#1a1a16]' : 'text-[#7A7268]'}`}>
                      {scenario.label}
                    </h4>
                    <p className="font-sans text-[9px] text-[#1a1a16] opacity-70 leading-relaxed max-w-[180px] uppercase font-bold">
                      {scenario.description}
                    </p>
                  </div>
                </div>
                
                <div className={`w-10 h-10 border flex items-center justify-center transition-all ${
                  isActive ? 'border-[#1a1a16] bg-[#1a1a16] text-[#FAF7F0]' : 'border-[#C8B89A] text-text-muted hover:bg-[#1a1a16] hover:text-[#FAF7F0] hover:border-[#1a1a16]'
                }`}>
                  {isActive ? <Pause size={14} fill="currentColor" /> : <Play size={12} fill="currentColor" className="ml-1" />}
                </div>
              </div>

              <AnimatePresence>
                {isActive && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 pt-6 border-t border-[#B89A4A]/20 grid grid-cols-3 gap-4">
                      {Object.entries(scenario.factors).map(([key, val]) => (
                        <div key={key} className="flex flex-col gap-1 items-center">
                          <span className="section-label text-[7px] text-text-muted">{key}</span>
                          <span className="metric-number text-lg text-[#1a1a16]">{val}%</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      <div className="mt-8 pt-4 border-t border-[#E0D8C8]">
        <p className="section-label text-[7px] text-[#1a1a16] opacity-60 italic leading-relaxed text-center font-bold">
          "System re-calibrates to real-time telemetry upon suspension."
        </p>
      </div>
    </div>
  )
}
