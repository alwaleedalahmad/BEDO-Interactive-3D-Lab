import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  PRELOADER_PRODUCTS,
  BEDO_PATHS,
} from "./preloaderData";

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
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const progressObj = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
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

      // شريط التقدم والعداد الرقمي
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

        // 1. دخول ديناميكي للبطاقات من اتجاهات وزوايا مختلفة
        .fromTo(
          ".product-card",
          {
            x: (i) => (i === 0 ? -70 : i === 2 ? 70 : 0),
            y: (i) => (i === 1 ? 65 : 25),
            rotation: (i) =>
              i === 0 ? -8 : i === 2 ? 8 : 0,
            scale: 0.8,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: "back.out(1.4)",
          },
          0.25,
        )
        // 2. حركة بانورامية وتكبير مستمر للصور داخل البطاقات
        .fromTo(
          ".product-img",
          { scale: 1.35, xPercent: -6 },
          {
            scale: 1.05,
            xPercent: 6,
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

        // 3. حركة طفو متناوبة للبطاقات حتى لا تبقى ثابتة
        .to(
          ".product-card",
          {
            y: (i) => (i % 2 === 0 ? -12 : 12),
            rotation: (i) =>
              i === 0 ? -1.5 : i === 2 ? 1.5 : 0,
            duration: 0.85,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          },
          "-=0.9",
        )

        // 4. اندماج البطاقات نحو المنتصف تمهيداً لظهور شعار BEDO
        .to(".product-card", {
          x: (i) => (i === 0 ? 110 : i === 2 ? -110 : 0),
          scale: 0.4,
          opacity: 0,
          duration: 0.5,
          ease: "power3.in",
        })

        // 5. رسم وملء كلمة BEDO بالبرتقالي + الصوت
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
      <div className="geo-line absolute top-11 sm:top-14 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      <div className="geo-line absolute bottom-12 sm:bottom-14 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      <div className="geo-corner absolute top-4 left-4 sm:top-6 sm:left-6 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-l-2 border-orange-500" />
      <div className="geo-corner absolute top-4 right-4 sm:top-6 sm:right-6 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-r-2 border-orange-500" />
      <div className="geo-corner absolute bottom-4 left-4 sm:bottom-6 sm:left-6 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-l-2 border-orange-500" />
      <div className="geo-corner absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-r-2 border-orange-500" />

      {/* المرحلة 1: بطاقات المنتجات المتحركة */}
      <div className="products-stage relative z-10 w-full max-w-5xl px-3 sm:px-6 grid grid-cols-3 gap-2 sm:gap-5">
        {PRELOADER_PRODUCTS.map((item) => (
          <div
            key={item.id}
            className="product-card relative bg-zinc-900/90 border border-orange-500/40 p-1.5 sm:p-3 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
          >
            <div className="relative h-24 sm:h-44 w-full overflow-hidden bg-black mb-1.5 sm:mb-3">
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
            <span className="text-[8px] sm:text-[10px] text-orange-500 tracking-wider sm:tracking-widest block truncate">
              {item.category}
            </span>
            <h3 className="text-[10px] sm:text-sm font-bold tracking-tight sm:tracking-wider leading-tight line-clamp-2">
              {item.title}
            </h3>
          </div>
        ))}
      </div>

      {/* المرحلة 2: رسم وملء كلمة BEDO بالبرتقالي */}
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

      {/* شريط التقدم + العداد الرقمي */}
      <div className="absolute bottom-5 sm:bottom-6 w-56 sm:w-80">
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
