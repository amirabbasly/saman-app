"use client";
import React, { useState, useEffect, useRef } from "react";
import { Button, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import logo from "../../../../public/icon-192x192.png";

const VerifyTem = () => {
  const [otp, setOtp] = useState(Array(5).fill(""));
  const [error, setError] = useState(false);
  const [timer, setTimer] = useState(60);
  const inputsRef = useRef([]);
  const router = useRouter();

  // شمارش معکوس
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // رفتن به input بعدی
      if (value && index < otp.length - 1) {
        inputsRef.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < otp.length) {
      setError(true);
    } else {
      setError(false);
      sessionStorage.setItem("verifyCode", code); // 🔥 ذخیره کد
      router.push("/dashboard/home"); // 🔥 هدایت به مسیر جدید
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white px-4">
      <div className="w-full max-w-md p-6 border rounded-lg shadow-lg text-center">
        {/* لوگو */}
        <div className="flex justify-center mb-6">
          <img src={logo.src} alt="Logo" className="h-16" />
        </div>

        {/* عنوان */}
        <h1 className="text-lg font-bold mb-2">کد تایید را وارد کنید</h1>
        <p className="text-gray-600 mb-4 text-sm">
          کد تایید برای شماره <span className="font-bold">0939***7891</span>{" "}
          پیامک شد
        </p>

        {/* فرم */}
        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-2 mb-4 flex-wrap">
            {otp.map((digit, index) => (
              <TextField
                key={index}
                inputRef={(el) => (inputsRef.current[index] = el)}
                value={digit}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                error={error && otp.join("").length < otp.length}
                inputProps={{
                  maxLength: 1,
                  style: {
                    textAlign: "center",
                    fontSize: "1.2rem",
                  },
                }}
                className="w-12 h-12 sm:w-10 sm:h-10" // 🔥 ریسپانسیو
              />
            ))}
          </div>

          {error && (
            <p className="text-red-500 text-xs mb-2 mt-6">
              کد تایید نمی‌تواند خالی باشد
            </p>
          )}

          <p className="text-xs text-gray-500 mb-4 py-2 mt-6">
            {timer > 0 ? (
              <>۰:{timer < 10 ? `0${timer}` : timer} مانده تا دریافت مجدد کد</>
            ) : (
              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => setTimer(60)} // 🔄 ریست تایمر
              >
                ارسال مجدد کد
              </span>
            )}
          </p>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              textTransform: "none",
              fontFamily: "Vazir, sans-serif",
              fontWeight: "bold",
              fontSize: ".9rem",
            }}
            className="py-3 text-lg font-bold rounded-lg shadow-md transition duration-300 
              bg-red-600 hover:bg-red-700 active:bg-red-800 focus:ring-2 
              focus:ring-red-300"
          >
            تایید
          </Button>
        </form>
      </div>
    </div>
  );
};

export default VerifyTem;
