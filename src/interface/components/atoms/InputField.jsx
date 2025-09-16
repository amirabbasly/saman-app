"use client";
import TextField from "@mui/material/TextField";

export default function InputField({ label, value, onChange, type = "text" }) {
  return (
    <TextField
      fullWidth
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      className="mb-4 bg-white rounded"
    />
  );
}
