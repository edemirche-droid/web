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
      <div className="bg-[#F6F6F6] dark:bg-[#111827] border-t border-[#D8DCE0] dark:border-[#1E293B] text-[#141414] dark:text-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#38BDF8]">
              ChemUnity · Açık Bilim ve Kimya Mühendisliği Girişimi
            </p>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#141414] dark:text-[#F1F5F9]">
              Damıtma simülatörü ve teknik rehberler yayında.
            </h2>
            <p className="text-xs sm:text-sm text-[#54565A] dark:text-[#94A3B8] leading-relaxed">
              Kimya ve kimya mühendisliği öğrencileri için Türkçe kaynaklar,
              damıtma simülasyonları ve petrol rafinasyon dokümantasyonları.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="px-4 py-2 text-xs font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-[#0284C7] dark:text-white dark:hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Damıtma Simülatörünü Aç
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="px-4 py-2 text-xs font-semibold border border-[#C6CACF] dark:border-[#334155] bg-white dark:bg-[#090D16] text-[#141414] dark:text-[#F1F5F9] hover:bg-[#ECEEF0] dark:hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Blog Bölümü
            </button>
          </div>
        </div>
      </div>

      {/* En Alt Sade Bilgi ve Tema Çubuğu */}
      <div className="bg-white dark:bg-[#090D16] border-t border-[#E2E4E6] dark:border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <ChemAtomLogo
              className="w-7 h-7"
              variant={isDark ? 'light' : 'dark'}
            />
            <div>
              <div className="text-sm font-extrabold tracking-tight text-[#141414] dark:text-[#F1F5F9]">
                Chem<span className="text-[#B80000] dark:text-[#38BDF8]">Unity</span>
              </div>
              <p className="text-xs text-[#54565A] dark:text-[#94A3B8]">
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
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#D8DCE0] dark:border-[#334155] bg-white dark:bg-[#111827] text-[#141414] dark:text-[#F1F5F9] hover:bg-[#F6F6F6] dark:hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
