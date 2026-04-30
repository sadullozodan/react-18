import React from 'react';
import img from "../../../assets/Image/3.png"
import { FaChevronLeft, FaChevronRight, FaShoppingCart, FaPlus, FaMinus } from 'react-icons/fa';

export default function Cards4 () {
  const products = [
    {
      id: 1,
      title: "Пеноплэкс Комфорт 1185х585х20мм",
      desc: "20 плит, 13.86м2, 0.278м3",
      price: "2 491",
      image: img,
      isHit: true
    },
    {
      id: 1,
      title: "Пеноплэкс Комфорт 1185х585х20мм",
      desc: "20 плит, 13.86м2, 0.278м3",
      price: "2 491",
      image: img,
      isHit: true
    },
    {
      id: 1,
      title: "Пеноплэкс Комфорт 1185х585х20мм",
      desc: "20 плит, 13.86м2, 0.278м3",
      price: "2 491",
      image: img,
      isHit: true
    },
    {
      id: 1,
      title: "Пеноплэкс Комфорт 1185х585х20мм",
      desc: "20 плит, 13.86м2, 0.278м3",
      price: "2 491",
      image: img,
      isHit: true
    },
  ];

  return (
    <div className="bg-white py-12 px-4 select-none">
      <div className="max-w-7xl mx-auto relative flex items-center">
        
        
        <button className="absolute -left-4 z-10 p-2 bg-white border border-gray-200 rounded-sm shadow-sm hover:bg-gray-50 transition text-gray-400">
          <FaChevronLeft size={20} />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-gray-100 rounded-sm p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col relative">
              
              {product.isHit && (
                <div className="absolute top-2 left-2 z-10 bg-[#ff3b6b] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase">
                  Это хит
                </div>
              )}

              <div className="h-48 mb-4 overflow-hidden flex items-center justify-center">
                <img src={product.image} alt={product.title} className="max-w-full h-auto object-contain" />
              </div>

         
              <div className="flex justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div key={dot} className={`h-1 w-6 rounded-full ${dot === 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                ))}
              </div>

              <div className="text-center flex-grow">
                <h3 className="text-[13px] font-medium text-gray-800 mb-1 leading-snug">
                  {product.title}
                </h3>
                <p className="text-[11px] text-gray-400 mb-4">{product.desc}</p>
              </div>

              <div className="text-center mb-4">
                <span className="text-xl font-bold text-[#1d71f2]">
                  {product.price} ₽/шт.
                </span>
              </div>

             
              <div className="flex items-center gap-2">
                <div className="flex items-center border border-gray-200 rounded-sm overflow-hidden flex-1">
                  <button className="p-2.5 text-gray-400 hover:bg-gray-50 transition">
                    <FaMinus size={12} />
                  </button>
                  <input 
                    type="text" 
                    defaultValue="1" 
                    className="w-full text-center text-sm border-x border-gray-200 py-1 outline-none font-medium" 
                  />
                  <button className="p-2.5 text-gray-400 hover:bg-gray-50 transition">
                    <FaPlus size={12} />
                  </button>
                </div>
                
                <button className="p-2.5 bg-[#1d71f2] hover:bg-[#165ecf] rounded-sm text-white transition shadow-sm">
                  <FaShoppingCart size={18} />
                </button>
              </div>

            </div>
          ))}
        </div>

        <button className="absolute -right-4 z-10 p-2 bg-white border border-gray-200 rounded-sm shadow-sm hover:bg-gray-50 transition text-gray-400">
          <FaChevronRight size={20} />
        </button>

      </div>
    </div>
  );
};

