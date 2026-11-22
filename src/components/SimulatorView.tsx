import React from 'react';
import {
  BookMarked,
  Compass,
  Cpu,
  FlaskConical,
  Layers,
  Sigma,
  Thermometer,
} from 'lucide-react';
import {SimulatorHeroDiagram} from './ChemIllustrations';

const PARAMETER_GLOSSARY = [
  {
    symbol: 'α',
    name: 'Bağıl Uçuculuk',
    unit: 'boyutsuz',
    range: '1.25 – 5.00',
    role: 'Hafif ve ağır bileşen arasındaki denge ayrışma eğilimini tanımlar; α = (y_A/x_A) / (y_B/x_B) oranıyla ölçülür.',
  },
  {
    symbol: 'R',
    name: 'Geri Akış Oranı (L/D)',
    unit: 'mol/mol',
    range: 'R_min < R < ∞',
    role: 'Tepe yoğuşturucusundan kolona geri beslenen sıvının distilata oranıdır; kuramsal raf sayısı ile ısı yükü arasındaki ödünleşimi belirler.',
  },
  {
    symbol: 'F',
    name: 'Besleme Debisi',
    unit: 'kmol/h',
    range: '10 – 250',
    role: 'Kolona giren toplam molar besleme hızıdır; genel kütle denkliğiyle D ve B ürün debilerini ölçekler.',
  },
  {
    symbol: 'z_F',
    name: 'Besleme Mol Kesri',
    unit: 'mol/mol',
    range: '0.15 – 0.85',
    role: 'Besleme akımındaki daha uçucu (hafif) bileşenin molar kesridir; x_B < z_F < x_D koşulunu sağlar.',
  },
  {
    symbol: 'q',
    name: 'Besleme Isıl Durumu',
    unit: 'boyutsuz',
    range: '−0.20 – 1.30',
    role: 'Beslemenin kolona girişteki faz/entalpi durumunu gösterir; q-doğrusunun eğimini [q / (q − 1)] olarak belirler.',
  },
  {
    symbol: 'x_D / x_B',
    name: 'Ürün Saflık Hedefleri',
    unit: 'mol/mol',
    range: '0 < x_B < x_D < 1',
    role: 'Distilatta ulaşılmak istenen hafif bileşen saflığını (x_D) ve dip üründeki izin verilen maksimum uçucu madde kalıntısını (x_B) verir.',
  },
];

const Q_REGIMES = [
  {
    condition: 'q < 0',
    state: 'Kızgın Buhar',
    slope: '0 < m < 1',
    effect: 'Besleme rafındaki toplam buhar debisi beslemeden daha hızlı artar; üst bölgeye ek buhar yüklenir.',
  },
  {
    condition: 'q = 0',
    state: 'Doymuş Buhar',
    slope: 'm = 0 (yatay)',
    effect: 'q-doğrusu y = z_F boyunca yatay uzanır; V_üst = V_alt + F olur.',
  },
  {
    condition: '0 < q < 1',
    state: 'İki Fazlı Karışım',
    slope: 'm < 0',
    effect: 'Buhar–sıvı karışımı olarak girer; q değeri sıvı molar kesrini doğrudan temsil eder.',
  },
  {
    condition: 'q = 1',
    state: 'Doymuş Sıvı',
    slope: 'm → ∞ (dikey)',
    effect: 'q-doğrusu x = z_F dikey doğrusu üzerindedir; L_alt = L_üst + F olur.',
  },
  {
    condition: 'q > 1',
    state: 'Soğutulmuş Sıvı',
    slope: 'm > 1',
    effect: 'Besleme kolondaki yükselen buharın bir kısmını yoğuşturarak sıvı akışını artırır.',
  },
];

const PLANNED_MODULES = [
  {
    code: 'MODÜL 01 · GELİŞTİRİLİYOR',
    title: 'McCabe–Thiele İkili Damıtma Kolonu',
    status: 'Hazırlanıyor',
    desc: 'Sabit molar taşma yaklaşımıyla raflı damıtma kolonlarında kuramsal raf sayısı, optimum besleme rafı ve minimum geri akış oranı tayini.',
    scope: 'VLE eğrisi · q-doğrusu · Fenske N_min · Underwood R_min',
  },
  {
    code: 'MODÜL 02 · PLANLANIYOR',
    title: 'İzotermal CSTR & PFR Reaktör Kinetiği',
    status: 'Planlanıyor',
    desc: 'Birinci ve ikinci mertebe tepkimelerde kalış süresi dağılımı, dönüşüm–hacim eğrileri ve Levenspiel tasarım alanı karşılaştırması.',
    scope: 'Tasarım denklemleri · Damköhler sayısı · Seri reaktör düzeni',
  },
  {
    code: 'MODÜL 03 · PLANLANIYOR',
    title: 'Gövde–Boru Isı Değiştirici (LMTD / ε-NTU)',
    status: 'Planlanıyor',
    desc: 'Zıt ve paralel akışlı ısı değiştiricilerde logaritmik ortalama sıcaklık farkı, toplam ısı transfer katsayısı (U) ve alan hesabı.',
    scope: 'Enerji denkliği · LMTD düzeltme faktörü F · Isıl etkinlik',
  },
];

export const SimulatorView: React.FC = () => {
  return (
    <div className="bg-white dark:bg-[#121314] min-h-[calc(100vh-8rem)]">
      {/* Temiz Beyaz Üst Başlık ve Teknik Kapsam */}
      <section className="bg-[#F8F9FA] dark:bg-[#1A1B1D] lab-grid-surface border-b border-[#D8DCE0] dark:border-[#2A2C30] py-11 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
                Durum: Geliştirme Aşamasında · Birim İşlemleri Simülasyon
                Altyapısı
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[#141414] dark:text-white text-balance">
                Proses Simülatörü Bölümü
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#3F4347] dark:text-[#D1D5DB] max-w-[60ch]">
                ChemUnity etkileşimli simülatörleri şu anda geliştirme ve
                termodinamik doğrulama aşamasındadır. Bu bölümde birinci fazda
                yayımlanacak <strong>McCabe–Thiele İkili Damıtma</strong>{' '}
                çözücüsünün matematiksel modeli, faz dengesi denklemleri, ısıl
                rejim koşulları ve parametre sözlüğü yer almaktadır.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-[#54565A] dark:text-[#A1A5AB]">
                <span>01 · Sayısal Çözüm Mimarisi</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#B80000] dark:text-[#F87171] font-semibold">
                  Etkileşimli Çalışma Alanı Hazırlanıyor
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <SimulatorHeroDiagram />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* 01. Matematiksel Model ve Temel Denklemler */}
        <section aria-labelledby="model-heading" className="space-y-6">
          <div className="pb-3 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
              01. Hesaplama Metodolojisi
            </p>
            <h2
              id="model-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#141414] dark:text-white mt-0.5"
            >
              Matematiksel Model, Temel Denklemler ve Termodinamik Kabuller
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#B80000] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B80000] dark:text-[#F87171]">
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Buhar–Sıvı Dengesi (VLE)</span>
              </div>
              <div className="font-mono text-xs sm:text-sm bg-[#F6F6F6] dark:bg-[#121314] border border-[#E2E4E6] dark:border-[#2A2C30] px-3 py-2.5 text-[#141414] dark:text-[#F3F4F6]">
                y* = (α · x) / [1 + (α − 1) · x]
              </div>
              <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                Sabit bağıl uçuculuk (α) altında sıvı mol kesrine karşılık gelen
                denge buhar fazı bileşimini verir.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#141414] dark:border-t-white p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#141414] dark:text-white">
                <Sigma className="w-3.5 h-3.5" />
                <span>Zenginleştirme Doğrusu</span>
              </div>
              <div className="font-mono text-xs sm:text-sm bg-[#F6F6F6] dark:bg-[#121314] border border-[#E2E4E6] dark:border-[#2A2C30] px-3 py-2.5 text-[#141414] dark:text-[#F3F4F6]">
                y = [R / (R + 1)] · x + x_D / (R + 1)
              </div>
              <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                Besleme rafının üstündeki bölgede sıvı ve buhar akımları
                arasındaki bileşen kütle denkliğidir.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#B80000] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B80000] dark:text-[#F87171]">
                <Thermometer className="w-3.5 h-3.5" />
                <span>Besleme q-Doğrusu</span>
              </div>
              <div className="font-mono text-xs sm:text-sm bg-[#F6F6F6] dark:bg-[#121314] border border-[#E2E4E6] dark:border-[#2A2C30] px-3 py-2.5 text-[#141414] dark:text-[#F3F4F6]">
                y = [q / (q − 1)] · x − z_F / (q − 1)
              </div>
              <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                İki işletme doğrusunun kesişim noktasını beslemenin ısıl faz
                durumuna göre konumlandırır.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#141414] dark:border-t-white p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#141414] dark:text-white">
                <Compass className="w-3.5 h-3.5" />
                <span>Fenske &amp; Genel Kütle Denkliği</span>
              </div>
              <div className="font-mono text-xs sm:text-sm bg-[#F6F6F6] dark:bg-[#121314] border border-[#E2E4E6] dark:border-[#2A2C30] px-3 py-2.5 text-[#141414] dark:text-[#F3F4F6]">
                N_min = ln[S_D · S_B] / ln(α)
              </div>
              <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                Toplam geri akışta (R → ∞) teorik en az raf sayısını ve{' '}
                <span className="font-mono">F = D + B</span> ayrışma dengesini
                tanımlar.
              </p>
            </div>
          </div>

          {/* Parametre Sözlüğü & Varsayımlar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#D8DCE0] dark:border-[#2A2C30] flex items-center gap-2 bg-[#F8F9FA] dark:bg-[#161719]">
                <BookMarked className="w-4 h-4 text-[#B80000] dark:text-[#F87171]" />
                <h3 className="text-sm font-bold text-[#141414] dark:text-white">
                  Girdi Parametreleri ve SI / Mühendislik Birim Sözlüğü
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F6F6F6] dark:bg-[#121314] text-[#54565A] dark:text-[#A1A5AB] font-mono border-b border-[#D8DCE0] dark:border-[#2A2C30]">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Sembol</th>
                      <th className="py-2.5 px-4 font-semibold">Parametre</th>
                      <th className="py-2.5 px-4 font-semibold">Birim</th>
                      <th className="py-2.5 px-4 font-semibold">Aralık</th>
                      <th className="py-2.5 px-4 font-semibold">
                        Süreçteki Anlamı
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEEF0] dark:divide-[#26282C]">
                    {PARAMETER_GLOSSARY.map((row) => (
                      <tr key={row.symbol}>
                        <td className="py-2.5 px-4 font-mono font-bold text-[#B80000] dark:text-[#F87171] whitespace-nowrap">
                          {row.symbol}
                        </td>
                        <td className="py-2.5 px-4 font-semibold text-[#141414] dark:text-white whitespace-nowrap">
                          {row.name}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-[#54565A] dark:text-[#A1A5AB] whitespace-nowrap">
                          {row.unit}
                        </td>
                        <td className="py-2.5 px-4 font-mono tabular-nums text-[#272A2E] dark:text-[#D1D5DB] whitespace-nowrap">
                          {row.range}
                        </td>
                        <td className="py-2.5 px-4 text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                          {row.role}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#141414] dark:text-white">
                <Cpu className="w-4 h-4 text-[#B80000] dark:text-[#F87171]" />
                <h3>Kabul Edilen Varsayımlar ve Sınırlar</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                <li>
                  <strong className="text-[#141414] dark:text-white">
                    Sabit Molar Taşma (CMO):
                  </strong>{' '}
                  Bileşenlerin molar buharlaşma entalpileri yakın kabul edilir;
                  bölge içi sıvı (L) ve buhar (V) molar debileri sabit tutulur.
                </li>
                <li>
                  <strong className="text-[#141414] dark:text-white">
                    Adiyabatik Kolon:
                  </strong>{' '}
                  Kolon cidarından çevreye olan ısı kayıpları ve karışma
                  ısısı değişimleri ihmal edilir.
                </li>
                <li>
                  <strong className="text-[#141414] dark:text-white">
                    Yoğuşturucu ve Kaynatıcı:
                  </strong>{' '}
                  Tepe yoğuşturucusu toplam yoğuşturucu (doymuş sıvı geri akış),
                  dip kaynatıcısı ise tek kuramsal kademe sayılan kısmi
                  buharlaştırıcı kabul edilir.
                </li>
                <li>
                  <strong className="text-[#141414] dark:text-white">
                    İdeal Olmayan Sistemler:
                  </strong>{' '}
                  Azeotropik karışımlar için aktivite katsayısı (NRTL/Wilson) ve
                  Murphree raf verimi sonraki sürümlerde modele eklenecektir.
                </li>
              </ul>
            </div>
          </div>

          {/* q-Doğrusu Isıl Durum Rejimleri Tablosu */}
          <div className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#D8DCE0] dark:border-[#2A2C30] bg-[#F8F9FA] dark:bg-[#161719] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-[#B80000] dark:text-[#F87171]" />
                <h3 className="text-sm font-bold text-[#141414] dark:text-white">
                  Besleme Isıl Durumu (q) Faz Rejimleri ve İşletme Eğimi
                </h3>
              </div>
              <span className="text-[11px] font-mono text-[#54565A] dark:text-[#A1A5AB]">
                q = (H_V − H_F) / (H_V − H_L)
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F6F6F6] dark:bg-[#121314] text-[#54565A] dark:text-[#A1A5AB] font-mono border-b border-[#D8DCE0] dark:border-[#2A2C30]">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Koşul</th>
                    <th className="py-2.5 px-4 font-semibold">Fiziksel Faz</th>
                    <th className="py-2.5 px-4 font-semibold">
                      Doğru Eğimi (m)
                    </th>
                    <th className="py-2.5 px-4 font-semibold">
                      Kolon Hidrodinamiğine Etkisi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEEF0] dark:divide-[#26282C]">
                  {Q_REGIMES.map((row) => (
                    <tr key={row.condition}>
                      <td className="py-2.5 px-4 font-mono font-bold text-[#B80000] dark:text-[#F87171] whitespace-nowrap tabular-nums">
                        {row.condition}
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-[#141414] dark:text-white whitespace-nowrap">
                        {row.state}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-[#141414] dark:text-[#D1D5DB] whitespace-nowrap">
                        {row.slope}
                      </td>
                      <td className="py-2.5 px-4 text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                        {row.effect}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 02. Simülatör Çalışma Alanı Durumu (Hazırlanıyor) */}
        <section aria-labelledby="workspace-status-heading" className="space-y-5">
          <div className="pb-3 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
              02. Etkileşimli Çözücü Altyapısı
            </p>
            <h2
              id="workspace-status-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#141414] dark:text-white mt-0.5"
            >
              Simülatör Çalışma Alanı (Hazırlanıyor)
            </h2>
          </div>

          <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#B80000] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
              <div className="space-y-1 max-w-2xl">
                <div className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
                  Sürüm Notu · Etkileşimli Çözüm Konsolu Yakında Eklenecek
                </div>
                <h3 className="text-lg font-bold text-[#141414] dark:text-white">
                  Canlı simülatör arayüzü doğrulama testlerinin ardından açılacaktır
                </h3>
                <p className="text-xs sm:text-sm text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                  Hesaplama motorunun tüm sınır koşullarında (R ≤ R_min, pinç
                  noktaları, aşırı soğutulmuş besleme) kararlı çalışması
                  tamamlandığında simülatör doğrudan bu bölümde kullanıma
                  sunulacaktır.
                </p>
              </div>
              <div className="font-mono text-xs px-3.5 py-2 bg-white dark:bg-[#121314] border border-[#D8DCE0] dark:border-[#2A2C30] text-[#B80000] dark:text-[#F87171] font-semibold whitespace-nowrap shrink-0">
                Durum: Doğrulama Aşamasında
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              <div className="bg-white dark:bg-[#121314] border border-[#D8DCE0] dark:border-[#2A2C30] p-4 space-y-2">
                <div className="text-xs font-mono font-semibold text-[#141414] dark:text-white">
                  01 · Planlanan Girdi Vektörü
                </div>
                <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                  Örnek ikili karışım kütüphanesi (Benzen–Toluen, Metanol–Su,
                  Etanol–Su), bağıl uçuculuk (α), geri akış oranı (R), besleme
                  debisi (F) ve ısıl durum (q) kontrolleri.
                </p>
              </div>

              <div className="bg-white dark:bg-[#121314] border border-[#D8DCE0] dark:border-[#2A2C30] p-4 space-y-2">
                <div className="text-xs font-mono font-semibold text-[#141414] dark:text-white">
                  02 · Sayısal Çözüm Motoru
                </div>
                <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                  Genel kütle denkliği, q-kesişim koordinatları, minimum geri
                  akış (R_min) algılama ve basamak basamak kuramsal raf (N)
                  hesaplaması.
                </p>
              </div>

              <div className="bg-white dark:bg-[#121314] border border-[#D8DCE0] dark:border-[#2A2C30] p-4 space-y-2">
                <div className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
                  03 · Mühendislik Çıktıları
                </div>
                <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                  Etkileşimli x–y denge diyagramı, besleme rafı yerleşim şeması,
                  raf bazlı sıvı–buhar bileşim tablosu ve CSV rapor aktarımı.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 03. Planlanan Simülatör Modülleri */}
        <section aria-labelledby="roadmap-heading" className="space-y-5 pb-6">
          <div className="pb-3 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
              03. Geliştirme Yol Haritası
            </p>
            <h2
              id="roadmap-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#141414] dark:text-white mt-0.5"
            >
              Planlanan Birim İşlem Modülleri
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PLANNED_MODULES.map((mod, idx) => (
              <div
                key={mod.code}
                className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-[#141414] dark:text-white font-semibold">
                      {mod.code}
                    </span>
                    <span
                      className={
                        idx === 0
                          ? 'text-[#B80000] dark:text-[#F87171] font-semibold'
                          : 'text-[#54565A] dark:text-[#A1A5AB]'
                      }
                    >
                      {mod.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#141414] dark:text-white">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                    {mod.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ECEEF0] dark:border-[#2A2C30] flex items-center justify-between gap-2 text-[11px] font-mono text-[#54565A] dark:text-[#A1A5AB]">
                  <span className="truncate">{mod.scope}</span>
                  <Layers className="w-3.5 h-3.5 shrink-0 text-[#B80000] dark:text-[#F87171]" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
