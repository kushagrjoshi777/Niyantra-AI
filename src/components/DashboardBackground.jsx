import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line, Float, Instance, Instances } from '@react-three/drei'
import * as THREE from 'three'

function RotatingGeometry({ type, position, speed, size, color }) {
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * speed
      meshRef.current.rotation.y += delta * (speed * 0.8)
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      {type === 'octahedron' && <octahedronGeometry args={[size, 0]} />}
      {type === 'dodecahedron' && <dodecahedronGeometry args={[size, 0]} />}
      {type === 'tetrahedron' && <tetrahedronGeometry args={[size, 0]} />}
      <meshStandardMaterial 
        color={color} 
        wireframe 
        transparent 
        opacity={0.15} 
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}

function FloatingGrid({ position, rotation }) {
  const points = useMemo(() => {
    const pts = []
    const size = 4
    const divisions = 8
    const step = size / divisions
    for (let i = 0; i <= divisions; i++) {
      pts.push(new THREE.Vector3(-size / 2, -size / 2 + i * step, 0))
      pts.push(new THREE.Vector3(size / 2, -size / 2 + i * step, 0))
      pts.push(new THREE.Vector3(-size / 2 + i * step, -size / 2, 0))
      pts.push(new THREE.Vector3(-size / 2 + i * step, size / 2, 0))
    }
    return pts
  }, [])

  return (
    <Line 
      points={points} 
      color="#C8B89A" 
      lineWidth={0.5} 
      position={position} 
      rotation={rotation} 
      transparent 
      opacity={0.05} 
    />
  )
}

export default function DashboardBackground() {
  const groupRef = useRef()
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05
    }
  })

  // Theme colors
  const C_GOLD = "#B89A4A"
  const C_STONE = "#C8B89A"

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Central cluster of geometric nodes */}
        <RotatingGeometry type="octahedron" position={[0, 0, 0]} speed={0.2} size={2.5} color={C_STONE} />
        <RotatingGeometry type="dodecahedron" position={[4, 2, -5]} speed={0.1} size={1.8} color={C_GOLD} />
        <RotatingGeometry type="tetrahedron" position={[-5, -3, -3]} speed={0.15} size={2} color={C_STONE} />
        
        {/* Floating background grids */}
        <FloatingGrid position={[0, 0, -10]} rotation={[0.5, 0.5, 0]} />
        <FloatingGrid position={[8, 4, -15]} rotation={[-0.2, 0.8, 0]} />
        <FloatingGrid position={[-8, -4, -20]} rotation={[0.1, -0.5, 0.5]} />
      </Float>

      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.0} color="#FAF7F0" />
    </group>
  )
}
