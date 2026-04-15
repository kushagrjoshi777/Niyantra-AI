import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { Sphere, Line } from '@react-three/drei'
import * as THREE from 'three'

const R = 1.1 // Reduced size

function latLonToVec3(lat, lon, r) {
  const phi   = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -(r * Math.sin(phi) * Math.cos(theta)),
     (r * Math.cos(phi)),
     (r * Math.sin(phi) * Math.sin(theta))
  )
}

/* ── Latitude / longitude hairlines ─────────────────── */
function GridLines() {
  const lines = useMemo(() => {
    const result = []

    // Latitude rings — sparse, every 30°
    for (let lat = -60; lat <= 60; lat += 30) {
      const pts = []
      for (let lon = -180; lon <= 180; lon += 3) {
        pts.push(latLonToVec3(lat, lon, R + 0.004))
      }
      result.push({ pts, opacity: lat === 0 ? 0.25 : 0.12 })
    }

    // Longitude meridians — very sparse, every 45°
    for (let lon = -180; lon < 180; lon += 45) {
      const pts = []
      for (let lat = -90; lat <= 90; lat += 3) {
        pts.push(latLonToVec3(lat, lon, R + 0.004))
      }
      result.push({ pts, opacity: 0.1 })
    }

    return result
  }, [])

  return (
    <group>
      {lines.map(({ pts, opacity }, i) => (
        <Line
          key={i}
          points={pts}
          color="#1a1a16"
          lineWidth={0.4}
          transparent
          opacity={opacity}
        />
      ))}
    </group>
  )
}

/* ── Trade-route arcs ────────────────────────────────── */
function Arc({ latA, lonA, latB, lonB, color, opacity = 0.5, speed = 0.4 }) {
  const lineRef = useRef()
  const points = useMemo(() => {
    const v1 = latLonToVec3(latA, lonA, R)
    const v2 = latLonToVec3(latB, lonB, R)
    const dist = v1.distanceTo(v2)
    const mid  = v1.clone().lerp(v2, 0.5).normalize().multiplyScalar(R + dist * 0.28)
    return new THREE.QuadraticBezierCurve3(v1, mid, v2).getPoints(64)
  }, [latA, lonA, latB, lonB])

  useFrame((_, delta) => {
    if (lineRef.current && lineRef.current.material) {
      lineRef.current.material.dashOffset -= delta * speed
    }
  })

  return (
    <Line
      ref={lineRef}
      points={points}
      color={color}
      lineWidth={2.5}
      transparent
      opacity={opacity}
      dashed={true}
      dashSize={0.3}
      dashScale={1}
      gapSize={0.2}
    />
  )
}

/* ── City dot ────────────────────────────────────────── */
function CityDot({ lat, lon, color = '#1a1a16' }) {
  const pos = useMemo(() => latLonToVec3(lat, lon, R + 0.018), [lat, lon])
  return (
    <mesh position={pos}>
      <sphereGeometry args={[0.015, 12, 12]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

/* ── Thin orbit ring (decorative) ────────────────────── */
function OrbitRing({ radius, opacity }) {
  const pts = useMemo(() => {
    const p = []
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2
      p.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius))
    }
    return p
  }, [radius])

  return (
    <Line
      points={pts}
      color="#1a1a16"
      lineWidth={0.5}
      transparent
      opacity={opacity}
    />
  )
}

/* ── Globe material — perfect clean map ───────────── */
function ParchmentMaterial() {
  const maskImage = useLoader(THREE.ImageLoader, '/textures/earth_water.png')

  const tex = useMemo(() => {
    // Generate clean canvas texture from real world map
    const size = 1024
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size / 2
    const ctx = canvas.getContext('2d')
    
    // Draw the image mask
    ctx.drawImage(maskImage, 0, 0, size, size / 2)
    
    const imgData = ctx.getImageData(0, 0, size, size / 2)
    const data = imgData.data

    // Built-in institutional colors
    const cWater = [200, 190, 172] // Warm parchment for water
    const cLand  = [42, 38, 30]    // Solid dark stone for land
    
    for (let i = 0; i < data.length; i += 4) {
      // earth-water.png is typically white (1.0) for water, black (0.0) for land. 
      const mask = data[i] / 255
      data[i]     = cWater[0] * mask + cLand[0] * (1 - mask)
      data[i + 1] = cWater[1] * mask + cLand[1] * (1 - mask)
      data[i + 2] = cWater[2] * mask + cLand[2] * (1 - mask)
      data[i + 3] = 255 
    }
    ctx.putImageData(imgData, 0, 0)

    // Add very subtle, elegant noise
    for (let i = 0; i < 15000; i++) {
      const x = Math.random() * size
      const y = Math.random() * (size / 2)
      ctx.fillStyle = `rgba(30,25,20,${Math.random() * 0.04})`
      ctx.fillRect(x, y, 2, 2)
    }

    const t = new THREE.CanvasTexture(canvas)
    t.wrapS = THREE.RepeatWrapping
    t.needsUpdate = true
    return t
  }, [maskImage])

  return (
    <meshStandardMaterial
      map={tex}
      roughness={0.9}
      metalness={0.08}
      envMapIntensity={0.5}
    />
  )
}

export default function GlobeScene() {
  const groupRef   = useRef()
  const tiltRef    = useRef()
  const mouseRef   = useRef({ x: 0, y: 0 })
  const targetRef  = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      targetRef.current.x =  (e.clientX / window.innerWidth)  * 2 - 1
      targetRef.current.y = -(e.clientY / window.innerHeight)  * 2 + 1
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((_, delta) => {
    mouseRef.current.x += (targetRef.current.x - mouseRef.current.x) * 0.04
    mouseRef.current.y += (targetRef.current.y - mouseRef.current.y) * 0.04

    if (groupRef.current) {
      // Increased rotational speed
      groupRef.current.rotation.y += delta * 0.18
    }

    if (tiltRef.current) {
      tiltRef.current.rotation.x += (-mouseRef.current.y * 0.15 - tiltRef.current.rotation.x) * 0.06
      tiltRef.current.rotation.z += ( mouseRef.current.x * 0.08 - tiltRef.current.rotation.z) * 0.06
    }
  })

  // New strict fitting color theme instead of gold
  const RUST  = '#8A4A3A'
  const SLATE = '#1a1a16'
  const PINE  = '#4A7A4A'

  return (
    <group ref={tiltRef} position={[1.6, -0.1, 0]}>
      <OrbitRing radius={R * 1.18} opacity={0.15} />
      <OrbitRing radius={R * 1.34} opacity={0.08} />

      <group ref={groupRef}>
        <Sphere args={[R, 128, 128]}>
          <ParchmentMaterial />
        </Sphere>
        <GridLines />

        <CityDot lat={40.71}  lon={-74.00}  color={SLATE}  /> 
        <CityDot lat={51.50}  lon={-0.12}   color={SLATE}  /> 
        <CityDot lat={35.67}  lon={139.65}  color={SLATE}  /> 
        <CityDot lat={1.35}   lon={103.81}  color={SLATE} /> 
        <CityDot lat={25.20}  lon={55.27}   color={SLATE} /> 
        <CityDot lat={31.23}  lon={121.47}  color={SLATE} /> 
        <CityDot lat={19.07}  lon={72.87}   color={SLATE} /> 
        <CityDot lat={-33.86} lon={151.20}  color={SLATE} /> {/* Sydney */}
        <CityDot lat={-23.55} lon={-46.63}  color={SLATE} /> {/* Sao Paulo */}

        {/* Heavy Data Flow - Multiplying the paths */}
        <Arc latA={40.71} lonA={-74.00} latB={51.50}  lonB={-0.12}   color={RUST}  opacity={0.6} />
        <Arc latA={51.50} lonA={-0.12}  latB={25.20}  lonB={55.27}   color={PINE}  opacity={0.5} />
        <Arc latA={25.20} lonA={55.27}  latB={35.67}  lonB={139.65}  color={RUST}  opacity={0.6} />
        <Arc latA={35.67} lonA={139.65} latB={1.35}   lonB={103.81}  color={SLATE} opacity={0.4} speed={0.2} />
        <Arc latA={1.35}  lonA={103.81} latB={31.23}  lonB={121.47}  color={PINE}  opacity={0.5} speed={0.6} />
        <Arc latA={31.23} lonA={121.47} latB={40.71}  lonB={-74.00}  color={RUST}  opacity={0.7} speed={0.5} />
        
        {/* Additional Cross-Global Routes */}
        <Arc latA={19.07}  lonA={72.87}  latB={51.50}  lonB={-0.12}   color={SLATE} opacity={0.3} speed={0.3} />
        <Arc latA={40.71}  lonA={-74.00} latB={-23.55} lonB={-46.63}  color={PINE}  opacity={0.5} />
        <Arc latA={-23.55} lonA={-46.63} latB={51.50}  lonB={-0.12}   color={RUST}  opacity={0.4} speed={0.2} />
        <Arc latA={35.67}  lonA={139.65} latB={-33.86} lonB={151.20}  color={SLATE} opacity={0.3} />
        <Arc latA={-33.86} lonA={151.20} latB={1.35}   lonB={103.81}  color={RUST}  opacity={0.6} speed={0.5} />
        <Arc latA={25.20}  lonA={55.27}  latB={19.07}  lonB={72.87}   color={PINE}  opacity={0.5} />
        <Arc latA={-23.55} lonA={-46.63} latB={1.35}   lonB={103.81}  color={SLATE} opacity={0.3} speed={0.6} />
      </group>

      {/* Institutional Lighting */}
      <ambientLight intensity={0.6} color="#FAF7F0" />
      <directionalLight position={[-6, 8, 6]} intensity={1.8} color="#F5EFE0" />
      <pointLight position={[8, -4, -6]} intensity={0.6} color="#D4CCB8" />
      {/* Changed rim light color away from Gold to a cooler stone tone */}
      <spotLight position={[0, 6, -8]} angle={0.35} penumbra={1} intensity={1.5} color="#A8A090" />
    </group>
  )
}




