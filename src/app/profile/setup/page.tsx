"use client"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { updateProfile } from "../actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";

const profileSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  phone_number: z.string().min(10, "Please enter a valid phone number"),
  dob: z.string().refine((date) => !isNaN(Date.parse(date)), "Invalid date format"),
  role: z.enum(["player", "owner"]),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileSetupPage() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      role: "player",
    }
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setIsPending(true);
    
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));

    const result = await updateProfile(formData);
    
    setIsPending(false);

    if (result.error) {
      toast.error(result.error);
    } else if (result.redirectUrl) {
      toast.success("Profile saved successfully!");
      router.push(result.redirectUrl);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="w-full max-w-md border border-white/10 bg-black/40 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-2 text-center text-emerald-400">Complete Your Profile</h1>
        <p className="text-zinc-300 text-center mb-8 font-medium">Almost there! We just need a few more details before you can start booking.</p>
        
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Full Name</label>
            <input 
              {...register("full_name")}
              type="text" 
              className={`w-full bg-black/50 border ${errors.full_name ? 'border-red-500' : 'border-white/10'} text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors`}
              placeholder="John Doe"
            />
            {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Phone Number</label>
            <input 
              {...register("phone_number")}
              type="tel" 
              className={`w-full bg-black/50 border ${errors.phone_number ? 'border-red-500' : 'border-white/10'} text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors`}
              placeholder="+91 9876543210"
            />
            {errors.phone_number && <p className="text-red-500 text-xs mt-1">{errors.phone_number.message}</p>}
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
            className="w-full flex justify-center items-center bg-emerald-500 text-black font-bold rounded-xl px-4 py-3 hover:bg-emerald-400 transition-transform hover:scale-105 disabled:opacity-70 disabled:hover:scale-100 mt-8 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          >
            {isPending ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : "Save Profile & Continue"}
          </button>
        </form>
      </div>
    </div>
  );
}
