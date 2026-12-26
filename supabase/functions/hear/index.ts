// Turns a spoken question into words: a Supabase Edge Function named "hear".
//
// The app records one short question (up to 45 seconds) after the person taps the microphone,
// sends it here, and gets the words back. Nothing is saved: the recording is passed straight
// to OpenAI's transcription service and dropped. OpenAI's data controls page lists this
// service as keeping no audio and not training on it.
//
// The OpenAI key lives only in Supabase (Edge Functions -> Secrets -> OPENAI_API_KEY).
// Spending can't run away: only signed-in family members can use it, each recording is capped
// by size, and the OpenAI account is prepaid with auto-recharge left off.

import { createClient } from "npm:@supabase/supabase-js@2";

const MODEL = Deno.env.get("HEAR_MODEL") || "gpt-4o-mini-transcribe";
const MAX_BYTES = 2_000_000; // well over 45 seconds of compressed speech
const TYPES: Record<string, string> = { "audio/mp4": "mp4", "audio/webm": "webm", "audio/ogg": "ogg" };

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "method" });
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) return reply(503, { error: "setup" });

  const auth = req.headers.get("Authorization") || "";
  const key = Deno.env.get("SUPABASE_ANON_KEY") || req.headers.get("apikey") || "";
  const db = createClient(Deno.env.get("SUPABASE_URL")!, key, { global: { headers: { Authorization: auth } } });
  const { data: who } = await db.auth.getUser(auth.replace(/^Bearer\s+/i, ""));
  if (!who?.user) return reply(401, { error: "signin" });

  if (Number(req.headers.get("content-length") || 0) > MAX_BYTES + 5000) return reply(413, { error: "long" });
  let audio: FormDataEntryValue | null = null;
  try { audio = (await req.formData()).get("audio"); } catch { return reply(400, { error: "bad" }); }
  if (!(audio instanceof File) || !audio.size) return reply(400, { error: "bad" });
  if (audio.size > MAX_BYTES) return reply(413, { error: "long" });
  const type = audio.type.split(";")[0];
  if (!TYPES[type]) return reply(400, { error: "bad" });

  const form = new FormData();
  form.append("file", new File([audio], `question.${TYPES[type]}`, { type }));
  form.append("model", MODEL);
  form.append("language", "en");
  form.append("response_format", "json");
  try {
    const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}` }, body: form, signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      const code = (await res.json().catch(() => null))?.error?.code;
      if (code === "insufficient_quota") return reply(402, { error: "credits" });
      return reply(res.status === 401 ? 503 : 502, { error: res.status === 401 ? "setup" : "busy" });
    }
    const { text } = await res.json();
    return reply(200, { text: String(text || "").trim().slice(0, 2000) });
  } catch { return reply(502, { error: "busy" }); }
});
