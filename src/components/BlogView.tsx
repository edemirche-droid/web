import React, {useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  FileText,
  FlaskConical,
  Loader2,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import {fetchGoogleDocsContent} from '../services/sheetsService';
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

  const [docViewMode, setDocViewMode] = useState<'article' | 'embed'>('article');
  const [docReloadToken, setDocReloadToken] = useState<number>(0);
  const [docsState, setDocsState] = useState<
    Record<
      string,
      {
        status: 'loading' | 'ready' | 'error';
        content?: string;
        errorMessage?: string;
        accessDenied?: boolean;
      }
    >
  >({});

  useEffect(() => {
    setDocViewMode('article');
  }, [selectedPost?.id]);

  useEffect(() => {
    if (!selectedPost?.googleDocsUrl) return;
    if (selectedPost.content && selectedPost.content.trim().length > 0) return;
    const postId = selectedPost.id;
    const docUrl = selectedPost.googleDocsUrl;

    // İlk içerik zaten varsa tekrar yükleme
    const existing = docsState[postId];
    if (docReloadToken === 0 && existing?.status === 'ready') return;

    let active = true;
    const controller = new AbortController();

    setDocsState((prev) => ({
      ...prev,
      [postId]: {status: 'loading'},
    }));

    fetchGoogleDocsContent(docUrl, controller.signal)
      .then((res) => {
        if (!active) return;
        if (res.ok && typeof res.content === 'string') {
          setDocsState((prev) => ({
            ...prev,
            [postId]: {
              status: 'ready',
              content: res.content,
            },
          }));
        } else {
          setDocsState((prev) => ({
            ...prev,
            [postId]: {
              status: 'error',
              accessDenied: Boolean(res.accessDenied),
              errorMessage:
                res.message || 'Google Docs içeriği yüklenemedi.',
            },
          }));
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setDocsState((prev) => ({
          ...prev,
          [postId]: {
            status: 'error',
            errorMessage: 'Google Docs belgesine bağlanılamadı.',
          },
        }));
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [selectedPost?.id, selectedPost?.googleDocsUrl, docReloadToken]);

  if (selectedPost) {
    const activeDocState = selectedPost.googleDocsUrl
      ? docsState[selectedPost.id]
      : undefined;

    const effectiveContent =
      selectedPost.googleDocsUrl && activeDocState?.status === 'ready'
        ? activeDocState.content || selectedPost.content
        : selectedPost.content;

    const dynamicReadMinutes =
      selectedPost.googleDocsUrl &&
      activeDocState?.status === 'ready' &&
      effectiveContent
        ? Math.max(1, Math.round(effectiveContent.trim().split(/\s+/).length / 180))
        : selectedPost.readMinutes;

    const blocks = parseMarkdownBlocks(effectiveContent);

    return (
      <div className="bg-[#061124] lab-grid-surface min-h-[calc(100vh-8rem)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="pb-6 border-b border-[#1E3A6D] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectPost(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EFF6FF] hover:text-[#38BDF8] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tüm Yazılara Dön</span>
            </button>

            {selectedPost.googleDocsUrl && (
              <div className="flex flex-wrap items-center gap-2">
                {selectedPost.googleDocsPreviewUrl && (
                  <div
                    className="inline-flex p-0.5 rounded-lg bg-[#061124] border border-[#1E3A6D]"
                    role="tablist"
                    aria-label="Belge görünüm modu"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={docViewMode === 'article'}
                      onClick={() => setDocViewMode('article')}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        docViewMode === 'article'
                          ? 'bg-[#0284C7] text-white'
                          : 'text-[#93C5FD] hover:text-white'
                      }`}
                    >
                      Okuma Modu
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={docViewMode === 'embed'}
                      onClick={() => setDocViewMode('embed')}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        docViewMode === 'embed'
                          ? 'bg-[#0284C7] text-white'
                          : 'text-[#93C5FD] hover:text-white'
                      }`}
                    >
                      Google Docs Görünümü
                    </button>
                  </div>
                )}

                <a
                  href={selectedPost.googleDocsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border border-[#1E3A6D] bg-[#0B1C38] text-[#BAE6FD] hover:border-[#38BDF8] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Google Docs&apos;ta Aç</span>
                </a>
              </div>
            )}
          </div>

          <article className="mt-8 rounded-2xl bg-[#0B1C38]/95 border border-[#1E3A6D] overflow-hidden">
            <div
              className={`${selectedPost.coverImage ? 'h-64 sm:h-80 lg:h-96' : 'h-48 sm:h-56'} overflow-hidden border-b border-[#1E3A6D]`}
            >
              <BlogCardThumbnail
                category={selectedPost.category}
                imageUrl={selectedPost.coverImage}
                alt={selectedPost.title}
              />
            </div>

            <div className="p-6 sm:p-10 lg:px-14 lg:py-12">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#93C5FD] mb-4">
                <span className="text-[#38BDF8] font-semibold">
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
                <span>{dynamicReadMinutes} dk okuma</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.author}</span>
                {selectedPost.googleDocsUrl && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#38BDF8]">
                      <FileText className="w-3 h-3" />
                      Google Docs
                    </span>
                  </>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#F0F7FF] leading-[1.15] text-balance pb-6 mb-8 border-b border-[#1E3A6D]">
                {selectedPost.title}
              </h1>

              {selectedPost.googleDocsUrl && docViewMode === 'embed' && selectedPost.googleDocsPreviewUrl ? (
                <div className="rounded-xl overflow-hidden border border-[#1E3A6D] bg-[#061124]">
                  <iframe
                    src={selectedPost.googleDocsPreviewUrl}
                    title={selectedPost.title}
                    className="w-full h-[760px] bg-white"
                    loading="lazy"
                  />
                </div>
              ) : selectedPost.googleDocsUrl && activeDocState?.status === 'loading' ? (
                <div className="rounded-xl bg-[#061124] border border-[#1E3A6D] p-6 flex items-center gap-3.5">
                  <Loader2 className="w-5 h-5 text-[#38BDF8] animate-spin shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-[#F0F7FF]">
                      Google Docs belgesi yükleniyor...
                    </p>
                    <p className="text-xs text-[#93C5FD] mt-0.5">
                      Yazının tam metni bağlı belgeden alınıyor.
                    </p>
                  </div>
                </div>
              ) : selectedPost.googleDocsUrl && activeDocState?.status === 'error' ? (
                <div className="space-y-5">
                  <div className="rounded-xl bg-[#061124] border border-[#1E3A6D] p-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-[#F0F7FF]">
                          {activeDocState.accessDenied
                            ? 'Google Docs paylaşım izni gerekli'
                            : 'Google Docs metni doğrudan çekilemedi'}
                        </p>
                        <p className="text-xs text-[#BAE6FD] leading-relaxed">
                          {activeDocState.errorMessage}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setDocReloadToken((n) => n + 1)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#0284C7] text-white hover:bg-[#38BDF8] hover:text-[#061124] transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Tekrar Dene</span>
                      </button>
                      <a
                        href={selectedPost.googleDocsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#1E3A6D] bg-[#0B1C38] text-[#EFF6FF] hover:border-[#38BDF8] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>Belgeyi Yeni Sekmede Aç</span>
                      </a>
                    </div>
                  </div>

                  {selectedPost.googleDocsPreviewUrl && (
                    <div className="rounded-xl overflow-hidden border border-[#1E3A6D] bg-[#061124]">
                      <iframe
                        src={selectedPost.googleDocsPreviewUrl}
                        title={selectedPost.title}
                        className="w-full h-[700px] bg-white"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="font-sans text-[1.0625rem] leading-[1.82] text-[#DBEAFE] space-y-5">
                  {blocks.map((block, index) => {
                    if (block.type === 'h2') {
                      return (
                        <h2
                          key={index}
                          className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-white pt-6 pb-2.5 border-b border-[#1E3A6D]"
                        >
                          {renderInlineFormatting(block.text)}
                        </h2>
                      );
                    }
                    if (block.type === 'h3') {
                      return (
                        <h3
                          key={index}
                          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#7DD3FC] pt-4"
                        >
                          {renderInlineFormatting(block.text)}
                        </h3>
                      );
                    }
                    if (block.type === 'hr') {
                      return (
                        <hr
                          key={index}
                          className="border-[#1E3A6D] my-6"
                        />
                      );
                    }
                    if (block.type === 'quote') {
                      return (
                        <blockquote
                          key={index}
                          className="rounded-xl bg-[#061124] border border-[#1E3A6D] px-6 py-4 text-sm sm:text-base italic text-[#BAE6FD]"
                        >
                          {renderInlineFormatting(block.text)}
                        </blockquote>
                      );
                    }
                    if (block.type === 'formula') {
                      return (
                        <div
                          key={index}
                          className="rounded-xl font-mono text-sm sm:text-base font-medium text-[#EFF6FF] bg-[#061124] border border-[#1E3A6D] px-5 py-4 overflow-x-auto my-5"
                        >
                          {block.text}
                        </div>
                      );
                    }
                    if (block.type === 'image') {
                      return (
                        <figure
                          key={index}
                          className="my-6 rounded-xl border border-[#1E3A6D] bg-[#061124] overflow-hidden"
                        >
                          <img
                            src={block.url}
                            alt={block.alt || selectedPost.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full max-h-[520px] object-contain mx-auto"
                          />
                          {block.alt && (
                            <figcaption className="px-4 py-2 text-xs font-sans text-[#93C5FD] border-t border-[#1E3A6D]">
                              {block.alt}
                            </figcaption>
                          )}
                        </figure>
                      );
                    }
                    if (block.type === 'ul') {
                      return (
                        <ul
                          key={index}
                          className="list-disc pl-6 space-y-2.5 marker:text-[#38BDF8] rounded-xl bg-[#061124]/60 border border-[#1E3A6D]/80 p-5 sm:px-7"
                        >
                          {block.items.map((item, idx) => (
                            <li key={idx}>{renderInlineFormatting(item)}</li>
                          ))}
                        </ul>
                      );
                    }
                    if (block.type === 'ol') {
                      return (
                        <ol
                          key={index}
                          className="list-decimal pl-7 space-y-2.5 marker:text-[#38BDF8] marker:font-mono marker:font-semibold rounded-xl bg-[#061124]/60 border border-[#1E3A6D]/80 p-5 sm:px-7"
                        >
                          {block.items.map((item, idx) => (
                            <li key={idx}>{renderInlineFormatting(item)}</li>
                          ))}
                        </ol>
                      );
                    }
                    return <p key={index}>{renderInlineFormatting(block.text)}</p>;
                  })}
                </div>
              )}
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FBFF] dark:bg-[#061124] lab-grid-surface min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Üst Başlık */}
        <div className="pb-5 border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
          <div>
            <p className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8] mb-1">
              {isLoading
                ? 'Yayın Durumu · Yükleniyor'
                : error
                  ? 'Yayın Durumu · Bağlantı Hatası'
                  : posts.length > 0
                    ? `Yayın Arşivi · ${posts.length} Yazı`
                    : 'Yayın Durumu · Hazırlanıyor'}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F7FF]">
              Blog
            </h1>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#BFDBFE] mt-1.5">
              Kimya ve kimya mühendisliği üzerine Türkçe teknik yazılar,
              formül açıklamaları ve süreç incelemeleri.
            </p>
          </div>
        </div>

        {/* Asimetrik Ana Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 xl:col-span-9">
            {isLoading ? (
              <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] p-8 flex items-center gap-4">
                <Loader2 className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8] animate-spin shrink-0" />
                <div>
                  <p className="text-sm font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                    Blog yazıları yükleniyor...
                  </p>
                  <p className="text-xs text-[#475569] dark:text-[#93C5FD] mt-0.5">
                    İçerikler Google Sheets üzerinden alınıyor.
                  </p>
                </div>
              </div>
            ) : error ? (
              <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] border-t-[3px] border-t-[#1D4ED8] dark:border-t-[#38BDF8] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <AlertCircle className="w-5 h-5 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                      Blog içerikleri alınamadı
                    </h2>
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
            ) : posts.length === 0 ? (
              <div className="space-y-6">
                {/* Yayın Alanı Bilgilendirme Kartı */}
                <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] border-t-[3px] border-t-[#1D4ED8] dark:border-t-[#38BDF8] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5">
                  <div className="w-11 h-11 rounded-lg bg-white dark:bg-[#061124] border border-[#BFDBFE] dark:border-[#1E3A6D] text-[#1D4ED8] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                      Blog Yazıları Henüz Hazır Değil
                    </h2>
                    <p className="text-sm leading-relaxed text-[#475569] dark:text-[#BFDBFE] max-w-2xl">
                      Bu bölümde lisans 1–3. sınıf düzeyindeki kimya ve kimya
                      mühendisliği derslerine yönelik Türkçe makaleler
                      yayımlanacaktır. Google Sheets <code>blog</code> sekmesine
                      yazı ve fotoğraf bağlantısı eklendikçe burada
                      görüntülenecektir.
                    </p>
                  </div>
                </div>

                {/* Planlanan Konu Başlıkları */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {UPCOMING_TRACKS.map((track) => (
                    <div
                      key={track.category}
                      className="rounded-xl bg-white dark:bg-[#0B1C38] overflow-hidden border border-[#BFDBFE] dark:border-[#1E3A6D] flex flex-col"
                    >
                      <div className="h-28 overflow-hidden border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
                        <BlogCardThumbnail category={track.category} />
                      </div>
                      <div className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#475569] dark:text-[#93C5FD]">
                          <span className="text-[#1D4ED8] dark:text-[#38BDF8] font-semibold">
                            Planlanan Seri
                          </span>
                          <span>Hazırlanıyor</span>
                        </div>
                        <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F0F7FF]">
                          {track.category}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#475569] dark:text-[#BFDBFE]">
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
                    className="rounded-xl bg-white dark:bg-[#0B1C38] overflow-hidden border border-[#BFDBFE] dark:border-[#1E3A6D] flex flex-col justify-between transition-colors hover:border-[#1D4ED8] dark:hover:border-[#38BDF8]"
                  >
                    <div>
                      <div className="h-36 overflow-hidden border-b border-[#DBEAFE] dark:border-[#1E3A6D]">
                        <BlogCardThumbnail
                          category={post.category}
                          imageUrl={post.coverImage}
                          alt={post.title}
                        />
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#93C5FD]">
                          <span className="text-[#1D4ED8] dark:text-[#38BDF8] font-semibold">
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

                        <h2 className="text-base font-bold text-[#0F172A] dark:text-[#F0F7FF] leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectPost(post.id)}
                            className="text-left hover:text-[#1D4ED8] dark:hover:text-[#38BDF8] transition-colors cursor-pointer"
                          >
                            {post.title}
                          </button>
                        </h2>

                        <p className="text-xs leading-relaxed text-[#475569] dark:text-[#BFDBFE] line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectPost(post.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#EFF6FF] hover:text-[#1D4ED8] dark:hover:text-[#38BDF8] cursor-pointer"
                      >
                        <span>Devamını oku</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[11px] font-mono text-[#475569] dark:text-[#93C5FD]">
                        {post.readMinutes} dk
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Sağ: Simülatör Yönlendirmesi */}
          <aside className="lg:col-span-4 xl:col-span-3 rounded-xl bg-[#EFF6FF] dark:bg-[#0B1C38] border border-[#BFDBFE] dark:border-[#1E3A6D] p-5 space-y-4">
            <div className="w-full h-32 rounded-lg overflow-hidden bg-white dark:bg-[#061124] border border-[#BFDBFE] dark:border-[#1E3A6D] p-2">
              <DistillationPreviewGraphic />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Etkileşimli Laboratuvar</span>
              </div>
              <h2 className="text-base font-extrabold text-[#0F172A] dark:text-[#F0F7FF]">
                Damıtma Simülatörü
              </h2>
              <p className="text-xs leading-relaxed text-[#475569] dark:text-[#BFDBFE]">
                McCabe–Thiele ikili damıtma grafiğini, ham petrol fraksiyonlama
                kulesini ve petrol üretim aşamalarını Simülatörler sayfasında
                deneyebilirsiniz.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#0284C7] dark:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#061124] transition-colors cursor-pointer"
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
