import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function Chrome({ roughness = 0.14, color = '#dedede' }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={1}
      roughness={roughness}
      envMapIntensity={2}
    />
  );
}

function Matte({ color = '#131313', roughness = 0.58 }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={0.45}
      roughness={roughness}
      envMapIntensity={0.9}
    />
  );
}

/* -------------------------------------------------------------------------- */

function Scissors() {
  return (
    <group rotation={[0.12, 0.32, -0.34]} scale={0.92}>
      {/* Blades */}
      <mesh position={[0.52, 0.09, 0]} rotation={[0, 0, 0.055]}>
        <boxGeometry args={[1.35, 0.05, 0.075]} />
        <Chrome roughness={0.09} />
      </mesh>
      <mesh position={[0.52, -0.09, 0]} rotation={[0, 0, -0.055]}>
        <boxGeometry args={[1.35, 0.05, 0.075]} />
        <Chrome roughness={0.09} />
      </mesh>
      <mesh position={[1.23, 0.13, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.035, 0.26, 4]} />
        <Chrome roughness={0.09} />
      </mesh>
      <mesh position={[1.23, -0.13, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.035, 0.26, 4]} />
        <Chrome roughness={0.09} />
      </mesh>

      {/* Finger rings */}
      <mesh position={[-0.7, 0.24, 0]} rotation={[0, 0, 0.08]}>
        <torusGeometry args={[0.17, 0.024, 12, 40]} />
        <Chrome roughness={0.16} />
      </mesh>
      <mesh position={[-0.7, -0.24, 0]} rotation={[0, 0, -0.08]}>
        <torusGeometry args={[0.17, 0.024, 12, 40]} />
        <Chrome roughness={0.16} />
      </mesh>

      {/* Shanks */}
      <mesh position={[-0.43, 0.13, 0]} rotation={[0, 0, 0.42]}>
        <boxGeometry args={[0.5, 0.07, 0.055]} />
        <Chrome roughness={0.18} />
      </mesh>
      <mesh position={[-0.43, -0.13, 0]} rotation={[0, 0, -0.42]}>
        <boxGeometry args={[0.5, 0.07, 0.055]} />
        <Chrome roughness={0.18} />
      </mesh>

      {/* Pivot */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.085, 28]} />
        <Chrome roughness={0.1} />
      </mesh>
    </group>
  );
}

function Clippers() {
  const cord = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.92, -0.1),
      new THREE.Vector3(0.12, -1.4, -0.14),
      new THREE.Vector3(0.55, -1.78, 0.05),
      new THREE.Vector3(1.15, -1.9, 0.4),
      new THREE.Vector3(1.7, -1.55, 0.6),
    ]);
    return curve;
  }, []);

  return (
    <group rotation={[0.18, -0.42, 0.16]} scale={0.82}>
      <RoundedBox args={[0.56, 1.5, 0.42]} radius={0.11} smoothness={5}>
        <Matte color="#141414" roughness={0.5} />
      </RoundedBox>

      {/* Grip panel */}
      <RoundedBox position={[0, 0.18, 0.215]} args={[0.34, 0.72, 0.04]} radius={0.03} smoothness={3}>
        <Matte color="#0b0b0b" roughness={0.82} />
      </RoundedBox>

      {/* Tapered blade head */}
      <mesh position={[0, -0.86, 0.03]}>
        <boxGeometry args={[0.64, 0.16, 0.36]} />
        <Chrome roughness={0.22} color="#c9c9c9" />
      </mesh>
      <mesh position={[0, -0.96, 0.09]}>
        <boxGeometry args={[0.7, 0.06, 0.2]} />
        <Chrome roughness={0.3} color="#a8a8a8" />
      </mesh>

      {/* Blade teeth */}
      {Array.from({ length: 11 }).map((_, index) => (
        <mesh key={index} position={[-0.29 + index * 0.058, -1.01, 0.13]}>
          <boxGeometry args={[0.026, 0.07, 0.12]} />
          <Chrome roughness={0.32} color="#b5b5b5" />
        </mesh>
      ))}

      {/* Hinge + switch */}
      <mesh position={[0.3, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 0.04, 24]} />
        <Chrome roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.66, 0.235]}>
        <boxGeometry args={[0.1, 0.16, 0.02]} />
        <Chrome roughness={0.25} />
      </mesh>

      {/* Cord */}
      <mesh>
        <tubeGeometry args={[cord, 42, 0.026, 8, false]} />
        <Matte color="#0c0c0c" roughness={0.75} />
      </mesh>
    </group>
  );
}

function StraightRazor() {
  const bladeShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(1.32, 0.06);
    shape.lineTo(1.36, 0.23);
    shape.lineTo(0.08, 0.32);
    shape.lineTo(0, 0);
    return shape;
  }, []);

  return (
    <group rotation={[0.16, 0.55, -0.78]} scale={1.02}>
      {/* Blade */}
      <mesh position={[0.12, 0.02, 0]}>
        <extrudeGeometry
          args={[
            bladeShape,
            {
              depth: 0.045,
              bevelEnabled: true,
              bevelSize: 0.012,
              bevelThickness: 0.008,
              bevelSegments: 2,
            },
          ]}
        />
        <Chrome roughness={0.08} color="#e6e6e6" />
      </mesh>

      {/* Handle */}
      <RoundedBox position={[-0.62, -0.02, 0]} args={[1.12, 0.17, 0.09]} radius={0.045} smoothness={4}>
        <Matte color="#171717" roughness={0.5} />
      </RoundedBox>
      <RoundedBox position={[-0.62, -0.02, 0.055]} args={[0.92, 0.1, 0.01]} radius={0.02} smoothness={2}>
        <Matte color="#0a0a0a" roughness={0.8} />
      </RoundedBox>

      {/* Pivot */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.13, 24]} />
        <Chrome roughness={0.15} />
      </mesh>
    </group>
  );
}

function Comb() {
  return (
    <group rotation={[0.2, -0.28, 0.42]} scale={0.92}>
      <RoundedBox args={[1.42, 0.17, 0.1]} radius={0.04} smoothness={4}>
        <Matte color="#181818" roughness={0.56} />
      </RoundedBox>
      {Array.from({ length: 21 }).map((_, index) => (
        <mesh key={index} position={[-0.64 + index * 0.064, -0.3, 0]}>
          <boxGeometry args={[0.022, 0.43, 0.065]} />
          <Matte color="#1f1f1f" roughness={0.46} />
        </mesh>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */

const SLOTS = [
  { angle: -1.08, y: 0.72, radius: 2.05, offset: 0.2 },
  { angle: 0.16, y: -0.62, radius: 2.12, offset: 1.6 },
  { angle: 1.22, y: 1.05, radius: 1.95, offset: 3.1 },
  { angle: 2.62, y: 0.32, radius: 2.12, offset: 4.4 },
];

const MODELS = [Scissors, Clippers, StraightRazor, Comb];

function ToolSlot({ index, active, children }) {
  const slot = SLOTS[index];
  const ref = useRef(null);
  const target = active ? 1.1 : 1;
  const baseY = slot.y;

  useFrame((state) => {
    const node = ref.current;
    if (!node) return;
    const scaleTarget = target;
    node.scale.x += (scaleTarget - node.scale.x) * 0.08;
    node.scale.y = node.scale.x;
    node.scale.z = node.scale.x;
    node.position.y =
      baseY + Math.sin(state.clock.elapsedTime * 0.7 + slot.offset) * 0.055;
    node.rotation.z = Math.sin(state.clock.elapsedTime * 0.35 + slot.offset) * 0.04;
  });

  return (
    <group
      ref={ref}
      position={[Math.sin(slot.angle) * slot.radius, baseY, Math.cos(slot.angle) * slot.radius]}
      rotation={[0, -slot.angle * 0.35, 0]}
    >
      {children}
    </group>
  );
}

export default function BarberTools({ focusIndex = -1 }) {
  const orbitRef = useRef(null);

  useFrame(() => {
    const node = orbitRef.current;
    if (!node) return;
    const slot = SLOTS[focusIndex];
    const target = focusIndex >= 0 && slot ? -slot.angle * 0.72 : 0;
    node.rotation.y += (target - node.rotation.y) * 0.055;
  });

  return (
    <group ref={orbitRef}>
      {MODELS.map((Model, index) => (
        <ToolSlot key={index} index={index} active={focusIndex === index}>
          <Model />
        </ToolSlot>
      ))}
    </group>
  );
}
