"use client";

import { motion } from "framer-motion";
import Header from "@/app/components/layout/Header";
import StepIndicator from "@/app/components/swap/StepIndicator";
import Button from "@/app/components/ui/Button";

export default function VerificationSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background-light font-display text-[#131b0d]">
      <Header title="Verification" showBack />
      <StepIndicator total={6} current={4} />

      {/* Main Content */}
      <div className="relative flex flex-1 flex-col items-center px-6 pt-10 overflow-hidden">
        {/* Subtle Decorative Confetti */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-10 left-10 w-4 h-4 rounded-sm bg-primary rotate-12" />
          <div className="absolute top-20 right-20 w-3 h-3 rounded-full bg-blue-400" />
          <div className="absolute bottom-40 left-20 w-4 h-2 bg-yellow-400 -rotate-45" />
          <div className="absolute top-1/2 right-10 w-2 h-5 bg-pink-400 rotate-90" />
        </div>

        {/* Animated Success Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 mb-8"
        >
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/20">
            <span
              className="material-symbols-outlined text-white font-semibold"
              style={{ fontSize: '70px', fontWeight: '500' }}
            >
              check
            </span>
          </div>
        </motion.div>

        <motion.h3
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="z-10 pb-2 text-center text-2xl font-bold"
        >
          Identity Verified!
        </motion.h3>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="z-10 max-w-70 pb-8 text-center text-base text-[#4a5541]"
        >
          We've confirmed it's really you
        </motion.p>

        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="z-10 mb-6 flex w-full items-start gap-4 rounded-lg bg-[#E8F5E9] p-5"
        >
          <div className="rounded-md bg-primary/20 p-2">
            <span className="material-symbols-outlined text-primary text-2xl">
              shield
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-base font-semibold">
              Biometric check completed
            </span>
            <span className="text-sm text-[#4a5541]">
              Verification time: 8 seconds
            </span>
          </div>
        </motion.div>

        <div className="mb-10 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-gray-400 text-sm">
            verified_user
          </span>
          <p className="text-xs text-gray-500">
            Secured by blockchain verification
          </p>
        </div>
      </div>

      <div className="bg-background-light p-6 pb-10">
        <Button href="/">
          Continue to Next Step
        </Button>
      </div>
    </div>
  );
}
