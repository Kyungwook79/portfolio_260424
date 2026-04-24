"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { Mail } from "lucide-react";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const spot = spotRef.current;
      if (!section || !spot) return;

      /* 초기 위치: 섹션 중앙 */
      const { width, height } = section.getBoundingClientRect();
      gsap.set(spot, { x: width / 2, y: height / 2 });

      /* quickTo — 마우스 따라 부드럽게 이동 */
      const moveX = gsap.quickTo(spot, "x", { duration: 0.8, ease: "power3.out" });
      const moveY = gsap.quickTo(spot, "y", { duration: 0.8, ease: "power3.out" });

      const onMouseMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        moveX(e.clientX - rect.left);
        moveY(e.clientY - rect.top);
      };

      /* 마우스가 섹션 밖으로 나가면 중앙으로 복귀 */
      const onMouseLeave = () => {
        const r = section.getBoundingClientRect();
        moveX(r.width / 2);
        moveY(r.height / 2);
      };

      section.addEventListener("mousemove", onMouseMove);
      section.addEventListener("mouseleave", onMouseLeave);

      return () => {
        section.removeEventListener("mousemove", onMouseMove);
        section.removeEventListener("mouseleave", onMouseLeave);
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden px-6"
    >
      {/* 배경 메시 이미지 */}
      <Image
        src="/hero-bg.png"
        alt=""
        fill
        priority
        className="pointer-events-none object-cover"
      />

      {/* 마우스 추적 라이트 스팟 */}
      <div
        ref={spotRef}
        className="pointer-events-none absolute left-0 top-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.3) 35%, transparent 70%)",
          filter: "blur(8px)",
          willChange: "transform",
        }}
      />

      {/* 텍스트 영역 가독성 오버레이 (좌→우 페이드) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-white/40 to-transparent" />

      {/* 콘텐츠 래퍼 — 좌우 2단 */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-12 py-24 md:flex-row md:gap-16">

        {/* 왼쪽: 텍스트 */}
        <div className="flex flex-1 flex-col items-center gap-7 text-center">
          <BlurFade delay={0.1} direction="up" duration={0.5}>
            <span className="inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-600">
              UX Designer · Portfolio
            </span>
          </BlurFade>

          <BlurFade delay={0.2} direction="up" duration={0.5}>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-br from-indigo-600 via-violet-500 to-pink-500 bg-clip-text text-transparent">
                노경욱
              </span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.35} direction="up" duration={0.5}>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground sm:text-xl">
              골프를 좋아하는
              <br />
              <span className="font-semibold text-foreground">
                개발자 출신 UX 디자이너
              </span>
            </p>
          </BlurFade>

          <BlurFade delay={0.5} direction="up" duration={0.5}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-8">
                <a href="mailto:rokyungwook@gmail.com">
                  <Mail className="mr-2 h-4 w-4" />
                  연락하기
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                <a href="#about">소개 보기</a>
              </Button>
            </div>
          </BlurFade>
        </div>

        {/* 오른쪽: 아바타 */}
        <BlurFade delay={0.3} direction="left" duration={0.7} className="relative flex shrink-0 items-end justify-center">
          <Image
            src="/avatar.png"
            alt="노경욱 아바타"
            width={420}
            height={420}
            priority
            className="mix-blend-multiply"
          />
        </BlurFade>

      </div>

      {/* 하단 스크롤 힌트 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-xs text-muted-foreground">scroll</span>
          <div className="h-6 w-px bg-gradient-to-b from-muted-foreground to-transparent" />
        </div>
      </div>
    </section>
  );
}
