
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, PerspectiveCamera, Environment, Float } from '@react-three/drei'
import { Suspense, useRef, useMemo } from 'react'
import * as THREE from 'three'

function Particles() {
    const count = 500
    const mesh = useRef<THREE.InstancedMesh>(null)

    const dummy = useMemo(() => new THREE.Object3D(), [])
    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100
            const factor = 20 + Math.random() * 100
            const speed = 0.01 + Math.random() / 200
            const xFactor = -50 + Math.random() * 100
            const yFactor = -50 + Math.random() * 100
            const zFactor = -50 + Math.random() * 100
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 })
        }
        return temp
    }, [count])

    useFrame((state) => {
        if (!mesh.current) return

        particles.forEach((particle, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = particle
            t = particle.t += speed / 2
            const a = Math.cos(t) + Math.sin(t * 1) / 10
            const b = Math.sin(t) + Math.cos(t * 2) / 10
            const s = Math.cos(t)

            dummy.position.set(
                (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
                (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
                (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
            )
            dummy.scale.set(s, s, s)
            dummy.rotation.set(s * 5, s * 5, s * 5)
            dummy.updateMatrix()

            mesh.current.setMatrixAt(i, dummy.matrix)
        })
        mesh.current.instanceMatrix.needsUpdate = true
    })

    return (
        <>
            <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
                <dodecahedronGeometry args={[0.2, 0]} />
                <meshBasicMaterial color="#4299e1" transparent opacity={0.4} />
            </instancedMesh>
        </>
    )
}

function Bomber({ mouse }: { mouse: React.MutableRefObject<[number, number]> }) {
    const meshRef = useRef<THREE.Group>(null)

    // Procedural B-2 Bomber Shape
    const shape = useMemo(() => {
        const s = new THREE.Shape()
        s.moveTo(0, 5) // Nose
        s.lineTo(8, -2) // Right wing tip
        s.lineTo(4, -2) // Right inner trailing edge
        s.lineTo(2, -3) // Right engine exhaust area
        s.lineTo(0, -2) // Center trailing edge
        s.lineTo(-2, -3) // Left engine exhaust area
        s.lineTo(-4, -2) // Left inner trailing edge
        s.lineTo(-8, -2) // Left wing tip
        s.lineTo(0, 5) // Back to Nose
        return s
    }, [])

    const extrudeSettings = useMemo(() => ({
        depth: 0.4,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 2,
        bevelSize: 0.1,
        bevelThickness: 0.2,
    }), [])

    useFrame((state) => {
        if (meshRef.current) {
            const time = state.clock.getElapsedTime()

            // --- SCROLL INPUT ---
            const scrollY = window.scrollY
            const maxScroll = document.body.scrollHeight - window.innerHeight
            const scrollProgress = Math.min(scrollY / (maxScroll || 1), 1)

            // --- PILOT INPUT (Cursor) ---
            const pilotRoll = -mouse.current[0] * 0.8
            const pilotPitch = mouse.current[1] * 0.5
            const pilotYaw = -mouse.current[0] * 0.2

            // --- MISSION FLIGHT PATH (Scroll) ---
            // Pattern: Left-Bottom -> Right-Top -> Left-Top -> Right-Bottom

            let missionX = 0
            let missionY = 0
            let bankAngle = 0
            let pitchAngle = 0
            let missionYaw = 0

            // Key Coordinates
            const LEFT = -7
            const RIGHT = 7
            const TOP = 3.5
            const BOTTOM = -3.5

            if (scrollProgress < 0.33) {
                // PHASE 1: Left Bottom -> Right Top
                const phaseProgress = scrollProgress / 0.33
                missionX = THREE.MathUtils.lerp(LEFT, RIGHT, phaseProgress)
                missionY = THREE.MathUtils.lerp(BOTTOM, TOP, phaseProgress)
                bankAngle = -0.6 // Banking Right heavily
                pitchAngle = 0.3 // Pitch Up
                missionYaw = -0.4 // Turn Right
            } else if (scrollProgress < 0.66) {
                // PHASE 2: Right Top -> Left Top
                const phaseProgress = (scrollProgress - 0.33) / 0.33
                missionX = THREE.MathUtils.lerp(RIGHT, LEFT, phaseProgress)
                missionY = TOP // Keep Altitude High
                bankAngle = 0.6 // Banking Left heavily
                pitchAngle = 0 // Level
                missionYaw = 0.4 // Turn Left
            } else {
                // PHASE 3: Left Top -> Right Bottom
                const phaseProgress = (scrollProgress - 0.66) / 0.34
                missionX = THREE.MathUtils.lerp(LEFT, RIGHT, phaseProgress)
                missionY = THREE.MathUtils.lerp(TOP, BOTTOM, phaseProgress)
                bankAngle = -0.8 // Dive/Bank Right
                pitchAngle = -0.4 // Dive Down
                missionYaw = -0.4
            }

            // --- PHYSICS & INTERPOLATION ---
            const lerpFactor = 0.04

            // Current State
            const currentPosition = meshRef.current.position
            const currentRotation = meshRef.current.rotation

            // Calculate Targets (Base + Pilot + Mission)
            const baseTilt = -Math.PI / 2 + 0.4

            // ROTATION
            // Pitch (X)
            const targetPitch = baseTilt + pilotPitch + pitchAngle
            meshRef.current.rotation.x = THREE.MathUtils.lerp(currentRotation.x, targetPitch, lerpFactor)

            // Yaw (Y)
            const targetYaw = pilotYaw + missionYaw + (Math.sin(time * 0.3) * 0.05)
            meshRef.current.rotation.y = THREE.MathUtils.lerp(currentRotation.y, targetYaw, lerpFactor)

            // Roll (Z)
            const targetRoll = pilotRoll + bankAngle + (Math.sin(time * 0.5) * 0.05)
            meshRef.current.rotation.z = THREE.MathUtils.lerp(currentRotation.z, targetRoll, lerpFactor)

            // POSITION
            // X - Mission Path
            const targetX = missionX
            meshRef.current.position.x = THREE.MathUtils.lerp(currentPosition.x, targetX, lerpFactor)

            // Y - Mission Path + Pilot Altitude Control
            const targetY = missionY + (mouse.current[1] * 1.5)
            meshRef.current.position.y = THREE.MathUtils.lerp(currentPosition.y, targetY, lerpFactor)

            // Z - Keep stable
            meshRef.current.position.z = THREE.MathUtils.lerp(currentPosition.z, 0, lerpFactor)
        }
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={meshRef} position={[0, -1, 0]} scale={0.75}>
                <mesh castShadow receiveShadow>
                    <extrudeGeometry args={[shape, extrudeSettings]} />
                    <meshStandardMaterial
                        color="#1a1a1a"
                        roughness={0.3}
                        metalness={0.8}
                        envMapIntensity={1}
                        side={THREE.DoubleSide}
                    />
                </mesh>

                {/* Cockpit / Canopy area */}
                <mesh position={[0, 1.0, 0.2]} scale={[1, 1, 0.5]}>
                    <sphereGeometry args={[0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
                    <meshPhysicalMaterial
                        color="black"
                        roughness={0}
                        metalness={0.9}
                        transmission={0.2}
                        thickness={1}
                    />
                </mesh>

                {/* Engine Glows */}
                <mesh position={[2.5, -2.8, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[0.5, 0.2]} />
                    <meshBasicMaterial color="#00aaff" side={THREE.DoubleSide} transparent opacity={0.6} />
                </mesh>
                <mesh position={[-2.5, -2.8, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[0.5, 0.2]} />
                    <meshBasicMaterial color="#00aaff" side={THREE.DoubleSide} transparent opacity={0.6} />
                </mesh>
            </group>
        </Float>
    )
}

export default function ThreeScene() {
    const mouse = useRef<[number, number]>([0, 0])

    const handleMouseMove = (event: React.MouseEvent) => {
        const { innerWidth, innerHeight } = window
        const x = (event.clientX / innerWidth) * 2 - 1
        const y = -(event.clientY / innerHeight) * 2 + 1
        mouse.current = [x, y]
    }

    return (
        <div className="w-full h-full relative" onMouseMove={handleMouseMove}>
            <Canvas shadows dpr={[1, 2]} className="absolute inset-0">
                <Suspense fallback={null}>
                    <PerspectiveCamera makeDefault position={[0, 2, 12]} fov={50} />

                    <color attach="background" args={['#020205']} />
                    <fog attach="fog" args={['#020205', 8, 30]} />

                    <Environment preset="city" />

                    <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={2} />

                    <ambientLight intensity={0.2} />
                    <spotLight
                        position={[10, 10, 10]}
                        angle={0.5}
                        penumbra={1}
                        intensity={2}
                        color="#4299e1"
                        castShadow
                    />
                    <pointLight position={[-10, -10, -10]} intensity={1} color="#ff0055" />

                    <Bomber mouse={mouse} />
                    <Particles />

                </Suspense>
            </Canvas>
        </div>
    )
}
