"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Header from "@/app/components/layout/Header";
import StepIndicator from "@/app/components/swap/StepIndicator";
import Button from "@/app/components/ui/Button";

export default function IdScanPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-background-light font-display text-[#131b0d]">

      <Header title="Safaricom SwapSecure" showBack />

      <StepIndicator total={6} current={5} />

      <h1 className="px-4 pt-6 pb-3 text-center text-[22px] font-bold">
        Scan Your National ID
      </h1>

      <div className="flex flex-col items-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex h-47.5 w-75 flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary bg-white/50"
        >
          <div className="flex flex-col items-center gap-2 opacity-70 text-center px-4">
            <span className="material-symbols-outlined text-4xl text-primary">
              badge
            </span>
            <p className="text-sm">
              Align the front of your Kenyan ID within the frame
            </p>
          </div>
        </motion.div>
      </div>

      <div className="grid gap-3 p-4">
        {[
          { icon: "light_mode", label: "Good lighting" },
          { icon: "bottom_panel_close", label: "Place ID flat" },
          { icon: "brightness_low", label: "Avoid glare" },
        ].map((tip, i) => (
          <motion.div
            key={tip.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 rounded-lg border border-[#dae7cf] bg-white p-4"
          >
            <span className="material-symbols-outlined text-primary">
              {tip.icon}
            </span>
            <span className="font-semibold">{tip.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-3 py-8">
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="flex size-16 items-center justify-center rounded-full bg-primary shadow-lg"
          onClick={() => router.push("/sim-swap/id-scan/processing")}
        >
          <span className="material-symbols-outlined text-white text-3xl">
            photo_camera
          </span>
        </motion.button>

        <p className="text-sm font-bold">Tap to Scan ID</p>
      </div>

      <div className="mt-auto px-6 pb-10 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-500">
          <span className="material-symbols-outlined text-sm">lock</span>
          <p className="text-xs">
            Your ID details are encrypted and never shared
          </p>
        </div>

        <button
          className="mt-4 text-sm font-bold text-primary hover:underline"
          onClick={() => router.push("/")}
        >
          I don't have my ID
        </button>
      </div>
    </div>
  );
}
