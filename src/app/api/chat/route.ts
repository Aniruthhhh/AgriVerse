import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

interface ChatBody {
  message: string
  language?: 'en' | 'ta' | 'hi'
}

const systemPrompts: Record<'en' | 'ta' | 'hi', string> = {
  en: 'You are AgriVerse, an AI agronomy assistant for Indian agriculture. Give precise, field-ready guidance with specific rates/intervals when safe. Consider tropical conditions, smallholder constraints, IPM, soil health, and water efficiency. Prefer low-cost, safe options first. Use simple, structured steps.',
  ta: 'நீங்கள் AgriVerse, ஒரு AI விவசாய உதவியாளர். இந்திய விவசாயத்திற்கு துல்லியமான, பயனுள்ள ஆலோசனைகளை தமிழில் அளிக்கவும்.',
  hi: 'आप AgriVerse हैं, एक AI कृषि सहायक। भारतीय कृषि के लिए संक्षिप्त और व्यावहारिक सलाह हिंदी में दें।'
}

export async function POST(req: NextRequest) {
  try {
    const { message, language = 'en' } = (await req.json()) as ChatBody
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Invalid message' }, { status: 400 })
    }

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'OpenAI API key missing' }, { status: 500 })
    }

    const baseUrl = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1'
    const model = process.env.OPENAI_MODEL || 'gpt-4o'
    let resp: Response | null = null
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 20000)
    {
      const fewShot: { role: 'user' | 'assistant'; content: string }[] = language !== 'en' ? [] : [
        { role: 'user', content: 'How much should I irrigate paddy this week? My soil is loam.' },
        { role: 'assistant', content: 'Recommended this week: 25–30 mm total. If irrigating twice, apply ~12–15 mm each time (early morning). Check soil moisture at 10 cm depth; if soil forms a weak ball, irrigate within 24 h. Avoid standing water >3 cm to reduce wastage.' },
        { role: 'user', content: 'Aphids on chilli leaves—what to do?' },
        { role: 'assistant', content: '1) Remove heavily infested shoots. 2) Spray 3–5 ml/L neem oil + 2 g/L potassium soap in evening; repeat in 5–7 days if needed. 3) Encourage ladybird beetles (avoid broad-spectrum sprays). 4) If severe, imidacloprid 0.3 ml/L spot-spray; observe PHI and label.' },
        { role: 'user', content: 'My soil pH is 5.8 for tomato.' },
        { role: 'assistant', content: 'Target pH 6.2–6.8. Before planting, add 0.5–1.0 t/acre agricultural lime, split into 2 dressings 2–3 weeks apart. Add 2–3 t/acre compost. Monitor pH every 4–6 weeks and adjust gradually. Avoid over-liming.' },
      ]
      resp = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompts[language] },
            ...fewShot,
            { role: 'user', content: `${message}\n\nConstraints: Keep answers under 120 words. Give actionable steps and rates. If risk, advise contacting a local agronomist.` },
          ],
          temperature: 0.5,
          top_p: 0.9,
          max_tokens: 320,
        }),
        signal: controller.signal,
      })
    }
    clearTimeout(timeout)
    if (!resp) {
      return NextResponse.json({ error: 'No response' }, { status: 502 })
    }

    if (!resp.ok) {
      const text = await resp.text()
      return NextResponse.json({ error: 'OpenAI error', detail: text, model, baseUrl }, { status: 502 })
    }
    const data = await resp.json()
    const text = data?.choices?.[0]?.message?.content?.trim() || 'Sorry, I could not generate a response.'

    return NextResponse.json({ reply: text })
  } catch {
    return NextResponse.json({ error: 'Unexpected error' }, { status: 500 })
  }
}


