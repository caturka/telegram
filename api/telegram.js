// api/telegram.js - King Bangcats FINAL FIX DOWNLOAD
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(200).send('King Bangcats Active 👑');
  let update = req.body;
  if (typeof update === 'string') { try { update = JSON.parse(update); } catch(e){} }
  const TOKEN = process.env.TELEGRAM_TOKEN;
  const GEMINI = process.env.GEMINI_API_KEY;
  const GROQ = process.env.GROQ_API_KEY;
  const API = `https://api.telegram.org/bot${TOKEN}`;

  async function send(chat_id, text, keyboard = null) {
    await fetch(`${API}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id, text, parse_mode: 'HTML', reply_markup: keyboard ? { inline_keyboard: keyboard } : undefined }) });
  }
  async function sendVideo(chat_id, videoUrl, caption) {
    const r = await fetch(`${API}/sendVideo`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id, video: videoUrl, caption, parse_mode: 'HTML' }) });
    return r.json();
  }
  async function sendPhoto(chat_id, photoUrl, caption) {
    const r = await fetch(`${API}/sendPhoto`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id, photo: photoUrl, caption, parse_mode: 'HTML' }) });
    return r.json();
  }

  async function askAI(prompt) {
    try {
      if (GROQ) {
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'Authorization': `Bearer ${GROQ}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'llama-3.3-70b-versatile', messages: [{ role: 'system', content: 'Kamu King Bangcats, AI gaul Jawa-Indonesia, lucu, ramah, santai, jawab singkat max 3 paragraf.' }, { role: 'user', content: prompt }] }) });
        const j = await r.json();
        if (j.choices?.[0]?.message?.content) return j.choices[0].message.content;
      }
    } catch(e) {}
    try {
      if (GEMINI) {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: `Kamu King Bangcats, AI gaul Jawa. Jawab santai: ${prompt}` }] }] }) });
        const j = await r.json();
        if (j.candidates?.[0]?.content?.parts?.[0]?.text) return j.candidates[0].content.parts[0].text;
      }
    } catch(e) {}
    return `Siap Bos! Koe ngomong "${prompt}" ya? 👑 KING dengerin kok! Coba ketik /king + pertanyaan mu!`;
  }

  // === DOWNLOAD FIX - 6 API CADANGAN ===
  async function downloadSosmed(url) {
    const isTikTok = url.includes('tiktok.com');
    const isIG = url.includes('instagram.com');
    const isYT = url.includes('youtube.com') || url.includes('youtu.be');
    const enc = encodeURIComponent(url);
    let apis = [];
    if (isTikTok) {
      apis = [
        `https://www.tikwm.com/api/?url=${enc}`,
        `https://api.tikwm.com/api/?url=${enc}`,
        `https://api.vreden.my.id/api/download/tiktok?url=${enc}`,
        `https://api.siputzx.my.id/api/d/tiktok?url=${enc}`,
        `https://tikwm.com/api/?url=${enc}&hd=1`
      ];
    } else if (isIG) {
      apis = [
        `https://api.vreden.my.id/api/download/instagram?url=${enc}`,
        `https://api.siputzx.my.id/api/d/instagram?url=${enc}`,
        `https://www.tikwm.com/api/?url=${enc}`
      ];
    } else if (isYT) {
      apis = [
        `https://api.vreden.my.id/api/download/ytmp4?url=${enc}`,
        `https://api.siputzx.my.id/api/d/ytmp4?url=${enc}`
      ];
    } else {
      apis = [
        `https://www.tikwm.com/api/?url=${enc}`,
        `https://api.vreden.my.id/api/download/tiktok?url=${enc}`,
        `https://api.siputzx.my.id/api/d/tiktok?url=${enc}`
      ];
    }
    for (const apiUrl of apis) {
      try {
        const r = await fetch(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const j = await r.json();
        const video = j?.data?.play || j?.data?.wmplay || j?.data?.hdplay || j?.result?.video || j?.result?.url || j?.result?.nowm || j?.result?.play || j?.data?.video || j?.data?.url || j?.data?.download || j?.url || j?.download;
        if (video && typeof video === 'string' && video.startsWith('http')) return { video, title: j?.data?.title || j?.result?.title || 'King Bangcats Download' };
        if (Array.isArray(j?.data?.images) && j.data.images[0]) return { photo: j.data.images[0], title: 'King Bangcats Download' };
        if (Array.isArray(j?.result) && j.result[0]?.url) return { video: j.result[0].url, title: 'King Bangcats Download' };
        const photo = j?.data?.cover || j?.result?.image || j?.data?.image;
        if (photo && video) return { video, title: 'King Bangcats Download' };
        if (photo && isIG) return { photo, title: 'King Bangcats Download' };
      } catch(e) {}
    }
    return null;
  }

  function isSosmedLink(text) {
    return text.includes('tiktok.com') || text.includes('instagram.com') || text.includes('youtube.com') || text.includes('youtu.be') || text.includes('facebook.com') || text.includes('fb.watch') || text.includes('x.com') || text.includes('twitter.com');
  }

  const menu = [
    [{ text: '📥 Download Sosmed', callback_data: 'dl' }],
    [{ text: '💬 Ngobrol Bareng KING', callback_data: 'chat' }],
    [{ text: '🤖 Tanya KING AI', callback_data: 'king' }],
    [{ text: 'ℹ️ Info Bot', callback_data: 'info' }],
    [{ text: '❓ Bantuan', callback_data: 'help' }]
  ];

  try {
    if (update.callback_query) {
      const q = update.callback_query;
      const chat_id = q.message.chat.id;
      const data = q.data;
      await fetch(`${API}/answerCallbackQuery`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ callback_query_id: q.id }) });
      if (data === 'dl') await send(chat_id, `📥 <b>Download All Sosmed!</b>\n\nKirim link video ne Bos! Iso kabeh:\n\n✅ TikTok (paling lancar!)\n✅ Instagram Reels / Post\n✅ YouTube / Shorts\n✅ Facebook Video\n✅ Twitter / X\n\nLangsung kirim link e neng kene!`, menu);
      if (data === 'chat') await send(chat_id, `Yuk ngobrol Bos! 👑\n\nKetik apa ae neng kene, KING bales!`, menu);
      if (data === 'king') await send(chat_id, `Tanya KING AI Bos! 🤖\n\nKetik: <b>/king + pertanyaan mu</b>`, menu);
      if (data === 'info') await send(chat_id, `👑 <b>King Bangcats</b>\n\nBot AI gaul Jawa-Indonesia!\n✅ Iso ngobrol\n✅ Iso jawab pertanyaan\n✅ Iso download TikTok, IG, YT, FB, X`, menu);
      if (data === 'help') await send(chat_id, `❓ <b>Bantuan</b>\n\n/start - Menu\n/king [tanya] - Tanya AI\n<b>Download:</b> Langsung kirim link TikTok/IG/YT/FB/X!`, menu);
      return res.status(200).send('ok');
    }
    if (update.message) {
      const msg = update.message;
      const chat_id = msg.chat.id;
      const text = (msg.text || '').trim();
      if (text === '/start' || text === '/menu') {
        await send(chat_id, `Halo Bos! 👑🔥\n\n<b>Aku King Bangcats!</b>\nIso ngobrol + download kabeh sosmed!\n\nPilih menu neng ngisor, atau langsung ketik / kirim link!`, menu);
        return res.status(200).send('ok');
      }
      if (isSosmedLink(text)) {
        await send(chat_id, `⏳ KING lagi download...\n\nLink: ${text}\n\nTunggu sek ya Bos...`);
        const hasil = await downloadSosmed(text);
        if (hasil?.video) {
          const sent = await sendVideo(chat_id, hasil.video, `✅ Berhasil Bos! 👑\n\n${hasil.title}`);
          if (!sent.ok) await send(chat_id, `✅ Ketemu video ne Bos!\n\nKlik link iki buat download:\n${hasil.video}`, menu);
          else await send(chat_id, `Wes ke-download Bos! 👑 Mau download lagi? Kirim link lain!`, menu);
        } else if (hasil?.photo) {
          await sendPhoto(chat_id, hasil.photo, `✅ Berhasil Bos! 👑`);
          await send(chat_id, `Wes ke-download Bos! 👑`, menu);
        } else {
          await send(chat_id, `😭 Waduh Bos, gagal download!\n\nCoba cek:\n- Video private?\n- Link salah?\n- Coba link TikTok publik lain!\n\nDownload IG/YT kadang diblokir IG/YT, TikTok paling lancar!`, menu);
        }
        return res.status(200).send('ok');
      }
      if (text.startsWith('/king')) {
        const prompt = text.replace('/king','').trim();
        if (!prompt) { await send(chat_id, `Contoh: <b>/king halo king</b>`, menu); return res.status(200).send('ok'); }
        await send(chat_id, `⏳ KING mikir sek...`);
        const ans = await askAI(prompt);
        await send(chat_id, ans, menu);
        return res.status(200).send('ok');
      }
      if (text && !text.startsWith('/')) {
        const ans = await askAI(text);
        await send(chat_id, ans, menu);
        return res.status(200).send('ok');
      }
    }
  } catch(e) { console.log(e); }
  return res.status(200).send('ok');
}
