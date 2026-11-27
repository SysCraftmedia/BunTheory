"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../context/cartcontext"; 
import { Check, Truck, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, clearCart } = useCart();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"Cash on Delivery">("Cash on Delivery");
  const [title, setTitle] = useState("Mr.");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [altMobile, setAltMobile] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [email, setEmail] = useState("");
  const [instructions, setInstructions] = useState("");
  const [changeRequest, setChangeRequest] = useState("");

 
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * 0.15);
  const deliveryFee = 120;
  const grandTotal = subtotal + tax + deliveryFee;

  
  const handlePlaceOrder = async () => {
    if (!fullName || !mobile || !address) {
      toast.error("Please fill Full Name, Mobile Number and Address");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setIsSubmitting(true);

    try {
      const MenuItem = cartItems.map((item) => ({
        menuItem: item.id,
        title: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      }));

      const body = {
        MenuItem,
        TotalAmount: grandTotal,
        deliveryAddress: address,
        paymentMethod,
        PhoneNumber: mobile,
        ExternalPhoneNumber: altMobile || "",
        NearestLandmark: landmark || "",
        deliveryFee,
        tax,
        discount: 0,
      };

      const res = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Order placed successfully!");
        clearCart();
        router.push("/");
      } else {
        toast.error(data.message || "Failed to place order");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8F1E7] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#3D0A0A] mb-4">Your cart is empty</h2>
          <Link
            href="/online-order"
            className="inline-block bg-[#3D0A0A] text-[#F3E8D7] px-6 py-3 rounded-full font-medium hover:bg-[#2A0707] transition"
          >
            ← Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F1E7] py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-8">

          <div className="flex-1 bg-[#F8F1E7] shadow-sm rounded-2xl border border-[#f0e6d8] p-6 md:p-8">

            
            <h1 className="text-2xl md:text-3xl font-bold text-[#3D0A0A] mb-6">Checkout</h1>

            
            <div className="flex items-center gap-3 mb-8 p-4 bg-[#F8F1E7] rounded-xl border border-[#f0e6d8]">
              <Truck className="text-[#3D0A0A]" size={22} />
              <div>
                <span className="inline-block bg-[#C41E3A] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                  Delivery Order
                </span>
                <p className="text-sm text-gray-600 mt-1">
                  Just a last step, please enter your details:
                </p>
              </div>
            </div>

            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              <div>
                <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Title</label>
                <select
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition"
                >
                  <option>Mr.</option>
                  <option>Mrs.</option>
                  <option>Ms.</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full h-11 px-4 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] placeholder:text-[#8B5E3C]/70 focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition"
                />
              </div>
            </div>

            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Mobile Number</label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="03xx-xxxxxxx"
                  className="w-full h-11 px-4 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] placeholder:text-[#8B5E3C]/70 focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Alternate Mobile Number</label>
                <input
                  type="tel"
                  value={altMobile}
                  onChange={(e) => setAltMobile(e.target.value)}
                  placeholder="03xx-xxxxxxx"
                  className="w-full h-11 px-4 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] placeholder:text-[#8B5E3C]/70 focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition"
                />
              </div>
            </div>

            
            <div className="mb-5">
              <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Delivery Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your complete address"
                className="w-full h-11 px-4 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] placeholder:text-[#8B5E3C]/70 focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition"
              />
            </div>

            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Nearest Landmark</label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="Any famous place nearby"
                  className="w-full h-11 px-4 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] placeholder:text-[#8B5E3C]/70 focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full h-11 px-4 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] placeholder:text-[#8B5E3C]/70 focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition"
                />
              </div>
            </div>

            
            <div className="mb-6">
              <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Delivery Instructions</label>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Any special instructions for delivery..."
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] placeholder:text-[#8B5E3C]/70 focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition resize-none"
              />
            </div>

            
            <div className="mb-6">
              <label className="text-sm font-medium text-[#3D0A0A] mb-3 block">Payment Information</label>

              <div className="flex gap-4">
                
                <div
                  onClick={() => setPaymentMethod("Cash on Delivery")}
                  className={`relative flex flex-col items-center justify-center w-36 h-28 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "Cash on Delivery"
                      ? "border-[#3D0A0A] bg-[#C41E3A]/5"
                      : "border-[#f0e6d8] bg-white"
                    }`}
                >
                  {paymentMethod === "Cash on Delivery" && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#3D0A0A] rounded-full flex items-center justify-center">
                      <Check size={14} className="text-white" strokeWidth={3} />
                    </div>
                  )}

                  
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    
                    <circle cx="20" cy="20" r="18" fill="#DCFCE7" />

                    
                    <rect x="11" y="13" width="18" height="12" rx="1.5" fill="#22C55E" />
                    <rect x="12.5" y="14.5" width="15" height="9" rx="1" fill="#4ADE80" />

                    
                    <circle cx="20" cy="19" r="3.2" fill="#22C55E" />
                    <path d="M20 16.8v4.4M18.6 17.8h2.8M18.6 20.2h2.8" stroke="white" strokeWidth="1.2" strokeLinecap="round" />

                    
                    <rect x="12" y="24" width="16" height="2.5" rx="0.8" fill="#16A34A" />
                  </svg>
                  <p className="text-sm font-medium text-[#3D0A0A] text-center leading-tight">
                    Cash on<br />Delivery
                  </p>
                </div>

                
                {/* <div className="relative flex flex-col items-center justify-center w-36 h-28 rounded-xl border-2 border-[#f0e6d8] bg-white opacity-60 cursor-not-allowed">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-2">
                    <Image
                      src="/images/visa-mastercard.png"
                      alt="Online Payment"
                      width={32}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <p className="text-sm font-medium text-gray-500 text-center leading-tight">
                    Online<br />Payment
                  </p>
                </div> */}
              </div>
            </div>

           
            <div>
              <label className="text-sm font-medium text-[#3D0A0A] mb-1.5 block">Change Request</label>
              <input
                type="text"
                value={changeRequest}
                onChange={(e) => setChangeRequest(e.target.value)}
                placeholder="Rs. 500"
                className="w-full h-11 px-4 rounded-lg border border-[#3D0A0A] bg-transparent text-[#3D0A0A] placeholder:text-[#8B5E3C]/70 focus:outline-none focus:ring-1 focus:ring-[#3D0A0A] transition"
              />
            </div>
          </div>

          <div className="w-full lg:w-[380px] shrink-0">
            <div className="bg-[#F8F1E7] rounded-2xl border border-[#f0e6d8] p-6 shadow-sm sticky top-24">

            
              <div className="space-y-4 mb-6 max-h-[280px] overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#1a0a0a] shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#3D0A0A] line-clamp-1">
                        {item.quantity} × {item.name}
                      </p>
                      <p className="text-sm font-semibold text-[#C41E3A] mt-1">
                        Rs. {item.price * item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              
              <div className="space-y-3 border-t border-[#f0e6d8] pt-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-[#3D0A0A]">Rs. {subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax (15%)</span>
                  <span className="font-medium text-[#3D0A0A]">Rs. {tax}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span className="font-medium text-[#3D0A0A]">Rs. {deliveryFee}</span>
                </div>
                <div className="flex justify-between text-base font-bold border-t border-[#f0e6d8] pt-3">
                  <span className="text-[#3D0A0A]">Grand Total</span>
                  <span className="text-[#C41E3A]">Rs. {grandTotal}</span>
                </div>
              </div>

            
              <button
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="w-full h-12 bg-[#3D0A0A] hover:bg-[#2A0707] text-[#F3E8D7] font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Placing Order...
                  </>
                ) : (
                  <>
                    
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                    Place Order
                  </>
                )}
              </button>

              <Link
                href="/online-order"
                className="block text-center text-sm text-[#8B5E3C] hover:text-[#3D0A0A] mt-4 transition"
              >
                ← continue to add more items
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}