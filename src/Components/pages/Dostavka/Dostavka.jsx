import React from 'react';
import { useTranslation } from '../../../../node_modules/react-i18next'; // Ислоҳ шуд: бе роҳи node_modules
import { Link } from 'react-router-dom';

const Dostavka = () => {
   const { t } = useTranslation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans text-[#333] pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-16 py-6 md:py-10">
        
       
        <nav className="flex items-center gap-2 text-xs md:text-sm text-gray-400 mb-12">
          <Link to="/" className="hover:text-blue-500 transition">{t("text21")}</Link>
          <span className="text-blue-500">•</span>
          <span className="text-gray-500">{t("text21")}</span>
        </nav>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">{t("text4")}</h1>
    
          <div className="flex gap-4">
            <button className="border border-blue-500 text-blue-500 px-6 py-2 rounded-sm text-sm font-medium hover:bg-blue-50 transition">
             {t("text22")}
            </button>
            <button className="border border-gray-200 text-gray-400 px-6 py-2 rounded-sm text-sm font-medium hover:bg-gray-50 transition">
              {t("text25")}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-10">
            <section>
              <h2 className="text-xl font-bold mb-6">{t("text22")}</h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                 {t("text23")}
                </p>
                <p>
                  {t("text24")}
                </p>
                <p>
                  {t("text26")}
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-6">{t("text26")}</h2>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>{t("text27")}</li>
                <li>{t("text28")}</li>
                <li>{t("text29")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-6">{t("text30")}</h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                  {t("text31")}
                </p>
                <p>
                  {t("text32")}
                </p>
              </div>
            </section>
          </div>

    
          <div className="space-y-12">
            <section>
              <h2 className="text-xl font-bold mb-6">{t("text33")}</h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                  {t("text34")}
                </p>
                <div className="pt-2">
                  <p>{t("text35")}</p>
                  <p>{t("text36")}</p>
                  <p>{t("text37")}</p>
                  <p>{t("text38")}</p>
                </div>
                <p className="pt-2 italic">{t("text39")}</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-6">{t("text40")}</h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>{t("text41")}</p>
                <p>{t("text42")}</p>
                <p>
                  {t("text43")}
                </p>
                <p>{t("text44")}</p>
                <p>{t("text45")}</p>
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
};
export default Dostavka;