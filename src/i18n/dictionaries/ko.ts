// Korean copy. Draft translation — have a native speaker proofread before launch.
// Site copy uses the friendly-polite 해요체, which suits the studio's "hej" tone; legal texts
// (src/content/legal/ko.ts) use the formal 합니다체. The motto keeps "hej!" as its last word
// so it can sit in the chat bubble.

import type { Dictionary } from "./en";

export const ko: Dictionary = {
  meta: {
    title: "Hej Studio — 소프트웨어 스튜디오",
    description:
      "Hej Studio는 작은 소프트웨어 스튜디오예요. 야심 찬 팀을 위해 제품을 디자인하고 개발하며, 직접 만든 제품도 운영하고 있어요.",
    // "#" is the word that types itself in the hero; the first word stands in elsewhere.
    motto: "사람들이 계속 켜 두는 # 만들어요.",
    mottoWords: ["제품을", "웹사이트를", "앱을", "AI 도구를"],
  },

  ui: {
    skipToContent: "본문으로 건너뛰기",
    mainNav: "주요 메뉴",
    menu: "메뉴",
    close: "닫기",
    home: "홈",
    startProject: "프로젝트 시작하기",
    seeOurWork: "작업 보기",
    allWork: "전체 프로젝트",
    allProducts: "전체 제품",
    viewCase: "프로젝트 보기",
    visit: "방문하기",
    soon: "곧 출시",
    sample: "샘플",
    sampleHint: "임시 콘텐츠 — src/content에서 교체하세요",
    placeholderImage: "임시 이미지",
    notifications: "알림",
    dismiss: "닫기",
    optional: "선택",
    privacy: "개인정보 처리방침",
    terms: "이용약관",
    cookies: {
      label: "쿠키 안내",
      message:
        "이 사이트는 쿠키를 사용하지 않고 방문자를 추적하지 않아요. 선택한 언어만 기기에 저장돼요.",
      ok: "확인",
    },
    language: "언어",
    to: "에서",
  },

  nav: {
    work: "작업",
    products: "제품",
    about: "소개",
    contact: "문의",
  },

  suggestion: {
    message: "이 페이지는 한국어로도 볼 수 있어요.",
    action: "한국어로 보기",
    dismiss: "괜찮아요",
  },

  home: {
    eyebrow: "소프트웨어 스튜디오 · 웹, 모바일, AI",
    lead: "Hej Studio는 경험 많은 사람들로 이루어진 작은 팀이에요. 야심 찬 기업을 위해 웹, 모바일, AI 제품을 디자인하고 개발하며, 우리만의 제품도 만들어요.",
    featured: "주요 프로젝트",
    statement:
      "처음부터 끝까지, 한 팀이. 경험 많은 작은 팀이 첫 스케치부터 실제 운영까지 제품을 완성해요. 야심 찬 기업을 위해, 그리고 우리 자신을 위해.",
    clients: "함께한 고객사",
    work: { label: "선별한 작업", title: "최근 프로젝트." },
    services: { label: "서비스", title: "우리가 잘하는 네 가지." },
    process: {
      label: "일하는 방식",
      title: "hej부터 출시까지, 분기가 아닌 몇 주 만에.",
    },
    products: { label: "우리의 제품", title: "우리만의 제품도 만들어요." },
    reviews: { label: "고객 후기", title: "저희와 함께 일한 이야기." },
  },

  cta: {
    title: "만들고 싶은 게 있나요? hej라고 말해 주세요.",
    body: "어떤 일을 하고 있는지 알려 주세요. 영업일 기준 2일 안에 창업자가 직접 답장드려요.",
  },

  footer: {
    madeWith: "픽셀과 피자로 만들었어요",
    general: "일반 문의",
    newProjects: "새 프로젝트",
    studio: "스튜디오",
    services: "서비스",
    elsewhere: "다른 곳에서",
    imprint:
      "Hej Studio는 체코 영업 등록부에 등록된 개인사업자 {company}의 상호입니다 · IČ {companyId} · {address} · 부가가치세 미등록 사업자",
  },

  work: {
    metaDescription: "Hej Studio가 만든 클라이언트 프로젝트와 제품을 소개해요.",
    label: "작업",
    title: "선별한 프로젝트와 제품.",
    intro:
      "최근에 디자인하고 만든 것들이에요. 클라이언트를 위해, 그리고 우리 자신을 위해.",
    filterLabel: "프로젝트 필터",
    all: "전체",
    showing: { one: "프로젝트 #개 표시 중", other: "프로젝트 #개 표시 중" },
  },

  caseStudy: {
    client: "클라이언트",
    year: "연도",
    services: "서비스",
    challenge: "과제",
    approach: "접근 방식",
    outcome: "결과",
    hero: "대표 이미지",
    detail: "상세",
    nextProject: "다음 프로젝트",
  },

  productsPage: {
    metaDescription:
      "Hej Studio가 직접 디자인하고 개발하고 운영하는 제품이에요.",
    label: "제품",
    title: "우리를 위해 만드는 것들.",
    intro:
      "클라이언트 프로젝트 사이사이에 우리만의 제품을 출시해요. 계속 다시 만들던 패턴에서 시작해, 결국 클라이언트 작업도 더 좋게 만들어 줘요.",
    visit: "# 방문하기",
    notify: "출시 소식 받기",
  },

  about: {
    metaDescription:
      "Hej Studio는 경험 많은 사람들로 이루어진 작은 소프트웨어 스튜디오예요. 팀과 일하는 방식을 소개해요.",
    label: "소개",
    title: "잘 만든 소프트웨어를 사랑하는 작은 스튜디오.",
    photo: "스튜디오 — 팀 사진",
    principles: { label: "원칙", title: "우리가 믿는 것, 네 줄로." },
    process: { label: "진행 과정", title: "프로젝트는 이렇게 진행돼요." },
    team: { label: "팀", title: "함께 일하게 될 사람들." },
    teammate: "팀원",
  },

  contact: {
    metaDescription:
      "프로젝트에 대해 알려 주세요. 영업일 기준 2일 안에 답장드려요.",
    label: "프로젝트 시작하기",
    title: "무엇을 만들고 있는지 알려 주세요.",
    intro:
      "몇 가지만 알려 주시면 미리 준비할 수 있어요. 이메일이 더 편하신가요? 여기로 보내 주세요:",
    faqLabel: "FAQ",
    faqTitle: "자주 묻는 질문",
    fields: {
      services: "어떤 도움이 필요하세요?",
      budget: "예산",
      timeline: "일정",
      name: "이름",
      email: "이메일",
      company: "회사",
      details: "프로젝트 내용",
    },
    detailsPlaceholder:
      "무엇을 만들고 있고, 어떻게 되면 성공이라고 할 수 있을까요?",
    privacyNote: "개인정보를 어떻게 다루는지 알아보기:",
    send: "문의 보내기",
    sending: "보내는 중…",
    toastTitle: "고마워요. 메시지를 잘 받았어요.",
    toastBody: "영업일 기준 2일 안에 연락드릴게요.",
    errors: {
      services: "하나 이상 선택해 주세요.",
      name: "이름을 알려 주세요.",
      email: "올바른 이메일 주소를 입력해 주세요.",
      detailsShort: "한두 문장만 적어 주시면 준비하는 데 도움이 돼요.",
      detailsLong: "5,000자 이내로 작성해 주세요.",
      send: "메시지를 보내지 못했어요. 다시 시도하시거나 #로 이메일을 보내 주세요.",
    },
    options: {
      services: [
        "프로덕트 디자인",
        "웹 앱",
        "모바일 앱",
        "AI 및 자동화",
        "장기 파트너십",
        "아직 모르겠어요",
      ],
      budgets: [
        "1만 유로 미만",
        "1만–3만 유로",
        "3만–6만 유로",
        "6만 유로 이상",
      ],
      timelines: ["가능한 한 빨리", "3개월 이내", "올해 안에", "알아보는 중"],
    },
  },

  legal: {
    label: "법적 고지",
    updated: "최종 수정일: #",
    contents: "이 페이지의 내용",
  },

  email: {
    subject: "메시지를 잘 받았어요",
    preview: "연락 주셔서 고마워요. 영업일 기준 2일 안에 답장드릴게요.",
    greeting: "#님, hej!",
    intro:
      "프로젝트에 대해 알려 주셔서 고마워요. 메시지는 팀에 잘 전달되었고, 영업일 기준 2일 안에, 대개는 그보다 빨리 저희 중 한 명이 답장드릴게요.",
    replyHint:
      "빠뜨린 내용이 있나요? 이 이메일에 답장하시면 저희에게 바로 전달돼요.",
    summary: "보내신 문의",
    signoff: "곧 이야기 나눠요.",
    team: "Hej Studio 팀",
    why: "hej.studio에서 문의를 보내셔서 이 이메일을 받으셨어요. 메일링 리스트에는 추가하지 않아요.",
  },

  notFound: {
    title: "Hej — 이 페이지는 존재하지 않아요.",
    body: "페이지가 옮겨졌거나 링크가 잘못되었을 수 있어요.",
    back: "홈으로 돌아가기",
  },

  categories: {
    client: "클라이언트 작업",
    product: "우리의 제품",
    ai: "AI",
  },

  status: {
    live: "운영 중",
    beta: "베타",
    soon: "출시 예정",
  },

  roles: {
    founder: "창업자 & 엔지니어",
    design: "프로덕트 디자인",
    fullstack: "풀스택 엔지니어",
    ai: "AI 엔지니어",
  },

  services: [
    {
      title: "프로덕트 디자인",
      description:
        "출시일만이 아니라 매일 쓰는 제품을 위한 리서치, 사용자 흐름, 인터페이스.",
      items: ["디스커버리", "UX & UI", "프로토타이핑", "디자인 시스템"],
    },
    {
      title: "웹 & 모바일 앱",
      description:
        "빠르고 접근성 높은 웹 앱과 네이티브처럼 느껴지는 모바일 앱. 인계하고 계속 발전시킬 수 있게 만들어요.",
      items: ["Next.js & React", "React Native", "API & 백엔드", "인프라"],
    },
    {
      title: "AI & 자동화",
      description:
        "반복 업무를 덜어 주는 실용적인 AI: 데이터 추출, 어시스턴트, 사람이 함께하는 에이전트.",
      items: ["LLM 기능", "에이전트 & 워크플로", "평가", "연동"],
    },
    {
      title: "장기 파트너십",
      description:
        "경험 많은 작은 팀이 여러분의 팀에 합류해 개발하고, 이끌고, 제품이 계속 나아가게 해요.",
      items: ["임베디드 팀", "제품 전략", "코드 리뷰", "지원"],
    },
  ],

  process: [
    {
      title: "hej라고 인사하기",
      duration: "0주 차",
      description:
        "문제와 사람, 제약 조건을 이해하기 위한 30분 통화예요. 설령 “저희가 필요 없으세요”라는 답이라도 솔직하게 말씀드려요.",
      deliverables: ["첫 통화", "솔직한 첫 의견", "대략적인 견적"],
    },
    {
      title: "방향 잡기",
      duration: "1–2주",
      description:
        "사용자와 데이터, 기존 시스템을 살펴본 뒤 첫 릴리스의 범위와 계획, 고정 가격을 함께 정해요.",
      deliverables: ["리서치 & 워크숍", "범위 & 로드맵", "고정 가격 제안서"],
    },
    {
      title: "개발",
      duration: "6–12주",
      description:
        "매주 슬라이드가 아닌 실제로 작동하는 소프트웨어를 보여 드려요. 진행 상황을 보고, 피드백을 주고, 일찍 방향을 바꿀 수 있어요.",
      deliverables: ["주간 데모", "공유 채널", "첫 주부터 스테이징"],
    },
    {
      title: "출시 & 성장",
      duration: "지속",
      description:
        "출시하고, 측정하고, 깔끔한 코드와 문서를 넘겨드려요. 또는 여러분의 제품 팀으로 계속 함께해요.",
      deliverables: ["출시 & 모니터링", "문서 & 인계", "선택형 유지보수"],
    },
  ],

  principles: [
    {
      title: "일부러 작게",
      description:
        "경험 많은 사람만 함께해요. 만나는 사람이 곧 실제로 일하는 사람이에요.",
    },
    {
      title: "슬라이드가 아닌 소프트웨어",
      description:
        "매주 작동하는 빌드를 보여 드려요. 결정은 실제 결과물을 보고 내려요.",
    },
    {
      title: "인계를 염두에 두고",
      description:
        "읽기 쉬운 코드, 기록된 결정, 종속 없음. 모든 것은 여러분의 것이에요.",
    },
    {
      title: "우리 제품도 만들어요",
      description:
        "직접 제품을 운영하면 출시하고 유지하는 게 얼마나 어려운지 솔직해질 수밖에 없어요.",
    },
  ],

  faq: [
    {
      question: "보통 프로젝트 비용은 얼마인가요?",
      answer:
        "웹사이트, 프로토타입, 자동화 같은 작은 프로젝트는 약 8,000유로부터 시작해요. 제품의 첫 출시는 대부분 2만 5,000~8만 유로 사이예요. 짧은 방향 잡기 단계를 거친 뒤 고정 가격으로 합의하기 때문에 예상치 못한 비용은 없어요.",
    },
    {
      question: "얼마나 빨리 시작할 수 있나요?",
      answer:
        "보통 2~4주 안에 시작해요. 한 번에 적은 수의 프로젝트만 맡아서 각 프로젝트에 온전히 집중해요.",
    },
    {
      question: "초기 스타트업과도 일하나요?",
      answer:
        "네. 창업자가 아이디어에서 실제 사용자가 돈을 내는 첫 버전까지 가도록 돕는 걸 좋아해요. 무엇부터 만들어야 할지도 솔직하게 말씀드려요.",
    },
    {
      question: "코드는 누구 소유인가요?",
      answer:
        "첫날부터 여러분의 것이에요. 모든 것은 여러분의 저장소와 계정에 있고, 여러분의 팀이 이어받을 수 있을 만큼 문서화해 둬요.",
    },
  ],

  products: {
    "hej-forms": {
      tagline: "대화처럼 느껴지는 폼.",
      description:
        "4kB 임베드, 똑똑한 기본값, 응답이 바로 여러분의 도구로 들어가는 호스팅 폼.",
    },
    standup: {
      tagline: "작은 팀을 위한 비동기 체크인.",
      description:
        "15분 회의 대신 하루 2분 메모. 매일 아침 요약이 Slack으로 도착해요.",
    },
    ledgerline: {
      tagline: "API로 제공하는 송장 데이터 추출.",
      description:
        "회계 업무에 쓰던 엔진을 개발자용으로 만들었어요. PDF를 보내면 깔끔한 JSON을 돌려받아요.",
    },
  },

  projects: {
    "northwind-fleet": {
      title: "배차 담당자가 계속 켜 두는 차량 관리 대시보드",
      summary:
        "스프레드시트 여섯 개를 트럭 1,400대의 실시간 화면 하나로 바꿨어요.",
      services: ["프로덕트 디자인", "웹 앱", "데이터"],
      challenge:
        "배차 담당자들은 트럭 위치를 알기 위해 스프레드시트 여섯 개와 전화기를 오가야 했어요. 지연은 몇 시간이 지나서야 드러났고, 교대할 때마다 맥락이 사라졌어요.",
      approach:
        "첫 화면을 그리기 전에 2주 동안 배차팀 옆에 앉아 지냈어요. 그 결과 실시간 지도, 예외 대기열, 화물마다 따라다니는 교대 메모를 갖춘, 키보드 중심의 밀도 높은 웹 앱이 탄생했어요.",
      outcome:
        "대시보드는 11주 만에 모든 지역 거점에 도입됐어요. 이제 배차 담당자들이 아침에 가장 먼저 열고 퇴근할 때 가장 마지막에 닫는 탭이에요.",
      results: [
        { value: "−38%", label: "지연 해결 시간" },
        { from: "6", value: "1", label: "담당자당 사용하는 도구" },
        { value: "11주", label: "착수부터 도입까지" },
      ],
    },
    "fika-booking": {
      title: "친구에게 문자하듯 쉬운 예약",
      summary: "물리치료 클리닉 40곳을 위한 차분한 iOS·Android 앱.",
      services: ["모바일 앱", "디자인 시스템", "백엔드"],
      challenge:
        "환자들이 예약 도중에 이탈했어요. 기존 흐름은 예약 가능한 시간을 하나 보여 주기 전에 열두 가지 정보를 요구했어요.",
      approach:
        "흐름을 뒤집었어요. 시간을 먼저, 정보는 나중에. 공유 React Native 코드베이스와 작은 디자인 시스템 덕분에 클리닉 팀이 인계 후에도 계속 개발할 수 있어요.",
      outcome:
        "첫 달에 완료된 예약이 크게 늘었고, 예약 관련 고객 지원 전화는 절반 가까이 줄었어요.",
      results: [
        { value: "+52%", label: "완료된 예약" },
        { value: "4.8", label: "App Store 평점" },
        { value: "−47%", label: "예약 관련 지원 전화" },
      ],
    },
    "ledger-assistant": {
      title: "회계사 대신 송장을 읽는 AI 어시스턴트",
      summary: "매달 송장 20만 건의 추출, 대조, 검토.",
      services: ["AI & 자동화", "프로덕트 디자인", "연동"],
      challenge:
        "회계사들은 일주일 대부분을 PDF의 숫자를 장부에 옮겨 적고, 서로의 작업을 확인하는 데 썼어요.",
      approach:
        "처음부터 사람의 검토 단계를 설계에 넣은 추출 파이프라인을 만들었어요. 모든 제안에 출처와 신뢰도가 표시되고, 키 하나로 승인할 수 있어요.",
      outcome:
        "이제 검토자는 입력하는 대신 승인해요. 팀은 인원을 늘리지 않고도 두 배의 물량을 처리해요.",
      results: [
        { value: "2×", label: "회계사 1인당 송장 처리량" },
        { value: "96%", label: "수정 없이 승인된 항목" },
        { value: "< 3초", label: "문서당 처리 시간" },
      ],
    },
    "hej-forms": {
      title: "Hej Forms — 대화처럼 느껴지는 폼",
      summary:
        "클라이언트를 위해 계속 다시 만들던 패턴에서 탄생한 우리의 제품.",
      services: ["제품", "디자인", "엔지니어링"],
      challenge:
        "거의 모든 클라이언트 프로젝트에 같은 게 필요했어요. 서류 작업처럼 느껴지지 않는 폼. 매번 처음부터 만들었어요.",
      approach:
        "잘 작동한 것들을 모아 작은 임베드, 합리적인 기본값, 디자이너가 아니어도 못생기게 만들 수 없는 빌더를 갖춘 호스팅 제품으로 만들었어요.",
      outcome:
        "Hej Forms는 현재 공개 베타이며, 여러 클라이언트의 문의 접수를 맡고 있어요.",
      results: [
        { value: "베타", label: "상태" },
        { value: "4kB", label: "임베드 크기" },
        { value: "12", label: "사용 중인 팀" },
      ],
    },
  },
};
