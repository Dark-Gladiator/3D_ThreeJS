import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, SpotLight, CameraControls, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { useControls } from "leva"
import { easing } from "maath"
import { useGLTF } from "@react-three/drei";

function BoxObject({ position }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="tomato" />
    </mesh>
  )
}

// A decorative pillow for the sofa
function ThrowPillow({ position, rotation, color }) {
  const meshRef = useRef()
  useFrame(({ clock }) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 1.5 + position[0]) * 0.02
    }
  })
  return (
    <mesh ref={meshRef} position={position} rotation={rotation} castShadow>
      <boxGeometry args={[0.4, 0.4, 0.15]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.6}
        metalness={0.0}
        clearcoat={0.1}
        reflectivity={0.1}
      />
    </mesh>
  )
}

// A cushion that has a soft, breathing animation
function SeatCushion({ position, color }) {
  const meshRef = useRef()
  // Breathing animation for cushions
  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime()
      meshRef.current.scale.y = 1 + Math.sin(time * 2 + position[0]) * 0.03
      meshRef.current.scale.x = 1 + Math.cos(time * 2 + position[0]) * 0.01
    }
  })

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry args={[1, 0.2, 0.8]} />
      <meshPhysicalMaterial color={color} roughness={0.8} />
    </mesh>
  )
}

// A more detailed and lively sofa
function CozySofa({ position, rotation }) {
  const groupRef = useRef()
  const baseColor = "#4a5d6a" // A calming blue-grey
  const cushionColor = "#d3e0ea" // A light, soft blue

  // Subtle sway for the whole sofa
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = rotation[1] + Math.sin(clock.getElapsedTime() * 0.1) * 0.01
    }
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Main Frame */}
      <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.4, 0.9]} />
        <meshPhysicalMaterial color={baseColor} roughness={0.7} metalness={0.1} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.3, -0.35]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.8, 0.2]} />
        <meshPhysicalMaterial color={baseColor} roughness={0.7} metalness={0.1} />
      </mesh>
      {/* Armrests */}
      <mesh position={[-1.2, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 0.6, 0.9]} />
        <meshPhysicalMaterial color={baseColor} roughness={0.7} metalness={0.1} />
      </mesh>
      <mesh position={[1.2, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 0.6, 0.9]} />
        <meshPhysicalMaterial color={baseColor} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Seat Cushions with individual animation */}
      <SeatCushion position={[-0.55, 0.1, 0.05]} color={cushionColor} />
      <SeatCushion position={[0.55, 0.1, 0.05]} color={cushionColor} />

      {/* Back Cushions */}
      <mesh position={[-0.55, 0.45, -0.28]} castShadow receiveShadow>
        <boxGeometry args={[1, 0.5, 0.15]} />
        <meshPhysicalMaterial color={cushionColor} roughness={0.8} />
      </mesh>
      <mesh position={[0.55, 0.45, -0.28]} castShadow receiveShadow>
        <boxGeometry args={[1, 0.5, 0.15]} />
        <meshPhysicalMaterial color={cushionColor} roughness={0.8} />
      </mesh>

      {/* Throw Pillows */}
      <ThrowPillow position={[-0.8, 0.4, -0.1]} rotation={[0, 0, -0.3]} color="#e7a68c" />
      <ThrowPillow position={[0.8, 0.4, -0.1]} rotation={[0, 0, 0.3]} color="#8ca9e7" />
    </group>
  )
}

// A round dining table with a refined look
function RoundTable({ position }) {
  const groupRef = useRef()
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.02
      groupRef.current.position.y = position[1] + Math.cos(clock.getElapsedTime() * 0.2) * 0.02
    }
  })
  return (
    <group ref={groupRef} position={position} castShadow receiveShadow>
      {/* Table top */}
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.08, 64]} />
        <meshPhysicalMaterial color="#d4b483" roughness={0.4} metalness={0.05} clearcoat={0.2} reflectivity={0.1} />
      </mesh>
      {/* Table leg */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.15, 0.8, 32]} />
        <meshStandardMaterial color="#3c362a" />
      </mesh>
      {/* Table base */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.04, 32]} />
        <meshStandardMaterial color="#3c362a" />
      </mesh>
    </group>
  )
}

// A dining chair with subtle animation
function DiningChair({ position, rotation, color }) {
  const groupRef = useRef()
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = rotation[1] + Math.sin(clock.getElapsedTime() * 0.5 + position[0]) * 0.05
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.4 + position[2]) * 0.02
      groupRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.5 + position[0]) * 0.04
    }
  })
  return (
    <group ref={groupRef} position={position} castShadow receiveShadow rotation={rotation}>
      {/* Chair seat with rounded edges */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.07, 0.7]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.6}
          metalness={0.1}
          clearcoat={0.1}
          reflectivity={0.1}
        />
      </mesh>
      {/* Chair back with slight angle */}
      <mesh position={[0, 0.7, -0.3]} rotation={[0.1, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.8, 0.07]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.6}
          metalness={0.1}
          clearcoat={0.1}
          reflectivity={0.1}
        />
      </mesh>
      {/* Chair legs with better design */}
      <mesh position={[-0.25, -0.15, -0.25]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
        <meshStandardMaterial color="#3c362a" />
      </mesh>
      <mesh position={[0.25, -0.15, -0.25]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
        <meshStandardMaterial color="#3c362a" />
      </mesh>
      <mesh position={[-0.25, -0.15, 0.25]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
        <meshStandardMaterial color="#3c362a" />
      </mesh>
      <mesh position={[0.25, -0.15, 0.25]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
        <meshStandardMaterial color="#3c362a" />
      </mesh>
    </group>
  )
}

function Room({ onFaceClick, onAddObject }) {
  const meshRef = useRef()
  const isDragging = useRef(false)
  const mouseDownTime = useRef(0)
  const [textures, setTextures] = useState(Array(6).fill(null))

  const applyTextureToFace = (faceIndex) => (imageUrl) => {
    const loader = new THREE.TextureLoader()
    loader.load(imageUrl, (texture) => {
      const newTextures = [...textures]
      newTextures[faceIndex] = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.BackSide,
      })
      setTextures(newTextures)

      // Spawn object if the floor (bottom face) is clicked
      if (faceIndex === 4) {
        onAddObject([0, -1.9, 0]) // Adjust Y to sit above the floor
      }
    })
  }

  const handlePointerDown = () => {
    mouseDownTime.current = Date.now()
    isDragging.current = false
  }

  const handlePointerMove = () => {
    if (Date.now() - mouseDownTime.current > 100) {
      isDragging.current = true
    }
  }

  const handleClick = (e) => {
    e.stopPropagation()
    if (!isDragging.current) {
      const faceIndex = Math.floor(e.faceIndex / 2)
      onFaceClick(faceIndex, applyTextureToFace(faceIndex))
    }
  }

  return (
    <mesh
      ref={meshRef}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      receiveShadow
    >
      <boxGeometry args={[10, 5, 10]} />
      {Array(6).fill().map((_, i) => {
        const material = textures[i] || new THREE.MeshStandardMaterial({
          color: ['#aaa', '#aaa', '#aaa', '#aaa', '#666', '#aaa'][i], // Floor is darker grey
          side: THREE.BackSide,
          roughness: 0.8,
        })
        return <primitive attach={`material-${i}`} object={material} key={i} />
      })}
    </mesh>
  )
}

function CameraControls1() {
  const controlsRef = useRef()
  useFrame(() => controlsRef.current?.update())
  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={true}
      enableZoom={true}
      rotateSpeed={0.4}
      minPolarAngle={Math.PI / 4}
      maxPolarAngle={Math.PI / 2}
      minDistance={3}
      maxDistance={12}
    />
  )
}

function Light() {
  const ref = useRef()
  useFrame((state, delta) => {
    easing.dampE(ref.current.rotation, [(state.pointer.y * Math.PI) / 50, (state.pointer.x * Math.PI) / 20, 0], 0.2, delta)
  })
  return (
    <group ref={ref}>
      <directionalLight position={[5, 5, -8]} castShadow intensity={5} shadow-mapSize={2048} shadow-bias={-0.001}>
        <orthographicCamera attach="shadow-camera" args={[-8.5, 8.5, 8.5, -8.5, 0.1, 20]} />
      </directionalLight>
    </group>
  )
}

function ChaitAndTable() {
  const { nodes, materials } = useGLTF("/room-transformed.glb")
  return (
    <group dispose={null}>
      <group scale={0.5} position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh geometry={nodes.Object_6.geometry} material={materials.krzeslo_1} /> //
        <mesh geometry={nodes.Object_7.geometry} material={materials.krzeslo_okno} /> //
        <mesh geometry={nodes.Object_8.geometry} material={materials.krzeslo_prawe} /> //
        <mesh geometry={nodes.Object_9.geometry} material={materials.krzeslo_srodek} /> //
        <mesh geometry={nodes.Object_12.geometry} material={materials["stolik.001"]} /> //
      </group>
    </group>
  )
}

function MainObject() {
  const [bad, set] = useState(false)
  const { impl, debug, enabled, samples, ...config } = useControls({
    debug: true,
    enabled: true,
    size: { value: 35, min: 0, max: 100, step: 0.1 },
    focus: { value: 0.5, min: 0, max: 2, step: 0.1 },
    samples: { value: 16, min: 1, max: 40, step: 1 }
  })
  return (
    <Canvas shadows camera={{ position: [5, 2, 10], fov: 50 }}>
      <PerformanceMonitor onDecline={() => set(true)} />
      <CameraControls makeDefault />
      <fog attach="fog" args={["#d0d0d0", 8, 35]} />
      <Light />
      <ChaitAndTable />
    </Canvas>
  )
}

export default function RoomScene({ onFaceClick }) {
  const [objects, setObjects] = useState([])

  const handleAddObject = (position) => {
    setObjects((prev) => [...prev, { id: Date.now(), position }])
  }

  // A more natural dining arrangement
  const diningSetPosition = [-1.5, -2.5, 1] // Move the set off-center
  const chairRadius = 1.2

  const chairData = [
    {
      pos: [
        diningSetPosition[0] + chairRadius * Math.cos(Math.PI / 4),
        diningSetPosition[1],
        diningSetPosition[2] + chairRadius * Math.sin(Math.PI / 4),
      ],
      rot: [0, (3 * Math.PI) / 4, 0],
      color: "#8c6d52",
    },
    {
      pos: [
        diningSetPosition[0] + chairRadius * Math.cos((5 * Math.PI) / 4),
        diningSetPosition[1],
        diningSetPosition[2] + chairRadius * Math.sin((5 * Math.PI) / 4),
      ],
      rot: [0, (-1 * Math.PI) / 4, 0],
      color: "#7e6a53",
    },
    {
      pos: [
        diningSetPosition[0] + chairRadius * Math.cos((-3 * Math.PI) / 4),
        diningSetPosition[1] + 0.02, // slight variation
        diningSetPosition[2] + chairRadius * Math.sin((-3 * Math.PI) / 4),
      ],
      rot: [0, (-5 * Math.PI) / 4, 0], // slightly different rotation
      color: "#6f5f4b",
    },
  ]

  return <>
    <Canvas
      shadows
      camera={{ position: [0, 1.5, 8], fov: 50 }} // Better camera angle
      fog={{ color: '#3d4a55', near: 5, far: 25 }} // More dramatic fog
    >
      {/* More sophisticated lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight
        position={[8, 15, 5]}
        intensity={0.6}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0005}
      />
      <pointLight position={[-10, 5, -10]} intensity={0.1} />

      {/* Spotlight on the dining table */}
      <SpotLight
        position={[diningSetPosition[0], diningSetPosition[1] + 4, diningSetPosition[2]]}
        angle={0.5}
        penumbra={0.5}
        intensity={2.5}
        castShadow
        color="#ffdeab"
        distance={10}
        shadow-bias={-0.001}
      />
      <Room onFaceClick={onFaceClick} onAddObject={handleAddObject} />
      <CameraControls1 />
      {objects.map((obj) => (
        <BoxObject key={obj.id} position={obj.position} />
      ))}

      {/* The new arrangement */}
      <RoundTable position={diningSetPosition} />
      {chairData.map((data, i) => (
        <DiningChair key={i} position={data.pos} rotation={data.rot} color={data.color} />
      ))}
      <CozySofa position={[2, -2.5, -2]} rotation={[0, -Math.PI / 6, 0]} />
    </Canvas>
  </>
}





