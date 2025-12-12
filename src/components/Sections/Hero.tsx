import { useRef, useState, useEffect, Suspense } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, MeshReflectorMaterial, ContactShadows, Html, useProgress } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { motion } from 'framer-motion';

const modelPath = './inflation.glb';

function Loader() {
  const { progress } = useProgress();
  return <Html center><span style={{ color: 'white' }}>{progress.toFixed(0)}% loaded</span></Html>;
}

function Model({ ...props }) {
  const [model, setModel] = useState<THREE.Group | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<THREE.AnimationAction[]>([]);

  useEffect(() => {
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      modelPath,
      (gltf) => {
        const mesh = gltf.scene;
        const mixer = new THREE.AnimationMixer(mesh);
        mixerRef.current = mixer;

        if (gltf.animations && gltf.animations.length) {
          gltf.animations.forEach((clip) => {
            clip.duration = 6;
            const action = mixer.clipAction(clip);
            action.clampWhenFinished = true;
            action.loop = THREE.LoopOnce;
            action.setDuration(6);
            action.reset();
            action.play();
            actionsRef.current.push(action);
          });
        }
        setModel(mesh);
      },
      undefined,
      (err) => {
        console.error('An error happened loading the model:', err);
      }
    );

    return () => {
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
      }
    };
  }, []);

  useFrame((_, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }
  });

  const handleClick = () => {
    actionsRef.current.forEach((action) => {
      action.reset();
      action.play();
    });
  };

  if (!model) return null;

  return (
    <primitive
      {...props}
      object={model}
      castShadow
      receiveShadow
      onClick={handleClick}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    />
  );
}

function MetalGround({ ...props }) {
  return (
    <mesh {...props} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <MeshReflectorMaterial
        color="#1e1818"
        metalness={0.2}
        roughness={0.2}
        blur={[0, 0]}
        resolution={1024}
        mirror={0}
      />
    </mesh>
  );
}

const Hero = () => {
  return (
    <section id="hero" className="relative h-screen w-full bg-[#1e1818] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [-8, 30, 20], fov: 18 }} dpr={[1, 2]}>
          <directionalLight position={[0, 15, 0]} intensity={1} shadow-mapSize={1024} />
          <Environment preset="studio" background={false} environmentRotation={[0, Math.PI / -2, 0]} />

          <Suspense fallback={<Loader />}>
            <Model position={[0, 5, 0]} />
          </Suspense>

          <ContactShadows opacity={0.5} scale={10} blur={5} far={10} resolution={512} color="#000000" />
          <MetalGround rotation-x={Math.PI / -2} position={[0, -0.01, 0]} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={true}
            enableDamping={true}
            dampingFactor={0.05}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-start pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl pointer-events-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Future of <br /><span className="text-blue-500">Innovation</span>
            </h1>
            <p className="text-gray-300 text-xl mb-8">
              We build scalable corporate solutions powered by next-generation technology.
              Interact with the model to see our dynamic approach.
            </p>
            <div className="flex space-x-4">
              <a href="#contact" className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors">
                Get Started
              </a>
              <a href="#about" className="px-8 py-3 border border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors">
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
