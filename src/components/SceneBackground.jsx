import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import * as THREE from 'three';

function OrbitLine({ radius = 2, amplitude = 0.32, tilt = 0, color = '#d2ff00', opacity = 0.5 }) {
  const points = useMemo(() => {
    return Array.from({ length: 180 }, (_, index) => {
      const angle = (index / 179) * Math.PI * 2;
      const wobble = Math.sin(angle * 3) * amplitude;

      return [
        Math.cos(angle) * (radius + wobble),
        Math.sin(angle) * (radius * 0.48) * Math.cos(tilt),
        Math.sin(angle * 2 + tilt) * 0.5,
      ];
    });
  }, [amplitude, radius, tilt]);

  return <Line points={points} color={color} transparent opacity={opacity} lineWidth={1} />;
}

function SignalCore() {
  const groupRef = useRef(null);
  const shellRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current || !shellRef.current) return;

    const t = state.clock.getElapsedTime();
    const mouseX = state.pointer.x * 0.3;
    const mouseY = state.pointer.y * 0.18;

    groupRef.current.rotation.y += 0.0015;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouseY, 0.045);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -mouseX, 0.04);
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.12;

    shellRef.current.rotation.x = t * 0.09;
    shellRef.current.rotation.y = t * 0.14;
  });

  return (
    <group ref={groupRef} position={[2.8, 0.55, -0.2]}>
      <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.4}>
        <group ref={shellRef}>
          <mesh>
            <icosahedronGeometry args={[1.34, 1]} />
            <meshPhysicalMaterial
              color="#dce7b2"
              roughness={0.18}
              metalness={0.16}
              transparent
              opacity={0.08}
              transmission={0.22}
              thickness={0.4}
            />
          </mesh>

          <mesh rotation={[0.7, 0.4, 0.1]}>
            <torusKnotGeometry args={[0.94, 0.18, 128, 16]} />
            <meshBasicMaterial color="#d2ff00" wireframe transparent opacity={0.12} />
          </mesh>

          <OrbitLine radius={1.9} amplitude={0.18} tilt={0.4} opacity={0.42} />
          <OrbitLine radius={2.35} amplitude={0.12} tilt={1.1} color="#ff6b00" opacity={0.18} />
          <OrbitLine radius={2.7} amplitude={0.22} tilt={2.1} color="#c6ccbb" opacity={0.16} />
        </group>
      </Float>

      <Sparkles count={34} scale={[6, 4, 5]} size={3.2} speed={0.28} opacity={0.55} color="#d2ff00" />
    </group>
  );
}

function Atmosphere() {
  return (
    <>
      <color attach="background" args={['#000000']} />
      <fog attach="fog" args={['#0f1310', 8, 18]} />
      <ambientLight intensity={0.25} />
      <pointLight position={[3.2, 2.8, 3]} intensity={18} color="#d2ff00" distance={12} />
      <pointLight position={[-4, -2, 2]} intensity={5} color="#ff6b00" distance={9} />
      <SignalCore />
    </>
  );
}

export default function SceneBackground() {
  return (
    <div id="scene-canvas">
      <Canvas camera={{ position: [0, 0, 8.5], fov: 36 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }}>
        <Atmosphere />

        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.8} intensity={0.72} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
