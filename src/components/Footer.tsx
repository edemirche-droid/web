import React from 'react';
import {Moon, Sun} from 'lucide-react';
import type {SectionId} from '../types';
import {ChemAtomLogo} from './ChemIllustrations';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (section: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  isDark,
  onToggleTheme,
  onNavigate,
}) => {
  return (
    <footer className="mt-auto">
      {/* Açık ve Sade Editoryal Alt Şerit */}
      <div className="bg-[#F6F6F6] dark:bg-[#1A1B1D] border-t border-[#D8DCE0] dark:border-[#2A2C30] text-[#141414] dark:text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
              ChemUnity · Açık Bilim ve Kimya Mühendisliği Girişimi
            </p>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#141414] dark:text-white">
              Simülatör altyapısı ve teknik blog arşivi hazırlanıyor.
            </h2>
            <p className="text-xs sm:text-sm text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
              Kimya ve kimya mühendisliği öğrencileri için Türkçe kaynaklar ve
              birim işlem dokümantasyonları aşamalı olarak yayımlanacaktır.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="px-4 py-2 text-xs font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-white dark:text-[#141414] dark:hover:bg-[#E5E7EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Simülatör Kapsamını İncele
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="px-4 py-2 text-xs font-semibold border border-[#C6CACF] dark:border-[#3F4347] bg-white dark:bg-[#121314] text-[#141414] dark:text-white hover:bg-[#ECEEF0] dark:hover:bg-[#242629] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Blog Bölümü
            </button>
          </div>
        </div>
      </div>

      {/* En Alt Sade Bilgi ve Tema Çubuğu */}
      <div className="bg-white dark:bg-[#121314] border-t border-[#E2E4E6] dark:border-[#2A2C30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <ChemAtomLogo
              className="w-7 h-7"
              variant={isDark ? 'light' : 'dark'}
            />
            <div>
              <div className="text-sm font-extrabold tracking-tight text-[#141414] dark:text-white">
                Chem<span className="text-[#B80000] dark:text-[#F87171]">Unity</span>
              </div>
              <p className="text-xs text-[#54565A] dark:text-[#A1A5AB]">
                Öğretim amaçlı açık kimya mühendisliği kaynağı
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#3F4347] dark:text-[#D1D5DB]">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-[#B80000] dark:hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Ana Sayfa
            </a>
            <a
              href="#simulator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('simulator');
              }}
              className="hover:text-[#B80000] dark:hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Simülatör
            </a>
            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="hover:text-[#B80000] dark:hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Blog
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#D8DCE0] dark:border-[#2A2C30] bg-white dark:bg-[#1A1B1D] text-[#141414] dark:text-white hover:bg-[#F6F6F6] dark:hover:bg-[#242629] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Açık Tema</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#141414]" />
                  <span>Koyu Tema</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
