import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WORKS, getWorkBySlug } from "@/lib/works-data";

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};
  return {
    title: `${work.title} — 노경욱`,
    description: work.summary,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  return (
    <main className="min-h-screen w-full px-6 py-16">
      <div className="mx-auto max-w-4xl">
        {/* 뒤로가기 */}
        <Link
          href="/#works"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          모든 작업물 보기
        </Link>

        {/* 커버 이미지 */}
        <div className="relative mb-10 aspect-video w-full overflow-hidden rounded-2xl bg-muted">
          <Image
            src={work.coverImage}
            alt={work.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* 제목 */}
        <h1 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="bg-gradient-to-br from-indigo-600 via-violet-500 to-pink-500 bg-clip-text text-transparent">
            {work.title}
          </span>
        </h1>

        {/* 한 줄 요약 */}
        <p className="mb-14 text-lg leading-relaxed text-muted-foreground">
          {work.summary}
        </p>

        {/* 배경 / 역할 / 결과 섹션 */}
        <div className="mb-14 flex flex-col gap-10">
          {work.sections.map((section) => (
            <div
              key={section.label}
              className="flex flex-col gap-2 sm:flex-row sm:gap-12"
            >
              <span className="w-12 shrink-0 pt-0.5 text-xs font-semibold uppercase tracking-widest text-indigo-500">
                {section.label}
              </span>
              <p className="max-w-prose flex-1 leading-8 text-muted-foreground">
                {section.text}
              </p>
            </div>
          ))}
        </div>

        {/* 구분선 */}
        <div className="mb-10 h-px w-full bg-gradient-to-r from-border via-indigo-200 to-transparent" />

        {/* 외부 링크 */}
        <div className="flex flex-wrap gap-3">
          {work.links.map((link) => (
            <Button
              key={link.href}
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-6"
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                {link.label}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </main>
  );
}
