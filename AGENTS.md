# AGENTS.md — portfolio_kw

## Operational Commands

패키지 매니저: **bun** (npm, yarn, pnpm 사용 금지).

```bash
bun run dev                    # 개발 서버 실행 (http://localhost:3000)
bun run build                  # 프로덕션 빌드
bun run start                  # 프로덕션 빌드 실행
bun run lint                   # ESLint 검사
bunx shadcn add <component>    # shadcn/ui 컴포넌트 추가
bunx magicui-cli add <block>   # Magic UI 블록 추가
bun add gsap                   # GSAP 설치 (미설치 시)
```

## Project Context

개인 포트폴리오 사이트. 프로젝트·기술·경험을 소개하는 정적 렌더링 위주의 Next.js App Router 앱.

Tech Stack: Next.js 16.2.4, React 19, TypeScript 5, Tailwind CSS v4, shadcn/ui (radix-nova), Magic UI, GSAP, lucide-react, Radix UI, class-variance-authority, bun.

## Golden Rules

**Immutable:**
- Next.js 16 / React 19 미만으로 다운그레이드 금지.
- API 키·시크릿·토큰 하드코딩 금지 — `.env.local`에만 보관, `.env.local` 커밋 금지.
- TypeScript `any` 사용 금지 — 불가피하면 `// eslint-disable-next-line @typescript-eslint/no-explicit-any` 및 이유 주석 필수.

**Do's:**
- 모든 임포트는 `@/` 경로 별칭 사용 (예: `@/components/ui/button`).
- 기본값은 React Server Component(RSC) — 브라우저 API·훅 필요 시에만 `"use client"` 추가.
- 조건부 클래스 병합은 `cn()` (`@/lib/utils`) 사용.
- 아이콘은 `lucide-react` 통일.
- 주석·커밋 메시지·PR 설명·인라인 문서는 **한국어** 작성.
- shadcn/ui: `bunx shadcn add <component>` 로만 추가, 수동 작성 금지.
- Magic UI: `bunx magicui-cli add <block>` 로만 추가, 진입 애니메이션·장식 효과에 사용.
- GSAP: `ScrollTrigger`, `useGSAP` 훅으로 마우스 인터랙션·스크롤 기반 고급 애니메이션 구현.

**Don'ts:**
- `next/head` 사용 금지 — App Router의 Metadata API(`export const metadata`) 사용.
- `app/layout.tsx`에 클라이언트 로직 배치 금지.
- `@radix-ui/react-*` 직접 임포트 금지 — `radix-ui` 통합 패키지 또는 shadcn/ui 래퍼 경유.
- 단독 CSS 파일 생성 금지 — Tailwind 유틸리티 클래스 또는 `app/globals.css`의 CSS 변수 사용.
- 스타일링 레이어 우선순위: **Tailwind 우선 → shadcn/ui(폼·다이얼로그) → Magic UI(진입 애니메이션) → GSAP(스크롤·마우스 고급 애니메이션)**.

## Standards & References

**TypeScript:** Strict 모드 활성화 (`tsconfig.json`). 외부 공개 함수는 반환 타입 명시.

**파일 네이밍:** 파일명·디렉토리명 kebab-case. 컴포넌트 파일은 kebab-case 파일명 + PascalCase export (예: `hero-section.tsx` → `export function HeroSection`).

**Tailwind v4:** CSS 변수 토큰은 `app/globals.css`에 정의. `tailwind.config` 수정 금지 — v4는 CSS-first 설정 방식 사용.

**커밋:** `<타입>(<범위>): <제목>` 형식 (한국어 제목 가능).
예: `feat(app): 프로젝트 섹션 추가`, `fix(ui): 버튼 호버 상태 수정`.

**Maintenance Policy:** 이 파일의 규칙과 실제 코드 간 괴리가 발생하면 즉시 불일치를 명시하고 업데이트를 제안하라.

## Context Map

- **[UI 컴포넌트 (shadcn/ui · Magic UI)](./components/AGENTS.md)** — `components/` 하위 컴포넌트 추가·수정·합성 작업 시.
- **[App Router 페이지 · GSAP 애니메이션](./app/AGENTS.md)** — `app/` 하위 페이지·레이아웃·애니메이션 작업 시.
