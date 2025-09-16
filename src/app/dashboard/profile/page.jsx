"use client";
import { FaWallet, FaCalendarAlt, FaUser, FaSignOutAlt } from "react-icons/fa";
import { MdInstallMobile } from "react-icons/md";
import logo from "../../../interface/assets/bg.png";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* هدر */}
      <div className="bg-[#222c65] py-10 flex justify-center">
        <img src={logo.src} alt="لوگو" className="min-w-28 h-28" />
      </div>

      {/* لیست منوها */}
      <div className="bg-white mt-2 divide-y">
        <div className="flex items-center justify-end p-4 hover:bg-gray-50 cursor-pointer gap-2">
          <span className="text-sm font-medium">کیف پول من</span>
          <FaWallet className="text-gray-600 text-lg" />
        </div>

        <div className="flex items-center justify-end p-4 hover:bg-gray-50 cursor-pointer gap-2">
          <span className="text-sm font-medium">آرشیو سفارشات</span>
          <FaCalendarAlt className="text-gray-600 text-lg" />
        </div>

        <div className="flex items-center justify-end p-4 hover:bg-gray-50 cursor-pointer gap-2">
          <span className="text-sm font-medium">آموزش نصب اپلیکیشن</span>
          <MdInstallMobile className="text-gray-600 text-lg" />
        </div>

        <div className="flex items-center justify-end p-4 hover:bg-gray-50 cursor-pointer gap-2">
          <span className="text-sm font-medium">پروفایل من</span>
          <FaUser className="text-gray-600 text-lg" />
        </div>

        <div className="flex items-center justify-end p-4 hover:bg-gray-50 cursor-pointer gap-2 text-red-600">
          <span className="text-sm font-medium">خروج از حساب کاربری</span>
          <FaSignOutAlt className="text-red-600 text-lg" />
        </div>
      </div>
    </div>
  );
}
