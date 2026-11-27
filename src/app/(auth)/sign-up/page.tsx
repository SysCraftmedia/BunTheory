"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import axios, { AxiosError } from "axios";
import { Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import GoogleSignInButton from "@/components/ui/GoogleSignInButton";


const SignUpSchema = z
  .object({
    fullName: z.string().min(2, "Full name is required"),
    email: z.string().email("Enter a valid email"),
    password: z
      .string()
      .min(8, "At least 8 characters")
      .regex(/[A-Z]/, "One uppercase letter")
      .regex(/[\d\W_]/, "One number or symbol"),
    confirmPassword: z.string().min(1, "Confirm your password"),
    terms: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.terms, {
    message: "Please accept the terms",
    path: ["terms"],
  });

type SignUpValues = z.infer<typeof SignUpSchema>;

const toastStyle = {
  error: {
    background: "#3B0B18",
    border: "1px solid #3B0B18",
    color: "#F3E8D7",
  },
  success: {
    background:  "#F3E8D7",
    border: "1px solid rgba(243, 232, 215, 0.5)",
    color: "#320808",
  },
};

export default function SignUpPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const form = useForm<SignUpValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const password = form.watch("password") || "";
  const rules = useMemo(
    () => ({
      length: password.length >= 8,
      upper: /[A-Z]/.test(password),
      symbol: /[\d\W_]/.test(password),
    }),
    [password]
  );

  const onSubmit = async (data: SignUpValues) => {
    setIsSubmitting(true);
    const username =
      data.fullName.replace(/\s+/g, "").toLowerCase() || `user${Date.now()}`;

    try {
      const response = await axios.post("/api/sign-up", {
        username,
        email: data.email,
        password: data.password,
        Fullname: data.fullName,
      });

      toast.success("Account created", {
        description: response.data?.message || "Check your email to verify.",
        style: toastStyle.success,
      });
      router.replace(`/verify/${username}`);
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      toast.error("Sign-up failed", {
        description: axiosError.response?.data?.message || "Please try again.",
        style: toastStyle.error,
      });
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "h-10 bg-transparent border-[#F3E8D7]/40 text-[#F5F2EB] placeholder:text-[#F3E8D7]/45 rounded-lg pl-10";

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center">
      <Image
        src="/images/sign-in.png"
        alt="Background"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 w-full max-w-[460px] ml-8 lg:ml-16">
        <div className="bg-[#320808]/45 backdrop-blur-md rounded-2xl px-6 py-5 border border-[#F3E8D7]/40 shadow-2xl">
          <div className="text-center mb-3">
            <h1 className="font-serif text-[32px] leading-none font-semibold text-[#F3E8D7]">
              Create your account
            </h1>
            <p className="text-[13px] text-[#F3E8D7]/75 mt-1">
              Join Bun Theory and enjoy exclusive deals
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit, () => {
            toast.error("Sign-up failed", {
              description: 'something went wrong please try again or signup with google',
              style: toastStyle.error,
            });
          })} className="space-y-2.5">
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-[12px] text-[#F3E8D7]">Full name</span>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                  <Input {...form.register("fullName")} placeholder="Enter your full name" className={inputClass} />
                </div>
              </label>

              <label className="block">
                <span className="text-[12px] text-[#F3E8D7]">Email address</span>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                  <Input {...form.register("email")} type="email" placeholder="Enter your email" className={inputClass} />
                </div>
              </label>

              <label className="block">
                <span className="text-[12px] text-[#F3E8D7]">Password</span>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                  <Input
                    {...form.register("password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    className={`${inputClass} pr-10`}
                  />
                  <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F3E8D7]/60">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>

              <label className="block">
                <span className="text-[12px] text-[#F3E8D7]">Confirm password</span>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
                  <Input
                    {...form.register("confirmPassword")}
                    type={showConfirm ? "text" : "password"}
                    placeholder="Confirm your password"
                    className={`${inputClass} pr-10`}
                  />
                  <button type="button" onClick={() => setShowConfirm((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F3E8D7]/60">
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>
            </div>
            <div className="rounded-lg border border-[#F3E8D7]/25 px-3 py-2">
              <p className="text-[12px] text-[#F3E8D7]/75">Password must contain:</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] mt-1">
                <span className={rules.length ? "text-[#E7C98A]" : "text-[#F3E8D7]/45"}>
                  {rules.length ? "●" : "○"} At least 8 characters
                </span>
                <span className={rules.upper ? "text-[#E7C98A]" : "text-[#F3E8D7]/45"}>
                  {rules.upper ? "●" : "○"} One uppercase letter
                </span>
                <span className={rules.symbol ? "text-[#E7C98A]" : "text-[#F3E8D7]/45"}>
                  {rules.symbol ? "●" : "○"} One number or symbol
                </span>
              </div>
            </div>

            <label className="flex items-center gap-2 text-[12px] text-[#F3E8D7]/85">
              <Checkbox
                checked={form.watch("terms")}
                onCheckedChange={(checked) => form.setValue("terms", checked === true, { shouldValidate: true })}
                className="border-[#F3E8D7]/50 data-[state=checked]:bg-[#F3E8D7] data-[state=checked]:text-[#5D1926]"
              />
              I agree to the Terms of Service and Privacy Policy
            </label>

            <Button type="submit" disabled={isSubmitting} className="w-full h-10  bg-[#9f0022]/50 hover:bg-[#9e2424] text-[#F5F2EB] rounded-lg">
              {isSubmitting ? "Please wait" : "Create Account →"}
            </Button>
          </form>

          <div className="flex items-center gap-4 my-3">
            <div className="flex-1 h-px bg-[#F5F2EB]/20" />
            <span className="text-[11px] text-[#F5F2EB]/50">OR</span>
            <div className="flex-1 h-px bg-[#F5F2EB]/20" />
          </div>

          <GoogleSignInButton />

          <p className="text-center text-[12px] text-[#F5F2EB]/70 mt-3">
            Already have an account?{" "}
            <Link href="/sign-in" className="underline underline-offset-2 text-[#F5F2EB]">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}