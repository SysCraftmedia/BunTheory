"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "../context/cartcontext";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    id: "popular",
    name: "All Items",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: "burgers",
    name: "Burgers",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16a2 2 0 0 1 0 4H4a2 2 0 0 1 0-4z" />
        <path d="M4 8h16a2 2 0 0 0 0-4H4a2 2 0 0 0 0 4z" />
        <path d="M5 16v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" />
        <path d="M8 12v4" />
        <path d="M16 12v4" />
      </svg>
    ),
  },
  {
    id: "chicken",
    name: "Chicken",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15.5 6.5c1.5 1.5 2 3.5 1.5 5.5-.5 2-2 3.5-4 4.5-1.5.7-3.2.8-4.8.3-1.8-.6-3.2-2-4-3.7" />
        <path d="M9 11c-1.5-1-2.5-2.5-2.5-4.5 0-2 1-3.5 2.5-4.5" />
        <path d="M13.5 8.5c.8-.8 1.2-1.8 1-2.8-.3-1.2-1.2-2-2.3-2.2" />
        <circle cx="16.5" cy="7" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "combos",
    name: "Combos",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 3v3" />
        <path d="M16 3v3" />
        <path d="M6 8h12a1 1 0 0 1 1 1v2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" />
        <path d="M8 15v5a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-5" />
        <path d="M10 8v3" />
      </svg>
    ),
  },
  {
    id: "fries",
    name: "Fries & Sides",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 10h12v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8z" />
        <path d="M8 10V6" />
        <path d="M11 10V5" />
        <path d="M14 10V6.5" />
        <path d="M17 10V7" />
        <path d="M6 14h12" />
      </svg>
    ),
  },
  {
    id: "desserts",
    name: "Desserts",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 14h8v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4z" />
        <path d="M7 14c0-3 1.5-5.5 5-6.5 3.5 1 5 3.5 5 6.5" />
        <path d="M12 7.5V5" />
        <path d="M9.5 6.5l1.5 1" />
        <path d="M14.5 6.5l-1.5 1" />
        <circle cx="12" cy="11" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "drinks",
    name: "Drinks",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 4h8l1 4H7l1-4z" />
        <path d="M7 8h10v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8z" />
        <path d="M10 8v11" />
        <path d="M14 4v2" />
      </svg>
    ),
  },
];

const sectionsData = [
  {
    id: "popular",
    title: "Popular Right Now ",
    products: [
      {
        id: "pop-1",
        name: "Crispy Chicken",
        description: "Crispy fried chicken with cheese & special sauce",
        price: 780,
        image: "/images/BURGER-THEORY/chicken-2.jpeg",
        badge: "Bestseller",
      },
      {
        id: "pop-2",
        name: "Family Combo",
        description: "Burger + fries + drink combo deal",
        price: 1490,
        image: "/images/BURGER-THEORY/combo-1.jpeg",
        badge: "Bestseller",
      },
      {
        id: "pop-3",
        name: "Spicy Chicken",
        description: "Spicy crispy chicken burger",
        price: 820,
        image: "/images/BURGER-THEORY/chicken-4.jpeg",
        badge: "New",
      },
      {
        id: "pop-4",
        name: "Loaded Fries",
        description: "Cheese sauce, jalapenos & beef bits",
        price: 550,
        image: "/images/BURGER-THEORY/loaded-2.jpeg",
        badge: null,
      },
    ],
  },
  {
    id: "burgers",
    title: "Burgers",
    products: [
      {
        id: "bur-1",
        name: "Classic Smash",
        description: "Smash patty, cheese, pickles, theory sauce",
        price: 750,
        image: "/images/BURGER-THEORY/signature-1.jpeg",
        badge: "Bestseller",
      },
      {
        id: "bur-2",
        name: "Signature Beef",
        description: "Double patty with special sauce",
        price: 890,
        image: "/images/BURGER-THEORY/signature-2.jpeg",
        badge: null,
      },
      {
        id: "bur-3",
        name: "Cheese Overload",
        description: "Extra cheese & caramelized onions",
        price: 850,
        image: "/images/BURGER-THEORY/signature-3.jpeg",
        badge: "New",
      },
      {
        id: "bur-4",
        name: "BBQ Burger",
        description: "Smoky BBQ sauce & crispy onions",
        price: 820,
        image: "/images/BURGER-THEORY/signature-4.jpeg",
        badge: null,
      },
    ],
  },
  {
    id: "chicken",
    title: "Chicken",
    products: [
      {
        id: "chi-1",
        name: "Crispy Chicken",
        description: "Golden fried chicken fillet",
        price: 780,
        image: "/images/BURGER-THEORY/chicken-1.jpeg",
        badge: "Bestseller",
      },
      {
        id: "chi-2",
        name: "Spicy Chicken",
        description: "Hot & spicy chicken burger",
        price: 820,
        image: "/images/BURGER-THEORY/chicken-3.jpeg",
        badge: null,
      },
      {
        id: "chi-3",
        name: "Chicken Supreme",
        description: "Premium chicken with cheese",
        price: 850,
        image: "/images/BURGER-THEORY/chicken-4.jpeg",
        badge: "New",
      },
      {
        id: "chi-4",
        name: "Zinger Style",
        description: "Crispy spicy chicken fillet",
        price: 790,
        image: "/images/BURGER-THEORY/chicken-1.jpeg",
        badge: null,
      },
    ],
  },
  {
    id: "combos",
    title: "Combos",
    products: [
      {
        id: "com-1",
        name: "Solo Combo",
        description: "Burger + fries + drink",
        price: 1190,
        image: "/images/BURGER-THEORY/combo-1.jpeg",
        badge: "Bestseller",
      },
      {
        id: "com-2",
        name: "Duo Combo",
        description: "2 Burgers + large fries + 2 drinks",
        price: 1890,
        image: "/images/BURGER-THEORY/combo-2.jpeg",
        badge: null,
      },
      {
        id: "com-3",
        name: "Family Combo",
        description: "4 Burgers + large fries + drinks",
        price: 2990,
        image: "/images/BURGER-THEORY/combo-3.jpeg",
        badge: "New",
      },
      {
        id: "com-4",
        name: "Chicken Combo",
        description: "Chicken burger + fries + drink",
        price: 1250,
        image: "/images/BURGER-THEORY/combo-4.jpeg",
        badge: null,
      },
    ],
  },
  {
    id: "fries",
    title: "Fries & Sides",
    products: [
      {
        id: "fri-1",
        name: "Loaded Fries",
        description: "Cheese, jalapenos & beef bits",
        price: 550,
        image: "/images/BURGER-THEORY/loaded-1.jpeg",
        badge: "Bestseller",
      },
      {
        id: "fri-2",
        name: "Cheese Fries",
        description: "Classic fries with cheese sauce",
        price: 450,
        image: "/images/BURGER-THEORY/loaded-2.jpeg",
        badge: null,
      },
      {
        id: "fri-3",
        name: "Spicy Fries",
        description: "Fries tossed in spicy seasoning",
        price: 420,
        image: "/images/BURGER-THEORY/loaded-3.jpeg",
        badge: null,
      },
      {
        id: "fri-4",
        name: "Mega Loaded",
        description: "Fully loaded with toppings",
        price: 650,
        image: "/images/BURGER-THEORY/loaded-4.jpeg",
        badge: "New",
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    products: [
      {
        id: "des-1",
        name: "Chocolate Brownie",
        description: "Warm chocolate brownie",
        price: 450,
        image: "/images/BURGER-THEORY/desert-1.jpeg",
        badge: null,
      },
      {
        id: "des-2",
        name: "Ice Cream Sundae",
        description: "Vanilla with chocolate syrup",
        price: 380,
        image: "/images/BURGER-THEORY/desert-2.jpeg",
        badge: "Bestseller",
      },
      {
        id: "des-3",
        name: "Molten Cake",
        description: "Chocolate lava cake",
        price: 520,
        image: "/images/BURGER-THEORY/desert-3.jpeg",
        badge: "New",
      },
      {
        id: "des-4",
        name: "Cookie Delight",
        description: "Fresh baked cookie",
        price: 350,
        image: "/images/BURGER-THEORY/desert-4.jpeg",
        badge: null,
      },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    products: [
      {
        id: "dri-1",
        name: "Soft Drink",
        description: "Chilled soft drink",
        price: 150,
        image: "/images/BURGER-THEORY/drink-1.jpeg",
        badge: null,
      },
      {
        id: "dri-2",
        name: "Milkshake",
        description: "Thick creamy milkshake",
        price: 450,
        image: "/images/BURGER-THEORY/drink-2.jpeg",
        badge: "Bestseller",
      },
      {
        id: "dri-3",
        name: "Fresh Lime",
        description: "Freshly squeezed lime",
        price: 250,
        image: "/images/BURGER-THEORY/drink-3.jpeg",
        badge: null,
      },
      {
        id: "dri-4",
        name: "Iced Coffee",
        description: "Cold brew coffee",
        price: 380,
        image: "/images/BURGER-THEORY/drink-4.jpeg",
        badge: "New",
      },
    ],
  },
];

export default function Section2() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("popular");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F8F1E7] pt-6 pb-12 md:pt-8 md:pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
       
        <div className="sticky top-20 z-30 bg-[#F8F1E7]/95 backdrop-blur-sm py-3 mb-6">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 px-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    scrollToSection(cat.id);
                  }}
                  className={`
                    flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap
                    transition-all duration-300 border
                    ${
                      isActive
                        ? "bg-[#3D0A0A] text-white border-[#3D0A0A] shadow-sm"
                        : "bg-[#FDF8F0] text-[#5C3A3A] border-[#E8DCC8] hover:bg-[#3D0A0A] hover:text-[#F3E8D7] hover:border-[#3D0A0A]"
                    }
                  `}
                >
                  <span className={`flex items-center ${isActive ? "text-white" : "text-[#B87A4A]"}`}>
                    {cat.icon}
                  </span>
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        
        {sectionsData.map((section) => (
          <div key={section.id} id={section.id} className="mb-8 scroll-mt-28">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl md:text-3xl font-bold text-[#3D0A0A]">
                {section.title}
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {section.products.map((product) => (
                <div
                  key={product.id}
                  className="bg-[#F8F1E7] rounded-2xl overflow-hidden border border-[#f0e6d8] shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  {/* Image Container */}
                  <div className="relative h-44 sm:h-52 bg-[#1a0a0a] overflow-hidden group">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />

                    {product.badge && (
                      <span
                        className={`absolute top-2.5 left-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-full z-10 ${
                          product.badge === "New"
                            ? "bg-[#3D0A0A] text-[#F3E8D7]"
                            : "bg-[#C41E3A] text-white"
                        }`}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>

                  
                  <div className="p-3 sm:p-4">
                    <h3 className="font-semibold text-[#2C1A1A] text-sm sm:text-[15px] mb-1 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-gray-500 line-clamp-2 mb-3">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#3D0A0A] text-sm">
                        Rs. {product.price}
                      </span>
                      <button
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                            description: product.description,
                          })
                        }
                        className="bg-[#3D0A0A] hover:bg-[#2A0707] text-[#F3E8D7] text-xs font-medium px-3 py-1.5 rounded-full transition"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}