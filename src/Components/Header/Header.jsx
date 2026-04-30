import { useTranslation } from "../../../node_modules/react-i18next";

import { useNavigate } from "react-router-dom";
import Navlists from "../Navlists/Navlists";
import fofto from "../../assets/Image/Group 42 (1).png";

export function Header() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  

  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
  }

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF] shadow-sm border-b border-gray-100">
 <div className="flex justify-between items-center sticky top-0 z-50 bg-white px-5 md:px-5 py-3">
    <div className="flex items-center gap-20">
        <img src={fofto} alt="logo" className="h-10" />
        <h1 className="hidden lg:block w-[300px]">{t('text')}</h1>
    </div>
    
    <div className="flex items-center gap-4 md:gap-10">
   <Navlists />
</div>
        <div className="flex items-center shrink-0">
          <select
            className="w-[90px] md:w-[110px] h-10 rounded-2xl border border-[#C7C7C7] text-[#707070] px-2 md:px-3 text-sm focus:outline-none"
            value={i18n.language}
            onChange={(e) => TranslateClick(e.target.value)}
          >
            <option className="text-black" value="ru">Русский</option>
            <option className="text-black" value="en">English</option>
          </select>
        </div>
</div>
      <div className="md:hidden border-t border-gray-50 flex justify-center py-2">
         <Navlists />
      </div>
    </header>
  );
}





