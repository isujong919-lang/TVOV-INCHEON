import React from 'react';
import { Instagram, Youtube, Mail, ExternalLink, ShieldAlert } from 'lucide-react';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ settings, setCurrentTab }: FooterProps) {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 text-white/50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="font-extrabold text-lg tracking-tighter text-white">
                {settings.siteName.split(' ')[0]} <span className="text-incheon-blue">{settings.siteName.split(' ').slice(1).join(' ') || "INCHEON"}</span>
              </span>
              <span className="text-[10px] bg-incheon-blue/20 text-incheon-blue border border-incheon-blue/30 px-2 py-0.5 rounded-full font-bold">
                YOUTH
              </span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed mb-4">
              인천 유나이티드 청소년 서포터즈 모임 TVOV(The Voice of Youth)는 숭의 아레나 N석에서 소리 높여 응원하며 푸른 열정을 함께 만들어 가고 있습니다.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-4">바로가기</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => setCurrentTab('home')} 
                  className="hover:text-incheon-blue transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  메인 홈
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('content')} 
                  className="hover:text-incheon-blue transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  공지 및 후기 보드
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('chants')} 
                  className="hover:text-incheon-blue transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  경기일정
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('register')} 
                  className="hover:text-incheon-blue/90 text-incheon-blue font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  서포터 가입 신청
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Social channels */}
          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-4">공식 채널 & 문의</h3>
            <p className="text-xs text-white/40 mb-4">청소년 서포터즈 소통 창구 및 SNS 링크입니다.</p>
            
            <div className="flex items-center gap-3 mb-5">
              {/* Instagram */}
              <a 
                href={settings.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
                title="인스타그램"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* Youtube */}
              <a 
                href={settings.youtubeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
                title="유튜브"
              >
                <Youtube className="w-4 h-4" />
              </a>

              {/* Kakao Open Chat */}
              <a 
                href={settings.kakaoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-8 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 flex items-center justify-center text-white/70 hover:text-white text-xs transition-all font-bold"
                title="카카오 오픈채팅"
              >
                오픈채팅
              </a>

              {/* Email */}
              <a 
                href={`mailto:${settings.contactEmail}`}
                className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
                title="이메일 문의"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <div className="text-[10px] text-white/30 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
              <span>인천 유나이티드 구단 팬들이 운영하는 청소년 모임입니다.</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/40">
          <div>
            <p>© {new Date().getFullYear()} TVOV INCHEON. ALL RIGHTS RESERVED. INCHEON UNITED YOUTH SUPPORTERS.</p>
          </div>
          <div className="flex gap-4">
            <a href="https://www.incheonutd.com/" target="_blank" rel="noopener noreferrer" className="hover:text-incheon-blue transition-colors flex items-center gap-1">
              공식 홈페이지 <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
