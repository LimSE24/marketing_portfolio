/*
  포트폴리오 내용은 이 파일만 고치면 됩니다.
  - 파일은 assets/ 안의 각 폴더에 넣고, 경로를 src 에 적어 주세요.
  - 목록에는 아래쪽에 적은(나중에 추가한) 작업이 먼저 보입니다. 새 작업은 각 분류의 맨 아래에 추가하세요.
  - src 가 비어 있으면 "작업물 넣을 자리" 박스가 대신 보입니다.
  - 쇼츠는 mp4 파일(src)을 권장합니다. 유튜브 주소(youtube)도 같이 적으면 "원본 게시물 보기" 버튼이 생깁니다.
  - 카드뉴스는 slides 에 이미지 경로를 순서대로, 광고 소재·상세페이지는 src(한 장) 또는 images(여러 장)를 씁니다.
  - 상세 화면 왼쪽 정보 (채운 것만 보입니다):
      type(구분) / goal(기획 의도) / request(업체 요청) / target(타깃) / role(맡은 역할) / point(디자인 포인트)
      tools(사용 툴) / period(작업 기간) / result(성과 — 실제 수치가 있을 때만)
      outcome(진행 결과 — 성과 수치 대신 집행 여부·진행 상황을 적을 때)
  - video: 카드뉴스를 영상으로도 올렸다면 그 링크(유튜브 쇼츠·인스타 릴스) 또는 mp4 경로 (videoRatio: 영상 비율, 정사각형은 "1 / 1")
  - stats: 성과 수치를 [["이름", "값"], ...] 로 적으면 숫자 카드로 보입니다. statsNote(한 줄 분석), statsDate(집계일)도 함께
  - best: 목록 썸네일에 강조 라벨을 붙입니다. 예) best: "최고 성과"
  - personal: true 이면 "개인 작업" 라벨이 붙습니다 (type 은 "개인 프로젝트")
  - ratio: 카드 비율. 정사각형은 "1 / 1", 세로형은 "4 / 5"(기본값)
*/
window.PORTFOLIO = {
  profile: {
    name: "임상은",
    role: "Content Marketer",
    intro: "기획부터 업로드까지, 숏폼·카드뉴스·광고로\n브랜드가 말하고 싶은 것을 보이게 만듭니다.",
    email: "limsangeun24@gmail.com",
    phone: "010-9171-8781",
    links: [
      // { label: "Instagram", url: "https://instagram.com/..." },
    ],
  },

  // 쇼츠 분류: 여기 적은 순서대로 쇼츠 페이지에 버튼이 생깁니다
  // seq: 보내준 순서. "전체"에서는 분류와 상관없이 이 순서로 정렬 (새 쇼츠는 가장 큰 번호 + 1)
  shortsGroups: ["숏드라마", "메타 광고", "릴스", "제휴업체", "브이로그", "트렌드 광고"],
  // 쇼츠 페이지 위 시리즈 요약 (group 을 누르면 그 분류만 보임)
  shortsSummary: {
    title: "숏드라마 시리즈 성과",
    group: "숏드라마",
    items: [["편수", "10편"], ["총 조회수", "약 1.5만"], ["총 시청 시간", "약 62시간"], ["좋아요", "183"], ["구독자", "+41명"]],
    date: "2026.12.10 기준 (1~8편은 12.08 집계)",
  },

  shorts: [
    { group: "숏드라마", title: "숏드라마 1", seq: 1, client: "리턴엑스", desc: "1편 · 남편이 수상하다", src: "assets/shorts/drama/ep1.mp4", poster: "assets/shorts/drama/ep1.jpg", youtube: "",
      stats: [["조회수", "약 1,100"], ["시청 시간", "5.5시간"], ["계속 시청", "49.7%"], ["좋아요", "19"], ["구독자", "+3명"], ["신규 시청자", "97%"]],
      statsNote: "신규 시청자 비중 97% — 기존 구독자 밖의 새로운 잠재 고객에게 브랜드를 노출",
      statsDate: "2026.12.08 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "" },
    { group: "숏드라마", title: "숏드라마 2", seq: 2, client: "리턴엑스", desc: "2편 · 부부 크루 대결", src: "assets/shorts/drama/ep2.mp4", poster: "assets/shorts/drama/ep2.jpg", youtube: "",
      stats: [["조회수", "약 1,600"], ["시청 시간", "5.3시간"], ["계속 시청", "50.8%"], ["좋아요", "19"], ["구독자", "+2명"], ["신규 시청자", "92%"]],
      statsNote: "조회수 약 1,600회 확보, 계속 시청 비율 50% 돌파",
      statsDate: "2026.12.08 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "" },
    { group: "숏드라마", title: "숏드라마 3", seq: 3, client: "리턴엑스", desc: "3편 · 사장님의 비밀", src: "assets/shorts/drama/ep3.mp4", poster: "assets/shorts/drama/ep3.jpg", youtube: "",
      stats: [["조회수", "약 1,300"], ["시청 시간", "6.0시간"], ["계속 시청", "51.0%"], ["좋아요", "13"], ["구독자", "+2명"], ["신규 시청자", "95%"]],
      statsNote: "2편보다 조회수는 낮지만 총 시청 시간은 더 높았고, 신규 시청자 비중 95% 기록",
      statsDate: "2026.12.08 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "" },
    { group: "숏드라마", title: "숏드라마 4", seq: 4, client: "리턴엑스", desc: "4편 · 시어머니의 반격", src: "assets/shorts/drama/ep4.mp4", poster: "assets/shorts/drama/ep4.jpg", youtube: "",
      best: "최고 조회수",
      stats: [["조회수", "약 2,700"], ["시청 시간", "12.8시간"], ["계속 시청", "60.3%"], ["좋아요", "27"], ["구독자", "+8명"], ["신규 시청자", "89%"]],
      statsNote: "시리즈 10편 중 조회수 · 시청 시간 최고 기록",
      statsDate: "2026.12.08 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "" },
    { group: "숏드라마", title: "숏드라마 5", seq: 5, client: "리턴엑스", desc: "5편 · 의심하는 친구", src: "assets/shorts/drama/ep5.mp4", poster: "assets/shorts/drama/ep5.jpg", youtube: "",
      stats: [["조회수", "426"], ["시청 시간", "1.0시간"], ["계속 시청", "34.7%"], ["좋아요", "3"], ["구독자", "+3명"], ["신규 시청자", "70%"]],
      statsNote: "조회수는 상대적으로 낮았지만 구독자 +3명 기록. 향후 초반 후킹과 스토리 전개 개선에 참고할 지점을 확인",
      statsDate: "2026.12.08 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "" },
    { group: "숏드라마", title: "숏드라마 6", seq: 6, client: "리턴엑스", desc: "6편 · 수상한 커피", src: "assets/shorts/drama/ep6.mp4", poster: "assets/shorts/drama/ep6.jpg", youtube: "",
      stats: [["조회수", "약 1,000"], ["시청 시간", "3.4시간"], ["계속 시청", "55.7%"], ["좋아요", "8"], ["구독자", "+1명"], ["신규 시청자", "76%"]],
      statsNote: "계속 시청 비율 55.7%로 시청 유지는 안정적으로 기록",
      statsDate: "2026.12.08 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "", outcome: "상표권 이슈로 현재 유튜브 채널에서 비공개 처리 (성과는 비공개 전 집계 기준)" },
    { group: "숏드라마", title: "숏드라마 7", seq: 7, client: "리턴엑스", desc: "7편 · 수상한 제안", src: "assets/shorts/drama/ep7.mp4", poster: "assets/shorts/drama/ep7.jpg", youtube: "",
      stats: [["조회수", "약 2,000"], ["시청 시간", "7.0시간"], ["계속 시청", "60.0%"], ["좋아요", "20"], ["구독자", "+3명"], ["신규 시청자", "98%"]],
      statsNote: "게시 후 48시간 조회수의 약 96%(159회 중 152회)가 Shorts 피드에서 유입 — 추천 피드를 타고 신규 시청자(98%)에게 확산",
      statsDate: "2026.12.08 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "" },
    { group: "숏드라마", title: "숏드라마 8", seq: 8, client: "리턴엑스", desc: "8편 · 불편한 후기", src: "assets/shorts/drama/ep8.mp4", poster: "assets/shorts/drama/ep8.jpg", youtube: "",
      best: "최고 반응",
      stats: [["조회수", "약 2,600"], ["시청 시간", "10.1시간"], ["계속 시청", "58.9%"], ["좋아요", "47"], ["구독자", "+9명"]],
      statsNote: "게시 하루 만에 조회수 약 2,600회, 좋아요 47개 · 구독자 +9명으로 시리즈 최고 반응 기록",
      statsDate: "2026.12.08 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "" },
    { group: "숏드라마", title: "숏드라마 9", seq: 9, client: "리턴엑스", desc: "9편 · 수상한 단골", src: "assets/shorts/drama/ep9.mp4", poster: "assets/shorts/drama/ep9.jpg", youtube: "", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "" },
    { group: "숏드라마", title: "숏드라마 10", seq: 10, client: "리턴엑스", desc: "10편 · 의심스러운 효도", src: "assets/shorts/drama/ep10.mp4", poster: "assets/shorts/drama/ep10.jpg", youtube: "",
      best: "최고 시청 유지",
      stats: [["조회수", "약 2,500"], ["시청 시간", "10.7시간"], ["계속 시청", "69.4%"], ["좋아요", "24"], ["구독자", "+8명"]],
      statsNote: "게시 약 하루 만에 조회수 약 2,500회, 계속 시청 비율 69.4%로 시리즈 최고 — 조회의 약 96%가 Shorts 피드에서 유입",
      statsDate: "2026.12.10 기준", goal: "리턴엑스의 새로운 서비스 '엑스크루'의 기능과 참여 방식을 일상 속 에피소드로 풀어, 처음 보는 사람도 쉽고 재미있게 이해하도록 기획한 숏드라마 시리즈 (총 10편)", target: "", role: "기획부터 제작·편집까지 1인 전담 · 유튜브 채널 세팅 및 운영", tools: "Claude, Higgsfield (AI 영상), CapCut (편집)", period: "", result: "", outcome: "상표권 이슈로 현재 유튜브 채널에서 비공개 처리 (성과는 비공개 전 집계 기준)" },
    { group: "메타 광고", title: "메타 광고 1", seq: 12, client: "리턴엑스", desc: "엑스크루 메타 광고 시안", src: "assets/shorts/meta/meta1.mp4", poster: "assets/shorts/meta/meta1.jpg", youtube: "", type: "실무 (회사 업무) · 메타 광고 시안", goal: "리턴엑스의 서비스 '엑스크루'를 메타(인스타그램) 광고로 홍보", target: "", role: "기획부터 제작·편집까지 1인 전담", tools: "CapCut (편집)", period: "약 2시간", result: "", outcome: "메타 광고용으로 제작했지만, 다른 소재를 우선 집행하기로 하면서 집행하지 않은 시안" },
    { group: "메타 광고", title: "메타 광고 2", seq: 22, client: "리턴엑스", desc: "리턴엑스 with crew 모션그래픽 메타 광고 · 팔로워 0명이어도 OK", src: "assets/shorts/meta/meta2.mp4", poster: "assets/shorts/meta/meta2.jpg", youtube: "",
      type: "실무 (회사 업무) · 메타 광고", goal: "팔로워가 없어도 동네 맛집 콘텐츠로 시작할 수 있다는 메시지로, 리턴엑스 with crew 활동(캠페인 선택 → 콘텐츠 제작 → 보상)을 쉽게 보여주고 리턴엑스 방문으로 이어지게 함", target: "SNS 팔로워가 적어도 맛집 탐방을 좋아하는 2030",
      point: "3D 캐릭터와 큰 숫자 '0'으로 첫 장면 후킹을 만들고, 짧은 문장 단위 모션 텍스트로 활동 흐름을 18초 안에 전달",
      role: "기획부터 제작·편집까지 1인 전담", tools: "ChatGPT (3D 캐릭터 생성), Claude (영상 제작)", period: "약 2시간", result: "", outcome: "메타 광고용으로 제작했으며, 다른 영상 소재를 먼저 집행하기로 하면서 현재는 집행 전인 시안" },
    { group: "메타 광고", title: "메타 광고 3", seq: 24, client: "리턴엑스", desc: "리턴엑스 with crew 메타 광고 · 오늘의 메뉴판", src: "assets/shorts/meta/meta3.mp4", poster: "assets/shorts/meta/meta3.jpg", youtube: "",
      type: "실무 (회사 업무) · 메타 광고", goal: "실제 캠페인의 활동별 보상을 '메뉴판'처럼 보여줘, 하고 싶은 활동만 골라 신청할 수 있다는 점을 알리고 리턴엑스 with crew 캠페인 둘러보기로 이어지게 함", target: "부담 없이 동네 매장 홍보 부업을 시작하고 싶은 사람",
      point: "\"우리 동네 매장 홍보해주고 58,000원?\" 질문으로 시작해, 메뉴판 → 실제 앱 화면 → 선택 신청 순서로 보상 구조를 17초 안에 전달",
      role: "기획부터 제작·편집까지 1인 전담", tools: "Claude (영상 제작)", period: "약 2시간", result: "", outcome: "메타 광고용으로 제작한 시안으로, 현재 집행 전" },
    { group: "메타 광고", title: "메타 광고 4", seq: 25, client: "리턴엑스", desc: "리턴엑스 with crew 메타 광고 · 경기 광주 크루 모집", src: "assets/shorts/meta/meta4.mp4", poster: "assets/shorts/meta/meta4.jpg", youtube: "",
      type: "실무 (회사 업무) · 메타 광고", goal: "경기 광주 지역에 열린 캠페인을 지도 위에 보여줘, 우리 동네에서 활동할 크루를 모집하고 리턴엑스 with crew 캠페인 둘러보기로 이어지게 함", target: "경기 광주 지역에 사는 사람",
      point: "지도와 매장 핀으로 '우리 동네' 느낌을 살리고, 열린 캠페인 → 매장 상세 → 모집 인원·보상 순서로 실제 앱 화면을 보여줌 (17초)",
      role: "기획부터 제작·편집까지 1인 전담", tools: "Claude (영상 제작)", period: "약 2시간", result: "", outcome: "메타 광고용으로 제작한 시안으로, 현재 집행 전" },
    { group: "릴스", title: "릴스 1", seq: 11, client: "리턴엑스", desc: "엑스크루 홍보 릴스", src: "assets/shorts/reels/reel1.mp4", poster: "assets/shorts/reels/reel1.jpg", youtube: "", type: "실무 (회사 업무)", goal: "리턴엑스의 서비스 '엑스크루'를 인스타그램 릴스로 홍보", target: "", role: "기획부터 제작·편집까지 1인 전담", tools: "VLLO (편집)", period: "약 3시간", result: "", outcome: "회사 인스타그램 계정에 게시. 현재는 상표권 이슈로 비공개 처리" },
    { group: "릴스", title: "릴스 2", seq: 16, client: "리턴엑스", desc: "직장인 공감 밈 릴스 · 회사가 원한 AI 인재", src: "assets/shorts/reels/reel2.mp4", poster: "assets/shorts/reels/reel2.jpg", youtube: "",
      stats: [["총 조회수 (유튜브+인스타)", "약 3,500"], ["유튜브 조회수", "약 2,400"], ["인스타 조회수", "1,100"], ["좋아요 (합산)", "12"], ["유튜브 시청 시간", "5.9시간"], ["유튜브 계속 시청", "49.0%"]],
      statsNote: "같은 영상을 유튜브 쇼츠와 인스타 릴스에 함께 게시해, 하루 만에 합산 조회수 약 3,500회 기록",
      statsDate: "2026.12.11 기준",
      type: "실무 (회사 업무) · 협업", goal: "인스타그램에서 조회수가 높고 직장인 공감을 많이 받는 숏폼 포맷을 벤치마킹해, 리턴엑스·엑스크루를 친근하게 알리는 릴스로 재구성", target: "",
      role: "기획 · 촬영 구도 연출 · 영상 속 이미지 대부분 제작 (편집은 동료 담당)", tools: "ChatGPT (이미지 생성)", period: "약 2시간", result: "", },
    { group: "릴스", title: "릴스 3", seq: 21, client: "리턴엑스", desc: "박람회 현장 릴스 · 대표님의 운은 어디까지일까", src: "assets/shorts/reels/reel3.mp4", poster: "assets/shorts/reels/reel3.jpg", youtube: "",
      stats: [["조회수", "약 2,300"], ["시청 시간", "5.2시간"], ["계속 시청", "60.5%"], ["좋아요", "5"]],
      statsNote: "게시 후 약 18시간 만에 조회수 약 2,300회 · 조회의 84%가 Shorts 피드에서 유입",
      statsDate: "2026.12.17 기준 (유튜브 쇼츠)",
      type: "실무 (회사 업무) · 협업", goal: "박람회 현장에서 대표님이 이벤트에 참여하는 모습을 가볍고 재미있게 담아, 리턴엑스를 친근한 회사로 알리는 현장 릴스", target: "",
      role: "기획 (현장 촬영 아이디어 제안) · 촬영 (편집은 동료 담당)", tools: "", period: "촬영 10분 이내 (편집은 동료가 약 1시간)", result: "", outcome: "유튜브 쇼츠와 인스타 릴스에 함께 게시" },
    { group: "제휴업체", title: "제휴업체 1", seq: 13, desc: "공유오피스 지점 소개 영상", src: "assets/shorts/partner/partner1.mp4", poster: "assets/shorts/partner/partner1.jpg", client: "카페24 창업센터", goal: "부산 공유오피스 3개 지점을 소개하고, 업체 인스타그램 계정에 홍보 콘텐츠를 꾸준히 쌓기 위한 영상", request: "공간 사진을 최대한 많이 활용 · 3개 지점 모두 홍보", type: "실무 (제휴업체 의뢰)", role: "기획부터 제작·편집까지 1인 전담", tools: "CapCut, 망고보드", result: "업체 인스타그램 계정에 꾸준히 정기 업로드 중" },
    { group: "제휴업체", title: "제휴업체 2", seq: 14, desc: "공유오피스 장점 소개 영상", ratio: "1 / 1", src: "assets/shorts/partner/partner2.mp4", poster: "assets/shorts/partner/partner2.jpg", client: "카페24 창업센터", goal: "부산 공유오피스 3개 지점을 소개하고, 업체 인스타그램 계정에 홍보 콘텐츠를 꾸준히 쌓기 위한 영상", request: "공간 사진을 최대한 많이 활용 · 3개 지점 모두 홍보", type: "실무 (제휴업체 의뢰)", role: "기획부터 제작·편집까지 1인 전담", tools: "CapCut, 망고보드", result: "업체 인스타그램 계정에 꾸준히 정기 업로드 중" },
    { group: "제휴업체", title: "제휴업체 3", seq: 20, desc: "Work Space 콘셉트 · 3개 지점 공간 소개 영상", ratio: "720 / 920", src: "assets/shorts/partner/partner3.mp4", poster: "assets/shorts/partner/partner3.jpg", client: "카페24 창업센터", goal: "부산 공유오피스 3개 지점을 소개하고, 업체 인스타그램 계정에 홍보 콘텐츠를 꾸준히 쌓기 위한 영상", request: "공간 사진을 최대한 많이 활용 · 3개 지점 모두 홍보", type: "실무 (제휴업체 의뢰)", role: "기획부터 제작·편집까지 1인 전담", tools: "미리캔버스", result: "업체 인스타그램 계정에 꾸준히 정기 업로드 중" },
    { group: "제휴업체", title: "제휴업체 4", seq: 23, desc: "공유오피스 3개 지점 · 이용 혜택 · 추천 대상 소개 영상", ratio: "720 / 920", src: "assets/shorts/partner/partner4.mp4", poster: "assets/shorts/partner/partner4.jpg", client: "카페24 창업센터", goal: "부산 공유오피스 3개 지점을 소개하고, 업체 인스타그램 계정에 홍보 콘텐츠를 꾸준히 쌓기 위한 영상", request: "공간 사진을 최대한 많이 활용 · 3개 지점 모두 홍보", type: "실무 (제휴업체 의뢰)", role: "기획부터 제작·편집까지 1인 전담", tools: "미리캔버스", result: "업체 인스타그램 계정에 꾸준히 정기 업로드 중" },
    { group: "제휴업체", title: "제휴업체 5", seq: 26, desc: "공유오피스 3개 지점 위치 · 업무 환경 · 문의 안내 영상", ratio: "720 / 920", src: "assets/shorts/partner/partner5.mp4", poster: "assets/shorts/partner/partner5.jpg", client: "카페24 창업센터", goal: "부산 공유오피스 3개 지점을 소개하고, 업체 인스타그램 계정에 홍보 콘텐츠를 꾸준히 쌓기 위한 영상", request: "공간 사진을 최대한 많이 활용 · 3개 지점 모두 홍보", type: "실무 (제휴업체 의뢰)", role: "기획부터 제작·편집까지 1인 전담", tools: "미리캔버스", result: "업체 인스타그램 계정에 꾸준히 정기 업로드 중" },
    { group: "브이로그", title: "브이로그 1", seq: 15, client: "개인 채널 (인스타그램)", desc: "회사돈으로 점심 VLOG", personal: true, src: "assets/shorts/vlog/vlog1.mp4", poster: "assets/shorts/vlog/vlog1.jpg", youtube: "",
      type: "개인 프로젝트 (회사 제안 아이디어를 자발적으로 진행)", goal: "회사에서 제안받은 아이디어를 개인 인스타그램 채널에서 직접 운영하는 브이로그로 풀어내, 회사 마케팅 콘텐츠의 홍보 소재이자 제작 예시로도 다방면으로 활용할 수 있도록 기획", target: "", role: "기획 · 대본 · 촬영 · 편집 1인 진행", tools: "Claude (편집)", period: "약 1시간", result: "", outcome: "개인 인스타그램 채널에 업로드. 시청 유지 그래프에서 초반 몇 초 안에 이탈이 몰려, 다음 영상에서 첫 장면 후킹을 보완할 지점을 확인" },
    { group: "브이로그", title: "브이로그 2", seq: 17, client: "개인 채널 (인스타그램)", desc: "점심 기록 VLOG · 불고기 버거 & 스노윙치즈 감자튀김", personal: true, src: "assets/shorts/vlog/vlog2.mp4", poster: "assets/shorts/vlog/vlog2.jpg", youtube: "",
      type: "개인 프로젝트 (회사 제안 아이디어를 자발적으로 진행)", goal: "회사에서 제안받은 아이디어를 개인 인스타그램 채널에서 직접 운영하는 브이로그로 풀어내, 회사 마케팅 콘텐츠의 홍보 소재이자 제작 예시로도 다방면으로 활용할 수 있도록 기획", target: "", role: "기획 · 대본 · 촬영 · 편집 1인 진행", tools: "자체 제작 영상 편집 툴 (ChatGPT로 직접 개발 · 컷 편집, 자막 템플릿 교체, 폰트 변경, 화면 전환, 오디오 삽입 기능)", period: "약 1시간", result: "", outcome: "개인 인스타그램 채널에 업로드" },
    { group: "브이로그", title: "브이로그 3", seq: 19, client: "개인 채널 (인스타그램)", desc: "점심 기록 VLOG · 이삭토스트 잠봉 치즈 베이글", personal: true, src: "assets/shorts/vlog/vlog3.mp4", poster: "assets/shorts/vlog/vlog3.jpg", youtube: "",
      type: "개인 프로젝트 (회사 제안 아이디어를 자발적으로 진행)", goal: "회사에서 제안받은 아이디어를 개인 인스타그램 채널에서 직접 운영하는 브이로그로 풀어내, 회사 마케팅 콘텐츠의 홍보 소재이자 제작 예시로도 다방면으로 활용할 수 있도록 기획", target: "", role: "기획 · 대본 · 촬영 · 편집 1인 진행", tools: "자체 제작 영상 편집 툴 (ChatGPT로 직접 개발), VLLO (배경음악)", period: "약 40분", result: "", outcome: "개인 인스타그램 채널에 업로드" },
    { group: "트렌드 광고", title: "트렌드 광고 1", seq: 18, client: "가상 향수 브랜드", desc: "성에 낀 창문을 닦아 제품을 보여주는 향수 광고", personal: true, src: "assets/shorts/trend/trend1.mp4", poster: "assets/shorts/trend/trend1.jpg", youtube: "",
      type: "개인 프로젝트 (해외 트렌드 포맷 벤치마킹)", goal: "해외에서 유행하는 제품 리빌(reveal) 형식의 광고 포맷을 직접 따라 만들어 보며, 짧은 시간 안에 제품을 인상적으로 보여주는 연출 방식을 익히기 위한 연습", target: "",
      point: "장갑 낀 손이 성에 낀 창문을 닦아내면 겨울 장식 속 향수가 드러나는 구성. 마지막에 눈이 내리며 '윈터 에디션' 분위기로 마무리 (10초)",
      role: "기획부터 제작까지 1인 진행 (해외 트렌드 포맷을 참고해 재현)", tools: "Kling (AI 영상)", period: "약 40분", result: "" },
  ],

  cardnews: [
    // slides: 카드 이미지 경로들을 순서대로 넣으세요. 첫 장이 표지로 보입니다.
    // 기본값(따로 말이 없으면): role "기획 · 카피 · 디자인 · 제작 전 과정", tools "미리캔버스"
    {
      title: "카드뉴스 1",
      client: "리턴엑스",
      desc: "엑스크루 크루원 모집 · 서비스 소개 10장",
      ratio: "1 / 1",
      slides: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `assets/cardnews/xcrew/${String(n).padStart(2, "0")}.jpg`),
      type: "실무 (회사 업무)",
      goal: "리턴엑스의 지역 상생형 부업 서비스 '엑스크루'를 처음 보는 사람이 10장 안에 서비스 소개 → 활동 방식 → 보상 → 참여 방법까지 이해하고 모집 페이지로 넘어가도록 구성",
      target: "맛집·카페를 즐기고 SNS에 일상을 공유하는 사람, 일상 속에서 부업을 시작하고 싶은 사람",
      point: "표지와 마지막 장은 실사 사진으로 시선을 끌고, 본문은 블루·라벤더 톤 정보 카드와 번호 구성으로 읽기 쉽게 정리",
      role: "기획 · 카피 · 디자인 · 제작 전 과정",
      tools: "피그마, 망고보드 (템플릿 활용)",
      period: "약 4시간 (기획부터 완성까지)",
      result: "",
      outcome: "회사 인스타그램 계정에 게시. 이후 도달을 넓히기 위해 카드뉴스를 영상(쇼츠)으로 전환해 제작하는 방향으로 확장. 현재는 상표권 이슈로 비공개 처리",
      video: "", // 영상(쇼츠·릴스) 버전 링크 또는 mp4 경로. 넣으면 "▶ 영상 버전" 탭이 생깁니다
    },
    {
      title: "카드뉴스 2",
      client: "리턴엑스",
      desc: "엑스크루 연말 시즌 크루원 모집 · 10장",
      ratio: "1 / 1",
      slides: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `assets/cardnews/xcrew-yearend/${String(n).padStart(2, "0")}.jpg`),
      type: "실무 (회사 업무)",
      goal: "외식 약속이 많은 연말 시즌에 맞춰, 늘어나는 외식비를 엑스크루 활동 보상으로 아낄 수 있다는 메시지로 공감 → 해결 → 활동 소개 → 참여 방법 → 자주 묻는 질문 순서로 구성해 크루원 참여를 유도",
      target: "연말 외식 약속이 많은 사람, 맛집·카페를 즐기고 음식 사진·영상 촬영을 좋아하는 사람, 일상 속 부업에 관심 있는 사람",
      point: "눈송이·목도리·눈사람 등 겨울 요소와 하늘색 톤으로 연말 시즌 분위기를 통일하고, 일러스트와 체크리스트·단계 카드로 정보를 쉽게 정리",
      role: "기획 · 카피 · 디자인 · 제작 전 과정",
      tools: "미리캔버스",
      period: "약 6시간 (기획부터 영상 버전 제작까지)",
      result: "",
      outcome: "회사 인스타그램 계정에 게시. 현재는 상표권 이슈로 비공개 처리",
      video: "assets/cardnews/xcrew-yearend/video.mp4", // 영상 버전 (40초, 정사각형)
      videoPoster: "assets/cardnews/xcrew-yearend/video.jpg",
      videoRatio: "1 / 1",
    },
    {
      title: "카드뉴스 3",
      client: "리턴엑스",
      desc: "사장님 대상 리턴엑스 서비스 소개 · 8장",
      ratio: "1 / 1",
      slides: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `assets/cardnews/returnx-owner/${String(n).padStart(2, "0")}.jpg`),
      type: "실무 (회사 업무)",
      goal: "가게 홍보가 고민인 사장님에게 리턴엑스를 소개하고, 홍보 방법 · 예산 설정 · 캠페인 진행 방법 · 자주 묻는 질문 순서로 구성해 '우리 가게 서포터즈'로 홍보를 시작하도록 유도",
      target: "홍보 비용과 시간이 부담스러운 동네 매장 사장님",
      point: "베이지·하늘색 톤과 동네 거리 일러스트로 친근한 분위기를 만들고, 고민 → 해결 → 방법 → FAQ 흐름을 단계 카드와 번호 목록으로 정리",
      role: "기획 · 카피 · 디자인 · 제작 전 과정",
      tools: "미리캔버스",
      period: "약 4시간 (기획부터 영상 버전 제작까지)",
      result: "",
      video: "assets/cardnews/returnx-owner/video.mp4", // 영상 버전 (33초, 정사각형)
      videoPoster: "assets/cardnews/returnx-owner/video.jpg",
      videoRatio: "1 / 1",
    },
    {
      title: "카드뉴스 4", client: "리턴엑스", desc: "리턴엑스 with crew · 맛집 다니면서 부업하기 · 7장", ratio: "4 / 5",
      slides: [1, 2, 3, 4, 5, 6, 7].map((n) => `assets/cardnews/withcrew-sidejob/0${n}.jpg`),
      type: "실무 (회사 업무)",
      goal: "맛집 탐방을 즐기는 사람에게 리턴엑스 with crew 활동을 '일상 속 부업'으로 소개하고, 활동 종류 · 실제 캠페인 보상 · 추천 대상 · 시작 방법 · 참여 전 체크 순서로 구성해 참여를 유도",
      target: "맛집과 카페 탐방, 사진·영상 기록을 즐기는 2030",
      point: "실사 톤 사진 위에 형광 라임 라벨과 체크리스트를 얹어 정보를 빠르게 훑을 수 있게 하고, 실제 캠페인 화면(+58,000원)으로 보상을 구체적으로 보여줌",
      role: "기획 · 카피 · 디자인 · 제작 전 과정",
      tools: "미리캔버스",
      period: "약 3시간",
      result: "",
      video: "assets/cardnews/withcrew-sidejob/video.mp4", // 영상 버전 (21초, 4:5)
      videoPoster: "assets/cardnews/withcrew-sidejob/video.jpg",
      videoRatio: "4 / 5",
    },
  ],

  detail: [
    // 긴 세로 이미지: src(한 장) 또는 images(잘린 이미지 여러 장, 위에서부터 순서대로 이어 붙여 보여줌)
    // thumb: 목록용 작은 전체 이미지(마우스를 올리면 위→아래로 훑어봄)
    // personal: true 이면 목록에 "개인 작업" 표시
    {
      title: "상세페이지 1",
      client: "Thread (가상 브랜드)",
      desc: "가상 향수 브랜드 'Thread' 상세페이지",
      personal: true,
      thumb: "assets/detail/thread/thumb.jpg",
      images: [1, 2, 3, 4].map((n) => `assets/detail/thread/${String(n).padStart(2, "0")}.jpg`),
      type: "개인 프로젝트",
      goal: "상세페이지 구성 연습을 위해 가상 향수 브랜드 'Thread'를 직접 설정하고, 브랜드 무드부터 구매 정보까지 한 페이지 흐름으로 기획",
      target: "",
      point: "로즈 핑크·브라운 톤과 세리프 영문 타이틀로 차분하고 감성적인 무드를 통일하고, 제품 소개 → 특징 → 향 노트 → 스펙 → 옵션 → 배송 안내 순서로 구성",
      role: "브랜드 설정부터 기획 · 카피 · 디자인까지 1인 진행",
      tools: "ChatGPT (제품 이미지 생성), 망고보드 (페이지 제작)",
      period: "약 4시간 (기획부터 완성까지)",
    },
  ],

  poster: [
    // 광고 · 홍보물 (온라인 광고 소재 + 입간판 같은 오프라인 인쇄물, 주소는 #poster 그대로 사용)
    {
      title: "광고 소재 1", client: "리턴엑스", desc: "인스타그램 메타 광고 시안 · 매장 서포터즈 상담 유도",
      src: "assets/ads/ad1.jpg",
      type: "실무 (회사 업무) · 메타 광고 시안",
      goal: "\"리뷰는 늘었는데, 손님도 늘었나요?\"라는 질문으로 체험단 마케팅의 한계를 짚고, 결제한 동네 손님이 홍보하는 엑스크루 매장 서포터즈를 소개해 상담 신청으로 이어지게 함",
      target: "체험단·리뷰 마케팅을 해 본 동네 매장 사장님",
      point: "앱 화면 예시로 초대코드 유입 → 방문 → 첫 구매 → 재방문 흐름을 한눈에 보여주고, 핵심 기능 3가지는 말풍선 라벨로 강조",
      role: "기획 · 카피 · 디자인 전 과정",
      tools: "피그마",
      period: "약 반나절 (기획부터 완성까지)",
      outcome: "이미지와 영상 소재를 함께 기획했지만, 한정된 광고 예산을 영상 소재에 집중하기로 하면서 집행하지 않은 시안",
    },
    {
      title: "광고 소재 2", client: "리턴엑스", desc: "인스타그램 메타 광고 시안 · 사장님 셀프 체크",
      src: "assets/ads/ad2.jpg",
      type: "실무 (회사 업무) · 메타 광고 시안",
      goal: "체크리스트 세 문항으로 사장님이 지금 하는 홍보의 빈틈을 직접 확인하게 하고, \"하나라도 모른다면\"에서 운영안 신청으로 이어지게 함",
      target: "체험단·리뷰 마케팅을 해 본 동네 매장 사장님",
      point: "체크박스 형식으로 참여를 유도하고, 1번과 다른 밝은 톤으로 메시지 방향을 나눔",
      role: "기획 · 카피 · 디자인 전 과정",
      tools: "피그마",
      period: "약 반나절 (기획부터 완성까지)",
      outcome: "이미지와 영상 소재를 함께 기획했지만, 한정된 광고 예산을 영상 소재에 집중하기로 하면서 집행하지 않은 시안",
    },
    {
      title: "입간판 1", client: "제주옥탑", desc: "흑돼지 전문점 연말 감사 이벤트 입간판", ratio: "1293 / 1860",
      src: "assets/print/jejuoktap-sign.jpg",
      type: "실무 (회사 업무) · 오프라인 홍보물",
      goal: "연말 시즌에 맞춰 예약 혜택을 매장 앞 입간판으로 알리고, 주말은 네이버 예약 · 평일은 예약 방문으로 이어지게 함",
      target: "매장 앞을 지나가는 손님과 연말 모임 장소를 찾는 손님",
      point: "어두운 배경에 직화로 굽는 흑돼지 사진을 크게 깔아 식욕을 자극하고, 주말 · 평일 혜택을 좌우로 나눠 멀리서도 한눈에 비교되도록 구성",
      role: "기획 · 카피 · 디자인 전 과정",
      tools: "Claude (와이어프레임), 일러스트레이터 (디자인)",
      period: "약 30분",
    },
  ],
};
