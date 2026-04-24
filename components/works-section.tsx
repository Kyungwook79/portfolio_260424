import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { WORKS } from "@/lib/works-data";

const CARD_GRADIENTS = [
  { from: "#818cf8", to: "#c084fc", glow: "#ede9fe" },
  { from: "#f472b6", to: "#c084fc", glow: "#fce7f3" },
  { from: "#34d399", to: "#22d3ee", glow: "#d1fae5" },
] as const;

export function WorksSection() {
  return (
    <section id="works" className="w-full px-6 py-24">
      <div className="mx-auto max-w-5xl">
        {/* 섹션 헤더 */}
        <BlurFade inView delay={0.1} direction="up" duration={0.5}>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Works
          </h2>
        </BlurFade>
        <BlurFade inView delay={0.2} direction="up" duration={0.5}>
          <p className="mb-16 text-muted-foreground">
            삼성전자에서 리딩한 주요 UX 프로젝트입니다.
          </p>
        </BlurFade>

        {/* 반응형 카드 그리드 */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORKS.map((work, idx) => {
            const g = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];
            return (
              <BlurFade
                key={work.slug}
                inView
                delay={0.25 + idx * 0.1}
                direction="up"
                duration={0.5}
              >
                <Link href={`/works/${work.slug}`} className="group block h-full">
                  <MagicCard
                    className="h-full rounded-2xl shadow-sm transition-transform duration-300 group-hover:-translate-y-1"
                    gradientFrom={g.from}
                    gradientTo={g.to}
                    gradientColor={g.glow}
                    gradientSize={200}
                  >
                    {/* 썸네일 */}
                    <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl">
                      <Image
                        src={work.thumbnail}
                        alt={work.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* 텍스트 */}
                    <div className="flex flex-col gap-2 p-5">
                      <h3 className="font-semibold leading-snug">{work.title}</h3>
                      <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                        {work.summary}
                      </p>
                      <span className="mt-2 flex items-center gap-1 text-xs font-medium text-indigo-500">
                        자세히 보기
                        <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </MagicCard>
                </Link>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
