"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Header from "@/app/components/layout/Header";
import StepIndicator from "@/app/components/swap/StepIndicator";
import Button from "@/app/components/ui/Button";
import BiometricFrame from "@/app/components/swap/BiometricFrame";
import { useState } from "react";

export default function EnterSimDetailsPage() {
  const router = useRouter();
  const [simNumber, setSimNumber] = useState("");

  const formatSimNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 20);
    return digits.replace(/(.{5})/g, "$1 ").trim();
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-light font-display text-[#131b0d]">
      <Header title="SIM Swap" showBack />
      <StepIndicator total={6} current={5} />

      <BiometricFrame item="sim_card"/>


      <h1 className="px-4 pt-5 text-[22px] font-bold text-center">Enter New SIM Details</h1>

      <p className="px-4 pt-1 pb-3 text-base text-[#131b0d]/70 text-center">
        Find the 20-digit number on your new SIM card
      </p>

      <div className="px-4 py-2">
        <motion.input
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          type="text"
          value={simNumber}
          onChange={(e) => setSimNumber(formatSimNumber(e.target.value))}
          placeholder="89254 XXXXX XXXXX XXXXX"
          className="w-full rounded-lg border border-gray-300 bg-white p-4 font-mono text-[18px] tracking-widest uppercase focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
        />

        <div className="mt-3 flex items-center justify-center gap-2 text-sm text-amber-600">
          <span className="material-symbols-outlined text-[18px]">warning</span>
          <p>
            Double-check this number - incorrect entry may activate wrong SIM
          </p>
        </div>

        <button
          className="mt-4 flex items-center justify-center gap-1 text-primary font-semibold text-sm"
          onClick={() => router.push("/sim-swap/help/sim-location")}
        >
          <span className="material-symbols-outlined text-[20px]">
            add_circle
          </span>
          Where do I find this?
        </button>
      </div>

      <div className="grow" />

      <div className="p-4 flex flex-col items-center gap-3">
        <Button href="/sim-swap/confirmation">
          Activate New SIM
        </Button>

        <div className="flex items-center gap-1 text-red-600 text-xs font-medium">
          <span className="material-symbols-outlined text-[14px]">info</span>
          <p>This will deactivate your old SIM immediately</p>
        </div>
      </div>
    </div>
  );
}
