import React, { useState, useEffect } from 'react';
import { 
  Calendar, ChevronRight, Volume2, Trophy, Users, ShieldAlert, Sparkles, MapPin, ExternalLink,
  ChevronLeft, CalendarDays, Check, Clock, ArrowUpRight
} from 'lucide-react';
import { SiteSettings, Post, MatchSchedule, User as UserType } from '../types';

interface HomeTabProps {
  settings: SiteSettings;
  posts: Post[];
  matches: MatchSchedule[];
  setCurrentTab: (tab: string) => void;
  setSelectedPost: (post: Post | null) => void;
  currentUser: UserType | null;
  updateMatch: (match: MatchSchedule) => void;
}

export default function HomeTab({
  settings,
  posts,
  matches,
  setCurrentTab,
  setSelectedPost,
  currentUser,
  updateMatch
}: HomeTabProps) {
  const nextMatch = matches.find(m => !m.type || m.type === 'match') || matches[0]; // Assuming sorted by date or closest
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: false });

  // 1. Scheduler state orchestration
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'match' | 'gathering' | 'special'>('all');
  
  // Calendar specific state
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<Date | null>(new Date());
  const [schedulerMsg, setSchedulerMsg] = useState('');

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth(); // 0-indexed

  // Get first day of the month and number of days in the month
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 (Sun) to 6 (Sat)
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Handle month changes
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };
  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  // Helper: Match events to a date
  const getEventsForDate = (date: Date) => {
    return matches.filter(m => {
      const parts = m.date.split(' ')[0].split('.');
      if (parts.length < 3) return false;
      const evYear = parseInt(parts[0], 10);
      const evMonth = parseInt(parts[1], 10) - 1;
      const evDay = parseInt(parts[2], 10);
      return date.getFullYear() === evYear && date.getMonth() === evMonth && date.getDate() === evDay;
    });
  };

  // RSVP / Join event handler
  const handleJoinEvent = (event: MatchSchedule) => {
    if (!currentUser) {
      if (confirm('오프라인 행사 및 팬 모임 참가 신청은 서포터즈 로그인이 필요합니다.\n로그인/회원가입 화면으로 이동하시겠습니까?')) {
        setCurrentTab('profile');
      }
      return;
    }

    const currentParticipants = event.participants || [];
    
    // Check if already registered
    if (currentParticipants.includes(currentUser.email)) {
      // Cancel RSVP
      const updatedEvent = {
        ...event,
        participants: currentParticipants.filter(email => email !== currentUser.email)
      };
      updateMatch(updatedEvent);
      setSchedulerMsg('참가 신청이 안전하게 취소되었습니다.');
      setTimeout(() => setSchedulerMsg(''), 3000);
      return;
    }

    // Check capacity
    if (event.maxParticipants && currentParticipants.length >= event.maxParticipants) {
      alert('정원이 모두 찬 행사입니다. 보류 신청은 문의 메일로 연락바랍니다.');
      return;
    }

    // Join
    const updatedEvent = {
      ...event,
      participants: [...currentParticipants, currentUser.email]
    };
    updateMatch(updatedEvent);
    setSchedulerMsg(`'${event.title || event.opponent}' 참가 신청 완료! 💙`);
    setTimeout(() => setSchedulerMsg(''), 3000);
  };

  // Countdown timer logic
  useEffect(() => {
    if (!nextMatch) return;

    // Parse next match date e.g. "2026.07.18 19:00" -> Date object
    // Replace dots with slashes or parse directly
    const dateStr = nextMatch.date.replace(/\./g, '/');
    const matchDate = new Date(dateStr);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = matchDate.getTime() - now.getTime();

      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: true });
        clearInterval(timer);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setCountdown({ days, hours, minutes, seconds, finished: false });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [nextMatch]);

  // Extract recent announcements & gallery previews
  const recentAnnouncements = posts
    .filter(p => p.category === 'announcement')
    .slice(0, 3);

  const galleryPreviews = posts
    .filter(p => p.category === 'gallery')
    .slice(0, 3);

  return (
    <div className="space-y-16 pb-16 font-sans">
      
      {/* Notice Marquee Banner */}
      {settings.noticeBanner && (
        <div className="bg-incheon-blue text-white py-3 px-4 overflow-hidden relative border-b border-white/5">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm font-semibold">
            <div className="flex items-center gap-2 animate-pulse">
              <Sparkles className="w-4 h-4 text-incheon-yellow flex-shrink-0" />
              <span>{settings.noticeBanner}</span>
            </div>
            <button 
              onClick={() => setCurrentTab('register')}
              className="hidden sm:inline-flex items-center gap-1 bg-black/30 hover:bg-black/50 text-white text-xs px-3 py-1 rounded-full transition-all ml-4 cursor-pointer"
            >
              지금 지원 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="relative bg-gradient-to-br from-[#0a0a0a] to-[#111] rounded-3xl border border-white/5 p-8 sm:p-12 md:p-16 overflow-hidden group">
          {/* Neon/vibrant glow overlay */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-incheon-blue/15 blur-[120px] -mr-40 -mt-40 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-incheon-yellow/5 blur-[100px] -ml-32 -mb-32 pointer-events-none" />

          {/* Background image styled as a subtle aesthetic watermark or half-bleed */}
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 opacity-25 md:opacity-30 pointer-events-none">
            <img 
              src="/src/assets/images/stadium_cheering_1783691213404.jpg" 
              alt="Stadium Cheering" 
              className="w-full h-full object-cover object-center scale-105 filter brightness-75 transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1920&q=80";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent hidden md:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-2xl text-left space-y-6">
            <span className="inline-block px-3 py-1 bg-incheon-blue/20 text-incheon-blue text-[10px] font-bold uppercase tracking-widest rounded-full border border-incheon-blue/20">
              Official Supporters Club
            </span>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tighter leading-tight">
              {settings.heroTitle.split(' ').slice(0, 2).join(' ')} <br/>
              <span className="text-incheon-blue">{settings.heroTitle.split(' ').slice(2).join(' ') || "청소년 서포터즈"}</span>
            </h1>
            
            <p className="text-xs sm:text-sm md:text-base text-white/60 leading-relaxed font-medium">
              {settings.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setCurrentTab('register')}
                className="px-6 py-3 bg-incheon-blue hover:bg-[#004694] text-white font-bold rounded-xl transition-all hover:scale-105 text-xs sm:text-sm cursor-pointer shadow-lg shadow-incheon-blue/15"
                id="hero-register-btn"
              >
                청소년 서포터 가입 신청
              </button>
              <button
                onClick={() => setCurrentTab('chants')}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold rounded-xl transition-all hover:scale-105 text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
                id="hero-chants-btn"
              >
                <Volume2 className="w-4 h-4 text-incheon-yellow" />
                응원가 및 갤러리 보기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Match Countdown & Schedule Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0a0a0a] rounded-3xl border border-white/5 overflow-hidden shadow-[0_0_50px_rgba(0,87,184,0.03)] relative">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-incheon-blue via-incheon-yellow to-incheon-blue" />
          
          <div className="p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Match status */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-incheon-yellow bg-incheon-yellow/10 border border-incheon-yellow/20 px-3 py-1 rounded-full">
                NEXT MATCH
              </span>
              
              {nextMatch ? (
                <div>
                  <div className="flex items-center gap-2 text-white/50 text-xs font-medium mb-1">
                    <Calendar className="w-3.5 h-3.5 text-incheon-blue" />
                    <span>{nextMatch.date}</span>
                    <span className="text-white/10">|</span>
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{nextMatch.stadium}</span>
                  </div>
                  
                  <div className="flex items-center gap-6 py-2">
                    {/* Home Team (Incheon) */}
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center p-2 mb-2">
                        <span className="text-xs font-black text-incheon-blue">인천</span>
                      </div>
                      <p className="text-[10px] font-bold text-white/70">인천</p>
                    </div>

                    <div className="text-lg font-black text-white/20 italic">VS</div>

                    {/* Away Team (Opponent) */}
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center p-2 mb-2 overflow-hidden">
                        <img 
                          src={nextMatch.opponentLogoUrl || "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=80&q=80"} 
                          alt={nextMatch.opponent} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <p className="text-[10px] font-bold text-white/70">{nextMatch.opponent.split(' ')[0]}</p>
                    </div>

                    <div className="ml-2">
                      <h4 className="text-lg font-extrabold text-white tracking-tight">{nextMatch.opponent}전</h4>
                      <p className="text-[11px] text-white/50 mt-0.5">
                        {nextMatch.isHome ? '인천 축구 전용 경기장 (홈)' : '상대 원정 구장'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-white/40">예정된 일정이 없습니다.</p>
              )}
            </div>

            {/* Countdown timer */}
            <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-6 text-center space-y-3">
              <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest">경기 시작까지 남은 시간</p>
              
              {!countdown.finished ? (
                <div className="flex justify-center gap-3 text-white">
                  <div className="bg-black/60 border border-white/5 rounded-xl px-3 py-1.5 min-w-[55px]">
                    <div className="text-xl font-black text-white">{countdown.days}</div>
                    <div className="text-[8px] text-white/40 font-bold uppercase">Days</div>
                  </div>
                  <div className="bg-black/60 border border-white/5 rounded-xl px-3 py-1.5 min-w-[55px]">
                    <div className="text-xl font-black text-white">{countdown.hours}</div>
                    <div className="text-[8px] text-white/40 font-bold uppercase">Hrs</div>
                  </div>
                  <div className="bg-black/60 border border-white/5 rounded-xl px-3 py-1.5 min-w-[55px]">
                    <div className="text-xl font-black text-white">{countdown.minutes}</div>
                    <div className="text-[8px] text-white/40 font-bold uppercase">Mins</div>
                  </div>
                  <div className="bg-black/60 border border-white/5 rounded-xl px-3 py-1.5 min-w-[55px]">
                    <div className="text-xl font-black text-incheon-yellow">{countdown.seconds}</div>
                    <div className="text-[8px] text-white/40 font-bold uppercase">Secs</div>
                  </div>
                </div>
              ) : (
                <div className="text-sm font-bold text-incheon-yellow py-2 animate-pulse">
                  ⚡ 지금은 치열하게 응원하는 시간입니다!
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="lg:col-span-3 space-y-3 lg:pl-4">
              {nextMatch?.ticketLink && (
                <a
                  href={nextMatch.ticketLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-incheon-blue hover:bg-[#004694] text-white font-bold rounded-xl text-xs sm:text-sm transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  티켓 예매 바로가기
                </a>
              )}
              <button
                onClick={() => setCurrentTab('chants')}
                className="w-full py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold rounded-xl text-xs sm:text-sm transition-all cursor-pointer"
              >
                전체 경기 일정 보기
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Why TVOV - Bento Grid style */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tighter">
            우리가 파랑검정 아래 하나되는 이유
          </h2>
          <p className="text-xs sm:text-sm text-white/60">
            TVOV는 단순한 축구 관람을 넘어, 청소년들만의 열정과 목소리로 인천 아레나에 깊은 전율을 울려 퍼뜨립니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-[#0a0a0a] to-[#121212] p-8 rounded-2xl border border-white/5 hover:border-incheon-blue/20 hover:shadow-lg hover:shadow-incheon-blue/5 transition-all space-y-4">
            <div className="w-10 h-10 bg-incheon-blue/15 border border-incheon-blue/30 text-incheon-blue flex items-center justify-center rounded-xl">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">동등한 청소년 커뮤니티</h3>
            <p className="text-xs text-white/55 leading-relaxed">
              같은 나이대, 같은 구단을 사랑하는 친구들이 모여 경기장 광장에서 응원 피켓을 그리는 준비 단계부터 원정 버스 응원 투어까지 함께 웃으며 추억을 만들어 갑니다.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-br from-[#0a0a0a] to-[#121212] p-8 rounded-2xl border border-white/5 hover:border-incheon-blue/20 hover:shadow-lg hover:shadow-incheon-blue/5 transition-all space-y-4">
            <div className="w-10 h-10 bg-incheon-yellow/15 border border-incheon-yellow/30 text-incheon-yellow flex items-center justify-center rounded-xl">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">스탠딩 구역의 선율</h3>
            <p className="text-xs text-white/55 leading-relaxed">
              가장 뜨거운 N석 스탠딩 스탠드 중앙에서 대형 깃발 퍼포먼스를 펼치며, 메가폰 콜리더의 목소리에 몸을 맡기고 하나된 파도타기와 박수로 그라운드 전사들을 보호합니다.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-[#0a0a0a] to-[#121212] p-8 rounded-2xl border border-white/5 hover:border-incheon-blue/20 hover:shadow-lg hover:shadow-incheon-blue/5 transition-all space-y-4">
            <div className="w-10 h-10 bg-white/5 border border-white/10 text-white/70 flex items-center justify-center rounded-xl">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">성장의 발자취</h3>
            <p className="text-xs text-white/55 leading-relaxed">
              응원 깃발 자체 기획 제작, 공식 SNS 채널 브랜딩 디렉팅, 소모임 운영 등 단순 관람을 뛰어넘어 리더십과 협동심을 키워나가는 주체적인 성장을 지향합니다.
            </p>
          </div>
        </div>
      </section>


      {/* 4. TVOV Match & Event Scheduler Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8" id="tvov-scheduler">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-incheon-blue bg-incheon-blue/10 border border-incheon-blue/20 px-3 py-1 rounded-full">
              TVOV SCHEDULE & EVENT MANAGEMENT
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tighter">
              TVOV 매치 & 이벤트 스케줄러
            </h2>
            <p className="text-xs sm:text-sm text-white/50">
              인천 유나이티드 매치뿐만 아니라, 서포터즈들의 자체 피켓 제작, 대단합 단합대회 등 모든 오프라인 행사 정보를 한눈에 관리하고 참가 신청하세요.
            </p>
          </div>

          {/* View mode and message */}
          <div className="flex flex-wrap items-center gap-3">
            {schedulerMsg && (
              <span className="text-xs text-incheon-yellow font-bold bg-incheon-yellow/10 border border-incheon-yellow/20 px-3 py-1.5 rounded-xl animate-pulse">
                {schedulerMsg}
              </span>
            )}
            
            <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 text-xs">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-incheon-blue text-white shadow'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                📋 리스트 뷰
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  viewMode === 'calendar'
                    ? 'bg-incheon-blue text-white shadow'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                📅 캘린더 뷰
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { id: 'all', label: '전체 보기' },
            { id: 'match', label: '⚽ 경기 일정' },
            { id: 'gathering', label: '👥 팬 모임' },
            { id: 'special', label: '⚡ 특별 행사' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setCategoryFilter(f.id as any)}
              className={`px-3 py-1.5 rounded-full font-bold border transition-all cursor-pointer ${
                categoryFilter === f.id
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 border-white/5 text-white/60 hover:text-white hover:border-white/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* VIEW 1: LIST VIEW */}
        {viewMode === 'list' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches
              .filter(m => categoryFilter === 'all' || (m.type || 'match') === categoryFilter)
              .map(event => {
                const eventType = event.type || 'match';
                const isMatch = eventType === 'match';
                const hasJoined = currentUser && event.participants && event.participants.includes(currentUser.email);
                const participantCount = event.participants ? event.participants.length : 0;
                
                return (
                  <div 
                    key={event.id}
                    className="bg-[#0a0a0a] rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-between hover:border-white/10 transition-all shadow-xl group"
                  >
                    <div className="p-5 space-y-4">
                      {/* Badge / Meta */}
                      <div className="flex justify-between items-center">
                        <span className={`text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${
                          eventType === 'match'
                            ? event.isHome ? 'bg-incheon-blue/20 text-incheon-blue border border-incheon-blue/30' : 'bg-white/5 text-white/50 border border-white/10'
                            : eventType === 'gathering'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-incheon-yellow/10 text-incheon-yellow border border-incheon-yellow/20'
                        }`}>
                          {eventType === 'match' ? (event.isHome ? '🏠 홈 경기' : '🚌 원정 매치') : eventType === 'gathering' ? '👥 팬 모임' : '⚡ 특별 행사'}
                        </span>
                        
                        <span className="text-[10px] font-mono text-white/40 font-bold">{event.date}</span>
                      </div>

                      {/* Header details */}
                      <div className="space-y-1.5">
                        <h3 className="text-sm sm:text-base font-black text-white leading-tight group-hover:text-incheon-blue transition-colors">
                          {isMatch ? `${event.opponent}전` : event.title}
                        </h3>
                        {event.description && (
                          <p className="text-xs text-white/50 line-clamp-2 leading-relaxed font-medium">
                            {event.description}
                          </p>
                        )}
                      </div>

                      {/* Info details */}
                      <div className="space-y-2 text-xs text-white/60 pt-1">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-white/30 flex-shrink-0" />
                          <span className="truncate">{event.stadium}</span>
                        </div>
                        
                        {!isMatch && event.maxParticipants && (
                          <div className="flex items-center gap-2">
                            <Users className="w-3.5 h-3.5 text-white/30 flex-shrink-0" />
                            <span>
                              정원: <strong className="text-white">{participantCount}</strong> / {event.maxParticipants}명
                              {participantCount >= event.maxParticipants && <span className="text-red-400 font-bold ml-1.5">[마감]</span>}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Action bar */}
                    {isMatch ? (
                      event.ticketLink && (
                        <a
                          href={event.ticketLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white/5 hover:bg-incheon-blue/15 border-t border-white/5 hover:border-incheon-blue/10 text-white/50 hover:text-white transition-all py-3 px-5 text-center text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-incheon-yellow" />
                          공식 예매처 가기
                        </a>
                      )
                    ) : (
                      <button
                        onClick={() => handleJoinEvent(event)}
                        disabled={!hasJoined && event.maxParticipants ? participantCount >= event.maxParticipants : false}
                        className={`border-t border-white/5 py-3 px-5 text-center text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                          hasJoined
                            ? 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20'
                            : 'bg-white/5 hover:bg-incheon-blue/15 text-white/50 hover:text-white'
                        } disabled:opacity-30`}
                      >
                        {hasJoined ? (
                          <>
                            <Check className="w-3.5 h-3.5 animate-pulse" />
                            신청 완료 (취소하려면 클릭)
                          </>
                        ) : (
                          <>
                            <Users className="w-3.5 h-3.5 text-incheon-yellow" />
                            참가 신청하기
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}

            {matches.filter(m => categoryFilter === 'all' || (m.type || 'match') === categoryFilter).length === 0 && (
              <p className="col-span-3 text-xs text-white/45 text-center py-10 bg-[#0a0a0a] rounded-2xl border border-white/5">
                해당 필터의 다가오는 일정이 없습니다.
              </p>
            )}
          </div>
        ) : (
          /* VIEW 2: CALENDAR VIEW */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Calendar grid block */}
            <div className="lg:col-span-7 bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 relative">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-incheon-blue" />
              
              {/* Calendar Month Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  {currentMonth.getFullYear()}년 {currentMonth.getMonth() + 1}월
                </h3>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevMonth}
                    className="p-1.5 hover:bg-white/5 rounded-lg border border-white/5 hover:border-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 text-white" />
                  </button>
                  <button
                    onClick={handleNextMonth}
                    className="p-1.5 hover:bg-white/5 rounded-lg border border-white/5 hover:border-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Day names */}
              <div className="grid grid-cols-7 gap-1 text-center font-bold text-[10px] text-white/30 uppercase tracking-widest mb-3">
                <span>일</span>
                <span>월</span>
                <span>화</span>
                <span>수</span>
                <span>목</span>
                <span>금</span>
                <span>토</span>
              </div>

              {/* Calendar Day Grid */}
              <div className="grid grid-cols-7 gap-1">
                {/* Empty cells before month start */}
                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square bg-transparent" />
                ))}

                {/* Days of month */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const dayDate = new Date(year, month, dayNum);
                  const isSelected = selectedCalendarDate && 
                    selectedCalendarDate.getFullYear() === year &&
                    selectedCalendarDate.getMonth() === month &&
                    selectedCalendarDate.getDate() === dayNum;
                  
                  const isToday = new Date().getFullYear() === year &&
                    new Date().getMonth() === month &&
                    new Date().getDate() === dayNum;

                  const dayEvents = getEventsForDate(dayDate);

                  return (
                    <button
                      key={`day-${dayNum}`}
                      onClick={() => setSelectedCalendarDate(dayDate)}
                      className={`aspect-square rounded-xl border flex flex-col justify-between p-1.5 text-left transition-all relative cursor-pointer ${
                        isSelected
                          ? 'bg-incheon-blue/15 border-incheon-blue text-white shadow-lg'
                          : isToday
                          ? 'bg-white/5 border-incheon-yellow text-incheon-yellow font-bold'
                          : 'bg-[#050505] border-white/5 hover:border-white/10 text-white/70 hover:text-white'
                      }`}
                    >
                      <span className="text-[10px] font-bold">{dayNum}</span>
                      
                      {/* Dots for event indicator */}
                      {dayEvents.length > 0 && (
                        <div className="flex gap-0.5 justify-end">
                          {dayEvents.slice(0, 3).map(ev => {
                            const evType = ev.type || 'match';
                            return (
                              <span 
                                key={ev.id}
                                className={`w-1 h-1 rounded-full ${
                                  evType === 'match'
                                    ? 'bg-incheon-blue'
                                    : evType === 'gathering'
                                    ? 'bg-emerald-400'
                                    : 'bg-incheon-yellow'
                                }`} 
                              />
                            );
                          })}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected day events list (Right panel) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-5 relative min-h-[300px]">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-incheon-yellow" />
                
                <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4 text-incheon-blue" />
                  {selectedCalendarDate ? (
                    `${selectedCalendarDate.getMonth() + 1}월 ${selectedCalendarDate.getDate()}일 상세 일정`
                  ) : (
                    '일정 확인'
                  )}
                </h4>

                {selectedCalendarDate ? (
                  <div className="space-y-4">
                    {getEventsForDate(selectedCalendarDate).map(event => {
                      const eventType = event.type || 'match';
                      const isMatch = eventType === 'match';
                      const hasJoined = currentUser && event.participants && event.participants.includes(currentUser.email);
                      const pCount = event.participants ? event.participants.length : 0;

                      return (
                        <div 
                          key={event.id}
                          className="bg-black/50 border border-white/5 rounded-2xl p-4 space-y-3"
                        >
                          <div className="flex justify-between items-center">
                            <span className={`text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
                              eventType === 'match'
                                ? 'bg-incheon-blue/20 text-incheon-blue border border-incheon-blue/20'
                                : eventType === 'gathering'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'
                                : 'bg-incheon-yellow/10 text-incheon-yellow border border-incheon-yellow/20'
                            }`}>
                              {eventType === 'match' ? '⚽ 경기' : eventType === 'gathering' ? '👥 팬 모임' : '⚡ 특별 행사'}
                            </span>
                            <span className="text-[10px] text-white/40 font-mono font-bold">{event.date.split(' ')[1]}</span>
                          </div>

                          <h5 className="text-xs sm:text-sm font-black text-white">
                            {isMatch ? `${event.opponent}전` : event.title}
                          </h5>

                          {event.description && (
                            <p className="text-[11px] text-white/45 leading-relaxed font-medium">
                              {event.description}
                            </p>
                          )}

                          <div className="space-y-1 text-[11px] text-white/50 font-medium">
                            <p>📍 <strong className="text-white/70">장소:</strong> {event.stadium}</p>
                            {!isMatch && event.maxParticipants && (
                              <p>👥 <strong className="text-white/70">정원:</strong> {pCount} / {event.maxParticipants}명</p>
                            )}
                          </div>

                          {/* Action Button */}
                          <div className="pt-2">
                            {isMatch ? (
                              event.ticketLink && (
                                <a
                                  href={event.ticketLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full py-2 bg-incheon-blue hover:bg-[#004694] text-white text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  공식 티켓 예매하기
                                </a>
                              )
                            ) : (
                              <button
                                onClick={() => handleJoinEvent(event)}
                                disabled={!hasJoined && event.maxParticipants ? pCount >= event.maxParticipants : false}
                                className={`w-full py-2 text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                                  hasJoined
                                    ? 'bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20'
                                    : 'bg-white/5 hover:bg-incheon-blue/15 text-white/60 hover:text-white border border-white/5'
                                }`}
                              >
                                {hasJoined ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    참가 확정 (취소하려면 클릭)
                                  </>
                                ) : (
                                  <>
                                    <Users className="w-3 h-3 text-incheon-yellow" />
                                    참가 신청 등록
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {getEventsForDate(selectedCalendarDate).length === 0 && (
                      <p className="text-xs text-white/40 text-center py-12">
                        선택한 날짜에는 예정된 TVOV 공식 경기나 팬 행사, 모임 일정이 없습니다.
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-white/40 text-center py-12">
                    캘린더에서 확인하고 싶은 날짜를 클릭하시면 자세한 시간, 장소 및 참가 신청 옵션이 활성화됩니다.
                  </p>
                )}
              </div>
            </div>

          </div>
        )}
      </section>

      {/* Board & Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Latest Announcements */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <span className="w-1 h-5 bg-incheon-blue rounded-full" />
              최근 공지사항
            </h3>
            <button 
              onClick={() => setCurrentTab('content')} 
              className="text-xs text-white/40 hover:text-incheon-blue flex items-center gap-1 font-semibold cursor-pointer"
            >
              전체 보기 <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-4">
            {recentAnnouncements.map((post) => (
              <div 
                key={post.id}
                onClick={() => {
                  setSelectedPost(post);
                  setCurrentTab('content');
                }}
                className="bg-[#0a0a0a] p-4 rounded-2xl border border-white/5 hover:border-incheon-blue/20 transition-all cursor-pointer group flex justify-between items-center gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-incheon-blue transition-colors truncate">
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-2.5 text-[10px] text-white/40">
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{post.createdAt}</span>
                    <span>•</span>
                    <span>조회 {post.views}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/40 transition-colors flex-shrink-0" />
              </div>
            ))}
            
            {recentAnnouncements.length === 0 && (
              <p className="text-xs text-white/40 py-6">등록된 공지사항이 없습니다.</p>
            )}
          </div>
        </div>

        {/* Gallery Sneak Peek */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <span className="w-1 h-5 bg-incheon-yellow rounded-full" />
              갤러리 현장 스케치
            </h3>
            <button 
              onClick={() => setCurrentTab('content')} 
              className="text-xs text-white/40 hover:text-incheon-blue flex items-center gap-1 font-semibold cursor-pointer"
            >
              전체 보기 <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {galleryPreviews.map((post) => (
              <div
                key={post.id}
                onClick={() => {
                  setSelectedPost(post);
                  setCurrentTab('content');
                }}
                className="relative aspect-square rounded-xl overflow-hidden border border-white/5 hover:border-incheon-blue/25 transition-all cursor-pointer group"
              >
                <img 
                  src={post.imageUrl || "https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&w=300&q=80"} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2.5 flex items-end">
                  <p className="text-[9px] font-bold text-white truncate w-full">{post.title}</p>
                </div>
              </div>
            ))}

            {galleryPreviews.length === 0 && (
              <p className="text-xs text-white/40 py-6 col-span-3">등록된 스케치 사진이 없습니다.</p>
            )}
          </div>
        </div>

      </section>

    </div>
  );
}
