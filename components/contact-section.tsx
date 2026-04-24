"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { Button } from "@/components/ui/button";

type Status = "idle" | "loading" | "success" | "error";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name,
          email,
          message,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const isLoading = status === "loading";

  return (
    <section id="contact" className="w-full px-6 py-24">
      <div className="mx-auto max-w-5xl">
        {/* 섹션 헤더 */}
        <BlurFade inView delay={0.1} direction="up" duration={0.5}>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            함께 일하기
          </h2>
        </BlurFade>
        <BlurFade inView delay={0.2} direction="up" duration={0.5}>
          <p className="mb-16 text-muted-foreground">
            프로젝트 문의·강의 협업, 편하게 보내주세요
          </p>
        </BlurFade>

        {/* 폼 카드 */}
        <BlurFade inView delay={0.3} direction="up" duration={0.5}>
          <MagicCard
            className="rounded-2xl shadow-sm"
            gradientFrom="#818cf8"
            gradientTo="#c084fc"
            gradientColor="#ede9fe"
            gradientSize={300}
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 p-8 sm:p-10"
            >
              {/* 이름 + 이메일 */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field label="이름" htmlFor="contact-name">
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="홍길동"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isLoading}
                    className={inputCls}
                  />
                </Field>
                <Field label="이메일" htmlFor="contact-email">
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="hello@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className={inputCls}
                  />
                </Field>
              </div>

              {/* 메시지 */}
              <Field label="메시지" htmlFor="contact-message">
                <textarea
                  id="contact-message"
                  rows={6}
                  required
                  placeholder="문의 내용을 자유롭게 적어주세요."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isLoading}
                  className={`${inputCls} resize-none`}
                />
              </Field>

              {/* 상태 메시지 + 버튼 */}
              <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center sm:justify-end">
                {status === "success" && (
                  <StatusMessage
                    icon={<CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                    text="메일이 전송됐어요. 곧 답장드릴게요"
                    color="text-emerald-600"
                  />
                )}
                {status === "error" && (
                  <StatusMessage
                    icon={<XCircle className="h-4 w-4 text-red-500" />}
                    text="전송에 실패했어요. 잠시 후 다시 시도해주세요"
                    color="text-red-500"
                  />
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                  className="rounded-full px-8 gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      보내는 중...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      보내기
                    </>
                  )}
                </Button>
              </div>
            </form>
          </MagicCard>
        </BlurFade>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

function StatusMessage({
  icon,
  text,
  color,
}: {
  icon: React.ReactNode;
  text: string;
  color: string;
}) {
  return (
    <span className={`flex items-center gap-1.5 text-sm ${color}`}>
      {icon}
      {text}
    </span>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed";
