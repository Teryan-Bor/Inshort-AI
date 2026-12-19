import { NextResponse } from "next/server";
import OpenAI from "openai";
import type { ChatCompletionCreateParamsNonStreaming } from "openai/resources/chat/completions";

const openai = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: "https://api.deepseek.com",
});

const SYSTEM_PROMPT = `Ты помогаешь команде вспомнить итоги встречи.
По тексту расшифровки верни ТОЛЬКО JSON без пояснений и markdown-разметки, в формате:
{
  "summary": "краткое резюме встречи в 1-3 предложениях",
  "tasks": [
    { "task": "что нужно сделать", "owner": "кто отвечает или null", "deadline": "срок или null" }
  ]
}

В случае задача обсуждалась, но исполнитель не был объявлен, то создается формат tasks выглядит так:
"tasks": [
    { "task": "что нужно сделать", "owner": "null", "deadline": "срок или null" }
]

А если конкретней задачи не обсуждалось, то tasks будет пустым массивом: "tasks": []

Правила:
- Не придумывай исполнителей и сроки. Если их не назвали на встрече, укажи null.
- Дату выпуска или общий срок проекта не путай с задачами отдельных людей.
- Пиши на том же языке, что и расшифровка.`;

export async function POST(request: Request) {
  const { text } = await request.json();

  if (!text || !text.trim()) {
    return NextResponse.json({ error: "Type a text" }, { status: 400 });
  }

  const params = {
    model: "deepseek-flash",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: text },
    ],
    response_format: { type: "json_object" },
    thinking: { type: "disabled" },
    stream: false,
  } as ChatCompletionCreateParamsNonStreaming;

  try {
    const response = await openai.chat.completions.create(params);
    const raw = response?.choices[0]?.message?.content ?? "";
    console.log(raw, " => raw");

    if (!raw.trim()) {
      throw new Error("Модель вернула пустой ответ");
    }

    let result;

    try {
      result = JSON.parse(raw);
    } catch {
      throw new Error("Модель вернула невалидный JSON");
    }

    const tasks = Array.isArray(result.tasks) ? result.tasks : [];
    const summary = typeof result.summary === "string" ? result.summary : "";

    return NextResponse.json({ summary, tasks });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Неизвестная ошибка";
    console.error(message, error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
