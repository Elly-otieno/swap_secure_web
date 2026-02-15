"use client";

import Header from "@/app/components/layout/Header";
import StepIndicator from "@/app/components/swap/StepIndicator";
import Button from "@/app/components/ui/Button";

export default function SimSwapSuccessPage() {

  return (
    <div className="flex min-h-screen flex-col bg-background-light font-display text-[#131b0d]">
      <Header title="SIM Swap Complete!" showBack />
      <StepIndicator total={6} current={6} />

      <div className="flex flex-col items-center px-4 pt-8">
        <div className="relative mb-6">

          <div className="absolute inset-0 -m-4 opacity-20 bg-[radial-gradient(circle,#66d411_10%,transparent_10%)] bg-size-[20px_20px]"></div>

          <div className="relative flex h-35 w-35 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-6xl! text-white">
              check
            </span>
          </div>
        </div>

        <h2 className="text-[26px] font-bold tracking-tight text-center pb-2">
          SIM Swap Complete!
        </h2>
        <p className="text-base text-[#4a5568] text-center mb-6">
          Your new SIM is now active
        </p>
      </div>

      {/* Summary Card */}
      <div className="px-4 mb-4">
        <div className="bg-[#E8F5E9] p-5 rounded-lg border border-primary/10">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">
                Previous SIM
              </span>
              <span className="text-sm font-bold text-gray-500 line-through">
                89254 XXXXX XXXXX 12345
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">New SIM</span>
              <span className="text-sm font-bold text-primary">
                89254 XXXXX XXXXX 78912
              </span>
            </div>
            <div className="mt-2 pt-2 border-t border-primary/20">
              <p className="text-[11px] text-[#6e9a4c] font-medium uppercase tracking-wider">
                Completed at 10:45 AM, Today
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Warning Box */}
      <div className="px-4 mb-8">
        <div className="bg-[#FFF3CD] p-4 rounded-lg flex gap-3 items-start border border-yellow-200 dark:border-yellow-900/30">
          <span className="material-symbols-outlined text-yellow-700">
            warning
          </span>
          <p className="text-sm font-bold text-[#856404] leading-snug">
            Your M-PESA will be suspended for 24 hours as a security measure.
          </p>
        </div>
      </div>

      {/* What's Next Section */}
      <div className="px-4 mb-8">
        <h3 className="text-lg font-bold text-[#131b0d]  mb-4">What's Next?</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col items-center bg-white border border-gray-100 p-4 rounded-lg shadow-sm">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-primary">
                sim_card
              </span>
            </div>
            <p className="text-sm font-bold text-center text-[#131b0d] ">
              SWAP New SIM
            </p>
          </div>

          <div className="flex flex-col items-center bg-white border border-gray-100 p-4 rounded-lg shadow-sm">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-primary">
                account_balance_wallet
              </span>
            </div>
            <p className="text-sm font-bold text-center text-[#131b0d] ">
              Reactivate M-PESA
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-auto px-4 pb-10 space-y-4">
        <Button href="/">Done</Button>

        <div className="flex justify-center">
          <a
            className="flex items-center gap-2 text-primary font-semibold text-sm hover:underline"
            href="#"
          >
            <span className="material-symbols-outlined text-base">
              download
            </span>
            Download swap receipt
          </a>
        </div>
      </div>
    </div>
  );
}
