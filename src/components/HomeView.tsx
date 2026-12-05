import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  Loader2,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import type {BlogPost, SectionId} from '../types';
import {
  BlogCardThumbnail,
  DistillationPreviewGraphic,
  HeroScientificPfdIllustration,
  PetroleumSchematicGraphic,
} from './ChemIllustrations';

interface HomeViewProps {
  posts: BlogPost[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onNavigate: (section: SectionId) => void;
  onOpenPost: (postId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  posts,
  isLoading = false,
  error = null,
  onRetry,
  onNavigate,
  onOpenPost,
}) => {
  const recentPosts = posts.slice(0, 3);

  const pillars = [
    {
      num: '01',
      formula: 'F = D + B',
      title: 'Proses Temelleri',
      desc: 'Kütle–enerji denkliği, buhar–sıvı faz dengesi ve taşınım ilkeleri',
      icon: FlaskConical,
      action: () => onNavigate('blog'),
    },
    {
      num: '02',
      formula: 'y* = αx / [1+(α−1)x]',
      title: 'Damıtma Simülatörü',
      desc: 'Etkileşimli McCabe–Thiele ikili damıtma ve ham petrol ayrımsal damıtma simülatörü',
      icon: SlidersHorizontal,
      action: () => onNavigate('simulator'),
    },
    {
      num: '03',
      formula: 'ΔG = ΔH − TΔS',
      title: 'Teknik Blog',
      desc: 'Kimya mühendisliği makaleleri, petrol rafinasyon süreçleri ve ders notları',
      icon: BookOpen,
      action: () => onNavigate('blog'),
    },
    {
      num: '04',
      formula: 'N_min = ln(S) / ln(α)',
      title: 'Mühendislik Disiplini',
      desc: 'SI birim tutarlılığı, açık formül dokümantasyonu ve deneysel doğrulama',
      icon: Compass,
      action: () => onNavigate('simulator'),
    },
  ];

  return (
    <div className="bg-[#F8FBFF] dark:bg-[#061124]">
      {/* Mavi Mühendislik & Proses Laboratuvarı Hero Bölümü */}
      <section className="relative bg-[#F8FBFF] dark:bg-[#061124] lab-grid-surface border-b border-[#BFDBFE] dark:border-[#1E3A6D] py-10 lg:py-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono font-semibold tracking-wide text-[#1D4ED8] dark:text-[#38BDF8]">
                Kimya Mühendisliği · Proses Modelleme ve Açık Bilim
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold tracking-tight leading-[1.12] text-balance text-[#0F172A] dark:text-[#F0F7FF]">
                Teoriden pratiğe,
                <br />
                kimya mühendisliğini
                <br />
                <span className="text-[#1D4ED8] dark:text-[#38BDF8]">
                  deneyerek anla.
                </span>
              </h1>

              <p className="text-base sm:text-[1.0625rem] leading-relaxed text-[#334155] dark:text-[#BFDBFE] max-w-[52ch] no-underline italic border-[#dae9ed]">
                ChemUnity; kimya ve kimya mühendisliği öğrencileri için
                hazırlanmış ücretsiz, Türkçe ve bilimsel bir çalışma ortamıdır.
                Damıtma simülatörü, petrol üretim rehberi ve teknik blog
                arşivimizle teoriyi pratikle birleştirir.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('simulator')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#0284C7] dark:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#061124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Damıtma Simülatörünü Aç</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-[#93C5FD] dark:border-[#1E3A6D] bg-white dark:bg-[#0B1C38] text-[#0F172A] dark:text-[#EFF6FF] hover:bg-[#EFF6FF] dark:hover:bg-[#11274D] dark:hover:border-[#38BDF8]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Bloga Göz At</span>
                </button>
              </div>

              {/* Kompakt Teknik Kalibrasyon & Kapsam Şeridi */}
              <div className="pt-4 mt-2 border-t border-[#DBEAFE] dark:border-[#1E3A6D] grid grid-cols-3 gap-4 max-w-xl">
                <div>
                  <span className="block text-[11px] font-mono text-[#475569] dark:text-[#93C5FD]">
                    VLE Çözücü
                  </span>
                  <span className="block text-xs font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#EFF6FF] mt-0.5">
                    McCabe–Thiele
                  </span>
                </div>
                <div className="border-l border-[#DBEAFE] dark:border-[#1E3A6D] pl-4">
                  <span className="block text-[11px] font-mono text-[#475569] dark:text-[#93C5FD]">
                    Rafineri Kulesi
                  </span>
                  <span className="block text-xs font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#EFF6FF] mt-0.5">
                    5 Kesim · 320–400 °C
                  </span>
                </div>
                <div className="border-l border-[#DBEAFE] dark:border-[#1E3A6D] pl-4">
                  <span className="block text-[11px] font-mono text-[#475569] dark:text-[#93C5FD]">
                    Birim Sistemi
                  </span>
                  <span className="block text-xs font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#EFF6FF] mt-0.5">
                    SI / Mol Kesri
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <HeroScientificPfdIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Platform Kapsamı — Mavi Mühendislik Matrisi */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
        <div className="mb-6 pb-3 border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
          <p className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8] mb-1">
            01. Mimari ve Yaklaşım
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F7FF]">
            Platform Yapısı
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#93C5FD] mt-1">
            Temel kimya mühendisliği dersleri için açık kaynaklı teknik
            dokümantasyon ve matematiksel modelleme standartları.
          </p>
        </div>

        <div className="rounded-xl border border-[#BFDBFE] dark:border-[#1E3A6D] bg-white dark:bg-[#0B1C38] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DBEAFE] dark:divide-[#1E3A6D]">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.num}
                type="button"
                onClick={item.action}
                className="p-5 text-left transition-colors hover:bg-[#EFF6FF] dark:hover:bg-[#11274D] cursor-pointer flex flex-col justify-between min-h-[168px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-base font-bold tabular-nums text-[#1D4ED8] dark:text-[#38BDF8]">
                      {item.num}
                    </span>
                    <span className="block text-[11px] font-mono tabular-nums text-[#475569] dark:text-[#93C5FD] mt-0.5">
                      {item.formula}
                    </span>
                  </div>
                  <Icon className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />
                </div>
                <div className="pt-5">
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#BFDBFE] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* İki Kartlı Teknik Şema Vitrini */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden border border-[#BFDBFE] dark:border-[#1E3A6D] bg-white dark:bg-[#0B1C38] grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <div className="sm:col-span-5 bg-[#EFF6FF] dark:bg-[#061124] border-b sm:border-b-0 sm:border-r border-[#DBEAFE] dark:border-[#1E3A6D] p-3 flex items-center justify-center min-h-[150px]">
              <DistillationPreviewGraphic />
            </div>
            <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8] tabular-nums">
                  Modül A · α ∈ [1.1, 5.0] · R = L/D · N_min
                </p>
                <h3 className="text-base font-extrabold text-[#0F172A] dark:text-[#F0F7FF]">
                  Etkileşimli Damıtma Simülatörü
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#BFDBFE] leading-relaxed">
                  Bağıl uçuculuk, geri akış oranı ve besleme bileşimini
                  değiştirerek teorik raf sayısını anında görün ve CSV çıktısı
                  alın.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('simulator')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#0284C7] dark:hover:bg-[#38BDF8] dark:hover:text-[#061124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Simülatörü Aç</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#BFDBFE] dark:border-[#1E3A6D] bg-white dark:bg-[#0B1C38] grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <div className="sm:col-span-5 bg-[#EFF6FF] dark:bg-[#061124] border-b sm:border-b-0 sm:border-r border-[#DBEAFE] dark:border-[#1E3A6D] p-3 flex items-center justify-center min-h-[150px]">
              <PetroleumSchematicGraphic />
            </div>
            <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8] tabular-nums">
                  Modül B · 350–370 °C Atmosferik · 20–50 mmHg Vakum
                </p>
                <h3 className="text-base font-extrabold text-[#0F172A] dark:text-[#F0F7FF]">
                  Ham Petrol Üretimi &amp; Fraksiyonlama
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#BFDBFE] leading-relaxed">
                  Jeolojik oluşumdan elektrostatik tuz gidermeye, atmosferik–vakum
                  damıtmadan katalitik krakinge tüm rafineri zinciri.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('simulator')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold border border-[#93C5FD] dark:border-[#1E3A6D] bg-[#EFF6FF] dark:bg-[#061124] text-[#1D4ED8] dark:text-[#38BDF8] hover:bg-[#1D4ED8] hover:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#061124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Rehberi İncele</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Bölümü */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 pb-3 border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
          <div>
            <p className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8] mb-1">
              02. Yayın Arşivi
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F7FF]">
              Blog
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#93C5FD] mt-1">
              Temel kimya mühendisliği kavramları, termodinamik notları ve
              süreç incelemeleri.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Blog Bölümüne Git →
          </button>
        </div>

        {isLoading ? (
          <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] p-6 sm:p-8 flex items-center gap-4">
            <Loader2 className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8] animate-spin shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                Blog yazıları yükleniyor...
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#93C5FD] mt-0.5">
                İçerikler Google Sheets üzerinden alınıyor.
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] border-t-[3px] border-t-[#1D4ED8] dark:border-t-[#38BDF8] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <AlertCircle className="w-5 h-5 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                  Blog içerikleri şu anda yüklenemedi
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
        ) : recentPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="rounded-xl bg-white dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#1D4ED8] dark:hover:border-[#38BDF8]"
              >
                <div>
                  <div className="h-40 overflow-hidden border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
                    <BlogCardThumbnail
                      category={post.category}
                      imageUrl={post.coverImage}
                      alt={post.title}
                    />
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569] dark:text-[#93C5FD]">
                      <span className="text-[#1D4ED8] dark:text-[#38BDF8] font-semibold">
                        {post.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString('tr-TR', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </time>
                    </div>

                    <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F0F7FF] leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenPost(post.id)}
                        className="text-left hover:text-[#1D4ED8] dark:hover:text-[#38BDF8] transition-colors cursor-pointer"
                      >
                        {post.title}
                      </button>
                    </h3>

                    <p className="text-xs leading-relaxed text-[#475569] dark:text-[#BFDBFE] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onOpenPost(post.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#EFF6FF] hover:text-[#1D4ED8] dark:hover:text-[#38BDF8] cursor-pointer"
                  >
                    <span>Devamını oku</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                Yayın Durumu · Hazırlanıyor
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                Blog yazıları henüz yayımlanmadı
              </h3>
              <p className="text-sm text-[#475569] dark:text-[#BFDBFE] leading-relaxed">
                Ayırma işlemleri, termodinamik, kütle–enerji denkliği ve
                reaksiyon mühendisliği üzerine yazılarımız eklendikçe burada
                listelenecektir.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#0284C7] dark:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#061124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Blog Sayfasını İncele</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
