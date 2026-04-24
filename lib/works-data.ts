export type WorkSection = {
  label: string;
  text: string;
};

export type WorkLink = {
  label: string;
  href: string;
};

export type Work = {
  slug: string;
  title: string;
  summary: string;
  /** 임시 Unsplash URL — 실제 이미지 준비 후 교체 */
  thumbnail: string;
  coverImage: string;
  sections: WorkSection[];
  links: WorkLink[];
};

export const WORKS: Work[] = [
  {
    slug: "galaxy-note-ux",
    title: "Galaxy Note UX 기획",
    summary: "첫 Galaxy Note 시리즈의 S펜 중심 UX 전반을 리딩했습니다.",
    thumbnail:
      "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=800&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=1600&q=85",
    sections: [
      {
        label: "배경",
        text: "스마트폰과 태블릿의 경계를 허무는 대화면 기기에서, S펜이라는 독자적 입력 수단을 어떻게 UX로 녹여낼지가 핵심 과제였습니다.",
      },
      {
        label: "역할",
        text: "UX PL(Project Leader)로서 S펜 제스처 설계, 필기 인식 흐름, Air Command 메뉴 구조 등 S펜 관련 UX 전반을 기획했습니다. 개발팀·HW팀·마케팅과 협업해 출시 일정 안에 완성도를 확보했습니다.",
      },
      {
        label: "결과",
        text: "Galaxy Note 시리즈는 생산성 중심 사용자군에서 높은 만족도를 기록했으며, S펜 UX 패턴은 이후 폴더블 시리즈까지 이어지는 자산이 됐습니다.",
      },
    ],
    links: [{ label: "Behance에서 보기", href: "https://www.behance.net/" }],
  },
  {
    slug: "foldable-ux",
    title: "Galaxy Foldable UX 기획",
    summary:
      "폼팩터가 완전히 달라진 첫 폴더블 스마트폰의 UX 패러다임을 설계했습니다.",
    thumbnail:
      "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=800&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=1600&q=85",
    sections: [
      {
        label: "배경",
        text: "접히는 디스플레이라는 전례 없는 하드웨어 위에서, 기존 스마트폰 UX를 그대로 쓸 수 없었습니다. 접힘·펼침 전환 시 앱 연속성과 커버 화면 활용 방식을 새롭게 정의해야 했습니다.",
      },
      {
        label: "역할",
        text: "폼팩터 전환 애니메이션, 커버 디스플레이 UX, 멀티태스킹 패널 구조를 처음부터 설계했습니다. 사용자 리서치 결과를 바탕으로 프로토타입을 반복 검증하며 컨셉을 구체화했습니다.",
      },
      {
        label: "결과",
        text: "Galaxy Z Fold 시리즈는 폴더블 카테고리의 글로벌 기준점이 됐고, 설계한 멀티태스킹 UX는 Android OS 단에서 레퍼런스로 채택됐습니다.",
      },
    ],
    links: [{ label: "Dribbble에서 보기", href: "https://dribbble.com/" }],
  },
  {
    slug: "ux-strategy",
    title: "UX 선행 전략",
    summary:
      "3~5년 후를 내다보는 UX 선행 연구 및 전략 수립을 담당하고 있습니다.",
    thumbnail:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=85",
    sections: [
      {
        label: "배경",
        text: "빠르게 변화하는 AI·XR 기술 환경 속에서, 제품 로드맵보다 앞선 시간대의 UX 방향성을 정의하는 선행 업무를 맡았습니다.",
      },
      {
        label: "역할",
        text: "트렌드 분석, 사용자 미래 시나리오 작성, 경쟁사 벤치마킹을 통해 중장기 UX 비전을 수립합니다. 결과물은 경영진 의사결정 자료와 개발 로드맵에 반영됩니다.",
      },
      {
        label: "결과",
        text: "선행 연구에서 제안한 AI 기반 인터랙션 패턴 일부가 실제 제품 개발 의제로 채택됐습니다. 현재도 진행 중인 프로젝트입니다.",
      },
    ],
    links: [{ label: "LinkedIn 프로필", href: "https://www.linkedin.com/" }],
  },
];

export function getWorkBySlug(slug: string): Work | undefined {
  return WORKS.find((w) => w.slug === slug);
}
