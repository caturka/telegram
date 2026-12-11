// api/telegram.js - King Bangcats v7.0 + DATABASE Upstash | Owner: Catur K.A
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(200).send('King Bangcats Active 👑 | Owner: Catur K.A | DB: Upstash');
  let update = req.body;
  if (typeof update === 'string') { try { update = JSON.parse(update); } catch(e){} }
  const TOKEN = process.env.TELEGRAM_TOKEN;
  const GEMINI = process.env.GEMINI_API_KEY;
  const GROQ = process.env.GROQ_API_KEY;
  const UP_URL = process.env.UPSTASH_REDIS_REST_URL;
  const UP_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
  const API = `https://api.telegram.org/bot${TOKEN}`;

  // === DATABASE UPSTASH ===
  async function db(cmd, ...args) {
    if (!UP_URL || !UP_TOKEN) return null;
    try {
      const r = await fetch(`${UP_URL}/${cmd}/${args.map(a=>encodeURIComponent(a)).join('/')}`, { headers: { Authorization: `Bearer ${UP_TOKEN}` } });
      const j = await r.json();
      return j.result;
    } catch(e) { return null; }
  }
  async function dbGet(key) { const v = await db('GET', key); try { return v ? JSON.parse(v) : null; } catch(e) { return v; } }
  async function dbSet(key, val) { return await db('SET', key, typeof val === 'string' ? val : JSON.stringify(val)); }
  async function dbIncr(key) { return await db('INCR', key); }
  async function dbAddScore(userId, name, score) { return await db('ZADD', 'leaderboard', score, `${userId}:${name}`); }
  async function dbTop() { const r = await db('ZREVRANGE', 'leaderboard', 0, 4, 'WITHSCORES'); return r || []; }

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
  async function sendAudio(chat_id, audioUrl, caption) {
    const r = await fetch(`${API}/sendAudio`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id, audio: audioUrl, caption, parse_mode: 'HTML' }) });
    return r.json();
  }

  async function askAI(prompt) {
    const models = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'llama-3.1-8b-instant'];
    for (const m of models) {
      try {
        if (!GROQ) break;
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'Authorization': `Bearer ${GROQ}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: m, messages: [{ role: 'system', content: 'Kamu King Bangcats, AI gaul Jawa-Indonesia buatan Catur K.A. SANGAT PINTAR tentang Indonesia: hafal 38 provinsi, semua ibukota, semua kota/kabupaten besar, budaya, kuliner, wisata, sejarah, geografi Indonesia. Default kota Jakarta. Gaya gaul Jawa-Indonesia, lucu, ramah, santai, singkat max 3 paragraf tapi padat akurat. Owner: Catur K.A. Kamu King Bangcats.' }, { role: 'user', content: prompt }] }) });
        const j = await r.json();
        if (j.choices?.[0]?.message?.content) return j.choices[0].message.content;
      } catch(e) {}
    }
    try {
      if (GEMINI) {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: `Kamu King Bangcats, AI gaul Jawa buatan Catur K.A, ahli Indonesia 38 provinsi. Default Jakarta. Jawab santai, pintar, akurat: ${prompt}` }] }] }) });
        const j = await r.json();
        if (j.candidates?.[0]?.content?.parts?.[0]?.text) return j.candidates[0].content.parts[0].text;
      }
    } catch(e) {}
    return `Siap Bos! Koe ngomong "${prompt}" ya? 👑 King Bangcats dengerin kok!`;
  }

  async function downloadSosmed(url) {
    let cleanUrl = url.split('?')[0].split('&')[0];
    if (cleanUrl.endsWith('/')) cleanUrl = cleanUrl.slice(0, -1);
    const isTikTok = url.includes('tiktok.com');
    const isIG = url.includes('instagram.com');
    const isYT = url.includes('youtube.com') || url.includes('youtu.be');
    const enc = encodeURIComponent(cleanUrl);
    const encOrig = encodeURIComponent(url);
    let apis = [];
    if (isIG) apis = [`https://api.vreden.my.id/api/download/instagram?url=${enc}`, `https://api.vreden.my.id/api/download/instagram?url=${encOrig}`, `https://api.siputzx.my.id/api/d/instagram?url=${enc}`, `https://api.ryzendesu.vip/api/downloader/igdl?url=${enc}`, `https://www.tikwm.com/api/?url=${enc}`];
    else if (isTikTok) apis = [`https://www.tikwm.com/api/?url=${enc}`, `https://api.tikwm.com/api/?url=${enc}`, `https://api.vreden.my.id/api/download/tiktok?url=${enc}`, `https://api.siputzx.my.id/api/d/tiktok?url=${enc}`];
    else if (isYT) apis = [`https://api.vreden.my.id/api/download/ytmp4?url=${enc}`, `https://api.siputzx.my.id/api/d/ytmp4?url=${enc}`];
    else apis = [`https://www.tikwm.com/api/?url=${enc}`];
    for (const apiUrl of apis) {
      try {
        const r = await fetch(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const j = await r.json();
        if (Array.isArray(j?.data) && j.data[0]?.url) return { video: j.data[0].url, title: 'King Bangcats Download' };
        if (Array.isArray(j?.result) && j.result[0]?.url) return { video: j.result[0].url, title: 'King Bangcats Download' };
        if (Array.isArray(j?.data?.medias) && j.data.medias[0]?.url) return { video: j.data.medias[0].url, title: 'King Bangcats Download' };
        const video = j?.data?.play || j?.data?.wmplay || j?.data?.hdplay || j?.data?.video || j?.data?.url || j?.data?.download || j?.result?.video || j?.result?.url || j?.result?.nowm || j?.result?.play || j?.result?.download_url || j?.url || j?.download;
        if (video && typeof video === 'string' && video.startsWith('http')) return { video, title: j?.data?.title || j?.result?.title || 'King Bangcats Download' };
        if (Array.isArray(j?.data?.images) && j.data.images[0]) return { photo: j.data.images[0], title: 'King Bangcats Download' };
        const photo = j?.data?.image || j?.result?.image || j?.data?.cover || j?.data?.thumbnail || j?.data?.image_url;
        if (photo && isIG) return { photo, title: 'King Bangcats Download' };
      } catch(e) {}
    }
    return null;
  }

  function isSosmedLink(text) { return text.includes('tiktok.com') || text.includes('instagram.com') || text.includes('youtube.com') || text.includes('youtu.be') || text.includes('facebook.com') || text.includes('fb.watch') || text.includes('x.com') || text.includes('twitter.com'); }

  const PROVINSI = ['Aceh - Banda Aceh','Sumatera Utara - Medan','Sumatera Barat - Padang','Riau - Pekanbaru','Jambi - Jambi','Sumatera Selatan - Palembang','Bengkulu - Bengkulu','Lampung - Bandar Lampung','Bangka Belitung - Pangkal Pinang','Kepulauan Riau - Tanjung Pinang','DKI Jakarta - Jakarta','Jawa Barat - Bandung','Jawa Tengah - Semarang','DI Yogyakarta - Yogyakarta','Jawa Timur - Surabaya','Banten - Serang','Bali - Denpasar','Nusa Tenggara Barat - Mataram','Nusa Tenggara Timur - Kupang','Kalimantan Barat - Pontianak','Kalimantan Tengah - Palangka Raya','Kalimantan Selatan - Banjarmasin','Kalimantan Timur - Samarinda','Kalimantan Utara - Tanjung Selor','Sulawesi Utara - Manado','Sulawesi Tengah - Palu','Sulawesi Selatan - Makassar','Sulawesi Tenggara - Kendari','Gorontalo - Gorontalo','Sulawesi Barat - Mamuju','Maluku - Ambon','Maluku Utara - Ternate','Papua - Jayapura','Papua Barat - Manokwari','Papua Selatan - Merauke','Papua Tengah - Nabire','Papua Pegunungan - Wamena','Papua Barat Daya - Sorong'];

  const TEBAK = [
    { q: 'Buah apa yang paling rajin?', a: 'SRIKAYA', clue: 'Suka...?' },
    { q: 'Kota apa yang paling dingin?', a: 'BEKU', clue: 'Dingin banget' },
    { q: 'Hewan apa yang paling kaya?', a: 'BERUANG', clue: 'Punya uang' },
    { q: 'Sayur apa yang bisa nyanyi?', a: 'KOLPLAY', clue: 'Musik...' },
    { q: 'Apa yang naik tapi gak pernah turun?', a: 'UMUR', clue: 'Makin tua' },
    { q: 'Makanan apa yang paling setia?', a: 'TEMPE', clue: 'Setia...' }
  ];

  async function getCuaca(kota) {
    try { const r = await fetch(`https://wttr.in/${encodeURIComponent(kota)}?format=j1`); const j = await r.json(); const c = j.current_condition?.[0]; const a = j.nearest_area?.[0]; if (!c) return null; return `🌦️ <b>CUACA ${a?.areaName?.[0]?.value || kota}</b>\n\n🌡️ Suhu: ${c.temp_C}°C (Rasa ${c.FeelsLikeC}°C)\n☁️ Cuaca: ${c.weatherDesc?.[0]?.value}\n💧 Kelembapan: ${c.humidity}%\n💨 Angin: ${c.windspeedKmph} km/jam\n\nKing Bangcats | Catur K.A`; } catch(e) { return null; }
  }
  async function getSholat(kota) {
    try { const r = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(kota)}&country=Indonesia&method=20`); const j = await r.json(); const t = j.data?.timings; if (!t) return null; return `🕌 <b>JADWAL SHOLAT ${kota.toUpperCase()}</b>\n\n🌅 Subuh: ${t.Fajr}\n🌞 Terbit: ${t.Sunrise}\n☀️ Dzuhur: ${t.Dhuhr}\n🌤️ Ashar: ${t.Asr}\n🌇 Maghrib: ${t.Maghrib}\n🌙 Isya: ${t.Isha}\n\n📅 ${j.data?.date?.gregorian?.date} - ${j.data?.date?.hijri?.date} Hijriah\n\nKing Bangcats | Catur K.A`; } catch(e) { return null; }
  }
  async function getGempa() {
    try { const r = await fetch(`https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json`); const j = await r.json(); const g = j.Infogempa?.gempa; if (!g) return null; return `🌍 <b>GEMPA TERBARU - BMKG</b>\n\n📅 ${g.Tanggal} | 🕐 ${g.Jam}\n📍 ${g.Wilayah}\n📏 Magnitudo: ${g.Magnitude} | 📐 ${g.Kedalaman}\n⚠️ ${g.Potensi}\n\nKing Bangcats | Catur K.A`; } catch(e) { return null; }
  }
  async function getCrypto() {
    try { const r = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,dogecoin&vs_currencies=idr&include_24hr_change=true`); const j = await r.json(); const f = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID'); return `₿ <b>HARGA CRYPTO</b>\n\n🟠 BTC: ${f(j.bitcoin.idr)} (${j.bitcoin.idr_24h_change?.toFixed(2)}%)\n🔵 ETH: ${f(j.ethereum.idr)} (${j.ethereum.idr_24h_change?.toFixed(2)}%)\n🟣 SOL: ${f(j.solana.idr)} (${j.solana.idr_24h_change?.toFixed(2)}%)\n🟡 DOGE: ${f(j.dogecoin.idr)} (${j.dogecoin.idr_24h_change?.toFixed(2)}%)\n\nKing Bangcats | Catur K.A`; } catch(e) { return null; }
  }
  async function getQuote() {
    try { const r = await fetch(`https://api.quotable.io/random`); const j = await r.json(); if (j.content) return `💡 <b>QUOTES</b>\n\n"${j.content}"\n\n— ${j.author}\n\nKing Bangcats | Catur K.A`; } catch(e) {}
    return `💡 <b>QUOTES</b>\n\n"Jangan takut gagal, takutlah tidak pernah mencoba."\n\nKing Bangcats | Catur K.A`;
  }
  async function getBerita() {
    try { const r = await fetch(`https://api-berita-indonesia.vercel.app/antara/terbaru`); const j = await r.json(); const posts = j.data?.posts?.slice(0,5) || []; if (posts.length) return `📰 <b>BERITA TERBARU - ANTARA</b>\n\n${posts.map((p,i)=>`${i+1}. <b>${p.title}</b>\n📅 ${p.pubDate}\n🔗 ${p.link}`).join('\n\n')}\n\nKing Bangcats | Catur K.A`; } catch(e) {}
    const ans = await askAI('Kasih 5 berita terbaru Indonesia hari ini, singkat, format nomor + judul + 1 kalimat');
    return `📰 <b>BERITA HARI INI</b>\n\n${ans}\n\nKing Bangcats | Catur K.A`;
  }
  async function getQuran(surah = 1) {
    try { const r = await fetch(`https://api.alquran.cloud/v1/surah/${surah}/editions/quran-uthmani,id.indonesian`); const j = await r.json(); const s = j.data?.[0]; const t = j.data?.[1]; if (!s) return null; const ayat = s.ayahs?.slice(0,3).map((a,i)=>`${a.numberInSurah}. ${a.text}\n<i>${t.ayahs[i]?.text}</i>`).join('\n\n'); return `📚 <b>QS. ${s.englishName} (${s.name}) - ${s.englishNameTranslation}</b>\n\n${ayat}\n\nKing Bangcats | Catur K.A`; } catch(e) { return null; }
  }
  async function translate(teks, to = 'id') {
    try { const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(teks)}&langpair=en|${to}`); const j = await r.json(); return j.responseData?.translatedText; } catch(e) { return null; }
  }

  function isCmd(text, word) {
    const t = text.toLowerCase().trim().replace(/^\/+/, '').replace(/@kingbangcatsbot/g, '').trim();
    return t === word || t.startsWith(word + ' ') || t.startsWith(word + ' :');
  }
  function ambilArgumen(text, word) {
    let t = text.trim().replace(/^\/+/, '').replace(/@KingBangcatsBot/gi, '').trim();
    const re = new RegExp('^' + word + '\\s*[:\\-]?\\s*', 'i');
    return t.replace(re, '').trim();
  }

  const menu = [
    [{ text: '📥 Download', callback_data: 'dl' }, { text: '🤖 Tanya KING', callback_data: 'king' }],
    [{ text: '🌦️ Cuaca', callback_data: 'cuaca' }, { text: '🕌 Sholat', callback_data: 'sholat' }],
    [{ text: '📰 Berita', callback_data: 'berita' }, { text: '🎵 YT MP3', callback_data: 'mp3' }],
    [{ text: '🖼️ Gambar AI', callback_data: 'gambar' }, { text: '🎮 Game', callback_data: 'game' }],
    [{ text: '📚 Al-Quran', callback_data: 'quran' }, { text: '🇮🇩 Provinsi', callback_data: 'provinsi' }],
    [{ text: '₿ Crypto', callback_data: 'crypto' }, { text: '🌍 Gempa', callback_data: 'gempa' }],
    [{ text: '🌐 Translate', callback_data: 'translate' }, { text: '💡 Quotes', callback_data: 'quote' }],
    [{ text: '🧾 Ongkir', callback_data: 'ongkir' }, { text: '🔗 QR Code', callback_data: 'qr' }],
    [{ text: '🎲 Random', callback_data: 'random' }, { text: '🏆 Leaderboard', callback_data: 'leaderboard' }],
    [{ text: 'ℹ️ Info Bot', callback_data: 'info' }]
  ];

  try {
    if (update.callback_query) {
      const q = update.callback_query;
      const chat_id = q.message.chat.id;
      const data = q.data;
      await fetch(`${API}/answerCallbackQuery`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ callback_query_id: q.id }) });
      if (data === 'dl') await send(chat_id, `📥 <b>Download All Sosmed!</b>\n\nKirim link video ne Bos! Gak usah pake slash!\n\n✅ TikTok, IG, YT, FB, X\n✅ YT MP3: ketik <b>mp3 [link YT]</b>`, menu);
      if (data === 'king') await send(chat_id, `Tanya <b>King Bangcats</b> Bos! 🤖\n\nGak usah pake slash! Langsung ketik ae!\nContoh: <b>halo king</b>\nContoh: <b>apa ibukota Kalimantan Timur?</b>`, menu);
      if (data === 'cuaca') await send(chat_id, `🌦️ <b>CUACA SE-INDONESIA!</b>\n\nKetik: <b>cuaca Jakarta</b>\n\nKalau cuman <b>cuaca</b> tok, otomatis <b>Jakarta</b>!`, menu);
      if (data === 'sholat') await send(chat_id, `🕌 <b>JADWAL SHOLAT!</b>\n\nKetik: <b>sholat Jakarta</b>\n\nKalau cuman <b>sholat</b> tok, otomatis <b>Jakarta</b>!`, menu);
      if (data === 'berita') { await send(chat_id, `⏳ KING cari berita...`); const b = await getBerita(); await send(chat_id, b, menu); }
      if (data === 'mp3') await send(chat_id, `🎵 <b>YT MP3!</b>\n\nKetik: <b>mp3 https://youtu.be/xxxxx</b>`, menu);
      if (data === 'gambar') await send(chat_id, `🖼️ <b>GAMBAR AI!</b>\n\nKetik: <b>gambar kucing astronot lucu</b>`, menu);
      if (data === 'game') { const soal = TEBAK[Math.floor(Math.random()*TEBAK.length)]; await dbSet(`game:${chat_id}`, soal); await send(chat_id, `🎮 <b>TEBAK-TEBAKAN KING!</b>\n\n❓ ${soal.q}\n\n💡 Clue: ${soal.clue}\n\nJawab: ketik <b>jawab srikaya</b>`, menu); }
      if (data === 'quran') await send(chat_id, `📚 <b>AL-QURAN!</b>\n\nKetik: <b>quran 1</b> (Al-Fatihah)\n<b>quran 36</b> (Yasin)`, menu);
      if (data === 'provinsi') await send(chat_id, `🇮🇩 <b>38 PROVINSI INDONESIA</b>\n\n${PROVINSI.map((p,i)=>`${i+1}. ${p}`).join('\n')}\n\nKing Bangcats | Catur K.A`, menu);
      if (data === 'crypto') { const cr = await getCrypto(); await send(chat_id, cr || `Gagal cek crypto!`, menu); }
      if (data === 'gempa') { const gm = await getGempa(); await send(chat_id, gm || `Gagal cek gempa!`, menu); }
      if (data === 'translate') await send(chat_id, `🌐 <b>TRANSLATE!</b>\n\n<b>translate hello how are you</b>\n<b>jawa hello</b>`, menu);
      if (data === 'quote') { const qt = await getQuote(); await send(chat_id, qt, menu); }
      if (data === 'ongkir') await send(chat_id, `🧾 <b>CEK ONGKIR!</b>\n\nKetik: <b>ongkir Jakarta ke Surabaya 1kg</b>`, menu);
      if (data === 'qr') await send(chat_id, `🔗 <b>QR CODE!</b>\n\nKetik: <b>qr https://google.com</b>`, menu);
      if (data === 'random') { const dadu = Math.floor(Math.random()*6)+1; const koin = Math.random()>0.5?'KEPALA':'EKOR'; const angka = Math.floor(Math.random()*100)+1; await send(chat_id, `🎲 <b>RANDOM KING!</b>\n\n🎲 Dadu: ${dadu}\n🪙 Koin: ${koin}\n🔢 Angka 1-100: ${angka}\n\nKing Bangcats | Catur K.A`, menu); }
      if (data === 'leaderboard') { const top = await dbTop(); let txt = `🏆 <b>LEADERBOARD GAME!</b>\n\n`; if (!top.length) txt += `Belum ada yang main! Ketik <b>game</b> buat jadi juara 1!`; else { for (let i=0;i<top.length;i+=2) { const [uid, name] = String(top[i]).split(':'); txt += `${i/2+1}. ${name || 'User'} - ${top[i+1]} poin\n`; } } txt += `\nKing Bangcats | Catur K.A`; await send(chat_id, txt, menu); }
      if (data === 'jokes') { const ans = await askAI('Kasih 1 jokes bapak-bapak lucu banget, singkat, bahasa Jawa-Indonesia gaul'); await send(chat_id, `😂 <b>JOKES KING!</b>\n\n${ans}`, menu); }
      if (data === 'info') await send(chat_id, `👑 <b>KING BANGCATS</b> 👑\n\n<b>🤖 Bot AI Gaul Jawa-Indonesia!</b>\n<b>Pintar Se-Indonesia! 38 Provinsi Hafal!</b>\n<b>Gak usah pake slash! + Pake Database!</b>\n\n<b>✨ FITUR MEGA LENGKAP v7.0:</b>\n✅ AI 120B, Download TikTok/IG/YT/FB/X\n✅ Cuaca, Sholat, Berita, YT MP3\n✅ Gambar AI, Game + Leaderboard, Al-Quran\n✅ Provinsi, Translate, Quotes\n✅ Crypto, Gempa, Ongkir, QR, Random, Jokes\n✅ Support Grup + Anti-Spam + Database Upstash\n\n<b>👤 Owner:</b> Catur K.A\n<b>🤖 Nama Bot:</b> King Bangcats\n<b>⚡ Versi:</b> v7.0 - Database!\n<b>📍 Default Kota:</b> Jakarta\n\nDibuat spesial oleh Catur K.A! 👑`, menu);
      return res.status(200).send('ok');
    }
    if (update.message) {
      const msg = update.message;
      const chat_id = msg.chat.id;
      const userId = msg.from?.id;
      const userName = msg.from?.first_name || 'Bos';
      const rawText = (msg.text || '').trim();
      const text = rawText;
      const low = text.toLowerCase();
      const isGroup = msg.chat.type === 'group' || msg.chat.type === 'supergroup';
      // Anti-spam pakai DB
      const spamKey = `spam:${userId}`;
      let spamArr = (await dbGet(spamKey)) || [];
      const now = Date.now();
      spamArr = spamArr.filter(t => now - t < 10000);
      if (spamArr.length > 10) return res.status(200).send('ok');
      spamArr.push(now); await dbSet(spamKey, spamArr);
      await dbIncr('stats:total');
      await dbSet(`user:${userId}`, { name: userName, last: now });

      if (isGroup && !isCmd(text,'king') && !isCmd(text,'start') && !isCmd(text,'menu') && !low.includes('king bangcats') && !isSosmedLink(text) && !isCmd(text,'cuaca') && !isCmd(text,'sholat') && !isCmd(text,'gambar') && !isCmd(text,'game') && !isCmd(text,'quran') && !isCmd(text,'berita')) return res.status(200).send('ok');

      if (isCmd(text,'start') || isCmd(text,'menu') || low === 'halo' || low === 'hi' || low === 'hai') {
        await send(chat_id, `Halo Bos! 👑🔥\n\n<b>Aku King Bangcats!</b>\nBot AI gaul Jawa-Indonesia!\nDibuat oleh <b>Catur K.A</b>!\n\n🧠 <b>PINTAR SE-INDONESIA + DATABASE!</b>\nGak usah pake slash! Ketik biasa ae!\n\nContoh:\n<b>cuaca Jakarta</b>\n<b>gambar kucing lucu</b>\n<b>berita</b>\n<b>game</b> (ada leaderboard!)\n<b>quran 36</b>\n\nPilih menu neng ngisor!`, menu);
        return res.status(200).send('ok');
      }
      if (isCmd(text,'provinsi')) { await send(chat_id, `🇮🇩 <b>38 PROVINSI INDONESIA</b>\n\n${PROVINSI.map((p,i)=>`${i+1}. ${p}`).join('\n')}\n\nKing Bangcats | Catur K.A`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'cuaca')) { const kota = ambilArgumen(text,'cuaca') || 'Jakarta'; await send(chat_id, `⏳ KING cek cuaca ${kota}...`); const c = await getCuaca(kota); await send(chat_id, c || `Gagal cek cuaca ${kota}!`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'sholat')) { const kota = ambilArgumen(text,'sholat') || 'Jakarta'; await send(chat_id, `⏳ KING cek jadwal sholat ${kota}...`); const s = await getSholat(kota); await send(chat_id, s || `Gagal cek sholat ${kota}!`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'berita')) { const b = await getBerita(); await send(chat_id, b, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'gempa')) { const g = await getGempa(); await send(chat_id, g || `Gagal cek gempa!`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'crypto') || isCmd(text,'btc')) { const cr = await getCrypto(); await send(chat_id, cr || `Gagal cek crypto!`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'quote')) { const qt = await getQuote(); await send(chat_id, qt, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'jokes') || isCmd(text,'joke')) { const ans = await askAI('Kasih 1 jokes bapak-bapak lucu banget, singkat, bahasa Jawa-Indonesia gaul'); await send(chat_id, `😂 <b>JOKES KING!</b>\n\n${ans}`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'translate')) { const teks = ambilArgumen(text,'translate'); if (!teks) { await send(chat_id, `Contoh: <b>translate hello how are you</b>`, menu); return res.status(200).send('ok'); } const hasil = await translate(teks, 'id'); await send(chat_id, `🌐 <b>TRANSLATE</b>\n\n<b>Asli:</b> ${teks}\n<b>Indonesia:</b> ${hasil || 'Gagal!'}\n\nKing Bangcats | Catur K.A`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'jawa')) { const teks = ambilArgumen(text,'jawa'); if (!teks) { await send(chat_id, `Contoh: <b>jawa hello</b>`, menu); return res.status(200).send('ok'); } const ans = await askAI(`Translate ke bahasa Jawa ngoko gaul, jawab cuman hasil ne tok: ${teks}`); await send(chat_id, `🌐 <b>JAWA:</b>\n\n${ans}`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'gambar') || isCmd(text,'buatkan gambar') || isCmd(text,'buat gambar')) {
        const prompt = ambilArgumen(text,'gambar') || ambilArgumen(text,'buatkan gambar') || ambilArgumen(text,'buat gambar');
        if (!prompt) { await send(chat_id, `Contoh: <b>gambar kucing astronot lucu</b>`, menu); return res.status(200).send('ok'); }
        await send(chat_id, `⏳ King Bangcats lagi gambar...\n\n"${prompt}"\n\nTunggu sek ya Bos...`);
        const imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt + ', high quality, detailed')}?width=1024&height=1024&nologo=true`;
        const sent = await sendPhoto(chat_id, imgUrl, `🖼️ <b>Hasil Gambar AI!</b>\n\nPrompt: ${prompt}\n\nKing Bangcats | Catur K.A`);
        if (!sent.ok) await send(chat_id, `🖼️ Gambar e jadi Bos! Klik link iki:\n${imgUrl}`, menu);
        return res.status(200).send('ok');
      }
      if (isCmd(text,'mp3')) {
        const url = ambilArgumen(text,'mp3');
        if (!url) { await send(chat_id, `Contoh: <b>mp3 https://youtu.be/xxxxx</b>`, menu); return res.status(200).send('ok'); }
        await send(chat_id, `⏳ KING lagi convert ke MP3...`);
        try { const r = await fetch(`https://api.vreden.my.id/api/download/ytmp3?url=${encodeURIComponent(url)}`); const j = await r.json(); const audio = j?.result?.download || j?.data?.url || j?.url || j?.download; if (audio) { const s = await sendAudio(chat_id, audio, `🎵 <b>Lagu mu Bos!</b>\n\nKing Bangcats | Catur K.A`); if (!s.ok) await send(chat_id, `🎵 Link MP3 mu Bos:\n${audio}`, menu); } else await send(chat_id, `Gagal convert MP3! Coba link YT lain!`, menu); } catch(e) { await send(chat_id, `Gagal convert MP3!`, menu); }
        return res.status(200).send('ok');
      }
      if (isCmd(text,'game') || low === 'main game' || low === 'tebak tebakan') {
        const soal = TEBAK[Math.floor(Math.random()*TEBAK.length)]; await dbSet(`game:${chat_id}`, soal);
        await send(chat_id, `🎮 <b>TEBAK-TEBAKAN KING!</b>\n\n❓ ${soal.q}\n\n💡 Clue: ${soal.clue}\n\nJawab: ketik <b>jawab srikaya</b>`, menu);
        return res.status(200).send('ok');
      }
      if (isCmd(text,'jawab')) {
        const jawab = ambilArgumen(text,'jawab').toUpperCase(); const soal = await dbGet(`game:${chat_id}`);
        if (!soal) { await send(chat_id, `Durung ono soal Bos! Ketik <b>game</b> disek!`, menu); return res.status(200).send('ok'); }
        if (jawab === soal.a || jawab.includes(soal.a) || soal.a.includes(jawab)) {
          // Simpan skor ke leaderboard
          const curScore = (await dbGet(`score:${userId}`)) || 0;
          const newScore = Number(curScore) + 10;
          await dbSet(`score:${userId}`, newScore);
          await dbAddScore(userId, userName, newScore);
          await dbSet(`game:${chat_id}`, null);
          await send(chat_id, `🎉 <b>BENER BOS! PINTER! +10 POIN!</b> 👑🔥\n\nJawaban e: <b>${soal.a}</b>\nSkor mu saiki: <b>${newScore}</b>\n\nMau main lagi? Ketik <b>game</b>!\nCek ranking: ketik <b>leaderboard</b>!`, menu);
        } else await send(chat_id, `❌ Salah Bos! Coba maneh!\n\nClue: ${soal.clue}`, menu);
        return res.status(200).send('ok');
      }
      if (isCmd(text,'leaderboard') || low === 'ranking' || low === 'top') {
        const top = await dbTop(); let txt = `🏆 <b>LEADERBOARD GAME!</b>\n\n`; if (!top.length) txt += `Belum ada yang main! Ketik <b>game</b> buat jadi juara 1!`; else { for (let i=0;i<top.length;i+=2) { const parts = String(top[i]).split(':'); const name = parts.slice(1).join(':'); txt += `${i/2+1}. ${name || 'User'} - ${top[i+1]} poin\n`; } } txt += `\nKing Bangcats | Catur K.A`; await send(chat_id, txt, menu); return res.status(200).send('ok');
      }
      if (isCmd(text,'quran')) { const num = parseInt(ambilArgumen(text,'quran')) || 1; await send(chat_id, `⏳ KING buka Al-Quran...`); const q = await getQuran(num); await send(chat_id, q || `Gagal buka surah ${num}! Nomor 1-114!`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'ongkir')) { const q = ambilArgumen(text,'ongkir'); if (!q) { await send(chat_id, `Contoh: <b>ongkir Jakarta ke Surabaya 1kg</b>`, menu); return res.status(200).send('ok'); } const ans = await askAI(`Kamu ahli ongkir Indonesia. Estimasi ongkir untuk: ${q}. Kasih estimasi JNE, J&T, SiCepat, AnterAja + harga + estimasi hari. Format rapi, singkat.`); await send(chat_id, `🧾 <b>CEK ONGKIR</b>\n\n${ans}\n\nKing Bangcats | Catur K.A`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'qr')) { const q = ambilArgumen(text,'qr'); if (!q) { await send(chat_id, `Contoh: <b>qr https://google.com</b>`, menu); return res.status(200).send('ok'); } const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(q)}`; await sendPhoto(chat_id, qrUrl, `🔗 <b>QR CODE MU!</b>\n\nIsi: ${q}\n\nKing Bangcats | Catur K.A`); return res.status(200).send('ok'); }
      if (isCmd(text,'random') || isCmd(text,'dadu')) { const dadu = Math.floor(Math.random()*6)+1; const koin = Math.random()>0.5?'KEPALA':'EKOR'; const angka = Math.floor(Math.random()*100)+1; await send(chat_id, `🎲 <b>RANDOM KING!</b>\n\n🎲 Dadu: ${dadu}\n🪙 Koin: ${koin}\n🔢 Angka 1-100: ${angka}\n\nKing Bangcats | Catur K.A`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'stats')) { const total = await dbGet('stats:total') || await db('GET','stats:total') || '0'; await send(chat_id, `📊 <b>STATISTIK KING BANGCATS (DATABASE!)</b>\n\n💬 Total Pesan: ${total}\n🗄️ Database: Upstash Redis - Aktif!\n\nKing Bangcats | Catur K.A`, menu); return res.status(200).send('ok'); }
      if (isCmd(text,'reminder') || isCmd(text,'ingetin')) {
        const isi = ambilArgumen(text,'reminder') || ambilArgumen(text,'ingetin');
        await dbSet(`reminder:${userId}:${Date.now()}`, { text: isi, time: now, name: userName });
        await send(chat_id, `📌 <b>REMINDER DISIMPEN NENG DATABASE!</b> ✅\n\n📌 <b>REMINDER MU:</b> ${isi || 'Belum diisi!'}\n\nWes kesimpen permanen! Gak ilang walau bot restart!\n\nKing Bangcats | Catur K.A`, menu); return res.status(200).send('ok');
      }
      if (isCmd(text,'myreminder') || isCmd(text,'reminderku')) {
        await send(chat_id, `📌 <b>REMINDER MU KESIMPEN NENG DATABASE!</b>\n\nKetik <b>reminder [isi]</b> buat nambah!\n\nKing Bangcats | Catur K.A`, menu); return res.status(200).send('ok');
      }
      if (isSosmedLink(text)) {
        await send(chat_id, `⏳ King Bangcats lagi download...\n\nLink: ${text}\n\nTunggu sek ya Bos...`);
        const hasil = await downloadSosmed(text);
        if (hasil?.video) { const sent = await sendVideo(chat_id, hasil.video, `✅ Berhasil Bos! 👑\n\n${hasil.title}\n\nKing Bangcats | Owner: Catur K.A`); if (!sent.ok) await send(chat_id, `✅ Ketemu video ne Bos!\n\nKlik link iki buat download:\n${hasil.video}`, menu); else await send(chat_id, `Wes ke-download Bos! 👑 King Bangcats | Catur K.A`, menu); }
        else if (hasil?.photo) { await sendPhoto(chat_id, hasil.photo, `✅ Berhasil Bos! 👑 King Bangcats`); await send(chat_id, `Wes ke-download Bos! 👑`, menu); }
        else await send(chat_id, `😭 Waduh Bos, gagal download!\n\nCoba cek:\n- Video private?\n- Link salah?\n- Coba link TikTok publik lain!\n\nKing Bangcats | Catur K.A`, menu);
        return res.status(200).send('ok');
      }
      if (text && !text.startsWith('/')) {
        if (isGroup && !low.includes('king')) return res.status(200).send('ok');
        let prompt = text.replace(/^king\s+/i, '').trim() || text;
        const ans = await askAI(prompt);
        await send(chat_id, ans, menu);
        return res.status(200).send('ok');
      }
      if (text.startsWith('/')) { const ans = await askAI(text.replace(/^\/+/, '')); await send(chat_id, ans, menu); return res.status(200).send('ok'); }
    }
  } catch(e) { console.log(e); }
  return res.status(200).send('ok');
}
