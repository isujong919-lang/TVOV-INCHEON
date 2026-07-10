import React, { useState } from 'react';
import { Calendar, Ticket, MapPin, Edit, Trash2 } from 'lucide-react';
import { Chant, MatchSchedule } from '../types';

interface ChantTabProps {
  chants: Chant[];
  matches: MatchSchedule[];
  isAdmin: boolean;
  updateChant: (chant: Chant) => void;
  deleteChant: (id: string) => void;
  updateMatch: (match: MatchSchedule) => void;
  deleteMatch: (id: string) => void;
}

export default function ChantTab({ 
  chants, 
  matches,
  isAdmin,
  updateChant,
  deleteChant,
  updateMatch,
  deleteMatch
}: ChantTabProps) {
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);
  const [editMatchForm, setEditMatchForm] = useState<{
    opponent: string;
    stadium: string;
    date: string;
    isHome: boolean;
    ticketLink: string;
  } | null>(null);

  const startEditingMatch = (match: MatchSchedule) => {
    setEditingMatchId(match.id);
    setEditMatchForm({
      opponent: match.opponent || '',
      stadium: match.stadium || '',
      date: match.date || '',
      isHome: match.isHome,
      ticketLink: match.ticketLink || ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 font-sans space-y-12">
      
      {/* Match Schedule section */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
            <Calendar className="w-7 h-7 text-incheon-yellow" />
            2026시즌 최근 경기 일정
          </h2>
          <p className="text-sm text-white/60 font-sans">TVOV 청소년 스탠딩 소모임 구역 운영 일정 및 구단 매치 정보입니다.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match) => {
            if (editingMatchId === match.id) {
              return (
                <div
                  key={match.id}
                  className="bg-[#0a0a0a] rounded-2xl border border-incheon-blue p-5 space-y-4 font-sans"
                >
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/50 uppercase tracking-widest">상대팀 또는 행사 제목</label>
                    <input
                      type="text"
                      value={editMatchForm?.opponent}
                      onChange={(e) => setEditMatchForm(prev => prev ? { ...prev, opponent: e.target.value } : null)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-incheon-blue"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/50 uppercase tracking-widest">경기 날짜 (예: 2026.07.12)</label>
                    <input
                      type="text"
                      value={editMatchForm?.date}
                      onChange={(e) => setEditMatchForm(prev => prev ? { ...prev, date: e.target.value } : null)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-incheon-blue"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/50 uppercase tracking-widest">장소 / 경기장</label>
                    <input
                      type="text"
                      value={editMatchForm?.stadium}
                      onChange={(e) => setEditMatchForm(prev => prev ? { ...prev, stadium: e.target.value } : null)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-incheon-blue"
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <label className="text-xs font-semibold text-white/70 flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        checked={editMatchForm?.isHome === true}
                        onChange={() => setEditMatchForm(prev => prev ? { ...prev, isHome: true } : null)}
                        className="accent-incheon-blue"
                      />
                      홈 경기
                    </label>
                    <label className="text-xs font-semibold text-white/70 flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        checked={editMatchForm?.isHome === false}
                        onChange={() => setEditMatchForm(prev => prev ? { ...prev, isHome: false } : null)}
                        className="accent-incheon-blue"
                      />
                      원정 경기
                    </label>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/50 uppercase tracking-widest">예매 티켓링크 주소</label>
                    <input
                      type="text"
                      value={editMatchForm?.ticketLink}
                      onChange={(e) => setEditMatchForm(prev => prev ? { ...prev, ticketLink: e.target.value } : null)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-incheon-blue font-mono"
                      placeholder="https://..."
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingMatchId(null)}
                      className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold text-white/70"
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (editMatchForm) {
                          updateMatch({
                            ...match,
                            opponent: editMatchForm.opponent,
                            stadium: editMatchForm.stadium,
                            date: editMatchForm.date,
                            isHome: editMatchForm.isHome,
                            ticketLink: editMatchForm.ticketLink || undefined
                          });
                          setEditingMatchId(null);
                        }
                      }}
                      className="px-3 py-1.5 bg-incheon-blue hover:bg-incheon-blue/90 rounded-lg text-[10px] font-bold text-white"
                    >
                      저장
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div 
                key={match.id}
                className="bg-[#0a0a0a] rounded-2xl border border-white/5 overflow-hidden shadow-lg hover:border-white/10 hover:shadow-xl transition-all duration-300 relative group font-sans flex flex-col justify-between"
              >
                {/* Admin controls inside card */}
                {isAdmin && (
                  <div className="absolute top-3 right-3 z-10 flex gap-1 bg-black/60 backdrop-blur-sm p-1 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startEditingMatch(match)}
                      className="p-1 hover:bg-white/10 text-white/70 hover:text-white rounded transition-colors"
                      title="수정"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('이 매치 일정을 삭제하시겠습니까?')) {
                          deleteMatch(match.id);
                        }
                      }}
                      className="p-1 hover:bg-red-950/30 text-red-400 hover:text-red-300 rounded transition-colors"
                      title="삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="p-5 sm:p-6 space-y-4">
                  {/* Category badging */}
                  <div className="flex justify-between items-center">
                    <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      match.isHome 
                        ? 'bg-incheon-blue/20 text-incheon-blue border border-incheon-blue/30' 
                        : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                    }`}>
                      {match.isHome ? "HOME MATCH" : "AWAY MATCH"}
                    </span>
                    
                    <span className="text-[10px] font-mono text-white/40 font-bold">{match.date}</span>
                  </div>

                  {/* Team banner display */}
                  <div className="flex items-center justify-between py-2 border-y border-white/5 my-1">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center p-1.5 flex-shrink-0">
                        <span className="text-[11px] font-bold text-incheon-blue">인천</span>
                      </div>
                      <span className="font-extrabold text-white text-sm sm:text-base">인천</span>
                    </div>

                    <span className="text-xs font-black text-white/20 italic">VS</span>

                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-white text-sm sm:text-base">{match.opponent}</span>
                      <div className="w-10 h-10 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center p-1.5 overflow-hidden flex-shrink-0">
                        <img 
                          src={match.opponentLogoUrl || "https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&w=80&q=80"} 
                          alt={match.opponent} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Stadium details */}
                  <div className="flex items-center gap-1.5 text-xs text-white/55">
                    <MapPin className="w-3.5 h-3.5 text-white/20" />
                    <span>{match.stadium}</span>
                  </div>
                </div>

                {/* Action ticketing bottom bar */}
                {match.ticketLink && (
                  <a
                    href={match.ticketLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/5 hover:bg-incheon-blue/10 border-t border-white/5 hover:border-incheon-blue/10 text-white/50 hover:text-white transition-all py-3 px-5 text-center text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Ticket className="w-3.5 h-3.5 text-incheon-yellow" />
                    티켓 구매 바로가기
                  </a>
                )}
              </div>
            );
          })}

          {matches.length === 0 && (
            <p className="text-sm text-white/40 py-6 col-span-3">등록된 매치 일정이 없습니다.</p>
          )}
        </div>
      </section>

    </div>
  );
}
