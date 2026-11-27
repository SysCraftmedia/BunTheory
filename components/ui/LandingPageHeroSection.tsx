"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useSession } from "next-auth/react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const { data: session } = useSession();

  const heroRef = useRef<HTMLElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  
  const orderOnlineHref = session ? "/online-order" : "/sign-in";

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        taglineRef.current,
        { opacity: 0, x: 80 },
        { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }
      )
        .fromTo(
          headingRef.current,
          { opacity: 0, x: 80 },
          { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
          "-=0.45"
        )
        .fromTo(
          descRef.current,
          { opacity: 0, x: 80 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          buttonsRef.current,
          { opacity: 0, x: 80 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" },
          "-=0.45"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen min-h-[700px] overflow-hidden flex items-center bg-[#1a0a0a]"
    >
      
      <div className="absolute inset-0 z-[1]">
        <Image
          src="/images/background-image.png"
          alt="Burger background"
          fill
          priority
          className="object-cover object-right"
          sizes="100vw"
        />
       
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(20,5,5,0.92)] via-[rgba(20,5,5,0.7)] to-[rgba(20,5,5,0.25)]" />
      </div>

      
      <div className="relative z-[2] max-w-[620px] pl-20 max-md:pl-6 max-md:pr-6 text-[#f5e6d3]">
        <p
          ref={taglineRef}
          className="text-sm tracking-[3px] uppercase text-[#c9a87c] mb-[18px] opacity-0"
        >
          GOOD FOOD. NO COMPROMISE.
        </p>

        <h1
          ref={headingRef}
          className="font-serif text-[clamp(42px,6vw,72px)] font-medium leading-[1.1] text-[#f8f1e7] mb-6 opacity-0"
        >
          BUILT FOR THE BITE.
        </h1>

        <p
          ref={descRef}
          className="text-lg leading-relaxed text-[#d4c4b0] mb-10 max-w-[420px] opacity-0"
        >
          Premium burgers. Bold flavors. Unforgettable bites.
        </p>

        <div ref={buttonsRef} className="flex gap-4 flex-wrap opacity-0">
          <Link
            href={orderOnlineHref}
            className="inline-flex items-center px-9 py-4 bg-[#8b1e2d] text-white text-sm font-semibold tracking-wide rounded-md transition-all duration-300 hover:bg-[#a82538] hover:-translate-y-0.5"
          >
            ORDER ONLINE →
          </Link>
          <Link
            href="#"
            className="inline-flex items-center px-9 py-4 bg-transparent text-[#f5e6d3] text-sm font-semibold tracking-wide border border-[rgba(245,230,211,0.4)] rounded-md transition-all duration-300 hover:border-[#f5e6d3] hover:bg-[rgba(245,230,211,0.08)]"
          >
            EXPLORE MENU
          </Link>
        </div>
      </div>
    </section>
  );
}