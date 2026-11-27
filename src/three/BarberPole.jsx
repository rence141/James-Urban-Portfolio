import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createStripeTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Classic red, white, and blue barber pole spiral (256px period tiles seamlessly on 512x512).
  ctx.fillStyle = '#f4f4f4';
  ctx.fillRect(0, 0, size, size);

  ctx.lineWidth = 46;
  const drawBands = (color, offset) => {
    ctx.strokeStyle = color;
    for (let x = -size + offset; x <= size * 2; x += 256) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + size, size);
      ctx.stroke();
    }
  };

  drawBands('#c81e2b', 0);
  drawBands('#18479e', 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export default function BarberPole({ scale = 1 }) {
  const innerRef = useRef(null);
  const texture = useMemo(() => createStripeTexture(), []);

  useFrame((_, delta) => {
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.9;
    }
  });

  return (
    <group scale={scale}>
      {/* Internal illuminated spiral */}
      <mesh ref={innerRef} position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.46, 0.46, 3.55, 72, 1, true]} />
        <meshStandardMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={0.28}
          metalness={0.1}
          roughness={0.42}
        />
      </mesh>

      {/* Glass enclosure */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.57, 0.57, 3.85, 72, 1, true]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.15}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={2}
          transparent
          opacity={0.12}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Chrome collars */}
      {[1.92, -1.76].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.605, 0.605, 0.1, 72]} />
          <meshStandardMaterial color="#e8e8e8" metalness={1} roughness={0.14} envMapIntensity={1.8} />
        </mesh>
      ))}

      {/* Upper cap */}
      <mesh position={[0, 1.97, 0]}>
        <cylinderGeometry args={[0.69, 0.62, 0.22, 72]} />
        <meshStandardMaterial color="#d9d9d9" metalness={1} roughness={0.12} envMapIntensity={1.9} />
      </mesh>
      <mesh position={[0, 2.13, 0]}>
        <torusGeometry args={[0.55, 0.035, 12, 64]} />
        <meshStandardMaterial color="#f0f0f0" metalness={1} roughness={0.08} envMapIntensity={2} />
      </mesh>
      <mesh position={[0, 2.26, 0]}>
        <sphereGeometry args={[0.15, 32, 24]} />
        <meshStandardMaterial color="#ededed" metalness={1} roughness={0.09} envMapIntensity={2} />
      </mesh>

      {/* Lower cap */}
      <mesh position={[0, -1.88, 0]}>
        <cylinderGeometry args={[0.62, 0.69, 0.22, 72]} />
        <meshStandardMaterial color="#d9d9d9" metalness={1} roughness={0.12} envMapIntensity={1.9} />
      </mesh>
      <mesh position={[0, -2.05, 0]}>
        <torusGeometry args={[0.56, 0.032, 12, 64]} />
        <meshStandardMaterial color="#f0f0f0" metalness={1} roughness={0.08} envMapIntensity={2} />
      </mesh>
      <mesh position={[0, -2.13, 0]}>
        <cylinderGeometry args={[0.9, 1, 0.14, 72]} />
        <meshStandardMaterial color="#bdbdbd" metalness={1} roughness={0.18} envMapIntensity={1.6} />
      </mesh>

      {/* Inner light so the spiral reads in the dark */}
      <pointLight position={[0, 0.2, 0]} intensity={1.6} distance={3.2} color="#ffffff" />
    </group>
  );
}
