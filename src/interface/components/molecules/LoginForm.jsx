"use client";
import { useState } from "react";
import InputField from "@/interface/components/atoms/InputField";
import ButtonPrimary from "@/interface/components/atoms/ButtonPrimary";
import { useRouter } from "next/navigation";
import SmartphoneIcon from "@mui/icons-material/Smartphone";

export default function LoginForm() {
  const [mobile, setMobile] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    console.log("شماره وارد شده:", mobile);
    router.push("/verify");
  };

  return (
    <div dir="rtl" className="w-full space-y-6">
      {/* لیبل + آیکون */}
      <div className="flex items-center gap-2">
        <SmartphoneIcon className="text-gray-600" />
        <label className="text-gray-700 font-medium">شماره موبایل</label>
      </div>

      {/* فیلد موبایل */}
      <InputField
        label=""
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        type="tel"
      />

      {/* دکمه */}
      <ButtonPrimary onClick={handleSubmit}>ارسال کد تایید</ButtonPrimary>
    </div>
  );
}
