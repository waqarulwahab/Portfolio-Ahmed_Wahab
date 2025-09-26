import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, ContactShadows, Environment } from '@react-three/drei'

export default function ThreeHero() {
  return (
    <div className="h-72 w-full md:h-96">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 2]} intensity={1} />
        <Suspense fallback={null}>
          <Float floatIntensity={1.2} rotationIntensity={1} speed={1.5}>
            <mesh>
              <icosahedronGeometry args={[1.2, 0]} />
              <meshStandardMaterial color="#0ea5e9" metalness={0.35} roughness={0.2} />
            </mesh>
          </Float>
          <ContactShadows position={[0, -1.25, 0]} opacity={0.35} scale={10} blur={1.8} far={3} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  )
}
