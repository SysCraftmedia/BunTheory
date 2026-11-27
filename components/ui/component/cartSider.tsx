"use client";

import { useCart } from "../context/cartcontext";
import Image from "next/image";
import Link from "next/link";

export default function CartSidebar() {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const deliveryFee = cartItems.length > 0 ? 120 : 0;
  const grandTotal = cartTotal + deliveryFee;

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-[90] transition-opacity duration-300 ${
          isCartOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeCart}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-[#F3E8D7] z-[100] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="relative px-6 pt-6 pb-4">
          <button
            onClick={closeCart}
            className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
          >
            ✕
          </button>

          <h2 className="text-2xl font-bold tracking-wide text-[#2C1A1A]">
            YOUR CART
          </h2>
          <p className="text-[#C41E3A] italic text-sm mt-0.5 font-medium">
            Good choices!
          </p>

          <div className="absolute top-7 right-16 bg-[#F3E8D7] text-[#5C3A3A] text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5">
            <span></span>
            {cartItems.reduce((sum, i) => sum + i.quantity, 0)} ITEMS
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 space-y-5 pb-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <p className="text-lg font-medium">Your cart is empty</p>
              <p className="text-sm mt-1">Add something delicious!</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-start">
                {/* Image */}
                <div className="relative w-[72px] h-[72px] rounded-xl overflow-hidden flex-shrink-0 bg-white shadow-sm">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-[#2C1A1A] text-[15px] leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                        {item.description || "Delicious item"}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 text-lg ml-2"
                    >
                      ×
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    
                    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center text-lg text-gray-600 hover:text-black"
                      >
                        −
                      </button>
                      <span className="text-sm font-medium w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center text-lg text-gray-600 hover:text-black"
                      >
                        +
                      </button>
                    </div>

                   
                    <p className="font-semibold text-[#2C1A1A]">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        
        {cartItems.length > 0 && (
          <div className="px-6 pb-6 pt-2 border-t border-[#E8DFD3]">
            {/* Promo Code */}
            <button className="flex items-center gap-2 text-sm text-[#5C3A3A] mb-5 hover:underline">
              <span></span>
              Add a promo code
              <span className="ml-auto">›</span>
            </button>

            
            <div className="space-y-2 text-sm mb-5">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>Rs. {deliveryFee}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#2C1A1A] pt-2">
                <span>TOTAL</span>
                <span>Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            
            <Link
              href="/checkout"
              onClick={closeCart}
              className="flex items-center justify-center gap-2 w-full bg-[#3D0A0A] hover:bg-[#2A0707] text-[#F3E8D7] py-4 rounded-full font-semibold text-[15px] transition"
            >
              <span></span>
              PROCEED TO CHECKOUT
              <span className="ml-1">›</span>
            </Link>

            <p className="text-center text-xs text-gray-500 mt-3 flex items-center justify-center gap-1">
              <span></span> Secure Checkout
            </p>
          </div>
        )}
      </div>
    </>
  );
}