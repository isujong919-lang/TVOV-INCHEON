import { SiteSettings, Post, Chant, MatchSchedule, Application } from './types';

export const INITIAL_SETTINGS: SiteSettings = {
  siteName: "TVOV INCHEON",
  heroTitle: "비상하는 인천과 함께하는 뜨거운 청춘",
  heroSubtitle: "인천 유나이티드 청소년 서포터즈 모임 TVOV (The Voice of Youth)",
  noticeBanner: "🔥 2026 하반기 신규 청소년 서포터즈 상시 모집 진행 중! 가입 안내 탭을 확인하세요.",
  instagramUrl: "https://www.instagram.com/incheonutd/",
  youtubeUrl: "https://www.youtube.com/@IncheonUnitedFC",
  kakaoUrl: "https://open.kakao.com/",
  contactEmail: "tvov.incheon@gmail.com",
  primaryColor: "#0057B8" // 인천 유나이티드 상징 블루 (Sophisticated Dark)
};

export const INITIAL_POSTS: Post[] = [
  {
    id: "ann-1",
    category: "announcement",
    title: "📢 2026 하반기 신규 청소년 회원 모집 안내",
    content: `안녕하세요. 인천 유나이티드 청소년 서포터 소모임 TVOV(The Voice of Youth)입니다.

비상하는 인천 유나이티드와 함께 경기장 전율을 만들어 갈 뜨거운 가슴을 가진 청소년(중·고등학생 및 동 연령대 청소년) 여러분을 모집합니다!

[모집 대상]
- 인천 유나이티드를 사랑하는 모든 청소년 (14세 ~ 19세)
- 경기장에서 함께 소리 높여 목청껏 응원하고 싶으신 분
- 응원 깃발 제작, 소모임 운영, 경기 후기 글 작성 등에 동참하고 싶으신 분

[회원 혜택]
- 홈경기 N석 응원 구역(TVOV 응원 존) 통합 스탠딩 참여
- TVOV 전용 하반기 굿즈(머플러 및 티셔츠) 구매 자격 부여
- 원정 버스 응원 투어 참가지원 및 회원 할인 적용

[신청 방법]
- 본 웹사이트 상단의 '서포터 가입' 탭에서 온라인 신청서를 작성해 주시면 검토 후 개별 연락드립니다.

함께 파랑검정의 물결 속에서 목소리를 높여봅시다! 많은 지원 바랍니다.`,
    author: "TVOV 운영위원회",
    createdAt: "2026-07-08",
    views: 142
  },
  {
    id: "ann-2",
    category: "announcement",
    title: "⚽ 홈경기 스탠딩 구역 응원 지침 및 예절 안내",
    content: `서포팅 현장 내 안전과 열정적인 응원 문화를 위해 TVOV 회원이 지켜야 할 기본 에티켓을 공지합니다.

1. 응원 중 휴대폰 사용 자제: 90분 동안은 오직 그라운드와 파랑검정의 전사들에게만 집중합시다.
2. 깃발 지참 및 흔들기: 우리 구역의 대형 깃발 및 개인 깃발은 콜리더의 신호에 맞춰 힘차게 흔들어 주세요. (뒷사람 시야 방해가 있을 수 있으니 가창 응원 시 주로 흔듭니다)
3. 타인 비방 자제: 상대 팀이나 상대 팬을 향한 무분별한 욕설 및 비하 발언 대신, 오롯이 우리 인천 선수들을 향한 승리의 가창만을 울려 퍼지게 합시다.
4. 청소년 모임으로서의 자부심: 품위 있고 열정적인 태도로 인천 축구에 긍정적인 청소년 에너지를 불어넣어 주세요.

모두가 행복하고 열정적인 응원 구역을 위해 협조 부탁드립니다.`,
    author: "TVOV 콜리더",
    createdAt: "2026-07-05",
    views: 98
  },
  {
    id: "rev-1",
    category: "review",
    title: "🔥 [후기] 울산전 홈경기 폭우 속 혈투! 지치지 않았던 목소리",
    content: `지난 주말 숭의 아레나에서 펼쳐진 울산전 홈경기 다들 다녀오셨나요?
정말 경기 시작 전부터 폭우가 쏟아져서 다들 물에 빠진 생쥐 꼴이었지만, 열정만큼은 그 어느 때보다 뜨거웠습니다.

특히 후반 82분 무고사 선수의 극적인 동점골이 터졌을 때, 우리 TVOV 스탠딩 구역은 그야말로 광란의 도가니였습니다! 서로 껴안고 방방 뛰며 소리 지르다 보니 빗물인지 땀물인지 눈물인지 구분이 안 갈 정도였네요.

비록 아쉽게 승점 1점에 그쳤지만 끝까지 목이 터져라 소리쳐 응원한 보람이 있는 경기였습니다. 우리 청소년 서포터들의 쩌렁쩌렁한 목소리가 그라운드 위의 선수들에게 가닿았으리라 확신합니다.

다음 강원 원정에서도 이 기세 그대로 이어가서 반드시 승점 3점을 챙겨옵시다. 인천 유나이티드 할 수 있어!`,
    author: "김지한 (고2)",
    createdAt: "2026-07-09",
    views: 210
  },
  {
    id: "rev-2",
    category: "review",
    title: "🚌 [원정 후기] 강원 원정 버스 응원 투어 생생 후기!",
    content: `이번 강원 원정 경기에 저희 TVOV 회원 15명이 연대 버스를 타고 다녀왔습니다!
장거리 이동이라 새벽부터 만나 준비하는 게 쉽진 않았지만, 버스 안에서 다 같이 인천 응원가 메들리를 들으면서 가니까 피곤함도 잊게 되더군요.

원정 경기장에 도착하자마자 파란색, 검은색 셔츠를 입고 N석 원정석 정중앙에 모여 대형 깃발을 세팅했습니다. 원정경기였음에도 불구하고 저희의 뜨거운 응원 목소리가 홈팬들의 함성을 뚫고 나갔습니다.

아쉽게 경기 결과는 패배였지만, 경기가 끝난 후 선수들이 원정석으로 다가와 고개 숙여 인사할 때 아낌없는 박수와 '할 수 있어 인천!'을 외치며 위로했습니다. 

함께 울고 웃는 이 청춘의 한 페이지를 장식할 수 있어서 정말 뿌듯합니다. 다음 경기에도 원정길 다 함께 떠나요!`,
    author: "이지은 (중3)",
    createdAt: "2026-07-02",
    views: 185
  },
  {
    id: "gal-1",
    category: "gallery",
    title: "📸 TVOV 공식 신규 엠블럼 디자인 공개!",
    content: "우리 모임의 정체성을 담아 새롭게 디자인된 TVOV 공식 엠블럼입니다. 인천의 블루/블랙 스트라이프와 젊음을 상징하는 역동적인 날개를 형상화했습니다.",
    author: "TVOV 미디어팀",
    createdAt: "2026-07-07",
    views: 320,
    imageUrl: "/src/assets/images/tvov_logo_1783691196094.jpg"
  },
  {
    id: "gal-2",
    category: "gallery",
    title: "💙 전주성 원정 응원 현장 스케치 - 파랑검정 물결",
    content: "원정 경기장 스탠딩석을 가득 메우고 목청껏 응원하는 TVOV 서포터즈들의 뜨거웠던 열기를 가득 담은 현장 스케치 사진입니다.",
    author: "TVOV 미디어팀",
    createdAt: "2026-07-06",
    views: 450,
    imageUrl: "/src/assets/images/stadium_cheering_1783691213404.jpg"
  },
  {
    id: "gal-3",
    category: "gallery",
    title: "⚡ 숭의아레나 N석 청소년 스탠딩 구역의 열기",
    content: "인천축구전용경기장에서 푸른 깃발을 들고 파이팅 넘치게 90분 내내 응원을 펼치고 있는 우리들의 자랑스러운 뒷모습입니다.",
    author: "안도현 (고3)",
    createdAt: "2026-06-30",
    views: 289,
    imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80"
  }
];

export const INITIAL_CHANTS: Chant[] = [
  {
    id: "chant-1",
    title: "🎵 인천 유나이티드 (새우깡 응원가)",
    lyrics: `(오오오~ 오오오~ 오오오오오~)
오 나의 인천 나의 사랑 나의 청춘
언제까지나 너와 함께 하리라
파란 물결 검은 심장 품고 달리는
인천의 전사들이여 날아올라라!
인! 천! 유! 나! 이! 티! 드!`,
    description: "인천 유나이티드의 가장 대표적인 가창 응원가로, 경기 시작 전과 후반 막판 분위기를 고조시킬 때 어깨동무를 하고 부르는 메인 웅장곡입니다.",
    audioDuration: "2:15"
  },
  {
    id: "chant-2",
    title: "🎵 승리의 함성",
    lyrics: `오오오 인천의 날개여 깨어나라
우리의 심장이 승리를 노래하리라
가라 가라 승리를 위해 가라
파랑검정 깃발 아래 영원한 승리뿐이다!
인천! (짝짝짝) 인천! (짝짝짝) 승리하리라!`,
    description: "경기 시작 전 선수 입장 및 전반 극초반 분위기를 압도하기 위해 목청껏 소리 높여 외치는 빠른 비트의 응원가입니다.",
    audioDuration: "1:45"
  },
  {
    id: "chant-3",
    title: "🎵 할 수 있어 인천 (시그니처)",
    lyrics: `할 수 있어 인천! 
오오오오 힘을 내라 인천!
우리가 뒤에 있다 두려워하지 말고 싸워라
할 수 있어 인천!
승리를 향해 힘차게 전진하자!`,
    description: "실점했을 때나 경기력이 다소 풀리지 않을 때, 선수들에게 기를 불어넣기 위해 N석 서포터즈 전체가 가슴 치며 진심을 다해 전하는 인천만의 격려가입니다.",
    audioDuration: "2:30"
  },
  {
    id: "chant-4",
    title: "🎵 파랑검정 우리의 자부심",
    lyrics: `파란색 검은색 우리의 유니폼
내 평생 바쳐 사랑할 인천 유나이티드
숭의의 하늘 아래 울려퍼질 우리 목소리
오직 승리만을 갈망하는 전사들이여 나아가라!`,
    description: "심플하지만 묵직한 베이스 멜로디에 맞춰 스카프를 펼쳐들고 좌우로 흔들며 찬란함을 노래하는 서정적인 응원곡입니다.",
    audioDuration: "2:00"
  }
];

export const INITIAL_MATCHES: MatchSchedule[] = [
  {
    id: "match-1",
    opponent: "울산 HD FC",
    opponentLogoUrl: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=80&q=80",
    date: "2026.07.18 19:00",
    stadium: "인천축구전용경기장 (숭의아레나)",
    isHome: true,
    ticketLink: "https://www.ticketlink.co.kr/sports/football/78#menu1",
    type: "match"
  },
  {
    id: "gat-1",
    opponent: "TVOV 운영진",
    date: "2026.07.15 15:00",
    stadium: "인천축구전용구장 동측 광장",
    isHome: true,
    type: "gathering",
    title: "🎨 TVOV 응원 현수막 및 대형 깃발 직접 페인팅 제작 모임",
    description: "홈경기 때 흔들 대형 깃발과 난간 지지용 현수막 천을 직접 페인팅 제작하는 오프라인 팬 모임입니다. 물감이 묻어도 되는 편한 옷과 뜨거운 심장만 준비해서 오세요! (간식 및 음료 제공)",
    maxParticipants: 15,
    participants: ["isujong919@gmail.com"]
  },
  {
    id: "match-2",
    opponent: "포항 스틸러스",
    opponentLogoUrl: "https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&w=80&q=80",
    date: "2026.07.25 19:30",
    stadium: "포항 스틸야드 (원정)",
    isHome: false,
    ticketLink: "https://www.ticketlink.co.kr/sports/football/78#menu1",
    type: "match"
  },
  {
    id: "spe-1",
    opponent: "TVOV 콜리더단",
    date: "2026.07.28 18:30",
    stadium: "숭의 청소년 수련관 다목적실",
    isHome: true,
    type: "special",
    title: "⚡ TVOV 신임 메가폰 콜리더 데뷔 및 북(Drum) 연습 세션",
    description: "신규 응원 멜로디의 템포 조율과 메가폰 구호 연습을 진행합니다. 서포터 가입 신청을 완료하신 분들 및 열성 회원 누구나 참여 가능하며, 새로운 드럼 연주 비트를 배울 기회입니다.",
    maxParticipants: 30,
    participants: []
  },
  {
    id: "match-3",
    opponent: "수원 FC",
    opponentLogoUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=80&q=80",
    date: "2026.08.02 19:00",
    stadium: "인천축구전용경기장 (숭의아레나)",
    isHome: true,
    ticketLink: "https://www.ticketlink.co.kr/sports/football/78#menu1",
    type: "match"
  }
];

export const INITIAL_APPLICATIONS: Application[] = [];
