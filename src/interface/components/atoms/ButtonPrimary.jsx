"use client";
import Button from "@mui/material/Button";

export default function ButtonPrimary({ children, onClick }) {
  return (
    <Button
      fullWidth
      variant="contained"
      color="primary"
      onClick={onClick}
      className="py-3 font-bold rounded-xl"
    >
      {children}
    </Button>
  );
}
