"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Camera, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AvatarUpload({
  uid,
  url,
  onUpload,
}: {
  uid: string | null;
  url: string | null;
  onUpload: (url: string) => void;
}) {
  const supabase = createClient();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (url) {
      const { data } = supabase.storage.from("avatars").getPublicUrl(url);
      setAvatarUrl(data.publicUrl);
    }
  }, [url, supabase]);

  const uploadAvatar: React.ChangeEventHandler<HTMLInputElement> = async (event) => {
    try {
      setUploading(true);

      if (!event.target.files || event.target.files.length === 0) {
        throw new Error("You must select an image to upload.");
      }

      const file = event.target.files[0];
      const fileExt = file.name.split(".").pop();
      const filePath = `${uid}-${Math.random()}.${fileExt}`;

      // Upload to supabase
      const { error: uploadError } = await supabase.storage.from("avatars").upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      onUpload(filePath);
    } catch (error: any) {
      toast.error(error.message || "Error uploading image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative group rounded-full overflow-hidden w-32 h-32 border-2 border-emerald-500/50 bg-black/50 shadow-xl">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="Avatar"
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-400">
            <Camera className="w-8 h-8" />
          </div>
        )}
        
        {/* Upload Overlay */}
        <label className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
          {uploading ? <Loader2 className="w-6 h-6 animate-spin text-emerald-400" /> : <Camera className="w-6 h-6 text-white" />}
          <input
            className="hidden"
            type="file"
            accept="image/*"
            onChange={uploadAvatar}
            disabled={uploading}
          />
        </label>
      </div>
      <p className="text-xs text-zinc-500">Click image to upload new avatar</p>
    </div>
  );
}
