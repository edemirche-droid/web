import type {BlogPost} from '../types';

/**
 * ChemUnity Blog Yazıları
 *
 * Kendi blog yazılarınızı aşağıdaki diziye ekleyebilirsiniz.
 * Örnek şablon:
 *
 * {
 *   id: 'ornek-yazi',
 *   title: 'Yazı Başlığı',
 *   category: 'Ayırma İşlemleri', // 'Ayırma İşlemleri' | 'Kütle ve Enerji Denkliği' | 'Termodinamik' | 'Reaksiyon Mühendisliği' | 'Laboratuvar'
 *   author: 'Yazar Adı',
 *   publishedAt: '2026-11-21',
 *   readMinutes: 5,
 *   excerpt: 'Yazı listesinde görünecek kısa özet.',
 *   content: `## Alt Başlık\n\nParagraf metni...\n\n$$ y_i = K_i · x_i $$`,
 * }
 */
export const DEFAULT_BLOG_POSTS: BlogPost[] = [];
