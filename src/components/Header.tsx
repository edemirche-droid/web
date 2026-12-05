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
    <header className="sticky top-0 z-40 bg-[#F8FBFF]/95 dark:bg-[#061124]/90 backdrop-blur-xl border-t-[3px] border-t-[#1D4ED8] dark:border-t-[#38BDF8] border-b border-[#BFDBFE] dark:border-b-[#1E3A6D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Bölge 1: Sade marka adı */}
        <a
          href="#ana-sayfa"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#0F172A] dark:text-white whitespace-nowrap shrink-0"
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
            <span className="bg-[#1D4ED8] dark:bg-gradient-to-r dark:from-[#0284C7] dark:to-[#2563EB] text-white px-2 py-0.5 rounded-md leading-none">
              Chem
            </span>
            <span className="text-[#0F172A] dark:text-[#EFF6FF]">Unity</span>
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
                className={`h-full inline-flex items-center text-sm whitespace-nowrap shrink-0 border-b-[2px] transition-colors ${
                  isActive
                    ? 'border-[#1D4ED8] dark:border-[#38BDF8] text-[#0F172A] dark:text-white font-bold'
                    : 'border-transparent text-[#475569] dark:text-[#93C5FD] font-medium hover:text-[#1D4ED8] dark:hover:text-white hover:border-[#93C5FD] dark:hover:border-[#2563EB]'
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
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-bold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#0284C7] dark:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#061124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {primaryAction.label}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#BFDBFE] dark:border-[#1E3A6D] text-[#0F172A] dark:text-white hover:bg-[#EFF6FF] dark:hover:bg-[#0B1C38] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobil Açılır Menü */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DBEAFE] dark:border-[#1E3A6D] bg-[#F8FBFF] dark:bg-[#061124] px-4 py-3 space-y-1">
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
                className={`block px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-[#EFF6FF] dark:bg-[#0B1C38] text-[#1D4ED8] dark:text-[#38BDF8] font-bold'
                    : 'text-[#475569] dark:text-[#93C5FD] font-medium'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => handleSelect(primaryAction.target)}
            className="w-full mt-2 px-4 py-2.5 rounded-lg text-sm font-bold bg-[#1D4ED8] text-white dark:bg-[#0284C7] dark:text-white cursor-pointer"
          >
            {primaryAction.label}
          </button>
        </div>
      )}
    </header>
  );
};
