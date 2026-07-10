import React, { useState } from 'react';
import { Menu, X, Shield, Settings, Compass, Calendar, UserPlus, FileText, User, Users } from 'lucide-react';
import { SiteSettings, User as UserType } from '../types';

const logoImg = "/src/assets/images/tvov_logo_1783691196094.jpg";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  settings: SiteSettings;
  isAdmin: boolean;
  setIsAdminMode: (mode: boolean) => void;
  currentUser: UserType | null;
}

export default function Header({
  currentTab,
  setCurrentTab,
  settings,
  isAdmin,
  setIsAdminMode,
  currentUser
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Define navigation tabs
  const navItems = [
    { id: 'home', name: '홈', icon: Compass },
    { id: 'content', name: '보드 & 갤러리', icon: FileText },
    { id: 'chants', name: '경기일정', icon: Calendar },
    { id: 'register', name: '서포터 가입', icon: UserPlus },
    ...(isAdmin ? [{ id: 'admin-applications', name: '가입 신청서 승인', icon: Users }] : []),
    { 
      id: 'profile', 
      name: currentUser ? '마이페이지' : '로그인', 
      icon: User 
    }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand Area */}
          <div 
            onClick={() => setCurrentTab('home')} 
            className="flex items-center gap-3 cursor-pointer group"
            id="brand-logo"
          >
            <img 
              src={logoImg} 
              alt="TVOV Logo" 
              className="w-8 h-8 object-contain rounded-full border border-white/15 transition-transform duration-300 group-hover:scale-110 flex-shrink-0" 
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tighter text-white font-sans">
                  {settings.siteName.split(' ')[0]} <span className="text-incheon-blue">{settings.siteName.split(' ').slice(1).join(' ') || "INCHEON"}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-incheon-blue text-white shadow-lg shadow-incheon-blue/15'
                      : 'text-white/85 hover:text-incheon-blue hover:bg-white/5'
                  }`}
                  id={`nav-tab-${item.id}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.name}
                </button>
              );
            })}

            {/* Admin Switcher */}
            <div className="h-4 w-[1px] bg-white/20 mx-1" />
            <button
              onClick={() => {
                const targetMode = !isAdmin;
                setIsAdminMode(targetMode);
                if (targetMode) {
                  setCurrentTab('admin');
                } else if (currentTab === 'admin' || currentTab === 'admin-applications') {
                  setCurrentTab('home');
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                isAdmin
                  ? 'bg-incheon-blue text-white hover:bg-incheon-blue/90 shadow-md shadow-incheon-blue/15'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
              id="nav-tab-admin"
            >
              <Shield className="w-3 h-3" />
              {isAdmin ? '관리자 ON' : '관리자 권한'}
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => {
                const targetMode = !isAdmin;
                setIsAdminMode(targetMode);
                if (targetMode) {
                  setCurrentTab('admin');
                } else if (currentTab === 'admin' || currentTab === 'admin-applications') {
                  setCurrentTab('home');
                }
              }}
              className={`p-2 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 ${
                isAdmin
                  ? 'bg-incheon-blue text-white border-incheon-blue'
                  : 'text-zinc-400 border-zinc-850 bg-zinc-950/40'
              }`}
            >
              <Shield className="w-4 h-4" />
              {isAdmin ? '관리자 ON' : '관리자'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg"
              aria-label="메뉴 열기"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-t border-zinc-900 px-4 py-4 space-y-2 animate-fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-incheon-blue text-white'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
