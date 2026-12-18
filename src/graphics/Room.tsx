type Vec = [number, number, number];
function Block({
  at,
  size,
  color,
  metal = 0,
}: {
  at: Vec;
  size: Vec;
  color: string;
  metal?: number;
}) {
  return (
    <mesh position={at} scale={size} castShadow receiveShadow>
      <boxGeometry />
      <meshStandardMaterial
        color={color}
        metalness={metal}
        roughness={metal ? 0.38 : 0.73}
      />
    </mesh>
  );
}
function Cabinet({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Block at={[0, 0.43, 0]} size={[0.7, 0.79, 0.63]} color="#d3dde2" />
      {[0.23, 0.46, 0.69].map((y) => (
        <group key={y}>
          <Block
            at={[0, y, 0.326]}
            size={[0.66, 0.213, 0.025]}
            color="#fafafa"
          />
          <Block
            at={[0, y + 0.057, 0.35]}
            size={[0.26, 0.018, 0.027]}
            color="#70828e"
            metal={0.55}
          />
        </group>
      ))}
    </group>
  );
}
function Bench() {
  return (
    <group>
      <Block at={[0, 0.88, 0]} size={[2.85, 0.085, 1.04]} color="#c6b99d" />
      <Block at={[0, 0.928, 0]} size={[1.75, 0.009, 0.61]} color="#829fa9" />
      <Cabinet x={-0.94} z={0} />
      {[-0.39, 0.39].map((z) => (
        <Block
          key={z}
          at={[1.27, 0.43, z]}
          size={[0.06, 0.84, 0.06]}
          color="#899aa2"
          metal={0.5}
        />
      ))}
      <Block at={[0, 0.75, -0.39]} size={[2.61, 0.13, 0.06]} color="#ccd4d7" />
      <Block at={[0, 1.27, -0.43]} size={[2.68, 0.052, 0.29]} color="#e0e6e7" />
      {[-1.21, 1.21].map((x) => (
        <Block
          key={x}
          at={[x, 1.08, -0.43]}
          size={[0.038, 0.38, 0.038]}
          color="#708794"
          metal={0.55}
        />
      ))}
    </group>
  );
}
function Stool() {
  return (
    <group position={[0.34, 0, 1.03]}>
      <mesh position={[0, 0.54, 0]} castShadow>
        <cylinderGeometry args={[0.245, 0.22, 0.085, 32]} />
        <meshStandardMaterial color="#447e8c" roughness={0.6} />
      </mesh>
      <Block
        at={[0, 0.29, 0]}
        size={[0.055, 0.47, 0.055]}
        color="#87949a"
        metal={0.7}
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation-y={(i * 2 * Math.PI) / 5}>
          <Block
            at={[0, 0.065, 0.12]}
            size={[0.045, 0.04, 0.27]}
            color="#657983"
            metal={0.4}
          />
          <Block
            at={[0, 0.035, 0.245]}
            size={[0.055, 0.065, 0.065]}
            color="#404b54"
          />
        </group>
      ))}
    </group>
  );
}
export function Room({
  shadows,
  shadowMap,
}: {
  shadows: boolean;
  shadowMap: number;
}) {
  return (
    <>
      <color attach="background" args={["#eff4f7"]} />
      <hemisphereLight args={["#edf7ff", "#d7d2c7", 1.95]} />
      {/* A new light per preset releases the old shadow map. */}
      <directionalLight
        key={shadowMap}
        position={[-2, 5, -1]}
        intensity={2.6}
        castShadow={shadows}
        shadow-mapSize-width={shadowMap}
        shadow-mapSize-height={shadowMap}
        shadow-normalBias={0.012}
        shadow-bias={-0.0002}
      />
      <Block at={[0, -0.055, 0]} size={[9, 0.1, 8]} color="#d6dcdb" />
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
        <group key={i}>
          <Block at={[i, -0.003, 0]} size={[0.007, 0.004, 8]} color="#b9c3c4" />
          <Block at={[0, -0.003, i]} size={[9, 0.004, 0.007]} color="#b9c3c4" />
        </group>
      ))}
      <Block at={[0, 1.65, -2.8]} size={[9, 3.3, 0.12]} color="#f8faf8" />
      <Block at={[-3.55, 1.65, 0]} size={[0.12, 3.3, 8]} color="#e5e9e8" />
      <Block at={[0, 1.99, -2.7]} size={[5.7, 1.62, 0.12]} color="#b1c3cc" />
      <mesh position={[0, 1.99, -2.62]}>
        <planeGeometry args={[5.59, 1.52]} />
        <meshPhysicalMaterial
          color="#c7e8fb"
          emissive="#c8e6f4"
          emissiveIntensity={0.6}
          roughness={0.13}
          clearcoat={1}
        />
      </mesh>
      {[-1.87, -0.94, 0, 0.94, 1.87].map((x) => (
        <Block
          key={x}
          at={[x, 1.99, -2.6]}
          size={[0.049, 1.55, 0.055]}
          color="#f5fafb"
        />
      ))}
      <Block at={[0, 2.33, -2.6]} size={[5.6, 0.04, 0.045]} color="#f6f9f9" />
      <Block at={[0, 1.17, -2.57]} size={[5.84, 0.065, 0.34]} color="#eceeea" />
      {[-2.14, -1.41, -0.68, 0.05, 0.78, 1.51, 2.24].map((x) => (
        <Cabinet key={x} x={x} z={-2.24} />
      ))}
      <Block
        at={[0.05, 0.86, -2.23]}
        size={[5.24, 0.063, 0.77]}
        color="#c3cdd1"
      />
      <Bench />
      <Stool />
    </>
  );
}
