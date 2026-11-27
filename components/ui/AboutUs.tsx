"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full py-20 md:py-28 bg-[#F3E8D7]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        
        <div ref={imageRef} className="w-full">
          <div className="relative w-full overflow-hidden rounded-2xl shadow-lg bg-gray-50">
            <Image
              src="/images/about.png"
              alt="About Bun Theory"
              width={800}
              height={900}
              className="w-full h-auto object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        
        <div ref={contentRef} className="max-w-xl">
          <p className="text-sm font-semibold tracking-[2px] uppercase text-[#c9a87c] mb-3">
            OUR STORY
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#3d1212] mb-5 leading-tight">
            About Us
          </h2>

          <h3 className="text-2xl md:text-3xl font-medium text-[#3d1212] mb-6">
            It All Started With a Theory.
          </h3>

          <div className="space-y-3 text-gray-600 text-[17px] leading-relaxed">
            <p>
              At Bun Theory, we believe a great burger is more than just food.
              It's the perfect combination of fresh ingredients, bold flavors,
              and quality you can taste.
            </p>

            <p>
              We started with one simple idea: to create burgers that stand out,
              satisfy every craving, and bring people together.
            </p>

            <p>
              From our freshly toasted buns to perfectly grilled patties and
              signature sauces, every detail is crafted with care.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}