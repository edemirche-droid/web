import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import type {SectionId} from '../types';
import {ChemAtomLogo} from './ChemIllustrations';

interface HeaderProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export const Header: React.FC<HeaderProps> = ({activeSection, onNavigate}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{id: SectionId; label: string}> = [
    {id: 'home', label: 'Ana Sayfa'},
    {id: 'simulator', label: 'Simülatör'},
    {id: 'blog', label: 'Blog'},
  ];

  const handleSelect = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const primaryAction =
    activeSection === 'simulator'
      ? {label: 'Blog Bölümü', target: 'blog' as SectionId}
      : {label: 'Simülatör', target: 'simulator' as SectionId};

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#090D16]/95 backdrop-blur-md border-t-[3px] border-t-[#B80000] dark:border-t-[#38BDF8] border-b border-[#D8DCE0] dark:border-b-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Bölge 1: Sade editoryal marka adı */}
        <a
          href="#ana-sayfa"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#141414] dark:text-white whitespace-nowrap shrink-0"
        >
          <ChemAtomLogo
            className="w-7 h-7 dark:hidden"
            variant="dark"
          />
          <ChemAtomLogo
            className="w-7 h-7 hidden dark:block"
            variant="light"
          />
          <span className="flex items-center gap-1">
            <span className="bg-[#141414] dark:bg-white text-white dark:text-[#141414] px-1.5 py-0.5 leading-none">
              Chem
            </span>
            <span className="text-[#141414] dark:text-white">Unity</span>
          </span>
        </a>

        {/* Bölge 2: Sade metin gezinme bağlantıları */}
        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-8 h-full"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`h-full inline-flex items-center text-sm whitespace-nowrap shrink-0 border-b-[3px] transition-colors ${
                  isActive
                    ? 'border-[#B80000] dark:border-[#38BDF8] text-[#141414] dark:text-[#F1F5F9] font-bold'
                    : 'border-transparent text-[#54565A] dark:text-[#94A3B8] font-medium hover:text-[#141414] dark:hover:text-white hover:border-[#D8DCE0] dark:hover:border-[#334155]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Bölge 3: Tek birincil eylem düğmesi + mobil menü */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect(primaryAction.target)}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-[#0284C7] dark:text-white dark:hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {primaryAction.label}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#D8DCE0] dark:border-[#2A2C30] text-[#141414] dark:text-white hover:bg-[#F6F6F6] dark:hover:bg-[#1E2022] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobil Açılır Menü */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E4E6] dark:border-[#1E293B] bg-white dark:bg-[#090D16] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3.5 py-2.5 text-sm border-l-[3px] ${
                  isActive
                    ? 'border-[#B80000] dark:border-[#38BDF8] bg-[#F6F6F6] dark:bg-[#111827] text-[#141414] dark:text-white font-bold'
                    : 'border-transparent text-[#54565A] dark:text-[#94A3B8] font-medium'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => handleSelect(primaryAction.target)}
            className="w-full mt-2 px-4 py-2.5 text-sm font-bold bg-[#141414] text-white dark:bg-[#0284C7] dark:text-white cursor-pointer"
          >
            {primaryAction.label}
          </button>
        </div>
      )}
    </header>
  );
};
