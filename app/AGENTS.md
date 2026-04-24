# AGENTS.md — app/

Next.js App Router 라우트 세그먼트 전용. 페이지·레이아웃·GSAP 애니메이션 로직이 이곳에 집중된다.

## Tech Stack & Constraints

- 기본 렌더링: RSC (React Server Component) — 데이터 페칭·정적 콘텐츠 우선.
- `"use client"` 필수 파일: GSAP 훅 사용 파일, 브라우저 이벤트 핸들러, `useState`/`useEffect` 포함 파일.
- Metadata: `export const metadata` 또는 `export async function generateMetadata` — `next/head` 사용 금지.
- 환경변수: `process.env.NEXT_PUBLIC_*` (클라이언트 노출 가능), `process.env.*` (서버 전용).

## GSAP 사용 패턴

**설치 확인:** `bun add gsap` / `bun add @gsap/react` (useGSAP 훅).

**기본 보일러플레이트:**
```tsx
"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// 플러그인은 컴포넌트 외부에서 1회만 등록
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AnimatedSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 스크롤 기반 애니메이션 예시
      gsap.from(".animate-item", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });
    },
    { scope: containerRef } // 스코프 고정으로 메모리 누수 방지
  );

  return <div ref={containerRef}>...</div>;
}
```

**GSAP 사용 기준:**
- 스크롤 연동 패럴랙스·페이드인: `ScrollTrigger`.
- 마우스 추적·커스텀 커서: `gsap.quickTo()`.
- 순차 진입 애니메이션: Magic UI `BlurFade`와 중복 사용 금지 — 하나만 선택.
- `gsap.context()` 대신 `useGSAP({ scope })` 사용 (React 19 호환).

## Implementation Patterns

**페이지 파일 네이밍:** `app/<route>/page.tsx` — `export default function <Route>Page()`.

**레이아웃 규칙:**
- `app/layout.tsx`: 폰트·메타데이터·전역 Provider만 배치. 클라이언트 로직 금지.
- 중첩 레이아웃: 섹션별 공통 UI가 있을 때만 생성.

**로딩·에러 UI:** `loading.tsx`, `error.tsx`를 라우트별로 배치.

## Local Golden Rules

**Do's:**
- `useGSAP`의 `scope` 옵션을 항상 지정해 클린업 자동화.
- ScrollTrigger는 `ScrollTrigger.refresh()`를 레이아웃 변경 후 호출.
- 환경변수 접근 전 `if (!process.env.NEXT_PUBLIC_FOO) throw new Error(...)` 로 존재 검증.

**Don'ts:**
- `useEffect` 내에서 직접 GSAP 타임라인 생성 금지 — `useGSAP` 사용.
- 페이지 컴포넌트에서 직접 `fetch` 없이 클라이언트 데이터 패칭 금지 — RSC에서 처리 후 props 전달.
- `app/login/page.tsx` 등 인증 페이지에 GSAP 과도한 애니메이션 추가 금지 — 로그인 UX 방해.
