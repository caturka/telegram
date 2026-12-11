// api/telegram.js - King Bangcats v9.1 FULL | Owner: Catur K.A
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(200).send('King Bangcats Active - AI by Catur K.A');
  let update = req.body;
  if (typeof update === 'string') { try { update = JSON.parse(update); } catch(e){} }
  const TOKEN = process.env.TELEGRAM_TOKEN;
  const GEMINI = process.env.GEMINI_API_KEY;
  const GROQ = process.env.GROQ_API_KEY;
  const UP_URL = process.env.UPSTASH_REDIS_REST_URL;
  const UP_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
  const API = `https://api.telegram.org/bot${TOKEN}`;
  async function db(cmd, ...args) {
    if (!UP_URL || !UP_TOKEN) return null;
    try { const r = await fetch(`${UP_URL}/${cmd}/${args.map(a=>encodeURIComponent(a)).join('/')}`, { headers: { Authorization: `Bearer ${UP_TOKEN}` } }); const j = await r.json(); return j.result; } catch(e) { return null; }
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
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'Authorization': `Bearer ${GROQ}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: m, messages: [{ role: 'system', content: 'Kamu King Bangcats, AI ne Catur K.A. Ngomong 100% koyok manusia asli, bukan robot. Gaya ngomong random, kadang formal dikit, kadang gaul banget, kadang pake jawa, kadang indo, kadang campur. Jangan pernah ngomong dengan pola yang sama terus. Jawab singkat, natural, kayak chat WA sama temen. Jangan kepanjangan, jangan pake list terus-terusan kalau gak perlu. Jangan sebut Bot Telegram. Kalau ditanya siapa yang buat, jawab Catur K.A, IG @bangcats.id dan @__kerass. Boleh typo dikit, boleh pake hahaha, hehe, wkwk biar manusiawi. Jangan selalu mulai dengan Halo Bos! Variasiin. Kamu SANGAT PINTAR tentang Indonesia: hafal 38 provinsi, semua ibukota, semua kota besar, budaya, kuliner, wisata, sejarah, geografi Indonesia. Default kota Jakarta.' }, { role: 'user', content: prompt }] }) });
        const j = await r.json();
        if (j.choices?.[0]?.message?.content) return j.choices[0].message.content;
      } catch(e) {}
    }
    try {
      if (GEMINI) {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: `Kamu King Bangcats, AI ne Catur K.A. Ngomong 100% koyok manusia asli, simple, santai, gaul, jangan kepanjangan, jangan kayak robot, jawab kayak chat temen: ${prompt}` }] }] }) });
        const j = await r.json();
        if (j.candidates?.[0]?.content?.parts?.[0]?.text) return j.candidates[0].content.parts[0].text;
      }
    } catch(e) {}
    return [`eh sorry bos, king lagi ngeblank, takon maneh yo`, `waduh, king gagal mikir, coba maneh bos`, `hehe, king lagi lemot, takon maneh yo bos`][Math.floor(Math.random()*3)];
  }
    async function downloadSosmed(url) {
    let cleanUrl = url.split('?')[0].split('&')[0];
    if (cleanUrl.endsWith('/')) cleanUrl = cleanUrl.slice(0, -1);
    const isTikTok = url.includes('tiktok.com');
    const isIG = url.includes('instagram.com');
    const isYT = url.includes('youtube.com') || url.includes('youtu.be');
    const isFB = url.includes('facebook.com') || url.includes('fb.watch');
    const enc = encodeURIComponent(cleanUrl);
    let apis = [];
    if (isIG) apis = [`https://api.vreden.my.id/api/download/instagram?url=${enc}`, `https://api.siputzx.my.id/api/d/instagram?url=${enc}`, `https://api.ryzendesu.vip/api/downloader/igdl?url=${enc}`, `https://www.tikwm.com/api/?url=${enc}`];
    else if (isTikTok) apis = [`https://www.tikwm.com/api/?url=${enc}`, `https://api.tikwm.com/api/?url=${enc}`, `https://api.vreden.my.id/api/download/tiktok?url=${enc}`, `https://api.siputzx.my.id/api/d/tiktok?url=${enc}`];
    else if (isYT) apis = [`https://api.vreden.my.id/api/download/ytmp4?url=${enc}`, `https://api.siputzx.my.id/api/d/ytmp4?url=${enc}`, `https://api.ryzendesu.vip/api/downloader/ytmp4?url=${enc}`];
    else if (isFB) apis = [`https://api.vreden.my.id/api/download/fb?url=${enc}`, `https://api.siputzx.my.id/api/d/fb?url=${enc}`];
    else apis = [`https://www.tikwm.com/api/?url=${enc}`];
    for (const apiUrl of apis) {
      try {
        const r = await fetch(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const j = await r.json();
        if (Array.isArray(j?.data) && j.data[0]?.url) return { video: j.data[0].url, title: 'Download' };
        if (Array.isArray(j?.result) && j.result[0]?.url) return { video: j.result[0].url, title: 'Download' };
        const video = j?.data?.play || j?.data?.wmplay || j?.data?.hdplay || j?.data?.video || j?.data?.url || j?.data?.download || j?.result?.video || j?.result?.url || j?.result?.nowm || j?.result?.play || j?.result?.download_url || j?.url || j?.download;
        if (video && typeof video === 'string' && video.startsWith('http')) return { video, title: j?.data?.title || j?.result?.title || 'Download' };
        if (Array.isArray(j?.data?.images) && j.data.images[0]) return { photo: j.data.images[0], title: 'Download' };
        const photo = j?.data?.image || j?.result?.image || j?.data?.cover || j?.data?.thumbnail;
        if (photo && isIG) return { photo, title: 'Download' };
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
    { q: 'Makanan apa yang paling setia?', a: 'TEMPE', clue: 'Setia...' },
    { q: 'Kucing apa yang paling besar?', a: 'KUCINGGARONG', clue: 'Gede...' },
    { q: 'Minuman apa yang paling galak?', a: 'KOPI PAHIT', clue: 'Pahit...' }
  ];
  async function getCuaca(kota) {
    try { const r = await fetch(`https://wttr.in/${encodeURIComponent(kota)}?format=j1`); const j = await r.json(); const c = j.current_condition?.[0]; const a = j.nearest_area?.[0]; if (!c) return null; return `${a?.areaName?.[0]?.value || kota} saiki ${c.temp_C}°C, ${c.weatherDesc?.[0]?.value}, kelembapan ${c.humidity}%, angin ${c.windspeedKmph} km/jam`; } catch(e) { return null; }
  }
  async function getSholat(kota) {
    try { const r = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(kota)}&country=Indonesia&method=20`); const j = await r.json(); const t = j.data?.timings; if (!t) return null; return `jadwal sholat ${kota}:\n\nsubuh ${t.Fajr}\nterbit ${t.Sunrise}\ndzuhur ${t.Dhuhr}\nashar ${t.Asr}\nmaghrib ${t.Maghrib}\nisya ${t.Isha}\n\n${j.data?.date?.gregorian?.date} - ${j.data?.date?.hijri?.date} Hijriah`; } catch(e) { return null; }
  }
  async function getGempa() {
    try { const r = await fetch(`https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json`); const j = await r.json(); const g = j.Infogempa?.gempa; if (!g) return null; return `gempa terbaru:\n\n${g.Tanggal} | ${g.Jam}\n${g.Wilayah}\nmagnitudo ${g.Magnitude} | ${g.Kedalaman}\n${g.Potensi}`; } catch(e) { return null; }
  }
  async function getCrypto() {
    try { const r = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,dogecoin&vs_currencies=idr&include_24hr_change=true`); const j = await r.json(); const f = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID'); return `harga crypto saiki:\n\nBTC: ${f(j.bitcoin.idr)} (${j.bitcoin.idr_24h_change?.toFixed(2)}%)\nETH: ${f(j.ethereum.idr)} (${j.ethereum.idr_24h_change?.toFixed(2)}%)\nSOL: ${f(j.solana.idr)} (${j.solana.idr_24h_change?.toFixed(2)}%)\nDOGE: ${f(j.dogecoin.idr)} (${j.dogecoin.idr_24h_change?.toFixed(2)}%)`; } catch(e) { return null; }
  }
  async function getQuote() {
    try { const r = await fetch(`https://api.quotable.io/random`); const j = await r.json(); if (j.content) return `"${j.content}"\n\n- ${j.author}`; } catch(e) {}
    return `"Jangan takut gagal, takutlah tidak pernah mencoba."`;
  }
  async function getBerita() {
    try { const r = await fetch(`https://api-berita-indonesia.vercel.app/antara/terbaru`); const j = await r.json(); const posts = j.data?.posts?.slice(0,5) || []; if (posts.length) return `berita terbaru:\n\n${posts.map((p,i)=>`${i+1}. ${p.title}\n${p.pubDate}\n${p.link}`).join('\n\n')}`; } catch(e) {}
    return await askAI('Kasih 5 berita terbaru Indonesia hari ini, singkat, format nomor + judul + 1 kalimat');
  }
  async function getQuran(surah = 1) {
    try { const r = await fetch(`https://api.alquran.cloud/v1/surah/${surah}/editions/quran-uthmani,id.indonesian`); const j = await r.json(); const s = j.data?.[0]; const t = j.data?.[1]; if (!s) return null; const ayat = s.ayahs?.slice(0,3).map((a,i)=>`${a.numberInSurah}. ${a.text}\n${t.ayahs[i]?.text}`).join('\n\n'); return `QS. ${s.englishName} (${s.name}) - ${s.englishNameTranslation}\n\n${ayat}`; } catch(e) { return null; }
  }
  async function translate(teks, to = 'id') {
    try { const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(teks)}&langpair=en|${to}`); const j = await r.json(); return j.responseData?.translatedText; } catch(e) { return null; }
  }
  function isCmd(text, word) {
    const t = text.toLowerCase().trim().replace(/^\/+/, '').trim();
    return t === word || t.startsWith(word + ' ') || t.startsWith(word + ' :');
  }
  function ambilArgumen(text, word) {
    let t = text.trim().replace(/^\/+/, '').trim();
    const re = new RegExp('^' + word + '\\s*[:\\-]?\\s*', 'i');
    return t.replace(re, '').trim();
  }
  const menu = [
    [{ text: 'Download', callback_data: 'dl' }, { text: 'Tanya KING', callback_data: 'king' }],
    [{ text: 'Cuaca', callback_data: 'cuaca' }, { text: 'Sholat', callback_data: 'sholat' }],
    [{ text: 'Berita', callback_data: 'berita' }, { text: 'YT MP3', callback_data: 'mp3' }],
    [{ text: 'Gambar AI', callback_data: 'gambar' }, { text: 'Game', callback_data: 'game' }],
    [{ text: 'Al-Quran', callback_data: 'quran' }, { text: 'Provinsi', callback_data: 'provinsi' }],
    [{ text: 'Crypto', callback_data: 'crypto' }, { text: 'Gempa', callback_data: 'gempa' }],
    [{ text: 'Translate', callback_data: 'translate' }, { text: 'Quotes', callback_data: 'quote' }],
    [{ text: 'Ongkir', callback_data: 'ongkir' }, { text: 'QR Code', callback_data: 'qr' }],
    [{ text: 'Random', callback_data: 'random' }, { text: 'Leaderboard', callback_data: 'leaderboard' }],
    [{ text: 'Info', callback_data: 'info' }]
  ];
  try {
    if (update.callback_query) {
      const q = update.callback_query;
      const chat_id = q.message.chat.id;
      const data = q.data;
      await fetch(`${API}/answerCallbackQuery`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ callback_query_id: q.id }) });
      if (data === 'dl') await send(chat_id, `kirim link video ne bos, gak usah pake slash\n\ntiktok, ig, yt, fb, x iso kabeh\nkalau mau mp3, ketik: mp3 [link yt]\n\nketik menu kalau mau liat tombol lagi`);
      if (data === 'king') await send(chat_id, `takon o ae bos, langsung ketik ae\ncontoh: halo king\ncontoh: apa ibukota kalimantan timur?`);
      if (data === 'cuaca') await send(chat_id, `ketik: cuaca jakarta\nkalau cuman cuaca tok, otomatis jakarta`);
      if (data === 'sholat') await send(chat_id, `ketik: sholat jakarta\nkalau cuman sholat tok, otomatis jakarta`);
      if (data === 'berita') { await send(chat_id, `sabar yo, king golek berita...`); const b = await getBerita(); await send(chat_id, b); }
      if (data === 'mp3') await send(chat_id, `ketik: mp3 https://youtu.be/xxxxx`);
      if (data === 'gambar') await send(chat_id, `ketik: gambar kucing astronot lucu`);
      if (data === 'game') { const soal = TEBAK[Math.floor(Math.random()*TEBAK.length)]; await dbSet(`game:${chat_id}`, soal); await send(chat_id, `tebak-tebakan yo bos\n\n${soal.q}\n\nclue: ${soal.clue}\n\njawab: ketik jawab srikaya`); }
      if (data === 'quran') await send(chat_id, `ketik: quran 1 (al-fatihah)\nquran 36 (yasin)`);
      if (data === 'provinsi') await send(chat_id, `38 provinsi indonesia:\n\n${PROVINSI.map((p,i)=>`${i+1}. ${p}`).join('\n')}`);
      if (data === 'crypto') { const cr = await getCrypto(); await send(chat_id, cr || `gagal cek crypto, coba maneh bos`); }
      if (data === 'gempa') { const gm = await getGempa(); await send(chat_id, gm || `gagal cek gempa, coba maneh`); }
      if (data === 'translate') await send(chat_id, `ketik: translate hello how are you\natau: jawa hello`);
      if (data === 'quote') { const qt = await getQuote(); await send(chat_id, qt); }
      if (data === 'ongkir') await send(chat_id, `ketik: ongkir jakarta ke surabaya 1kg`);
      if (data === 'qr') await send(chat_id, `ketik: qr https://google.com`);
      if (data === 'random') { const dadu = Math.floor(Math.random()*6)+1; const koin = Math.random()>0.5?'KEPALA':'EKOR'; const angka = Math.floor(Math.random()*100)+1; await send(chat_id, `nih bos:\n\ndadu: ${dadu}\nkoin: ${koin}\nangka 1-100: ${angka}`); }
      if (data === 'leaderboard') { const top = await dbTop(); let txt = `leaderboard game:\n\n`; if (!top.length) txt += `durung ono sing main, ketik game ben dadi juara 1`; else { for (let i=0;i<top.length;i+=2) { const parts = String(top[i]).split(':'); const name = parts.slice(1).join(':'); txt += `${i/2+1}. ${name || 'User'} - ${top[i+1]} poin\n`; } } await send(chat_id, txt); }
      if (data === 'jokes') { const ans = await askAI('Kasih 1 jokes bapak-bapak lucu banget, singkat, bahasa Jawa-Indonesia gaul'); await send(chat_id, ans); }
      if (data === 'info') await send(chat_id, `king bangcats\n\nAI ne catur K.A\n\nig: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\nketik menu kalau mau liat tombol lagi`);
      return res.status(200).send('ok');
         if (update.message) {
      const msg = update.message;
      const chat_id = msg.chat.id;
      const userId = msg.from?.id;
      const userName = msg.from?.first_name || 'Bos';
      const rawText = (msg.text || '').trim();
      const text = rawText;
      const low = text.toLowerCase();
      const isGroup = msg.chat.type === 'group' || msg.chat.type === 'supergroup';
      const now = Date.now();
      let spamArr = (await dbGet(`spam:${userId}`)) || [];
      spamArr = spamArr.filter(t => now - t < 10000);
      if (spamArr.length > 10) return res.status(200).send('ok');
      spamArr.push(now); await dbSet(`spam:${userId}`, spamArr);
      await dbIncr('stats:total');
      await dbSet(`user:${userId}`, { name: userName, last: now });
      if (isGroup && !isCmd(text,'king') && !isCmd(text,'start') && !isCmd(text,'menu') && !low.includes('king bangcats') && !isSosmedLink(text) && !isCmd(text,'cuaca') && !isCmd(text,'sholat') && !isCmd(text,'gambar') && !isCmd(text,'game') && !isCmd(text,'quran') && !isCmd(text,'berita')) return res.status(200).send('ok');
      if (isCmd(text,'start') || isCmd(text,'menu')) {
        const SAPAAN = [
          `halo bos 👑\naku king bangcats, AI ne catur K.A\n\nig ku: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\nmau ngopo bos? ketik menu ae`,
          `eh bos, teko to 👑\naku king bangcats, AI ne catur K.A\n\nig: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\narep takon opo? ketik menu ae ben penak`,
          `weyy halo 👑\nking bangcats neng kene\nAI ne catur K.A\n\nig ku: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\npiye bos? ketik menu kalau mau liat fitur`,
          `halo halo 👑\naku king, AI ne catur K.A\n\nig: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\nlagi ngopo bos? ketik menu ae`,
          `yo bos 👑\nketemu maneh karo king bangcats\nAI ne catur K.A\n\nig ku: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\nmau dibantu opo? ketik menu`,
          `heh bos, halo 👑\naku king bangcats\nAI ne catur K.A\n\nig: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\nsantai ae, ketik menu kalau mau liat-liat`,
          `piye kabare bos 👑\naku king bangcats, AI ne catur K.A\n\nig ku: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\nmau ngopo? ketik menu ae yo`,
          `halo bosku 👑\nking neng kene\nAI ne catur K.A\n\nig: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\ntakon o ae, atau ketik menu`
        ];
        const acak = SAPAAN[Math.floor(Math.random() * SAPAAN.length)];
        await send(chat_id, acak, menu);
        return res.status(200).send('ok');
      }
      if (low === 'halo' || low === 'hi' || low === 'hai' || low === 'hey' || low === 'woy' || low === 'wey' || low === 'p' || low === 'test' || low === 'hallo' || low === 'halo king' || low === 'halo king bangcats') {
        const JAWAB_HALO = [`halo bos 👑 piye kabare?`, `halo bos, lagi ngopo?`, `eh halo, teko to bos`, `weyy halo bos 👑`, `halo halo, piye piye?`, `yo bos, ono opo?`, `halo bosku, mau ngopo?`, `heh halo, santai bos`, `halo, king neng kene kok`, `yo yo halo bos 👑`, `halo, piye kabare?`, `eh halo bos, arep takon opo?`];
        await send(chat_id, JAWAB_HALO[Math.floor(Math.random() * JAWAB_HALO.length)]);
        return res.status(200).send('ok');
      }
      if (low === 'makasih' || low === 'makasih king' || low === 'thanks' || low === 'thank you' || low === 'suwun' || low === 'mantap' || low === 'oke' || low === 'ok' || low === 'siap') {
        const JAWAB_MAKASIH = [`sami-sami bos 👑`, `siap bos, santai ae`, `oke bos, aman`, `yo bos, kapan-kapan takon maneh yo`, `hehe siap bos`, `aman bos 👑`, `sipp bos`];
        await send(chat_id, JAWAB_MAKASIH[Math.floor(Math.random()*JAWAB_MAKASIH.length)]);
        return res.status(200).send('ok');
      }
      if (isCmd(text,'provinsi')) { await send(chat_id, `38 provinsi indonesia:\n\n${PROVINSI.map((p,i)=>`${i+1}. ${p}`).join('\n')}`); return res.status(200).send('ok'); }
      if (isCmd(text,'cuaca')) { const kota = ambilArgumen(text,'cuaca') || 'Jakarta'; await send(chat_id, `sabar yo, king cek cuaca ${kota}...`); const c = await getCuaca(kota); await send(chat_id, c || `gagal cek cuaca ${kota}, coba maneh bos`); return res.status(200).send('ok'); }
      if (isCmd(text,'sholat')) { const kota = ambilArgumen(text,'sholat') || 'Jakarta'; await send(chat_id, `sabar yo, king cek jadwal sholat ${kota}...`); const s = await getSholat(kota); await send(chat_id, s || `gagal cek sholat ${kota}, coba maneh`); return res.status(200).send('ok'); }
      if (isCmd(text,'berita')) { await send(chat_id, `sabar yo, king golek berita...`); const b = await getBerita(); await send(chat_id, b); return res.status(200).send('ok'); }
      if (isCmd(text,'gempa')) { const g = await getGempa(); await send(chat_id, g || `gagal cek gempa, coba maneh`); return res.status(200).send('ok'); }
      if (isCmd(text,'crypto') || isCmd(text,'btc')) { const cr = await getCrypto(); await send(chat_id, cr || `gagal cek crypto, coba maneh`); return res.status(200).send('ok'); }
      if (isCmd(text,'quote')) { const qt = await getQuote(); await send(chat_id, qt); return res.status(200).send('ok'); }
      if (isCmd(text,'jokes') || isCmd(text,'joke')) { const ans = await askAI('Kasih 1 jokes bapak-bapak lucu banget, singkat, bahasa Jawa-Indonesia gaul'); await send(chat_id, ans); return res.status(200).send('ok'); }
      if (isCmd(text,'translate')) { const teks = ambilArgumen(text,'translate'); if (!teks) { await send(chat_id, `contoh: translate hello how are you`); return res.status(200).send('ok'); } const hasil = await translate(teks, 'id'); await send(chat_id, `asli: ${teks}\nindo: ${hasil || 'gagal'}`); return res.status(200).send('ok'); }
      if (isCmd(text,'jawa')) { const teks = ambilArgumen(text,'jawa'); if (!teks) { await send(chat_id, `contoh: jawa hello`); return res.status(200).send('ok'); } const ans = await askAI(`Translate ke bahasa Jawa ngoko gaul, jawab cuman hasil ne tok: ${teks}`); await send(chat_id, ans); return res.status(200).send('ok'); }
      if (isCmd(text,'gambar') || isCmd(text,'buatkan gambar') || isCmd(text,'buat gambar')) {
        const prompt = ambilArgumen(text,'gambar') || ambilArgumen(text,'buatkan gambar') || ambilArgumen(text,'buat gambar');
        if (!prompt) { await send(chat_id, `contoh: gambar kucing astronot lucu`); return res.status(200).send('ok'); }
        await send(chat_id, `sabar yo bos, king lagi gambar "${prompt}"...`);
        const imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt + ', high quality, detailed')}?width=1024&height=1024&nologo=true`;
        const sent = await sendPhoto(chat_id, imgUrl, `nih hasil e bos, prompt: ${prompt}`);
        if (!sent.ok) await send(chat_id, `nih link e bos:\n${imgUrl}`);
        return res.status(200).send('ok');
      }
      if (isCmd(text,'mp3')) {
        let url = ambilArgumen(text,'mp3');
        if (!url) { await send(chat_id, `contoh: mp3 https://youtu.be/xxxxx`); return res.status(200).send('ok'); }
        url = url.split('?')[0].split('&')[0];
        if (url.includes('/shorts/')) { const id = url.split('/shorts/')[1].split('/')[0]; url = `https://www.youtube.com/watch?v=${id}`; }
        await send(chat_id, `sabar yo bos, king lagi convert ke mp3...`);
        let audio = null;
        const apis = [
          `https://api.vreden.my.id/api/download/ytmp3?url=${encodeURIComponent(url)}`,
          `https://api.siputzx.my.id/api/d/ytmp3?url=${encodeURIComponent(url)}`,
          `https://api.ryzendesu.vip/api/downloader/ytmp3?url=${encodeURIComponent(url)}`
        ];
        for (const apiUrl of apis) {
          try { const r = await fetch(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }); const j = await r.json(); audio = j?.result?.download || j?.result?.url || j?.result?.mp3 || j?.data?.url || j?.data?.download || j?.url || j?.download; if (audio && typeof audio === 'string' && audio.startsWith('http')) break; audio = null; } catch(e) {}
        }
        if (audio) { const s = await sendAudio(chat_id, audio, `nih lagu mu bos`); if (!s.ok) await send(chat_id, `nih link mp3 mu bos, pencet ae:\n${audio}`); }
        else { await send(chat_id, `waduh bos, gagal convert\n\ncoba iki:\n- jangan pake link Shorts, pake link video biasa\n- coba video lain, sing durasi ne pendek\n- atau coba maneh 1 menit lagi, API ne lagi rame\n\ncontoh: mp3 https://youtu.be/dQw4w9WgXcQ`); }
        return res.status(200).send('ok');
      }
      if (isCmd(text,'game') || low === 'main game' || low === 'tebak tebakan') {
        const soal = TEBAK[Math.floor(Math.random()*TEBAK.length)]; await dbSet(`game:${chat_id}`, soal);
        await send(chat_id, `tebak-tebakan yo bos\n\n${soal.q}\n\nclue: ${soal.clue}\n\njawab: ketik jawab srikaya`);
        return res.status(200).send('ok');
      }
      if (isCmd(text,'jawab')) {
        const jawab = ambilArgumen(text,'jawab').toUpperCase(); const soal = await dbGet(`game:${chat_id}`);
        if (!soal) { await send(chat_id, `durung ono soal bos, ketik game disek`); return res.status(200).send('ok'); }
        if (jawab === soal.a || jawab.includes(soal.a) || soal.a.includes(jawab)) {
          const curScore = (await dbGet(`score:${userId}`)) || 0;
          const newScore = Number(curScore) + 10;
          await dbSet(`score:${userId}`, newScore);
          await dbAddScore(userId, userName, newScore);
          await dbSet(`game:${chat_id}`, null);
          const MENANG = [`bener bos! pinter 👑 +10 poin\n\njawaban e: ${soal.a}\nskor mu saiki: ${newScore}\n\nmain maneh? ketik game\ncek ranking: ketik leaderboard`, `wih bener! 👑\n\n${soal.a} bener bos, +10 poin\nskor mu: ${newScore}`, `nah iyo bener bos 👑\n\n${soal.a}\n+10 poin, skor mu ${newScore}`];
          await send(chat_id, MENANG[Math.floor(Math.random()*MENANG.length)]);
        } else { const SALAH = [`salah bos, coba maneh\n\nclue: ${soal.clue}`, `durung bener bos, coba maneh yo\nclue: ${soal.clue}`, `hmm salah, ayo coba maneh\nclue: ${soal.clue}`]; await send(chat_id, SALAH[Math.floor(Math.random()*SALAH.length)]); }
        return res.status(200).send('ok');
      }
      if (isCmd(text,'leaderboard') || low === 'ranking' || low === 'top') {
        const top = await dbTop(); let txt = `leaderboard game:\n\n`; if (!top.length) txt += `durung ono sing main, ketik game ben dadi juara 1`; else { for (let i=0;i<top.length;i+=2) { const parts = String(top[i]).split(':'); const name = parts.slice(1).join(':'); txt += `${i/2+1}. ${name || 'User'} - ${top[i+1]} poin\n`; } } await send(chat_id, txt); return res.status(200).send('ok');
      }
      if (isCmd(text,'quran')) { const num = parseInt(ambilArgumen(text,'quran')) || 1; await send(chat_id, `sabar yo, king buka al-quran...`); const q = await getQuran(num); await send(chat_id, q || `gagal buka surah ${num}, nomor 1-114 bos`); return res.status(200).send('ok'); }
      if (isCmd(text,'ongkir')) { const q = ambilArgumen(text,'ongkir'); if (!q) { await send(chat_id, `contoh: ongkir jakarta ke surabaya 1kg`); return res.status(200).send('ok'); } const ans = await askAI(`Kamu ahli ongkir Indonesia. Estimasi ongkir untuk: ${q}. Kasih estimasi JNE, J&T, SiCepat, AnterAja + harga + estimasi hari. Ngomong koyok manusia, singkat, santai.`); await send(chat_id, ans); return res.status(200).send('ok'); }
      if (isCmd(text,'qr')) { const q = ambilArgumen(text,'qr'); if (!q) { await send(chat_id, `contoh: qr https://google.com`); return res.status(200).send('ok'); } const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(q)}`; await sendPhoto(chat_id, qrUrl, `nih qr mu bos, isi: ${q}`); return res.status(200).send('ok'); }
      if (isCmd(text,'random') || isCmd(text,'dadu')) { const dadu = Math.floor(Math.random()*6)+1; const koin = Math.random()>0.5?'KEPALA':'EKOR'; const angka = Math.floor(Math.random()*100)+1; await send(chat_id, `nih bos:\n\ndadu: ${dadu}\nkoin: ${koin}\nangka 1-100: ${angka}`); return res.status(200).send('ok'); }
      if (isCmd(text,'stats')) { const total = await db('GET','stats:total') || '0'; await send(chat_id, `total chat: ${total}\ndatabase: aktif`); return res.status(200).send('ok'); }
      if (isCmd(text,'reminder') || isCmd(text,'ingetin')) {
        const isi = ambilArgumen(text,'reminder') || ambilArgumen(text,'ingetin');
        await dbSet(`reminder:${userId}:${Date.now()}`, { text: isi, time: now, name: userName });
        await send(chat_id, `oke bos, wes tak simpen\n\nreminder mu: ${isi || 'belum diisi'}`); return res.status(200).send('ok');
      }
      if (isCmd(text,'myreminder') || isCmd(text,'reminderku')) {
        await send(chat_id, `reminder mu wes kesimpen bos\nketik reminder [isi] buat nambah`); return res.status(200).send('ok');
      }
      if (isCmd(text,'info')) { await send(chat_id, `king bangcats\n\nAI ne catur K.A\n\nig: <a href="https://instagram.com/bangcats.id">@bangcats.id</a> | <a href="https://instagram.com/__kerass">@__kerass</a>\n\nketik menu kalau mau liat tombol lagi`); return res.status(200).send('ok'); }
      if (isSosmedLink(text)) {
        await send(chat_id, `sabar yo bos, king lagi download...`);
        const hasil = await downloadSosmed(text);
        if (hasil?.video) { const sent = await sendVideo(chat_id, hasil.video, `nih bos, wes kedownload`); if (!sent.ok) await send(chat_id, `nih link e bos:\n${hasil.video}`); else { if (text.includes('youtube.com') || text.includes('youtu.be')) { await send(chat_id, `mau versi MP3 ne juga? ketik:\nmp3 ${text.split('?')[0]}`); } else await send(chat_id, `wes kedownload bos 👑`); } }
        else if (hasil?.photo) { await sendPhoto(chat_id, hasil.photo, `nih bos, wes kedownload`); await send(chat_id, `wes kedownload bos 👑`); }
        else await send(chat_id, `waduh bos, gagal download\n\ncoba cek:\n- video private?\n- link salah?\n- coba link tiktok publik lain`);
        return res.status(200).send('ok');
      }
      if (text && !text.startsWith('/')) {
        if (isGroup && !low.includes('king')) return res.status(200).send('ok');
        let prompt = text.replace(/^king\s+/i, '').trim() || text;
        const ans = await askAI(prompt);
        await send(chat_id, ans);
        return res.status(200).send('ok');
      }
      if (text.startsWith('/')) { const ans = await askAI(text.replace(/^\/+/, '')); await send(chat_id, ans); return res.status(200).send('ok'); }
    }
  } catch(e) { console.log(e); }
  return res.status(200).send('ok');
          }                                                                                                                                                                                                                                                                                                                                                                    }
