import {useEffect, useState} from 'react';
import {BlogView} from './components/BlogView';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HomeView} from './components/HomeView';
import {SimulatorView} from './components/SimulatorView';
import {fetchSheetsContent} from './services/sheetsService';
import type {BlogPost, SectionId, SimulatorItem} from './types';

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

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [simulators, setSimulators] = useState<SimulatorItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState<number>(0);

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

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    setIsLoading(true);
    setLoadError(null);

    fetchSheetsContent(controller.signal)
      .then((data) => {
        if (!active) return;
        setPosts(data.blog);
        setSimulators(data.simulators);
      })
      .catch((err: unknown) => {
        if (!active) return;
        const message =
          err instanceof Error
            ? err.message
            : 'Google Sheets verileri yüklenemedi.';
        setLoadError(message);
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadToken]);

  const handleRetryLoad = () => {
    setReloadToken((n) => n + 1);
  };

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
            posts={posts}
            isLoading={isLoading}
            error={loadError}
            onRetry={handleRetryLoad}
            onNavigate={handleNavigate}
            onOpenPost={handleOpenPost}
          />
        )}

        {activeSection === 'simulator' && (
          <SimulatorView
            simulators={simulators}
            isLoading={isLoading}
            error={loadError}
            onRetry={handleRetryLoad}
          />
        )}

        {activeSection === 'blog' && (
          <BlogView
            posts={posts}
            isLoading={isLoading}
            error={loadError}
            onRetry={handleRetryLoad}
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
