import React, { useState } from 'react';
import { 
  Lock, Unlock, Settings, Users, FileText, Calendar, Volume2, Plus, 
  Trash2, Edit, Save, Check, X, Eye, EyeOff, AlertCircle, RefreshCw, Star, ArrowRight, ShieldCheck, Mail, Globe 
} from 'lucide-react';
import { SiteSettings, Post, Chant, MatchSchedule, Application } from '../types';

interface AdminDashboardProps {
  settings: SiteSettings;
  updateSettings: (newSettings: SiteSettings) => void;
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'views' | 'createdAt'>) => void;
  updatePost: (post: Post) => void;
  deletePost: (id: string) => void;
  applications: Application[];
  updateApplicationStatus: (id: string, status: 'approved' | 'rejected') => void;
  matches: MatchSchedule[];
  addMatch: (match: Omit<MatchSchedule, 'id'>) => void;
  deleteMatch: (id: string) => void;
  chants: Chant[];
  addChant: (chant: Omit<Chant, 'id'>) => void;
  deleteChant: (id: string) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
}

export default function AdminDashboard({
  settings,
  updateSettings,
  posts,
  addPost,
  updatePost,
  deletePost,
  applications,
  updateApplicationStatus,
  matches,
  addMatch,
  deleteMatch,
  chants,
  addChant,
  deleteChant,
  isAdmin,
  setIsAdmin
}: AdminDashboardProps) {
  
  // Lock PIN screen variables
  const CORRECT_PIN = "2003"; // Incheon United founded year
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [showPin, setShowPin] = useState(false);

  // Dashboard state variables
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<'settings' | 'applications' | 'cms' | 'matches' | 'chants'>('settings');
  
  // Customizer form states
  const [customizerForm, setCustomizerForm] = useState<SiteSettings>({ ...settings });

  // CMS Add/Edit states
  const [isEditingPost, setIsEditingPost] = useState<string | null>(null); // 'new' or post.id
  const [cmsForm, setCmsForm] = useState({
    category: 'announcement' as 'announcement' | 'review' | 'gallery',
    title: '',
    content: '',
    author: '',
    imageUrl: ''
  });

  // Match Add form state
  const [isAddingMatch, setIsAddingMatch] = useState(false);
  const [matchForm, setMatchForm] = useState({
    type: 'match' as 'match' | 'gathering' | 'special',
    opponent: '',
    title: '',
    description: '',
    date: '',
    stadium: '',
    isHome: true,
    ticketLink: '',
    maxParticipants: '30'
  });

  // Chant Add form state
  const [isAddingChant, setIsAddingChant] = useState(false);
  const [chantForm, setChantForm] = useState({
    title: '',
    lyrics: '',
    description: '',
    audioDuration: ''
  });

  // Custom delete confirmation state
  const [deleteConfirm, setDeleteConfirm] = useState<{
    id: string;
    type: 'post' | 'match' | 'chant';
    title: string;
  } | null>(null);

  // PIN authentication handlers
  const handlePinSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (pin === CORRECT_PIN) {
      setIsAdmin(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPin('');
      // Autoclear error after 2 seconds
      setTimeout(() => setPinError(false), 2000);
    }
  };

  const handleKeypadPress = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        // Auto-check once 4 digits entered
        if (newPin === CORRECT_PIN) {
          setIsAdmin(true);
          setPinError(false);
        } else {
          setPinError(true);
          setPin('');
        }
      }
    }
  };

  // CMS CRUD triggers
  const handleOpenNewPost = () => {
    setIsEditingPost('new');
    setCmsForm({
      category: 'announcement',
      title: '',
      content: '',
      author: 'TVOV 관리자',
      imageUrl: ''
    });
  };

  const handleOpenEditPost = (post: Post) => {
    setIsEditingPost(post.id);
    setCmsForm({
      category: post.category,
      title: post.title,
      content: post.content,
      author: post.author,
      imageUrl: post.imageUrl || ''
    });
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmsForm.title || !cmsForm.content || !cmsForm.author) return;

    if (isEditingPost === 'new') {
      addPost({
        category: cmsForm.category,
        title: cmsForm.title,
        content: cmsForm.content,
        author: cmsForm.author,
        imageUrl: cmsForm.imageUrl || undefined
      });
    } else if (isEditingPost) {
      updatePost({
        id: isEditingPost,
        category: cmsForm.category,
        title: cmsForm.title,
        content: cmsForm.content,
        author: cmsForm.author,
        imageUrl: cmsForm.imageUrl || undefined,
        views: posts.find(p => p.id === isEditingPost)?.views || 0,
        createdAt: posts.find(p => p.id === isEditingPost)?.createdAt || new Date().toISOString().split('T')[0]
      });
    }

    setIsEditingPost(null);
  };

  // Match CRUD triggers
  const handleSaveMatch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isMatch = matchForm.type === 'match';
    
    if (isMatch && (!matchForm.opponent || !matchForm.date || !matchForm.stadium)) {
      alert('상대팀 명칭, 일정, 경기장 장소를 입력하세요.');
      return;
    }
    if (!isMatch && (!matchForm.title || !matchForm.date || !matchForm.stadium)) {
      alert('행사 제목, 일정, 장소를 입력하세요.');
      return;
    }

    // Seed preset team logos or dynamic icons based on name
    let oppLogoPreset = "";
    if (isMatch) {
      if (matchForm.opponent.includes("울산")) oppLogoPreset = "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=80&q=80";
      else if (matchForm.opponent.includes("포항")) oppLogoPreset = "https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&w=80&q=80";
      else oppLogoPreset = "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=80&q=80";
    }

    addMatch({
      type: matchForm.type,
      opponent: isMatch ? matchForm.opponent : '',
      opponentLogoUrl: isMatch ? oppLogoPreset : undefined,
      title: isMatch ? '' : matchForm.title,
      description: matchForm.description,
      date: matchForm.date,
      stadium: matchForm.stadium,
      isHome: isMatch ? matchForm.isHome : false,
      ticketLink: isMatch ? (matchForm.ticketLink || undefined) : undefined,
      maxParticipants: isMatch ? undefined : parseInt(matchForm.maxParticipants, 10) || 30,
      participants: []
    });

    setIsAddingMatch(false);
    setMatchForm({ 
      type: 'match',
      opponent: '', 
      title: '',
      description: '',
      date: '', 
      stadium: '', 
      isHome: true, 
      ticketLink: '',
      maxParticipants: '30'
    });
  };

  // Chant CRUD triggers
  const handleSaveChant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chantForm.title || !chantForm.lyrics) return;

    addChant({
      title: "🎵 " + chantForm.title.replace('🎵 ', ''),
      lyrics: chantForm.lyrics,
      description: chantForm.description || undefined,
      audioDuration: chantForm.audioDuration || "2:10"
    });

    setIsAddingChant(false);
    setChantForm({ title: '', lyrics: '', description: '', audioDuration: '' });
  };

  const handleSaveCustomizer = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(customizerForm);
    alert('사이트 맞춤 커스터마이징 정보가 성공적으로 반영되었습니다!');
  };

  // PIN-gate Barrier Screen - replaced with direct email auth check
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 font-sans">
        <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-8 text-center space-y-6 shadow-2xl relative">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-red-600" />
          
          <div className="w-14 h-14 bg-red-500/10 border border-red-500/10 rounded-2xl flex items-center justify-center mx-auto text-red-500">
            <Lock className="w-6 h-6" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold text-white tracking-tight">접근 권한 제한</h2>
            <p className="text-xs text-white/50 leading-relaxed font-semibold">
              관리자 권한을 부여받은 회원만 접근 가능합니다.<br />
              <strong className="text-incheon-blue">isujong919@gmail.com</strong> 계정으로 로그인해 주세요.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard - Unlocked state
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 font-sans">
      
      {/* Header Info */}
      <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 bg-incheon-blue/20 rounded-xl flex items-center justify-center text-incheon-blue border border-incheon-blue/30">
            <Unlock className="w-6 h-6 text-incheon-yellow" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-1.5 tracking-tight">
              TVOV CONTROL PANEL
              <span className="text-[9px] bg-incheon-yellow text-black font-extrabold px-1.5 py-0.5 rounded-md">LIVE</span>
            </h2>
            <p className="text-xs text-white/50 mt-0.5">코딩 없이 웹사이트 전반을 실시간으로 제어하고 가입 서류 및 CMS 글들을 무제한 가공합니다.</p>
          </div>
        </div>

        <button
          onClick={() => setIsAdmin(false)}
          className="px-4 py-2 bg-white/5 hover:bg-red-950/25 text-white/60 hover:text-red-400 border border-white/5 hover:border-red-900/40 rounded-xl text-xs font-extrabold transition-all cursor-pointer"
        >
          관리 패널 잠금
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden p-4 space-y-1.5">
          <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-3 pb-2 border-b border-white/10 mb-2">
            ADMIN NAVIGATION
          </div>
          
          {[
            { id: 'settings', name: '사이트 디자인 & 환경설정', icon: Settings, count: null },
            { id: 'applications', name: '가입 신청서 승인', icon: Users, count: applications.filter(a => a.status === 'pending').length },
            { id: 'cms', name: '공지 & 후기 게시글 관리', icon: FileText, count: posts.length },
            { id: 'matches', name: '경기 일정 메이커', icon: Calendar, count: matches.length },
            { id: 'chants', name: '지지 응원가 조율', icon: Volume2, count: chants.length },
          ].map((sub) => {
            const Icon = sub.icon;
            const isActive = activeAdminSubTab === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => {
                  setActiveAdminSubTab(sub.id as any);
                  setIsEditingPost(null);
                  setIsAddingMatch(false);
                  setIsAddingChant(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-incheon-blue text-white shadow-md shadow-incheon-blue/10'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{sub.name}</span>
                </div>
                {sub.count !== null && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    sub.id === 'applications' && sub.count > 0 
                      ? 'bg-incheon-yellow text-black' 
                      : 'bg-white/10 text-white/50'
                  }`}>
                    {sub.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Display Area */}
        <div className="lg:col-span-9 bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 sm:p-8 shadow-xl min-h-[480px]">
          
          {/* SubTab 1: SITE SETTINGS DESIGN (Customize) */}
          {activeAdminSubTab === 'settings' && (
            <form onSubmit={handleSaveCustomizer} className="space-y-6">
              <div className="border-b border-white/10 pb-4 mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 tracking-tight">
                  <Settings className="w-5 h-5 text-incheon-blue" />
                  사이트 브랜딩 및 환경 설정
                </h3>
                <p className="text-xs text-white/50 mt-1 font-medium">대시보드에서 변경한 텍스트 및 SNS 채널 주소는 메인 화면 및 푸터 등에 실시간 적용됩니다.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Site name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60">웹사이트 공식 약칭 (Title)</label>
                  <input
                    type="text"
                    value={customizerForm.siteName}
                    onChange={(e) => setCustomizerForm({ ...customizerForm, siteName: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                    required
                  />
                </div>

                {/* Notice Top banner */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60">헤더 상단 공지 마키 텍스트</label>
                  <input
                    type="text"
                    value={customizerForm.noticeBanner}
                    onChange={(e) => setCustomizerForm({ ...customizerForm, noticeBanner: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                  />
                </div>

                {/* Hero title */}
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-bold text-white/60">메인 히어로 타이틀 (대형 글씨)</label>
                  <input
                    type="text"
                    value={customizerForm.heroTitle}
                    onChange={(e) => setCustomizerForm({ ...customizerForm, heroTitle: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                    required
                  />
                </div>

                {/* Hero Subtitle */}
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-bold text-white/60">메인 히어로 보조 설명글</label>
                  <input
                    type="text"
                    value={customizerForm.heroSubtitle}
                    onChange={(e) => setCustomizerForm({ ...customizerForm, heroSubtitle: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                    required
                  />
                </div>

                {/* Social media links */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60">인스타그램 공식 URL</label>
                  <input
                    type="url"
                    value={customizerForm.instagramUrl}
                    onChange={(e) => setCustomizerForm({ ...customizerForm, instagramUrl: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60">유튜브 공식 채널 URL</label>
                  <input
                    type="url"
                    value={customizerForm.youtubeUrl}
                    onChange={(e) => setCustomizerForm({ ...customizerForm, youtubeUrl: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60">카카오톡 소통방 주소</label>
                  <input
                    type="url"
                    value={customizerForm.kakaoUrl}
                    onChange={(e) => setCustomizerForm({ ...customizerForm, kakaoUrl: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60">대표 소통 이메일</label>
                  <input
                    type="email"
                    value={customizerForm.contactEmail}
                    onChange={(e) => setCustomizerForm({ ...customizerForm, contactEmail: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                    required
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-bold text-white/60">인천 시그니처 테마 색상 강도 설정</label>
                  <div className="flex gap-4 items-center">
                    <input
                      type="color"
                      value={customizerForm.primaryColor}
                      onChange={(e) => setCustomizerForm({ ...customizerForm, primaryColor: e.target.value })}
                      className="w-12 h-10 bg-white/5 border border-white/5 rounded-xl cursor-pointer p-1"
                    />
                    <span className="text-xs text-white/50 font-mono">{customizerForm.primaryColor} (현재 설정값)</span>
                  </div>
                </div>

              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-incheon-blue hover:bg-incheon-blue/90 text-white font-bold rounded-xl text-xs sm:text-sm transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  브랜딩 수정사항 저장
                </button>
              </div>

            </form>
          )}

          {/* SubTab 2: APPLICATIONS DESK (Review prospective members) */}
          {activeAdminSubTab === 'applications' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4 mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 tracking-tight">
                  <Users className="w-5 h-5 text-incheon-yellow" />
                  신입 청소년 서포터 가입 서류 관리 ({applications.length}건)
                </h3>
                <p className="text-xs text-white/50 mt-1 font-medium font-sans">서포터 가입 탭에서 접수된 신청인 명단입니다. 심사 승인 여부를 조율할 수 있습니다.</p>
              </div>

              <div className="space-y-4 font-sans">
                {applications.map((app) => (
                  <div 
                    key={app.id}
                    className={`p-5 rounded-2xl border ${
                      app.status === 'pending'
                        ? 'bg-white/5 border-white/5'
                        : app.status === 'approved'
                        ? 'bg-incheon-blue/5 border-incheon-blue/20'
                        : 'bg-red-500/5 border-red-500/10'
                    } space-y-4`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-extrabold text-white">{app.name}</h4>
                          <span className="text-[10px] text-white/40 font-bold">{app.age}</span>
                        </div>
                        <p className="text-[10px] text-white/40 font-mono mt-1">신청일: {app.createdAt} | 연락처: {app.phone} | 생년월일: {app.birthdate}</p>
                      </div>

                      <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${
                        app.status === 'pending'
                          ? 'bg-incheon-yellow/15 text-incheon-yellow border border-incheon-yellow/20'
                          : app.status === 'approved'
                          ? 'bg-incheon-blue/20 text-incheon-blue border border-incheon-blue/30'
                          : 'bg-white/10 text-white/40 border border-white/5'
                      }`}>
                        {app.status === 'pending' ? '심사중' : app.status === 'approved' ? '승인완료' : '거절/보류'}
                      </span>
                    </div>

                    <div className="text-xs sm:text-sm text-white/80 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">
                      <strong className="text-white/40 text-xs block mb-1">지원동기 및 포부:</strong>
                      {app.motivation}
                    </div>

                    {app.status === 'pending' && (
                      <div className="flex justify-end gap-2.5 pt-1">
                        <button
                          onClick={() => updateApplicationStatus(app.id, 'rejected')}
                          className="px-3.5 py-1.5 bg-white/5 hover:bg-red-950/20 text-white/60 hover:text-red-400 border border-white/5 hover:border-red-900/40 text-xs font-bold rounded-lg transition-all cursor-pointer"
                        >
                          가입 보류
                        </button>
                        <button
                          onClick={() => updateApplicationStatus(app.id, 'approved')}
                          className="px-3.5 py-1.5 bg-incheon-blue hover:bg-incheon-blue/90 text-white text-xs font-extrabold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          가입 최종승인
                        </button>
                      </div>
                    )}
                  </div>
                ))}

                {applications.length === 0 && (
                  <p className="text-sm text-white/45 py-12 text-center bg-white/5 border border-white/5 rounded-2xl">현재 접수된 가입 신청서가 없습니다.</p>
                )}
              </div>

            </div>
          )}

          {/* SubTab 3: CMS PUBLISHER (Announcements / Reviews / Photos) */}
          {activeAdminSubTab === 'cms' && (
            <div className="space-y-6">
              
              {!isEditingPost ? (
                <>
                  <div className="border-b border-white/10 pb-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2 tracking-tight">
                        <FileText className="w-5 h-5 text-incheon-blue" />
                        게시물 조율 및 CMS 발행 ({posts.length}건)
                      </h3>
                      <p className="text-xs text-white/50 mt-1 font-medium">공지사항, 경기 응원 후기, 사진첩 이미지 등을 등록/수정/삭제합니다.</p>
                    </div>

                    <button
                      onClick={handleOpenNewPost}
                      className="px-4 py-2.5 bg-incheon-blue hover:bg-incheon-blue/90 text-white text-xs font-extrabold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer self-start sm:self-center shadow-lg shadow-incheon-blue/15"
                    >
                      <Plus className="w-4 h-4" />
                      새 게시글 발행
                    </button>
                  </div>

                  <div className="space-y-3 font-sans">
                    {posts.map((post) => (
                      <div 
                        key={post.id}
                        className="p-4 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${
                              post.category === 'announcement'
                                ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                                : post.category === 'review'
                                ? 'bg-incheon-blue/20 text-incheon-blue'
                                : 'bg-incheon-yellow/15 text-incheon-yellow'
                            }`}>
                              {post.category === 'announcement' ? '공지' : post.category === 'review' ? '후기' : '사진'}
                            </span>
                            <h4 className="text-sm font-bold text-white truncate max-w-sm sm:max-w-md">{post.title}</h4>
                          </div>
                          <p className="text-[10px] text-white/40">작성: {post.author} | 날짜: {post.createdAt} | 조회수: {post.views}회</p>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center">
                          <button
                            onClick={() => handleOpenEditPost(post)}
                            className="p-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-lg border border-white/5 transition-colors cursor-pointer"
                            title="편집"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setDeleteConfirm({
                                id: post.id,
                                type: 'post',
                                title: post.title
                              });
                            }}
                            className="p-2 bg-white/5 hover:bg-red-950/20 text-white/60 hover:text-red-400 rounded-lg border border-white/5 hover:border-red-900/40 transition-colors cursor-pointer"
                            title="삭제"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                /* Edit/Add Post Form */
                <form onSubmit={handleSavePost} className="space-y-5 font-sans">
                  <div className="border-b border-white/10 pb-4 mb-4 flex justify-between items-center">
                    <h3 className="text-base font-bold text-white flex items-center gap-2 tracking-tight">
                      <FileText className="w-4.5 h-4.5 text-incheon-blue" />
                      {isEditingPost === 'new' ? '새로운 게시글 등록' : '게시물 내용 편집'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsEditingPost(null)}
                      className="text-xs text-white/40 hover:text-white font-semibold cursor-pointer"
                    >
                      취소
                    </button>
                  </div>

                  {/* Form categories */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">카테고리</label>
                    <div className="flex gap-2">
                      {[
                        { id: 'announcement', name: '공지사항' },
                        { id: 'review', name: '응원후기' },
                        { id: 'gallery', name: '사진첩' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCmsForm({ ...cmsForm, category: item.id as any })}
                          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                            cmsForm.category === item.id
                              ? 'bg-incheon-blue text-white shadow-lg shadow-incheon-blue/15'
                              : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10 hover:text-white/60'
                          }`}
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Title */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">게시글 제목</label>
                    <input
                      type="text"
                      value={cmsForm.title}
                      onChange={(e) => setCmsForm({ ...cmsForm, title: e.target.value })}
                      placeholder="게시물 제목을 입력하세요."
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                      required
                    />
                  </div>

                  {/* Author */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">작성자 명의</label>
                    <input
                      type="text"
                      value={cmsForm.author}
                      onChange={(e) => setCmsForm({ ...cmsForm, author: e.target.value })}
                      placeholder="TVOV 운영진"
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                      required
                    />
                  </div>

                  {/* Content Image Url (Optional/Required for gallery) */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">
                      이미지 URL {cmsForm.category === 'gallery' ? '(필수)' : '(선택)'}
                    </label>
                    <input
                      type="text"
                      value={cmsForm.imageUrl}
                      onChange={(e) => setCmsForm({ ...cmsForm, imageUrl: e.target.value })}
                      placeholder="https://images.unsplash.com/... 또는 생성된 로컬 이미지 경로"
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                    />
                    <p className="text-[10px] text-white/40 mt-1 font-medium">
                      💡 팁: 우리 엠블럼을 넣으시려면 <strong className="font-mono text-white/60">/src/assets/images/tvov_logo_1783691196094.jpg</strong> 를 입력하세요!
                    </p>
                  </div>

                  {/* Main Content Body */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">게시물 본문 내용</label>
                    <textarea
                      value={cmsForm.content}
                      onChange={(e) => setCmsForm({ ...cmsForm, content: e.target.value })}
                      rows={8}
                      placeholder="여기에 자유롭게 줄바꿈을 포함해 본문 내용을 작성해 주세요."
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none resize-none leading-relaxed placeholder-white/20"
                      required
                    />
                  </div>

                  <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsEditingPost(null)}
                      className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-xl text-xs font-bold border border-white/5 cursor-pointer"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-incheon-blue hover:bg-incheon-blue/90 text-white rounded-xl text-xs font-extrabold transition-colors flex items-center gap-1 cursor-pointer shadow-lg shadow-incheon-blue/15"
                    >
                      <Save className="w-3.5 h-3.5" />
                      게시글 발행
                    </button>
                  </div>
                </form>
              )}

            </div>
          )}

          {/* SubTab 4: FIXTURES (Match schedules list editor) */}
          {activeAdminSubTab === 'matches' && (
            <div className="space-y-6">
              
              {!isAddingMatch ? (
                <>
                  <div className="border-b border-white/10 pb-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2 tracking-tight">
                        <Calendar className="w-5 h-5 text-incheon-yellow" />
                        일정 메이커 및 이벤트 관리 ({matches.length}건)
                      </h3>
                      <p className="text-xs text-white/50 mt-1 font-medium">인천 유나이티드 경기 정보와 서포터즈 소모임, 단합대회 등 오프라인 일정을 개설/삭제합니다.</p>
                    </div>

                    <button
                      onClick={() => setIsAddingMatch(true)}
                      className="px-4 py-2.5 bg-incheon-blue hover:bg-incheon-blue/90 text-white text-xs font-extrabold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-incheon-blue/15"
                    >
                      <Plus className="w-4 h-4" />
                      신규 매치/행사 개설
                    </button>
                  </div>

                  <div className="space-y-3 font-sans">
                    {matches.map((match) => {
                      const eventType = match.type || 'match';
                      const isMatch = eventType === 'match';
                      const pCount = match.participants ? match.participants.length : 0;
                      
                      return (
                        <div 
                          key={match.id}
                          className="p-4 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl flex items-center justify-between gap-4 transition-all"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${
                                eventType === 'match'
                                  ? match.isHome ? 'bg-incheon-blue/20 text-incheon-blue border border-incheon-blue/10' : 'bg-white/10 text-white/50'
                                  : eventType === 'gathering'
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/10'
                                  : 'bg-incheon-yellow/20 text-incheon-yellow border border-incheon-yellow/10'
                              }`}>
                                {eventType === 'match' ? (match.isHome ? 'HOME' : 'AWAY') : eventType === 'gathering' ? '👥 팬 모임' : '⚡ 특별 행사'}
                              </span>
                              <h4 className="text-sm font-bold text-white">
                                {isMatch ? `인천 VS ${match.opponent}` : match.title}
                              </h4>
                            </div>
                            <p className="text-[10px] text-white/40 mt-1">
                              일시: {match.date} | 장소: {match.stadium} 
                              {!isMatch && ` | 정원: ${pCount} / ${match.maxParticipants || 30}명`}
                            </p>
                            {match.description && (
                              <p className="text-[10px] text-white/30 italic mt-0.5 max-w-xl truncate">{match.description}</p>
                            )}
                          </div>

                          <button
                            onClick={() => {
                              setDeleteConfirm({
                                id: match.id,
                                type: 'match',
                                title: match.opponent ? `대 ${match.opponent} 경기` : match.title || '행사 일정'
                              });
                            }}
                            className="p-2 bg-white/5 hover:bg-red-950/20 text-white/60 hover:text-red-400 rounded-lg border border-white/5 hover:border-red-900/40 transition-colors cursor-pointer flex-shrink-0"
                            title="삭제"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                /* Add Match Form */
                <form onSubmit={handleSaveMatch} className="space-y-5 font-sans bg-[#0a0a0a] border border-white/5 p-6 rounded-3xl">
                  <div className="border-b border-white/10 pb-4 mb-4 flex justify-between items-center">
                    <h3 className="text-base font-bold text-white flex items-center gap-2 tracking-tight">
                      <Calendar className="w-4.5 h-4.5 text-incheon-blue" />
                      신규 일정/이벤트 등록
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsAddingMatch(false)}
                      className="text-xs text-white/40 hover:text-white font-semibold cursor-pointer"
                    >
                      취소
                    </button>
                  </div>

                  {/* Event Type select */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">일정 분류</label>
                    <div className="flex gap-2">
                      {[
                        { id: 'match', name: '⚽ 경기 일정' },
                        { id: 'gathering', name: '👥 정기 모임/작업' },
                        { id: 'special', name: '⚡ 특별 단합 행사' }
                      ].map((typeItem) => (
                        <button
                          key={typeItem.id}
                          type="button"
                          onClick={() => setMatchForm({ ...matchForm, type: typeItem.id as any })}
                          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                            matchForm.type === typeItem.id
                              ? 'bg-incheon-blue text-white shadow-lg'
                              : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10 hover:text-white/60'
                          }`}
                        >
                          {typeItem.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Conditional Render: Opponent or Title */}
                  {matchForm.type === 'match' ? (
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-white/60">상대 팀 이름</label>
                      <input
                        type="text"
                        value={matchForm.opponent}
                        onChange={(e) => setMatchForm({ ...matchForm, opponent: e.target.value })}
                        placeholder="예: 울산 HD FC, 전북 현대, FC서울"
                        className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                        required={matchForm.type === 'match'}
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-white/60">행사/모임 명칭</label>
                      <input
                        type="text"
                        value={matchForm.title}
                        onChange={(e) => setMatchForm({ ...matchForm, title: e.target.value })}
                        placeholder="예: 경기 광장 대형 깃발 채색 작업 모임"
                        className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                        required={matchForm.type !== 'match'}
                      />
                    </div>
                  )}

                  {/* Shared Input: Description */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">상세 설명</label>
                    <input
                      type="text"
                      value={matchForm.description}
                      onChange={(e) => setMatchForm({ ...matchForm, description: e.target.value })}
                      placeholder="행사의 상세 내용 혹은 준비물 등을 입력해 주세요."
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                    />
                  </div>

                  {/* Shared Input: Date */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">경기/행사 일시 (형식: YYYY.MM.DD HH:MM)</label>
                    <input
                      type="text"
                      value={matchForm.date}
                      onChange={(e) => setMatchForm({ ...matchForm, date: e.target.value })}
                      placeholder="예: 2026.07.25 19:30"
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                      required
                    />
                  </div>

                  {/* Shared Input: Stadium */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">장소 / 경기 구장 명칭</label>
                    <input
                      type="text"
                      value={matchForm.stadium}
                      onChange={(e) => setMatchForm({ ...matchForm, stadium: e.target.value })}
                      placeholder="예: 인천축구전용경기장 N석 광장, 혹은 동인천동 메가박스"
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                      required
                    />
                  </div>

                  {/* Conditional Fields: Home/Away for Matches, maxParticipants for Gatherings */}
                  {matchForm.type === 'match' ? (
                    <>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-white/60">경기 홈/어웨이 구분</label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setMatchForm({ ...matchForm, isHome: true })}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                              matchForm.isHome 
                                ? 'bg-incheon-blue text-white shadow-lg' 
                                : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10 hover:text-white/60'
                            }`}
                          >
                            🏠 HOME MATCH
                          </button>
                          <button
                            type="button"
                            onClick={() => setMatchForm({ ...matchForm, isHome: false })}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                              !matchForm.isHome 
                                ? 'bg-incheon-blue text-white shadow-lg' 
                                : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10 hover:text-white/60'
                            }`}
                          >
                            🚌 AWAY MATCH
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-white/60">공식 예매처 링크 (선택)</label>
                        <input
                          type="url"
                          value={matchForm.ticketLink}
                          onChange={(e) => setMatchForm({ ...matchForm, ticketLink: e.target.value })}
                          placeholder="https://www.ticketlink.co.kr/..."
                          className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                        />
                      </div>
                    </>
                  ) : (
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-white/60">최대 정원 (명)</label>
                      <input
                        type="number"
                        value={matchForm.maxParticipants}
                        onChange={(e) => setMatchForm({ ...matchForm, maxParticipants: e.target.value })}
                        placeholder="30"
                        min="1"
                        className="w-24 bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                        required
                      />
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsAddingMatch(false)}
                      className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-xl text-xs font-bold border border-white/5 cursor-pointer"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-incheon-blue hover:bg-incheon-blue/90 text-white rounded-xl text-xs font-extrabold transition-colors flex items-center gap-1 cursor-pointer shadow-lg shadow-incheon-blue/15"
                    >
                      <Save className="w-3.5 h-3.5" />
                      일정 발행 완료
                    </button>
                  </div>
                </form>
              )}

            </div>
          )}

          {/* SubTab 5: CHANTS (Song lyrics editor) */}
          {activeAdminSubTab === 'chants' && (
            <div className="space-y-6">
              
              {!isAddingChant ? (
                <>
                  <div className="border-b border-white/10 pb-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2 tracking-tight">
                        <Volume2 className="w-5 h-5 text-incheon-blue" />
                        지지 응원곡 조율 ({chants.length}곡)
                      </h3>
                      <p className="text-xs text-white/50 mt-1 font-medium">N석 가창력을 높이기 위해 응원가 가사와 배경 정보를 조율해 노출합니다.</p>
                    </div>

                    <button
                      onClick={() => setIsAddingChant(true)}
                      className="px-4 py-2.5 bg-incheon-blue hover:bg-incheon-blue/90 text-white text-xs font-extrabold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-incheon-blue/15"
                    >
                      <Plus className="w-4 h-4" />
                      새 응원가 등록
                    </button>
                  </div>

                  <div className="space-y-3 font-sans">
                    {chants.map((chant) => (
                      <div 
                        key={chant.id}
                        className="p-4 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl flex items-center justify-between gap-4 transition-all"
                      >
                        <div>
                          <h4 className="text-sm font-bold text-white">{chant.title}</h4>
                          <p className="text-[10px] text-white/40 mt-1">길이: {chant.audioDuration || '2:15'} | {chant.description || '가사 정보만 등록됨'}</p>
                        </div>

                        <button
                          onClick={() => {
                            setDeleteConfirm({
                              id: chant.id,
                              type: 'chant',
                              title: chant.title
                            });
                          }}
                          className="p-2 bg-white/5 hover:bg-red-950/20 text-white/60 hover:text-red-400 rounded-lg border border-white/5 hover:border-red-900/40 transition-colors cursor-pointer"
                          title="삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                /* Add Chant Form */
                <form onSubmit={handleSaveChant} className="space-y-5 font-sans">
                  <div className="border-b border-white/10 pb-4 mb-4 flex justify-between items-center">
                    <h3 className="text-base font-bold text-white flex items-center gap-2 tracking-tight">
                      <Volume2 className="w-4.5 h-4.5 text-incheon-blue" />
                      신규 응원 멜로디 등록
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsAddingChant(false)}
                      className="text-xs text-white/40 hover:text-white font-semibold cursor-pointer"
                    >
                      취소
                    </button>
                  </div>

                  {/* Title */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">응원곡 명칭</label>
                    <input
                      type="text"
                      value={chantForm.title}
                      onChange={(e) => setChantForm({ ...chantForm, title: e.target.value })}
                      placeholder="예: 새로운 물결, 승리의 함성"
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                      required
                    />
                  </div>

                  {/* Audio Duration */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">가상 연주 시간</label>
                    <input
                      type="text"
                      value={chantForm.audioDuration}
                      onChange={(e) => setChantForm({ ...chantForm, audioDuration: e.target.value })}
                      placeholder="예: 2:15, 1:45"
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                    />
                  </div>

                  {/* Lyrics */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">가사 본문 (줄바꿈 가능)</label>
                    <textarea
                      value={chantForm.lyrics}
                      onChange={(e) => setChantForm({ ...chantForm, lyrics: e.target.value })}
                      rows={6}
                      placeholder="가사를 입력하세요. 줄바꿈 형식이 가상 스크롤어에 그대로 출력됩니다."
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none resize-none leading-relaxed placeholder-white/20"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60">곡 정보 설명</label>
                    <input
                      type="text"
                      value={chantForm.description}
                      onChange={(e) => setChantForm({ ...chantForm, description: e.target.value })}
                      placeholder="예: 홈경기 실점 시 가창하여 사기를 진작하는 수호가입니다."
                      className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none placeholder-white/20"
                    />
                  </div>

                  <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsAddingChant(false)}
                      className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-xl text-xs font-bold border border-white/5 cursor-pointer"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-incheon-blue hover:bg-incheon-blue/90 text-white rounded-xl text-xs font-extrabold transition-colors flex items-center gap-1 cursor-pointer shadow-lg shadow-incheon-blue/15"
                    >
                      <Save className="w-3.5 h-3.5" />
                      응원가 발행
                    </button>
                  </div>
                </form>
              )}

            </div>
          )}

        </div>

      </div>

      {/* Custom Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl max-w-sm w-full p-6 space-y-6 shadow-2xl relative animate-fade-in">
            <div className="space-y-2 text-center">
              <div className="w-12 h-12 bg-red-500/15 border border-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto">
                <Trash2 className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-base font-extrabold text-white pt-2">정말 영구 삭제하시겠습니까?</h3>
              <p className="text-xs text-white/50 leading-relaxed font-medium">
                &ldquo;{deleteConfirm.title}&rdquo;<br />
                이 항목을 삭제하면 되돌릴 수 없습니다.
              </p>
            </div>
            
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-xs font-extrabold text-white/80 hover:text-white transition-all cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  if (deleteConfirm.type === 'post') {
                    deletePost(deleteConfirm.id);
                  } else if (deleteConfirm.type === 'match') {
                    deleteMatch(deleteConfirm.id);
                  } else if (deleteConfirm.type === 'chant') {
                    deleteChant(deleteConfirm.id);
                  }
                  setDeleteConfirm(null);
                }}
                className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-extrabold transition-all cursor-pointer"
              >
                삭제하기
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
