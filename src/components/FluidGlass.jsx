/* eslint-disable react/no-unknown-property */
import * as THREE from 'three';
import { useRef, useState, memo } from 'react';
import { Canvas, createPortal, useFrame, useThree } from '@react-three/fiber';
import {
    useFBO,
    MeshTransmissionMaterial,
    Text,
    Float
} from '@react-three/drei';
import { easing } from 'maath';

const ModeWrapper = memo(function ModeWrapper({
    children,
    followPointer = true,
    modeProps = {},
    ...props
}) {
    const ref = useRef(null);
    const buffer = useFBO();
    const { viewport: vp } = useThree();
    const [scene] = useState(() => new THREE.Scene());

    useFrame((state, delta) => {
        const { gl, viewport, pointer, camera } = state;
        const v = viewport.getCurrentViewport(camera, [0, 0, 15]);

        const destX = followPointer ? (pointer.x * v.width) / 2 : 0;
        const destY = followPointer ? (pointer.y * v.height) / 2 : 0;

        // Add some organic movement
        const t = state.clock.elapsedTime;
        const floatX = Math.sin(t / 2) * 0.5;
        const floatY = Math.cos(t / 3) * 0.5;

        easing.damp3(ref.current.position, [destX + floatX, destY + floatY, 15], 0.15, delta);

        // Rotate the object
        ref.current.rotation.x += delta * 0.2;
        ref.current.rotation.y += delta * 0.1;

        gl.setRenderTarget(buffer);
        gl.render(scene, camera);
        gl.setRenderTarget(null);
    });

    const { ior, thickness, anisotropy, chromaticAberration, ...extraMat } = modeProps;

    return (
        <>
            {createPortal(children, scene)}
            <mesh scale={[vp.width, vp.height, 1]}>
                <planeGeometry />
                <meshBasicMaterial map={buffer.texture} transparent opacity={1} />
            </mesh>
            <mesh
                ref={ref}
                scale={2.5}
                rotation-x={Math.PI / 2}
                {...props}
            >
                <torusKnotGeometry args={[1, 0.4, 128, 32]} />
                <MeshTransmissionMaterial
                    buffer={buffer.texture}
                    ior={ior ?? 1.15}
                    thickness={thickness ?? 1.5}
                    anisotropy={anisotropy ?? 0.1}
                    chromaticAberration={chromaticAberration ?? 0.06}
                    {...(typeof extraMat === 'object' && extraMat !== null ? extraMat : {})}
                />
            </mesh>
        </>
    );
});

function Typography() {
    return (
        <group>
            <Text
                position={[0, 0, 10]}
                fontSize={1.5}
                color="white"
                anchorX="center"
                anchorY="middle"
                fontWeight="bold"
            >
                Future
            </Text>
            <Text
                position={[0, -1.5, 12]}
                fontSize={0.5}
                color="#a5b4fc"
                anchorX="center"
                anchorY="middle"
            >
                Experience the clarity
            </Text>
        </group>
    );
}

function FloatingShapes() {
    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh position={[-3, 2, -5]}>
                <icosahedronGeometry args={[0.8, 0]} />
                <meshStandardMaterial color="#6366f1" />
            </mesh>
            <mesh position={[3, -2, -8]}>
                <octahedronGeometry args={[1.2, 0]} />
                <meshStandardMaterial color="#ec4899" />
            </mesh>
            <mesh position={[-2, -3, -4]}>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshStandardMaterial color="#3b82f6" />
            </mesh>
        </Float>
    )
}

export default function FluidGlass({ modeProps = {} }) {
    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Canvas camera={{ position: [0, 0, 20], fov: 15 }} gl={{ alpha: true }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                <pointLight position={[-10, -10, -10]} />

                <ModeWrapper modeProps={modeProps}>
                    <Typography />
                    <FloatingShapes />
                    <color attach="background" args={['#060010']} />
                </ModeWrapper>
            </Canvas>
        </div>
    );
}
