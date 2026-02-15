import Header from "../layout/Header";
import StepIndicator from "./StepIndicator";
import Button from "../ui/Button";
import BiometricVisual from "./BiometricVisual";
import InstructionItem from "./InstructionItem";

export default function VerificationScreen() {
  return (
    <div className="relative flex min-h-screen w-full flex-col mx-auto bg-background-light font-display text-[#0d1b12] antialiased">

      <Header title="Verification" showBack />
      <StepIndicator total={6} current={3} />

      <h3 className="tracking-light text-[22px] font-bold leading-tight px-4 text-center pb-6 pt-2">
        Verify Your Identity
      </h3>

      <BiometricVisual />

      <div className="flex flex-col gap-3 px-4 mb-8">
        <InstructionItem
          icon="light_mode"
          text="Find good lighting"
        />
        <InstructionItem
          icon="eyeglasses"
          text="Remove glasses and hats"
        />
        <InstructionItem
          icon="center_focus_strong"
          text="Keep your face centered"
        />
      </div>

      <div className="mx-4 mb-8 p-4 bg-[#E8F5E9] rounded-lg flex items-start gap-3 border border-primary/20">
        <span className="material-symbols-outlined text-primary mt-0.5">
          verified_user
        </span>
        <p className="text-[#0d1b12] text-sm leading-snug">
          Your biometric data is never stored - only a secure proof is used
          for identity verification.
        </p>
      </div>

      <div className="mt-auto px-4 pb-8 flex flex-col items-center gap-3">
        <Button>
          Start Face Scan
        </Button>

        <p className="text-gray-500 text-xs">
          This will take about 10 seconds
        </p>
      </div>
    </div>
  );
}
