import React, { useState } from 'react';
import { Users, Check, Clock, ShieldAlert, CheckCircle, XCircle } from 'lucide-react';
import { Application } from '../types';

interface ApplicationsTabProps {
  applications: Application[];
  updateApplicationStatus: (id: string, status: 'approved' | 'rejected') => void;
  isAdmin: boolean;
}

export default function ApplicationsTab({
  applications,
  updateApplicationStatus,
  isAdmin
}: ApplicationsTabProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  // Restricted Access Screen
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 font-sans">
        <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-8 text-center space-y-6 shadow-2xl relative">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-red-600" />
          
          <div className="w-14 h-14 bg-red-500/10 border border-red-500/10 rounded-2xl flex items-center justify-center mx-auto text-red-500">
            <ShieldAlert className="w-6 h-6" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold text-white tracking-tight">접근 권한 제한</h2>
            <p className="text-xs text-white/50 leading-relaxed font-semibold font-sans">
              관리자 권한을 부여받은 회원만 접근 가능합니다.<br />
              상단의 <strong className="text-incheon-blue">관리자 권한</strong> 스위치를 활성화해 주세요.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const pendingApps = applications.filter(app => app.status === 'pending');
  const approvedApps = applications.filter(app => app.status === 'approved');
  const rejectedApps = applications.filter(app => app.status === 'rejected');

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 font-sans space-y-8">
      {/* Overview Card */}
      <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
            <Users className="w-6 h-6 text-incheon-blue" />
            가입 신청서 승인 데스크
          </h2>
          <p className="text-xs text-white/50">신입 서포터 가입 서류들을 실시간으로 승인 또는 보류할 수 있는 전용 관리 패널입니다.</p>
        </div>

        {/* Stats Grid */}
        <div className="flex gap-4 sm:gap-6">
          <div className="bg-white/5 rounded-2xl p-3 px-5 border border-white/5 text-center">
            <span className="text-[10px] font-bold text-white/40 block mb-0.5">대기중</span>
            <span className="text-xl font-black text-incheon-yellow font-mono">{pendingApps.length}</span>
          </div>
          <div className="bg-white/5 rounded-2xl p-3 px-5 border border-white/5 text-center">
            <span className="text-[10px] font-bold text-white/40 block mb-0.5">승인됨</span>
            <span className="text-xl font-black text-incheon-blue font-mono">{approvedApps.length}</span>
          </div>
          <div className="bg-white/5 rounded-2xl p-3 px-5 border border-white/5 text-center">
            <span className="text-[10px] font-bold text-white/40 block mb-0.5">총 접수</span>
            <span className="text-xl font-black text-white font-mono">{applications.length}</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-white/5 pb-1">
        {[
          { id: 'all', name: '전체 보기', count: applications.length },
          { id: 'pending', name: '심사 대기', count: pendingApps.length },
          { id: 'approved', name: '최종 승인', count: approvedApps.length },
          { id: 'rejected', name: '가입 보류', count: rejectedApps.length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
              filter === tab.id
                ? 'bg-incheon-blue text-white'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.name}
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
              filter === tab.id ? 'bg-white/20 text-white' : 'bg-white/5 text-white/40'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Application Cards */}
      <div className="space-y-5">
        {filteredApplications.map((app) => (
          <div 
            key={app.id}
            className={`p-6 rounded-2xl border transition-all duration-200 ${
              app.status === 'pending'
                ? 'bg-[#0c0c0c] border-incheon-yellow/10 hover:border-incheon-yellow/20'
                : app.status === 'approved'
                ? 'bg-incheon-blue/5 border-incheon-blue/20'
                : 'bg-zinc-950/40 border-white/5'
            } space-y-4 shadow-lg`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/5">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h4 className="text-lg font-black text-white">{app.name}</h4>
                  <span className="text-xs bg-white/5 border border-white/10 px-2 py-0.5 rounded-md text-white/60 font-bold">{app.age}</span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/40 font-mono">
                  <span>신청일: {app.createdAt}</span>
                  <span>연락처: {app.phone}</span>
                  <span>생년월일: {app.birthdate}</span>
                </div>
              </div>

              {/* Status Badge */}
              <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 ${
                app.status === 'pending'
                  ? 'bg-incheon-yellow/10 text-incheon-yellow border border-incheon-yellow/20'
                  : app.status === 'approved'
                  ? 'bg-incheon-blue/15 text-incheon-blue border border-incheon-blue/35'
                  : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
              }`}>
                {app.status === 'pending' ? (
                  <>
                    <Clock className="w-3 h-3" />
                    심사중
                  </>
                ) : app.status === 'approved' ? (
                  <>
                    <CheckCircle className="w-3 h-3" />
                    승인완료
                  </>
                ) : (
                  <>
                    <XCircle className="w-3 h-3" />
                    보류됨
                  </>
                )}
              </span>
            </div>

            {/* Motivation Section */}
            <div className="text-sm text-white/80 leading-relaxed bg-black/40 p-5 rounded-2xl border border-white/5 font-sans">
              <span className="text-[10px] font-black uppercase tracking-wider text-white/30 block mb-2">지원동기 및 포부</span>
              {app.motivation}
            </div>

            {/* Actions for Pending State */}
            {app.status === 'pending' && (
              <div className="flex justify-end gap-2.5 pt-1">
                <button
                  onClick={() => {
                    if (confirm(`${app.name} 님의 가입 신청을 보류하시겠습니까?`)) {
                      updateApplicationStatus(app.id, 'rejected');
                    }
                  }}
                  className="px-4 py-2 bg-white/5 hover:bg-red-950/20 text-white/60 hover:text-red-400 border border-white/5 hover:border-red-900/40 text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  가입 보류
                </button>
                <button
                  onClick={() => {
                    updateApplicationStatus(app.id, 'approved');
                  }}
                  className="px-4 py-2 bg-incheon-blue hover:bg-incheon-blue/90 text-white text-xs font-black rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-incheon-blue/15"
                >
                  <Check className="w-3.5 h-3.5" />
                  가입 최종승인
                </button>
              </div>
            )}
          </div>
        ))}

        {filteredApplications.length === 0 && (
          <div className="text-center py-16 bg-[#0a0a0a] border border-white/5 rounded-3xl space-y-3">
            <div className="w-12 h-12 bg-white/5 border border-white/5 text-white/30 flex items-center justify-center rounded-2xl mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white/70">신청서 항목이 없습니다</h4>
            <p className="text-xs text-white/40 max-w-xs mx-auto">
              현재 필터({filter === 'all' ? '전체' : filter === 'pending' ? '심사 대기' : filter === 'approved' ? '최종 승인' : '가입 보류'}) 조건에 해당하는 서포터 가입 서류가 존재하지 않습니다.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
