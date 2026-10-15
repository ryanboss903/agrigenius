"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function WizardStep1Redirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/marketplace/create");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center">
      <div className="w-8 h-8 border-3 border-forest-800 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
