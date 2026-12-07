import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';
const mock = (text: string, role: string) => ({ ai_reply_hakka: text ? '係喔！逐擺試講就會愈來愈順，莫緊張。' : '你好！今晡日上班順利無？𠊎兜用客語慢慢聊。', ai_reply_pinyin: text ? 'he o! tugˋ baiˊ xiˋ gongˋ qiuˇ voiˊ yuˊ loiˇ sun, mogˋ ginˋ ziongˊ.' : 'ngiˇ hoˋ! gimˊ buˊ songˊ banˊ sunˋ liˊ mo? ngaiˇ deuˊ yungˊ hakˋ ngiˊ manˇ manˇ liauˇ.', ai_reply_mandarin: `（${role}）是啊！每次試著說一點，就會越來越順，不用緊張。`, coach_feedback: text ? '講得很清楚！可以試著把「好忙」換成「當悿」，聽起來更有客家味。客華混著講完全 OK，慢慢來就好。' : '先用一句短短的問候暖身就好，說錯也沒關係！' });
export async function POST(request: NextRequest) {
  try {
    const form = await request.formData(); const role = String(form.get('role') || '親切的客家同事').slice(0, 80); const text = String(form.get('text') || '').slice(0, 1200); const audio = form.get('audio');
    if (!text && !(audio instanceof File)) return NextResponse.json({ error: '請先輸入一句話，或錄一小段語音。' }, { status: 400 });
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ ...mock(text, role), transcript: text || '（示範語音辨識）我今天工作有一點忙。', mode: 'mock' });
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY }); let input = text;
    if (!input && audio instanceof File) { const result = await openai.audio.transcriptions.create({ file: audio, model: 'whisper-1', language: 'zh' }); input = result.text; }
    const completion = await openai.chat.completions.create({ model: 'gpt-4o', temperature: 0.7, response_format: { type: 'json_object' }, messages: [
      { role: 'system', content: `你是${role}，也是鼓勵、幽默的四縣腔客語教練。理解客華夾雜；回覆短小、友善、日常。回傳 JSON，欄位必須是 ai_reply_hakka（客語漢字）、ai_reply_pinyin（四縣腔拼音）、ai_reply_mandarin（華語意思）、coach_feedback（針對使用者表達的零壓力糾音或道地詞彙替換建議）。使用繁體中文或適當拼音。` },
      { role: 'user', content: input },
    ] });
    const data = JSON.parse(completion.choices[0]?.message.content || '{}'); return NextResponse.json({ ...data, transcript: input, mode: 'openai' });
  } catch (error) { console.error('chat-coach error:', error); return NextResponse.json({ error: '教練現在休息一下，請稍後再試。' }, { status: 500 }); }
}
