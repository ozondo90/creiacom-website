import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { BrandButton } from './BrandButton';
import { PROJECT_LINK } from '../shared/contact';
import { cld } from '../shared/cloudinary';

const CLD = 'https://res.cloudinary.com/dh9lweo5j/image/upload';

/** Full-screen images of the hero, in order, each with its own tagline (CRéiACOM, 24/12/2026). */
const HERO_SLIDES: { image: string; tagline: string }[] = [
  { image: `${CLD}/v1797844570/hero-portrait-original-4k_dxqbrf.jpg`, tagline: 'Devenez la marque qu’on remarque.' },
  { image: `${CLD}/v1797927372/hero-bureau-ordinateur-1920x1080_thob8w.webp`, tagline: 'Vous avez l’idée. Nous lui donnons vie.' },
  { image: `${CLD}/v1797927372/hero-groupe-ordinateur-1920x1080_kxbdik.webp`, tagline: 'Un seul studio. Tous les talents.' },
  { image: `${CLD}/v1797844569/hero-restobar-2-ordinateur-1920x1080_lmp2hb.webp`, tagline: 'Reconnu avant même d’être goûté.' },
  { image: `${CLD}/v1797844570/hero-logos-ordinateur-1920x1080_ks4ghb.webp`, tagline: 'Ils ont leur logo. Et vous ?' },
  { image: `${CLD}/v1797844569/hero-creiacom-ordinateur-1920x1080_jbj12c.webp`, tagline: 'Sortez votre marque de l’écran.' },
];

const HERO_IMAGES = HERO_SLIDES.map((slide) => slide.image);

const vertexShader = `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
}
`;

const fragmentShader = `
uniform sampler2D uTexCurrent;
uniform sampler2D uTexNext;
uniform vec2 uResolution;
uniform vec2 uImageRes;
uniform float uProgress;
uniform float uWaveFreq;
uniform float uWavePow;
uniform float uFalloff;
uniform float uWaveWidth;
uniform float uCrossfadeWidth;
uniform float uBoostStrength;
uniform float uMobile;
varying vec2 vUv;

vec2 getImageUv(vec2 uv, vec2 resolution, vec2 texResolution) {
  if (texResolution.x <= 0.0 || texResolution.y <= 0.0) return uv;
  float containerAspect = resolution.x / resolution.y;
  float texAspect = texResolution.x / texResolution.y;
  
  vec2 scale = vec2(1.0);
  if (containerAspect > texAspect) {
    scale = vec2(1.0, texAspect / containerAspect);
  } else {
    scale = vec2(containerAspect / texAspect, 1.0);
  }
  return (uv - 0.5) * scale + 0.5;
}

void main(){
  vec2 uv = vUv;

  // Full-screen image on every screen size (the box covers the whole canvas)
  vec2 boxMin = vec2(0.0, 0.0);
  vec2 boxMax = vec2(1.0, 1.0);

  // Remap UV to box space for cover logic
  vec2 boxUv = (uv - boxMin) / (boxMax - boxMin);
  vec2 boxRes = uResolution * (boxMax - boxMin);

  vec2 center = vec2(0.5); // Center of boxUv
  
  // Ripple effect calculations in box aspect space
  vec2 aspectUV = boxUv;
  aspectUV.y *= boxRes.y / boxRes.x;
  vec2 aspectCenter = center;
  aspectCenter.y *= boxRes.y / boxRes.x;
  float dist = distance(aspectUV, aspectCenter);

  // Progressive wave expansion
  float waveFront = uProgress;
  float trailing = dist - waveFront;
  
  float wave = 0.0;
  if (uProgress > 0.001 && trailing > -uWaveWidth && trailing < 0.0) {
    float age = -trailing;
    float decay = exp(-age * uFalloff);
    wave = sin(age * uWaveFreq) * decay;
  }
  
  float ripple = wave * uWavePow;

  vec2 direction = normalize(boxUv - center);
  vec2 distortion = direction * ripple;

  // Both textures sample using the same distorted UV
  vec2 imageUv = getImageUv(boxUv + distortion, boxRes, uImageRes);

  vec4 currentImage = texture2D(uTexCurrent, imageUv);
  vec4 nextImage = texture2D(uTexNext, imageUv);

  // Smooth blending boundary that follows the ripple
  float blend = smoothstep(0.0, uCrossfadeWidth, -trailing);
  if (uProgress < 0.001) blend = 0.0;
  vec4 finalImage = mix(currentImage, nextImage, blend);

  // Extra brightness pop at the ripple edge
  float glow = 0.0;
  if (uProgress > 0.001 && trailing > -uWaveWidth && trailing < 0.0) {
    float age = -trailing;
    float decayForGlow = exp(-age * uFalloff);
    glow = decayForGlow * uBoostStrength;
  }
  finalImage.rgb += finalImage.rgb * glow;

  gl_FragColor = finalImage;
}
`;

export const HeroSlider = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const currentIndexRef = useRef(0);
  // Index of the tagline on screen: changes when the next image starts to appear.
  const [currentIndex, setCurrentIndex] = useState(0);
  const isTransitioning = useRef(false);

  // Three.js Refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.OrthographicCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const texturesRef = useRef<THREE.Texture[]>([]);

  const rippleConfig = useRef({
    waveWidth: 0.5,
    endValue: 0,
  });

  const getMaxDistance = (w: number, h: number) => {
    const ratio = h / w;
    const cx = 0.5;
    const cy = 0.5 * ratio;
    return Math.sqrt(cx * cx + cy * cy);
  };

  useEffect(() => {
    let isMounted = true;
    let animationId: number;
    let renderer: THREE.WebGLRenderer;
    let handleResize: () => void;

    const init = () => {
      if (!canvasContainerRef.current || !containerRef.current || !isMounted) return;

      // --- Init Scene ---
      const scene = new THREE.Scene();
      sceneRef.current = scene;

      const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.01, 10);
      camera.position.z = 1;
      cameraRef.current = camera;

      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      // Initial ripple end value
      rippleConfig.current.endValue = getMaxDistance(width, height) + rippleConfig.current.waveWidth;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      canvasContainerRef.current.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      // --- Load Textures ---
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');

      const initMesh = () => {
        if (!isMounted || meshRef.current) return; 
        
        const w = containerRef.current?.clientWidth || window.innerWidth;
        const h = containerRef.current?.clientHeight || window.innerHeight;
        const isDesktop = w > 1000;

        const fallback = new THREE.DataTexture(new Uint8Array([0,0,0,255]), 1, 1);
        fallback.needsUpdate = true;
        const currentTex = texturesRef.current[0] || fallback;
        const nextTex = texturesRef.current[1] || currentTex;

        const getTexRes = (tex: THREE.Texture) => {
          const img = tex?.image as any;
          if (img && img.width > 0 && img.height > 0) {
            return new THREE.Vector2(img.width, img.height);
          }
          // Default to common aspect ratio if not loaded
          return new THREE.Vector2(1920, 1080);
        };

        // Always use full-screen plane for shader-based bounding box
        const nX = 0;
        const geo = { width: 1, height: 1 };

        // Calculate viewport resolution for proper cover logic in shader
        const viewportRes = new THREE.Vector2(w, h);

        const uniforms = {
          uTexCurrent: { value: currentTex },
          uTexNext: { value: nextTex },
          uResolution: { value: viewportRes },
          uImageRes: { value: getTexRes(currentTex) },
          uProgress: { value: 0.0 },
          uWaveFreq: { value: 25.0 },
          uWavePow: { value: 0.035 },
          uFalloff: { value: 10.0 },
          uWaveWidth: { value: rippleConfig.current.waveWidth },
          uCrossfadeWidth: { value: 0.05 },
          uBoostStrength: { value: 0.15 },
          uMobile: { value: isDesktop ? 0.0 : 1.0 }
        };

        const material = new THREE.ShaderMaterial({
          uniforms,
          vertexShader,
          fragmentShader,
          transparent: true
        });
        materialRef.current = material;

        const geometry = new THREE.PlaneGeometry(geo.width, geo.height);
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(nX, 0, 0);
        scene.add(mesh);
        meshRef.current = mesh;
      };

      const loadTextures = async () => {
        // Image width adapted to the screen (cahier vidéo 6.4): phones get a lighter file.
        const screenWidth = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
        const heroWidth = screenWidth <= 1080 ? 1080 : screenWidth <= 1920 ? 1920 : 2560;
        for (let i = 0; i < HERO_IMAGES.length; i++) {
          const texture = await new Promise<THREE.Texture>((resolve) => {
            loader.load(
              cld(HERO_IMAGES[i], heroWidth),
              (tex) => resolve(tex),
              undefined,
              () => {
                const dummy = new THREE.DataTexture(new Uint8Array([20, 20, 20, 255]), 1, 1);
                dummy.needsUpdate = true;
                resolve(dummy);
              }
            );
          });

          if (!isMounted) return;
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.wrapS = THREE.ClampToEdgeWrapping;
          texture.wrapT = THREE.ClampToEdgeWrapping;
          texturesRef.current[i] = texture;
        }
        if (isMounted) initMesh();
      };

      loadTextures();

      handleResize = () => {
        if (!renderer || !materialRef.current || !containerRef.current || !meshRef.current) return;
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight;
        const isD = w > 1000;

        renderer.setSize(w, h);

        // Update ripple config
        rippleConfig.current.endValue = getMaxDistance(w, h) + rippleConfig.current.waveWidth;

        // Always full screen
        const viewportRes = new THREE.Vector2(w, h);
        materialRef.current.uniforms.uResolution.value.copy(viewportRes);
        materialRef.current.uniforms.uMobile.value = isD ? 0.0 : 1.0;

        meshRef.current.geometry.dispose();
        meshRef.current.geometry = new THREE.PlaneGeometry(1, 1);
        meshRef.current.position.set(0, 0, 0);
      };

      window.addEventListener('resize', handleResize);

      const animate = () => {
        if (!isMounted) return;
        animationId = requestAnimationFrame(animate);
        if (renderer && scene && camera) renderer.render(scene, camera);
      };
      animate();
    };

    // Use a small timeout to ensure the DOM is ready for certain browsers/environments
    const timer = setTimeout(init, 10);

    return () => {
      isMounted = false;
      clearTimeout(timer);
      if (animationId) cancelAnimationFrame(animationId);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (renderer) {
        renderer.dispose();
        if (canvasContainerRef.current && renderer.domElement.parentNode) {
          canvasContainerRef.current.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoplay = () => {
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    autoplayIntervalRef.current = setInterval(() => {
      handleNext();
    }, 6000);
  };

  const handleNext = () => {
    if (isTransitioning.current || !materialRef.current) return;
    isTransitioning.current = true;
    
    // Reset autoplay timer on manual click
    startAutoplay();

    const oldIndex = currentIndexRef.current;
    const nextIndex = (oldIndex + 1) % HERO_IMAGES.length;
    setCurrentIndex(nextIndex);

    // Helper for resolution
    const getTexRes = (tex: THREE.Texture) => {
      const img = tex?.image as any;
      if (img && img.width > 0) return new THREE.Vector2(img.width, img.height);
      return new THREE.Vector2(1920, 1080);
    };

    const currentTexture = texturesRef.current[oldIndex];
    const nextTexture = texturesRef.current[nextIndex];

    // Setup textures for transition
    materialRef.current.uniforms.uTexCurrent.value = currentTexture;
    materialRef.current.uniforms.uTexNext.value = nextTexture;
    
    const texRes = getTexRes(nextTexture);
    materialRef.current.uniforms.uImageRes.value.set(texRes.x, texRes.y);
    materialRef.current.uniforms.uProgress.value = 0;

    // 2. Start ripple with 0.3s delay (runs parallel to text exit)
    let clickUnlocked = false;
    gsap.to(materialRef.current.uniforms.uProgress, {
      value: rippleConfig.current.endValue,
      duration: 3.0,
      ease: 'power2.inOut',
      delay: 0.3,           // ← ripple starts after text begins exiting

      onUpdate: () => {
        // unlock next click early at 70% progress
        if (!clickUnlocked && materialRef.current && materialRef.current.uniforms.uProgress.value > rippleConfig.current.endValue * 0.7) {
          clickUnlocked = true;
          isTransitioning.current = false;
          currentIndexRef.current = nextIndex;
        }
      },

      onComplete: () => {
        if (materialRef.current) {
          materialRef.current.uniforms.uTexCurrent.value = texturesRef.current[nextIndex];
          materialRef.current.uniforms.uProgress.value = 0.0;
          
          const upcomingIndex = (nextIndex + 1) % HERO_IMAGES.length;
          materialRef.current.uniforms.uTexNext.value = texturesRef.current[upcomingIndex];
        }
      }
    });

  };

  // Auto-play effect
  useEffect(() => {
    startAutoplay();
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black cursor-pointer"
      onClick={handleNext}
    >
      {/* Three.js Canvas */}
      <div ref={canvasContainerRef} className="absolute inset-0 z-0" />

      {/* Dark shade so the centred text stays readable over the image */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-black/40 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.1)_70%)]" />

      {/* Noise Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10 z-20 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Hero content of the cahier: visible immediately, no entrance animation */}
      <div className="slide-content">
        {/* Fixed small line: the only H1 of the page (for Google) */}
        <h1 className="font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.15em] font-bold text-brand-white-warm/85 mb-5">
          Studio de design et de vidéo publicitaire au Bénin
        </h1>

        {/* Tagline of the image on screen; the box keeps its height so nothing jumps */}
        <div className="relative w-full max-w-[20ch] lg:max-w-[24ch] mx-auto min-h-[2.2em] text-[clamp(1.9rem,1.1rem+3.6vw,4.6rem)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold leading-[1.05] tracking-[-0.01em] [text-wrap:balance]"
            >
              {HERO_SLIDES[currentIndex].tagline}
            </motion.p>
          </AnimatePresence>
        </div>
        <p className="font-sans text-[16px] md:text-[18px] leading-relaxed opacity-85 max-w-[40rem] mx-auto mt-5 mb-8">
          Logo, identité visuelle, sites web, applications et vidéos publicitaires : nous créons les visuels qui donnent confiance à vos clients et leur donnent envie de vous écrire. Accessibles, directs, sans jargon.
        </p>
        {/* Clicks on the buttons must not change the image */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
          <BrandButton label="Discuter de mon projet" variant="accent" size="lg" href={PROJECT_LINK} external icon={MessageCircle} />
          <BrandButton label="Voir nos vidéos publicitaires" variant="white" size="lg" href="/video-ia/" icon={ArrowRight} />
        </div>
      </div>
    </div>
  );
};
