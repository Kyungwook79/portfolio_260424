# AGENTS.md — components/

`components/ui/`는 shadcn/ui 자동 생성 파일 전용. `components/` 루트에는 프로젝트 전용 합성 컴포넌트를 둔다.

## Tech Stack & Constraints

- shadcn/ui: `bunx shadcn add <component>` 로만 추가. `components/ui/` 파일 직접 편집 가능하나 업스트림 업데이트 시 충돌 주의.
- Magic UI: `bunx magicui-cli add <block>` 로 설치. 진입 애니메이션·파티클·그라데이션 등 장식 효과 전용.
- Tailwind CSS v4: 스타일 기본값. Magic UI·shadcn/ui 내 인라인 스타일은 Tailwind 클래스로 교체.
- GSAP는 `components/`에서 직접 사용하지 않는다 — 스크롤·마우스 애니메이션은 `app/` 페이지 컴포넌트 또는 전용 훅에서 처리.

## Implementation Patterns

**합성 컴포넌트 보일러플레이트 (`components/hero-section.tsx`):**
```tsx
// 진입 애니메이션이 필요한 섹션 예시
"use client"; // Magic UI 컴포넌트 사용 시 필수

import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  className?: string;
}

export function HeroSection({ className }: HeroSectionProps) {
  return (
    <section className={cn("flex flex-col items-center gap-4", className)}>
      <BlurFade delay={0.1}>
        <h1 className="text-4xl font-bold">...</h1>
      </BlurFade>
    </section>
  );
}
```

**shadcn/ui 폼·다이얼로그 패턴:**
- 폼: `Form`, `FormField`, `FormItem`, `FormMessage` 조합 사용 (react-hook-form 내장).
- 다이얼로그: `Dialog`, `DialogContent`, `DialogHeader` 조합. 트리거는 반드시 `DialogTrigger` 래핑.

**Magic UI 사용 기준:**
- 진입 애니메이션 (`BlurFade`, `FadeText`, `WordFadeIn`): 섹션 첫 등장 시.
- 배경 효과 (`Particles`, `AnimatedGradientText`): 히어로·헤더 한정.
- 과용 금지 — 한 페이지에 Magic UI 블록은 최대 3종.

## Local Golden Rules

**Do's:**
- 모든 컴포넌트는 named export (`export function`) 사용.
- props 타입은 인터페이스로 파일 상단에 선언.
- Magic UI 컴포넌트 래핑 시 `className` prop으로 외부 스타일 오버라이드 허용.

**Don'ts:**
- `components/ui/` 내 shadcn/ui 파일을 삭제하거나 임의로 재구성하지 말 것.
- Magic UI 블록을 수동으로 복붙하지 말 것 — CLI 설치 후 필요한 부분만 수정.
- 애니메이션 지연값(`delay`)을 0.5초 초과로 설정하지 말 것 — UX 저하.
