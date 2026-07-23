import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Zap, Activity, Eye, RefreshCw, ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '../data/atlasnexData';

interface GlassCubeHeroProps {
  onOpenConsultation: () => void;
}

export const GlassCubeHero: React.FC<GlassCubeHeroProps> = ({ onOpenConsultation }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [inspectionMode, setInspectionMode] = useState<'normal' | 'neural' | 'xray' | 'pulse'>('normal');
  const [coreStats, setCoreStats] = useState({
    fps: 60,
    activeNodes: 1420,
    latency: '1.2ms',
    dataFlow: '48.2 GB/s',
  });

  // Ref to hold Three.js instances
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    cubeGroup: THREE.Group;
    coreSphere: THREE.Mesh;
    particlesMesh: THREE.Points;
    neuralLines: THREE.LineSegments;
    orbitRings: THREE.Group[];
    lightMesh: THREE.PointLight;
    mouseTarget: { x: number; y: number };
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 2. Lighting (Studio Lighting)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0x60a5fa, 2.5);
    mainLight.position.set(5, 8, 5);
    scene.add(mainLight);

    const highlightLight = new THREE.DirectionalLight(0x4fd1c5, 2.0);
    highlightLight.position.set(-5, -3, 3);
    scene.add(highlightLight);

    const coreLight = new THREE.PointLight(0x2563eb, 3, 10);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    // Group holding the entire cube assembly
    const cubeGroup = new THREE.Group();
    scene.add(cubeGroup);

    // 3. Outer Crystal Glass Cube
    const cubeSize = 2.4;
    const glassGeometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize, 4, 4, 4);

    // Physical Glass Material with transmission and refraction
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.05,
      roughness: 0.08,
      transmission: 0.88, // Glass clarity
      ior: 1.5,          // Glass refraction index
      thickness: 1.0,     // Beveled optical depth feel
      transparent: true,
      opacity: 0.4,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: false,
      depthWrite: false, // Prevents inner mesh occlusion depth buffer bugs
    });

    const glassCube = new THREE.Mesh(glassGeometry, glassMaterial);
    cubeGroup.add(glassCube);

    // Beveled inner edges (frosted wireframe border)
    const edgesGeo = new THREE.EdgesGeometry(glassGeometry);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.4,
    });
    const bevelEdges = new THREE.LineSegments(edgesGeo, edgesMat);
    cubeGroup.add(bevelEdges);

    // 4. Inner Volumetric Holographic "AI" Core
    const aiGroup = new THREE.Group();
    aiGroup.renderOrder = 10; // Always renders crisply inside/over glass refraction

    // Extrude settings for clean, bold 3D depth and smooth bevels
    const extrudeSettings = {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    };

    // --- Clean 2D Shape "A" ---
    const shapeA = new THREE.Shape();
    shapeA.moveTo(-0.48, -0.48);
    shapeA.lineTo(-0.16, 0.48);
    shapeA.lineTo(0.16, 0.48);
    shapeA.lineTo(0.48, -0.48);
    shapeA.lineTo(0.26, -0.48);
    shapeA.lineTo(0.17, -0.16);
    shapeA.lineTo(-0.17, -0.16);
    shapeA.lineTo(-0.26, -0.48);
    shapeA.closePath();

    // Triangle inner hole in "A"
    const holeA = new THREE.Path();
    holeA.moveTo(-0.08, 0.06);
    holeA.lineTo(0.08, 0.06);
    holeA.lineTo(0, 0.32);
    holeA.closePath();
    shapeA.holes.push(holeA);

    const geoA = new THREE.ExtrudeGeometry(shapeA, extrudeSettings);
    geoA.center();

    // --- Clean 2D Shape "I" ---
    const shapeI = new THREE.Shape();
    shapeI.moveTo(-0.12, -0.48);
    shapeI.lineTo(0.12, -0.48);
    shapeI.lineTo(0.12, 0.48);
    shapeI.lineTo(-0.12, 0.48);
    shapeI.closePath();

    const geoI = new THREE.ExtrudeGeometry(shapeI, extrudeSettings);
    geoI.center();

    // Volumetric Luminous Material (bold, vibrant, soft blue-white glow)
    const aiMaterial = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x2563eb,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
    });

    // High-contrast cyan line material for crisp holographic edge filaments
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
    });

    // Mesh "A"
    const meshA = new THREE.Mesh(geoA, aiMaterial);
    meshA.position.set(-0.38, 0, 0);
    const edgesA = new THREE.EdgesGeometry(geoA);
    const lineA = new THREE.LineSegments(edgesA, edgeMaterial);
    meshA.add(lineA);

    // Mesh "I"
    const meshI = new THREE.Mesh(geoI, aiMaterial);
    meshI.position.set(0.38, 0, 0);
    const edgesI = new THREE.EdgesGeometry(geoI);
    const lineI = new THREE.LineSegments(edgesI, edgeMaterial);
    meshI.add(lineI);

    aiGroup.add(meshA);
    aiGroup.add(meshI);

    // Mathematical Nodes on the AI structure
    const nodeGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const nodePositions = [
      [-0.38, 0.48, 0.12],
      [-0.62, -0.48, 0.12],
      [-0.14, -0.48, 0.12],
      [0.38, 0.48, 0.12],
      [0.38, -0.48, 0.12],
      [0, 0, 0.12],
    ];

    nodePositions.forEach(([nx, ny, nz]) => {
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(nx, ny, nz);
      aiGroup.add(nodeMesh);
    });

    // Add volumetric AI assembly inside the cube
    cubeGroup.add(aiGroup);

    // Keep coreSphere reference pointing to aiGroup for materials update
    const coreSphere = meshA;

    // 5. Orbiting Holographic Rings
    const orbitRings: THREE.Group[] = [];
    const ringRadii = [0.85, 1.02, 1.18];
    const ringColors = [0x4fd1c5, 0x60a5fa, 0x2563eb];

    ringRadii.forEach((radius, i) => {
      const ringGroup = new THREE.Group();
      const ringGeo = new THREE.TorusGeometry(radius, 0.008, 16, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: ringColors[i],
        transparent: true,
        opacity: 0.7,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ringGroup.add(ring);
      
      // Initial rotational tilt
      ringGroup.rotation.x = Math.PI * (0.2 + i * 0.3);
      ringGroup.rotation.y = Math.PI * (0.1 + i * 0.25);
      
      cubeGroup.add(ringGroup);
      orbitRings.push(ringGroup);
    });

    // 6. Neural Network Particle System & Dynamic Connections
    const particleCount = 280;
    const particlesGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      // Confine inside cube bounds
      const x = (Math.random() - 0.5) * 1.8;
      const y = (Math.random() - 0.5) * 1.8;
      const z = (Math.random() - 0.5) * 1.8;

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      particleVelocities.push({
        x: (Math.random() - 0.5) * 0.003,
        y: (Math.random() - 0.5) * 0.003,
        z: (Math.random() - 0.5) * 0.003,
      });
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x4fd1c5,
      size: 0.035,
      transparent: true,
      opacity: 0.85,
    });

    const particlesMesh = new THREE.Points(particlesGeo, particleMat);
    cubeGroup.add(particlesMesh);

    // Dynamic Neural Network Connection Lines
    const maxLines = 150;
    const linePositions = new Float32Array(maxLines * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.25,
    });
    const neuralLines = new THREE.LineSegments(lineGeo, lineMat);
    cubeGroup.add(neuralLines);

    // 7. Ground Soft Shadow plane
    const shadowGeo = new THREE.PlaneGeometry(3, 3);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x0e1117,
      transparent: true,
      opacity: 0.12,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.8;
    scene.add(shadowMesh);

    // Mouse Tracking
    const mouseTarget = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
      const y = -(((e.clientY - rect.top) / container.clientHeight) * 2 - 1);
      mouseTarget.x = x * 0.5;
      mouseTarget.y = y * 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    sceneRef.current = {
      scene,
      camera,
      renderer,
      cubeGroup,
      coreSphere,
      particlesMesh,
      neuralLines,
      orbitRings,
      lightMesh: coreLight,
      mouseTarget,
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // 1. Slow, luxury continuous cube rotation & floating
      cubeGroup.rotation.y = elapsedTime * 0.15;
      cubeGroup.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1;
      cubeGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.08;

      // Smooth mouse parallax tilt
      cubeGroup.rotation.x += (mouseTarget.y - cubeGroup.rotation.x) * 0.05;
      cubeGroup.rotation.z += (-mouseTarget.x - cubeGroup.rotation.z) * 0.05;

      // 2. AI Core Volumetric Hologram Pulse & Independent Rotation
      aiGroup.rotation.y = -elapsedTime * 0.32;
      aiGroup.rotation.x = Math.sin(elapsedTime * 0.25) * 0.08;
      aiGroup.position.y = Math.sin(elapsedTime * 0.6) * 0.05;

      // Pulse holographic emissive light
      aiMaterial.emissiveIntensity = 1.4 + Math.sin(elapsedTime * 2.5) * 0.6;
      coreLight.intensity = 2.8 + Math.sin(elapsedTime * 2.5) * 0.8;

      // 3. Orbiting Rings independent rotation
      orbitRings.forEach((ringGroup, idx) => {
        ringGroup.rotation.z += (idx + 1) * 0.008;
        ringGroup.rotation.y += (3 - idx) * 0.005;
      });

      // 4. Particles drift & neural connections updating
      const posAttr = particlesGeo.attributes.position as THREE.BufferAttribute;
      const positions = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += particleVelocities[i].x;
        positions[i * 3 + 1] += particleVelocities[i].y;
        positions[i * 3 + 2] += particleVelocities[i].z;

        // Bounce back inside bounds
        if (Math.abs(positions[i * 3]) > 1.0) particleVelocities[i].x *= -1;
        if (Math.abs(positions[i * 3 + 1]) > 1.0) particleVelocities[i].y *= -1;
        if (Math.abs(positions[i * 3 + 2]) > 1.0) particleVelocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      // Dynamic neural line connections between nearby particles
      let lineIndex = 0;
      const linePosArr = lineGeo.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount && lineIndex < maxLines; i++) {
        for (let j = i + 1; j < particleCount && lineIndex < maxLines; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 0.45) {
            linePosArr[lineIndex * 6] = positions[i * 3];
            linePosArr[lineIndex * 6 + 1] = positions[i * 3 + 1];
            linePosArr[lineIndex * 6 + 2] = positions[i * 3 + 2];

            linePosArr[lineIndex * 6 + 3] = positions[j * 3];
            linePosArr[lineIndex * 6 + 4] = positions[j * 3 + 1];
            linePosArr[lineIndex * 6 + 5] = positions[j * 3 + 2];

            lineIndex++;
          }
        }
      }
      lineGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update Three.js materials based on inspection mode
  useEffect(() => {
    if (!sceneRef.current) return;
    const { cubeGroup, coreSphere, neuralLines } = sceneRef.current;

    const glassMesh = cubeGroup.children[0] as THREE.Mesh;
    const glassMat = glassMesh.material as THREE.MeshPhysicalMaterial;

    if (inspectionMode === 'xray') {
      glassMat.wireframe = true;
      glassMat.opacity = 0.6;
      (coreSphere.material as THREE.MeshStandardMaterial).wireframe = true;
    } else if (inspectionMode === 'neural') {
      glassMat.wireframe = false;
      glassMat.opacity = 0.15;
      (coreSphere.material as THREE.MeshStandardMaterial).wireframe = false;
      (neuralLines.material as THREE.LineBasicMaterial).opacity = 0.8;
    } else if (inspectionMode === 'pulse') {
      glassMat.wireframe = false;
      glassMat.opacity = 0.3;
      (coreSphere.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.0;
    } else {
      glassMat.wireframe = false;
      glassMat.opacity = 0.35;
      (coreSphere.material as THREE.MeshStandardMaterial).wireframe = false;
      (coreSphere.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.8;
      (neuralLines.material as THREE.LineBasicMaterial).opacity = 0.25;
    }
  }, [inspectionMode]);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden flex flex-col justify-center">
      {/* Mesh Animated Subtle Gradient Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-100/40 via-cyan-50/30 to-transparent rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-2xl animate-float-slow" />
        
        {/* Subtle Technical Grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: `radial-gradient(#111827 1px, transparent 1px)`,
            backgroundSize: '28px 28px'
          }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Enterprise Typography & Storytelling */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 z-10">
            <div className="space-y-6">
              {/* Artistic Flair Editorial Section Line Accent */}
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-12 bg-[#2563EB]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                  Enterprise AI Solutions
                </span>
              </div>

              {/* Main Editorial Headline */}
              <h1 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.05] tracking-[-0.03em] text-[#111827]">
                Architecting<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#4FD1C5]">
                  Intelligent
                </span><br />
                Enterprises.
              </h1>

              {/* Subtext Body */}
              <p className="max-w-md text-[#6B7280] text-lg leading-relaxed font-light">
                We design, develop, and deploy scalable AI ecosystems that redefine the limits of human-machine collaboration.
              </p>

              {/* Artistic Flair Left-Border Metric Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2">
                <div className="flex flex-col gap-1 border-l-2 border-[#E5E7EB] pl-6">
                  <span className="text-2xl font-semibold text-[#111827]">99.8%</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#6B7280]">Inference Reliability</span>
                </div>
                <div className="flex flex-col gap-1 border-l-2 border-[#E5E7EB] pl-6">
                  <span className="text-2xl font-semibold text-[#2563EB]">$2.4B</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#6B7280]">Efficiency Unlocked</span>
                </div>
                <div className="flex flex-col gap-1 border-l-2 border-[#E5E7EB] pl-6">
                  <span className="text-2xl font-semibold text-[#111827]">100%</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#6B7280]">Data Sovereignty</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenConsultation}
                className="px-6 py-3.5 bg-[#2563EB] text-white text-[13px] font-semibold rounded-full shadow-[0_4px_12px_rgba(37,99,235,0.2)] hover:bg-[#1d4ed8] hover:shadow-[0_6px_16px_rgba(37,99,235,0.3)] transition-all cursor-pointer flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#4FD1C5]" />
                <span>Book Architecture Consultation</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <a
                href="#about"
                className="px-6 py-3.5 bg-white border border-[#E5E7EB] text-[#111827] text-[13px] font-semibold rounded-full hover:bg-gray-50 shadow-xs transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Explore Architecture</span>
                <ChevronDown className="w-4 h-4 text-[#6B7280]" />
              </a>
            </div>

          </div>

          {/* Right Column: Signature Transparent Glass AI Cube 3D Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[480px] sm:min-h-[560px] bg-[#0E1117] rounded-[40px] shadow-2xl overflow-hidden border border-gray-800">
            {/* Tech Grid Overlay */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}
            />

            {/* Outer Frame Backlight Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#2563EB]/20 via-[#4FD1C5]/10 to-transparent blur-3xl pointer-events-none" />

            {/* Interactive WebGL Container */}
            <div
              ref={mountRef}
              className="w-full h-[480px] sm:h-[560px] relative cursor-grab active:cursor-grabbing z-10"
              title="Drag mouse to rotate 3D Optical Glass Cube & Living AI Core"
            />

            {/* Floating Industry Chips at Bottom */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between gap-2 z-20 pointer-events-none">
              <div className="px-3.5 py-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-[10px] text-white font-medium uppercase tracking-widest shadow-sm">
                Finance
              </div>
              <div className="px-3.5 py-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-[10px] text-white font-medium uppercase tracking-widest shadow-sm">
                Healthcare
              </div>
              <div className="px-3.5 py-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-[10px] text-white font-medium uppercase tracking-widest shadow-sm">
                Gov-Tech
              </div>
            </div>

            {/* Interactive Inspection Mode Selector */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 glass-panel-dark px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 z-20 border border-white/10 text-white">
              <button
                onClick={() => setInspectionMode('normal')}
                className={`px-2.5 py-1 text-[10px] font-medium rounded-full transition-all ${
                  inspectionMode === 'normal'
                    ? 'bg-[#2563EB] text-white shadow-xs font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Crystal
              </button>
              <button
                onClick={() => setInspectionMode('neural')}
                className={`px-2.5 py-1 text-[10px] font-medium rounded-full transition-all ${
                  inspectionMode === 'neural'
                    ? 'bg-[#2563EB] text-white shadow-xs font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Neural
              </button>
              <button
                onClick={() => setInspectionMode('xray')}
                className={`px-2.5 py-1 text-[10px] font-medium rounded-full transition-all ${
                  inspectionMode === 'xray'
                    ? 'bg-[#2563EB] text-white shadow-xs font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                X-Ray
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
