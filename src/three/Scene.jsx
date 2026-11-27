import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import BarberPole from './BarberPole';
import BarberTools from './BarberTools';

function StudioFloor() {
  return (
    <group position={[0, -2.5, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[7, 72]} />
        <meshStandardMaterial color="#070707" metalness={0.5} roughness={0.32} envMapIntensity={0.6} />
      </mesh>
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.75, 2.77, 80]} />
        <meshBasicMaterial color="#333333" transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[3.05, 3.1, 0.07, 80]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.22} envMapIntensity={1.1} />
      </mesh>
    </group>
  );
}

function Rig({ children, variant }) {
  const ref = useRef(null);
  const { camera } = useThree();
  const baseY = variant === 'hero' ? 0.05 : 0.35;

  useFrame((state) => {
    const node = ref.current;
    if (!node) return;

    const { pointer, clock } = state;
    const scroll = typeof window === 'undefined' ? 0 : window.scrollY;
    const scrollTurn = variant === 'craft' ? Math.min(scroll * 0.00055, 1.35) : 0;
    const idle = variant === 'hero' ? Math.sin(clock.elapsedTime * 0.16) * 0.04 : 0;
    const targetY = scrollTurn + idle + pointer.x * 0.14;

    node.rotation.y += (targetY - node.rotation.y) * 0.045;
    node.rotation.x += (-pointer.y * 0.05 - node.rotation.x) * 0.045;

    camera.position.x += (pointer.x * 0.24 - camera.position.x) * 0.035;
    camera.position.y += (baseY + pointer.y * 0.14 - camera.position.y) * 0.035;
    camera.lookAt(0, variant === 'hero' ? 0.05 : 0.1, 0);
  });

  return <group ref={ref}>{children}</group>;
}

/**
 * One lazy-loaded WebGL scene shared by the hero and The Craft.
 * variant="hero" shows the signature pole alone; variant="craft" adds the tools.
 */
export default function Scene({ variant = 'craft', active = true, focusIndex = -1 }) {
  const hero = variant === 'hero';

  return (
    <Canvas
      dpr={[1, 1.6]}
      frameloop={active ? 'always' : 'demand'}
      camera={{
        position: [0, hero ? 0.05 : 0.35, hero ? 13 : 10.4],
        fov: hero ? 30 : 34,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 6]} intensity={2.6} color="#ffffff" />
      <directionalLight position={[-6, -1, 4]} intensity={0.9} color="#bdbdbd" />
      <directionalLight position={[0, 2, -6]} intensity={1.8} color="#ffffff" />

      <Suspense fallback={null}>
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={3}
            color="#ffffff"
            position={[0, 5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[12, 12, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffffff"
            position={[-5, 0, 1]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[8, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#f2f2f2"
            position={[5, 0.5, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[6, 5, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#e8e8e8"
            position={[0, 0.5, 5]}
            scale={[4.5, 4.5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#9a9a9a"
            position={[0, -4, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[6, 6, 1]}
          />
        </Environment>
      </Suspense>

      <Rig variant={variant}>
        <BarberPole />
        {!hero ? <BarberTools focusIndex={focusIndex} /> : null}
      </Rig>

      {!hero ? <StudioFloor /> : null}

      <fog attach="fog" args={['#000000', hero ? 12 : 11, 24]} />
    </Canvas>
  );
}
