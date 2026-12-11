export default async function handler(req,res){
  return res.status(200).json({
    hasGroq: !!process.env.GROQ_API_KEY,
    groqPanjang: (process.env.GROQ_API_KEY||'').length,
    groqAwal: (process.env.GROQ_API_KEY||'').slice(0,4),
    hasGemini: !!process.env.GEMINI_API_KEY,
    geminiPanjang: (process.env.GEMINI_API_KEY||'').length,
    hasToken: !!process.env.TELEGRAM_TOKEN,
  });
}
