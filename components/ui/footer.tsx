// components/Footer.tsx
"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#3D0A0A] text-[#F3E8D7] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-5">
            <h2 className="text-2xl font-bold tracking-wide text-[#F3E8D7]">
              BUN <span className="text-[#C41E3A]">THEORY.</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#F3E8D7] max-w-xs">
              Good food. No compromise.<br />
              Premium burgers made<br />
              fresh for you.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-5 pt-2">
              {/* Instagram */}
              <a href="#" className="text-[#F3E8D7] hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>

              {/* Facebook */}
              <a href="#" className="text-[#F3E8D7] hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>

              {/* Twitter / X */}
              <a href="#" className="text-[#F3E8D7] hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a href="#" className="text-[#F3E8D7] hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase mb-5 text-[#F3E8D7]">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-[#F3E8D7]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-white transition-colors">Menu</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">About</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase mb-5 text-[#F3E8D7]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#F3E8D7]">
              <li className="flex items-start gap-3">
                
                <span>+923309066929</span>
              </li>
              <li className="flex items-start gap-3">
            
                <span>syscraft.buisness@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                
                <span>Karachi, Pakistan</span>
              </li>
              <li className="flex items-start gap-3">
                
                <span>Mon - Sun: 12PM - 12AM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase mb-5 text-[#F3E8D7]">
              Newsletter
            </h3>
            <p className="text-sm text-[#F3E8D7] mb-5 leading-relaxed">
              Subscribe for updates, offers and new menu items.
            </p>

            <form className="flex items-center">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent border border-[#6B2A2A] text-sm text-[#F3E8D7] placeholder:text-[#A67C7C] px-4 py-3 rounded-l-md focus:outline-none focus:border-[#C41E3A]"
              />
              <button
                type="submit"
                className="bg-[#C41E3A] hover:bg-[#A01830] text-white px-4 py-3 rounded-r-md transition-colors"
              >
                →
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#5A1A1A] pt-6 text-center text-xs text-[#F3E8D7]">
          © 2024 Bun Theory. All rights reserved.
        </div>
      </div>
    </footer>
  );
}