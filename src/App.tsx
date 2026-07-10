import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeTab from './components/HomeTab';
import ContentTab from './components/ContentTab';
import ChantTab from './components/ChantTab';
import RegisterTab from './components/RegisterTab';
import AdminDashboard from './components/AdminDashboard';
import ProfileTab from './components/ProfileTab';
import ApplicationsTab from './components/ApplicationsTab';
import { 
  INITIAL_SETTINGS, 
  INITIAL_POSTS, 
  INITIAL_CHANTS, 
  INITIAL_MATCHES, 
  INITIAL_APPLICATIONS 
} from './initialData';
import { SiteSettings, Post, Chant, MatchSchedule, Application, User as UserType } from './types';

export default function App() {
  // 1. Core State Orchestration (loads from localStorage or initialData fallback)
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('tvov_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('tvov_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [chants, setChants] = useState<Chant[]>(() => {
    const saved = localStorage.getItem('tvov_chants');
    return saved ? JSON.parse(saved) : INITIAL_CHANTS;
  });

  const [matches, setMatches] = useState<MatchSchedule[]>(() => {
    const saved = localStorage.getItem('tvov_matches');
    return saved ? JSON.parse(saved) : INITIAL_MATCHES;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('tvov_applications');
    const list: Application[] = saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
    // Always filter out mock/test entries as requested
    return list.filter(app => app.id !== 'app-1' && app.id !== 'app-2');
  });

  // Current session user state
  const [currentUser, setCurrentUser] = useState<UserType | null>(() => {
    const saved = localStorage.getItem('tvov_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Admin Mode switch toggle (allows clicking the admin toggle in header)
  const [adminModeToggled, setAdminModeToggled] = useState<boolean>(() => {
    return localStorage.getItem('tvov_admin_mode_toggled') === 'true';
  });

  // Navigation tab state
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  // Admin privilege derived from active user session (email 'isujong919@gmail.com') or toggle state
  const isAdmin = adminModeToggled;

  // Synchronize admin mode with current user login/logout
  useEffect(() => {
    if (currentUser) {
      if (currentUser.email?.toLowerCase() === 'isujong919@gmail.com') {
        setAdminModeToggled(true);
        localStorage.setItem('tvov_admin_mode_toggled', 'true');
      } else {
        setAdminModeToggled(false);
        localStorage.setItem('tvov_admin_mode_toggled', 'false');
      }
    }
  }, [currentUser]);

  // 2. LocalStorage Persistence Syncing Effects
  useEffect(() => {
    if ((currentTab === 'admin' || currentTab === 'admin-applications') && !isAdmin) {
      setCurrentTab('home');
    }
  }, [isAdmin, currentTab]);

  useEffect(() => {
    localStorage.setItem('tvov_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('tvov_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('tvov_chants', JSON.stringify(chants));
  }, [chants]);

  useEffect(() => {
    localStorage.setItem('tvov_matches', JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem('tvov_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('tvov_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('tvov_current_user');
    }
  }, [currentUser]);

  // Scroll to top on Tab transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  // 3. State Modifier Functions (CRUD)
  const handleUpdateSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    // Dynamically apply primary color customizer in styling context if needed
    document.documentElement.style.setProperty('--color-incheon-blue', newSettings.primaryColor);
  };

  const handleAddPost = (newPost: Omit<Post, 'id' | 'views' | 'createdAt'>) => {
    const createdPost: Post = {
      ...newPost,
      id: `post-${Date.now()}`,
      views: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setPosts((prev) => [createdPost, ...prev]);
  };

  const handleUpdatePost = (updatedPost: Post) => {
    setPosts((prev) => prev.map((p) => p.id === updatedPost.id ? updatedPost : p));
  };

  const handleDeletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleIncrementViews = (postId: string) => {
    setPosts((prev) => 
      prev.map((p) => p.id === postId ? { ...p, views: p.views + 1 } : p)
    );
  };

  const handleAddApplication = (newApp: Omit<Application, 'id' | 'status' | 'createdAt'>) => {
    const createdApp: Application = {
      ...newApp,
      id: `app-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setApplications((prev) => [createdApp, ...prev]);
  };

  const handleUpdateApplicationStatus = (id: string, status: 'approved' | 'rejected') => {
    setApplications((prev) => 
      prev.map((app) => app.id === id ? { ...app, status } : app)
    );
  };

  const handleAddMatch = (newMatch: Omit<MatchSchedule, 'id'>) => {
    const createdMatch: MatchSchedule = {
      ...newMatch,
      id: `match-${Date.now()}`
    };
    // Sort matches chronologically
    setMatches((prev) => {
      const updated = [createdMatch, ...prev];
      return updated.sort((a, b) => new Date(a.date.replace(/\./g, '/')).getTime() - new Date(b.date.replace(/\./g, '/')).getTime());
    });
  };

  const handleDeleteMatch = (id: string) => {
    setMatches((prev) => prev.filter((m) => m.id !== id));
  };

  const handleUpdateMatch = (updatedMatch: MatchSchedule) => {
    setMatches((prev) => prev.map((m) => m.id === updatedMatch.id ? updatedMatch : m));
  };

  const handleAddChant = (newChant: Omit<Chant, 'id'>) => {
    const createdChant: Chant = {
      ...newChant,
      id: `chant-${Date.now()}`
    };
    setChants((prev) => [...prev, createdChant]);
  };

  const handleDeleteChant = (id: string) => {
    setChants((prev) => prev.filter((c) => c.id !== id));
  };

  const handleUpdateChant = (updatedChant: Chant) => {
    setChants((prev) => prev.map((c) => c.id === updatedChant.id ? updatedChant : c));
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between font-sans selection:bg-incheon-blue selection:text-white">
      
      {/* Dynamic Header with settings */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        settings={settings}
        isAdmin={isAdmin}
        setIsAdminMode={(mode) => {
          setAdminModeToggled(mode);
          localStorage.setItem('tvov_admin_mode_toggled', mode ? 'true' : 'false');
        }}
        currentUser={currentUser}
      />

      {/* Main Interactive tab container */}
      <main className="flex-grow pt-8">
        {currentTab === 'home' && (
          <HomeTab 
            settings={settings} 
            posts={posts} 
            matches={matches} 
            setCurrentTab={setCurrentTab}
            setSelectedPost={setSelectedPost}
            currentUser={currentUser}
            updateMatch={handleUpdateMatch}
          />
        )}

        {currentTab === 'content' && (
          <ContentTab 
            posts={posts} 
            selectedPost={selectedPost}
            setSelectedPost={setSelectedPost}
            incrementViews={handleIncrementViews}
            isAdmin={isAdmin}
            updatePost={handleUpdatePost}
            deletePost={handleDeletePost}
          />
        )}

        {currentTab === 'chants' && (
          <ChantTab 
            chants={chants} 
            matches={matches} 
            isAdmin={isAdmin}
            updateChant={handleUpdateChant}
            deleteChant={handleDeleteChant}
            updateMatch={handleUpdateMatch}
            deleteMatch={handleDeleteMatch}
          />
        )}

        {currentTab === 'register' && (
          <RegisterTab 
            addApplication={handleAddApplication} 
          />
        )}

        {currentTab === 'admin-applications' && (
          <ApplicationsTab 
            applications={applications}
            updateApplicationStatus={handleUpdateApplicationStatus}
            isAdmin={isAdmin}
          />
        )}

        {currentTab === 'profile' && (
          <ProfileTab 
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            applications={applications}
            matches={matches}
            updateMatch={handleUpdateMatch}
            setCurrentTab={setCurrentTab}
          />
        )}

        {currentTab === 'admin' && (
          <AdminDashboard 
            settings={settings}
            updateSettings={handleUpdateSettings}
            posts={posts}
            addPost={handleAddPost}
            updatePost={handleUpdatePost}
            deletePost={handleDeletePost}
            applications={applications}
            updateApplicationStatus={handleUpdateApplicationStatus}
            matches={matches}
            addMatch={handleAddMatch}
            deleteMatch={handleDeleteMatch}
            chants={chants}
            addChant={handleAddChant}
            deleteChant={handleDeleteChant}
            isAdmin={isAdmin}
            setIsAdmin={() => {}}
          />
        )}
      </main>

      {/* Footer Area with quick navigation and custom social links */}
      <Footer 
        settings={settings} 
        setCurrentTab={setCurrentTab} 
      />

    </div>
  );
}
