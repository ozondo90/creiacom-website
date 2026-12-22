import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const leftBracketRef = useRef<HTMLSpanElement>(null);
  const rightBracketRef = useRef<HTMLSpanElement>(null);
  const innerTextRef = useRef<HTMLSpanElement>(null);
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);

  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const assetsLoadedRef = useRef(false);

  // Cahier accueil: the loading screen lasts 1 second at most on first load,
  // counted from the start of the page (the CSS animation above hides it too).
  useEffect(() => {
    const remaining = Math.max(0, 1300 - performance.now());
    const timer = setTimeout(() => onComplete(), remaining);
    return () => clearTimeout(timer);
    // Runs once, on first load.
  }, []);

  useEffect(() => {
    const handleLoad = () => {
      setAssetsLoaded(true);
      assetsLoadedRef.current = true;
    };
    
    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => window.removeEventListener('load', handleLoad);
  }, []);

  useEffect(() => {
    if (!loaderRef.current || !logoRef.current || !leftBracketRef.current || !rightBracketRef.current || !innerTextRef.current || !leftTextRef.current || !rightTextRef.current) return;

    const loader = loaderRef.current;
    const logo = logoRef.current;
    const leftBracket = leftBracketRef.current;
    const rightBracket = rightBracketRef.current;
    const innerText = innerTextRef.current;
    const leftText = leftTextRef.current;
    const rightText = rightTextRef.current;

    const calculateDistances = () => {
      const lbRect = leftBracket.getBoundingClientRect();
      const rbRect = rightBracket.getBoundingClientRect();
      const inRect = innerText.getBoundingClientRect();

      const leftWidth = leftText.offsetWidth;
      const rightWidth = rightText.offsetWidth;
      const bracketW = leftBracket.offsetWidth;

      const overlapLeft = lbRect.right - inRect.left;
      const overlapRight = inRect.right - rbRect.left;

      const revealBuffer = bracketW * 0.12;
      const phase2 = Math.max(overlapLeft, overlapRight, 0) + revealBuffer;
      const bracketGap = 0;

      return {
        phase2,
        leftFinal: phase2 + leftWidth + bracketGap,
        rightFinal: phase2 + rightWidth + bracketGap
      };
    };

    let d = calculateDistances();

    // Initial state setup
    gsap.set([leftBracket, rightBracket], {
      opacity: 0,
      x: 0,
      scale: 0.8,
      color: "#FF5C1A"
    });

    gsap.set(innerText, {
      opacity: 1,
      clipPath: "inset(0 50% 0 50%)"
    });

    gsap.set(leftText, {
      opacity: 1,
      clipPath: "inset(0 0 0 100%)"
    });

    gsap.set(rightText, {
      opacity: 1,
      clipPath: "inset(0 100% 0 0)"
    });

    gsap.set(logo, {
      opacity: 1
    });

    let cycleCount = 0;
    const MIN_CYCLES = 1;
    let exitRequested = false;

    const tl = gsap.timeline({
      repeat: -1,
      onRepeat: () => {
        cycleCount++;
        if (assetsLoadedRef.current && cycleCount >= MIN_CYCLES) {
          exitRequested = true;
        }
      }
    });

    tl.timeScale(1.3);

    // Timeline building
    tl.to([leftBracket, rightBracket], {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: "power2.out"
    });

    // Phase 2
    tl.to(leftBracket, { x: -d.phase2, duration: 0.8, ease: "power1.inOut" }, 0.4);
    tl.to(rightBracket, { x: d.phase2, duration: 0.8, ease: "power1.inOut" }, 0.4);

    const eiReveal = { v: 0 };
    tl.to(eiReveal, {
      v: 1,
      duration: 0.8,
      ease: "power1.inOut",
      onUpdate() {
        const s = (1 - eiReveal.v) * 50;
        innerText.style.clipPath = `inset(0 ${s}% 0 ${s}%)`;
      }
    }, 0.4);

    // Phase 3
    tl.to(leftBracket, { x: -d.leftFinal, duration: 0.8, ease: "power1.inOut" }, 1.2);
    tl.to(rightBracket, { x: d.rightFinal, duration: 0.8, ease: "power1.inOut" }, 1.2);

    const crReveal = { v: 0 };
    tl.to(crReveal, {
      v: 1,
      duration: 0.8,
      ease: "power1.inOut",
      onUpdate() {
        const s = (1 - crReveal.v) * 100;
        leftText.style.clipPath = `inset(0 0 0 ${s}%)`;
      }
    }, 1.2);

    const acomReveal = { v: 0 };
    tl.to(acomReveal, {
      v: 1,
      duration: 0.8,
      ease: "power1.inOut",
      onUpdate() {
        const s = (1 - acomReveal.v) * 100;
        rightText.style.clipPath = `inset(0 ${s}% 0 0)`;
      }
    }, 1.2);

    // Hold & Blink
    tl.to({}, { duration: 0.8 });
    tl.to([leftBracket, rightBracket], { color: "#FFFFFF", duration: 0.2, ease: "power1.inOut" });
    
    // Double Blink Explicit Steps
    tl.to(logo, { opacity: 0.35, duration: 0.25, ease: "power1.inOut" });
    tl.to(logo, { opacity: 1,    duration: 0.25, ease: "power1.inOut" });
    tl.to(logo, { opacity: 0.35, duration: 0.25, ease: "power1.inOut" });
    tl.to(logo, { opacity: 1,    duration: 0.25, ease: "power1.inOut" });
    
    tl.to([leftBracket, rightBracket], { color: "#FF5C1A", duration: 0.2, ease: "power1.inOut" });

    // Reverse Phase 3
    tl.to(leftBracket, { x: -d.phase2, duration: 0.8, ease: "power1.inOut" });
    tl.to(rightBracket, { x: d.phase2, duration: 0.8, ease: "power1.inOut" }, "<");
    
    const crHide = { v: 0 };
    tl.to(crHide, {
      v: 1, duration: 0.8, ease: "power1.inOut",
      onUpdate() { leftText.style.clipPath = `inset(0 0 0 ${crHide.v * 100}%)`; }
    }, "<");

    const acomHide = { v: 0 };
    tl.to(acomHide, {
      v: 1, duration: 0.8, ease: "power1.inOut",
      onUpdate() { rightText.style.clipPath = `inset(0 ${acomHide.v * 100}% 0 0)`; }
    }, "<");

    // Reverse Phase 2
    tl.to(leftBracket, { x: 0, duration: 0.8, ease: "power1.inOut" });
    tl.to(rightBracket, { x: 0, duration: 0.8, ease: "power1.inOut" }, "<");

    const eiHide = { v: 0 };
    tl.to(eiHide, {
      v: 1, duration: 0.8, ease: "power1.inOut",
      onUpdate() { innerText.style.clipPath = `inset(0 ${eiHide.v * 50}% 0 ${eiHide.v * 50}%)`; }
    }, "<");

    // Fade out
    tl.to([leftBracket, rightBracket], { opacity: 0, scale: 0.8, duration: 0.35, ease: "power2.in" });

    // Ticker check for exit
    const exitCheck = () => {
      if (assetsLoadedRef.current && exitRequested) {
        gsap.ticker.remove(exitCheck);
        tl.pause();
        gsap.to(loader, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          onComplete: () => {
            onComplete();
          }
        });
      }
    };
    gsap.ticker.add(exitCheck);

    const handleResize = () => {
      const progress = tl.progress();
      tl.kill();
      d = calculateDistances();
      // rebuild logic would be complex here, usually resize shouldn't happen during short loader
    };
    window.addEventListener('resize', handleResize);

    return () => {
      tl.kill();
      gsap.ticker.remove(exitCheck);
      window.removeEventListener('resize', handleResize);
    };
  }, [assetsLoaded, onComplete]);

  return (
    <>
      <style>{`
        .loader-container {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          background: #0A0A0A;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          overflow: hidden;
          /* Cahier accueil: 1 second at most, even before the JavaScript has loaded */
          animation: loader-out 0.3s ease-out 1s forwards;
        }

        @keyframes loader-out {
          to { opacity: 0; visibility: hidden; pointer-events: none; }
        }

        .loader-logo {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          letter-spacing: -0.065em;
          will-change: opacity;
        }

        .loader-group {
          display: flex;
          align-items: center;
        }

        .loader-left,
        .loader-inner,
        .loader-right {
          display: inline-flex;
          align-items: center;
          font-size: clamp(2.5rem, 5vw, 5rem);
          line-height: 1;
          position: relative;
          top: -0.02em;
          opacity: 0;
          -webkit-font-smoothing: antialiased;
          text-rendering: geometricPrecision;
        }

        .loader-left, .loader-right { color: #FFFFFF; }
        .loader-inner { color: #FF5C1A; }

        .loader-bracket {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(5rem, 9vw, 9rem);
          line-height: 0.75;
          position: relative;
          top: -0.02em;
          color: #FF5C1A;
          opacity: 0;
          will-change: transform, opacity, color;
        }

        .loader-left { margin-right: -0.02em; }
        #leftBracket { margin-left: 0.01em; margin-right: -0.42em; }
        .loader-inner { margin-left: 0; margin-right: 0; }
        #rightBracket { margin-left: -0.42em; margin-right: 0.01em; }
        .loader-right { margin-left: -0.02em; }
      `}</style>

      <div className="loader-container" ref={loaderRef}>
        <div className="loader-logo" ref={logoRef}>
          <div className="loader-group">
            <span className="loader-left" ref={leftTextRef}>CR</span>
            <span className="loader-bracket" id="leftBracket" ref={leftBracketRef}>{"{"}</span>
          </div>
          <span className="loader-inner" ref={innerTextRef}>éi</span>
          <div className="loader-group">
            <span className="loader-bracket" id="rightBracket" ref={rightBracketRef}>{"}"}</span>
            <span className="loader-right" ref={rightTextRef}>ACOM</span>
          </div>
        </div>
      </div>
    </>
  );
};
