import React from 'react';
import { useTranslation } from '../../../../node_modules/react-i18next'; // Ислоҳи асосӣ
import { Link } from 'react-router-dom';

const DeliveryPricing = () => {
  const { t } = useTranslation();

  // Массиви маълумотҳо бо истифода аз i18n
  const prices = [
    { name: t("name1"), price: t("price1") },
    { name: t("name2"), price: t("price2") },
    { name: t("name3"), price: t("price3") },
    { name: t("name4"), price: t("price4") },
    { name: t("name5"), price: t("price5") },
    { name: t("name6"), price: t("price6") },
    { name: t("name7"), price: t("price7") },
    { name: t("name8"), price: t("price8") },
    { name: t("name9"), price: t("price9") },
    { name: t("name10"), price: t("price10") },
    { name: t("name11"), price: t("price11") },
    { name: t("name12"), price: t("price12") },
    { name: t("name13"), price: t("price13") },
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-[#333]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10">
        
        {/* Breadcrumbs - Навигатсияи болоӣ */}
        <nav className="flex items-center gap-2 text-xs md:text-sm text-gray-400 mb-6 md:mb-10">
          <Link to="/" className="hover:text-blue-600 transition-colors">Главная</Link>
          <span className="select-none">•</span>
          <span className="text-gray-500 font-medium italic">Доставка</span>
        </nav>

        {/* Сарлавҳа ва интихоби хизматрасонӣ */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 md:mb-12 gap-6">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
            {t("delivery_title") || "Стоимость услуг"}
          </h1>
          
          <div className="flex w-full md:w-auto bg-gray-50 border border-gray-200 rounded-lg p-1">
            <button className="flex-1 md:px-8 py-2.5 text-xs md:text-sm font-medium text-gray-500 hover:text-gray-800 transition-all">
              Правила доставки
            </button>
            <button className="flex-1 md:px-8 py-2.5 text-xs md:text-sm font-bold text-blue-600 bg-white shadow-sm rounded-md border border-gray-100">
              Стоимость услуг
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Қисми рӯйхати нархҳо (8 сутун) */}
          <div className="lg:col-span-8 space-y-6">
            <h3 className="font-bold text-base md:text-lg text-gray-800 border-l-4 border-blue-500 pl-4">
              {t("text20") || "Стоимость доставки по г. Иркутску, в г. Ангарск, в г. Шелехов."}
            </h3>
            
            <div className="space-y-5 md:space-y-4">
              {prices.map((item, index) => (
                <div key={index} className="flex items-end gap-3 group">
                  {/* Номи хизматрасонӣ */}
                  <span className="text-xs md:text-[15px] text-gray-600 leading-snug max-w-[65%] md:max-w-[75%]">
                    {item.name}
                  </span>
                  
                  {/* Хатти нуқта-нуқта (динамикӣ) */}
                  <div className="flex-grow border-b-2 border-dotted border-gray-200 mb-1.5 opacity-60"></div>
                  
                  {/* Нарх */}
                  <span className="text-sm md:text-base font-bold text-gray-900 whitespace-nowrap bg-white pl-1">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Логотипи замина (4 сутун) - танҳо дар десктоп */}
          <div className="hidden lg:col-span-4 lg:flex justify-end items-center opacity-[0.04] pointer-events-none sticky top-32">
            <svg width="300" height="300" viewBox="0 0 100 100" fill="currentColor">
               <path d="M10 30 L50 10 L90 30 L90 70 L50 90 L10 70 Z M50 25 L25 38 L25 62 L50 75 L75 62 L75 38 Z" />
            </svg>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DeliveryPricing;