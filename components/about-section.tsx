import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";

/** 타임라인 항목별 포인트 색상 */
const TIMELINE_COLORS = [
  "bg-sky-400",
  "bg-indigo-500",
  "bg-violet-500",
  "bg-pink-500",
  "bg-emerald-500",
] as const;

const careerTimeline = [
  {
    period: "2005 – 2013",
    role: "SW 개발자",
    company: "삼성전자",
    description:
      "컴퓨터 공학 전공을 바탕으로 입사. 유럽향 피쳐폰 SW 개발을 시작으로 안드로이드 폰 SW 개발 업무를 담당했다.",
  },
  {
    period: "2014 – 2022",
    role: "UX PL (Project Leader)",
    company: "삼성전자 UX팀",
    description:
      "UX팀으로 이동해 첫 Galaxy Note 시리즈와 첫 폴더블 시리즈의 UX 기획을 리딩했다.",
  },
  {
    period: "2023",
    role: "전략기획팀 파견",
    company: "삼성전자",
    description: "경영진단 목적으로 1년간 전략기획팀에 파견 근무했다.",
  },
  {
    period: "2024",
    role: "UX PL 복귀",
    company: "삼성전자 UX팀",
    description: "UX PL 업무로 복귀하여 프로젝트를 리딩했다.",
  },
  {
    period: "2025 – 현재",
    role: "UX 선행 · 전략",
    company: "삼성전자 UX팀",
    description: "UX 선행 연구 및 전략 업무를 담당하고 있다.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="w-full px-6 py-24">
      <div className="mx-auto max-w-5xl">
        {/* 섹션 헤더 */}
        <BlurFade inView delay={0.1} direction="up" duration={0.5}>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            About
          </h2>
        </BlurFade>
        <BlurFade inView delay={0.2} direction="up" duration={0.5}>
          <p className="mb-16 text-muted-foreground">
            개발자의 눈으로 사용자를 바라보는 UX 디자이너입니다.
          </p>
        </BlurFade>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* 자기소개 카드 */}
          <BlurFade inView delay={0.25} direction="up" duration={0.5}>
            <MagicCard
              className="rounded-2xl shadow-sm"
              gradientFrom="#818cf8"
              gradientTo="#c084fc"
              gradientColor="#ede9fe"
              gradientSize={250}
            >
              <div className="flex flex-col gap-6 p-8">
                <h3 className="text-xl font-semibold">소개</h3>

                <div>
                  <p className="mb-4 leading-8 text-muted-foreground">
                    79년생으로 와이프, 그리고 실용 음악을 전공하는 딸과 함께 살고
                    있습니다.
                  </p>
                  <p className="leading-8 text-muted-foreground">
                    여행을 좋아하고, 운동은 스쿼시와 골프를 즐깁니다. 레저 스포츠
                    중에서는 스킨스쿠버 다이빙을 좋아해서 바다를 품은 여행지를
                    특히 선호합니다.
                  </p>
                </div>

                {/* 연락처 */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                    Contact
                  </h4>
                  <a
                    href="mailto:rokyungwook@gmail.com"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 group-hover:bg-indigo-200">
                      ✉
                    </span>
                    <span className="text-foreground">rokyungwook@gmail.com</span>
                  </a>
                  <a
                    href="https://www.instagram.com/gaofraina"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors hover:border-pink-300 hover:bg-pink-50"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-100 text-pink-600 group-hover:bg-pink-200">
                      ◈
                    </span>
                    <span className="text-foreground">@gaofraina</span>
                  </a>
                </div>
              </div>
            </MagicCard>
          </BlurFade>

          {/* 경력 타임라인 카드 */}
          <BlurFade inView delay={0.35} direction="up" duration={0.5}>
            <MagicCard
              className="rounded-2xl shadow-sm"
              gradientFrom="#818cf8"
              gradientTo="#f9a8d4"
              gradientColor="#fce7f3"
              gradientSize={250}
            >
              <div className="flex flex-col gap-4 p-8">
                <h3 className="text-xl font-semibold">경력</h3>
                <ol className="flex flex-col">
                  {careerTimeline.map((item, idx) => (
                    <BlurFade
                      key={item.period}
                      inView
                      delay={0.45 + idx * 0.1}
                      direction="up"
                      duration={0.4}
                    >
                      <li className="relative flex gap-5 pb-9 last:pb-0">
                        {/* 도트 + 연결선 */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${TIMELINE_COLORS[idx % TIMELINE_COLORS.length]} ring-2 ring-white ring-offset-1`}
                          />
                          {idx < careerTimeline.length - 1 && (
                            <div className="mt-1 flex-1 w-px bg-gradient-to-b from-border to-transparent" />
                          )}
                        </div>

                        <div className="flex flex-col gap-1 pb-2">
                          <span className="text-xs font-medium tabular-nums text-muted-foreground">
                            {item.period}
                          </span>
                          <span className="font-semibold leading-tight">{item.role}</span>
                          <span className="text-sm text-indigo-500">{item.company}</span>
                          <p className="mt-1 text-sm leading-7 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    </BlurFade>
                  ))}
                </ol>
              </div>
            </MagicCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
