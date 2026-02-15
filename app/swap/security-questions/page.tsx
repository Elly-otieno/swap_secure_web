"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Header from "@/app/components/layout/Header";
import StepIndicator from "@/app/components/swap/StepIndicator";
import Button from "@/app/components/ui/Button";
import { useState } from "react";

export default function SecurityQuestionsPage() {
  const router = useRouter();
  const [answer, setAnswer] = useState("");

  return (
    <div className="flex min-h-screen flex-col bg-background-light font-display text-[#131b0d]">
      <Header title="Security Verification" showBack />
      <StepIndicator total={6} current={5} />

      <div className="px-4 py-2">
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <span className="material-symbols-outlined text-blue-600">info</span>
          <p className="text-sm font-medium text-blue-900">
            We'll ask few questions about your Safaricom sim card usage.
          </p>
        </div>
      </div>

      {/* Question Counter */}
      <div className="px-4 pt-4">
        <div className="inline-flex items-center rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700">
          Question 1 of 3
        </div>
      </div>

      {/* Question Card */}
      <div className="p-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm"
        >
          <h3 className="mb-6 text-[18px] font-bold">
            What is your M-PESA FULIZA limit?
          </h3>

          <input
            type="number"
            min={0}
            max={70000}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="0 - 70,000"
            className="w-full rounded-lg border border-gray-200 p-4 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
          />
        </motion.div>
      </div>

      <div className="mt-auto p-4 flex flex-col items-center gap-3">
        <Button
          onClick={() => router.push("/sim-swap/security-questions/next")}
        >
          Submit Answer
        </Button>

        <p className="text-sm text-gray-500 font-medium">
          2 more questions remaining
        </p>
      </div>
    </div>
  );
}
