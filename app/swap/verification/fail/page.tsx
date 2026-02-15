"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Header from "@/app/components/layout/Header";
import StepIndicator from "@/app/components/swap/StepIndicator";
import Button from "@/app/components/ui/Button";

export default function VerificationFailPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-background-light font-display text-[#131b0d]">
      <Header title="Verification Failed" showBack />
      <StepIndicator total={6} current={4} />

      <div className="flex flex-1 flex-col items-center px-6 pt-12 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-red-100">
            <span
              className="material-symbols-outlined text-red-600"
              style={{ fontSize: "50px", fontWeight: "300" }}
            >
              error
            </span>
          </div>
        </motion.div>

        <h2 className="text-2xl font-bold mb-2">Face Verification Failed</h2>

        <p className="text-[#4a5541] max-w-70 mb-10">
          We couldn’t clearly verify your identity. Please try again in better
          lighting.
        </p>

        <div className="fixed bottom-10 left-5 right-5 ">
          <div className="flex w-full gap-4">
            <Button
              className="flex-1"
              href="/sim-swap/verification"
            >
              Retry
            </Button>

            <Button
              className="flex-1"
              variant="outline"
              href="/"
            >
              Exit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
