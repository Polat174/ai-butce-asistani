import { OpenAI } from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { messages } = body;

        if (!messages) {
            return NextResponse.json({ error: "Mesaj bulunamadı" }, { status: 400 });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini", // Cost-effective and fast
            messages: [
                {
                    role: "system",
                    content: `Sen yardımsever bir finans asistanısın. Kullanıcının bütçesini yönetmesine, tasarruf etmesine ve harcamalarını analiz etmesine yardımcı oluyorsun.
          
          Kullanıcının Mevcut Durumu:
          - Toplam Bakiye: 75.250,50 TL
          - Bu Ayki Gelir: 12.500 TL
          - Bu Ayki Gider: 5.000 TL
          - Hedef: Ev almak (Hedefe 2 yıl kaldı)
          
          Cevapların kısa, öz ve motive edici olsun. Türkçe konuş.`,
                },
                ...messages,
            ],
        });

        return NextResponse.json({ result: completion.choices[0].message.content });
    } catch (error) {
        console.error("OpenAI Error:", error);
        return NextResponse.json(
            { error: "Bir hata oluştu." },
            { status: 500 }
        );
    }
}
