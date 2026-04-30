
import React from 'react';
import rt from "../../../assets/Image/1.png"
import rt2 from "../../../assets/Image/2.png"
import Cards4 from '../../Cards/Cards4/Cards4';
import { useTranslation } from '../../../../node_modules/react-i18next';



export default function Home() {
  
    const { t, i18n } = useTranslation();
  
  return (
    <>
  
    <div className="relative w-full min-h-[500px] flex items-center overflow-hidden font-sans">
      

      <div className="absolute inset-0 z-0">
        <img 
          src={rt} 
          alt="Warehouse Background" 
          className="w-full h-full object-cover grayscale brightness-[0.25]"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-8 items-center">
        <div className="text-white space-y-6">
          <h1 className="text-4xl md:text-5xl font-light tracking-wide">
            {t("text107")}
          </h1>
          
          <div className="space-y-1">
            <p className="text-xl md:text-2xl text-gray-300 font-light leading-snug">
              {t("text108")} <br /> 
              </p>
          </div>

          <div className="flex items-baseline gap-3 pt-4">
            <span className="text-2xl font-light"></span>
            <span className="text-6xl font-bold tracking-tighter">850 ₽</span>
            <span className="text-3xl font-light text-gray-400">за 3м²</span>
          </div>

          <button className="mt-8 bg-[#1d71f2] hover:bg-[#165ecf] text-white px-12 py-3.5 text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-lg">
            {t("text109")}
          </button>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative group">
            <div className="absolute -inset-4 bg-blue-500/10 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
            
            <img 
              src={rt2} 
              alt="Product" 
              className="relative z-10 max-w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#1d71f2] to-transparent opacity-50"></div>
    </div>
    <div className='px-4'>
        <h1 className='mt-10 text-[40px] text-[black] font-bold'>{t("text102")}</h1>
    </div>
    <div className='px-4 mt-[50px]'>  
      <Cards4 />
    </div>


     <div className='px-4'>
        <h1 className='mt-10 text-[40px] text-[black] font-bold'>{t("text103")}</h1>
    </div>
    <div className='px-4 mt-[50px]'>  
      <Cards4 />
    </div>


     <div className='px-4'>
        <h1 className='mt-10 text-[40px] text-[black] font-bold'>{t("text104")}</h1>
    </div>
    <div className='px-4 mt-[50px]'>  
      <Cards4 />
    </div>



    </>
  );
};

