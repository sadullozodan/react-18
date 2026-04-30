import React from 'react';
import { useTranslation } from '../../../../node_modules/react-i18next';
import { Link } from 'react-router-dom';
const Payment = () => {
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
          <span className="text-gray-500">{t("text3")}</span>
        </nav>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16">{t("text3")}</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          <div className="space-y-12">
            <div className="flex gap-5">
              <div className="text-blue-600 text-4xl">
                <i className="fas fa-qrcode"></i>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">{t("text46")}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {t("text47")}
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="text-blue-600 text-4xl">
                <i className="fas fa-wallet"></i> 
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">{t("text48")}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {t("text49")}
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="text-blue-600 text-4xl">
                <i className="fas fa-file-invoice-dollar"></i> 
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">{t("text50")}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {t("text51")}
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-8 text-sm text-gray-500 leading-relaxed">
            <p>
             {t("text52")}
            </p>
            <p>
              {t("text53")}
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-8">{t("text54")}</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <p>{t("text55")}</p>
              <p>{t("text56")}</p>
              <p>{t("text57")}</p>
              <p>{t("text58")}</p>
              <p>{t("text59")}</p>
              <p>{t("text60")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;