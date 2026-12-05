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
    <div className="bg-white dark:bg-[#090D16] min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Üst Başlık */}
        <div className="pb-5 border-b border-[#E2E4E6] dark:border-[#1E293B]">
          <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#38BDF8] mb-1">
            Kimya Mühendisliği · İkili &amp; Ham Petrol Damıtma Laboratuvarı
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-[#F1F5F9]">
            Simülatörler
          </h1>
          <p className="text-sm sm:text-base text-[#54565A] dark:text-[#94A3B8] mt-1.5 max-w-3xl">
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-4 border-b border-[#E2E4E6] dark:border-[#1E293B]">
            <div>
              <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#38BDF8] mb-1">
                {isLoading
                  ? 'Modül Kataloğu · Yükleniyor'
                  : error
                    ? 'Modül Kataloğu · Bağlantı Hatası'
                    : simulators.length > 0
                      ? `Ek Modüller · ${simulators.length} Kayıt`
                      : 'Modül Kataloğu · Google Sheets Senkronizasyonu'}
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#141414] dark:text-[#F1F5F9]">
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
                  className="w-full pl-4 pr-10 py-2.5 text-sm bg-[#F8F9FA] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] text-[#141414] dark:text-[#F1F5F9]"
                />
                <Search className="w-4 h-4 text-[#54565A] dark:text-[#94A3B8] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                    className={`px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#141414] text-white dark:bg-[#0284C7] dark:text-white'
                        : 'bg-[#F6F6F6] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] text-[#3F4347] dark:text-[#CBD5E1] hover:border-[#141414] dark:hover:border-[#38BDF8]'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          )}

          {isLoading ? (
            <div className="bg-[#F8F9FA] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-6 flex items-center gap-4">
              <Loader2 className="w-5 h-5 text-[#B80000] dark:text-[#38BDF8] animate-spin shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#141414] dark:text-[#F1F5F9]">
                  Ek simülatörler yükleniyor...
                </p>
                <p className="text-xs text-[#54565A] dark:text-[#94A3B8] mt-0.5">
                  Modül listesi Google Sheets üzerinden alınıyor.
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="bg-[#F8F9FA] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] border-t-[3px] border-t-[#B80000] dark:border-t-[#38BDF8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-5 h-5 text-[#B80000] dark:text-[#F87171] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#141414] dark:text-[#F1F5F9]">
                    Ek simülatör listesi alınamadı
                  </h3>
                  <p className="text-xs sm:text-sm text-[#54565A] dark:text-[#94A3B8]">
                    {error}
                  </p>
                </div>
              </div>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-[#0284C7] dark:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Tekrar Dene</span>
                </button>
              )}
            </div>
          ) : simulators.length === 0 ? (
            <div className="bg-[#F8F9FA] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-6 flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 bg-white dark:bg-[#090D16] border border-[#D8DCE0] dark:border-[#1E293B] text-[#B80000] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#141414] dark:text-[#F1F5F9]">
                  Google Sheets Ek Simülatör Kaydı Bekleniyor
                </h3>
                <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#94A3B8] max-w-2xl">
                  Yukarıdaki etkileşimli Damıtma Simülatörüne ek olarak, Google
                  Sheets <code>simülatör</code> sekmesine yeni modüller
                  eklediğinizde burada kutular halinde otomatik listelenecektir.
                </p>
              </div>
            </div>
          ) : filteredSimulators.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSimulators.map((mod, index) => (
                <article
                  key={mod.id}
                  className="bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="h-36 overflow-hidden border-b border-[#E2E4E6] dark:border-[#1E293B]">
                      <SimulatorCardThumbnail variantIndex={index} />
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-[#141414] dark:text-[#F1F5F9] font-semibold">
                          {mod.code}
                        </span>
                        <span
                          className={
                            mod.status.toLocaleLowerCase('tr-TR').includes('hazır') ||
                            mod.status.toLocaleLowerCase('tr-TR').includes('aktif') ||
                            mod.status.toLocaleLowerCase('tr-TR').includes('yayın')
                              ? 'text-[#B80000] dark:text-[#38BDF8] font-semibold'
                              : 'text-[#54565A] dark:text-[#94A3B8]'
                          }
                        >
                          {mod.status}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#141414] dark:text-[#F1F5F9] leading-snug">
                        {mod.title}
                      </h3>

                      {mod.desc && (
                        <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#94A3B8]">
                          {mod.desc}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#ECEEF0] dark:border-[#1E293B] flex items-center justify-between gap-3 text-xs font-mono text-[#54565A] dark:text-[#94A3B8]">
                    <span className="truncate">
                      {mod.scope || 'Kimya Mühendisliği Modülü'}
                    </span>
                    {mod.url ? (
                      <a
                        href={mod.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-sans font-bold text-[#B80000] dark:text-[#38BDF8] hover:underline shrink-0"
                      >
                        <span>Simülatörü Aç</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Layers className="w-4 h-4 shrink-0 text-[#B80000] dark:text-[#38BDF8]" />
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-[#F8F9FA] dark:bg-[#111827] border border-dashed border-[#D8DCE0] dark:border-[#1E293B] p-12 text-center space-y-2">
              <p className="text-sm font-bold text-[#141414] dark:text-[#F1F5F9]">
                Bu arama veya filtreyle eşleşen simülatör bulunamadı.
              </p>
              <p className="text-xs text-[#54565A] dark:text-[#94A3B8]">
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
