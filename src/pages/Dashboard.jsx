import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, User, Activity, RefreshCw } from 'lucide-react'
import { useSimulation } from '../hooks/useSimulation'
import IndustryRiskPanel from '../components/IndustryRiskPanel'
import ProductAlertsPanel from '../components/ProductAlertsPanel'
import LiveDataPanel from '../components/LiveDataPanel'
import RiskTrendChart from '../components/RiskTrendChart'
import RecommendationsPanel from '../components/RecommendationsPanel'
import SimulationSandbox from '../components/SimulationSandbox'
import FinancialRiskPanel from '../components/FinancialRiskPanel'
import MarbleBackground from '../components/MarbleBackground'
import SettingsPanel from '../components/SettingsPanel'

// ─── Header / Top Rules ───────────────────────────────────────────────────────
function GlobalHeader() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="h-[3px] bg-[#1a1a16] w-full pointer-events-auto" />
      <div className="h-[1px] bg-[#B89A4A] w-full pointer-events-auto" />
    </div>
  )
}

// ─── Logo Lockup ──────────────────────────────────────────────────────────────
function LogoLockup({ onBack }) {
  return (
    <div className="flex items-center gap-4 cursor-pointer" onClick={onBack}>
      <div className="flex items-center gap-3">
        <div className="w-[30px] h-[30px] border-[1.5px] border-[#1a1a16] flex items-center justify-center p-[4px]">
          <div className="w-full h-full border border-[#B89A4A]" />
        </div>
        <span className="font-display text-[17px] tracking-[0.18em] uppercase text-[#1a1a16]">
          NIYANTRA
        </span>
      </div>
      <div className="w-px h-[22px] bg-[#C8B89A]" />
      <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#8a8272]">
        Dashboard Monitor
      </span>
    </div>
  )
}

// ─── Dashboard Header ────────────────────────────────────────────────────────
function TopNav({ onBack, onOpenSettings, onSync, isLoading }) {
  return (
    <header className="px-12 h-20 flex items-center justify-between border-b border-[#C8B89A] bg-bg-primary relative z-40">
      <LogoLockup onBack={onBack} />
      
      <nav className="flex items-center gap-12 h-full">
        {['Overview', 'Settings'].map((item, idx) => (
          <button 
            key={item} 
            onClick={() => item === 'Settings' ? onOpenSettings() : null}
            className={`text-[10px] tracking-[0.22em] uppercase h-full border-b-2 transition-all ${
              idx === 0 ? 'border-[#B89A4A] text-[#1a1a16]' : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-6">
        <button
          onClick={onSync}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2 border border-[#C8B89A] text-[9px] tracking-[0.18em] uppercase text-[#1a1a16] hover:bg-[#EFEAD8] transition-all disabled:opacity-50"
        >
          <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
          Sync Data
        </button>
        <div className="w-px h-6 bg-[#C8B89A] opacity-30" />
        <div className="flex items-center gap-2 text-[9px] tracking-[0.18em] uppercase text-[#1a1a16] font-bold">
          <div className="w-1.5 h-1.5 bg-[#4A7A4A] rounded-none animate-pulse" />
          Live
        </div>
        <User size={16} className="text-[#1a1a16] cursor-pointer" />
      </div>
    </header>
  )
}

// ─── Metric Strip ─────────────────────────────────────────────────────────────
function MetricStrip({ industries }) {
  if (!industries) return null
  const activeInds = Object.values(industries)
  const avgScore = activeInds.length > 0
    ? Math.round(activeInds.reduce((s, i) => s + i.score, 0) / activeInds.length)
    : 0

  const critical = activeInds.filter(i => i.level === 'Critical').length
  
  const stats = [
    { label: 'Global Risk Index', value: avgScore, color: '#1a1a16' },
    { label: 'Critical Sectors', value: critical, color: '#8A4A3A' },
    { label: 'Revenue Exposure', value: '$4.2M', color: '#B89A4A' },
    { label: 'Last Sync', value: '3s ago', color: '#7A7268' },
  ]

  return (
    <div className="grid grid-cols-4 w-full bg-[#EFEAD8] border-b border-[#C8B89A]">
      {stats.map((stat, i) => (
        <div key={stat.label} className={`p-8 flex flex-col items-end gap-2 ${i < 3 ? 'border-r border-[#C8B89A]' : ''}`}>
           <span className="metric-number text-4xl font-display" style={{ color: stat.color }}>{stat.value}</span>
           <span className="section-label text-[#1a1a16] font-bold opacity-70">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate()
  const { 
    liveData, 
    industries, 
    riskHistory, 
    recommendations, 
    isLoading, 
    lastUpdated,
    forceRefresh,
    financialRisk,
    activeScenario,
    triggerScenario,
    clearScenario
  } = useSimulation()
  const [activeTab, setActiveTab] = useState('Intelligence')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  const TABS = ['Intelligence', 'Scenario Lab', 'Live Data']

  return (
    <div className="relative min-h-screen bg-bg-secondary flex flex-col font-sans selection:bg-[#B89A4A]/20">
      <GlobalHeader />
      <MarbleBackground />

      <TopNav 
        onBack={() => navigate('/')} 
        onOpenSettings={() => setIsSettingsOpen(true)} 
        onSync={forceRefresh}
        isLoading={isLoading}
      />
      
      {/* Hero / Summary Section */}
      <div className="relative z-10">
        <MetricStrip industries={industries} />
      </div>

      <main className="flex-1 px-12 py-12 relative z-10 flex flex-col gap-12">
        {/* Upper Grid: Chart + Industry */}
        <div className="grid grid-cols-[1.6fr_1fr] gap-4 h-[500px]">
          <RiskTrendChart riskHistory={riskHistory} />
          <IndustryRiskPanel industries={industries} />
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-10 border-b border-[#C8B89A]/40 pb-4 mt-8">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[10px] tracking-[0.22em] uppercase pb-2 transition-all border-b-2 ${
                activeTab === tab
                  ? 'border-[#B89A4A] text-[#1a1a16]'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Lower Grid: Conditional Content based on Tabs */}
        <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-4 min-h-[400px]">
          <ProductAlertsPanel industries={industries} />
          <FinancialRiskPanel financialRisk={financialRisk} />
          
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="wait">
              {activeTab === 'Intelligence' && (
                <RecommendationsPanel key="recs" recommendations={recommendations} />
              )}
              {activeTab === 'Scenario Lab' && (
                <SimulationSandbox 
                  key="sandbox"
                  activeScenario={activeScenario}
                  triggerScenario={triggerScenario}
                  clearScenario={clearScenario}
                />
              )}
              {activeTab === 'Live Data' && (
                <LiveDataPanel key="live" liveData={liveData} lastUpdated={lastUpdated} />
              )}
            </AnimatePresence>
          </div>
        </div>

        <footer className="mt-auto py-12 flex flex-col gap-4">
          <div className="h-[1px] bg-[#C8B89A] w-full" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="section-label text-[#1a1a16] font-bold opacity-60">Institutional OS_V2.4</span>
              <div className="w-1.5 h-1.5 bg-[#4A7A4A] rounded-none opacity-40" />
              <span className="section-label text-[#1a1a16] font-bold opacity-60">Mesh Active</span>
            </div>
            <span className="section-label text-[8px] opacity-40 text-[#1a1a16] font-bold">Niyantra Predictive Engine • Boardroom Intelligence</span>
          </div>
          <div className="h-[3px] bg-[#1a1a16] w-full" />
        </footer>
      </main>

      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  )
}

