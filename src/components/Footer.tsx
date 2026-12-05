import React from 'react';
import type {SectionId} from '../types';
import {ChemAtomLogo} from './ChemIllustrations';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  return (
    <footer className="mt-auto">
      {/* Alt Şerit */}
      <div className="bg-[#EFF6FF] dark:bg-[#0B1C38] border-t border-[#BFDBFE] dark:border-[#1E3A6D] text-[#0F172A] dark:text-[#EFF6FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
              ChemUnity · Açık Bilim ve Kimya Mühendisliği Girişimi
            </p>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#EFF6FF]">
              Damıtma simülatörü ve teknik rehberler yayında.
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#BFDBFE] leading-relaxed">
              Kimya ve kimya mühendisliği öğrencileri için Türkçe kaynaklar,
              damıtma simülasyonları ve petrol rafinasyon dokümantasyonları.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#0284C7] dark:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#061124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Damıtma Simülatörünü Aç
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="px-4 py-2 rounded-lg text-xs font-semibold border border-[#93C5FD] dark:border-[#1E3A6D] bg-white dark:bg-[#061124] text-[#0F172A] dark:text-[#EFF6FF] hover:bg-[#DBEAFE]/50 dark:hover:bg-[#11274D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Blog Bölümü
            </button>
          </div>
        </div>
      </div>

      {/* En Alt Sade Bilgi Çubuğu */}
      <div className="bg-[#061124] border-t border-[#1E3A6D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <ChemAtomLogo className="w-7 h-7" variant="light" />
            <div>
              <div className="text-sm font-extrabold tracking-tight text-[#0F172A] dark:text-[#EFF6FF]">
                Chem<span className="text-[#1D4ED8] dark:text-[#38BDF8]">Unity</span>
              </div>
              <p className="text-xs text-[#475569] dark:text-[#93C5FD]">
                Öğretim amaçlı açık kimya mühendisliği kaynağı
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#334155] dark:text-[#BFDBFE]">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-[#1D4ED8] dark:hover:text-[#38BDF8] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Ana Sayfa
            </a>
            <a
              href="#simulator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('simulator');
              }}
              className="hover:text-[#1D4ED8] dark:hover:text-[#38BDF8] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Simülatör
            </a>
            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="hover:text-[#1D4ED8] dark:hover:text-[#38BDF8] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Blog
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
