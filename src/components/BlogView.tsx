import React, {useMemo, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FlaskConical,
  Search,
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
  selectedPostId: string | null;
  onSelectPost: (id: string | null) => void;
  onNavigate: (section: SectionId) => void;
}

const CATEGORIES: BlogCategory[] = [
  'Tümü',
  'Ayırma İşlemleri',
  'Termodinamik',
  'Kütle ve Enerji Denkliği',
  'Reaksiyon Mühendisliği',
  'Laboratuvar',
];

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
  selectedPostId,
  onSelectPost,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedPost = useMemo(
    () => posts.find((p) => p.id === selectedPostId) ?? null,
    [posts, selectedPostId],
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return posts.filter((post) => {
      const catMatch =
        activeCategory === 'Tümü' || post.category === activeCategory;
      const textMatch =
        !q ||
        post.title.toLocaleLowerCase('tr-TR').includes(q) ||
        post.excerpt.toLocaleLowerCase('tr-TR').includes(q) ||
        post.content.toLocaleLowerCase('tr-TR').includes(q);
      return catMatch && textMatch;
    });
  }, [posts, activeCategory, searchQuery]);

  if (selectedPost) {
    const blocks = parseMarkdownBlocks(selectedPost.content);

    return (
      <div className="bg-white dark:bg-[#121314] min-h-[calc(100vh-8rem)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="pb-6 border-b border-[#D8DCE0] dark:border-[#2A2C30]">
            <button
              type="button"
              onClick={() => onSelectPost(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141414] dark:text-white hover:text-[#B80000] dark:hover:text-[#F87171] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tüm Yazılara Dön</span>
            </button>
          </div>

          <article className="mt-8 bg-white dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] overflow-hidden">
            <div className="h-44 sm:h-52 overflow-hidden border-b border-[#E2E4E6] dark:border-[#2A2C30]">
              <BlogCardThumbnail category={selectedPost.category} />
            </div>

            <div className="p-6 sm:p-10 max-w-[68ch] mx-auto">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#54565A] dark:text-[#A1A5AB] mb-3">
                <span className="text-[#B80000] dark:text-[#F87171] font-semibold">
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
                        className="font-mono text-sm sm:text-base font-medium text-[#141414] dark:text-[#F3F4F6] bg-[#F6F6F6] dark:bg-[#121314] border border-[#D8DCE0] dark:border-[#2A2C30] px-5 py-4 overflow-x-auto my-5"
                      >
                        {block.text}
                      </div>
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
    <div className="bg-white dark:bg-[#121314] min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Üst Başlık ve Arama Çubuğu */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-[#E2E4E6] dark:border-[#2A2C30]">
          <div>
            <p className="text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171] mb-1">
              Yayın Durumu · Hazırlanıyor
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-white">
              Blog
            </h1>
            <p className="text-sm sm:text-base text-[#54565A] dark:text-[#A1A5AB] mt-1.5">
              Kimya ve kimya mühendisliği üzerine Türkçe teknik yazılar,
              formül açıklamaları ve süreç incelemeleri.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="blog-search" className="sr-only">
              Blog yazılarında ara
            </label>
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Yazılarda ara..."
              className="w-full pl-4 pr-10 py-2.5 text-sm bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] text-[#141414] dark:text-white"
            />
            <Search className="w-4 h-4 text-[#54565A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Kategori Filtre Çubuğu */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Kategori filtresi"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#141414] text-white dark:bg-white dark:text-[#141414]'
                    : 'bg-[#F6F6F6] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] text-[#3F4347] dark:text-[#D1D5DB] hover:border-[#141414] dark:hover:border-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asimetrik Ana Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 xl:col-span-9">
            {posts.length === 0 ? (
              <div className="space-y-6">
                {/* Yayın Alanı Bilgilendirme Kartı */}
                <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] border-t-[3px] border-t-[#B80000] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5">
                  <div className="w-11 h-11 bg-white dark:bg-[#121314] border border-[#D8DCE0] dark:border-[#2A2C30] text-[#B80000] dark:text-[#F87171] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold text-[#141414] dark:text-white">
                      Blog Yazıları Henüz Hazır Değil
                    </h2>
                    <p className="text-sm leading-relaxed text-[#54565A] dark:text-[#A1A5AB] max-w-2xl">
                      Bu bölümde lisans 1–3. sınıf düzeyindeki kimya ve kimya
                      mühendisliği derslerine yönelik Türkçe makaleler
                      yayımlanacaktır. Yazılar eklendikçe kategori ve arama
                      filtreleriyle burada görüntülenecektir.
                    </p>
                  </div>
                </div>

                {/* Planlanan Konu Başlıkları */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {UPCOMING_TRACKS.filter(
                    (track) =>
                      activeCategory === 'Tümü' ||
                      track.category === activeCategory,
                  ).map((track) => (
                    <div
                      key={track.category}
                      className="bg-white dark:bg-[#1A1B1D] overflow-hidden border border-[#D8DCE0] dark:border-[#2A2C30] flex flex-col"
                    >
                      <div className="h-28 overflow-hidden border-b border-[#E2E4E6] dark:border-[#2A2C30]">
                        <BlogCardThumbnail category={track.category} />
                      </div>
                      <div className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#54565A] dark:text-[#A1A5AB]">
                          <span className="text-[#B80000] dark:text-[#F87171] font-semibold">
                            Planlanan Seri
                          </span>
                          <span>Hazırlanıyor</span>
                        </div>
                        <h3 className="text-base font-bold text-[#141414] dark:text-white">
                          {track.category}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#A1A5AB]">
                          {track.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white dark:bg-[#1A1B1D] overflow-hidden border border-[#D8DCE0] dark:border-[#2A2C30] flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-36 overflow-hidden border-b border-[#E2E4E6] dark:border-[#2A2C30]">
                        <BlogCardThumbnail category={post.category} />
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#54565A] dark:text-[#A1A5AB]">
                          <span className="text-[#B80000] dark:text-[#F87171] font-semibold">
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

                        <h2 className="text-base font-bold text-[#141414] dark:text-white leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectPost(post.id)}
                            className="text-left hover:text-[#B80000] dark:hover:text-[#F87171] transition-colors cursor-pointer"
                          >
                            {post.title}
                          </button>
                        </h2>

                        <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#A1A5AB] line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectPost(post.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141414] dark:text-white hover:text-[#B80000] dark:hover:text-[#F87171] cursor-pointer"
                      >
                        <span>Devamını oku</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[11px] font-mono text-[#54565A] dark:text-[#A1A5AB]">
                        {post.readMinutes} dk
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-[#F8F9FA] dark:bg-[#1A1B1D] border border-dashed border-[#D8DCE0] dark:border-[#2A2C30] p-12 text-center space-y-2">
                <p className="text-sm font-bold text-[#141414] dark:text-white">
                  Bu filtreyle eşleşen yazı bulunamadı.
                </p>
                <p className="text-xs text-[#54565A] dark:text-[#A1A5AB]">
                  Farklı bir kategori seçebilir veya arama terimini
                  temizleyebilirsiniz.
                </p>
              </div>
            )}
          </div>

          {/* Sağ: Simülatör Geliştirme Durumu Yönlendirmesi */}
          <aside className="lg:col-span-4 xl:col-span-3 bg-[#F6F6F6] dark:bg-[#1A1B1D] border border-[#D8DCE0] dark:border-[#2A2C30] p-5 space-y-4">
            <div className="w-full h-28 overflow-hidden bg-white dark:bg-[#121314] border border-[#D8DCE0] dark:border-[#2A2C30]">
              <DistillationPreviewGraphic />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#B80000] dark:text-[#F87171]">
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Geliştirme Aşamasında</span>
              </div>
              <h2 className="text-base font-extrabold text-[#141414] dark:text-white">
                Proses Simülatörü Bölümü
              </h2>
              <p className="text-xs leading-relaxed text-[#54565A] dark:text-[#A1A5AB]">
                McCabe–Thiele hesaplama yöntemini, termodinamik varsayımları ve
                birim sözlüğünü Simülatör sayfasında inceleyebilirsiniz.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold bg-[#141414] text-white hover:bg-[#2E3033] dark:bg-white dark:text-[#141414] dark:hover:bg-[#E5E7EB] transition-colors cursor-pointer"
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
