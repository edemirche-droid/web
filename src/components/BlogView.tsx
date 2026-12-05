import React, {useMemo} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FlaskConical,
  Loader2,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import type {BlogCategory, BlogPost, SectionId} from '../types';
import {
  parseMarkdownBlocks,
  renderInlineFormatting,
} from '../utils/markdownParser';
import {
  BlogCardThumbnail,
  DistillationPreviewGraphic,
} from './ChemIllustrations';

interface BlogViewProps {
  posts: BlogPost[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  selectedPostId: string | null;
  onSelectPost: (id: string | null) => void;
  onNavigate: (section: SectionId) => void;
}


const UPCOMING_TRACKS: Array<{
  category: Exclude<BlogCategory, 'Tümü'>;
  summary: string;
}> = [
  {
    category: 'Ayırma İşlemleri',
    summary:
      'McCabe–Thiele grafikleri, raf verimi, yoğuşturucu–kaynatıcı seçimi ve absorpsiyon kolonları.',
  },
  {
    category: 'Termodinamik',
    summary:
      'Buhar–sıvı dengesi, Raoult yasası sapmaları, etkinlik katsayıları ve faz diyagramları.',
  },
  {
    category: 'Kütle ve Enerji Denkliği',
    summary:
      'Geri dönüş ve tasfiye akımları, sistem sınırı seçimi ve tepkimeli proses denklikleri.',
  },
  {
    category: 'Reaksiyon Mühendisliği',
    summary:
      'Kesikli, CSTR ve PFR reaktör tasarımları, hız yasaları ve seçicilik analizleri.',
  },
];

export const BlogView: React.FC<BlogViewProps> = ({
  posts,
  isLoading = false,
  error = null,
  onRetry,
  selectedPostId,
  onSelectPost,
  onNavigate,
}) => {
  const selectedPost = useMemo(
    () => posts.find((p) => p.id === selectedPostId) ?? null,
    [posts, selectedPostId],
  );

  if (selectedPost) {
    const blocks = parseMarkdownBlocks(selectedPost.content);

    return (
      <div className="bg-white dark:bg-[#090D16] min-h-[calc(100vh-8rem)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="pb-6 border-b border-[#D8DCE0] dark:border-[#1E293B]">
            <button
              type="button"
              onClick={() => onSelectPost(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141414] dark:text-[#F1F5F9] hover:text-[#B80000] dark:hover:text-[#38BDF8] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tüm Yazılara Dön</span>
            </button>
          </div>

          <article className="mt-8 bg-white dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] overflow-hidden">
            <div
              className={`${selectedPost.coverImage ? 'h-56 sm:h-72' : 'h-44 sm:h-52'} overflow-hidden border-b border-[#E2E4E6] dark:border-[#1E293B]`}
            >
              <BlogCardThumbnail
                category={selectedPost.category}
                imageUrl={selectedPost.coverImage}
                alt={selectedPost.title}
              />
            </div>

            <div className="p-6 sm:p-10 max-w-[68ch] mx-auto">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#54565A] dark:text-[#94A3B8] mb-3">
                <span className="text-[#B80000] dark:text-[#38BDF8] font-semibold">
                  {selectedPost.category}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={selectedPost.publishedAt}>
                  {new Date(selectedPost.publishedAt).toLocaleDateString(
                    'tr-TR',
                    {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    },
                  )}
                </time>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.readMinutes} dk okuma</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.author}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-white leading-tight text-balance mb-8">
                {selectedPost.title}
              </h1>

              <div className="font-serif text-[1.0625rem] leading-[1.78] text-[#272A2E] dark:text-[#D1D5DB] space-y-5">
                {blocks.map((block, index) => {
                  if (block.type === 'h2') {
                    return (
                      <h2
                        key={index}
                        className="font-sans text-xl font-bold text-[#141414] dark:text-white pt-4"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === 'h3') {
                    return (
                      <h3
                        key={index}
                        className="font-sans text-lg font-semibold text-[#141414] dark:text-white pt-2"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.type === 'formula') {
                    return (
                      <div
                        key={index}
                        className="font-mono text-sm sm:text-base font-medium text-[#141414] dark:text-[#F1F5F9] bg-[#F6F6F6] dark:bg-[#090D16] border border-[#D8DCE0] dark:border-[#1E293B] px-5 py-4 overflow-x-auto my-5"
                      >
                        {block.text}
                      </div>
                    );
                  }
                  if (block.type === 'image') {
                    return (
                      <figure
                        key={index}
                        className="my-6 border border-[#D8DCE0] dark:border-[#1E293B] bg-[#F8F9FA] dark:bg-[#090D16] overflow-hidden"
                      >
                        <img
                          src={block.url}
                          alt={block.alt || selectedPost.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full max-h-[460px] object-contain mx-auto"
                        />
                        {block.alt && (
                          <figcaption className="px-4 py-2 text-xs font-sans text-[#54565A] dark:text-[#94A3B8] border-t border-[#E2E4E6] dark:border-[#1E293B]">
                            {block.alt}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }
                  if (block.type === 'ul') {
                    return (
                      <ul key={index} className="list-disc pl-6 space-y-2">
                        {block.items.map((item, i) => (
                          <li key={i}>{renderInlineFormatting(item)}</li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.type === 'ol') {
                    return (
                      <ol key={index} className="list-decimal pl-6 space-y-2">
                        {block.items.map((item, i) => (
                          <li key={i}>{renderInlineFormatting(item)}</li>
                        ))}
                      </ol>
                    );
                  }
                  return <p key={index}>{renderInlineFormatting(block.text)}</p>;
                })}
              </div>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#090D16] min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Üst Başlık */}
        <div className="pb-5 border-b border-[#E2E4E6] dark:border-[#1E293B]">
          <div>
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#38BDF8] mb-1">
              {isLoading
                ? 'Yayın Durumu · Yükleniyor'
                : error
                  ? 'Yayın Durumu · Bağlantı Hatası'
                  : posts.length > 0
                    ? `Yayın Arşivi · ${posts.length} Yazı`
                    : 'Yayın Durumu · Hazırlanıyor'}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-[#F1F5F9]">
              Blog
            </h1>
            <p className="text-sm sm:text-base text-[#54565A] dark:text-[#94A3B8] mt-1.5">
              Kimya ve kimya mühendisliği üzerine Türkçe teknik yazılar,
              formül açıklamaları ve süreç incelemeleri.
            </p>
          </div>
        </div>

        {/* Asimetrik Ana Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 xl:col-span-9">
            {isLoading ? (
              <div className="bg-[#F8F9FA] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-8 flex items-center gap-4">
                <Loader2 className="w-5 h-5 text-[#B80000] dark:text-[#38BDF8] animate-spin shrink-0" />
                <div>
                  <p className="text-sm font-bold text-[#141414] dark:text-[#F1F5F9]">
                    Blog yazıları yükleniyor...
                  </p>
                  <p className="text-xs text-[#54565A] dark:text-[#94A3B8] mt-0.5">
                    İçerikler Google Sheets üzerinden alınıyor.
                  </p>
                </div>
              </div>
            ) : error ? (
              <div className="bg-[#F8F9FA] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] border-t-[3px] border-t-[#B80000] dark:border-t-[#38BDF8] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <AlertCircle className="w-5 h-5 text-[#B80000] dark:text-[#F87171] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-[#141414] dark:text-[#F1F5F9]">
                      Blog içerikleri alınamadı
                    </h2>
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
            ) : posts.length === 0 ? (
              <div className="space-y-6">
                {/* Yayın Alanı Bilgilendirme Kartı */}
                <div className="bg-[#F8F9FA] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] border-t-[3px] border-t-[#B80000] dark:border-t-[#38BDF8] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5">
                  <div className="w-11 h-11 bg-white dark:bg-[#090D16] border border-[#D8DCE0] dark:border-[#1E293B] text-[#B80000] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold text-[#141414] dark:text-[#F1F5F9]">
                      Blog Yazıları Henüz Hazır Değil
                    </h2>
                    <p className="text-sm leading-relaxed text-[#54565A] dark:text-[#94A3B8] max-w-2xl">
                      Bu bölümde lisans 1–3. sınıf düzeyindeki kimya ve kimya
                      mühendisliği derslerine yönelik Türkçe makaleler
                      yayımlanacaktır. Google Sheets <code>blog</code> sekmesine
                      yazı eklendikçe burada görüntülenecektir.
                    </p>
                  </div>
                </div>

                {/* Planlanan Konu Başlıkları */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {UPCOMING_TRACKS.map((track) => (
                    <div
                      key={track.category}
                      className="bg-white dark:bg-[#111827] overflow-hidden border border-[#D8DCE0] dark:border-[#1E293B] flex flex-col"
                    >
                      <div className="h-28 overflow-hidden border-b border-[#E2E4E6] dark:border-[#1E293B]">
                        <BlogCardThumbnail category={track.category} />
                      </div>
                      <div className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#54565A] dark:text-[#94A3B8]">
                          <span className="text-[#B80000] dark:text-[#38BDF8] font-semibold">
                            Planlanan Seri
                          </span>
                          <span>Hazırlanıyor</span>
                        </div>
                        <h3 className="text-base font-bold text-[#141414] dark:text-[#F1F5F9]">
                          {track.category}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#94A3B8]">
                          {track.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white dark:bg-[#111827] overflow-hidden border border-[#D8DCE0] dark:border-[#1E293B] flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-36 overflow-hidden border-b border-[#E2E4E6] dark:border-[#1E293B]">
                        <BlogCardThumbnail
                          category={post.category}
                          imageUrl={post.coverImage}
                          alt={post.title}
                        />
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#54565A] dark:text-[#94A3B8]">
                          <span className="text-[#B80000] dark:text-[#38BDF8] font-semibold">
                            {post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={post.publishedAt}>
                            {new Date(post.publishedAt).toLocaleDateString(
                              'tr-TR',
                              {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              },
                            )}
                          </time>
                        </div>

                        <h2 className="text-base font-bold text-[#141414] dark:text-[#F1F5F9] leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectPost(post.id)}
                            className="text-left hover:text-[#B80000] dark:hover:text-[#38BDF8] transition-colors cursor-pointer"
                          >
                            {post.title}
                          </button>
                        </h2>

                        <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#94A3B8] line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectPost(post.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141414] dark:text-[#F1F5F9] hover:text-[#B80000] dark:hover:text-[#38BDF8] cursor-pointer"
                      >
                        <span>Devamını oku</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[11px] font-mono text-[#54565A] dark:text-[#94A3B8]">
                        {post.readMinutes} dk
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Sağ: Simülatör Yönlendirmesi */}
          <aside className="lg:col-span-4 xl:col-span-3 bg-[#F6F6F6] dark:bg-[#111827] border border-[#D8DCE0] dark:border-[#1E293B] p-5 space-y-4">
            <div className="w-full h-28 overflow-hidden bg-white dark:bg-[#090D16] border border-[#D8DCE0] dark:border-[#1E293B]">
              <DistillationPreviewGraphic />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#B80000] dark:text-[#38BDF8]">
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Etkileşimli Laboratuvar</span>
              </div>
              <h2 className="text-base font-extrabold text-[#141414] dark:text-[#F1F5F9]">
                Damıtma Simülatörü
              </h2>
              <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#94A3B8]">
                McCabe–Thiele ikili damıtma grafiğini, ham petrol fraksiyonlama
                kulesini ve petrol üretim aşamalarını Simülatörler sayfasında
                deneyebilirsiniz.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-[#0284C7] dark:text-white dark:hover:bg-[#0369A1] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Simülatör Bölümüne Git</span>
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
};
