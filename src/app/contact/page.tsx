"use client";

import Footer from "@/components/ui/footer";
import Navbar from "@/components/ui/navbar";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Image from "next/image";
import Link from "next/link";
import { Loader2, User, Mail, Phone, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const ContactSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof ContactSchema>>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof ContactSchema>) => {
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
       if (result.success) {
        toast.success("Message sent successfully!", {
        style: {
          background: "#F3E8D7",
          border: "1px solid rgba(243, 232, 215, 0.5)",
          color: "#320808",
        },
      });
      form.reset();
       } else{
         toast.error(result.message || 'failed to sent message' ,{
        description: "Please try again later",
        style: {
          background: "#3B0B18",
          border: "1px solid #3B0B18",
          color: "#F3E8D7",
        },
      });
       }
      

      
    } catch (error) {
      toast.error("Something went wrong", {
        description: "Please try again later",
        style: {
          background: "#3B0B18",
          border: "1px solid #3B0B18",
          color: "#F3E8D7",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen w-full flex items-center py-16">
        
        <Image
          src="/images/sign-in.png"
          alt="Background"
          fill
          className="object-cover"
          priority
          quality={100}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 w-full max-w-[480px] mx-auto px-4">
          <div className="bg-[#320808]/40 backdrop-blur-md rounded-2xl px-6 py-8 border border-[#F3E8D7]/40 shadow-2xl">
            
            
            <div className="text-center mb-6">
              <h1 className="font-serif text-[28px] md:text-[32px] font-semibold text-[#dfd4c3] mb-1">
                Contact Us
              </h1>
              <p className="text-[13px] text-[#F3E8D7]/80">
                Fill out the form and we’ll respond shortly
              </p>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

              
              <div>
                <label className="text-[#F3E8D7] text-[13px] font-medium">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <div className="relative mt-1.5">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                  <Input
                    {...form.register("fullName")}
                    placeholder="Enter your name"
                    className="bg-transparent placeholder:text-[#F3E8D7]/50 border-[#F3E8D7]/50 text-[#F5F2EB] h-11 rounded-lg pl-10"
                  />
                </div>
                {form.formState.errors.fullName && (
                  <p className="text-red-400 text-xs mt-1">
                    {form.formState.errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="text-[#F3E8D7] text-[13px] font-medium">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                  <Input
                    {...form.register("email")}
                    type="email"
                    placeholder="Enter your email"
                    className="bg-transparent placeholder:text-[#F3E8D7]/50 border-[#F3E8D7]/50 text-[#F5F2EB] h-11 rounded-lg pl-10"
                  />
                </div>
                {form.formState.errors.email && (
                  <p className="text-red-400 text-xs mt-1">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>

              
              <div>
                <label className="text-[#F3E8D7] text-[13px] font-medium">
                  Phone Number <span className="text-red-400">*</span>
                </label>
                <div className="relative mt-1.5">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                  <Input
                    {...form.register("phone")}
                    type="tel"
                    placeholder="Enter your phone number"
                    className="bg-transparent placeholder:text-[#F3E8D7]/50 border-[#F3E8D7]/50 text-[#F5F2EB] h-11 rounded-lg pl-10"
                  />
                </div>
                {form.formState.errors.phone && (
                  <p className="text-red-400 text-xs mt-1">
                    {form.formState.errors.phone.message}
                  </p>
                )}
              </div>

             
              <div>
                <label className="text-[#F3E8D7] text-[13px] font-medium">
                  Message <span className="text-red-400">*</span>
                </label>
                <div className="relative mt-1.5">
                  <MessageSquare className="absolute left-3 top-3 size-4 text-[#F3E8D7]/55" />
                  <textarea
                    {...form.register("message")}
                    placeholder="How can we help you?"
                    rows={4}
                    className="w-full bg-transparent placeholder:text-[#F3E8D7]/50 border border-[#F3E8D7]/50 text-[#F5F2EB] rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#F3E8D7]/40 resize-none"
                  />
                </div>
                {form.formState.errors.message && (
                  <p className="text-red-400 text-xs mt-1">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>

              
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-[#9f0022]/60 hover:bg-[#9e2424] text-[#F5F2EB] text-[15px] font-semibold rounded-lg mt-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Message →"
                )}
              </Button>
            </form>

            <p className="text-center text-[13px] text-[#F5F2EB]/70 mt-5">
              <Link
                href="/"
                className="underline underline-offset-2 hover:text-white font-medium"
              >
                ← Back to Home
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}