"use client";
import OtpForm from "@/interface/components/molecules/OtpForm";

export default function VerifyBox() {
  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
        تایید کد
      </h1>
      <p className="text-gray-500 text-center mb-4">
        کد ۵ رقمی ارسال شده به شماره شما را وارد کنید
      </p>
      <OtpForm />
    </div>
  );
}
