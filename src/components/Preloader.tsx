"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  PRELOADER_PRODUCTS,
  BEDO_PATHS,
} from "./preloaderData";

// تعريف متغير عام في المتصفح يتصفّر فقط عند عمل Refresh كامل للصفحة
declare global {
  interface Window {
    __BEDO_PRELOADED__?: boolean;
  }
}

const playTechCompleteSound = () => {
  try {
    const AudioCtx =
      window.AudioContext ||
      (
        window as unknown as {
          webkitAudioContext: typeof AudioContext;
        }
      ).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    [523.25, 659.25, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      gain.gain.setValueAtTime(0.001, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(
        0.06,
        now + i * 0.06 + 0.03,
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + i * 0.06 + 0.45,
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.5);
    });
  } catch {}
};

export const Preloader: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  // التحقق فوراً هل تم تشغيله مسبقاً في هذه الزيارة أم لا
  const [isFinished, setIsFinished] = useState<boolean>(
    () => {
      if (typeof window !== "undefined") {
        return Boolean(window.__BEDO_PRELOADED__);
      }
      return false;
    },
  );

  useEffect(() => {
    // إذا كان قد عمل مسبقاً، لا تفعل شيئاً واخرج فوراً
    if (window.__BEDO_PRELOADED__) {
      setIsFinished(true);
      return;
    }

    document.body.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const progressObj = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          window.__BEDO_PRELOADED__ = true; // تسجيل أن التحميل اكتمل لهذه الزيارة
          document.body.style.overflow = "";
          setIsFinished(true);
        },
      });

      const letters =
        gsap.utils.toArray<SVGGeometryElement>(
          ".bedo-letter",
        );
      letters.forEach((el) => {
        const len = el.getTotalLength();
        gsap.set(el, {
          strokeDasharray: len,
          strokeDashoffset: len,
          fill: "transparent",
        });
      });

      tl.to(
        progressObj,
        {
          val: 100,
          duration: 4.0,
          ease: "power1.inOut",
          onUpdate: () => {
            if (counterRef.current)
              counterRef.current.textContent = `${Math.round(progressObj.val)}%`;
          },
        },
        0,
      )
        .to(
          ".progress-fill",
          {
            width: "100%",
            duration: 4.0,
            ease: "power1.inOut",
          },
          0,
        )
        .fromTo(
          ".geo-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, stagger: 0.08 },
          0,
        )
        .fromTo(
          ".geo-corner",
          { scale: 0 },
          { scale: 1, duration: 0.35, stagger: 0.05 },
          0.15,
        )
        .fromTo(
          ".product-card",
          {
            x: (i) => (i % 2 === 0 ? -60 : 60),
            y: 25,
            scale: 0.85,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: "back.out(1.4)",
          },
          0.25,
        )
        .fromTo(
          ".product-img",
          { scale: 1.3, xPercent: -5 },
          {
            scale: 1.05,
            xPercent: 5,
            duration: 1.8,
            stagger: 0.15,
            ease: "sine.inOut",
          },
          "<",
        )
        .fromTo(
          ".scan-line",
          { top: "0%", opacity: 1 },
          {
            top: "100%",
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
          },
          "<0.1",
        )
        .to(
          ".product-card",
          {
            x: (i) => (i % 2 === 0 ? 8 : -8),
            duration: 0.8,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          },
          "-=0.9",
        )
        .to(".product-card", {
          y: (i) => (i === 0 ? 90 : i === 2 ? -90 : 0),
          scale: 0.4,
          opacity: 0,
          duration: 0.5,
          ease: "power3.in",
        })
        .set(".logo-stage", { autoAlpha: 1 })
        .to(letters, {
          strokeDashoffset: 0,
          duration: 0.95,
          stagger: 0.12,
          ease: "power2.inOut",
        })
        .to(
          letters,
          {
            fill: "#F97316",
            duration: 0.35,
            ease: "power1.out",
            onStart: playTechCompleteSound,
          },
          "-=0.2",
        )
        .fromTo(
          ".logo-tagline",
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4 },
          "-=0.1",
        )
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: "expo.inOut",
          delay: 0.35,
        });
    }, containerRef);

    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, []);

  if (isFinished) return null;

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#09090B] text-white select-none overflow-hidden font-mono"
    >
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F97316 1px, transparent 1px), linear-gradient(to bottom, #F97316 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div className="geo-line absolute top-9 sm:top-14 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      <div className="geo-line absolute bottom-11 sm:bottom-14 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      <div className="geo-corner absolute top-3 left-3 sm:top-6 sm:left-6 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-l-2 border-orange-500" />
      <div className="geo-corner absolute top-3 right-3 sm:top-6 sm:right-6 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-r-2 border-orange-500" />
      <div className="geo-corner absolute bottom-3 left-3 sm:bottom-6 sm:left-6 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-l-2 border-orange-500" />
      <div className="geo-corner absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-r-2 border-orange-500" />

      <div className="products-stage relative z-10 w-full max-w-sm sm:max-w-5xl px-5 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-5">
        {PRELOADER_PRODUCTS.map((item) => (
          <div
            key={item.id}
            className="product-card relative bg-zinc-900/90 border border-orange-500/40 p-2 sm:p-3 flex sm:block items-center gap-3 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
          >
            <div className="relative h-16 w-24 sm:h-44 sm:w-full shrink-0 overflow-hidden bg-black sm:mb-3">
              <img
                src={item.img}
                alt={item.title}
                className="product-img w-full h-full object-cover will-change-transform"
              />
              <div className="scan-line absolute left-0 w-full h-[2px] bg-orange-500 shadow-[0_0_12px_#F97316]" />
              <span className="hidden sm:inline-block absolute top-2 right-2 bg-black/80 border border-orange-500/50 px-2 py-0.5 text-[10px] text-orange-400">
                UNIT_{item.id}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[9px] sm:text-[10px] text-orange-500 tracking-wider sm:tracking-widest block truncate">
                {item.category}
              </span>
              <h3 className="text-xs sm:text-sm font-bold tracking-wide sm:tracking-wider leading-snug">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="logo-stage invisible absolute inset-0 flex flex-col items-center justify-center z-20 px-6">
        <svg
          viewBox="0 0 540 130"
          className="w-full max-w-[280px] sm:max-w-[420px] h-auto overflow-visible"
          fill="none"
        >
          {BEDO_PATHS.map((p) => (
            <path
              key={p.id}
              d={p.d}
              stroke="#F97316"
              strokeWidth="2.5"
              className="bedo-letter"
            />
          ))}
        </svg>
        <p className="logo-tagline mt-3 sm:mt-4 text-[10px] sm:text-sm font-semibold tracking-[0.18em] sm:tracking-[0.28em] text-zinc-300 text-center">
          INNOVATING ENGINEERING EDUCATION
        </p>
      </div>

      <div className="absolute bottom-4 sm:bottom-6 w-56 sm:w-80">
        <div className="flex justify-between items-center text-[10px] sm:text-[11px] mb-1.5 tracking-widest">
          <span className="text-zinc-400">SYSTEM_LOAD</span>
          <span
            ref={counterRef}
            className="text-orange-500 font-bold tabular-nums"
          >
            0%
          </span>
        </div>
        <div className="w-full h-[3px] bg-zinc-800 overflow-hidden">
          <div className="progress-fill w-0 h-full bg-orange-500" />
        </div>
      </div>
    </div>
  );
};
