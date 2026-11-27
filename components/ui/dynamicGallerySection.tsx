"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSession } from "next-auth/react";   

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { id: 1, src: "/images/BURGER-THEORY/chicken-1.jpeg", alt: "Chicken Burger 1" },
  { id: 2, src: "/images/BURGER-THEORY/chicken-2.jpeg", alt: "Chicken Burger 2" },
  { id: 3, src: "/images/BURGER-THEORY/chicken-4.jpeg", alt: "Chicken Burger 4" },
  { id: 4, src: "/images/BURGER-THEORY/combo-1.jpeg", alt: "Combo 1" },
  { id: 5, src: "/images/BURGER-THEORY/desert-1.jpeg", alt: "Dessert 1" },
  { id: 6, src: "/images/BURGER-THEORY/desert-4.jpeg", alt: "Dessert 4" },
  { id: 7, src: "/images/BURGER-THEORY/drink-4.jpeg", alt: "Drink 4" },
  { id: 8, src: "/images/BURGER-THEORY/loaded-2.jpeg", alt: "Loaded Fries 2" },
  { id: 9, src: "/images/BURGER-THEORY/signature-2.jpeg", alt: "Signature Burger 2" },
  { id: 10, src: "/images/BURGER-THEORY/signature-3.jpeg", alt: "Signature Burger 3" },
];

export default function Gallery() {
  const { data: session } = useSession();   
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  
  const orderOnlineHref = session ? "/online-order" : "/sign-in";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      const track = trackRef.current;
      if (!track) return;

      const images = track.querySelectorAll("a");
      let totalWidth = 0;
      images.forEach((img) => {
        totalWidth += (img as HTMLElement).offsetWidth;
      });

      const scrollDistance = totalWidth / 2;

      gsap.to(track, {
        x: -scrollDistance,
        duration: 45,
        ease: "none",
        repeat: -1,
        force3D: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const images = [...galleryImages, ...galleryImages];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="w-full py-14 md:py-20 bg-[#F3E8D7] overflow-hidden"
    >
      
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <p className="text-sm font-semibold tracking-[2px] uppercase text-[#c9a87c] mb-2">
          Our Creations
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#2C1A1A]">
          Gallery
        </h2>
      </div>

      
      <div className="relative w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex will-change-transform"
          style={{ backfaceVisibility: "hidden" }}
        >
          {images.map((img, index) => (
            <Link
              href={orderOnlineHref}   
              key={`${img.id}-${index}`}
              className="relative flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] h-[360px] md:h-[400px] overflow-hidden group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="360px"
                priority={index < 4}
                quality={90}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}