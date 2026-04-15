import React, { Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import GlobeScene from './GlobeScene'
import DashboardBackground from './DashboardBackground'

export default function GlobalBackground() {
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard'

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <Suspense fallback={null}>
          {isDashboard ? <DashboardBackground /> : <GlobeScene />}
        </Suspense>
      </Canvas>
    </div>
  )
}


