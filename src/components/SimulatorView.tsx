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

interface SimulatorViewProps {
  simulators: SimulatorItem[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const UPCOMING_SIMULATOR_BOXES = [
  {
    code: 'ALAN 01',
    title: 'Ayırma İşlemleri & Faz Dengesi',
    summary:
      'Damıtma, absorpsiyon ve sıvı–sıvı ekstraksiyon süreçleri için modül alanı.',
  },
  {
    code: 'ALAN 02',
    title: 'Kimyasal Reaksiyon Mühendisliği',
    summary:
      'Kesikli, CSTR ve PFR reaktör modelleri ile tepkime kinetiği kutuları.',
  },
  {
    code: 'ALAN 03',
    title: 'Isı & Kütle Transferi',
    summary:
      'Isı değiştirici tasarımları ve taşınım katsayısı hesaplama araçları.',
  },
];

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
    <div className="bg-white dark:bg-[#121314] min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Üst Başlık ve Arama Çubuğu */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
          <div>
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171] mb-1">
              {isLoading
                ? 'Simülatör Durumu · Yükleniyor'
                : error
                  ? 'Simülatör Durumu · Bağlantı Hatası'
                  : simulators.length > 0
                    ? `Simülatör Kataloğu · ${simulators.length} Modül`
                    : 'Simülatör Durumu · Hazırlanıyor'}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-white">
              Simülatörler
            </h1>
            <p className="text-sm sm:text-base text-[#54565A] dark:text-[#A1A5AB] mt-1.5 max-w-2xl">
              Kimya ve kimya mühendisliği süreçleri için hazırlanan etkileşimli
              simülatör modülleri kutular halinde burada listelenir.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="simulator-search" className="sr-only">
              Simülatörlerde ara
            </label>
            <input
              id="simulator-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Simülatörlerde ara..."
              className="w-full pl-4 pr-10 py-2.5 text-sm bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] text-[#141414] dark:text-white"
            />
            <Search className="w-4 h-4 text-[#54565A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Durum Filtre Çubuğu (Kayıt varsa gösterilir) */}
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
                      ? 'bg-[#141414] text-white dark:bg-white dark:text-[#141414]'
                      : 'bg-[#F6F6F6] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] text-[#3F4347] dark:text-[#D1D5DB] hover:border-[#141414] dark:hover:border-white'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        )}

        {/* Yüklenme / Hata / Boş / Kutu Grid Durumları */}
        {isLoading ? (
          <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] p-8 flex items-center gap-4">
            <Loader2 className="w-5 h-5 text-[#B80000] dark:text-[#F87171] animate-spin shrink-0" />
            <div>
              <p className="text-sm font-bold text-[#141414] dark:text-white">
                Simülatörler yükleniyor...
              </p>
              <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] mt-0.5">
                Simülatör listesi Google Sheets üzerinden alınıyor.
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#B80000] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-5 h-5 text-[#B80000] dark:text-[#F87171] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#141414] dark:text-white">
                  Simülatör listesi alınamadı
                </h2>
                <p className="text-xs sm:text-sm text-[#54565A] dark:text-[#A1A5AB]">
                  {error}
                </p>
              </div>
            </div>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-white dark:text-[#141414] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Tekrar Dene</span>
              </button>
            )}
          </div>
        ) : simulators.length === 0 ? (
          <div className="space-y-6">
            {/* Boş Durum Bilgilendirme Kutusu */}
            <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#B80000] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5">
              <div className="w-11 h-11 bg-white dark:bg-[#121314] border border-[#D8DCE0] dark:border-[#2A2C30] text-[#B80000] dark:text-[#F87171] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-[#141414] dark:text-white">
                  Simülatörler Henüz Hazır Değil
                </h2>
                <p className="text-sm leading-relaxed text-[#54565A] dark:text-[#A1A5AB] max-w-2xl">
                  Google Sheets <code>simülatör</code> sekmesine kayıt
                  eklendikçe tüm simülatörler bu sayfada kutular halinde
                  otomatik olarak listelenecektir.
                </p>
              </div>
            </div>

            {/* Planlanan Kutu Önizlemeleri */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {UPCOMING_SIMULATOR_BOXES.map((box, index) => (
                <div
                  key={box.code}
                  className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="h-32 overflow-hidden border-b border-[#E2E4E6] dark:border-[#2A2C30]">
                      <SimulatorCardThumbnail variantIndex={index} />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-[#B80000] dark:text-[#F87171] font-semibold">
                          {box.code}
                        </span>
                        <span className="text-[#54565A] dark:text-[#A1A5AB]">
                          Hazırlanıyor
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#141414] dark:text-white">
                        {box.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#A1A5AB]">
                        {box.summary}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : filteredSimulators.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSimulators.map((mod, index) => (
              <article
                key={mod.id}
                className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="h-36 overflow-hidden border-b border-[#E2E4E6] dark:border-[#2A2C30]">
                    <SimulatorCardThumbnail variantIndex={index} />
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-[#141414] dark:text-white font-semibold">
                        {mod.code}
                      </span>
                      <span
                        className={
                          mod.status.toLocaleLowerCase('tr-TR').includes('hazır') ||
                          mod.status.toLocaleLowerCase('tr-TR').includes('aktif') ||
                          mod.status.toLocaleLowerCase('tr-TR').includes('yayın')
                            ? 'text-[#B80000] dark:text-[#F87171] font-semibold'
                            : 'text-[#54565A] dark:text-[#A1A5AB]'
                        }
                      >
                        {mod.status}
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-[#141414] dark:text-white leading-snug">
                      {mod.title}
                    </h2>

                    {mod.desc && (
                      <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#A1A5AB]">
                        {mod.desc}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[#ECEEF0] dark:border-[#2A2C30] flex items-center justify-between gap-3 text-xs font-mono text-[#54565A] dark:text-[#A1A5AB]">
                  <span className="truncate">
                    {mod.scope || 'Kimya Mühendisliği Modülü'}
                  </span>
                  {mod.url ? (
                    <a
                      href={mod.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans font-bold text-[#B80000] dark:text-[#F87171] hover:underline shrink-0"
                    >
                      <span>Simülatörü Aç</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Layers className="w-4 h-4 shrink-0 text-[#B80000] dark:text-[#F87171]" />
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-dashed border-[#D8DCE0] dark:border-[#2A2C30] p-12 text-center space-y-2">
            <p className="text-sm font-bold text-[#141414] dark:text-white">
              Bu arama veya filtreyle eşleşen simülatör bulunamadı.
            </p>
            <p className="text-xs text-[#54565A] dark:text-[#A1A5AB]">
              Farklı bir arama terimi deneyebilir veya filtreyi
              temizleyebilirsiniz.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
