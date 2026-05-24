"use client"

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signup } from "../auth/actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";

const signupSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["player", "owner"]),
  dob: z.string().refine((date) => !isNaN(Date.parse(date)), "Invalid date format"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      role: "player",
    }
  });

  const onSubmit = async (data: SignupFormValues) => {
    setIsPending(true);
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));

    const result = await signup(formData);
    
    setIsPending(false);

    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success(result.message);
      router.push('/login');
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="w-full max-w-md border border-white/10 bg-black/40 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-2 text-center text-emerald-400">Create Account</h1>
        <p className="text-zinc-300 text-center mb-8 font-medium">Join the premium turf booking platform</p>
        
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Full Name</label>
            <input 
              {...register("fullName")}
              type="text" 
              className={`w-full bg-black/50 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors`}
              placeholder="Enter your name"
            />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Email</label>
            <input 
              {...register("email")}
              type="email" 
              className={`w-full bg-black/50 border ${errors.email ? 'border-red-500' : 'border-white/10'} text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors`}
              placeholder="Enter your email"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Date of Birth</label>
            <input 
              {...register("dob")}
              type="date" 
              className={`w-full bg-black/50 border ${errors.dob ? 'border-red-500' : 'border-white/10'} text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors`}
            />
            {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Password</label>
            <input 
              {...register("password")}
              type="password" 
              className={`w-full bg-black/50 border ${errors.password ? 'border-red-500' : 'border-white/10'} text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors`}
              placeholder="Enter your password (min 8 characters)"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">I am a...</label>
            <select 
              {...register("role")}
              className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="player">Player (Looking to book)</option>
              <option value="owner">Turf Owner (Looking to list)</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            disabled={isPending}
            className="w-full flex justify-center items-center bg-emerald-500 text-black font-bold rounded-xl px-4 py-3 hover:bg-emerald-400 transition-transform hover:scale-105 disabled:opacity-70 disabled:hover:scale-100 mt-4 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          >
            {isPending ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-zinc-400 mt-6 text-sm">
          Already have an account? <Link href="/login" className="text-emerald-400 font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
