"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Loader2, Eye, EyeOff, Mail, Lock } from "lucide-react";
import { toast } from "sonner";

import {
  Field,
  FieldContent,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import { SignInSchema } from "@/src/Schema/Primary validation Schema/SignInSchema";
import GoogleSignInButton from "@/components/ui/GoogleSignInButton";

export default function SignInPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof SignInSchema>>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof SignInSchema>) => {
    setIsSubmitting(true);

    const result = await signIn("credentials", {
      identifier: data.identifier,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      toast.error("Login failed", {
        description: "Incorrect email or password",
        style: {
          background: "#3B0B18",
          border: "1px solid #3B0B18",
          color: "#F3E8D7",
        },
      });
      setIsSubmitting(false);
      return;
    }

    if (result?.ok) {
      toast.success("Welcome back!", {
        style: {
          background: "#F3E8D7" ,
          border: "1px solid rgba(243, 232, 215, 0.5)",
          color: "#320808",
        },
      });
      router.replace("/online-order");
    }
  };

 return (
  <div className="relative h-screen w-full overflow-hidden flex items-center">
    <Image
      src="/images/sign-in.png"
      alt="Background"
      fill
      className="object-cover"
      priority
      quality={100}
    />

    <div className="absolute inset-0 bg-black/30" />

    <div className="relative z-10 w-full max-w-[460px] ml-8 lg:ml-16">
      <div className="bg-[#320808]/30 backdrop-blur-md rounded-2xl px-6 py-8 border border-[#F3E8D7]/50 shadow-2xl">
        <div className="text-center mb-6">
          <h1 className="font-serif text-[30px] md:text-[34px] font-semibold text-[#dfd4c3] mb-1">
            Welcome back
          </h1>
          <p className="text-[13px] text-[#F3E8D7]/80">
            Sign in to continue to your account
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-1">
          <div className="space-y-4">
            <div>
              <label className="text-[#F3E8D7] text-[13px] font-medium">
                Email address
              </label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                <Input
                  {...form.register("identifier")}
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent placeholder:text-[#F3E8D7]/50 border-[#F3E8D7]/50 text-[#F5F2EB] h-11 rounded-lg pl-10"
                />
              </div>
            </div>

            <div>
              <label className="text-[#F3E8D7] text-[13px] font-medium">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                <Input
                  {...form.register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="bg-transparent border-[#F3E8D7]/50 text-[#F5F2EB] placeholder:text-[#F3E8D7]/50 rounded-lg pl-10 pr-12 h-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#F5F2EB]/60 hover:text-[#F5F2EB]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="remember"
              className="border-[#F5F2EB]/40 data-[state=checked]:bg-[#F5F2EB] data-[state=checked]:text-[#5D1926]"
            />
            <label htmlFor="remember" className="text-[13px] text-[#F5F2EB]/80">
              Remember me
            </label>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 bg-[#9f0022]/50 hover:bg-[#9e2424] text-[#F5F2EB] text-[15px] font-semibold rounded-lg"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </>
            ) : (
              "Sign In →"
            )}
          </Button>
        </form>

        <div className="flex items-center gap-4 my-4">
          <div className="flex-1 h-px bg-[#F5F2EB]/20" />
          <span className="text-[12px] text-[#F5F2EB]/50">OR</span>
          <div className="flex-1 h-px bg-[#F5F2EB]/20" />
        </div>

        <GoogleSignInButton />

        <p className="text-center text-[13px] text-[#F5F2EB]/70 mt-4">
          New to Bun Theory?{" "}
          <Link
            href="/sign-up"
            className="text-[#F5F2EB] underline underline-offset-2 hover:text-white font-medium"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  </div>
);;
}