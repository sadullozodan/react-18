 
import React from 'react';
import { useTranslation } from '../../../../node_modules/react-i18next'; // Ислоҳи асосӣ
import { Link } from 'react-router-dom';

const Policy = () => {
    const { t } = useTranslation();
     React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link 
            to="/" 
            className="hover:text-blue-600 transition-colors"
          >
            {t("text4")}
          </Link>
          <span className="text-blue-600">•</span>
          <span className="text-gray-400">{t("text61")}</span>
        </nav>
        <h1 className="text-4xl font-bold text-gray-900 mb-10">
            {t("text61")}
        </h1>

        <div className="space-y-8 text-gray-700 leading-relaxed text-sm">
          
          <section>
            <h2 className="font-bold text-gray-900 mb-4 uppercase tracking-wide">
              {t("text62")}
            </h2>
            <div className="space-y-3">
              <p>
                {t("text63")}
              </p>
              <p className="pl-4">
                {t("text64")}
              </p>
            
            </div>
          </section>

          <section>
            <h2 className="font-bold text-gray-900 mb-4 uppercase tracking-wide">
                {t("text65")}
            </h2>
            <div className="space-y-3">
              <p>
                {t("text66")}
              </p>
              <ul className="list-disc pl-8 space-y-1">
                <li>{t("text67")}</li>
                <li>{t("text68")}</li>
              </ul>
            </div>
          </section>
          <div className="space-y-10 text-gray-700 leading-relaxed text-sm  mx-auto">
     
      <section>
        <h2 className="font-bold text-gray-900 mb-4 uppercase">
          {t("text69")}
        </h2>
        <div className="space-y-3">
          <p>
            {t("text70")}
          </p>
          <p>
            {t("text71")}
          </p>
          <ul className="pl-6 space-y-1">
            <li>{t("text72")}</li>
            <li>{t("text73")}</li>
            <li>{t("text74")}</li>
            <li>{t("text75")}</li>
          </ul>
        </div>
      </section>

    
      <section>
        <h2 className="font-bold text-gray-900 mb-4 uppercase">
          {t("text77")}
        </h2>
        <div className="space-y-3">
          <p>{t("text78")}</p>
          <ul className="pl-6 space-y-2">
            <li>
             {t("text79")}
            </li>
            <li>
              {t("text80")}
            </li>
            <li>
              {t("text81")}
            </li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="font-bold text-gray-900 mb-4 uppercase">
          {t("text82")}
        </h2>
        <p className="italic text-gray-500">
        </p>
      </section>
    </div>


      <section>
        <h2 className="font-bold text-gray-900 mb-4 uppercase">
         {t("text83")}
        </h2>
        <div className="space-y-4">
          <div>
            <p className="font-medium mb-2 text-gray-800">{t("text84")}</p>
            <ul className="pl-6 space-y-1">
              <li>{t("text85")}</li>
              <li>{t("text86")}</li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2 text-gray-800">{t("text87")}</p>
            <ul className="pl-6 space-y-1">
              <li>{t("text88")}</li>
              <li>{t("text89")}</li>
            </ul>
          </div>
        </div>
      </section>

   
      <section>
        <h2 className="font-bold text-gray-900 mb-4 uppercase">
          {t("text90")}
        </h2>
        <div className="space-y-3">
          <p>{t("text91")}</p>
          <p>{t("text92")}</p>
          <ul className="pl-6 space-y-1">
            <li>{t("text93")}</li>
            <li>{t("text94")}</li>
            <li>{t("text95")}</li>
          </ul>
        </div>
      </section>
      <section>
        <h2 className="font-bold text-gray-900 mb-4 uppercase">
            {t("text96")}
        </h2>
        <div className="space-y-3">
          <p>{t("text96")}</p>
          <p>{t("text97")}</p>
        </div>
      </section>
      <section>
        <h2 className="font-bold text-gray-900 mb-4 uppercase">
         {t("text98")}
        </h2>
        <div className="space-y-3">
          <p>{t("text99")}</p>
          <p>{t("text100")}</p>
          <p>{t("text101")}</p>
        </div>
      </section>
        </div>
      </div>
    </div>
  );
};

export default Policy;