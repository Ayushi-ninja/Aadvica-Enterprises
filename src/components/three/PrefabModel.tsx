"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PALETTE, sceneState } from "@/lib/sceneState";

function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

/**
 * Box-placeholder modular prefabricated structure.
 * Uses clean <boxGeometry> massing groups so a final .glb can replace it later.
 */
export function PrefabModel() {
  const rootRef = useRef<THREE.Group>(null);
  const roofUnitsRef = useRef<THREE.Group>(null);
  const roofDeckRef = useRef<THREE.Group>(null);
  const frontWallRef = useRef<THREE.Group>(null);
  const backWallRef = useRef<THREE.Group>(null);
  const leftWallRef = useRef<THREE.Group>(null);
  const rightWallRef = useRef<THREE.Group>(null);
  const interiorRef = useRef<THREE.Group>(null);
  const glassMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const deliveryGroupRef = useRef<THREE.Group>(null);
  const truckRef = useRef<THREE.Group>(null);
  const routeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const roadMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const interiorLightRef = useRef<THREE.PointLight>(null);
  const interiorGlowMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const { size, camera } = useThree();
  const isMobile = size.width < 768;
  const isTablet = size.width >= 768 && size.width < 1100;

  const lookTarget = useMemo(() => new THREE.Vector3(0, 0.9, 0), []);
  const truckPos = useMemo(() => new THREE.Vector3(), []);
  const truckTan = useMemo(() => new THREE.Vector3(), []);

  // Curved approach route leading cleanly onto the front-right edge of the site pad
  const { deliveryCurve, routeGeo, roadGeo } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4.6, -0.14, 6.4),
      new THREE.Vector3(3.15, -0.14, 4.9),
      new THREE.Vector3(1.15, -0.14, 3.85),
      new THREE.Vector3(-0.35, -0.14, 2.85),
      new THREE.Vector3(-0.25, -0.14, 2.15),
    ]);
    return {
      deliveryCurve: curve,
      routeGeo: new THREE.TubeGeometry(curve, 48, 0.09, 6, false),
      roadGeo: new THREE.TubeGeometry(curve, 48, 0.42, 6, false),
    };
  }, []);

  const columnCoords: [number, number, number][] = useMemo(
    () => [
      [-2.1, 0.95, -1.2],
      [0, 0.95, -1.2],
      [2.1, 0.95, -1.2],
      [-2.1, 0.95, 1.2],
      [0, 0.95, 1.2],
      [2.1, 0.95, 1.2],
    ],
    []
  );

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    const responsiveX = isMobile
      ? 0
      : isTablet
      ? sceneState.modelX * 0.65
      : sceneState.modelX;
    const responsiveY = isMobile
      ? sceneState.modelY - 0.1
      : sceneState.modelY;
    const responsiveScale = isMobile
      ? sceneState.modelScale * 0.64
      : isTablet
      ? sceneState.modelScale * 0.82
      : sceneState.modelScale;

    if (rootRef.current) {
      rootRef.current.position.x = damp(
        rootRef.current.position.x,
        responsiveX,
        4.5,
        dt
      );
      rootRef.current.position.y = damp(
        rootRef.current.position.y,
        responsiveY + Math.sin(t * 0.7) * 0.03,
        4.5,
        dt
      );
      rootRef.current.position.z = damp(
        rootRef.current.position.z,
        sceneState.modelZ,
        4.5,
        dt
      );

      rootRef.current.rotation.y = damp(
        rootRef.current.rotation.y,
        sceneState.modelRotY + sceneState.pointerX * 0.09,
        4,
        dt
      );
      rootRef.current.rotation.x = damp(
        rootRef.current.rotation.x,
        sceneState.pointerY * 0.03,
        4,
        dt
      );

      const s = damp(rootRef.current.scale.x, responsiveScale, 4.5, dt);
      rootRef.current.scale.setScalar(s);
    }

    const camXTarget = isMobile
      ? sceneState.camX * 0.95
      : sceneState.camX + sceneState.pointerX * 0.18;
    const camYTarget = isMobile
      ? sceneState.camY + 0.45
      : sceneState.camY - sceneState.pointerY * 0.14;
    const camZTarget = isMobile ? sceneState.camZ * 1.18 : sceneState.camZ;

    camera.position.x = damp(camera.position.x, camXTarget, 4.2, dt);
    camera.position.y = damp(camera.position.y, camYTarget, 4.2, dt);
    camera.position.z = damp(camera.position.z, camZTarget, 4.2, dt);

    const lookX = isMobile ? 0 : sceneState.targetX;
    const lookY = isMobile ? sceneState.targetY - 0.15 : sceneState.targetY;
    lookTarget.x = damp(lookTarget.x, lookX, 4.2, dt);
    lookTarget.y = damp(lookTarget.y, lookY, 4.2, dt);
    lookTarget.z = damp(lookTarget.z, sceneState.targetZ, 4.2, dt);
    camera.lookAt(lookTarget);

    // Exploded Construction Layers
    const ex = sceneState.explode;
    const lift = sceneState.roofLift;

    if (roofUnitsRef.current) {
      roofUnitsRef.current.position.y = damp(
        roofUnitsRef.current.position.y,
        lift * 1.85 + ex * 0.45,
        5,
        dt
      );
    }
    if (roofDeckRef.current) {
      roofDeckRef.current.position.y = damp(
        roofDeckRef.current.position.y,
        lift * 1.1 + ex * 0.2,
        5,
        dt
      );
    }
    if (frontWallRef.current) {
      frontWallRef.current.position.z = damp(
        frontWallRef.current.position.z,
        ex * 0.95,
        5,
        dt
      );
    }
    if (backWallRef.current) {
      backWallRef.current.position.z = damp(
        backWallRef.current.position.z,
        -ex * 0.95,
        5,
        dt
      );
    }
    if (leftWallRef.current) {
      leftWallRef.current.position.x = damp(
        leftWallRef.current.position.x,
        -ex * 0.9,
        5,
        dt
      );
    }
    if (rightWallRef.current) {
      rightWallRef.current.position.x = damp(
        rightWallRef.current.position.x,
        ex * 0.9,
        5,
        dt
      );
    }

    if (glassMatRef.current) {
      glassMatRef.current.opacity = damp(
        glassMatRef.current.opacity,
        0.42 - sceneState.frontFade * 0.26,
        5,
        dt
      );
      glassMatRef.current.emissiveIntensity = damp(
        glassMatRef.current.emissiveIntensity,
        sceneState.nightMode * 1.15,
        4,
        dt
      );
    }

    if (interiorLightRef.current) {
      interiorLightRef.current.intensity = damp(
        interiorLightRef.current.intensity,
        sceneState.nightMode * 4.5,
        4,
        dt
      );
    }

    if (interiorGlowMatRef.current) {
      interiorGlowMatRef.current.emissiveIntensity = damp(
        interiorGlowMatRef.current.emissiveIntensity,
        sceneState.nightMode * 0.75,
        4,
        dt
      );
    }

    // Delivery curved route + box truck (reversible: pure function of deliveryProgress)
    const dp = THREE.MathUtils.clamp(sceneState.deliveryProgress, 0, 1);
    const routeVisible = dp > 0.01;
    if (deliveryGroupRef.current) {
      deliveryGroupRef.current.visible = routeVisible;
    }
    const routeOpacity = THREE.MathUtils.smoothstep(dp, 0.01, 0.16);
    if (routeMatRef.current) {
      routeMatRef.current.opacity = routeOpacity * 0.9;
    }
    if (roadMatRef.current) {
      roadMatRef.current.opacity = routeOpacity * 0.55;
    }
    if (truckRef.current && routeVisible) {
      const tPos = THREE.MathUtils.clamp(dp, 0.001, 0.999);
      deliveryCurve.getPointAt(tPos, truckPos);
      deliveryCurve.getTangentAt(tPos, truckTan);
      truckRef.current.position.set(truckPos.x, -0.02, truckPos.z);
      // Orient box truck along the curve tangent (reverses cleanly when scrolling up)
      truckRef.current.rotation.y = Math.atan2(truckTan.x, truckTan.z);
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.78, 0]} rotation={[0, -0.45, 0]}>
      {/* Base plinth / deck placeholder box */}
      <group position={[0, -0.09, 0]}>
        <mesh receiveShadow castShadow position={[0, 0.06, 0]}>
          <boxGeometry args={[5.4, 0.14, 3.45]} />
          <meshStandardMaterial color={PALETTE.plinth} flatShading roughness={0.82} />
        </mesh>
        <mesh receiveShadow position={[0, -0.06, 0]}>
          <boxGeometry args={[5.65, 0.1, 3.7]} />
          <meshStandardMaterial color={PALETTE.plinthEdge} flatShading roughness={0.9} />
        </mesh>
      </group>

      {/* Floor cassette placeholder box */}
      <mesh receiveShadow position={[0, 0.05, 0]}>
        <boxGeometry args={[4.35, 0.12, 2.55]} />
        <meshStandardMaterial color={PALETTE.cassette} flatShading roughness={0.78} />
      </mesh>

      {/* Primary structural steel frame boxes (ONE BLUE ACCENT) */}
      <group>
        {columnCoords.map((pos, idx) => (
          <mesh key={idx} position={pos} castShadow>
            <boxGeometry args={[0.12, 1.85, 0.12]} />
            <meshStandardMaterial
              color={PALETTE.blue}
              flatShading
              roughness={0.35}
              metalness={0.2}
            />
          </mesh>
        ))}
        <mesh position={[0, 1.88, 1.2]} castShadow>
          <boxGeometry args={[4.32, 0.11, 0.11]} />
          <meshStandardMaterial color={PALETTE.blue} flatShading roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.88, -1.2]} castShadow>
          <boxGeometry args={[4.32, 0.11, 0.11]} />
          <meshStandardMaterial color={PALETTE.blue} flatShading roughness={0.35} />
        </mesh>
        {[-2.1, 0, 2.1].map((x, idx) => (
          <mesh key={idx} position={[x, 1.88, 0]} castShadow>
            <boxGeometry args={[0.11, 0.11, 2.5]} />
            <meshStandardMaterial color={PALETTE.blue} flatShading roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Interior massing placeholder boxes (Zone A, Zone B, Utility Core) */}
      <group ref={interiorRef}>
        <pointLight
          ref={interiorLightRef}
          position={[0.45, 1.35, 0.15]}
          color="#ffd79a"
          intensity={0}
          distance={8}
          decay={1.6}
        />
        <mesh position={[-1.05, 0.56, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.9, 1.4]} />
          <meshStandardMaterial
            color={PALETTE.wallAlt}
            flatShading
            roughness={0.7}
          />
        </mesh>
        <mesh position={[0.45, 0.44, 0.25]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 0.65, 0.95]} />
          <meshStandardMaterial
            ref={interiorGlowMatRef}
            color={PALETTE.white}
            emissive={PALETTE.warmLit}
            emissiveIntensity={0}
            flatShading
            roughness={0.6}
          />
        </mesh>
        <mesh position={[1.45, 0.72, -0.45]} castShadow receiveShadow>
          <boxGeometry args={[0.85, 1.22, 1.05]} />
          <meshStandardMaterial
            color={PALETTE.blueSoft}
            flatShading
            roughness={0.55}
          />
        </mesh>
      </group>

      {/* Front wall envelope box: solid entry panel + blue door + glazed bay */}
      <group ref={frontWallRef}>
        <mesh position={[-1.08, 0.95, 1.2]} castShadow receiveShadow>
          <boxGeometry args={[1.9, 1.78, 0.1]} />
          <meshStandardMaterial color={PALETTE.wall} flatShading roughness={0.6} />
        </mesh>
        <mesh position={[-1.45, 0.8, 1.26]} castShadow>
          <boxGeometry args={[0.68, 1.48, 0.04]} />
          <meshStandardMaterial color={PALETTE.blue} flatShading roughness={0.35} />
        </mesh>
        <mesh position={[1.02, 0.95, 1.2]}>
          <boxGeometry args={[2.02, 1.72, 0.05]} />
          <meshPhysicalMaterial
            ref={glassMatRef}
            color={PALETTE.glass}
            emissive={PALETTE.warmLit}
            emissiveIntensity={0}
            roughness={0.14}
            transparent
            opacity={0.42}
            flatShading
          />
        </mesh>
        {[0.05, 1.02, 2.0].map((mx, idx) => (
          <mesh key={idx} position={[mx, 0.95, 1.23]}>
            <boxGeometry args={[0.05, 1.76, 0.06]} />
            <meshStandardMaterial color={PALETTE.frameDark} flatShading />
          </mesh>
        ))}
      </group>

      {/* Back wall envelope box */}
      <group ref={backWallRef}>
        <mesh position={[0, 0.95, -1.2]} castShadow receiveShadow>
          <boxGeometry args={[4.08, 1.78, 0.1]} />
          <meshStandardMaterial color={PALETTE.wallAlt} flatShading roughness={0.65} />
        </mesh>
      </group>

      {/* Left wall envelope box */}
      <group ref={leftWallRef}>
        <mesh position={[-2.1, 0.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 1.78, 2.28]} />
          <meshStandardMaterial color={PALETTE.wall} flatShading roughness={0.65} />
        </mesh>
      </group>

      {/* Right wall envelope box */}
      <group ref={rightWallRef}>
        <mesh position={[2.1, 0.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 1.78, 2.28]} />
          <meshStandardMaterial color={PALETTE.wallAlt} flatShading roughness={0.65} />
        </mesh>
      </group>

      {/* Roof deck box */}
      <group ref={roofDeckRef}>
        <mesh position={[0, 2.04, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.85, 0.16, 2.95]} />
          <meshStandardMaterial color={PALETTE.roofDark} flatShading roughness={0.55} />
        </mesh>
        <mesh position={[0, 2.04, 1.48]}>
          <boxGeometry args={[4.86, 0.1, 0.05]} />
          <meshStandardMaterial color={PALETTE.blue} flatShading roughness={0.35} />
        </mesh>
      </group>

      {/* Top modular equipment / solar placeholder boxes */}
      <group ref={roofUnitsRef}>
        {[-1.25, 0, 1.25].map((x, idx) => (
          <mesh
            key={idx}
            position={[x, 2.24, -0.15]}
            rotation={[0.14, 0, 0]}
            castShadow
          >
            <boxGeometry args={[1.02, 0.09, 1.42]} />
            <meshStandardMaterial
              color={PALETTE.blue}
              flatShading
              roughness={0.35}
              metalness={0.18}
            />
          </mesh>
        ))}
      </group>

      {/* DELIVERY: Curved approach route & box-placeholder truck (hidden outside Delivery) */}
      <group ref={deliveryGroupRef} visible={false}>
        {/* Pale road bed ribbon along curve */}
        <mesh geometry={roadGeo} scale={[1, 0.08, 1]} position={[0, -0.14, 0]}>
          <meshBasicMaterial
            ref={roadMatRef}
            color="#e2e8f0"
            transparent
            opacity={0}
          />
        </mesh>
        {/* Cobalt blue center route line */}
        <mesh geometry={routeGeo} scale={[1, 0.22, 1]} position={[0, -0.11, 0]}>
          <meshBasicMaterial
            ref={routeMatRef}
            color={PALETTE.blue}
            transparent
            opacity={0}
          />
        </mesh>

        {/* Box-placeholder delivery truck */}
        <group ref={truckRef} position={[4.6, -0.02, 6.4]}>
          {/* Chassis */}
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[0.72, 0.12, 1.9]} />
            <meshStandardMaterial color={PALETTE.frameDark} flatShading roughness={0.6} />
          </mesh>
          {/* Cab box (front = +Z) */}
          <mesh position={[0, 0.42, 0.62]} castShadow>
            <boxGeometry args={[0.68, 0.48, 0.56]} />
            <meshStandardMaterial color={PALETTE.white} flatShading roughness={0.45} />
          </mesh>
          {/* Windshield accent */}
          <mesh position={[0, 0.48, 0.905]}>
            <boxGeometry args={[0.56, 0.22, 0.02]} />
            <meshStandardMaterial color={PALETTE.frameDark} flatShading />
          </mesh>
          {/* Cargo module box */}
          <mesh position={[0, 0.5, -0.28]} castShadow>
            <boxGeometry args={[0.72, 0.62, 1.18]} />
            <meshStandardMaterial color={PALETTE.blue} flatShading roughness={0.38} />
          </mesh>
          {/* Tie-down strap accents */}
          {[-0.58, 0.02].map((sz, idx) => (
            <mesh key={idx} position={[0, 0.5, sz]}>
              <boxGeometry args={[0.75, 0.64, 0.06]} />
              <meshStandardMaterial color={PALETTE.frameDark} flatShading />
            </mesh>
          ))}
          {/* Wheels */}
          {[
            [-0.36, 0.08, 0.62],
            [0.36, 0.08, 0.62],
            [-0.36, 0.08, -0.35],
            [0.36, 0.08, -0.35],
            [-0.36, 0.08, -0.68],
            [0.36, 0.08, -0.68],
          ].map((wp, idx) => (
            <mesh key={idx} position={wp as [number, number, number]}>
              <boxGeometry args={[0.12, 0.2, 0.24]} />
              <meshStandardMaterial color={PALETTE.frameDark} flatShading />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
