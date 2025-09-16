"use client";
import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import Link from "next/link";
import logo from "../../../../public/icon-192x192.png"; // لوگوی پروژه

const LoginTem = () => {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const handleSave = (e) => {
    if (!value.trim()) {
      e.preventDefault(); // جلوی رفتن به روت جدید رو می‌گیره
      setError(true);
    } else {
      setError(false);
      sessionStorage.setItem("userInput", value); // ذخیره اطلاعات
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-6 border rounded-lg shadow-lg text-center">
        {/* لوگو */}
        <div className="flex justify-center mb-6">
          <img src={logo.src} alt="Logo" className="h-16" />
        </div>

        {/* عنوان */}
        <h1 className="text-xl font-bold mb-1">ورود | ثبت‌نام</h1>
        <p className="text-gray-600 mb-4 text-sm">
          لطفا شماره موبایل یا ایمیل خود را وارد کنید
        </p>

        {/* ورودی */}
        <div className="mb-4">
          <TextField
            variant="outlined"
            fullWidth
            value={value}
            onChange={(e) => setValue(e.target.value)}
            error={error}
            helperText={error ? "لطفا این قسمت را خالی نگذارید" : ""}
          />
        </div>

        {/* دکمه ورود با Link */}
        <Link href="/verify" onClick={handleSave} passHref>
          <Button
            variant="contained"
            fullWidth
            sx={{
              textTransform: "none",
              fontFamily: "Vazir, sans-serif",
              fontWeight: "bold",
              fontSize: ".9rem",
            }}
            className="py-3 mt-4 text-lg font-bold rounded-lg shadow-md transition duration-300 
              bg-red-600 hover:bg-red-700 active:bg-red-800 focus:ring-2 
              focus:ring-red-300"
          >
            ورود
          </Button>
        </Link>

        {/* متن پایین */}
        <p className="mt-6 text-xs text-gray-500 leading-6">
          ورود شما به معنای پذیرش{" "}
          <span className="text-blue-600 cursor-pointer">شرایط دیجی‌کالا</span>{" "}
          و{" "}
          <span className="text-blue-600 cursor-pointer">
            قوانین حریم‌خصوصی
          </span>{" "}
          است
        </p>
      </div>
    </div>
  );
};

export default LoginTem;
