import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

/* ─── Scroll-Driven Camera ─── */
function CameraController() {
  const state = useRef({ cx: 0, cy: 0, cz: 8 })

  useFrame(({ camera }) => {
    const scrollY = window.scrollY || 0
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const progress = Math.min(1, scrollY / maxScroll)

    const angle = progress * Math.PI * 1.6
    const radius = 6.5 + Math.sin(progress * Math.PI) * 1.5
    const height = Math.sin(progress * Math.PI * 1.8) * 2.5

    const tx = Math.sin(angle) * radius
    const ty = height
    const tz = Math.cos(angle) * radius

    state.current.cx += (tx - state.current.cx) * 0.04
    state.current.cy += (ty - state.current.cy) * 0.04
    state.current.cz += (tz - state.current.cz) * 0.04

    camera.position.set(state.current.cx, state.current.cy, state.current.cz)
    camera.lookAt(0, 0, 0)
  })

  return null
}

/* ─── Inner Glowing Core ─── */
function InnerCore() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime()
      meshRef.current.scale.setScalar(0.55 + Math.sin(t * 1.5) * 0.06)
      meshRef.current.material.emissiveIntensity = 1.2 + Math.sin(t * 2) * 0.4
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color="#73bfc4"
        emissive="#73bfc4"
        emissiveIntensity={1.2}
        transparent
        opacity={0.35}
        roughness={0}
        metalness={0}
      />
    </mesh>
  )
}

/* ─── Main Distorted Shell ─── */
function NeuralShell() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.06
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.09
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.6}>
      <mesh ref={meshRef} scale={1.5}>
        <icosahedronGeometry args={[1, 12]} />
        <MeshDistortMaterial
          color="#4a9ea3"
          emissive="#1a4a5c"
          emissiveIntensity={0.7}
          roughness={0.12}
          metalness={0.9}
          distort={0.32}
          speed={1.6}
          transparent
          opacity={0.82}
          wireframe={false}
        />
      </mesh>
    </Float>
  )
}

/* ─── Wireframe Outer Shell ─── */
function WireframeShell() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = -clock.getElapsedTime() * 0.04
      meshRef.current.rotation.z = clock.getElapsedTime() * 0.05
      const pulse = 1.75 + Math.sin(clock.getElapsedTime() * 0.8) * 0.05
      meshRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <mesh ref={meshRef} scale={1.75}>
      <icosahedronGeometry args={[1, 2]} />
      <meshBasicMaterial
        color="#73bfc4"
        wireframe
        transparent
        opacity={0.12}
      />
    </mesh>
  )
}

/* ─── Second Wireframe Shell (larger, sparser) ─── */
function OuterWireframe() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.03
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.02
    }
  })

  return (
    <mesh ref={meshRef} scale={2.2}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial
        color="#8da0ce"
        wireframe
        transparent
        opacity={0.06}
      />
    </mesh>
  )
}

/* ─── Neural Connection Nodes ─── */
function NeuralNodes() {
  const groupRef = useRef()

  const nodes = useMemo(() => {
    const pts = []
    const count = 28
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2
      const r = 1.5 + Math.random() * 0.1
      pts.push({
        position: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ],
        scale: 0.025 + Math.random() * 0.02,
        color: Math.random() > 0.6 ? '#ff810a' : Math.random() > 0.4 ? '#8da0ce' : '#73bfc4',
        pulseOffset: Math.random() * Math.PI * 2,
      })
    }
    return pts
  }, [])

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.08
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.05) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <NeuralNode key={i} {...node} />
      ))}
    </group>
  )
}

function NeuralNode({ position, scale, color, pulseOffset }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime()
      const s = scale * (1 + Math.sin(t * 2 + pulseOffset) * 0.4)
      meshRef.current.scale.setScalar(s)
      meshRef.current.material.opacity = 0.5 + Math.sin(t * 2 + pulseOffset) * 0.3
    }
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.7} />
    </mesh>
  )
}

/* ─── Neural Connection Lines ─── */
function NeuralConnections() {
  const linesRef = useRef()

  const { positions, opacities } = useMemo(() => {
    const pos = []
    const ops = []
    const nodeCount = 20
    const nodes = []

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2
      const r = 1.5
      nodes.push(new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      ))
    }

    // Connect nearby nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].distanceTo(nodes[j])
        if (dist < 1.8) {
          pos.push(nodes[i].x, nodes[i].y, nodes[i].z)
          pos.push(nodes[j].x, nodes[j].y, nodes[j].z)
          ops.push(Math.max(0.05, 0.2 - dist * 0.1))
        }
      }
    }

    return { positions: new Float32Array(pos), opacities: ops }
  }, [])

  useFrame(({ clock }) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = clock.getElapsedTime() * 0.08
      linesRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.05) * 0.1
    }
  })

  return (
    <group ref={linesRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={positions.length / 3}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#73bfc4" transparent opacity={0.08} />
      </lineSegments>
    </group>
  )
}

/* ─── Energy Pulse Rings ─── */
function EnergyPulse() {
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const ring3Ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    if (ring1Ref.current) {
      const s1 = 1.6 + Math.sin(t * 1.2) * 0.3
      ring1Ref.current.scale.setScalar(s1)
      ring1Ref.current.material.opacity = 0.08 + Math.sin(t * 1.2) * 0.04
      ring1Ref.current.rotation.z = t * 0.15
    }
    if (ring2Ref.current) {
      const s2 = 1.8 + Math.sin(t * 0.9 + 1) * 0.25
      ring2Ref.current.scale.setScalar(s2)
      ring2Ref.current.material.opacity = 0.06 + Math.sin(t * 0.9 + 1) * 0.03
      ring2Ref.current.rotation.x = t * 0.1
    }
    if (ring3Ref.current) {
      const s3 = 2.1 + Math.sin(t * 0.7 + 2) * 0.2
      ring3Ref.current.scale.setScalar(s3)
      ring3Ref.current.material.opacity = 0.04 + Math.sin(t * 0.7 + 2) * 0.02
      ring3Ref.current.rotation.y = t * 0.12
    }
  })

  return (
    <group>
      <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.006, 16, 128]} />
        <meshBasicMaterial color="#73bfc4" transparent opacity={0.1} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
        <torusGeometry args={[1, 0.004, 16, 128]} />
        <meshBasicMaterial color="#8da0ce" transparent opacity={0.07} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[Math.PI / 4, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[1, 0.003, 16, 128]} />
        <meshBasicMaterial color="#ff810a" transparent opacity={0.05} />
      </mesh>
    </group>
  )
}

/* ─── Data Stream Particles (orbiting the core) ─── */
function DataStreams() {
  const groupRef = useRef()

  const streams = useMemo(() => {
    return Array.from({ length: 3 }, (_, streamIndex) => {
      const count = 40
      const particles = []
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2
        const r = 2.0 + streamIndex * 0.5
        const yOff = Math.sin(angle * 3) * 0.3
        particles.push({
          baseAngle: angle,
          radius: r,
          yOffset: yOff,
          size: 0.015 + Math.random() * 0.01,
          speed: 0.3 + streamIndex * 0.1,
        })
      }
      return { particles, color: ['#73bfc4', '#8da0ce', '#ff810a'][streamIndex], rotation: [streamIndex * 0.8, streamIndex * 0.5, streamIndex * 0.3] }
    })
  }, [])

  useFrame(({ clock }) => {
    if (groupRef.current) {
      // subtle overall rotation
    }
  })

  return (
    <group ref={groupRef}>
      {streams.map((stream, si) => (
        <DataStreamRing key={si} stream={stream} />
      ))}
    </group>
  )
}

function DataStreamRing({ stream }) {
  const pointsRef = useRef()

  const positions = useMemo(() => {
    return new Float32Array(stream.particles.length * 3)
  }, [stream.particles.length])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    const t = clock.getElapsedTime()
    const geo = pointsRef.current.geometry
    const posAttr = geo.attributes.position

    stream.particles.forEach((p, i) => {
      const angle = p.baseAngle + t * p.speed
      posAttr.array[i * 3] = Math.cos(angle) * p.radius
      posAttr.array[i * 3 + 1] = p.yOffset + Math.sin(angle * 2 + t) * 0.15
      posAttr.array[i * 3 + 2] = Math.sin(angle) * p.radius
    })
    posAttr.needsUpdate = true
  })

  return (
    <group rotation={stream.rotation}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={stream.particles.length}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color={stream.color}
          transparent
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}

/* ─── Background Particle Field ─── */
function ParticleField({ count = 1200 }) {
  const pointsRef = useRef()

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const cA = new THREE.Color('#73bfc4')
    const cB = new THREE.Color('#8da0ce')
    const cC = new THREE.Color('#ff810a')

    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 22
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      const rnd = Math.random()
      const c = rnd < 0.5 ? cA : rnd < 0.8 ? cB : cC
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.015
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-color" array={colors} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        transparent
        opacity={0.4}
        vertexColors
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

/* ─── Glow Sprite (soft center glow) ─── */
function CoreGlow() {
  const spriteRef = useRef()

  useFrame(({ clock }) => {
    if (spriteRef.current) {
      const t = clock.getElapsedTime()
      const s = 3.5 + Math.sin(t * 1.5) * 0.3
      spriteRef.current.scale.set(s, s, 1)
      spriteRef.current.material.opacity = 0.12 + Math.sin(t * 1.5) * 0.03
    }
  })

  // Create a radial gradient texture
  const glowTexture = useMemo(() => {
    const size = 128
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    gradient.addColorStop(0, 'rgba(115, 191, 196, 0.6)')
    gradient.addColorStop(0.3, 'rgba(115, 191, 196, 0.2)')
    gradient.addColorStop(0.7, 'rgba(141, 160, 206, 0.05)')
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
    const texture = new THREE.CanvasTexture(canvas)
    return texture
  }, [])

  return (
    <sprite ref={spriteRef} scale={[3.5, 3.5, 1]}>
      <spriteMaterial
        map={glowTexture}
        transparent
        opacity={0.15}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  )
}

/* ─── Main Scene ─── */
export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <color attach="background" args={['#050508']} />
      <fog attach="fog" args={['#050508', 8, 35]} />

      {/* Lighting */}
      <ambientLight intensity={0.12} />
      <pointLight position={[4, 4, 4]} intensity={1} color="#73bfc4" distance={15} />
      <pointLight position={[-4, -2, 3]} intensity={0.5} color="#8da0ce" distance={12} />
      <pointLight position={[0, 3, -4]} intensity={0.3} color="#ff810a" distance={10} />
      <pointLight position={[0, 0, 0]} intensity={0.8} color="#73bfc4" distance={5} />
      <spotLight
        position={[0, 8, 0]}
        angle={0.35}
        penumbra={0.9}
        intensity={0.5}
        color="#73bfc4"
        distance={20}
      />

      {/* Neural Core System */}
      <group>
        <CoreGlow />
        <InnerCore />
        <NeuralShell />
        <WireframeShell />
        <OuterWireframe />
        <NeuralNodes />
        <NeuralConnections />
        <EnergyPulse />
        <DataStreams />
      </group>

      {/* Environment */}
      <ParticleField />
      <CameraController />
    </Canvas>
  )
}
