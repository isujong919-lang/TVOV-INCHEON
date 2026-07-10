import React, { useState } from 'react';
import { UserPlus, Send, CheckCircle2, AlertTriangle, Shield, Calendar, Phone, School, MessageSquare } from 'lucide-react';
import { Application } from '../types';

interface RegisterTabProps {
  addApplication: (app: Omit<Application, 'id' | 'status' | 'createdAt'>) => void;
}

export default function RegisterTab({ addApplication }: RegisterTabProps) {
  const [formData, setFormData] = useState({
    name: '',
    birthdate: '',
    phone: '',
    age: '',
    motivation: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Simplistic validation
    if (!formData.name || !formData.birthdate || !formData.phone || !formData.age || !formData.motivation) {
      setErrorMsg('모든 필드를 빠짐없이 기입해 주세요.');
      return;
    }

    // Format check for birthdate / phone (mild check)
    if (formData.phone.length < 10) {
      setErrorMsg('정확한 연락처를 입력해 주세요. (예: 010-1234-5678)');
      return;
    }

    // Call state modifier
    addApplication({
      name: formData.name,
      birthdate: formData.birthdate,
      phone: formData.phone,
      age: formData.age,
      motivation: formData.motivation
    });

    // Generate unique membership application serial
    const randId = Math.floor(1000 + Math.random() * 9000);
    setTicketNumber(`TVOV-2026-${randId}`);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      birthdate: '',
      phone: '',
      age: '',
      motivation: ''
    });
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 font-sans">
      
      {/* Tab Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
        <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center justify-center gap-2">
          <UserPlus className="w-8 h-8 text-incheon-blue" />
          청소년 서포터즈 가입 신청
        </h2>
        <p className="text-xs sm:text-sm text-white/60">
          인천 유나이티드 청소년 서포터 모임 TVOV와 함께 그라운드의 파랑검정 전사들에게 목소리를 전할 뜨거운 서포터를 기다립니다.
        </p>
      </div>

      {!submitted ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Rules / Guides Sidebar */}
          <div className="md:col-span-5 bg-[#0a0a0a] rounded-2xl border border-white/5 p-6 space-y-6">
            
            <div className="flex items-center gap-2 text-incheon-yellow font-bold text-sm uppercase tracking-wider pb-3 border-b border-white/10">
              <Shield className="w-5 h-5" />
              가입 자격 및 주의사항
            </div>

            <ul className="space-y-4 text-xs sm:text-sm text-white/60 leading-relaxed font-medium">
              <li className="flex gap-2 items-start">
                <span className="w-1.5 h-1.5 bg-incheon-blue rounded-full mt-2 flex-shrink-0" />
                <p>
                  <strong className="text-white">연령 조건:</strong> 2026년 기준 중·고등학생 연령대 청소년 (14세 ~ 19세) 누구나 지원 가능합니다.
                </p>
              </li>
              <li className="flex gap-2 items-start">
                <span className="w-1.5 h-1.5 bg-incheon-blue rounded-full mt-2 flex-shrink-0" />
                <p>
                  <strong className="text-white">열정 우선:</strong> 콜리더 지침에 따라 적극적으로 노래하고 함께 뛰며 깃발을 지탱할 끈기가 있는 분을 구합니다.
                </p>
              </li>
              <li className="flex gap-2 items-start">
                <span className="w-1.5 h-1.5 bg-incheon-blue rounded-full mt-2 flex-shrink-0" />
                <p>
                  <strong className="text-white">운영 수칙 준수:</strong> 경기장 내 상호 예의 및 소모임 원 수칙을 경건하게 지켜야 합니다.
                </p>
              </li>
              <li className="flex gap-2 items-start">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-white/40">
                  <strong className="text-white/60">주의:</strong> 기재된 번호로 임원진이 개별 연락(문자 혹은 전화)을 드려 가입 인터뷰를 진행하오니 연락처를 정확히 기재해 주세요.
                </p>
              </li>
            </ul>

            <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center gap-2.5 text-xs text-white/40">
              <AlertTriangle className="w-5 h-5 text-incheon-yellow flex-shrink-0" />
              <span>작성된 개인 정보는 TVOV 가입 심사 연락용으로만 소중히 관리되며 심사 완료 후 즉각 보안 폐기됩니다.</span>
            </div>

          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="md:col-span-7 bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            
            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-3 rounded-xl flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span className="font-semibold">{errorMsg}</span>
              </div>
            )}

            {/* Field: Name */}
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-bold text-white/80 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-white/30" />
                이름 (실명)
              </label>
              <input
                type="text"
                name="name"
                placeholder="홍길동"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none transition-all"
                required
              />
            </div>

            {/* Grid for Birth and Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Field: Birthdate */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-bold text-white/80 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-white/30" />
                  생년월일
                </label>
                <input
                  type="text"
                  name="birthdate"
                  placeholder="2010.05.20"
                  value={formData.birthdate}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none transition-all"
                  required
                />
              </div>

              {/* Field: Phone */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-bold text-white/80 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-white/30" />
                  연락처 (휴대폰)
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="010-1234-5678"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none transition-all"
                  required
                />
              </div>

            </div>

            {/* Field: Age */}
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-bold text-white/80 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-white/30" />
                연령 (나이)
              </label>
              <input
                type="text"
                name="age"
                placeholder="예: 17세, 18세 등"
                value={formData.age}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none transition-all"
                required
              />
            </div>

            {/* Field: Motivation */}
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-bold text-white/80 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-white/30" />
                지원 동기 및 각오
              </label>
              <textarea
                name="motivation"
                rows={5}
                placeholder="인천 유나이티드를 얼마나 응원하고 지지하는지, 그리고 우리 TVOV 소모임에 합류해서 어떤 서포팅 열정을 나누고 싶으신지 솔직하게 적어주세요!"
                value={formData.motivation}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none transition-all resize-none leading-relaxed"
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 bg-incheon-blue hover:bg-incheon-blue/90 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-incheon-blue/20 hover:scale-[1.01] flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
            >
              <Send className="w-4 h-4" />
              서포터 가입 서류 제출
            </button>

          </form>

        </div>
      ) : (
        /* Receipt / Ticket Animation after Submission */
        <div className="max-w-xl mx-auto bg-[#0a0a0a] border border-white/5 rounded-3xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden animate-fade-in">
          {/* Confetti decoration stripes */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-incheon-blue via-incheon-yellow to-incheon-blue" />
          
          <div className="w-16 h-16 bg-incheon-blue/15 text-incheon-blue border border-incheon-blue/20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-incheon-yellow" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-white">가입 서류 접수 완료!</h3>
            <p className="text-xs sm:text-sm text-white/60">TVOV 청소년 서포터즈 가입이 정상적으로 접수되었습니다.</p>
          </div>

          {/* Ticket / Virtual Pass layout */}
          <div className="bg-black/60 rounded-2xl border border-white/5 p-6 relative">
            {/* Ticket side-notches */}
            <div className="absolute top-1/2 -left-3 w-6 h-6 bg-[#050505] rounded-full border-r border-white/5 -translate-y-1/2" />
            <div className="absolute top-1/2 -right-3 w-6 h-6 bg-[#050505] rounded-full border-l border-white/5 -translate-y-1/2" />
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] text-white/40 font-bold border-b border-white/10 pb-3">
                <span className="tracking-wider uppercase text-incheon-blue">ENTRY TICKET</span>
                <span className="font-mono text-incheon-yellow">{ticketNumber}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-left">
                <div>
                  <span className="text-[9px] text-white/40 font-bold block">신청자명</span>
                  <span className="text-xs sm:text-sm font-bold text-white">{formData.name}</span>
                </div>
                <div>
                  <span className="text-[9px] text-white/40 font-bold block">연령</span>
                  <span className="text-xs sm:text-sm font-bold text-white truncate block">{formData.age}</span>
                </div>
                <div>
                  <span className="text-[9px] text-white/40 font-bold block">연락처</span>
                  <span className="text-xs sm:text-sm font-bold text-white font-mono">{formData.phone}</span>
                </div>
                <div>
                  <span className="text-[9px] text-white/40 font-bold block">신청 유형</span>
                  <span className="text-xs sm:text-sm font-bold text-incheon-blue">청소년 서포터</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-white/45 leading-relaxed max-w-sm mx-auto font-medium">
            작성해 주신 연락처로 수일 내 모임 임원진이 개별 연락(문자)드릴 예정입니다. 조금만 기다려 주시기 바랍니다!
          </div>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={handleReset}
              className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              새로 신청하기
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
