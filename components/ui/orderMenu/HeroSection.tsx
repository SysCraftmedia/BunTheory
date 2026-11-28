"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Section1() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      gsap.fromTo(
        leftRef.current?.children || [],
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

     
      gsap.fromTo(
        rightRef.current,
        { x: 80, opacity: 0, scale: 0.9 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      
      gsap.fromTo(
        badgeRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          delay: 0.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      
      gsap.to(rightRef.current, {
        y: -12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F8F1E7] py-10 md:py-9 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        
        
        <div ref={leftRef} className="flex-1 text-center lg:text-left">
          <p className="text-xs md:text-sm font-semibold tracking-[2px] uppercase text-[#8B5E3C] mb-4">
            100% PREMIUM INGREDIENTS
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3D0A0A] leading-tight mb-5">
            Order Your <br className="hidden md:block" /> Favorites
          </h2>

          <p className="text-[#5C3A3A] text-base md:text-lg max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
            Juicy burgers, loaded fries and more – delivered hot & fresh to your door.
          </p>

          <Link
            href="/sign-in"
            className="inline-flex items-center gap-2 bg-[#3D0A0A] hover:bg-[#F3E8D7] text-[#F3E8D7]  hover:text-[#3D0A0A] hover:border-[#3D0A0A] px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
          >
            EXPLORE MENU
            <span className="text-lg">→</span>
          </Link>
        </div>

        
        <div className="flex-1 relative flex justify-center lg:justify-end">
          <div ref={rightRef} className="relative w-[300px] sm:w-[380px] md:w-[440px] h-[300px] sm:h-[380px] md:h-[440px]">
            <Image
              src="/images/BURGER-THEORY/chicken-2-Photoroom.png"
              alt="Premium Burger"
              fill
              className="object-contain drop-shadow-2xl"
              priority
              sizes="(max-width: 768px) 300px, 440px"
            />

            
            <div
              ref={badgeRef}
              className="absolute top-4 right-2 sm:top-6 sm:right-6 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#3D0A0A]/30 bg-[#F8F1E7]/90 backdrop-blur-sm flex flex-col items-center justify-center text-center shadow-lg"
            >
              <span className="text-[10px] sm:text-xs font-bold text-[#3D0A0A] leading-tight">
                100%
              </span>
              <span className="text-[8px] sm:text-[10px] font-semibold text-[#5C3A3A] leading-tight mt-0.5">
                PREMIUM<br />QUALITY
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
