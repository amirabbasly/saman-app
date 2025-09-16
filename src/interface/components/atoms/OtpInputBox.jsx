"use client";
import { useRef } from "react";

export default function OtpInputBox({ value, onChange, id }) {
  const ref = useRef();

  return (
    <input
      ref={ref}
      id={id}
      maxLength="1"
      value={value}
      onChange={(e) => {
        onChange(e);
        if (e.target.value && ref.current.nextSibling) {
          ref.current.nextSibling.focus();
        }
      }}
      className="w-14 h-14 border-2 border-gray-300 rounded-xl text-center text-xl font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition"
    />
  );
}
