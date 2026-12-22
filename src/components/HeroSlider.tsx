import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

interface Slide {
  title: string;
  description: string;
  image: string;
}

const HERO_SLIDES: Slide[] = [
  {
    title: 'Assez calme pour écouter et comprendre.',
    description: 'Accessible, direct, sans costume ni jargon. Exactement comme les marques qui durent — ce qui compte, c\'est ce qu\'il y a dedans.',
    image: 'https://res.cloudinary.com/dh9lweo5j/image/upload/v1797844570/hero-portrait-original-4k_dxqbrf.jpg'
  },
  {
    title: 'Assez redoutable pour faire la différence.',
    description: 'Chaque projet commence par une question : quelle histoire cette marque doit-elle raconter ? Le design vient après. Toujours.',
    image: 'https://res.cloudinary.com/dh9lweo5j/image/upload/v1797927372/hero-bureau-ordinateur-1920x1080_thob8w.webp'
  },
  {
    title: 'Identité. Visuel. Tout tient ensemble.',
    description: 'Identité visuelle, motion, direction artistique — pas des services séparés. Un seul regard, une seule cohérence, une marque qui s\'impose partout.',
    image: 'https://res.cloudinary.com/dh9lweo5j/image/upload/v1797927372/hero-groupe-ordinateur-1920x1080_kxbdik.webp'
  },
  {
    title: 'Transformer une entreprise en marque vivante.',
    description: 'Une marque mémorable n\'est pas un logo. C\'est une présence, une voix, une émotion que le client reconnaît avant même de lire ton nom.',
    image: 'https://res.cloudinary.com/dh9lweo5j/image/upload/v1797844569/hero-restobar-2-ordinateur-1920x1080_lmp2hb.webp'
  },
  {
    title: '6 ans. 100 marques. Zéro compromis.',
    description: "Plus de 100 entreprises ont fait confiance à cette vision. Pas parce que nous étions les moins chers — parce que nous livrions ce que nous promettions.",
    image: 'https://res.cloudinary.com/dh9lweo5j/image/upload/v1797844570/hero-logos-ordinateur-1920x1080_ks4ghb.webp'
  },
  {
    title: "Votre marque mérite d'exister vraiment.",
    description: "Si tu sens que ta marque ne te ressemble pas encore, c'est le bon moment. Nous commençons par une conversation.",
    image: 'https://res.cloudinary.com/dh9lweo5j/image/upload/v1797844569/hero-creiacom-ordinateur-1920x1080_jbj12c.webp'
  }
];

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
  const slideContentRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(0);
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
        for (let i = 0; i < HERO_SLIDES.length; i++) {
          const slide = HERO_SLIDES[i];
          const texture = await new Promise<THREE.Texture>((resolve) => {
            loader.load(
              slide.image,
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

  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const titleSplitRef = useRef<any>(null);
  const descSplitRef = useRef<any>(null);

  const splitTitle = (container: HTMLElement) => {
    const h1 = container.querySelector('h1');
    if (!h1) return null;
    return new (SplitText as any)(h1, { 
      type: 'lines',
      linesClass: 'line-mask', // Use masks that give overflow hidden
    });
  };

  const splitDescription = (container: HTMLElement) => {
    const paragraphs = container.querySelectorAll('p');
    const allLines: HTMLElement[] = [];
    const allSplits: any[] = [];

    paragraphs.forEach((p) => {
      const split = new (SplitText as any)(p, {
        type: 'lines',
        linesClass: 'line-mask', // Use masks that give overflow hidden
      });
      
      allLines.push(...split.lines);
      allSplits.push(split);
    });
    return { allLines, allSplits };
  };

  const animateTextIn = (container: HTMLElement) => {
    const tl = gsap.timeline();

    // Find and show elements
    const h1 = container.querySelector('h1');
    const descGroup = container.querySelector('.slide-description > div');
    
    if (h1) {
      (h1 as HTMLElement).style.opacity = '1';
      (h1 as HTMLElement).style.visibility = 'visible';
    }
    if (descGroup) {
      (descGroup as HTMLElement).style.opacity = '1';
      (descGroup as HTMLElement).style.visibility = 'visible';
    }

    // Create splits
    const titleSplit = splitTitle(container);
    const { allLines, allSplits } = splitDescription(container);
    
    // Cleanup any existing ones before assigning new ones
    if (titleSplitRef.current) titleSplitRef.current.revert();
    if (descSplitRef.current) {
      if (Array.isArray(descSplitRef.current)) descSplitRef.current.forEach((s: any) => s.revert());
      else descSplitRef.current.revert();
    }

    titleSplitRef.current = titleSplit;
    descSplitRef.current = allSplits;

    // Set initial state
    if (titleSplit) gsap.set(titleSplit.lines, { y: '100%' });
    gsap.set(allLines, { y: '100%' });

    // Animate in
    if (titleSplit) {
      tl.to(titleSplit.lines, {
        y: '0%',
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }
    
    tl.to(
      allLines,
      {
        y: '0%',
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
      },
      '-=0.6'
    );

    return tl;
  };

  const animateTextOut = (container: HTMLElement) => {
    const tl = gsap.timeline();

    if (titleSplitRef.current) {
      tl.to(titleSplitRef.current.lines, {
        y: '-100%',
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.inOut',
      });
    }

    const lineElements = container.querySelectorAll('.slide-description .line-mask');
    if (lineElements.length > 0) {
      tl.to(
        lineElements,
        {
          y: '-100%',
          duration: 0.6,
          stagger: 0.02,
          ease: 'power3.inOut',
        },
        0.1
      );
    }

    return tl;
  };

  const handleNext = () => {
    if (isTransitioning.current || !materialRef.current) return;
    isTransitioning.current = true;
    
    // Reset autoplay timer on manual click
    startAutoplay();

    const oldIndex = currentIndexRef.current;
    const nextIndex = (oldIndex + 1) % HERO_SLIDES.length;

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

    // 1. Start text EXIT immediately
    const textExitTl = slideContentRef.current ? animateTextOut(slideContentRef.current) : gsap.timeline();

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
          
          const upcomingIndex = (nextIndex + 1) % HERO_SLIDES.length;
          materialRef.current.uniforms.uTexNext.value = texturesRef.current[upcomingIndex];
        }
      }
    });

    // 3. When text EXIT finishes — swap DOM and animate text IN
    textExitTl.eventCallback('onComplete', () => {
      // CRITICAL: Hide content immediately BEFORE revert to prevent flicker
      if (titleRef.current) titleRef.current.style.opacity = '0';
      if (descRef.current) descRef.current.style.opacity = '0';

      // Revert splits before swapping state
      if (titleSplitRef.current) {
        titleSplitRef.current.revert();
        titleSplitRef.current = null;
      }
      if (descSplitRef.current) {
        if (Array.isArray(descSplitRef.current)) {
          descSplitRef.current.forEach((s: any) => s.revert());
        } else {
          descSplitRef.current.revert();
        }
        descSplitRef.current = null;
      }
      
      setCurrentIndex(nextIndex);
    });
  };

  // Auto-play effect
  useEffect(() => {
    startAutoplay();
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, []);

  const isFirstMount = useRef(true);

  // Text transition effect
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      
      // Intro animation on page load — only after fonts are ready
      document.fonts.ready.then(() => {
        if (slideContentRef.current) {
          animateTextIn(slideContentRef.current);
        }
      });
      
      return () => {
        if (titleSplitRef.current) titleSplitRef.current.revert();
        if (descSplitRef.current) {
          if (Array.isArray(descSplitRef.current)) {
            descSplitRef.current.forEach((s: any) => s.revert());
          } else {
            descSplitRef.current.revert();
          }
        }
      };
    }

    if (slideContentRef.current) {
      animateTextIn(slideContentRef.current);
    }

    return () => {
      if (titleSplitRef.current) titleSplitRef.current.revert();
      if (descSplitRef.current) {
        if (Array.isArray(descSplitRef.current)) {
          descSplitRef.current.forEach((s: any) => s.revert());
        } else {
          descSplitRef.current.revert();
        }
      }
    };
  }, [currentIndex]);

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

      {/* Slide Content Overlay */}
      <div ref={slideContentRef} className="slide-content">
        {/* Headline Container (Centering Anchor) */}
        <div className="slide-title">
          <h1 
            ref={titleRef}
            className="font-display italic text-4xl md:text-[4.2rem] lg:text-[4.8vw] leading-[0.95] tracking-[0.02em] whitespace-pre-line mx-auto lg:max-w-[60vw]"
          >
            {HERO_SLIDES[currentIndex].title}
          </h1>

          {/* Description - Nested for absolute-relative centering trick */}
          <div className="slide-description">
            <div ref={descRef}>
              <p className="font-sans text-sm md:text-base leading-relaxed tracking-tight lg:font-light opacity-85">
                {HERO_SLIDES[currentIndex].description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grain / Vapor hints as per current design or just clean? User asked for inspiration from this hero. I'll keep it focused. */}
    </div>
  );
};
