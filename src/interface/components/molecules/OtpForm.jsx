"use client";
import { useState } from "react";
import OtpInputBox from "@/interface/components/atoms/OtpInputBox";
import ButtonPrimary from "@/interface/components/atoms/ButtonPrimary";

export default function OtpForm() {
  const [otp, setOtp] = useState(["", "", "", "", ""]);

  const handleChange = (e, index) => {
    const newOtp = [...otp];
    newOtp[index] = e.target.value;
    setOtp(newOtp);
  };

  const handleSubmit = () => {
    console.log("کد تایید وارد شده:", otp.join(""));
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-3 mb-6">
        {otp.map((digit, index) => (
          <OtpInputBox
            key={index}
            value={digit}
            id={`otp-${index}`}
            onChange={(e) => handleChange(e, index)}
          />
        ))}
      </div>
      <ButtonPrimary onClick={handleSubmit}>تایید کد</ButtonPrimary>
    </div>
  );
}
