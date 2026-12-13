'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { media } from '../../lib/media';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  Maximize2,
  Minimize2,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Map,
  X,
  Compass,
  ChevronRight,
  Eye,
  Navigation,
} from 'lucide-react';
import { VIRTUAL_TOUR_SCENES, TourScene, TourHotspot } from '../../data/virtualTourData';

interface ProjectedHotspot {
  hotspot: TourHotspot;
  screenX: number;
  screenY: number;
  visible: boolean;
}

export const VirtualTourViewer: React.FC = () => {
  const { tr } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const textureLoaderRef = useRef<THREE.TextureLoader | null>(null);

  const [isTourStarted, setIsTourStarted] = useState<boolean>(true);
  const [currentSceneId, setCurrentSceneId] = useState<string>('scene-7'); // Penthouse Living default
  const [isLoadingScene, setIsLoadingScene] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isAutoRotate, setIsAutoRotate] = useState<boolean>(false);
  const [showMiniMap, setShowMiniMap] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Interior' | 'Exterior'>('All');
  const [projectedHotspots, setProjectedHotspots] = useState<ProjectedHotspot[]>([]);

  // Navigation variables in refs for smooth 60fps loop
  const isUserInteractingRef = useRef<boolean>(false);
  const onPointerDownPointerXRef = useRef<number>(0);
  const onPointerDownPointerYRef = useRef<number>(0);
  const onPointerDownLonRef = useRef<number>(0);
  const onPointerDownLatRef = useRef<number>(0);
  const lonRef = useRef<number>(0);
  const latRef = useRef<number>(0);
  const targetLonRef = useRef<number>(0);
  const targetLatRef = useRef<number>(0);
  const fovRef = useRef<number>(75);
  const reqAnimationIdRef = useRef<number | null>(null);

  const currentScene = VIRTUAL_TOUR_SCENES.find((s) => s.id === currentSceneId) || VIRTUAL_TOUR_SCENES[0];

  // Helper to load texture safely
  const loadSceneTexture = useCallback((sceneData: TourScene) => {
    if (!meshRef.current) return;
    setIsLoadingScene(true);

    if (!textureLoaderRef.current) {
      textureLoaderRef.current = new THREE.TextureLoader();
    }

    textureLoaderRef.current.load(
      sceneData.image,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;

        if (meshRef.current) {
          const mat = meshRef.current.material as THREE.MeshBasicMaterial;
          if (mat.map) {
            mat.map.dispose();
          }
          mat.map = texture;
          mat.color.set(0xffffff); // placeholder colour would otherwise tint the panorama near-black
          mat.needsUpdate = true;
        }
        setIsLoadingScene(false);
      },
      undefined,
      (err) => {
        console.warn('Failed to load scene texture, retrying fallback:', err);
        setIsLoadingScene(false);
      }
    );
  }, []);

  // Initialize Three.js scene
  useEffect(() => {
    if (!isTourStarted || !canvasContainerRef.current) return;

    const container = canvasContainerRef.current;
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(fovRef.current, width / height, 1, 1100);
    cameraRef.current = camera;

    // 3. Inverted Sphere Geometry (inside facing)
    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1); // Invert faces so texture is on the inside

    const material = new THREE.MeshBasicMaterial({ color: 0x222222 });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    meshRef.current = mesh;

    // 4. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Initial texture load
    loadSceneTexture(currentScene);

    // 5. Render loop
    const animate = () => {
      reqAnimationIdRef.current = requestAnimationFrame(animate);

      if (!cameraRef.current || !rendererRef.current || !sceneRef.current) return;

      if (isAutoRotate && !isUserInteractingRef.current) {
        targetLonRef.current += 0.12;
      }

      // Smooth damping
      lonRef.current += (targetLonRef.current - lonRef.current) * 0.1;
      latRef.current += (targetLatRef.current - latRef.current) * 0.1;

      // Restrict latitude to avoid flipping at poles
      latRef.current = Math.max(-85, Math.min(85, latRef.current));

      const phi = THREE.MathUtils.degToRad(90 - latRef.current);
      const theta = THREE.MathUtils.degToRad(lonRef.current);

      const targetX = 500 * Math.sin(phi) * Math.cos(theta);
      const targetY = 500 * Math.cos(phi);
      const targetZ = 500 * Math.sin(phi) * Math.sin(theta);

      cameraRef.current.lookAt(targetX, targetY, targetZ);
      rendererRef.current.render(sceneRef.current, cameraRef.current);

      // 6. Project 3D Hotspots to 2D screen coordinates
      if (currentScene.hotspots && currentScene.hotspots.length > 0 && container) {
        const cWidth = container.clientWidth;
        const cHeight = container.clientHeight;
        const halfWidth = cWidth / 2;
        const halfHeight = cHeight / 2;

        const updated: ProjectedHotspot[] = currentScene.hotspots.map((hs) => {
          // Convert yaw/pitch to 3D sphere coordinate
          // yaw is around Y axis, pitch is around X axis
          const hPhi = Math.PI / 2 - hs.pitch;
          const hTheta = hs.yaw + Math.PI; // Alignment offset

          const hsX = 450 * Math.sin(hPhi) * Math.sin(hTheta);
          const hsY = 450 * Math.cos(hPhi);
          const hsZ = 450 * Math.sin(hPhi) * Math.cos(hTheta);

          const pos = new THREE.Vector3(hsX, hsY, hsZ);
          pos.project(cameraRef.current!);

          // Check if point is in front of camera
          const isFront = pos.z < 1;
          const sX = pos.x * halfWidth + halfWidth;
          const sY = -(pos.y * halfHeight) + halfHeight;

          return {
            hotspot: hs,
            screenX: sX,
            screenY: sY,
            visible: isFront && sX >= -50 && sX <= cWidth + 50 && sY >= -50 && sY <= cHeight + 50,
          };
        });

        setProjectedHotspots(updated);
      } else {
        setProjectedHotspots([]);
      }
    };

    animate();

    // 7. Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!canvasContainerRef.current || !rendererRef.current || !cameraRef.current) return;
      const nw = canvasContainerRef.current.clientWidth;
      const nh = canvasContainerRef.current.clientHeight;
      if (nw === 0 || nh === 0) return;

      cameraRef.current.aspect = nw / nh;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(nw, nh);
    });

    resizeObserver.observe(container);

    // Cleanup
    return () => {
      resizeObserver.disconnect();
      if (reqAnimationIdRef.current) {
        cancelAnimationFrame(reqAnimationIdRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      if (meshRef.current) {
        meshRef.current.geometry.dispose();
        if ((meshRef.current.material as THREE.MeshBasicMaterial).map) {
          (meshRef.current.material as THREE.MeshBasicMaterial).map?.dispose();
        }
      }
    };
  }, [isTourStarted, loadSceneTexture, isAutoRotate]);

  // Load new texture when currentSceneId changes
  useEffect(() => {
    if (isTourStarted) {
      loadSceneTexture(currentScene);
    }
  }, [currentSceneId, isTourStarted, loadSceneTexture, currentScene]);

  // Mouse & Touch Pointer Listeners
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return; // Only primary button
    isUserInteractingRef.current = true;
    onPointerDownPointerXRef.current = e.clientX;
    onPointerDownPointerYRef.current = e.clientY;
    onPointerDownLonRef.current = targetLonRef.current;
    onPointerDownLatRef.current = targetLatRef.current;

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (!isUserInteractingRef.current) return;
      const deltaX = moveEvent.clientX - onPointerDownPointerXRef.current;
      const deltaY = moveEvent.clientY - onPointerDownPointerYRef.current;

      targetLonRef.current = onPointerDownLonRef.current - deltaX * 0.18;
      targetLatRef.current = onPointerDownLatRef.current + deltaY * 0.18;
    };

    const onPointerUp = () => {
      isUserInteractingRef.current = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  // Zoom via wheel
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (!cameraRef.current) return;
    const newFov = Math.max(35, Math.min(95, fovRef.current + e.deltaY * 0.05));
    fovRef.current = newFov;
    cameraRef.current.fov = newFov;
    cameraRef.current.updateProjectionMatrix();
  };

  const handleZoom = (delta: number) => {
    if (!cameraRef.current) return;
    const newFov = Math.max(35, Math.min(95, fovRef.current + delta));
    fovRef.current = newFov;
    cameraRef.current.fov = newFov;
    cameraRef.current.updateProjectionMatrix();
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.warn('Fullscreen request failed:', err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => {
        console.warn('Exit fullscreen failed:', err);
      });
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const filteredScenes = VIRTUAL_TOUR_SCENES.filter((s) => {
    if (activeCategory === 'All') return true;
    return s.category === activeCategory;
  });

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-[12px] overflow-hidden bg-[#1E2726] border border-[#E4DED5] shadow-lg select-none transition-all ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none border-0' : 'aspect-16/10 sm:aspect-16/9 min-h-[480px] lg:min-h-[580px]'
      }`}
    >
      {/* 3D Canvas Container */}
      <div
        ref={canvasContainerRef}
        onPointerDown={handlePointerDown}
        onWheel={handleWheel}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Loading Overlay */}
      {isLoadingScene && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-xs pointer-events-none transition-opacity">
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-[8px] bg-[#253331]/90 text-white text-[13.5px] font-medium shadow-md border border-white/10">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span><Tr>Loading 360° space...</Tr></span>
          </div>
        </div>
      )}

      {/* 3D Projected Navigation Hotspots */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {projectedHotspots.map(({ hotspot, screenX, screenY, visible }) => {
          if (!visible) return null;
          return (
            <div
              key={hotspot.id}
              style={{
                left: `${screenX}px`,
                top: `${screenY}px`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute pointer-events-auto transition-transform duration-75 group"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentSceneId(hotspot.targetSceneId);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 hover:bg-[#E9653B] text-white backdrop-blur-md border border-white/30 shadow-lg cursor-pointer transition-all transform hover:scale-105 active:scale-95"
                title={`Navigate to ${hotspot.title}`}
              >
                <div className="relative flex items-center justify-center w-3 h-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E9653B] opacity-75 group-hover:bg-white" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E9653B] group-hover:bg-white" />
                </div>
                <span className="text-[12px] font-semibold tracking-wide uppercase whitespace-nowrap">
                  <Tr>{hotspot.title}</Tr>
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-80" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Top Header Bar inside Viewer */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        {/* Current Space Badge */}
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/15 pointer-events-auto shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#E9653B] animate-pulse" />
          <span className="text-[13px] font-semibold text-white"><Tr>{currentScene.title}</Tr></span>
          <span className="text-[11.5px] text-white/60 uppercase tracking-wider font-mono">
            &bull; <Tr>{currentScene.category}</Tr>
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Mini-Map / Floor Plan Toggle */}
          <button
            type="button"
            onClick={() => setShowMiniMap(!showMiniMap)}
            className={`p-2 rounded-[8px] border transition-colors cursor-pointer shadow-sm ${
              showMiniMap
                ? 'bg-[#E9653B] text-white border-[#E9653B]'
                : 'bg-black/70 hover:bg-black/90 text-white border-white/20'
            }`}
            title={tr("Toggle Floor Plan / Map")}
          >
            <Map className="w-4 h-4" />
          </button>

          {/* Auto Rotate Toggle */}
          <button
            type="button"
            onClick={() => setIsAutoRotate(!isAutoRotate)}
            className={`p-2 rounded-[8px] border transition-colors cursor-pointer shadow-sm ${
              isAutoRotate
                ? 'bg-[#3E6665] text-white border-[#3E6665]'
                : 'bg-black/70 hover:bg-black/90 text-white border-white/20'
            }`}
            title={tr(isAutoRotate ? 'Stop auto-rotate' : 'Start auto-rotate')}
          >
            <RotateCw className={`w-4 h-4 ${isAutoRotate ? 'animate-spin' : ''}`} />
          </button>

          {/* Zoom In */}
          <button
            type="button"
            onClick={() => handleZoom(-10)}
            className="p-2 rounded-[8px] bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-colors cursor-pointer shadow-sm"
            title={tr("Zoom in")}
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {/* Zoom Out */}
          <button
            type="button"
            onClick={() => handleZoom(10)}
            className="p-2 rounded-[8px] bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-colors cursor-pointer shadow-sm"
            title={tr("Zoom out")}
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-[8px] bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-colors cursor-pointer shadow-sm"
            title={tr(isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen')}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mini-Map Floor Plan Overlay */}
      {showMiniMap && (
        <div className="absolute top-16 right-4 z-30 w-72 sm:w-80 rounded-[10px] overflow-hidden bg-[#253331]/95 text-white border border-white/20 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-black/40">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-white/90">
              <Tr>Architectural Site Map</Tr>
            </span>
            <button
              type="button"
              onClick={() => setShowMiniMap(false)}
              className="text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3">
            <div className="relative rounded-[6px] overflow-hidden border border-white/10 bg-black aspect-4/3">
              <img loading="lazy" decoding="async"
                src={media("/virtual-tour/preview.jpg")}
                alt={tr("Floor plan preview")}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded bg-black/70 backdrop-blur-xs text-[11px] text-white/80 text-center">
                <Tr>Viewing:</Tr> <strong className="text-white font-semibold"><Tr>{currentScene.title}</Tr></strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Scene Thumbnail Navigator Bar */}
      <div className="absolute bottom-3 left-3 right-3 z-20 pointer-events-none">
        <div className="pointer-events-auto bg-black/75 backdrop-blur-md rounded-[10px] border border-white/15 p-2 shadow-xl">
          <div className="flex items-center justify-between gap-3 mb-1.5 px-1.5 text-[11.5px] text-white/80">
            <div className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#E9653B]" />
              <span className="font-semibold text-white"><Tr>Select room or view:</Tr></span>
            </div>
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1">
              {(['All', 'Interior', 'Exterior'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2 py-0.5 rounded text-[10.5px] font-medium transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#E9653B] text-white font-semibold'
                      : 'text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Tr>{cat}</Tr>
                </button>
              ))}
            </div>
          </div>

          {/* Thumbnails list */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {filteredScenes.map((scene) => {
              const isSelected = scene.id === currentSceneId;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setCurrentSceneId(scene.id)}
                  className={`group relative shrink-0 w-24 sm:w-28 rounded-[6px] overflow-hidden border transition-all text-left cursor-pointer ${
                    isSelected
                      ? 'border-[#E9653B] ring-2 ring-[#E9653B]/50'
                      : 'border-white/20 hover:border-white/60 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-16/10 w-full overflow-hidden bg-black/40">
                    <img loading="lazy" decoding="async"
                      src={scene.thumbnail}
                      alt={tr(scene.title as string)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="px-1.5 py-1 bg-black/85">
                    <span className="block text-[11px] font-semibold text-white truncate">
                      <Tr>{scene.title}</Tr>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
