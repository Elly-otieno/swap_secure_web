"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import StepIndicator from "./StepIndicator";
import StepHeader from "./StepHeader";
import PhoneInput from "./PhoneInput";
import Button from "../ui/Button";
import { formatKenyanPhone, isValidKenyanPhone } from "../../utils/formatPhone";

export default function StepOneForm() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  // auto clear toast after 3s
  useEffect(() => {
    if (error) {
      const timeout = setTimeout(() => setError(""), 3000);
      return () => clearTimeout(timeout);
    }
  }, [error]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const formatted = formatKenyanPhone(e.target.value);
    setPhone(formatted);

    const digits = formatted.replace(/\D/g, "");
    if (digits.length > 0 && !isValidKenyanPhone(digits)) {
      setError("Phone number must start with 07 or 01");
    } else {
      setError("");
    }
  }

  async function handleVerify() {
    const digits = phone.replace(/\D/g, "");

    if (!isValidKenyanPhone(digits)) {
      setError("Enter a valid Kenyan phone number");
      return;
    }

    setLoading(true);
    setError("");

    try {
      //   const res = await fetch("/api/users/by-phone", {
      //     method: "POST",
      //     headers: {
      //       "Content-Type": "application/json",
      //     },
      //     body: JSON.stringify({ phone: digits }),
      //   });

      //   if (!res.ok) {
      //     throw new Error("User not found");
      //   }

      //   const data = await res.json();

      //   console.log("User:", data);

      // Move to next step here
      router.push("/swap/personal-details");
    } catch (err: any) {
      setError(err.message || "Failed to verify number");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <StepIndicator total={6} current={1} />

      <div className="flex-1 flex flex-col items-center px-6">
        <div className="mt-4 mb-4 flex items-center justify-center size-16 rounded-full border-2 border-primary text-primary">
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "32px" }}
          >
            smartphone
          </span>
        </div>

        <StepHeader
          step={1}
          total={6}
          title="Which number do you want to swap?"
        />

        <PhoneInput value={phone} onChange={handleChange} />
      </div>

      {/* {error && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in">
          {error}
        </div>
      )} */}

      <div className="p-6 mt-auto">
        <Button
          disabled={!isValidKenyanPhone(phone)}
          onClick={async () => {
            await handleVerify();
          }}
        >
          Verify Number
        </Button>
      </div>
    </>
  );
}
