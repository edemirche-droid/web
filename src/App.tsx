import {useEffect, useState} from 'react';
import {BlogView} from './components/BlogView';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HomeView} from './components/HomeView';
import {SimulatorView} from './components/SimulatorView';
import {DEFAULT_BLOG_POSTS} from './data/defaultPosts';
import type {SectionId} from './types';

const THEME_STORAGE_KEY = 'chemunity-theme-v1';

function loadInitialDark(): boolean {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // depolama kapalıysa açık tema varsayılır
  }
  return false;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(loadInitialDark);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // yoksay
    }
  }, [isDark]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    if (section === 'blog') {
      setSelectedPostId(null);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenPost = (postId: string) => {
    setActiveSection('blog');
    setSelectedPostId(postId);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeSection === 'home' && (
          <HomeView
            posts={DEFAULT_BLOG_POSTS}
            onNavigate={handleNavigate}
            onOpenPost={handleOpenPost}
          />
        )}

        {activeSection === 'simulator' && <SimulatorView />}

        {activeSection === 'blog' && (
          <BlogView
            posts={DEFAULT_BLOG_POSTS}
            selectedPostId={selectedPostId}
            onSelectPost={setSelectedPostId}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
