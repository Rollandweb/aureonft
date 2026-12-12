import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment, Lightformer, ContactShadows, MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = `${import.meta.env.BASE_URL}models/car-web.glb`;
const BG = "#111111";                    
const REST_YAW = -0.5;                   
const DRIVE_SECONDS = 3;

const ease = (t) => 1 - Math.pow(1 - t, 3);

function Car({ input, onArrive }) {
    const { scene } = useGLTF(MODEL_URL);
    const { viewport } = useThree();
    const outer = useRef();
    const inner = useRef();
    const lights = useRef([]);
    const t0 = useRef(null);
    const arrived = useRef(false);
    const reduced = useMemo(
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []
    );
    const glow = useGlowTexture();
    const targets = useMemo(() => [new THREE.Object3D(), new THREE.Object3D()], []);

    useEffect(() => {
        scene.traverse((o) => {
            if (!o.isMesh || !o.material) return;
            o.frustumCulled = false;
            const name = (o.material.name || "").toLowerCase();

            if (name.includes("carpaint") || o.name === "bodypaint_A") {
                const prev = o.material;
                o.material = new THREE.MeshPhysicalMaterial({
                    color: "#060606",
                    metalness: 0.55,
                    roughness: 0.32,
                    clearcoat: 0.7,
                    clearcoatRoughness: 0.1,
                    envMapIntensity: 1.1,
                });
                prev.dispose();
            } else {
                o.material.envMapIntensity = 1.1;
            }
        });
    }, [scene]);

    useFrame((state, dt) => {
        if (t0.current === null) t0.current = state.clock.elapsedTime;
        const raw = reduced ? 1 : Math.min((state.clock.elapsedTime - t0.current) / DRIVE_SECONDS, 1);
        const p = ease(raw);

        const dist = (1 - p) * 22;
        const xShift = window.innerWidth > 1000 ? viewport.width * 0.17 : 0;
        outer.current.rotation.y = REST_YAW;
        outer.current.position.set(
            xShift - Math.sin(REST_YAW) * dist, 0, -Math.cos(REST_YAW) * dist
        );

        const glow = THREE.MathUtils.smoothstep(raw, 0.25, 0.9);
        lights.current.forEach((l) => l && (l.intensity = 90 * glow));

        const scrollP = Math.min(window.scrollY / window.innerHeight, 1);
        const yaw = input.current.x * 0.18 + input.current.y * 0.12 + scrollP * 0.35;
        const k = 4;
        inner.current.rotation.y = THREE.MathUtils.damp(inner.current.rotation.y, yaw, k, dt);
        inner.current.rotation.z = THREE.MathUtils.damp(inner.current.rotation.z, -input.current.x * 0.015, k, dt);
        inner.current.rotation.x = THREE.MathUtils.damp(inner.current.rotation.x, input.current.y * 0.02, k, dt);

        if (raw >= 1 && !arrived.current) {
            arrived.current = true;
            onArrive();
        }
    });

    return (
        <group ref={outer}>
            {/* Soft light pool on the ground; follows the car as it drives in */}
            <mesh rotation-x={-Math.PI / 2} position={[0, 0.02, 0]} renderOrder={1}>
                <planeGeometry args={[26, 26]} />
                <meshBasicMaterial
                    map={glow}
                    color="#9fb4d6"
                    transparent
                    opacity={0.38}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
            <group ref={inner} scale={0.85}>
                <primitive object={scene} />
                {[-0.9, 0.9].map((x, i) => (
                    <spotLight
                        key={x}
                        ref={(el) => (lights.current[i] = el)}
                        position={[x, 0.85, 4.1]}
                        target={targets[i]}
                        angle={0.55}
                        penumbra={1}
                        intensity={0}
                        distance={26}
                        color="#cfe2ff"
                    />
                ))}
                <primitive object={targets[0]} position={[-0.9, 0, 16]} />
                <primitive object={targets[1]} position={[0.9, 0, 16]} />
            </group>
        </group>
    );
}

function useGlowTexture() {
    return useMemo(() => {
        const c = document.createElement("canvas");
        c.width = c.height = 256;
        const g = c.getContext("2d");
        const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        grad.addColorStop(0, "rgba(255,255,255,0.55)");
        grad.addColorStop(0.45, "rgba(255,255,255,0.2)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, 256, 256);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
    }, []);
}

function Floor() {
    return (
        <>
            <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]}>
                <planeGeometry args={[80, 80]} />
                <MeshReflectorMaterial
                    resolution={512}
                    blur={[300, 100]}
                    mixBlur={1}
                    mixStrength={14}
                    roughness={1}
                    depthScale={1}
                    minDepthThreshold={0.4}
                    maxDepthThreshold={1.4}
                    color="#0b0b0b"
                    metalness={0.6}
                    mirror={0.5}
                />
            </mesh>
            <ContactShadows position={[0, 0.01, 0]} opacity={0.9} scale={16} blur={2.5} far={3} resolution={512} />
        </>
    );
}

export default function CarStage({ onArrive }) {
    const input = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const move = (e) => {
            input.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            input.current.y = (e.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
    }, []);

    return (
        <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 1.6, 12.5], fov: 30 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
            onCreated={({ camera }) => camera.lookAt(0, 0.9, 0)}
        >
            <color attach="background" args={[BG]} />
            <fog attach="fog" args={[BG, 14, 34]} />
            <ambientLight intensity={0.15} />

            {/* Offline studio lighting: no HDR download needed */}
            <Environment resolution={256} environmentIntensity={0.7}>
                <Lightformer form="rect" intensity={3} position={[0, 6, -4]} scale={[14, 2, 1]} />
                <Lightformer form="rect" intensity={2} position={[0, 7, 1]} scale={[18, 4, 1]} rotation-x={Math.PI / 2} />
                <Lightformer form="rect" intensity={2} color="#0d6efd" position={[-8, 2, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
                <Lightformer form="rect" intensity={1.5} position={[8, 1, -2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
            </Environment>

            <Suspense fallback={null}>
                <Car input={input} onArrive={onArrive} />
                <Floor />
            </Suspense>
        </Canvas>
    );
}

useGLTF.preload(MODEL_URL);
