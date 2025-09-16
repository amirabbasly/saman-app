"use client";
import { FaTrashAlt } from "react-icons/fa";

export default function CartPage() {
  const cartItems = [
    {
      id: 1,
      name: "خامه نیم چرب هراز ۲۰۰ میلی لیتری",
      img: "https://api.snapp.market/media/cache/product_variation_transparent_image/62f2131998f27.png",
      discount: "۲۵٪",
      oldPrice: "۵۵,۹۰۰",
      price: "۴۹,۹۵۰",
      quantity: 1,
    },
    {
      id: 2,
      name: "بسته ۴ عددی سوپر چیپس نمکی مزمز ۶۰ گرمی",
      img: "https://api.snapp.market/media/cache/product_variation_transparent_image/61825aac53941.png",
      discount: "۲۷٪",
      oldPrice: "۱۲۰,۰۰۰",
      price: "۸۷,۶۰۰",
      quantity: 1,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* هدر */}
      <header className="p-4 flex justify-between items-center border-b bg-white">
        <FaTrashAlt className="text-gray-600 text-lg" />
        <h1 className="font-bold text-lg">سبد خرید من (۲ کالا)</h1>
        <span className="text-white">.</span>
      </header>

      {/* پیام ارسال */}
      <div className="text-green-600 text-center text-sm py-2 bg-white">
        هزینه ارسال رایگان خواهد بود
      </div>

      {/* لیست محصولات */}
      <div className="divide-y bg-white mt-2">
        {cartItems.map((item) => (
          <div key={item.id} className="flex flex-row-reverse items-center p-4">
            {/* تصویر محصول */}
            <img
              src={item.img}
              alt={item.name}
              className="w-16 h-16 object-contain mr-4"
            />

            {/* اطلاعات محصول */}
            <div className="flex-1 text-right">
              <p className="text-sm font-medium">{item.name}</p>
              <div className="flex justify-end items-center gap-2 mt-1">
                <span className="line-through text-xs text-gray-400">
                  {item.oldPrice}
                </span>
                <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                  {item.discount}
                </span>
              </div>
              <p className="text-sm font-bold mt-1">{item.price} تومان</p>
            </div>

            {/* دکمه تعداد */}
            <div className="flex mt-24 items-center gap-2">
              <div className="flex items-center bg-blue-600 text-white rounded-lg overflow-hidden">
                <button className="px-2">+</button>
                <span className="px-3 bg-white text-blue-600 font-bold">
                  {item.quantity}
                </span>
                <button className="px-2">-</button>
              </div>
              <FaTrashAlt className="text-red-500 cursor-pointer text-sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
