"use client";

import { Suspense, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios, { AxiosError } from "axios";
import Image from "next/image";
import Link from "next/link";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EmailVerifySchema } from "@/src/Schema/AdditionalRecommenedSchema/EmailVerifySchema";
import { ApiResponse } from "@/src/types/apiResponse";

function VerifyForm() {
  const router = useRouter();
  const params = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof EmailVerifySchema>>({
    resolver: zodResolver(EmailVerifySchema),
    defaultValues: {
      Otp: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof EmailVerifySchema>) => {
    setIsSubmitting(true);

    try {
      const response = await axios.post<ApiResponse>(`/api/verify-code`, {
        username: params.username,
        code: data.Otp,
      });

      toast.success("Success", {
        description: response.data.message,
        style: {
          background: "#F3E8D7",
          border: "1px solid rgba(243, 232, 215, 0.5)",
          color: "#320808",
        },
      });

      router.replace("/sign-in");
    } catch (error) {
      console.error("Error in verifying user:", error);
      const axiosError = error as AxiosError<ApiResponse>;
      const errorMessage =
        axiosError.response?.data.message ||
        "Verification failed. Please try again.";

      toast.error("Verification Failed", {
        description: errorMessage,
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
    <div className="relative z-10 w-full max-w-[460px] ml-8 lg:ml-16">
      <div className="bg-[#320808]/30 backdrop-blur-md rounded-2xl px-6 py-8 border border-[#F3E8D7]/50 shadow-2xl">
        <div className="text-center mb-6">
          <h1 className="font-serif text-[30px] md:text-[34px] font-semibold text-[#dfd4c3] mb-1">
            Verify Your Account
          </h1>
          <p className="text-[13px] text-[#F3E8D7]/80">
            Enter the verification code sent to your email
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="text-[#F3E8D7] text-[13px] font-medium">
              Verification Code
            </label>
            <div className="relative mt-1.5">
              <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#F3E8D7]/55" />
              <Input
                {...form.register("Otp")}
                type="text"
                placeholder="Enter 6-digit code"
                autoComplete="off"
                className="bg-transparent placeholder:text-[#F3E8D7]/50 border-[#F3E8D7]/50 text-[#F5F2EB] h-11 rounded-lg pl-10"
              />
            </div>
            {form.formState.errors.Otp && (
              <p className="text-red-400 text-xs mt-1.5">
                {form.formState.errors.Otp.message as string}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 bg-[#9f0022]/50 hover:bg-[#9e2424] text-[#F5F2EB] text-[15px] font-semibold rounded-lg"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify Account →"
            )}
          </Button>
        </form>

        <p className="text-center text-[13px] text-[#F5F2EB]/70 mt-6">
          Already verified?{" "}
          <Link
            href="/sign-in"
            className="text-[#F5F2EB] underline underline-offset-2 hover:text-white font-medium"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function VerifyAccount() {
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

      <Suspense fallback={
        <div className="relative z-10 w-full max-w-[460px] ml-8 lg:ml-16">
          <div className="bg-[#320808]/30 backdrop-blur-md rounded-2xl px-6 py-8 border border-[#F3E8D7]/50 shadow-2xl flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-[#F3E8D7]" />
          </div>
        </div>
      }>
        <VerifyForm />
      </Suspense>
    </div>
  );
}