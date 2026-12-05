import React, {useMemo, useState} from 'react';
import {
  AlertCircle,
  ExternalLink,
  Layers,
  Loader2,
  RefreshCw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import type {SimulatorItem} from '../types';
import {SimulatorCardThumbnail} from './ChemIllustrations';
import {DistillationSimulator} from './DistillationSimulator';
import {PetroleumProductionGuide} from './PetroleumProductionGuide';

interface SimulatorViewProps {
  simulators: SimulatorItem[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export const SimulatorView: React.FC<SimulatorViewProps> = ({
  simulators,
  isLoading = false,
  error = null,
  onRetry,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStatus, setActiveStatus] = useState<string>('Tümü');

  const statusFilters = useMemo(() => {
    const list = ['Tümü'];
    for (const item of simulators) {
      if (item.status && !list.includes(item.status)) {
        list.push(item.status);
      }
    }
    return list;
  }, [simulators]);

  const filteredSimulators = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return simulators.filter((item) => {
      const statusMatch =
        activeStatus === 'Tümü' || item.status === activeStatus;
      const textMatch =
        !q ||
        item.title.toLocaleLowerCase('tr-TR').includes(q) ||
        item.desc.toLocaleLowerCase('tr-TR').includes(q) ||
        item.scope.toLocaleLowerCase('tr-TR').includes(q) ||
        item.code.toLocaleLowerCase('tr-TR').includes(q);
      return statusMatch && textMatch;
    });
  }, [simulators, activeStatus, searchQuery]);

  return (
    <div className="bg-[#F8FBFF] dark:bg-[#061124] lab-grid-surface min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Üst Başlık */}
        <div className="pb-5 border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
          <p className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8] mb-1">
            Kimya Mühendisliği · İkili &amp; Ham Petrol Damıtma Laboratuvarı
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F7FF]">
            Simülatörler
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#BFDBFE] mt-1.5 max-w-3xl">
            McCabe–Thiele ikili damıtma hesaplayıcısı ve ham petrol atmosferik
            fraksiyonlama kulesi simülasyonuyla proses parametrelerini gerçek
            zamanlı test edin.
          </p>
        </div>

        {/* Etkileşimli Damıtma Simülatörü */}
        <DistillationSimulator />

        {/* Detaylı Ham Petrol Üretim ve Rafinasyon Rehberi */}
        <PetroleumProductionGuide />

        {/* Google Sheets Harici / Ek Simülatör Kataloğu */}
        <section aria-label="Ek Simülatör Modülleri" className="space-y-6 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-4 border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
            <div>
              <p className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8] mb-1">
                {isLoading
                  ? 'Modül Kataloğu · Yükleniyor'
                  : error
                    ? 'Modül Kataloğu · Bağlantı Hatası'
                    : simulators.length > 0
                      ? `Ek Modüller · ${simulators.length} Kayıt`
                      : 'Modül Kataloğu · Google Sheets Senkronizasyonu'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F7FF]">
                Diğer Simülatör Modülleri
              </h2>
            </div>

            {simulators.length > 0 && (
              <div className="relative w-full md:w-80">
                <label htmlFor="simulator-search" className="sr-only">
                  Simülatörlerde ara
                </label>
                <input
                  id="simulator-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Modüllerde ara..."
                  className="w-full pl-4 pr-10 py-2.5 rounded-lg text-sm bg-white dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] text-[#0F172A] dark:text-[#EFF6FF]"
                />
                <Search className="w-4 h-4 text-[#475569] dark:text-[#93C5FD] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}
          </div>

          {statusFilters.length > 1 && (
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Durum filtresi"
            >
              {statusFilters.map((status) => {
                const isActive = activeStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setActiveStatus(status)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1D4ED8] text-white dark:bg-[#0284C7] dark:text-white'
                        : 'bg-white dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] text-[#334155] dark:text-[#BFDBFE] hover:border-[#1D4ED8] dark:hover:border-[#38BDF8]'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          )}

          {isLoading ? (
            <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] p-6 flex items-center gap-4">
              <Loader2 className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8] animate-spin shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                  Ek simülatörler yükleniyor...
                </p>
                <p className="text-xs text-[#475569] dark:text-[#93C5FD] mt-0.5">
                  Modül listesi Google Sheets üzerinden alınıyor.
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] border-t-[3px] border-t-[#1D4ED8] dark:border-t-[#38BDF8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-5 h-5 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                    Ek simülatör listesi alınamadı
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#BFDBFE]">
                    {error}
                  </p>
                </div>
              </div>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#0284C7] dark:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Tekrar Dene</span>
                </button>
              )}
            </div>
          ) : simulators.length === 0 ? (
            <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] p-6 flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#061124] border border-[#BFDBFE] dark:border-[#1E3A6D] text-[#1D4ED8] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                  Google Sheets Ek Simülatör Kaydı Bekleniyor
                </h3>
                <p className="text-xs leading-relaxed text-[#475569] dark:text-[#BFDBFE] max-w-2xl">
                  Yukarıdaki etkileşimli Damıtma Simülatörüne ek olarak, Google
                  Sheets <code>simülatör</code> sekmesine yeni modüller ve
                  isterseniz görsel bağlantıları eklediğinizde burada otomatik
                  listelenecektir.
                </p>
              </div>
            </div>
          ) : filteredSimulators.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSimulators.map((mod, index) => (
                <article
                  key={mod.id}
                  className="rounded-xl bg-white dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="h-36 overflow-hidden border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
                      <SimulatorCardThumbnail
                        variantIndex={index}
                        imageUrl={mod.coverImage}
                        alt={mod.title}
                      />
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-[#0F172A] dark:text-[#EFF6FF] font-semibold">
                          {mod.code}
                        </span>
                        <span
                          className={
                            mod.status.toLocaleLowerCase('tr-TR').includes('hazır') ||
                            mod.status.toLocaleLowerCase('tr-TR').includes('aktif') ||
                            mod.status.toLocaleLowerCase('tr-TR').includes('yayın')
                              ? 'text-[#1D4ED8] dark:text-[#38BDF8] font-semibold'
                              : 'text-[#475569] dark:text-[#93C5FD]'
                          }
                        >
                          {mod.status}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F0F7FF] leading-snug">
                        {mod.title}
                      </h3>

                      {mod.desc && (
                        <p className="text-xs leading-relaxed text-[#475569] dark:text-[#BFDBFE]">
                          {mod.desc}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#DBEAFE] dark:border-[#1E3A6D] flex items-center justify-between gap-3 text-xs font-mono text-[#475569] dark:text-[#93C5FD]">
                    <span className="truncate">
                      {mod.scope || 'Kimya Mühendisliği Modülü'}
                    </span>
                    {mod.url ? (
                      <a
                        href={mod.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-sans font-bold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline shrink-0"
                      >
                        <span>Simülatörü Aç</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Layers className="w-4 h-4 shrink-0 text-[#1D4ED8] dark:text-[#38BDF8]" />
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-dashed border-[#93C5FD] dark:border-[#1E3A6D] p-12 text-center space-y-2">
              <p className="text-sm font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                Bu arama veya filtreyle eşleşen simülatör bulunamadı.
              </p>
              <p className="text-xs text-[#475569] dark:text-[#93C5FD]">
                Farklı bir arama terimi deneyebilir veya filtreyi
                temizleyebilirsiniz.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
