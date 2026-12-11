export default async function handler(req, res) {
  const token = process.env.TELEGRAM_TOKEN;
  const url = "https://telegram-lemon-sigma.vercel.app/api/telegram";
  const r = await fetch(`https://api.telegram.org/bot${token}/setWebhook?url=${url}`);
  const j = await r.json();
  res.json(j);
}
