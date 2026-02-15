"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "../layout/Header";
import StepIndicator from "./StepIndicator";
import DetailInput from "./DetailInput";
import Button from "../ui/Button";
import { verifyUserData } from "@/app/utils/userInput";

export default function PersonalDetailsForm() {
  const [fullName, setFullName] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [yob, setYob] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ fullName: "", idNumber: "", yob: "" });

  const isFormInvalid = !fullName.trim() || !idNumber.trim() || !yob.trim();

  const router = useRouter();

  const validateForm = () => {
    const newErrors = { fullName: "", idNumber: "", yob: "" };
    const currentYear = new Date().getFullYear();

    //Full Name Validation
    if (!fullName.trim()) {
      newErrors.fullName = "Name is required";
    } else if (/\d/.test(fullName)) {
      newErrors.fullName = "Names should not contain numbers";
    } else if (fullName.trim().split(/\s+/).length < 2) {
      newErrors.fullName = "Please provide at least two names";
    }

    //ID Number Validation
    if (!idNumber.trim()) {
      newErrors.idNumber = "ID number is required";
    } else if (idNumber.length < 6 || idNumber.length > 9) {
      newErrors.idNumber = "Please enter a valid ID number (6-9 digits)";
    }

    //Year of Birth Validation
    const yobNum = parseInt(yob);
    if (!yob) {
      newErrors.yob = "Year of Birth is required";
    } else if (!/^\d{4}$/.test(yob)) {
      newErrors.yob = "Enter a valid 4-digit year";
    } else if (yobNum > currentYear - 18) {
      newErrors.yob = "You must be at least 18 years old";
    } else if (yobNum < 1920) {
      newErrors.yob = "Please enter a valid year";
    }

    setErrors(newErrors);

    // Return true if all error strings are empty
    return Object.values(newErrors).every((err) => err === "");
  };

  const hasErrors = Object.values(errors).some(msg => msg !== "");

  const isButtonDisabled = isFormInvalid || hasErrors || loading;

  const handleVerification = async () => {
    if (isFormInvalid) return;
    setLoading(true);

    try {
      // Simulate API call to get user details based on the phone number
      // const response = await fetch(`/api/user-check?phone=${phoneNumber}`);
      // const backendData = await response.json();

      // 1. HARDCODED BACKEND DATA
      // This mimics what Safaricom's database would return for phone number
      const backendData = {
        fullName: "John Manyara Doe",
        idNumber: "12345678",
        yob: "1990",
      };

      const isMatch = verifyUserData({ fullName, idNumber, yob }, backendData);

      if (isMatch) {
        router.push("/swap/id-scan");
      } else {
        router.push("/swap/confirmation/fail");
      }
    } catch (error) {
      console.error("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = async () => {
  const isValid = validateForm();
  
  if (isValid) {
    await handleVerification();
  } else {
    console.log("Validation failed");
  }
};

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col mx-auto bg-background-light overflow-x-hidden font-display text-[#0d1c14]">
      <Header title="Personal Details" showBack />
      <StepIndicator total={6} current={2} />

      <h3 className="tracking-tight text-[20px] text-center lg:text-left font-bold leading-tight px-4 pb-4 pt-4">
        Enter Your Details
      </h3>

      <div className="mx-4 bg-[#F5F5F5] rounded-xl overflow-hidden border border-gray-100 mb-6">
        <DetailInput
          icon="person"
          label="Full Name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors({ ...errors, fullName: "" });
          }}
          placeholder="John Doe Mwangi"
          error={errors.fullName}
        />

        <DetailInput
          icon="badge"
          label="ID Number"
          value={idNumber}
          onChange={(e) => {
            setIdNumber(e.target.value);
            if (errors.idNumber) setErrors({ ...errors, idNumber: "" });
          }}
          placeholder="12345678"
          error={errors.idNumber}
        />

        <DetailInput
          icon="calendar_today"
          label="Year of Birth"
          value={yob}
          onChange={(e) => {
            setYob(e.target.value);
            if (errors.yob) setErrors({ ...errors, yob: "" });
          }}
          placeholder="1985"
          type="number"
          error={errors.yob}
        />
      </div>

      {/* Backup Phone */}
      <div className="px-4 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Backup Phone Number (Optional)
        </label>

        <input
          type="tel"
          placeholder="0712345678"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
          }}
          className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-[#0d1c14]"
        />
      </div>

      <div className="mx-4 p-4 rounded-lg bg-[#E3F2FD] border border-[#2196F3]/30 flex gap-3 mb-auto">
        <span className="material-symbols-outlined text-[#2196F3]">info</span>
        <p className="text-[#1565C0] text-sm font-medium leading-tight">
          We'll use these details to verify your identity
        </p>
      </div>

      <div className="p-4 flex flex-col gap-4 mt-8">
        <Button
          disabled={isButtonDisabled}
          onClick={handleContinue}
        >
          {loading ? "Verifying..." : "Continue to Verification"}
        </Button>

        <button className="flex items-center justify-center gap-1 text-primary font-semibold text-sm">
          I need help
          <span className="material-symbols-outlined text-sm">
            chevron_right
          </span>
        </button>
      </div>

      <div className="h-6"></div>
    </div>
  );
}
