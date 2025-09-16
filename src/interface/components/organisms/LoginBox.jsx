"use client";
import LoginForm from "@/interface/components/molecules/LoginForm";
import StorefrontIcon from "@mui/icons-material/Storefront";

export default function LoginBox() {
  return (
    <div
      dir="rtl"
      className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 flex flex-col items-center"
    >
      {/* لوگو + برند */}
      <div className="flex flex-col items-center mb-6">
        <div className="flex items-center gap-2 mb-2">
          <StorefrontIcon fontSize="large" className="text-blue-600" />
          <span className="text-2xl font-bold text-gray-800">
            فروشگاه سامان
          </span>
        </div>
        <p className="text-sm text-gray-500">ورود / ثبت‌نام</p>
      </div>

      {/* فرم */}
      <LoginForm />

      {/* متن حقوق */}
      <p className="mt-8 text-xs text-gray-500 text-center">
        تمامی حقوق این وبسایت متعلق به{" "}
        <span className="font-semibold">سامان‌اپ</span> می‌باشد
      </p>
    </div>
  );
}
