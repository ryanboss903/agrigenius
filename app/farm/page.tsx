"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function FarmRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/home#my-farm");
  }, [router]);

  return (
    <div className="min-h-dvh flex items-center justify-center bg-[#fafaf8] dark:bg-slate-950">
      <div className="w-8 h-8 rounded-full border-2 border-[#14532d] border-t-transparent animate-spin" />
    </div>
  );
}
