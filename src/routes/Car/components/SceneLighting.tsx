import { Environment, Lightformer } from '@react-three/drei';

/** A dark photo studio: softboxes for the reflections, one key light for the shadow. */
export const SceneLighting = () => (
  <>
    <directionalLight
      position={[0.8, 8, -0.4]}
      intensity={1.5}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-radius={5}
      shadow-bias={-0.0004}
      shadow-normalBias={0.03}
      shadow-camera-left={-4}
      shadow-camera-right={4}
      shadow-camera-top={4}
      shadow-camera-bottom={-4}
      shadow-camera-near={1}
      shadow-camera-far={14}
    />
    <Environment resolution={512} frames={1}>
      <color attach="background" args={['#15161a']} />
      {/* Overhead softbox: bonnet, roof and windscreen. */}
      <Lightformer
        form="rect"
        intensity={3}
        position={[0, 6, 0]}
        rotation-x={Math.PI / 2}
        scale={[4, 10, 1]}
      />
      {/* Long strips: the highlight that runs along each flank. */}
      <Lightformer
        form="rect"
        intensity={3.5}
        position={[7, 2.4, 0]}
        rotation-y={-Math.PI / 2}
        scale={[14, 1.4, 1]}
      />
      <Lightformer
        form="rect"
        intensity={3.5}
        position={[-7, 2.4, 0]}
        rotation-y={Math.PI / 2}
        scale={[14, 1.4, 1]}
      />
      {/* Front fill and rear rim. */}
      <Lightformer
        form="rect"
        intensity={2}
        position={[0, 2.2, 8]}
        rotation-y={Math.PI}
        scale={[7, 1.6, 1]}
      />
      <Lightformer
        form="rect"
        intensity={4}
        position={[0, 2.6, -8]}
        scale={[8, 1.2, 1]}
      />
    </Environment>
  </>
);
