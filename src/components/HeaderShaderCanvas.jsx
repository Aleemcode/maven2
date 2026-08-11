import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Moving Halftone Scanline Dither Matrix GLSL Shader (Inspired by User Reference Image)
const HalftoneScanlineMatrixShader = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uVelocity: { value: new THREE.Vector2(0.0, 0.0) },
    uResolution: { value: new THREE.Vector2(766, 123) },
    uPrimaryColor: { value: new THREE.Color(0.231, 0.510, 0.965) }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { 
      vUv = uv; 
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); 
    }
  `,
  fragmentShader: `
    uniform float uTime; 
    uniform vec2 uMouse; 
    uniform vec2 uVelocity;
    uniform vec2 uResolution; 
    uniform vec3 uPrimaryColor;
    varying vec2 vUv;

    float hash(vec2 p) { 
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); 
    }

    void main() {
      vec2 st = vUv;

      // 1. Moving Horizontal CRT Phosphor Scanlines
      float scanlines = sin(st.y * 140.0 + uTime * 2.2) * 0.5 + 0.5;

      // 2. Micro Dither Grid Matrix (Halftone Block Patterns)
      float cellX = floor(st.x * 120.0);
      float cellY = floor(st.y * 50.0);
      float n = hash(vec2(cellX, cellY));

      // 3. Moving Wave Displacement & Distortion
      float wave = sin(st.x * 15.0 + st.y * 8.0 + uTime * 1.8 + n * 3.14) * 0.5 + 0.5;

      // 4. Mouse Displacement Field
      vec2 mouseOffset = (st - uMouse);
      float dist = length(mouseOffset);
      float mousePush = smoothstep(0.4, 0.0, dist);

      // Halftone dot / line width modulation
      float lineIntensity = step(0.35 - wave * 0.25 - mousePush * 0.2, fract(st.y * 50.0));
      float dotGrid = step(0.4, fract(st.x * 120.0)) * lineIntensity;

      // Composite Halftone Luminance
      float pattern = mix(dotGrid, scanlines, 0.45) + (wave * 0.25) + (mousePush * 0.35);

      // Color Palette Tone: Blend Paper Tint with Active Primary Accent Scale
      vec3 paperBg = vec3(0.97, 0.97, 0.96);
      vec3 darkLine = vec3(0.12, 0.12, 0.14);
      vec3 activeAccent = mix(darkLine, uPrimaryColor, 0.75 + mousePush * 0.25);

      vec3 finalColor = mix(paperBg, activeAccent, clamp(pattern * 0.35 + mousePush * 0.2, 0.0, 0.85));

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
};

function ShaderMesh({ activeColor }) {
  const meshRef = useRef();
  const prevMouse = useRef({ x: 0.5, y: 0.5 });

  // Update uPrimaryColor uniform whenever activeColor changes
  useEffect(() => {
    if (meshRef.current && meshRef.current.material.uniforms.uPrimaryColor) {
      meshRef.current.material.uniforms.uPrimaryColor.value.set(activeColor || '#3B82F6');
    }
  }, [activeColor]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (meshRef.current && meshRef.current.material.uniforms) {
        const x = e.clientX / window.innerWidth;
        const y = 1.0 - (e.clientY / window.innerHeight);

        const vx = x - prevMouse.current.x;
        const vy = y - prevMouse.current.y;
        prevMouse.current = { x, y };

        if (meshRef.current.material.uniforms.uMouse) {
          meshRef.current.material.uniforms.uMouse.value.set(x, y);
        }
        if (meshRef.current.material.uniforms.uVelocity) {
          meshRef.current.material.uniforms.uVelocity.value.set(vx, vy);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current && meshRef.current.material.uniforms.uTime) {
      meshRef.current.material.uniforms.uTime.value = state.clock.getElapsedTime();
      meshRef.current.material.uniforms.uVelocity.value.multiplyScalar(0.92);
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial args={[HalftoneScanlineMatrixShader]} />
    </mesh>
  );
}

export default function HeaderShaderCanvas({ activeColor }) {
  return (
    <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
      <Canvas
        orthographic
        camera={{ left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 10 }}
        style={{ width: '100%', height: '100%' }}
        gl={{ antialias: true, alpha: true }}
      >
        <ShaderMesh activeColor={activeColor} />
      </Canvas>
    </div>
  );
}
