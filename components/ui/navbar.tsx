"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "./context/cartcontext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const { openCart, cartCount } = useCart();

  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const desktopLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const rightSideRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);


 const orderOnlineHref = session ? "/online-order" : "/sign-in"; 

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ORDER ONLINE", href: orderOnlineHref },
    { name: "ABOUT", href: "/#about" },
    { name: "CONTACT", href: "/contact" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (logoRef.current) {
        gsap.fromTo(
          logoRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.15 }
        );
      }

      gsap.fromTo(
        desktopLinksRef.current,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: "power2.out",
          delay: 0.3,
        }
      );

      if (rightSideRef.current) {
        gsap.fromTo(
          rightSideRef.current.children,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: "power2.out",
            delay: 0.5,
          }
        );
      }

      if (burgerRef.current) {
        gsap.fromTo(
          burgerRef.current,
          { scale: 0.75, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
            delay: 0.35,
          }
        );

        gsap.to(burgerRef.current, {
          y: -3,
          duration: 1.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, navRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!sidebarRef.current || !overlayRef.current) return;

    if (isOpen) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.35,
      });

      gsap.fromTo(
        sidebarRef.current,
        { x: "-100%" },
        { x: "0%", duration: 0.5, ease: "power3.out" }
      );

      gsap.fromTo(
        mobileLinksRef.current,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.07,
          ease: "power2.out",
          delay: 0.12,
        }
      );
    } else {
      gsap.to(sidebarRef.current, {
        x: "-100%",
        duration: 0.4,
        ease: "power3.in",
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.35,
      });
    }
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 bg-[#3d1212] border-b"
        style={{ borderColor: "rgba(243,232,215,0.12)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* LEFT */}
            <div className="flex items-center gap-3 shrink-0 z-10">
              <button
                ref={burgerRef}
                onClick={() => setIsOpen(true)}
                className="md:hidden p-2 rounded-md"
                style={{ color: "#F3E8D7" }}
              >
                <Menu size={26} strokeWidth={1.8} />
              </button>

              <Link href="/">
                <div ref={logoRef} className="relative h-14 w-14 md:h-16 md:w-16">
                  <Image
                    src="/images/logo-bt-removebg-preview.png"
                    alt="Bun Theory"
                    fill
                    className="object-contain"
                    priority
                    unoptimized
                  />
                </div>
              </Link>
            </div>

           
            <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2 text-sm font-medium tracking-wider">
              {navLinks.map((link, i) => (
                <Link
                  key={link.name}
                  href={link.href}
                  ref={(el) => {
                    desktopLinksRef.current[i] = el;
                  }}
                  className="transition-colors duration-200"
                  style={{
                    color: isActive(link.href) ? "#FFFFFF" : "#F3E8D7",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(link.href)) e.currentTarget.style.color = "#D9B9B0";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = isActive(link.href) ? "#FFFFFF" : "#F3E8D7";
                  }}
                  onClick={(e) => {
                    if (link.name === "ABOUT") {
                      e.preventDefault();
                      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            
            <div ref={rightSideRef} className="flex items-center gap-3 shrink-0 z-10">
              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-1 rounded-full hover:bg-white/5 transition flex items-center justify-center"
              >
                <div className="relative h-13 w-13 md:h-15 md:w-15">
                  <Image
                    src="/images/add-to-cart-removebg-preview.png"
                    alt="Cart"
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C41E3A] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                    {cartCount}
                  </span>
                )}
              </button>

              {status === "loading" ? (
                <div className="w-24 h-9 bg-white/10 rounded-md animate-pulse" />
              ) : session ? (
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-sm font-medium px-5 py-2 rounded-md transition hover:opacity-90"
                  style={{
                    backgroundColor: "#6E1428",
                    color: "#F3E8D7",
                  }}
                >
                  SIGN OUT
                </button>
              ) : (
                <Link
                  href="/sign-in"
                  className="text-sm font-medium px-5 py-2 rounded-md transition hover:opacity-90"
                  style={{
                    backgroundColor: "#6E1428",
                    color: "#F3E8D7",
                  }}
                >
                  SIGN IN
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      
      <div
        ref={overlayRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/50 z-40 opacity-0 pointer-events-none md:hidden"
      />

     
      <div
        ref={sidebarRef}
        className="fixed top-0 left-0 h-full w-[280px] sm:w-[320px] z-50 -translate-x-full md:hidden shadow-2xl"
        style={{ backgroundColor: "#2a0d0d" }}
      >
        <div className="flex flex-col h-full pt-6 px-6">
          <div className="flex justify-end mb-10">
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full"
              style={{ color: "#F3E8D7" }}
            >
              <X size={26} />
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.name}
                href={link.href}
                ref={(el) => {
                  mobileLinksRef.current[i] = el;
                }}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-medium tracking-wide"
                style={{
                  color: isActive(link.href) ? "#FFFFFF" : "#F3E8D7",
                }}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="h-16 md:h-20" />
    </>
  );
}