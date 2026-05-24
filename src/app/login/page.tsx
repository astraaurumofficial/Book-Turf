"use client"

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { login, loginWithOTP, verifyOTP } from "../auth/actions";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().optional(),
  otp: z.string().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [useOTP, setUseOTP] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const supabase = createClient();
  const searchParams = useSearchParams();

  useEffect(() => {
    const error = searchParams.get('error');
    const message = searchParams.get('message');
    if (error) toast.error(error);
    if (message) toast.success(message);
  }, [searchParams]);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema)
  });

  const watchEmail = watch("email");

  const onSubmit = async (data: LoginFormValues) => {
    setIsPending(true);

    if (useOTP) {
      if (otpSent) {
        // Verify the 6-digit OTP
        if (!data.otp || data.otp.length !== 6) {
          toast.error("Please enter a valid 6-digit OTP code");
          setIsPending(false);
          return;
        }
        
        const result = await verifyOTP(data.email, data.otp);
        setIsPending(false);
        
        if (result.error) {
          toast.error(result.error);
        } else if (result.redirectUrl) {
          toast.success("Successfully verified!");
          router.push(result.redirectUrl);
        }
      } else {
        // Send the OTP to email
        const result = await loginWithOTP(data.email);
        setIsPending(false);
        if (result.error) {
          toast.error(result.error);
        } else {
          toast.success(result.message);
          setOtpSent(true); // Switch UI to OTP input
        }
      }
    } else {
      // Standard Password Login
      if (!data.password) {
        toast.error("Password is required");
        setIsPending(false);
        return;
      }
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("password", data.password);

      const result = await login(formData);
      setIsPending(false);
      
      if (result.error) {
        toast.error(result.error);
      } else if (result.redirectUrl) {
        toast.success("Successfully logged in!");
        router.push(result.redirectUrl);
      }
    }
  };

  const handleGoogleAuth = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) toast.error(error.message);
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="w-full max-w-md border border-white/10 bg-black/40 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-2 text-center text-emerald-400">Welcome Back</h1>
        <p className="text-zinc-300 text-center mb-8 font-medium">Login to manage your bookings</p>
        
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Email</label>
            <input 
              {...register("email")}
              type="email" 
              readOnly={otpSent}
              className={`w-full bg-black/50 border ${errors.email ? 'border-red-500' : 'border-white/10'} ${otpSent ? 'opacity-50 cursor-not-allowed' : ''} text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors`}
              placeholder="Enter your email"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {!useOTP && (
            <div>
              <label className="block text-sm font-medium mb-1 text-zinc-200">Password</label>
              <input 
                {...register("password")}
                type="password" 
                className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors" 
                placeholder="Enter your password"
              />
            </div>
          )}
          
          {useOTP && otpSent && (
            <div className="animate-in fade-in slide-in-from-top-4 duration-300">
              <label className="block text-sm font-medium mb-1 text-emerald-300">6-Digit OTP Code</label>
              <input 
                {...register("otp")}
                type="text" 
                maxLength={6}
                className="w-full bg-black/50 border border-emerald-500/50 text-white font-mono text-center tracking-[0.5em] text-xl rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.1)]" 
                placeholder="------"
              />
              <p className="text-zinc-400 text-xs mt-2 text-center">Check your email for the code.</p>
            </div>
          )}
          
          <button 
            type="submit" 
            disabled={isPending}
            className="w-full flex justify-center items-center bg-emerald-500 text-black font-bold rounded-xl px-4 py-3 hover:bg-emerald-400 transition-transform hover:scale-105 mt-4 disabled:opacity-70 disabled:hover:scale-100 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          >
            {isPending ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : (useOTP ? (otpSent ? "Verify Code" : "Send 6-Digit OTP") : "Sign In")}
          </button>
        </form>

        {!otpSent && (
          <>
            <div className="mt-4 flex items-center justify-between">
              <hr className="w-full border-white/10" />
              <span className="p-2 text-zinc-500 text-xs font-semibold uppercase">Or</span>
              <hr className="w-full border-white/10" />
            </div>

            <div className="flex flex-col gap-3 mt-4">
              <button 
                type="button"
                onClick={() => setUseOTP(!useOTP)}
                className="w-full border border-emerald-500/50 text-emerald-400 font-semibold rounded-xl px-4 py-3 hover:bg-emerald-500/10 transition-colors"
              >
                {useOTP ? "Sign in with Password" : "Sign in with OTP Code"}
              </button>
              
              <button 
                type="button"
                onClick={handleGoogleAuth}
                className="w-full border border-white/20 bg-white/5 text-white font-semibold rounded-xl px-4 py-3 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Continue with Google
              </button>
            </div>
          </>
        )}

        {otpSent && (
          <button 
            type="button"
            onClick={() => { setOtpSent(false); setIsPending(false); }}
            className="w-full text-zinc-400 hover:text-white mt-6 text-sm transition-colors"
          >
            Wrong email or didn't receive code? Try again.
          </button>
        )}

        {!otpSent && (
          <p className="text-center text-zinc-400 mt-8 text-sm">
            Don't have an account? <Link href="/signup" className="text-emerald-400 font-bold hover:underline">Sign Up</Link>
          </p>
        )}
      </div>
    </div>
  );
}
