"use client";

import Header from "../components/layout/Header";
import FeatureCard from "../components/cards/FeatureCard";
import Button from "../components/ui/Button";
import BiometricFrame from "../components/swap/BiometricFrame";

export default function SimSwap() {
  return (
    <>
      <Header title="SIM Swap" showBack />

      <main className="flex-1 px-6 py-6 space-y-6">
        <BiometricFrame item="face" />
        <div className="text-center">
          <h3 className="text-2xl font-bold">Swap Your SIM in 4 Minutes</h3>
          <p className="text-gray-500 mt-2">
            Fast, secure and no retail shop visit required
          </p>
        </div>

        <div className="space-y-3">
          <FeatureCard
            icon="check_circle"
            title="No care desk? No problem"
            subtitle="Verification happens in-app"
          />
          <FeatureCard
            icon="schedule"
            title="4-minute process"
            subtitle="Quick and automated steps"
          />
          <FeatureCard
            icon="shield"
            title="Blockchain secured"
            subtitle="Highest level of data protection"
          />
        </div>

        <div className="pt-6">
          <Button href="/swap/step-1">
            Start SIM Swap
          </Button>
        </div>
      </main>
    </>
  );
}
