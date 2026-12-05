import React, {useState} from 'react';
import {
  Droplets,
  Flame,
  FlaskConical,
  Layers,
  Pickaxe,
  ShieldCheck,
} from 'lucide-react';
import {PetroleumSchematicGraphic} from './ChemIllustrations';

interface ProcessStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{className?: string}>;
  summary: string;
  keyParameters: Array<{label: string; value: string}>;
  details: Array<{heading: string; text: string}>;
}

const PETROLEUM_STAGES: ProcessStage[] = [
  {
    id: 'formation',
    step: '01',
    title: 'Jeolojik Oluşum',
    subtitle: 'Organik Tortullardan Kerojene ve Ham Petrole',
    icon: Layers,
    summary:
      'Petrol, milyonlarca yıl önce sığ denizlerde yaşayan mikroskobik plankton ve alglerin oksijensiz (anoksik) taban çamurları altında birikerek yüksek basınç ve sıcaklık altında kimyasal dönüşüme uğramasıyla oluşur.',
    keyParameters: [
      {label: 'Oluşum Süresi', value: '10 – 300 Milyon Yıl'},
      {label: 'Petrol Penceresi', value: '60 – 150 °C'},
      {label: 'Gömülme Derinliği', value: '2.000 – 4.500 m'},
      {label: 'Ana Elementler', value: '%83-87 C · %10-14 H'},
    ],
    details: [
      {
        heading: '1. Diyajenez ve Kerojen Oluşumu',
        text: 'Ölen denizel mikroorganizmalar oksijensiz ortamda çürümeden kil ve kum katmanlarının altında gömülür. İlk birkaç yüz metrede bakteriyel parçalanma ile su ve karbonhidratlar ayrışır; geriye çözünmeyen karmaşık organik madde olan kerojen kalır.',
      },
      {
        heading: '2. Katagenez (Petrol Penceresi)',
        text: 'Tortul katmanlar 2–4 km derinliğe indikçe jeotermal ısı (60–150 °C) ve litostatik basınç büyük kerojen moleküllerini termal olarak parçalar. Bu kırılma sonucunda sıvı hidrokarbon zincirleri (ham petrol) meydana gelir. 150 °C üzerindeki daha derin bölgelerde ise kraking devam eder ve doğal gaz (metan) baskın hâle gelir.',
      },
      {
        heading: '3. Göç (Migrasyon) ve Rezervuar Kapanı',
        text: 'Oluşan ham petrol çevresindeki formasyon suyundan daha hafif olduğu için gözenekli kayaçlar (kumtaşı, kireçtaşı) boyunca yukarı doğru göç eder. Üstte geçirimsiz bir örtü kayaç (şeyl veya tuz kubbesi) ile karşılaştığında burada hapsolarak ekonomik petrol rezervuarını oluşturur.',
      },
    ],
  },
  {
    id: 'exploration',
    step: '02',
    title: 'Arama & Sondaj',
    subtitle: 'Sismik Görüntüleme ve Kuyu Açma Mühendisliği',
    icon: Pickaxe,
    summary:
      'Yer altındaki kapan yapıları 3 boyutlu sismik dalga analizleriyle haritalanır; ardından döner sondaj (rotary drilling) ve basınç dengeleyici sondaj çamuru kullanılarak rezervuar tabakasına ulaşılır.',
    keyParameters: [
      {label: 'Yöntem', value: '3D / 4D Sismik Yansıma'},
      {label: 'Sondaj Tipi', value: 'Döner & Yönlü Sondaj'},
      {label: 'Kuyu Güvenliği', value: 'BOP & Çamur Hidrostatik Basıncı'},
      {label: 'İzolasyon', value: 'Çelik Muhafaza + Çimento'},
    ],
    details: [
      {
        heading: '1. Jeofizik ve Sismik Arama',
        text: 'Karada sismik titreşim kamyonları, denizde hava tabancalarıyla yer altına akustik dalgalar gönderilir. Farklı kayaç yoğunluklarından yansıyan dalgaların dönüş süresi ölçülerek yer altı antiklinal ve fay kapanları üç boyutlu modellenir.',
      },
      {
        heading: '2. Döner Sondaj ve Çamur Dolaşımı',
        text: 'Elmas veya tungsten karbür uçlu matkap döndürülerek kuyu ilerletilir. Matkap içinden basılan özel yoğunluktaki sondaj çamuru (bentonit + barit) hem matkabı soğutup kaya kırıntılarını yüzeye taşır hem de rezervuar basıncını dengeleyerek kontrolsüz fışkırmayı (blowout) önler.',
      },
      {
        heading: '3. Muhafaza Borusu ve Kuyu Tamamlama',
        text: 'Kuyu duvarlarının çökmesini ve yer altı tatlı su katmanlarının kirlenmesini önlemek için kademeli çelik muhafaza boruları (casing) indirilir ve dış çevresi çimento ile mühürlenir. Son aşamada petrol katmanı hizasında kontrollü patlatma (perforasyon) yapılarak akış başlatılır.',
      },
    ],
  },
  {
    id: 'extraction',
    step: '03',
    title: 'Üretim & Çıkarma',
    subtitle: 'Birincil, İkincil ve Üçüncül (EOR) Üretim',
    icon: Droplets,
    summary:
      'Ham petrolün yer üstüne alınması rezervuar basıncına bağlı olarak üç aşamada yönetilir; yalnızca doğal basınçla rezervin küçük bir kısmı çıkarılabildiğinden su/gaz basma ve termal-kimyasal yöntemler uygulanır.',
    keyParameters: [
      {label: 'Birincil Verim', value: '%10 – %20'},
      {label: 'İkincil Verim Toplam', value: '%30 – %45'},
      {label: 'EOR ile Toplam', value: '%50 – %65+'},
      {label: 'Yapay Kaldırma', value: 'Atbaşı / ESP Pompa'},
    ],
    details: [
      {
        heading: '1. Birincil Üretim (Primary Recovery)',
        text: 'Başlangıçta rezervuar içindeki doğal gaz basıncı veya alttaki akifer basıncı petrolü yüzeye iter. Basınç düştüğünde kuyuya atbaşı pompası (sucker-rod pump) veya elektrikli dalgıç pompa (ESP) yerleştirilerek akış sürdürülür.',
      },
      {
        heading: '2. İkincil Üretim (Basınç Koruma)',
        text: 'Üretim kuyularının çevresindeki enjeksiyon kuyularından rezervuara yüksek basınçlı su (waterflooding) veya doğal gaz basılır. Bu sayede basınç yeniden yükseltilir ve gözeneklerde sıkışmış petrol üretim kuyusuna doğru süpürülür.',
      },
      {
        heading: '3. Üçüncül / Geliştirilmiş Üretim (EOR)',
        text: 'Ağır ve yüksek viskoziteli petrollerde kayaca yapışan yağı sökmek için yüksek sıcaklıklı buhar enjeksiyonu (viskoziteyi düşürür), CO₂ gazı enjeksiyonu (petrol içinde çözünerek şişme ve akışkanlık sağlar) veya polimer/yüzey aktif madde çözeltileri kullanılır.',
      },
    ],
  },
  {
    id: 'pretreatment',
    step: '04',
    title: 'Ön İşleme & Tuz Giderme',
    subtitle: 'Gaz, Su, Kum ve Klorür Tuzlarının Ayrılması',
    icon: ShieldCheck,
    summary:
      'Kuyudan çıkan ham karışım saf petrol değildir; içinde çözünmüş gaz, tuzlu formasyon suyu ve kil bulunur. Rafineri fırınlarını korozyondan korumak için elektrostatik tuz giderme zorunludur.',
    keyParameters: [
      {label: 'İlk Ayırma', value: '3 Fazlı Separatör'},
      {label: 'Tuz Sınırı', value: '< 3 – 5 PTB (mg/L)'},
      {label: 'Yıkama Sıcaklığı', value: '120 – 150 °C'},
      {label: 'Korozyon Riski', value: 'MgCl₂ / CaCl₂ → HCl'},
    ],
    details: [
      {
        heading: '1. Saha Separatörleri (Gaz–Petrol–Su)',
        text: 'Kuyudan gelen çok fazlı akım basınç düşürülerek yatay separatörlere alınır. Hafif gazlar üstten gaz işleme tesisine giderken, yoğun tuzlu su altta çöker ve ara fazdaki ham petrol boru hattı veya tankerle rafineriye sevk edilir.',
      },
      {
        heading: '2. Elektrostatik Tuz Giderme (Desalting)',
        text: 'Ham petroldeki su damlacıkları içinde çözünmüş NaCl, CaCl₂ ve MgCl₂ tuzları bulunur. Bunlar ısıtıldığında hidroliz olup hidroklorik asit (HCl) oluşturarak damıtma kulesi tepesini hızla deler. Petrolden tuzları almak için %4–6 tatlı su ve emülsiyon kırıcı (demulsifier) karıştırılır, ardından 15–30 kV yüksek voltajlı elektrostatik alanda su damlacıkları birleştirilip çöktürülür.',
      },
    ],
  },
  {
    id: 'distillation',
    step: '05',
    title: 'Atmosferik & Vakum Damıtma',
    subtitle: 'Kaynama Noktasına Göre Fiziksel Fraksiyonlama',
    icon: Flame,
    summary:
      'Rafinerinin kalbi olan damıtma kulelerinde ham petrol kimyasal reaksiyona girmeden yalnızca kaynama noktası farkına dayanarak hafif gazlardan ağır asfalt kalıntısına kadar kesimlere ayrılır.',
    keyParameters: [
      {label: 'Fırın Çıkışı', value: '350 – 370 °C'},
      {label: 'Atmosferik Kule', value: '1.1 – 1.5 atm · 30–50 Raf'},
      {label: 'Vakum Kulesi', value: '20 – 50 mmHg'},
      {label: 'Ayırma İlkesi', value: 'Buhar–Sıvı Faz Dengesi'},
    ],
    details: [
      {
        heading: '1. Atmosferik Damıtma Kolonu',
        text: 'Tuzdan arındırılmış ham petrol borulu fırında yaklaşık 360 °C’ye kadar ısıtılarak kısmen buharlaştırılır ve kulenin alt flaş bölgesine verilir. Buhar yukarı çıkarken raflardan geçip soğur; her sıcaklık basamağında kendi kaynama aralığına denk gelen kesim (dizel 250–340 °C, kerosen 180–250 °C, nafta 40–180 °C) sıvılaşarak yan çekimlerle alınır.',
      },
      {
        heading: '2. Vakum Damıtma Kolonu',
        text: 'Atmosferik kule dibinde kalan ağır kalıntıyı (> 340 °C) atmosfer basıncında daha fazla ısıtmak moleküllerin yanıp koklaşmasına yol açar. Bu nedenle dip ürün 20–50 mmHg vakum altında çalışan ikinci kuleye beslenir; düşen basınç sayesinde kaynama noktaları aşağı çekilir ve vakum gaz yağı ile bitüm/asfalt bozunmadan ayrılır.',
      },
    ],
  },
  {
    id: 'upgrading',
    step: '06',
    title: 'Dönüştürme & Saflaştırma',
    subtitle: 'Kraking, Reforming ve Hidrodesülfürizasyon',
    icon: FlaskConical,
    summary:
      'Damıtmadan doğrudan çıkan benzin miktarı ve oktan sayısı pazar ihtiyacını karşılamaz. Ağır moleküller parçalanır, zincir yapıları yeniden düzenlenir ve kükürt/azot safsızlıkları temizlenir.',
    keyParameters: [
      {label: 'FCC Sıcaklığı', value: '500 – 540 °C (Zeolit)'},
      {label: 'Reforming', value: 'Oktan 60 → 95+ RON'},
      {label: 'HDS Çıkışı', value: '< 10 ppm Kükürt (Euro 6)'},
      {label: 'Yan Ürün', value: 'H₂ ve Elementel Kükürt'},
    ],
    details: [
      {
        heading: '1. Katalitik Kraking (FCC) & Hidrokraking',
        text: 'Ağır vakum gaz yağı (~C25–C45), akışkan yataklı katalitik kraking (FCC) reaktöründe ~520 °C’de zeolit katalizörüyle temas ettirilerek benzin boyutundaki küçük moleküllere (C5–C10) ve propilen/büten gibi değerli petrokimya gazlarına parçalanır.',
      },
      {
        heading: '2. Katalitik Reforming & İzomerizasyon',
        text: 'Ham nafta çoğunlukla düşük oktanlı düz zincirli parafinler içerir. Platin katalizörlü reforming ünitesinde bu moleküller halkalı aromatiklere ve dallanmış izo-parafinlere çevrilerek yüksek oktanlı benzin bileşeni ve diğer üniteler için gerekli hidrojen (H₂) gazı üretilir.',
      },
      {
        heading: '3. Hidrodesülfürizasyon (HDS) & Kükürt Geri Kazanımı',
        text: 'Motorin, kerosen ve naftadaki kükürt bileşikleri yüksek basınçta Co-Mo/Ni-Mo katalizörleri üzerinde H₂ gazı ile tepkimeye sokularak H₂S gazına dönüştürülür. Ayrıştırılan H₂S, Claus ünitesinde katı saf kükürde çevrilir; böylece temiz, düşük emisyonlu yakıtlar elde edilir.',
      },
    ],
  },
];

export const PetroleumProductionGuide: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('formation');
  const activeStage =
    PETROLEUM_STAGES.find((s) => s.id === activeId) ?? PETROLEUM_STAGES[0];
  const ActiveIcon = activeStage.icon;

  return (
    <section
      aria-label="Ham Petrol Üretim ve Rafinasyon Süreci"
      className="rounded-xl overflow-hidden bg-white dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D]"
    >
      {/* Başlık */}
      <div className="p-6 sm:p-8 border-b border-[#DBEAFE] dark:border-[#1E3A6D] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8] mb-1">
            Süreç Rehberi · Yer Altından Rafineri Ürünlerine
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F7FF]">
            Ham Petrol Nasıl Oluşur, Çıkarılır ve Rafine Edilir?
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#BFDBFE] mt-2 leading-relaxed">
            Ham petrolün milyonlarca yıllık jeolojik oluşumundan sondaj
            mühendisliğine, tuz gidermeden atmosferik–vakum damıtma ve katalitik
            kraking işlemlerine kadar tüm üretim zincirini aşama aşama inceleyin.
          </p>
        </div>

        <div className="w-full lg:w-72 h-32 rounded-lg overflow-hidden border border-[#BFDBFE] dark:border-[#1E3A6D] bg-[#EFF6FF] dark:bg-[#061124] shrink-0 p-2">
          <PetroleumSchematicGraphic />
        </div>
      </div>

      {/* Aşama Seçim Şeridi */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-b border-[#DBEAFE] dark:border-[#1E3A6D] bg-[#EFF6FF] dark:bg-[#061124]"
        role="tablist"
        aria-label="Petrol üretim aşamaları"
      >
        {PETROLEUM_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(stage.id)}
              className={`p-3.5 text-left border-b-2 sm:border-b-0 sm:border-r last:border-r-0 border-[#DBEAFE] dark:border-[#1E3A6D] transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-white dark:bg-[#0B1C38] border-b-[#1D4ED8] sm:border-t-2 sm:border-t-[#1D4ED8] dark:sm:border-t-[#38BDF8]'
                  : 'hover:bg-white/70 dark:hover:bg-[#0B1C38]/60'
              }`}
            >
              <span
                className={`block text-[11px] font-mono font-bold tabular-nums ${
                  isSelected
                    ? 'text-[#1D4ED8] dark:text-[#38BDF8]'
                    : 'text-[#475569] dark:text-[#93C5FD]'
                }`}
              >
                {stage.step} · Aşama
              </span>
              <span className="block text-xs font-bold text-[#0F172A] dark:text-[#EFF6FF] mt-0.5 truncate">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Aktif Aşama İçeriği */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2.5 text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
              <ActiveIcon className="w-4 h-4 shrink-0" />
              <span>
                Aşama {activeStage.step} · {activeStage.subtitle}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F0F7FF]">
              {activeStage.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#334155] dark:text-[#BFDBFE]">
              {activeStage.summary}
            </p>
          </div>

          {/* Sayısal Proses Parametre Matrisi */}
          <div className="rounded-lg border border-[#BFDBFE] dark:border-[#1E3A6D] bg-[#EFF6FF] dark:bg-[#061124] grid grid-cols-2 lg:w-84 shrink-0 overflow-hidden">
            {activeStage.keyParameters.map((param, idx) => (
              <div
                key={param.label}
                className={`p-3 ${
                  idx % 2 === 0
                    ? 'border-r border-[#DBEAFE] dark:border-[#1E3A6D]'
                    : ''
                } ${
                  idx < 2 ? 'border-b border-[#DBEAFE] dark:border-[#1E3A6D]' : ''
                }`}
              >
                <span className="block text-[10px] font-mono text-[#475569] dark:text-[#93C5FD]">
                  {param.label}
                </span>
                <span className="block text-xs font-mono tabular-nums font-bold text-[#0F172A] dark:text-[#EFF6FF] mt-1">
                  {param.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Alt Teknik Adımlar */}
        <div
          className={`grid grid-cols-1 ${
            activeStage.details.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          } gap-5 pt-2`}
        >
          {activeStage.details.map((item) => (
            <div
              key={item.heading}
              className="p-5 rounded-lg bg-[#EFF6FF] dark:bg-[#061124] border border-[#BFDBFE] dark:border-[#1E3A6D] space-y-2"
            >
              <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                {item.heading}
              </h4>
              <p className="text-xs leading-relaxed text-[#334155] dark:text-[#BFDBFE]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
