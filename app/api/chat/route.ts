import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const MODEL = "gemini-2.0-flash-lite";

type ClientMessage = {
  role: "user" | "ai";
  content: string;
};

export async function POST(req: NextRequest) {
  try {
    const { history, message } = (await req.json()) as {
      history: ClientMessage[];
      message: string;
    };

    if (!message?.trim()) {
      return NextResponse.json({ error: "message is required" }, { status: 400 });
    }

    /* GEMINI_API_KEY 환경변수를 자동으로 읽는다 */
    const ai = new GoogleGenAI({});

    /* 클라이언트 메시지 형식 → Gemini 히스토리 형식 변환
       - "ai" → "model"
       - welcome 메시지(id 없음, 첫 AI 메시지)는 UI 전용이므로 제외 */
    const geminiHistory = history
      .filter((m) => m.content.trim())
      .map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }));

    const chat = ai.chats.create({
      model: MODEL,
      history: geminiHistory,
    });

    const response = await chat.sendMessage({ message: message.trim() });

    return NextResponse.json({ text: response.text ?? "" });
  } catch (err) {
    console.error("[/api/chat]", err);
    return NextResponse.json({ error: "Gemini API error" }, { status: 500 });
  }
}
