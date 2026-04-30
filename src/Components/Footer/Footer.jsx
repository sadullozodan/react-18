import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../../../node_modules/react-i18next"; // Ислоҳ шуд: бе роҳи node_modules

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-[#1A1D21] text-white py-12 px-6 md:px-20 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white font-bold text-xl w-10 h-10 flex items-center justify-center">П</div>
            <span className="font-bold text-xl tracking-widest uppercase">Поставщик</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{t("text")}</p>
          <div className="space-y-2">
            <p className="text-2xl font-bold text-white">8-800-550-01-09</p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">postav.irk@mail.ru</p>
          </div>
        </div>
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">{t("text2")}</h3>
          <ul className="space-y-4 text-gray-400">
            <li>
              <Link to="/pay" className="hover:text-white transition">{t("text3")}</Link>
            </li>
            <li>
              <li>
        <Link to="/Dostavka" className="hover:text-white transition font-medium">
       {t("text4")} 
       </Link>
         </li>
            </li>
            <li>
              <Link to="/policy" className="hover:text-white transition text-xs block">{t("text5")}</Link>
            </li>
            <li>
              <Link to="/agreement" className="hover:text-white transition text-xs block">{t("text6")}</Link>
            </li>
          </ul>
        </div>
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">{t("text7")}</h3>
          <div className="space-y-4 text-gray-400 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-blue-500">📍</span>
              <p>{t("text8")}</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-500">🕒</span>
              <p>{t("text10")}</p>
            </div>
            <p className="text-blue-500 font-bold border-b border-blue-500 inline-block cursor-pointer">{t("text9")}</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800">
        <p className="text-gray-500 text-sm">{t("text1")}</p>
      </div>
    </footer>
  );
};

