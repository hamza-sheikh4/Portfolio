import { ContactShadows, Environment, Float, MeshDistortMaterial, PerspectiveCamera, Stars } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { Color, MathUtils } from 'three';
import type { Group, Mesh, MeshPhysicalMaterial } from 'three';

const satelliteColors = ['#4be0c6', '#f15c4f', '#b9e769', '#3b78ff', '#9c6bff'];

function SceneRig() {
  const core = useRef<Group>(null);
  const inner = useRef<Mesh>(null);
  const gate = useRef<Group>(null);
  const satellites = useRef<Group>(null);
  const ribbon = useRef<Group>(null);
  const glass = useRef<Mesh>(null);
  const material = useRef<MeshPhysicalMaterial>(null);
  const scroll = useRef(0);
  const { camera } = useThree();

  const nodes = useMemo(
    () =>
      Array.from({ length: 34 }).map((_, index) => {
        const angle = (index / 34) * Math.PI * 2;
        const radius = 2.55 + (index % 5) * 0.18;
        const height = Math.sin(index * 1.7) * 1.12;

        return {
          angle,
          color: satelliteColors[index % satelliteColors.length],
          height,
          radius,
          scale: 0.065 + (index % 4) * 0.018,
        };
      }),
    [],
  );

  const panels = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, index) => ({
        angle: (index / 12) * Math.PI * 2,
        width: 0.22 + (index % 3) * 0.08,
        height: 0.9 + (index % 4) * 0.15,
      })),
    [],
  );

  useEffect(() => {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scroll.current = max > 0 ? window.scrollY / max : 0;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const s = scroll.current;
    const sectionPulse = Math.sin(s * Math.PI * 4);
    const targetColor = new Color().setHSL(0.46 + s * 0.42, 0.78, 0.58);

    camera.position.x = MathUtils.lerp(camera.position.x, pointer.x * 0.72 + s * 1.3, 0.035);
    camera.position.y = MathUtils.lerp(camera.position.y, 0.2 + pointer.y * 0.34 - s * 0.9, 0.035);
    camera.position.z = MathUtils.lerp(camera.position.z, 7.6 - s * 1.65, 0.035);
    camera.lookAt(0.62 + s * 0.5, -0.04 - s * 0.2, 0);

    if (core.current) {
      core.current.rotation.x = -0.16 + pointer.y * 0.22 + s * 0.58;
      core.current.rotation.y = t * 0.22 + pointer.x * 0.34 + s * Math.PI * 1.2;
      core.current.position.y = Math.sin(t * 0.9) * 0.12 + sectionPulse * 0.08;
      core.current.scale.setScalar(1.05 + s * 0.22);
    }

    if (inner.current) {
      inner.current.rotation.x = t * 0.44 + s * Math.PI;
      inner.current.rotation.z = -t * 0.36 - s * Math.PI * 0.6;
    }

    if (gate.current) {
      gate.current.rotation.z = -t * 0.16 - s * Math.PI * 1.6;
      gate.current.rotation.x = Math.sin(t * 0.35) * 0.08;
      gate.current.scale.setScalar(1 + sectionPulse * 0.035);
    }

    if (satellites.current) {
      satellites.current.rotation.y = -t * 0.18 - s * Math.PI * 2.2;
      satellites.current.rotation.z = pointer.x * 0.08;
    }

    if (ribbon.current) {
      ribbon.current.rotation.y = t * 0.12 + s * Math.PI * 0.8;
      ribbon.current.position.x = pointer.x * 0.25;
      ribbon.current.position.y = pointer.y * 0.18 - 0.48 - s * 0.45;
    }

    if (glass.current) {
      glass.current.rotation.x = t * 0.18 + pointer.y * 0.16;
      glass.current.rotation.y = -t * 0.24 + pointer.x * 0.2 + s * Math.PI;
      glass.current.scale.setScalar(1.05 + Math.sin(t * 1.2) * 0.035 + s * 0.28);
    }

    if (material.current) {
      material.current.color.lerp(targetColor, 0.035);
      material.current.emissive.lerp(targetColor, 0.02);
      material.current.roughness = MathUtils.lerp(material.current.roughness, 0.08 + s * 0.26, 0.04);
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.2, 7.6]} fov={42} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={4.2} color="#ffe1b8" />
      <pointLight position={[-3.8, -2.2, 3.2]} intensity={26} color="#4be0c6" />
      <pointLight position={[3.5, 1.7, 1.6]} intensity={18} color="#f15c4f" />
      <Stars radius={80} depth={38} count={1300} factor={3.5} saturation={0.2} fade speed={0.45} />

      <group ref={core} position={[0.72, 0.08, 0]}>
        <mesh ref={glass} scale={1.72}>
          <dodecahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            ref={material}
            color="#4be0c6"
            emissive="#08312c"
            emissiveIntensity={0.22}
            metalness={0.12}
            roughness={0.12}
            transmission={0.55}
            thickness={0.7}
            transparent
            opacity={0.58}
          />
        </mesh>

        <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.36}>
          <mesh scale={1.14}>
            <torusKnotGeometry args={[1.08, 0.2, 220, 24]} />
            <MeshDistortMaterial
              color="#f15c4f"
              emissive="#3b130f"
              metalness={0.66}
              roughness={0.15}
              distort={0.16}
              speed={1.45}
            />
          </mesh>
        </Float>

        <mesh ref={inner} scale={0.78}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial color="#4be0c6" emissive="#063b35" metalness={0.34} roughness={0.24} wireframe />
        </mesh>
      </group>

      <group ref={gate} position={[0.72, 0.08, -0.08]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.05, 0.012, 10, 180]} />
          <meshStandardMaterial color="#f7f3ec" emissive="#26221d" metalness={0.2} roughness={0.32} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[2.42, 0.01, 10, 180]} />
          <meshStandardMaterial color="#3b78ff" emissive="#071b4f" metalness={0.2} roughness={0.32} />
        </mesh>
        <mesh rotation={[0.8, 0.35, 0.2]}>
          <torusGeometry args={[2.84, 0.008, 10, 180]} />
          <meshStandardMaterial color="#b9e769" emissive="#25380c" metalness={0.2} roughness={0.32} />
        </mesh>
      </group>

      <group ref={satellites} position={[0.72, 0.08, 0]}>
        {nodes.map((node, index) => (
          <mesh
            key={index}
            position={[Math.cos(node.angle) * node.radius, node.height, Math.sin(node.angle) * node.radius]}
            scale={node.scale}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.18} roughness={0.25} />
          </mesh>
        ))}
      </group>

      <group ref={ribbon} position={[0.7, -0.48, -1.2]} rotation={[-0.35, -0.2, 0.18]}>
        {panels.map((panel, index) => (
          <mesh
            key={index}
            position={[Math.cos(panel.angle) * 2.25, Math.sin(panel.angle) * 0.58, Math.sin(panel.angle) * 0.45]}
            rotation={[0.22, panel.angle, panel.angle * 0.15]}
            scale={[panel.width, panel.height, 0.028]}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color={satelliteColors[index % satelliteColors.length]}
              emissive={satelliteColors[index % satelliteColors.length]}
              emissiveIntensity={0.08}
              metalness={0.42}
              roughness={0.28}
            />
          </mesh>
        ))}
      </group>

      <mesh position={[0.62, -1.72, -1.55]} rotation={[-0.72, -0.22, 0.08]} scale={[4.8, 0.08, 1.15]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#3b78ff" emissive="#071b4f" metalness={0.5} roughness={0.22} />
      </mesh>

      <ContactShadows position={[0, -2.18, 0]} opacity={0.32} scale={8} blur={2.4} far={4} />
      <Environment preset="city" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <SceneRig />
      </Canvas>
    </div>
  );
}
