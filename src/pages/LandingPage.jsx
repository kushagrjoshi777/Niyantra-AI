import { useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronRight, Activity } from 'lucide-react'
import MarbleBackground from '../components/MarbleBackground'

// ─── Logo Lockup ──────────────────────────────────────────────────────────────
function LogoLockup() {
  return (
    <div className="flex items-center gap-4">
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
        Global Risk Intelligence
      </span>
    </div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ onDashboard }) {
  const { scrollY } = useScroll()
  const bg = useTransform(scrollY, [0, 50], ['rgba(245,240,232,0)', 'rgba(245,240,232,0.95)'])
  
  return (
    <motion.nav
      style={{ backgroundColor: bg }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 h-20 transition-all duration-300 border-b border-[#C8B89A]/20"
    >
      <LogoLockup />
      
      <div className="hidden md:flex items-center gap-10">
        {['Platform'].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`}
            className="text-[10px] tracking-[0.2em] uppercase text-text-secondary hover:text-text-primary transition-colors">
            {item}
          </a>
        ))}
        <button
          onClick={onDashboard}
          className="border border-[#1a1a16] px-6 py-2 text-[10px] tracking-[0.2em] uppercase hover:bg-[#1a1a16] hover:text-[#FAF7F0] transition-all"
        >
          Access Platform
        </button>
      </div>
    </motion.nav>
  )
}

// ─── Vertical Column Rules ────────────────────────────────────────────────────
function ColumnRules() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="absolute left-[33.3%] top-0 bottom-0 w-px bg-[#C8B89A] opacity-25" />
      <div className="absolute left-[66.6%] top-0 bottom-0 w-px bg-[#C8B89A] opacity-25" />
    </div>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection({ onDashboard }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-12 z-10 w-full border-b border-[#C8B89A]">
      {/* 3px/1px Top Rules */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <div className="h-[3px] bg-[#1a1a16] w-full" />
        <div className="h-[1px] bg-[#B89A4A] w-full" />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="text-left flex flex-col pointer-events-auto">
          <div className="mb-8">
            <span className="section-label text-[#1a1a16] font-bold">Institutional Risk Mesh</span>
          </div>
          
          <h1 className="text-[52px] leading-[1.05] mb-10 text-[#1a1a16] max-w-lg">
            Anticipate <span className="accent-italic">Disruption.</span> <br />
            Secure Private Capital Assets with <br />
            <span className="font-bold underline decoration-[#B89A4A] underline-offset-[12px]">Predictive Foresight.</span>
          </h1>

          <p className="font-sans text-[12px] tracking-[0.08em] text-[#1a1a16] opacity-70 leading-relaxed max-w-sm mb-12 font-medium">
            Niyantra transforms chaotic global signals into authoritative institutional intelligence. 
            We replace speculation with distinct, cross-referenced metric models.
          </p>

          <div className="flex items-center gap-8">
            <button
              onClick={onDashboard}
              className="bg-[#1a1a16] text-[#FAF7F0] px-12 py-5 text-[11px] tracking-[0.2em] uppercase flex items-center gap-3 hover:bg-[#2a2a26] transition-all"
            >
              Enter Dashboard
              <ArrowRight size={14} />
            </button>
            <div className="flex flex-col">
              <span className="metric-number text-3xl text-[#1a1a16]">4s</span>
              <span className="section-label text-[9px] font-bold text-[#1a1a16] opacity-40">Refresh Rate</span>
            </div>
          </div>
        </div>

        <div className="relative h-[600px] w-full flex items-center justify-center pointer-events-none">
          {/* Empty column to let the background Institutional Earth shine through */}
        </div>
      </div>

      {/* Hero KPI strip */}
      <div className="absolute bottom-12 right-12 flex gap-12">
        <div className="flex flex-col items-end">
          <span className="metric-number text-4xl text-[#1a1a16]">99.8%</span>
          <span className="section-label text-[#1a1a16] font-bold opacity-40">Fault Accuracy</span>
        </div>
        <div className="w-px h-12 bg-[#C8B89A] opacity-40" />
        <div className="flex flex-col items-end">
          <span className="metric-number text-4xl text-[#B89A4A]">3.2k</span>
          <span className="section-label text-[#1a1a16] font-bold opacity-40">Sensors Ingested</span>
        </div>
      </div>
    </section>
  )
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ title, desc, icon, accentColor }) {
  return (
    <div className="panel-base flex flex-col items-start text-left h-full group hover:border-[#1a1a16] transition-all">
      <div className="w-full h-[3px] mb-8" style={{ backgroundColor: accentColor || '#C8B89A' }} />
      <div className="text-3xl mb-6 grayscale group-hover:grayscale-0 transition-all">{icon}</div>
      <h3 className="section-label text-[#1a1a16] font-bold mb-4 uppercase tracking-[0.2em]">{title}</h3>
      <p className="font-sans text-[11px] tracking-[0.06em] text-[#1a1a16] opacity-60 leading-relaxed font-medium">
        {desc}
      </p>
    </div>
  )
}

// ─── Main Content Section ─────────────────────────────────────────────────────
function ContentSection() {
  return (
    <section id="platform" className="relative py-32 px-12 z-10 w-full bg-bg-secondary bg-opacity-95">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            title="Ingestion"
            desc="Every 4 seconds, Niyantra consumes global telemetry — weather, traffic, and political indicators — via premium API tunnels."
            icon="📡"
            accentColor="#B89A4A"
          />
          <FeatureCard 
            title="Analysis"
            desc="Proprietary models weigh localized factors against broad historical baselines, converting ambient noise into definitive risk scores."
            icon="⚖️"
            accentColor="#4A7A4A"
          />
          <FeatureCard 
            title="Deployment"
            desc="Precise, actionable mitigation strategies are generated instantly, allowing for rapid asset reallocation and supply protection."
            icon="🛡️"
            accentColor="#8A4A3A"
          />
        </div>

        <div className="mt-40 flex flex-col items-center text-center">
          <div className="w-px h-20 bg-[#B89A4A] mb-12 opacity-30" />
          <h2 className="text-[38px] text-[#1a1a16] mb-10 max-w-2xl leading-[1.2]">
            The Gold Standard in <span className="accent-italic">Supply Intelligence.</span>
          </h2>
          <p className="font-sans text-[12px] tracking-[0.1em] text-[#1a1a16] opacity-60 max-w-2xl leading-loose font-medium">
            In an era of increasing volatility, static reports are no longer sufficient. 
            Niyantra provides a living data environment designed for the modern boardroom. 
            Authoritative, reliable, and mathematically sound.
          </p>
        </div>
      </div>
    </section>
  )
}

// ─── Landing Page (composed) ──────────────────────────────────────────────────
export default function LandingPage() {
  const navigate = useNavigate()
  const go = () => navigate('/dashboard')

  return (
    <div className="relative min-h-screen bg-transparent overflow-x-hidden">
      <MarbleBackground />
      <ColumnRules />
      
      <div className="relative z-10 flex flex-col">
        <Navbar onDashboard={go} />
        <HeroSection onDashboard={go} />
        <ContentSection />
        
        {/* Footer */}
        <footer className="relative py-20 px-12 bg-[#1a1a16] text-[#FAF7F0] flex flex-col items-center overflow-hidden">
          {/* Subtle globe highlight in footer */}
          <div className="absolute w-[800px] h-[800px] border border-[#B89A4A] opacity-5 -bottom-[400px] rounded-full" />
          
          <div className="h-[1px] bg-[#B89A4A] absolute top-0 left-0 right-0 opacity-40" />
          <div className="flex items-center gap-8 mb-12 z-10">
             <span className="font-display text-[18px] tracking-[0.4em] uppercase opacity-70">NIYANTRA</span>
             <div className="w-[1px] h-6 bg-[#B89A4A] opacity-30" />
             <span className="text-[10px] tracking-[0.3em] uppercase opacity-50 font-bold">Predict. Prevent. Perform.</span>
          </div>
          <p className="text-[9px] tracking-[0.2em] uppercase opacity-30 z-10 font-bold mb-10 text-center">© 2026 Niyantra Intelligence Systems. All Rights Reserved. Boardroom Grade Data Solution.</p>
          <div className="h-[3px] bg-[#1a1a16] w-full mt-4" /> {/* Final thick bar */}
        </footer>
      </div>
    </div>
  )
}

