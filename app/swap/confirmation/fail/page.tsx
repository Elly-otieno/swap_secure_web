"use client";

import { useRouter } from "next/navigation";
import Header from "@/app/components/layout/Header";
import StepIndicator from "@/app/components/swap/StepIndicator";
import Button from "@/app/components/ui/Button";

export default function SimSwapFailurePage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-background-light font-display text-[#131b0d]">
      <Header title="SIM Swap Failed" />
      <StepIndicator total={6} current={6} />

      {/* Failure Section */}
      <div className="flex flex-col items-center px-4 pt-2">
        {/* Error Icon */}
        <div className="relative mb-6">
          <div className="relative flex h-35 w-35 items-center justify-center rounded-full bg-red-500 shadow-lg shadow-red-500/20">
            <span className="material-symbols-outlined text-6xl! text-white">
              close
            </span>
          </div>
        </div>

        <h2 className="text-[26px] font-bold tracking-tight text-center pb-2">
          SIM Swap Unsuccessful
        </h2>

        <p className="text-base text-[#4a5568] text-center mb-6 max-w-xs">
          We were unable to complete your SIM swap request at this time.
        </p>
      </div>

      {/* Error Details Card */}
      <div className="px-4 mb-6">
        <div className="bg-red-50 p-5 rounded-xl border border-red-200">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-600">
                Affected Number
              </span>
              <span className="text-sm font-bold">0712 345 678</span>
            </div>

            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-600">Reason</span>
              <span className="text-sm font-bold text-red-600 text-right">
                Identity verification failed
              </span>
            </div>

            <div className="mt-2 pt-2 border-t border-red-200">
              <p className="text-[11px] text-red-500 font-medium uppercase tracking-wider">
                Ref ID: SWP-874392 • 10:45 AM, Today
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="px-4 mb-8">
        <div className="bg-yellow-50 p-4 rounded-xl flex gap-3 items-center border border-yellow-200">
          <span className="material-symbols-outlined text-yellow-600">
            info
          </span>
          <p className="text-sm font-medium text-yellow-800 leading-snug">
            You can retry the process or contact 100 for assistance.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-auto px-4 pb-10 space-y-4">
        <Button href="/swap/step-1">Retry SIM Swap</Button>

        <Button
          variant="outline"
          href="tel:100"
          className="flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-xl mr-2">call</span>
          Contact 100
        </Button>

        <div className="flex justify-center">
          <button
            onClick={() => router.push("/")}
            className="text-sm font-semibold text-gray-500 hover:underline"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}
