// Panggil Gemini API dan minta jawaban berupa JSON.
// Nama model bisa diganti lewat GEMINI_MODEL jika Google merilis model baru.
const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.8-flash";
const ALAMAT = "https://generativelanguage.googleapis.com/v1beta/models";

export async function tanyaGeminiJson(instruksi, pertanyaan) {
  if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY belum diisi");

  const res = await fetch(`${ALAMAT}/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: instruksi }] },
      contents: [{ parts: [{ text: pertanyaan }] }],
      generationConfig: { responseMimeType: "application/json" },
    }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`Gemini menolak permintaan (${res.status})`);

  const data = await res.json();
  const teks = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  // Kadang jawaban dibungkus ```json ... ```, jadi pembungkusnya dibuang dulu.
  return JSON.parse(teks.replace(/^```(?:json)?\s*|\s*```$/g, ""));
}
