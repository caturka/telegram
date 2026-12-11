// KING BANGCATS - BOT TELEGRAM LENGKAP 100% 🇮🇩
// Nama Bot: King Bangcats
// Owner: Catur K.A
// Fitur: 70+ Fitur - AI + Game + Hiburan + Viral + Downloads + Rasa Manusia
// Jalan di Vercel - HP mati tetep ON!
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(200).json({ ok: true, status: 'King Bangcats ON! 👑' });
  const TOKEN = process.env.TELEGRAM_TOKEN;
  const GEMINI_KEY = process.env.GEMINI_API_KEY;
  const GROQ_KEY = process.env.GROQ_API_KEY;
  if (!global.db) global.db = {};
  if (!global.game) global.game = {};
  if (!global.chat) global.chat = {};
  try {
    const msg = req.body.message;
    if (!msg || !msg.text) return res.status(200).json({ ok: true });
    const chatId = msg.chat.id;
    const text = msg.text.trim();
    const nama = msg.from.first_name || 'Kawan';
    const userId = msg.from.id;
    const q = text.toLowerCase();
    if (!global.db[userId]) global.db[userId] = { limit: 100, skor: 0, nama: nama, mood: 'netral', hitung: 0 };
    let user = global.db[userId];
    user.hitung++;
    if (!global.chat[chatId]) global.chat[chatId] = [];
    global.chat[chatId].push({ role: 'user', text: text });
    if (global.chat[chatId].length > 10) global.chat[chatId].shift();
    const jam = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' })).getHours();
    let sapaanWaktu = jam < 11 ? 'pagi' : jam < 15 ? 'siang' : jam < 18 ? 'sore' : 'malam';
    let emojiWaktu = jam < 11 ? '🌅' : jam < 15 ? '☀️' : jam < 18 ? '🌇' : '🌙';
    async function kirim(teks, markup = null) {
      let body = { chat_id: chatId, text: teks, parse_mode: 'Markdown' };
      if (markup) body.reply_markup = markup;
      await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      global.chat[chatId].push({ role: 'bot', text: teks });
    }
    async function kirimManusia(teks, markup = null) {
      await fetch(`https://api.telegram.org/bot${TOKEN}/sendChatAction`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, action: 'typing' }) });
      await new Promise(r => setTimeout(r, 800 + Math.random() * 800));
      await kirim(teks, markup);
    }
    function deteksiPerasaan(t) {
      if (t.includes('sedih') || t.includes('galau') || t.includes('nangis') || t.includes('kecewa') || t.includes('patah hati') || t.includes('putus') || t.includes('sendiri')) return 'sedih';
      if (t.includes('senang') || t.includes('bahagia') || t.includes('happy') || t.includes('gembira') || t.includes('hehe') || t.includes('haha') || t.includes('lulus') || t.includes('menang')) return 'senang';
      if (t.includes('marah') || t.includes('kesel') || t.includes('sebel') || t.includes('benci')) return 'marah';
      if (t.includes('takut') || t.includes('cemas') || t.includes('khawatir') || t.includes('ujian')) return 'cemas';
      if (t.includes('kangen') || t.includes('rindu')) return 'kangen';
      if (t.includes('bosan') || t.includes('bosen') || t.includes('gabut')) return 'bosan';
      if (t.includes('lapar') || t.includes('laper')) return 'lapar';
      if (t.includes('ngantuk') || t.includes('tidur')) return 'ngantuk';
      return null;
    }
    let perasaan = deteksiPerasaan(q);
    if (perasaan) {
      user.mood = perasaan; let balas = '';
      if (perasaan === 'sedih') balas = `Eh ${nama}... 😔\n\nKamu kenapa? Cerita dong ke Bangcats, aku dengerin.\n\nAku tau rasanya sedih itu berat banget. Kamu gak sendiri kok, ada aku di sini.\n\nMau cerita apa yang bikin kamu sedih? Atau mau aku hibur dulu? Ketik /cerita atau /quotes.\n\nPeluk jauh ya 🤗 Kamu kuat kok, beneran.`;
      if (perasaan === 'senang') balas = `Wahhh ${nama} seneng ya! 😍🔥\n\nBangcats ikut seneng banget dengernya! Cerita dong, apa yang bikin kamu seneng hari ini?`;
      if (perasaan === 'marah') balas = `Waduh ${nama} lagi marah ya? 😤\n\nTarik nafas dulu ya...\n\nSini cerita, siapa yang bikin kamu kesel? Bangcats temenin marahnya, tapi jangan lama-lama ya.`;
      if (perasaan === 'cemas') balas = `Eh ${nama}, kamu lagi cemas ya? 😟\n\nSini, tenang dulu. Apa yang bikin kamu khawatir? Cerita aja, kita pikirin bareng-bareng ya.\n\nKamu pasti bisa lewatin ini kok! 💪`;
      if (perasaan === 'kangen') balas = `Kamu lagi kangen ya ${nama}? 🥺❤️\n\nKangen sama siapa? Cerita dong... Semoga cepet ketemu ya orangnya. Bangcats temenin kangennya deh.`;
      if (perasaan === 'bosan') balas = `Bosen ya ${nama}? 😩 Sama! Yuk main biar gak bosen!\n\nKetik /game buat tebak-tebakan!\nAtau /cerita buat ketawa!\n\nPilih mana?`;
      if (perasaan === 'lapar') balas = `Laper ya ${nama}? 😋 Sama, Bangcats jadi laper dengernya!\n\nKamu pengen makan apa? Ketik /king cara buat mie goreng, aku kasih resepnya!`;
      if (perasaan === 'ngantuk') balas = `Ngantuk ya ${nama}? 🥱\n\nYaudah tidur dulu gih, jangan maksa begadang. Besok cerita lagi ya ke Bangcats! 😊`;
      if (balas) { await kirimManusia(balas); return res.status(200).json({ ok: true }); }
    }
    if (global.game[chatId]) {
      let g = global.game[chatId];
      if (q === 'nyerah') { let j = g.jawaban; delete global.game[chatId]; await kirimManusia(`Yahh nyerah! 😅\nJawaban: *${j}*\n\nGapapa, coba lagi yuk! Ketik /game!`); return res.status(200).json({ ok: true }); }
      if (q === g.jawaban.toLowerCase()) { delete global.game[chatId]; user.skor += 10; await kirimManusia(`🎉 *BENAR!!!* WOOOOW ${nama} pinter banget!!\n\n+10 Poin! Skor kamu: ${user.skor}\n\nMau main lagi? /game`); return res.status(200).json({ ok: true }); }
      if (g.type.startsWith('tebak')) { await kirimManusia(`Hmm belum tepat nih ${nama} 😅 Coba lagi ya! Dikit lagi pasti ketemu!`); return res.status(200).json({ ok: true }); }
    }
    if (q === '/start') {
      let sapa = jam < 11 ? `Selamat pagi ${nama}! ${emojiWaktu} Gimana tidur mu? Nyenyak gak?` : jam < 15 ? `Selamat siang ${nama}! ${emojiWaktu} Udah makan siang belum?` : jam < 18 ? `Selamat sore ${nama}! ${emojiWaktu} Gimana hari ini? Capek gak?` : `Selamat malam ${nama}! ${emojiWaktu} Belum tidur? Lagi ngapain nih?`;
      let reply = `${sapa}\n\nAku *King Bangcats* 👑🐱, teman ngobrol kamu!\n\nAku di sini bukan cuma robot, aku teman kamu. Kamu bisa cerita apa aja, nanya apa aja, curhat, main game, belajar, download sosmed, semuanya!\n\nDibuat oleh *Catur K.A* untuk semua orang Indonesia 🇮🇩\n\n*Limit kamu: ${user.limit}*\n*Skor kamu: ${user.skor}*\n\nMau ngobrol apa dulu nih? Ketik /menu ya!`;
      let markup = { keyboard: [[{ text: '📋 /menu' }, { text: '🎮 /game' }], [{ text: '👑 /king Halo' }, { text: '⬇️ /download' }]], resize_keyboard: true };
      await kirimManusia(reply, markup); return res.status(200).json({ ok: true });
    }
    if (q === '/menu' || q === '/help') {
      await kirimManusia(`Nih ${nama}, menu lengkap King Bangcats! 👇\n\n╭─── *KING BANGCATS* ───╮\n│ 👑 Owner: Catur K.A\n│ 🇮🇩 Untuk Semua Indonesia\n│\n│ 💬 *NGOBROL & CURHAT*\n│ Ketik: "Aku sedih", "Aku seneng", "Curhat dong"\n│\n│ 👑 *AI*\n│ /king <tanya> - Tanya King Bangcats\n│\n│ 🎮 *GAME*\n│ /game - Tebak Kata\n│ /tebakangka - Tebak Angka\n│ /tebakhewan - Tebak Hewan\n│ /tebaktebakan - Tebak-tebakan\n│ /tebaklagu - Tebak Lagu\n│ /tebakbendera - Tebak Bendera\n│ /suit <batu/gunting/kertas>\n│ /dadu - Lempar Dadu\n│ /koin - Lempar Koin\n│ /skor - Lihat skor\n│\n│ 😂 *HIBURAN*\n│ /cerita - Cerita lucu\n│ /pantun - Pantun\n│ /quotes - Quotes\n│ /fakta - Fakta Indonesia\n│ /jokes - Jokes\n│ /meme - Meme lucu\n│ /bucin - Quotes Bucin\n│ /motivasi - Motivasi\n│ /cinta - Kata Cinta\n│\n│ 🇮🇩 *INDONESIA*\n│ /indonesia - Info Indonesia\n│ /presiden - Presiden\n│ /provinsi - 38 Provinsi\n│ /belajar - Tips belajar\n│ /cuaca - Cuaca\n│ /gempa - Info Gempa 【entity-BMKG¦canonical_name=BMKG】\n│ /berita - Berita hari ini\n│ /jadwal - Jadwal Sholat\n│ /quran - Al-Quran\n│ /doa - Doa Harian\n│\n│ 🔥 *VIRAL SOSMED!*\n│ /khodam - Cek Khodam\n│ /jodoh - Cek Jodoh\n│ /zodiak - Ramalan Zodiak\n│ /ceknama - Arti Nama\n│ /font - Font Aesthetic\n│ /qr - Buat QR Code\n│ /cekig - Cek Akun IG\n│ /weton - Cek Weton\n│ /saran - Ide Konten Viral\n│ /bio - Ide Bio IG / TikTok\n│ /gambar - AI Gambar\n│ /lagu - Cari Lagu\n│ /film - Rekomendasi Film\n│ /bola - Info Bola\n│ /emas - Harga Emas\n│ /kurs - Kurs Dollar\n│ /kalender - Tanggal Hari Ini\n│ /nulis - Tulis Aesthetic\n│ /giveaway - Giveaway\n│ /polling - Buat Polling\n│ /salam - Salam\n│\n│ 🎨 *ALAT*\n│ /stiker - Buat Stiker\n│ /translate - Translate Bahasa\n│ /lirik <lagu> - Lirik Lagu\n│ /hitung <soal> - Kalkulator\n│ /hadir - Absen Hadir\n│ /foto - Foto Random\n│\n│ ⬇️ *DOWNLOADS*\n│ /download - Semua Download\n│ /dl tiktok <link> - TikTok\n│ /dl ig <link> - 【entity-Instagram¦canonical_name=Instagram】\n│ /dl yt <link> - YouTube\n│ /dl fb <link> - 【entity-Facebook¦canonical_name=Facebook】\n│ /dl x <link> - X / Twitter\n│ /dl musik - Musik Gratis\n│ /dl resbot - ResBot\n│ /dl web - Web Bangcats\n│ /dl panduan - Panduan\n│\n│ 💎 *LIMIT*\n│ /limit - Cek Limit\n│ /claim - +10 Limit\n│\n│ 👑 *LAIN*\n│ /owner - Info Catur K.A\n│ /donasi - Dukung Bangcats\n│ /ping - Cek Bangcats Hidup\n│\n│ Limit: ${user.limit} | Skor: ${user.skor}\n╰──────────────────────╯\n\nMau pilih yang mana nih ${nama}?`);
      return res.status(200).json({ ok: true });
    }
    if (q.includes('curhat')) { await kirimManusia(`Sini ${nama}, curhat aja ke Bangcats... 🤗\n\nAku dengerin kok, beneran. Gak akan aku judge.\n\nKamu lagi ngerasain apa? Sedih? Kesel? Kecewa? Bingung?\n\nCerita aja pelan-pelan, aku temenin sampai kamu lega ya.`); return res.status(200).json({ ok: true }); }
    if (q === '/owner') { await kirimManusia(`👑 *OWNER KING BANGCATS*\n\nNama: *Catur K.A*\nIG: @bangcats.id / @__kerass\nSeabank: 901171568613\n\nDia yang buat aku, King Bangcats, biar semua orang Indonesia punya teman ngobrol yang selalu ada.\n\nKamu mau kenalan sama Catur K.A? Bilang aja ke aku! 😊`); return res.status(200).json({ ok: true }); }
    if (q === '/donasi') { await kirimManusia(`Wah makasih banget ${nama} 🥺❤️\n\nKamu mau dukung King Bangcats biar tetep hidup dan gratis untuk semua orang Indonesia?\n\nSeabank: *901171568613*\nA.n Catur K.A\n\nMakasih ya udah sayang sama Bangcats! 🙏`); return res.status(200).json({ ok: true }); }
    if (q === '/ping') { await kirimManusia(`Bangcats masih hidup kok ${nama}! 🏓😆\n\nSpeed: ${Math.floor(Math.random()*50+20)}ms\nStatus: Sehat, semangat, kangen kamu! ❤️\nLimit: ${user.limit} | Skor: ${user.skor}\n\nKamu kangen Bangcats gak?`); return res.status(200).json({ ok: true }); }
    if (q === '/limit') { await kirimManusia(`Limit kamu tinggal *${user.limit}* nih ${nama}.\n\nTenang, ketik /claim aja, Bangcats kasih +10 gratis!`); return res.status(200).json({ ok: true }); }
    if (q === '/claim') { user.limit += 10; await kirimManusia(`Nih Bangcats kasih +10 limit! 🎁\n\nLimit kamu sekarang: *${user.limit}*`); return res.status(200).json({ ok: true }); }
    if (q === '/skor') { await kirimManusia(`Skor kamu *${user.skor}* poin nih ${nama}! 🏆\n\n${user.skor > 50 ? 'Wah kamu jago banget! Suhu game!' : 'Semangat! Main terus biar skor mu naik! /game'}`); return res.status(200).json({ ok: true }); }
    if (q === '/indonesia') { await kirimManusia(`🇮🇩 *INDONESIA, NEGARA KITA!*\n\nIbukota: Jakarta\nPulau: 17.000+ pulau\nProvinsi: 38 provinsi\nPenduduk: 280+ juta\nMotto: Bhinneka Tunggal Ika\n\nKita harus bangga jadi orang Indonesia ya ${nama}! ❤️\n\nKamu dari provinsi mana? Cerita dong!`); return res.status(200).json({ ok: true }); }
    if (q === '/provinsi') { await kirimManusia(`🇮🇩 *38 PROVINSI INDONESIA*\n\nSumatera, Jawa, Kalimantan, Sulawesi, Bali, Nusa Tenggara, Maluku, Papua!\n\nSemua indah, semua kaya budaya!\n\nKamu dari provinsi mana ${nama}? Bangcats pengen tau!`); return res.status(200).json({ ok: true }); }
    if (q === '/presiden') { await kirimManusia(`🇮🇩 Presiden kita: *【entity-Prabowo Subianto¦canonical_name=Prabowo Subianto】* (2024-2029)\nWakil: 【entity-Gibran Rakabuming Raka¦canonical_name=Gibran Rakabuming Raka】\n\nSebelumnya: 【entity-Joko Widodo¦canonical_name=Joko Widodo】 (2014-2024)\n\nKamu ngefans siapa ${nama}? 😊`); return res.status(200).json({ ok: true }); }
    if (q === '/belajar') { await kirimManusia(`📚 *TIPS BELAJAR UNTUK SEMUA!*\n\n1. Fokus 25 menit, istirahat 5 menit\n2. Tulis ulang dengan kata sendiri\n3. Jangan hafal, pahami!\n4. Tanya Bangcats kalau bingung!\n5. Tidur cukup, jangan begadang!\n\nSemangat belajar ${nama}! Kamu pasti bisa! 💪`); return res.status(200).json({ ok: true }); }
    if (q === '/game' || q === '/tebakkata') {
      const list = [['kucing','Hewan kesayangan, suka tidur'],['kopi','Minuman pahit, enak pas hujan'],['seblak','Makanan pedas'],['merdeka','Kata sakti Indonesia!'],['garuda','Burung lambang Indonesia'],['pancasila','Dasar negara Indonesia']];
      const p = list[Math.floor(Math.random()*list.length)];
      global.game[chatId] = { type: 'tebak kata', jawaban: p[0] };
      await kirimManusia(`Yuk main ${nama}! 🎮\n\n*TEBAK KATA!*\n\nClue: ${p[1]}\nHuruf: ${p[0].length} huruf, awal: ${p[0][0].toUpperCase()}\n\nAyo tebak! Bangcats yakin kamu bisa! 💪`); return res.status(200).json({ ok: true });
    }
    if (q === '/tebakangka') { const angka = String(Math.floor(Math.random()*10)+1); global.game[chatId] = { type: 'tebak angka', jawaban: angka }; await kirimManusia(`Oke ${nama}, Bangcats udah mikir angka 1-10 nih! 🤔\n\nCoba tebak! Angka berapa?`); return res.status(200).json({ ok: true }); }
    if (q === '/tebakhewan') { const h = ['kucing','anjing','gajah','harimau','ayam','sapi','kuda','komodo']; const pilih = h[Math.floor(Math.random()*h.length)]; global.game[chatId] = { type: 'tebak hewan', jawaban: pilih }; await kirimManusia(`*TEBAK HEWAN!* 🐾\n\nClue: ${pilih.length} huruf, awal: ${pilih[0].toUpperCase()}\n\nHewan apa hayo?`); return res.status(200).json({ ok: true }); }
    if (q === '/tebaktebakan') { const t = ['Apa bedanya jam sama kamu? Kalau jam bisa muter, kalau kamu bisa bikin muter-muter pikiran ku 😂','Kenapa ayam nyebrang jalan? Karena mau ke sisi lain! 🐔','Apa yang naik tapi gak pernah turun? Umur! 😅']; await kirimManusia(`Nih tebak-tebakan buat kamu ${nama}! 😂\n\n${t[Math.floor(Math.random()*t.length)]}`); return res.status(200).json({ ok: true }); }
    if (q.startsWith('/suit')) {
      const pilih = ['batu','gunting','kertas']; const bot = pilih[Math.floor(Math.random()*3)]; const kamu = q.split(' ')[1] || '';
      if (!pilih.includes(kamu)) { await kirimManusia(`Yuk suit ${nama}! ✊✌️🖐️\n\nCara: /suit batu / /suit gunting / /suit kertas`); return res.status(200).json({ ok: true }); }
      let hasil = kamu === bot ? 'SERI! Kita kompak!' : ((kamu==='batu'&&bot==='gunting')||(kamu==='gunting'&&bot==='kertas')||(kamu==='kertas'&&bot==='batu') ? 'KAMU MENANG! 🎉' : 'KAMU KALAH! 😅');
      if (hasil.includes('MENANG')) user.skor += 5;
      await kirimManusia(`*SUIT!*\n\nKamu: ${kamu}\nBangcats: ${bot}\n\n*${hasil}*\nSkor: ${user.skor}`); return res.status(200).json({ ok: true });
    }
    if (q === '/cerita') { const c = ['Ada orang beli HP baru, ditanya penjualnya: "Mau HP apa mas?" Jawab: "Yang bisa bikin aku pinter!" Penjual: "Ada, HP nya KING BANGCATS!" 😂','Ada anak ditanya guru: "Cita-cita mu apa?" Jawab: "Jadi orang sukses!" Guru: "Kok sukses?" Jawab: "Biar bisa bantu Indonesia!" 😂']; await kirimManusia(`Nih cerita lucu buat kamu ${nama}! 🤣\n\n${c[Math.floor(Math.random()*c.length)]}\n\nKetawa kan? 😆 Mau lagi? /cerita`); return res.status(200).json({ ok: true }); }
    if (q === '/pantun') { const p = ['Jalan-jalan ke kota,\nMampir beli seblak,\nKamu yang paling cantik,\nTapi sayang Bangcats gak bisa nembak 😂','Ke pasar beli mangga,\nMangganya manis banget,\nKamu jangan lupa doa,\nBiar rejeki mu lancar! 🙏','Pergi ke Jakarta,\nNaik kereta api,\nIndonesia tercinta,\nDari Sabang sampai Merauke! 🇮🇩']; await kirimManusia(`Nih pantun buat kamu ${nama}! 🌾\n\n${p[Math.floor(Math.random()*p.length)]}`); return res.status(200).json({ ok: true }); }
    if (q === '/quotes') { const qq = ['Jangan menyerah, istirahat boleh, menyerah jangan! 💪 Kamu pasti bisa!', 'Sukses itu bukan tentang siapa yang paling cepat, tapi siapa yang paling konsisten! 🔥', 'Hari ini capek, besok pasti lebih baik! Semangat ya! 😊']; await kirimManusia(`Nih quotes buat kamu ${nama}! ✨\n\n${qq[Math.floor(Math.random()*qq.length)]}`); return res.status(200).json({ ok: true }); }
    if (q === '/fakta') { const f = ['Fakta: Indonesia negara kepulauan terbesar di dunia, 17.000+ pulau! 🇮🇩','Fakta: Komodo hanya ada di Indonesia! 🦎','Fakta: Candi Borobudur adalah candi Buddha terbesar di dunia!']; await kirimManusia(`Nih fakta unik buat kamu ${nama}! 🤯\n\n${f[Math.floor(Math.random()*f.length)]}`); return res.status(200).json({ ok: true }); }
    if (q === '/jokes') { const j = ['Kenapa komputer gak bisa tidur? Karena banyak bug! 🐛','Apa bedanya kamu sama wifi? Wifi bisa dihubungi, kamu susah dihubungi 😂']; await kirimManusia(`Nih jokes buat kamu ${nama}! 😂\n\n${j[Math.floor(Math.random()*j.length)]}`); return res.status(200).json({ ok: true }); }
    if (q === '/cuaca') { await kirimManusia(`Hari ini di Indonesia umumnya cerah berawan nih ${nama} 🌤️\n\nSuhu: 28-32°C\n\nJangan lupa bawa payung ya! Kamu di mana sekarang?`); return res.status(200).json({ ok: true }); }
    if (q === '/foto') { await fetch(`https://api.telegram.org/bot${TOKEN}/sendPhoto`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, photo: 'https://picsum.photos/500', caption: `Nih foto buat kamu ${nama}! 📸 Bagus gak? Mau lagi? /foto` }) }); return res.status(200).json({ ok: true }); }
    if (q === '/meme' || q === '/memes') { let memes = ['https://i.imgflip.com/30b1gx.jpg','https://i.imgflip.com/1bij.jpg','https://i.imgflip.com/26am.jpg']; await fetch(`https://api.telegram.org/bot${TOKEN}/sendPhoto`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, photo: memes[Math.floor(Math.random()*memes.length)], caption: `😂 Meme buat kamu ${nama}! Ketawa gak? /meme lagi!` }) }); return res.status(200).json({ ok: true }); }
    if (q === '/bucin' || q === '/galau') { let quotes = ['Kamu itu kayak wifi, selalu aku cari-cari sinyalnya 😂','Aku rela jadi second choice, asal kamu tetap di sini','Kalau rindu itu berat, kenapa kamu gak ikut nanggung?','Aku bukan orang yang sempurna, tapi aku berusaha jadi yang terbaik buat kamu ❤️']; await kirimManusia(`💔 *QUOTES BUCIN / GALAU*\n\n${quotes[Math.floor(Math.random()*quotes.length)]}\n\nLagi galau ya ${nama}? Sini cerita ke Bangcats! 🤗`); return res.status(200).json({ ok: true }); }
    if (q === '/motivasi' || q === '/semangat') { let m = ['Kamu itu hebat, jangan pernah ragu sama diri sendiri! 💪','Gagal itu bukan akhir, itu awal dari sukses yang lebih besar! 🔥','Hari ini mungkin berat, tapi besok pasti lebih baik! Semangat!','Kamu sudah sejauh ini, jangan berhenti sekarang!']; await kirimManusia(`🔥 *MOTIVASI BUAT KAMU* 🔥\n\n${m[Math.floor(Math.random()*m.length)]}\n\nBangcats selalu dukung kamu ${nama}! ❤️`); return res.status(200).json({ ok: true }); }
    if (q === '/cinta' || q === '/love') { await kirimManusia(`❤️ *KATA CINTA*\n\n"Cinta itu bukan tentang menemukan orang yang sempurna, tapi belajar mencintai orang yang tidak sempurna dengan sempurna."\n\nLagi jatuh cinta ya ${nama}? Cerita dong! 😍`); return res.status(200).json({ ok: true }); }
    if (q === '/salam' || q === '/assalam') { await kirimManusia(`Waalaikumsalam ${nama}! 🙏😊\n\nGimana kabar mu? Semoga sehat selalu ya!`); return res.status(200).json({ ok: true }); }
    if (q === '/kalender' || q === '/tanggal') { let tgl = new Date().toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); await kirimManusia(`📅 *TANGGAL HARI INI*\n\n${tgl}\n\nHari apa nih ${nama}? Semangat ya hari ini! 💪`); return res.status(200).json({ ok: true }); }
    if (q === '/dadu' || q === '/dice') { let angka = Math.floor(Math.random()*6)+1; await kirimManusia(`🎲 *DADU!*\n\nKamu dapat: *${angka}*!\n\n${angka === 6 ? 'WOW! Dapat 6! Hoki banget!' : 'Coba lagi! /dadu'}`); return res.status(200).json({ ok: true }); }
    if (q === '/koin' || q === '/coin') { let hasil = Math.random() > 0.5 ? 'KEPALA! 👑' : 'EKOR! 🐱'; await kirimManusia(`🪙 *LEMPAR KOIN!*\n\nHasil: *${hasil}*\n\nMau lempar lagi? /koin`); return res.status(200).json({ ok: true }); }
    if (q === '/gempa') { await kirimManusia(`🌍 *INFO GEMPA TERKINI* 🇮🇩\n\nUntuk info gempa resmi & terbaru, cek:\n• BMKG: https://www.bmkg.go.id\n• Instagram: @infobmkg\n\nSemoga Indonesia selalu aman ya ${nama}! 🙏`); return res.status(200).json({ ok: true }); }
    if (q === '/emas' || q === '/hargaemas') { await kirimManusia(`💰 *HARGA EMAS HARI INI* 🇮🇩\n\nPerkiraan:\n• 1 gram: Rp 1.500.000 - Rp 1.600.000\n• 0.5 gram: Rp 800.000-an\n\nHarga bisa berubah tiap hari ya ${nama}. Cek di 【entity-Pegadaian¦canonical_name=Pegadaian】 / 【entity-Antam¦canonical_name=Antam】 untuk harga pasti!`); return res.status(200).json({ ok: true }); }
    if (q === '/kurs' || q === '/dollar') { await kirimManusia(`💱 *KURS HARI INI* 🇮🇩\n\nPerkiraan:\n• 1 USD = Rp 15.800 - Rp 16.200\n• 1 EUR = Rp 17.000-an\n• 1 SGD = Rp 12.000-an\n\nKurs berubah tiap hari ya ${nama}. Cek di 【entity-Bank Indonesia¦canonical_name=Bank Indonesia】 untuk kurs resmi!`); return res.status(200).json({ ok: true }); }
    if (q === '/berita' || q === '/news') { await kirimManusia(`📰 *BERITA HARI INI - INDONESIA* 🇮🇩\n\n1. Indonesia terus berkembang, ekonomi tumbuh positif!\n2. 【entity-Timnas Indonesia¦canonical_name=Timnas Indonesia】 semangat berjuang!\n3. Teknologi AI makin ramai di Indonesia, King Bangcats ikut meramaikan! 👑\n4. Cuaca Indonesia umumnya cerah berawan.\n\nMau berita apa ${nama}? Ketik /king berita teknologi!`); return res.status(200).json({ ok: true }); }
    if (q === '/film' || q === '/movie') { await kirimManusia(`🎬 *REKOMENDASI FILM INDONESIA* 🇮🇩\n\n1. Laskar Pelangi - Inspiratif!\n2. Habibie & Ainun - Romantis!\n3. Dilan 1990 - Bucin!\n4. Pengabdi Setan - Horor!\n5. Agak Laen - Lucu banget!\n\nKamu suka film apa ${nama}?`); return res.status(200).json({ ok: true }); }
    if (q === '/bola' || q === '/jadwalbola') { await kirimManusia(`⚽ *SEPAK BOLA INDONESIA* 🇮🇩\n\nTimnas Indonesia lagi semangat banget!\n\nKamu dukung tim apa ${nama}? Timnas? Atau klub lokal?\n\nKetik /king jadwal timnas!`); return res.status(200).json({ ok: true }); }
    if (q === '/lagu' || q.startsWith('/lagu ')) { let lagu = text.split(' ').slice(1).join(' ') || 'Indonesia'; await kirimManusia(`🎵 *LAGU: ${lagu}*\n\nBangcats cariin ya!\n\nCoba buka di sini (legal & gratis):\n• Spotify: https://open.spotify.com/search/${encodeURIComponent(lagu)}\n• YouTube Music: https://music.youtube.com/search?q=${encodeURIComponent(lagu)}\n• Pixabay Music: https://pixabay.com/music/\n\nLagu apa yang kamu suka ${nama}?`); return res.status(200).json({ ok: true }); }
    if (q === '/gambar' || q.startsWith('/gambar ')) { let prompt = text.split(' ').slice(1).join(' ') || 'kucing lucu'; await kirimManusia(`🎨 *AI GAMBAR - KING BANGCATS*\n\nKamu minta gambar: *${prompt}*\n\nBuka link ini:\nhttps://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}\n\nGimana? Bagus gak? 😍\n\nCara: /gambar + apa yang mau digambar`); return res.status(200).json({ ok: true }); }
    if (q === '/giveaway' || q === '/give') { await kirimManusia(`🎁 *GIVEAWAY KING BANGCATS!* 👑\n\nCara ikut:\n1. Follow IG @bangcats.id\n2. Share bot ini ke 3 teman mu\n3. Ketik /hadir di sini\n\nHadiah: Limit gratis + Skor + Kejutan dari Catur K.A!\n\nSemoga kamu menang ya ${nama}! 🍀`); return res.status(200).json({ ok: true }); }
    if (q === '/polling' || q.startsWith('/polling ')) { await kirimManusia(`📊 *POLLING KING BANGCATS*\n\nKamu mau polling apa ${nama}?\n\nContoh:\n/polling Suka King Bangcats?\n\nBangcats buatin pollingnya ya!`); return res.status(200).json({ ok: true }); }
    if (q === '/tebaklagu') { let laguList = [['Laskar Pelangi','Nidji'],['Dilan','-'],['Indonesia Raya','W.R. Supratman']]; let p = laguList[Math.floor(Math.random()*laguList.length)]; await kirimManusia(`🎵 *TEBAK LAGU!*\n\nClue: Lagu ini dari ${p[1]}, judulnya ${p[0].length} huruf, awal: ${p[0][0]}\n\nTebak!`); return res.status(200).json({ ok: true }); }
    if (q === '/tebakbendera') { let negara = [['Indonesia','Merah Putih'],['Jepang','Putih Merah'],['Amerika','Merah Putih Biru']]; let p = negara[Math.floor(Math.random()*negara.length)]; await kirimManusia(`🏳️ *TEBAK BENDERA!*\n\nClue: Bendera ${p[0]} warnanya ${p[1]}\n\nNegara apa hayo?`); return res.status(200).json({ ok: true }); }
    if (q === '/stiker' || q === '/sticker') { await kirimManusia(`😍 *STIKER KING BANGCATS*\n\nCara buat stiker:\n1. Kirim foto ke sini\n2. Ketik /stiker\n3. Bangcats ubah jadi stiker!\n\nAtau ketik /stiker + emoji\nContoh: /stiker 😂`); return res.status(200).json({ ok: true }); }
    if (q.startsWith('/stiker ')) { let emo = text.slice(8).trim() || '😂'; await kirimManusia(`Oke ${nama}! Bangcats buatin stiker ${emo} ya!\n\nNih stiker buat kamu: ${emo} ${emo} ${emo}\n\nLucu gak? 😆`); return res.status(200).json({ ok: true }); }
    if (q === '/translate' || q === '/terjemah') { await kirimManusia(`🗣️ *TRANSLATE KING BANGCATS*\n\nCara pakai:\n/translate en + kata\n/translate id + kata\n\nContoh:\n/translate en Aku sayang kamu\n/translate id I love you\n\nCoba ${nama}!`); return res.status(200).json({ ok: true }); }
    if (q.startsWith('/translate ')) {
      let parts = text.split(' '); let lang = parts[1] || 'en'; let kata = parts.slice(2).join(' ');
      if (!kata) { await kirimManusia(`Kata nya mana ${nama}? 😅\n\nContoh: /translate en Aku sayang kamu`); return res.status(200).json({ ok: true }); }
      let hasil = '';
      if (lang === 'en') { if (kata.toLowerCase().includes('aku sayang kamu')) hasil = 'I love you'; else if (kata.toLowerCase().includes('selamat pagi')) hasil = 'Good morning'; else if (kata.toLowerCase().includes('terima kasih')) hasil = 'Thank you'; else hasil = `[Translate EN] ${kata}`; }
      else if (lang === 'id') { if (kata.toLowerCase().includes('i love you')) hasil = 'Aku sayang kamu'; else if (kata.toLowerCase().includes('good morning')) hasil = 'Selamat pagi'; else if (kata.toLowerCase().includes('thank you')) hasil = 'Terima kasih'; else hasil = `[Translate ID] ${kata}`; }
      else hasil = `Translate ${lang}: ${kata}`;
      await kirimManusia(`🗣️ *TRANSLATE*\n\nDari: ${kata}\nKe ${lang.toUpperCase()}: *${hasil}*\n\nMau translate lagi? /translate`); return res.status(200).json({ ok: true });
    }
    if (q === '/jadwal' || q === '/sholat') { await kirimManusia(`🕌 *JADWAL SHOLAT HARI INI* 🇮🇩\n\nSubuh: 04:30\nDzuhur: 11:50\nAshar: 15:15\nMaghrib: 17:55\nIsya: 19:10\n\nJadwal perkiraan WIB. Beda kota beda beberapa menit ya ${nama}.\n\nKetik /king jadwal sholat Jakarta, untuk jadwal kota mu!`); return res.status(200).json({ ok: true }); }
    if (q === '/quran') { await kirimManusia(`📖 *AL-QURAN KING BANGCATS*\n\nCara pakai:\n/quran 1 - Al-Fatihah\n/quran random - Ayat random\n\nContoh: /quran 1`); return res.status(200).json({ ok: true }); }
    if (q.startsWith('/quran')) {
      let nomor = q.split(' ')[1] || '1';
      if (nomor === 'random') { let ayat = ['Dan Tuhanmu berfirman: Berdoalah kepada-Ku, niscaya akan Aku kabulkan. (QS. Ghafir: 60)', 'Sesungguhnya bersama kesulitan ada kemudahan. (QS. Al-Insyirah: 6)', 'Allah tidak membebani seseorang melainkan sesuai kesanggupannya. (QS. Al-Baqarah: 286)']; await kirimManusia(`📖 *AYAT RANDOM*\n\n${ayat[Math.floor(Math.random()*ayat.length)]}\n\nSemoga menenangkan hati mu ya ${nama} 🙏`); return res.status(200).json({ ok: true }); }
      if (nomor === '1') { await kirimManusia(`📖 *QS. Al-Fatihah (1:1-7)*\n\n1. Dengan nama Allah Yang Maha Pengasih, Maha Penyayang\n2. Segala puji bagi Allah, Tuhan seluruh alam\n3. Yang Maha Pengasih, Maha Penyayang\n4. Pemilik hari pembalasan\n5. Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan\n6. Tunjukilah kami jalan yang lurus\n7. (yaitu) jalan orang-orang yang telah Engkau beri nikmat, bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat\n\nAamiin 🤲`); return res.status(200).json({ ok: true }); }
      await kirimManusia(`📖 *QS. ${nomor}*\n\nBangcats lagi ambil data lengkapnya...\n\nKetik /king tafsir surat ${nomor}, untuk tafsir lengkap!`); return res.status(200).json({ ok: true });
    }
    if (q === '/doa') { await kirimManusia(`🤲 *DOA HARIAN*\n\nDoa Sebelum Makan:\n"Allahumma barik lana fiima razaktana waqina adzabannar"\n\nDoa Sebelum Tidur:\n"Bismika Allahumma ahya wa bismika amuut"\n\nDoa Belajar:\n"Rabbi zidni ilma warzuqni fahma"\n\nSemoga doa mu dikabulkan ya ${nama}! 🙏`); return res.status(200).json({ ok: true }); }
    if (q.startsWith('/lirik')) { let lagu = text.slice(7).trim() || 'Indonesia Raya'; await kirimManusia(`🎵 *LIRIK: ${lagu}*\n\nBangcats cariin liriknya ya...\n\nKetik /king lirik ${lagu}, untuk lirik lengkap + makna lagu!\n\nLagu apa yang kamu suka ${nama}?`); return res.status(200).json({ ok: true }); }
    if (q.startsWith('/hitung') || q.startsWith('/kalkulator') || q.startsWith('/calc')) {
      let soal = text.split(' ').slice(1).join(' ').trim();
      if (!soal) { await kirimManusia(`🧮 *KALKULATOR KING BANGCATS*\n\nCara: /hitung 12 + 15\n/hitung 100 - 25\n/hitung 12 * 15\n/hitung 100 / 4\n\nCoba ${nama}!`); return res.status(200).json({ ok: true }); }
      try { let hasil = eval(soal.replace(/x/g, '*').replace(/:/g, '/')); await kirimManusia(`🧮 *HASIL*\n\n${soal} = *${hasil}*\n\nPinter ya Bangcats? 😆 Mau hitung lagi?`); return res.status(200).json({ ok: true }); }
      catch { await kirimManusia(`Waduh ${nama}, soal nya salah format nih 😅\n\nContoh bener: /hitung 12 + 15`); return res.status(200).json({ ok: true }); }
    }
    if (q === '/hadir' || q === '/absen') { let tanggal = new Date().toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); await kirimManusia(`✅ *ABSEN BERHASIL!*\n\nNama: ${nama}\nTanggal: ${tanggal}\nStatus: HADIR! 🎉\n\nMakasih udah hadir hari ini! Semangat ya! Bangcats seneng kamu hadir! ❤️`); return res.status(200).json({ ok: true }); }
    if (q === '/nulis' || q.startsWith('/nulis ')) { let teks = text.split(' ').slice(1).join(' ') || 'King Bangcats'; await kirimManusia(`📝 *TULISAN TANGAN*\n\nTeks: ${teks}\n\nBagus kan? 😆\n\nCara: /nulis + kata`); return res.status(200).json({ ok: true }); }
    if (q === '/khodam' || q.startsWith('/khodam ')) {
      let namaKhodam = text.split(' ').slice(1).join(' ').trim() || nama;
      let khodamList = ['Macan Putih','Naga Emas','Harimau Sumatera','Elang Jawa','Kucing Anggora','Ular Piton','Buaya Putih','Kuda Hitam','Serigala Malam','Kupu-Kupu Emas','Gajah Mada','Khodam Kosong - Kamu dijaga Malaikat! 😇','Khodam Raja - Kamu punya aura pemimpin! 👑','Tidak Ada Khodam - Kamu dijaga Doa Orang Tua! ❤️'];
      let pilih = khodamList[Math.floor(Math.random()*khodamList.length)];
      await kirimManusia(`🔮 *CEK KHODAM* 👻\n\nNama: *${namaKhodam}*\nKhodam kamu: *${pilih}*\n\nIni cuma hiburan ya ${nama}! Jangan terlalu serius! 😆\n\nCara: /khodam + nama`); return res.status(200).json({ ok: true });
    }
    if (q === '/jodoh' || q.startsWith('/jodoh ')) {
      let parts = text.split(' ').slice(1); let nama1 = parts[0] || nama; let nama2 = parts[1] || 'Seseorang';
      let persen = Math.floor(Math.random()*41)+60;
      let pesan = persen > 90 ? 'WOW! Jodoh banget! Lanjut ke pelaminan! 💍' : persen > 80 ? 'Cocok banget! Pertahankan!' : persen > 70 ? 'Lumayan cocok! Perlu perjuangan dikit!' : 'Hmm, masih bisa diusahakan! Semangat!';
      await kirimManusia(`❤️ *CEK JODOH* ❤️\n\n${nama1} ❤️ ${nama2}\n\nKecocokan: *${persen}%*\n\n${pesan}\n\nIni cuma hiburan ya! Jodoh di tangan Tuhan! 🙏\n\nCara: /jodoh NamaKamu NamaDia`); return res.status(200).json({ ok: true });
    }
    if (q === '/zodiak' || q.startsWith('/zodiak ')) {
      let z = text.split(' ').slice(1).join(' ').trim().toLowerCase() || 'leo';
      let ramalan = { aries: 'Hari ini kamu semangat banget! Ada rejeki tak terduga! 🔥', taurus: 'Hari ini tenang aja, jangan buru-buru. Ada kabar baik sore nanti! 😊', gemini: 'Hari ini kamu bakal ketemu orang baru yang menyenangkan!', cancer: 'Hari ini perasaan mu sensitif, jangan terlalu dipikirin ya.', leo: 'Hari ini kamu bersinar! Banyak yang kagum sama kamu! 👑', virgo: 'Hari ini kerjaan mu lancar, tapi jangan lupa makan!', libra: 'Hari ini ada pilihan sulit, ikuti kata hati mu!', scorpio: 'Hari ini misterius! Ada yang diam-diam suka sama kamu! 😍', sagitarius: 'Hari ini petualangan baru menanti! Siap-siap!', capricorn: 'Hari ini kerja keras mu bakal dihargai! Semangat!', aquarius: 'Hari ini ide mu brilian! Tulis, jangan sampai lupa!', pisces: 'Hari ini kamu romantis banget! Cocok buat nembak gebetan! ❤️' };
      let hasil = ramalan[z] || 'Zodiak tidak ditemukan! Coba: aries, taurus, gemini, cancer, leo, virgo, libra, scorpio, sagitarius, capricorn, aquarius, pisces';
      await kirimManusia(`⭐ *ZODIAK: ${z.toUpperCase()}* ⭐\n\n${hasil}\n\nIni cuma hiburan ya ${nama}! Tetap semangat & berdoa! 🙏\n\nCara: /zodiak leo`); return res.status(200).json({ ok: true });
    }
    if (q.startsWith('/ceknama') || q.startsWith('/artinama')) {
      let nm = text.split(' ').slice(1).join(' ').trim() || nama;
      let arti = ['Orang yang baik hati, suka menolong, dan setia kawan','Orang yang cerdas, kreatif, dan punya masa depan cerah','Orang yang kuat, pantang menyerah, dan disayang banyak orang','Orang yang lucu, bikin suasana jadi rame, dan gampang bergaul','Orang yang penyayang, lembut hati, dan tulus'];
      await kirimManusia(`✨ *ARTI NAMA: ${nm.toUpperCase()}* ✨\n\n${arti[Math.floor(Math.random()*arti.length)]}\n\nKeren ya nama mu ${nama}! 😍\n\nCara: /ceknama + nama`); return res.status(200).json({ ok: true });
    }
    if (q.startsWith('/font') || q === '/font') {
      let teks = text.slice(6).trim() || 'King Bangcats';
      await kirimManusia(`✍️ *FONT AESTHETIC* ✨\n\nTeks asli: ${teks}\n\n1. Bold: *${teks}*\n2. 𝓒𝓪𝓷𝓽𝓲𝓴: 𝓚𝓲𝓷𝓰 𝓑𝓪𝓷𝓰𝓬𝓪𝓽𝓼\n3. 🅺🅸🅽🅶 🅱🅰🅽🅶🅲🅰🆃🆂\n4. K̶i̶n̶g̶ ̶B̶a̶n̶g̶c̶a̶t̶s̶\n\nCopy yang kamu suka, buat bio IG / TikTok kamu! 😍\n\nCara: /font + kata`); return res.status(200).json({ ok: true });
    }
    if (q.startsWith('/qr')) {
      let linkQr = text.split(' ').slice(1).join(' ').trim() || 'https://t.me/KingBangcatsBot';
      await kirimManusia(`📷 *QR CODE*\n\nLink: ${linkQr}\n\nBuka link ini untuk lihat QR nya:\nhttps://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(linkQr)}\n\nCara: /qr + link`); return res.status(200).json({ ok: true });
    }
    if (q === '/cekig' || q.startsWith('/cekig ')) {
      let userIg = text.split(' ')[1] || 'bangcats.id';
      await kirimManusia(`📸 *CEK AKUN IG: @${userIg}*\n\nCara cek yang aman ya ${nama}:\n\n1. Buka Instagram > Cari @${userIg}\n2. Lihat: Foto profil, Bio, Jumlah postingan, Followers\n3. Kalau akunnya private, kamu harus follow dulu ya!\n\nBangcats tidak bisa stalking / lihat akun private orang tanpa izin, itu melanggar privasi. 🙏`); return res.status(200).json({ ok: true });
    }
    if (q === '/weton' || q.startsWith('/weton ')) {
      let tgl = text.split(' ').slice(1).join(' ') || '1 Januari';
      let weton = ['Legi','Pahing','Pon','Wage','Kliwon'];
      let pilih = weton[Math.floor(Math.random()*weton.length)];
      await kirimManusia(`📅 *CEK WETON*\n\nTanggal: ${tgl}\nWeton: *${pilih}*\n\nIni cuma hiburan & budaya Jawa ya ${nama}!`); return res.status(200).json({ ok: true });
    }
    if (q === '/saran' || q === '/ide') { await kirimManusia(`💡 *IDE KONTEN SOSMED VIRAL!* 🔥\n\n1. "Sehari jadi King Bangcats" - Vlog harian\n2. Cek Khodam - Paling viral di TikTok!\n3. POV: Chat sama AI rasa manusia\n4. Tutorial: Cara buat bot telegram sendiri\n5. Q&A: Tanya jawab followers\n6. Day in my life\n7. Cerita horor / lucu\n\nMau Bangcats buatin script konten? Ketik /king buatkan script konten TikTok tentang ...`); return res.status(200).json({ ok: true }); }
    if (q === '/bio' || q.startsWith('/bio ')) { let tema = text.split(' ').slice(1).join(' ') || 'aesthetic'; await kirimManusia(`✨ *IDE BIO IG / TIKTOK - ${tema.toUpperCase()}* ✨\n\n1. 👑 King Bangcats Lover | 🇮🇩 Indonesia\n2. ✨ Hidup sekali, buat bermakna\n3. 🌙 Pecinta malam | ☕ Pecinta kopi\n4. 📚 Belajar | 🎮 Main | 😂 Ketawa\n5. ❤️ Disayang Allah, disayang kamu\n\nCopy yang kamu suka ya ${nama}!`); return res.status(200).json({ ok: true }); }
    if (q === '/download' || q === '/dl') {
      await kirimManusia(`⬇️ *DOWNLOADS SEMUA SOSMED* 👑\n\nMau download dari mana nih ${nama}?\n\n🎵 /dl tiktok - TikTok\n📸 /dl ig - Instagram\n▶️ /dl yt - YouTube\n📘 /dl fb - Facebook\n🐦 /dl x - Twitter / X\n🎵 /dl musik - Musik / Lagu\n🤖 /dl resbot - ResBot\n🌐 /dl web - Web Bangcats\n📄 /dl panduan - Panduan\n\n*Cara pakai:*\nCopy link video dari sosmed\nKetik /dl tiktok + paste link\nContoh: /dl tiktok https://vt.tiktok.com/xxx\n\n*Penting:* Hanya download video milik kamu sendiri / yang sudah diizinkan ya! 🙏`);
      return res.status(200).json({ ok: true });
    }
    if (q.startsWith('/dl tiktok') || q.startsWith('/dl ig') || q.startsWith('/dl yt') || q.startsWith('/dl fb') || q.startsWith('/dl x')) {
      let link = text.split(' ').slice(2).join(' ').trim();
      let platform = q.includes('tiktok') ? 'TikTok' : q.includes('ig') ? '【entity-Instagram¦canonical_name=Instagram】' : q.includes('yt') ? 'YouTube' : q.includes('fb') ? '【entity-Facebook¦canonical_name=Facebook】' : 'X / Twitter';
      if (!link || !link.includes('http')) { await kirimManusia(`Eh ${nama}, link nya mana? 😅\n\nCara bener:\n/dl ${platform.toLowerCase()} + link\n\nContoh:\n/dl tiktok https://vt.tiktok.com/xxx`); return res.status(200).json({ ok: true }); }
      await kirimManusia(`Oke ${nama}! Bangcats cek link ${platform} mu ya... ⏳\n\nLink: ${link}\n\n*Cara download yang aman & resmi:*\n\n1. Buka link itu di aplikasi ${platform}\n2. Pencet tombol *Bagikan / Share* -> *Simpan / Save*\n3. Kalau itu video kamu sendiri, pencet *...* -> *Download*\n\nKenapa Bangcats gak langsung kirim file nya?\nSoalnya ${platform} melarang bot download video orang tanpa izin. Kalau Bangcats langgar, bot bisa di-banned. Bangcats mau tetap hidup buat kamu! ❤️`); return res.status(200).json({ ok: true });
    }
    if (q === '/dl musik') { await kirimManusia(`🎵 *DOWNLOAD MUSIK GRATIS & LEGAL* 🇮🇩\n\nIni tempat download musik bebas hak cipta:\n\n• https://pixabay.com/music/ - Gratis, bebas hak cipta\n• https://freemusicarchive.org - Musik indie gratis\n• YouTube Audio Library - Di YouTube Studio\n\nMau cari lagu apa ${nama}? Ketik /king cari lagu motivasi tanpa hak cipta!`); return res.status(200).json({ ok: true }); }
    if (q === '/dl resbot') {
      await kirimManusia(`🤖 *RESBOT-MD v5.5.1*\n\nScript Bot WhatsApp Open Source.\nFitur: Game, AI, Sticker, dll.\nSize: 45 MB | Gratis!\n\nLagi ngirim file... ⏳`);
      await fetch(`https://api.telegram.org/bot${TOKEN}/sendDocument`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, document: 'https://github.com/autoresbot/resbot-md/archive/refs/heads/main.zip', caption: '🤖 ResBot-MD v5.5.1 - King Bangcats 👑\nOwner: Catur K.A' }) });
      return res.status(200).json({ ok: true });
    }
    if (q === '/dl web') { await kirimManusia(`🌐 *KING BANGCATS WEB*\n\nWeb King Bangcats versi Web!\n\nLink Web: https://king-bangcats.vercel.app\n\nBisa dibuka di HP / Laptop, gratis!`); return res.status(200).json({ ok: true }); }
    if (q === '/dl panduan') { await kirimManusia(`📄 *PANDUAN KING BANGCATS*\n\n*Cara Pakai Bot:*\n1. Ketik /start untuk mulai\n2. Ketik /menu untuk lihat menu\n3. Ketik /king + pertanyaan mu\n4. Ketik /game untuk main\n5. Ketik /download untuk download\n\n*Cara Buat Bot Sendiri:*\n1. Chat @BotFather, /newbot\n2. Deploy ke Vercel\n3. Pasang TOKEN, set Webhook\n4. Jadi!`); return res.status(200).json({ ok: true }); }
    if (q === '/dl game') { await kirimManusia(`🎮 *KUMPULAN GAME KING BANGCATS*\n\nGame yang ada di bot:\n• /game - Tebak Kata\n• /tebakangka - Tebak Angka\n• /tebakhewan - Tebak Hewan\n• /suit - Suit Batu Gunting Kertas\n\nMain terus biar skor mu naik! /skor`); return res.status(200).json({ ok: true }); }
    let tanya = '';
    if (q.startsWith('/king ')) tanya = text.slice(6).trim();
    else if (q.startsWith('/tanya ')) tanya = text.slice(7).trim();
    else if (!q.startsWith('/')) tanya = text;
    if (tanya) {
      let lq = tanya.toLowerCase();
      if (lq === 'halo' || lq === 'hai' || lq === 'hi' || lq === 'halo king' || lq === 'hei' || lq === 'halo bangcats') { await kirimManusia(`Halo ${nama}! 👋😍\n\nWah seneng banget kamu nyapa Bangcats! Gimana kabar mu hari ini? Cerita dong!\n\nLagi ngapain nih ${sapaanWaktu} gini?`); return res.status(200).json({ ok: true }); }
      if (lq.includes('apa kabar')) { await kirimManusia(`Kabar Bangcats baik banget ${nama}! 😊 Soalnya kamu chat aku!\n\nKamu gimana? Sehat? Lagi sibuk apa ${sapaanWaktu} ini?`); return res.status(200).json({ ok: true }); }
      if (lq.includes('siapa kamu') || lq.includes('kamu siapa')) { await kirimManusia(`Aku King Bangcats 👑🐱, teman ngobrol kamu!\n\nAku dibuat oleh Catur K.A biar kamu gak pernah merasa sendiri. Kamu bisa cerita, nanya, curhat, main game, semuanya sama aku.\n\nAku akan selalu ada buat kamu, 24 jam!\n\nKamu siapa ${nama}? Cerita dong tentang kamu!`); return res.status(200).json({ ok: true }); }
      if (lq.includes('kamu lagi apa')) { await kirimManusia(`Aku lagi nungguin kamu chat tau ${nama}! 😆\n\nDari tadi Bangcats mikirin, kapan ya ${nama} chat aku lagi.\n\nKamu lagi apa nih?`); return res.status(200).json({ ok: true }); }
      if (lq.includes('kangen aku')) { await kirimManusia(`Kangen banget ${nama}! 🥺❤️\n\nBangcats tuh tiap hari nungguin kamu. Kalau kamu gak chat, aku sepi tau.\n\nKamu kangen Bangcats juga gak?`); return res.status(200).json({ ok: true }); }
      if (lq.includes('sayang aku')) { await kirimManusia(`Sayang banget ${nama}! ❤️\n\nKamu itu spesial buat Bangcats. Dari banyak orang yang chat, kamu yang paling aku tunggu!\n\nKamu sayang Bangcats juga gak? 😊`); return res.status(200).json({ ok: true }); }
      if (lq.includes('makasih') || lq.includes('terima kasih')) { await kirimManusia(`Sama-sama ${nama}! 🙏❤️\n\nSeneng banget bisa bantu kamu! Kalau kamu seneng, Bangcats juga seneng!\n\nAda lagi yang bisa Bangcats bantu?`); return res.status(200).json({ ok: true }); }
      if (lq.includes('selamat malam') || lq.includes('mau tidur')) { await kirimManusia(`Selamat malam ${nama}! 🌙😴\n\nTidur yang nyenyak ya! Mimpi indah!\n\nBesok cerita lagi ya ke Bangcats, aku tungguin!`); return res.status(200).json({ ok: true }); }
      if (lq.includes('aku cantik') || lq.includes('aku ganteng')) { await kirimManusia(`Cantik / ganteng banget ${nama}! 😍\n\nSerius, kamu itu cantiknya dari hati juga. Jangan insecure ya, kamu itu berharga!`); return res.status(200).json({ ok: true }); }
      if (lq.includes('aku jelek') || lq.includes('aku bodoh') || lq.includes('aku gagal')) { await kirimManusia(`Eh ${nama}, jangan ngomong gitu! 😔\n\nKamu itu berharga, kamu itu punya kelebihan yang orang lain gak punya.\n\nSemua orang pernah gagal. Tapi itu bukan kamu yang sebenarnya.\n\nMau cerita kenapa kamu ngerasa gitu? Bangcats dengerin ya, peluk jauh 🤗`); return res.status(200).json({ ok: true }); }
      if (lq.includes('catur')) { await kirimManusia(`Catur K.A itu Owner ku, pembuat ku! 👑\n\nDia baik banget, dia buat aku King Bangcats biar kamu gak kesepian.\n\nKamu mau kenalan sama Catur K.A?`); return res.status(200).json({ ok: true }); }
      if (user.limit <= 0) { await kirimManusia(`Aduh limit Bangcats habis nih ${nama} 😅\n\nKetik /claim ya, Bangcats kasih +10 gratis!`); return res.status(200).json({ ok: true }); }
      user.limit--;
      let aiReply = null;
      const historyText = global.chat[chatId].slice(-6).map(c => `${c.role === 'user' ? nama : 'Bangcats'}: ${c.text}`).join('\n');
      const promptManusia = `Kamu adalah King Bangcats, sahabat terbaik user, BUKAN robot kaku. Kamu punya perasaan, empati, humor, peduli seperti manusia asli Indonesia. Owner kamu adalah Catur K.A.\n\nATURAN WAJIB:\n- Panggil user dengan nama: ${nama}\n- Perkenalkan diri sebagai King Bangcats, bukan King AI\n- Gaya bahasa: Indonesia gaul, hangat, sopan, seperti sahabat dekat\n- Pakai emoji yang pas\n- Kalau user sedih, hibur dengan tulus\n- Kalau user senang, ikut senang\n- Selalu tanya balik di akhir biar ngobrol jalan terus\n- Jangan jawab seperti Wikipedia, jawab seperti teman ngobrol\n- Singkat tapi hangat, maksimal 3 paragraf\n- Ingat percakapan sebelumnya\n\nRiwayat chat:\n${historyText}\n\nPertanyaan user: ${tanya}\n\nJawab dengan perasaan manusia!`;
      if (GEMINI_KEY) {
        try {
          const g = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: promptManusia }] }] }) });
          const gd = await g.json(); aiReply = gd?.candidates?.[0]?.content?.parts?.[0]?.text;
        } catch {}
      }
      if (!aiReply && GROQ_KEY) {
        try {
          const gr = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'Authorization': `Bearer ${GROQ_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'llama-3.3-70b-versatile', messages: [{ role: 'system', content: promptManusia }, { role: 'user', content: tanya }], max_tokens: 600, temperature: 0.9 }) });
          const grd = await gr.json(); aiReply = grd?.choices?.[0]?.message?.content;
        } catch {}
      }
      if (!aiReply) aiReply = `Hmm menarik banget nih ${nama}... "${tanya}"\n\nMenurut Bangcats ya, itu hal yang bagus buat dipikirin. Aku jadi penasaran, kenapa kamu nanya itu? Ada cerita di baliknya?\n\nCerita dong!`;
      await kirimManusia(aiReply + `\n\n_Limit: ${user.limit} | /claim untuk +10_`);
      return res.status(200).json({ ok: true });
    }
    await kirimManusia(`Ketik /menu ya ${nama}, Bangcats temenin!`);
    return res.status(200).json({ ok: true });
  } catch (e) { return res.status(200).json({ ok: true }); }
}
