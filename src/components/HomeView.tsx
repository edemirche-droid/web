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
  ChemAtomLogo,
  HeroScientificPfdIllustration,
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
      title: 'Proses Temelleri',
      desc: 'Kütle–enerji denkliği, buhar–sıvı faz dengesi ve taşınım ilkeleri',
      topRule: 'border-t-[#B80000]',
      icon: FlaskConical,
      action: () => onNavigate('blog'),
    },
    {
      num: '02',
      title: 'Simülatör Bölümü',
      desc: 'Geliştirme aşamasında · Etkileşimli kimya mühendisliği simülatör kataloğu',
      topRule: 'border-t-[#141414] dark:border-t-white',
      icon: SlidersHorizontal,
      action: () => onNavigate('simulator'),
    },
    {
      num: '03',
      title: 'Teknik Blog',
      desc: 'Hazırlanıyor · Kimya mühendisliği makaleleri ve kuramsal ders notları',
      topRule: 'border-t-[#141414] dark:border-t-white',
      icon: BookOpen,
      action: () => onNavigate('blog'),
    },
    {
      num: '04',
      title: 'Mühendislik Disiplini',
      desc: 'SI birim tutarlılığı, açık formül dokümantasyonu ve deneysel doğrulama',
      topRule: 'border-t-[#B80000]',
      icon: Compass,
      action: () => onNavigate('simulator'),
    },
  ];

  return (
    <div className="bg-white dark:bg-[#121314]">
      {/* Temiz Beyaz Bilimsel Editoryal Hero Bölümü */}
      <section className="bg-white dark:bg-[#121314] lab-grid-surface border-b border-[#D8DCE0] dark:border-[#2A2C30] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono font-semibold tracking-wide text-[#B80000] dark:text-[#F87171]">
                Kimya Mühendisliği · Açık Bilim ve Proses Modelleme
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.15rem] font-semibold tracking-tight leading-[1.12] text-balance text-[#141414] dark:text-white">
                Teoriden pratiğe,
                <br />
                kimya mühendisliğini
                <br />
                <span className="text-[#B80000] dark:text-[#F87171]">
                  deneyerek anla.
                </span>
              </h1>

              <p className="text-base sm:text-[1.0625rem] leading-relaxed text-[#3F4347] dark:text-[#D1D5DB] max-w-[52ch] no-underline italic border-[#dae9ed]">
                ChemUnity; kimya ve kimya mühendisliği öğrencileri için
                hazırlanmış ücretsiz, Türkçe ve bilimsel bir çalışma ortamıdır.
                Simülatör altyapımız ve teknik blog arşivimiz şu anda
                hazırlanmakta olup aşamalı olarak yayımlanacaktır.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('simulator')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-white dark:text-[#141414] dark:hover:bg-[#E5E7EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Simülatör Bölümünü İncele</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-[#C6CACF] dark:border-[#3F4347] bg-white dark:bg-[#1A1B1D] text-[#141414] dark:text-white hover:bg-[#F6F6F6] dark:hover:bg-[#242629] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Bloga Göz At</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <HeroScientificPfdIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Platform Kapsamı */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
        <div className="mb-7 pb-3 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
          <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171] mb-1">
            01. Mimari ve Yaklaşım
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#141414] dark:text-white">
            Platform Yapısı
          </h2>
          <p className="text-sm text-[#54565A] dark:text-[#A1A5AB] mt-1">
            Temel kimya mühendisliği dersleri için açık kaynaklı teknik
            dokümantasyon ve matematiksel modelleme standartları.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.num}
                type="button"
                onClick={item.action}
                className={`bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] ${item.topRule} p-5 text-left transition-colors hover:bg-white dark:hover:bg-[#202224] hover:border-[#141414] dark:hover:border-white cursor-pointer flex flex-col justify-between min-h-[144px]`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xl font-bold tabular-nums text-[#B80000] dark:text-[#F87171]">
                    {item.num}
                  </span>
                  <Icon className="w-5 h-5 text-[#141414] dark:text-[#D1D5DB]" />
                </div>
                <div className="pt-4">
                  <h3 className="text-base font-bold text-[#141414] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sade Bilgilendirme Bandı */}
        <div className="mt-8 bg-[#F6F6F6] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#B80000] px-6 py-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <ChemAtomLogo
              className="w-10 h-10 shrink-0 dark:hidden"
              variant="dark"
            />
            <ChemAtomLogo
              className="w-10 h-10 shrink-0 hidden dark:block"
              variant="light"
            />
            <div>
              <h3 className="text-base font-bold text-[#141414] dark:text-white">
                Simülatör modülleri ve teknik yazılar hazırlanıyor
              </h3>
              <p className="text-xs sm:text-sm text-[#54565A] dark:text-[#A1A5AB] mt-0.5">
                Simülatör bölümünde planlanan birim işlem modüllerini, temel
                termodinamik denklemleri ve parametre sözlüğünü inceleyebilirsiniz.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('simulator')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#B80000] text-white hover:bg-[#960000] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Simülatör Detayları</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Blog Bölümü */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 pb-3 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
          <div>
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171] mb-1">
              02. Yayın Arşivi
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#141414] dark:text-white">
              Blog
            </h2>
            <p className="text-sm text-[#54565A] dark:text-[#A1A5AB] mt-1">
              Temel kimya mühendisliği kavramları, termodinamik notları ve
              süreç incelemeleri.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="text-xs font-bold text-[#B80000] dark:text-[#F87171] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Blog Bölümüne Git →
          </button>
        </div>

        {isLoading ? (
          <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] p-6 sm:p-8 flex items-center gap-4">
            <Loader2 className="w-5 h-5 text-[#B80000] dark:text-[#F87171] animate-spin shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-[#141414] dark:text-white">
                Blog yazıları yükleniyor...
              </h3>
              <p className="text-xs text-[#54565A] dark:text-[#A1A5AB] mt-0.5">
                İçerikler Google Sheets üzerinden alınıyor.
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#B80000] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <AlertCircle className="w-5 h-5 text-[#B80000] dark:text-[#F87171] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#141414] dark:text-white">
                  Blog içerikleri şu anda yüklenemedi
                </h3>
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
        ) : recentPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 overflow-hidden border-b border-[#E2E4E6] dark:border-[#2A2C30]">
                    <BlogCardThumbnail
                      category={post.category}
                      imageUrl={post.coverImage}
                      alt={post.title}
                    />
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#54565A] dark:text-[#A1A5AB]">
                      <span className="text-[#B80000] dark:text-[#F87171] font-semibold">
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

                    <h3 className="text-base font-bold text-[#141414] dark:text-white leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenPost(post.id)}
                        className="text-left hover:text-[#B80000] dark:hover:text-[#F87171] transition-colors cursor-pointer"
                      >
                        {post.title}
                      </button>
                    </h3>

                    <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#A1A5AB] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onOpenPost(post.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141414] dark:text-white hover:text-[#B80000] dark:hover:text-[#F87171] cursor-pointer"
                  >
                    <span>Devamını oku</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
                Yayın Durumu · Hazırlanıyor
              </div>
              <h3 className="text-lg font-bold text-[#141414] dark:text-white">
                Blog yazıları henüz yayımlanmadı
              </h3>
              <p className="text-sm text-[#54565A] dark:text-[#A1A5AB] leading-relaxed">
                Ayırma işlemleri, termodinamik, kütle–enerji denkliği ve
                reaksiyon mühendisliği üzerine yazılarımız eklendikçe burada
                listelenecektir.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-white dark:text-[#141414] dark:hover:bg-[#E5E7EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
