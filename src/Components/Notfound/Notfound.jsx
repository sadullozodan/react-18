  import React from 'react';
  import { useTranslation } from '../../../node_modules/react-i18next';
  export default function Notfound() {
    
      const { t, i18n } = useTranslation();
     React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
    return (
      <div className="mt-[200px] mb-[200px]">
        <h1 className="text-4xl font-bold text-center mt-20">{t("text105")}</h1>
        <p className="text-gray-600 text-center mt-4">{t("text106")}</p>
        <div className="flex justify-center mt-8">
          
        </div>
      </div>
    );
  }