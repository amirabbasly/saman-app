"use client";
import {
  FaUser,
  FaChevronDown,
  FaSearch,
  FaShoppingCart,
} from "react-icons/fa";

export default function HomePage() {
  const products = [
    {
      id: 1,
      name: "سوپر چیپس نمکی مزمز",
      price: "۸۷,۴۰۰",
      discount: "۲۷٪",
      img: "https://api.snapp.market/media/cache/product_variation_transparent_image/61825aac53941.png",
    },
    {
      id: 2,
      name: "خامه نیم چرب هراز",
      price: "۸۷,۴۰۰",
      discount: "۲۵٪",
      img: "https://api.snapp.market/media/cache/product_variation_transparent_image/62f2131998f27.png",
    },
    {
      id: 3,
      name: "خامه نیم چرب هراز",
      price: "۸۷,۴۰۰",
      discount: "۲۵٪",
      img: "https://api.snapp.market/media/cache/product_variation_transparent_image/62f2131998f27.png",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* هدر */}
      <header className="flex items-center justify-between p-4 bg-white shadow">
        <FaUser className="text-xl" />
        <div className="flex items-center gap-1 text-sm">
          <span>کاربری</span>
          <FaChevronDown className="text-gray-500" />
        </div>
      </header>

      {/* انتخاب فروشگاه */}
      <section className="p-4 bg-white flex items-center justify-between border-b">
        <div>
          <h2 className="font-bold text-sm">سامان پخش ایرانیان</h2>
          <p className="text-xs text-gray-500 mt-1">
            ارسال رایگان برای سفارش اول
          </p>
        </div>
        <button className="px-3 py-1 border rounded-full text-xs text-blue-600">
          تخفیف ها %
        </button>
      </section>

      {/* جستجو */}
      <div className="p-4">
        <div className="flex items-center bg-gray-100 rounded px-3 py-2">
          <FaSearch className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="جست‌وجوی برند یا محصول"
            className="flex-1 bg-transparent outline-none text-sm"
          />
        </div>
      </div>

      {/* تخفیف ویژه */}
      <section className="p-4 text-right bg-[#1c368a]">
        <h3 className="font-bold mb-2 text-white">تخفیف ویژه</h3>
        <p className="text-xs text-amber-400 mb-3">
          ! تخفیف‌های امروز در سامان
        </p>

        {/* 🔥 اسلایدر راست به چپ */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar" dir="rtl">
          {products.map((p) => (
            <div
              key={p.id}
              className="min-w-[150px] bg-white rounded-lg shadow p-3 flex-shrink-0"
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-24 object-contain mb-2"
              />
              <p className="text-xs text-gray-700 line-clamp-2">{p.name}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-red-500 text-xs font-bold">
                  {p.discount}
                </span>
                <span className="text-sm font-bold">{p.price} تومان</span>
              </div>
              <button className="mt-2 w-full bg-blue-600 text-white text-xs py-1 rounded">
                افزودن +
              </button>
            </div>
          ))}
        </div>

        <button className="w-full mt-4 bg-[#112053] text-white py-2 rounded">
          مشاهده همه محصولات
        </button>
      </section>

      {/* دسته‌بندی‌ها */}
      <section className="p-4">
        <h3 className="font-bold mb-4 text-right">دسته بندی ها</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
              <img
                src="https://api.snapp.market/uploads/images/mobile-sliders/68c517ec01e06.png"
                alt="دستمال و شوینده"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs mt-2">دستمال و شوینده</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
              <img
                src="https://api.snapp.market/uploads/images/mobile-sliders/67ea7e51d7f93.png"
                alt="لبنیات"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs mt-2">لبنیات</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
              <img
                src="https://api.snapp.market/uploads/images/mobile-sliders/6863f0773cef9.png"
                alt="خواربار و نان"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs mt-2">خواربار و نان</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
              <img
                src="https://api.snapp.market/uploads/images/mobile-sliders/68c517ca38409.png"
                alt="آرایشی و بهداشتی"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs mt-2">آرایشی و بهداشتی</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
              <img
                src="https://api.snapp.market/uploads/images/mobile-sliders/68bbd834d9a2d.png"
                alt="تنقلات"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs mt-2">تنقلات</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
              <img
                src="https://api.snapp.market/uploads/images/mobile-sliders/689f98a9008ec.png"
                alt="نوشیدنی"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs mt-2">نوشیدنی</span>
          </div>
        </div>
      </section>
    </div>
  );
}
