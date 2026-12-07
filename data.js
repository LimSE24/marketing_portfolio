/*
  포트폴리오 내용은 이 파일만 고치면 됩니다.
  - 파일은 assets/ 안의 각 폴더에 넣고, 경로를 src 에 적어 주세요.
  - src 가 비어 있으면 "작업물 넣을 자리" 박스가 대신 보입니다.
  - 쇼츠는 mp4 파일(src) 또는 유튜브 쇼츠 주소(youtube) 중 하나를 쓰면 됩니다.
  - 카드뉴스는 slides 에 이미지 경로를 순서대로, 포스터·상세페이지는 src(한 장) 또는 images(여러 장)를 씁니다.
  - goal(목표) / target(타깃) / role(맡은 역할) / result(성과) 는 상세 화면 왼쪽에 보입니다. 비워 두면 숨겨집니다.
*/
window.PORTFOLIO = {
  profile: {
    name: "임상은",
    role: "Content Marketer",
    intro: "짧은 영상부터 상세페이지까지,\n브랜드가 말하고 싶은 것을 보이게 만듭니다.",
    email: "limsangeun24@gmail.com",
    phone: "010-9171-8781",
    links: [
      // { label: "Instagram", url: "https://instagram.com/..." },
    ],
  },

  shorts: [
    { title: "쇼츠 제목 01", client: "브랜드명", desc: "기획·촬영·편집 / 조회수 00만", src: "", youtube: "", poster: "", goal: "", target: "", role: "", result: "" },
    { title: "쇼츠 제목 02", client: "브랜드명", desc: "기획·편집", src: "", youtube: "", poster: "", goal: "", target: "", role: "", result: "" },
    { title: "쇼츠 제목 03", client: "브랜드명", desc: "기획·편집", src: "", youtube: "", poster: "", goal: "", target: "", role: "", result: "" },
    { title: "쇼츠 제목 04", client: "브랜드명", desc: "기획·편집", src: "", youtube: "", poster: "", goal: "", target: "", role: "", result: "" },
  ],

  cardnews: [
    // slides: 카드 이미지 경로들을 순서대로 넣으세요. 첫 장이 표지로 보입니다.
    { title: "카드뉴스 제목 01", client: "브랜드명", desc: "기획·카피·디자인 / 10장", slides: [], goal: "", target: "", role: "", result: "" },
    { title: "카드뉴스 제목 02", client: "브랜드명", desc: "카피·디자인 / 8장", slides: [], goal: "", target: "", role: "", result: "" },
    { title: "카드뉴스 제목 03", client: "브랜드명", desc: "기획·디자인 / 6장", slides: [], goal: "", target: "", role: "", result: "" },
  ],

  detail: [
    // 긴 세로 이미지 한 장(src). 클릭하면 전체를 스크롤해서 볼 수 있습니다.
    { title: "상세페이지 01", client: "브랜드명", desc: "구성 기획·카피·디자인", src: "", goal: "", target: "", role: "", result: "" },
    { title: "상세페이지 02", client: "브랜드명", desc: "카피·디자인", src: "", goal: "", target: "", role: "", result: "" },
    { title: "상세페이지 03", client: "브랜드명", desc: "리뉴얼 디자인", src: "", goal: "", target: "", role: "", result: "" },
  ],

  poster: [
    { title: "포스터 01", client: "행사명", desc: "디자인", src: "", goal: "", target: "", role: "", result: "" },
    { title: "포스터 02", client: "행사명", desc: "디자인", src: "", goal: "", target: "", role: "", result: "" },
    { title: "포스터 03", client: "행사명", desc: "디자인", src: "", goal: "", target: "", role: "", result: "" },
    { title: "포스터 04", client: "행사명", desc: "디자인", src: "", goal: "", target: "", role: "", result: "" },
  ],
};
