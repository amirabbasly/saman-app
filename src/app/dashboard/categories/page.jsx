import { FaArrowRight } from "react-icons/fa";

export default function CategoriesPage() {
  return (
    <section className="p-4">
      <div className="flex items-center justify-end border-b border-gray-300 pb-3.5 mb-4">
        <h3 className="font-bold mr-2">دسته بندی ها</h3>
        <FaArrowRight className="text-gray-600" />
      </div>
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

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
            <img
              src="https://api.snapp.market/media/cache/menu-category_image/uploads/images/vendors/users/app/669b6523e6c45.jpg"
              alt="طلا"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs mt-2">طلا</span>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
            <img
              src="https://api.snapp.market/media/cache/menu-category_image/uploads/images/vendors/users/app/66cdf5d4b243f.png"
              alt="مد و پوشاک"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs mt-2">مد و پوشاک"</span>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
            <img
              src="https://api.snapp.market/media/cache/menu-category_image/uploads/images/vendors/users/app/66cdf57671cb4.png"
              alt="صبحانه"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs mt-2">صبحانه</span>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
            <img
              src="https://api.snapp.market/media/cache/menu-category_image/uploads/images/vendors/users/app/66cdf5edd1da3.png"
              alt="میوه و سبزیجات تازه"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs mt-2">میوه و سبزیجات تازه</span>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
            <img
              src="https://api.snapp.market/media/cache/menu-category_image/uploads/images/vendors/users/app/66cdf67a4e082.png"
              alt="خشکبار، دسر و شیرینی"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs mt-2">خشکبار، دسر و شیرینی</span>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-lg overflow-hidden shadow">
            <img
              src="https://api.snapp.market/media/cache/menu-category_image/uploads/images/vendors/users/app/66d417a275d71.png"
              alt="کنسرو و غذای آماده"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs mt-2">کنسرو و غذای آماده</span>
        </div>
      </div>
    </section>
  );
}
