"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import AvatarUpload from "@/components/AvatarUpload";
import { Loader2 } from "lucide-react";

export default function ProfilePage() {
  const supabase = createClient();
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [dob, setDob] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [role, setRole] = useState<string>("player");

  useEffect(() => {
    async function getProfile() {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      setUserId(user.id);
      
      const { data, error } = await supabase
        .from("profiles")
        .select(`full_name, phone_number, dob, avatar_url, role`)
        .eq("id", user.id)
        .single();

      if (error && error.code !== "PGRST116") {
        toast.error("Error loading profile data");
      }

      if (data) {
        setFullName(data.full_name || "");
        setPhoneNumber(data.phone_number || "");
        setDob(data.dob || "");
        setAvatarUrl(data.avatar_url);
        setRole(data.role || "player");
      }
      
      setLoading(false);
    }

    getProfile();
  }, [supabase, router]);

  async function updateProfile() {
    try {
      setSaving(true);
      
      if (!userId) throw new Error("No user");

      const updates = {
        id: userId,
        full_name: fullName,
        phone_number: phoneNumber,
        dob: dob,
        avatar_url: avatarUrl,
        role: role
      };

      const { error } = await supabase.from("profiles").upsert(updates);

      if (error) throw error;
      toast.success("Profile updated successfully!");
      
    } catch (error: any) {
      toast.error(error.message || "Error updating the data");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-[calc(100vh-4rem)] max-w-2xl">
      <h1 className="text-4xl font-bold text-emerald-400 mb-8 text-center">Profile Settings</h1>
      
      <div className="bg-black/40 border border-white/10 rounded-3xl p-8 shadow-xl backdrop-blur-md">
        
        <AvatarUpload
          uid={userId}
          url={avatarUrl}
          onUpload={(url) => {
            setAvatarUrl(url);
            // Auto-save when an image is uploaded
            supabase.from("profiles").upsert({ id: userId, avatar_url: url, full_name: fullName, phone_number: phoneNumber, dob: dob, role: role }).then(({error}) => {
                if(!error) toast.success("Avatar updated!");
            });
          }}
        />

        <div className="space-y-6 mt-8">
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Full Name</label>
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Phone Number</label>
            <input 
              type="tel" 
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="+91 9876543210"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Date of Birth</label>
            <input 
              type="date" 
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <button 
            onClick={updateProfile}
            disabled={saving}
            className="w-full flex justify-center items-center bg-emerald-500 text-black font-bold rounded-xl px-4 py-3 hover:bg-emerald-400 transition-transform hover:scale-105 disabled:opacity-70 disabled:hover:scale-100 mt-8 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          >
            {saving ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
