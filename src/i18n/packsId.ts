import { DeckQuestion, PackId } from '../types/nooki';
import { AppLang, TRANSLATIONS } from './translations';

interface TranslatedPromptEntry {
  prompt: string;
  options?: string[];
  botSamples?: string[];
}

const PROMPT_TRANSLATIONS_ID: Record<string, TranslatedPromptEntry> = {
  // === FOOD (This or That) ===
  'Morning caffeine ritual?': {
    prompt: 'Ritual kafein pagi hari?',
    options: ['Es Kopi', 'Matcha Hangat'],
  },
  'Midnight hunger rescue?': {
    prompt: 'Penyelamat lapar tengah malam?',
    options: ['Mie Instan Pedas', 'Pastry Manis & Susu'],
  },
  'Ideal weekend brunch?': {
    prompt: 'Brunch akhir pekan ideal?',
    options: ['Telur Gurih & Roti Bakar', 'Pancake Lembut & Sirup'],
  },
  'Movie night snack?': {
    prompt: 'Camilan nonton film malam?',
    options: ['Popcorn Asin Mentega', 'Nachos Renyah & Keju'],
  },
  'Soup broth preference?': {
    prompt: 'Selera kuah sup?',
    options: ['Kental & Creamy', 'Bening & Segar'],
  },
  'Dessert mood after dinner?': {
    prompt: 'Mood dessert setelah makan malam?',
    options: ['Brownies Cokelat Hangat', 'Es Krim Gelato Buah'],
  },
  'How do you eat fries?': {
    prompt: 'Cara makan kentang goreng?',
    options: ['Dicocol Saus', 'Polos & Renyah'],
  },
  'Pizza crust choice?': {
    prompt: 'Pilihan pinggiran pizza?',
    options: ['Tipis & Renyah', 'Tebal & Penuh Keju'],
  },
  'Bubble tea order?': {
    prompt: 'Pesanan boba favorit?',
    options: ['Milk Tea Gula Aren Klasik', 'Teh Buah Segar'],
  },
  'Trying a new restaurant?': {
    prompt: 'Saat coba restoran baru?',
    options: ['Pesan Menu Andalan', 'Pilih Menu Aman Favorit'],
  },

  // === FOOD (Same Brain) ===
  'Ultimate Friday night takeout?': {
    prompt: 'Pesan antar terbaik Jumat malam?',
    options: ['Pizza', 'Burger', 'Sushi'],
  },
  'Best potato form of all time?': {
    prompt: 'Olahan kentang terbaik sepanjang masa?',
    options: ['Kentang Goreng Renyah', 'Mashed Potato Lembut', 'Baked Potato Isi'],
  },
  'Go-to cafe drink order?': {
    prompt: 'Minuman andalan saat ke kafe?',
    options: ['Iced Latte', 'Matcha Latte', 'Cokelat Hangat'],
  },
  'Best sweet treat after a long day?': {
    prompt: 'Camilan manis terbaik setelah hari panjang?',
    options: ['Es Krim Scoop', 'Cookies Cokelat Hangat', 'Sepotong Cheesecake'],
  },
  'Ideal egg style for breakfast?': {
    prompt: 'Olahan telur sarapan paling pas?',
    options: ['Orak-arik', 'Ceplok Mata Sapi', 'Omelet Lembut'],
  },
  'Pick one noodle dish forever:': {
    prompt: 'Pilih satu menu mie selamanya:',
    options: ['Ramen', 'Pad Thai', 'Spaghetti Carbonara'],
  },
  'Best movie theater snack?': {
    prompt: 'Camilan bioskop terbaik?',
    options: ['Popcorn Mentega', 'Nachos Keju', 'Campuran Permen Manis'],
  },
  'Favorite fruit flavor in desserts?': {
    prompt: 'Rasa buah favorit untuk dessert?',
    options: ['Stroberi', 'Mangga', 'Lemon'],
  },
  'Best dipping sauce for nuggets?': {
    prompt: 'Saus cocol terbaik buat nugget?',
    options: ['Honey Mustard', 'Saus Barbeku', 'Saus Bangkok Manis Pedas'],
  },
  'Sunday morning bakery pick?': {
    prompt: 'Pilihan roti Minggu pagi?',
    options: ['Croissant Mentega', 'Cinnamon Roll', 'Muffin Blueberry'],
  },

  // === FOOD (Most Likely) ===
  'order the exact same meal every single time at a restaurant': {
    prompt: 'selalu pesan menu yang persis sama tiap ke restoran',
  },
  'eat dessert before touching their actual dinner': {
    prompt: 'makan dessert duluan sebelum menyentuh makanan utama',
  },
  'spend 20 minutes picking a place to eat and still say "I do not mind"': {
    prompt: 'bingung 20 menit pilih tempat makan lalu bilang "terserah sih"',
  },
  'burn instant noodles even with clear instructions on the cup': {
    prompt: 'bikin mie instan gosong padahal instruksinya jelas di kemasan',
  },
  'photograph every plate before letting anyone take a bite': {
    prompt: 'foto semua makanan dulu sebelum ada yang boleh menyentuhnya',
  },
  'have a secret stash of snacks hidden in their room': {
    prompt: 'punya simpanan camilan rahasia tersembunyi di kamar',
  },
  'order iced coffee even during a freezing rainstorm': {
    prompt: 'pesan es kopi bahkan saat hujan deras dingin-dingin',
  },
  'try the weirdest item on the menu just out of curiosity': {
    prompt: 'coba menu paling aneh hanya karena penasaran',
  },
  'claim they are "not hungry" and then eat half of your fries': {
    prompt: 'bilang "nggak lapar" tapi menghabiskan setengah kentang gorengmu',
  },
  'open a neighborhood cafe just to hang out with friends': {
    prompt: 'buka kafe kecil cuma buat tempat nongkrong bareng teman',
  },

  // === FOOD (Who Said That) ===
  'What is your most controversial food opinion?': {
    prompt: 'Apa pendapat makananmu yang paling kontroversial?',
    botSamples: [
      'Nanas cocok banget di pizza dan bakal aku bela selamanya.',
      'Sereal jauh lebih enak dimakan kering langsung dari gelas.',
      'Pizza sisa yang dingin lebih enak daripada yang baru matang.',
    ],
  },
  'Describe your ultimate 2:00 AM fridge raid creation:': {
    prompt: 'Ceritakan kreasi isi kulkas andalanmu jam 2 pagi:',
    botSamples: [
      'Keju parut dimakan langsung dari bungkus sambil diterangi lampu kulkas.',
      'Mie instan pedas dikasih lembaran keju cheddar meleleh di atasnya.',
      'Selai kacang dioles di tortilla lalu digulung kayak taco.',
    ],
  },
  'What snack could you eat a family-sized bag of in one sitting?': {
    prompt: 'Camilan apa yang bisa kamu habiskan satu bungkus besar sekaligus?',
    botSamples: [
      'Keripik kentang rasa sour cream & onion tanpa berkedip.',
      'Popcorn karamel dan keju dicampur jadi satu.',
      'Pretzel asin hangat dengan saus keju.',
    ],
  },
  'If you had to eat one meal every day for a month, what is it?': {
    prompt: 'Kalau harus makan satu menu tiap hari selama sebulan, apa itu?',
    botSamples: [
      'Nasi kari chicken katsu renyah dengan ekstra nasi.',
      'Salmon poke bowl segar pakai spicy mayo.',
      'Roti panggang keju buatan rumah dan sup tomat kental.',
    ],
  },
  'What food did you hate as a kid that you secretly love now?': {
    prompt: 'Makanan apa yang dulu kamu benci waktu kecil tapi sekarang suka banget?',
    botSamples: [
      'Alpukat di hampir semua makanan.',
      'Brokoli atau sayuran panggang pakai saus manis asam.',
      'Dark chocolate dan es kopi hitam pahit.',
    ],
  },
  'What is your signature dish that you actually know how to cook?': {
    prompt: 'Apa masakan andalan yang beneran bisa kamu masak?',
    botSamples: [
      'Pasta bawang putih mentega yang selesai dalam 12 menit.',
      'Telur orak-arik lembut dengan mentega ekstra banyak.',
      'Brownies instan yang aku cuma nambahin telur dan minyak.',
    ],
  },
  'What drink order instantly fixes a bad mood?': {
    prompt: 'Minuman apa yang langsung memperbaiki mood jelekmu?',
    botSamples: [
      'Boba brown sugar milk tea dengan ekstra mutiara.',
      'Es matcha latte pakai susu oat.',
      'Smoothie mangga segar di hari yang panas.',
    ],
  },
  'What is the weirdest food combination you genuinely enjoy?': {
    prompt: 'Kombinasi makanan paling aneh apa yang beneran kamu nikmati?',
    botSamples: [
      'Mencocol kentang goreng asin ke es krim vanila.',
      'Cream cheese dan selai stroberi di roti bagel panggang.',
      'Minyak cabai ditetesin di atas es krim vanila.',
    ],
  },
  'If you opened a tiny cafe, what would be on the menu?': {
    prompt: 'Kalau kamu buka kafe mungil, apa aja yang ada di menunya?',
    botSamples: [
      'Cuma es latte, croissant hangat, dan playlist santai.',
      'Aneka matcha dan cookies lembut ukuran raksasa.',
      'Bar roti panggang malam dengan 20 topping berbeda.',
    ],
  },
  'What restaurant item do you always judge a place by?': {
    prompt: 'Menu restoran apa yang selalu jadi tolok ukur penilaianmu?',
    botSamples: [
      'Seberapa renyah kentang goreng mereka.',
      'Apakah es kopinya encer kebanyakan es batu atau pas.',
      'Adonan pinggiran pizza Margherita klasik mereka.',
    ],
  },

  // === LIFESTYLE (This or That) ===
  'Natural energy peak?': {
    prompt: 'Puncak energi alami kamu?',
    options: ['Anak Pagi', 'Begadang Malam'],
  },
  'Ideal Friday night?': {
    prompt: 'Malam Sabtu paling ideal?',
    options: ['Selimutan Nyaman di Rumah', 'Makan Malam & Nongkrong'],
  },
  'Phone notification style?': {
    prompt: 'Gaya notifikasi HP kamu?',
    options: ['Selalu Bersih Zero Inbox', '999+ Belum Dibaca'],
  },
  'Bedroom lighting vibe?': {
    prompt: 'Suasana lampu kamar tidur?',
    options: ['Lampu Tidur Hangat', 'Cahaya Matahari Terang'],
  },
  'Morning alarm strategy?': {
    prompt: 'Strategi alarm pagi hari?',
    options: ['Bangun Sekali Bunyi', 'Minimal 5 Kali Snooze'],
  },
  'Workspace aesthetic?': {
    prompt: 'Gaya meja kerja atau belajar?',
    options: ['Rapi & Minimalis', 'Berantakan tapi Kreatif'],
  },
  'Grocery shopping style?': {
    prompt: 'Gaya belanja bulanan?',
    options: ['Sesuai Daftar Belanja', 'Ikut Kata Hati Tiap Lorong'],
  },
  'Rainy Sunday afternoon?': {
    prompt: 'Minggu sore pas lagi hujan?',
    options: ['Tidur Siang di Selimut', 'Bikin Kue atau Masak Baru'],
  },
  'Shower temperature?': {
    prompt: 'Suhu air mandi favorit?',
    options: ['Hangat Beruap', 'Sejuk Dingin Segar'],
  },
  'Weekend chores?': {
    prompt: 'Urusan beres-beres akhir pekan?',
    options: ['Selesai Semua Sabtu Pagi', 'Dikerjain Minggu Malam'],
  },

  // === LIFESTYLE (Same Brain) ===
  'First thing you check when waking up?': {
    prompt: 'Hal pertama yang kamu cek pas bangun tidur?',
    options: ['Chat & Pesan Masuk', 'Jam & Cuaca', 'Timeline Media Sosial'],
  },
  'Ideal Sunday afternoon recharge?': {
    prompt: 'Cara recharge Minggu sore paling pas?',
    options: ['Tidur Siang Panjang', 'Cafe Hopping', 'Maraton Nonton di Kasur'],
  },
  'Pick a bedroom vibe:': {
    prompt: 'Pilih suasana kamar favorit:',
    options: ['Minimalis & Bersih', 'Lampu Hias & Tanaman', 'Penuh Poster & Buku'],
  },
  'How do you handle a sudden free evening?': {
    prompt: 'Kalau tiba-tiba malam ini kosong tanpa rencana?',
    options: ['Diam di Rumah Pakai Piyama', 'Chat Teman Ajak Dadakan', 'Jalan Santai Sendirian'],
  },
  'Favorite scent for a candle?': {
    prompt: 'Wangi lilin aromaterapi favorit?',
    options: ['Vanila & Roti Hangat', 'Hujan Segar & Pinus', 'Lavender & Seprai Bersih'],
  },
  'Best background noise while working?': {
    prompt: 'Suara latar terbaik pas lagi fokus kerja?',
    options: ['Musik Lo-Fi', 'Suara Hujan & Alam', 'Hening Total'],
  },
  'What is always inside your bag?': {
    prompt: 'Benda yang selalu ada di dalam tasmu?',
    options: ['Lip Balm & Hand Cream', 'Earbuds & Charger', 'Camilan Darurat'],
  },
  'Pick your ideal weekend wake-up time:': {
    prompt: 'Jam bangun akhir pekan paling ideal:',
    options: ['Sebelum 08.00 Pagi', 'Sekitar 10.00 Pagi', 'Lewat Jam 12 Siang'],
  },
  'How do you organize your phone apps?': {
    prompt: 'Cara kamu merapikan aplikasi di HP?',
    options: ['Folder Berdasarkan Warna', 'Cari Pakai Search Bar Aja', 'Satu Layar Penuh Acak'],
  },
  'Best season to dress for?': {
    prompt: 'Cuaca paling seru buat padu padan baju?',
    options: ['Musim Gugur Pakai Sweater', 'Musim Semi Sejuk', 'Musim Panas Cerah'],
  },

  // === LIFESTYLE (Most Likely) ===
  'set 12 morning alarms five minutes apart and still wake up late': {
    prompt: 'pasang 12 alarm pagi selisih lima menit tapi tetap bangun kesiangan',
  },
  'say "on my way" while still wrapped in a towel at home': {
    prompt: 'bilang "otw" padahal masih pakai handuk di rumah',
  },
  'buy a dozen houseplants and accidentally turn into a plant parent': {
    prompt: 'beli selusin tanaman hias dan mendadak jadi pecinta tanaman',
  },
  'fall asleep within 3 minutes of sitting on a comfortable couch': {
    prompt: 'ketiduran dalam 3 menit begitu duduk di sofa empuk',
  },
  'rearrange their entire bedroom furniture at 1:00 AM': {
    prompt: 'mendadak tata ulang semua perabot kamar jam 1 pagi',
  },
  'keep 75 open browser tabs on their phone without closing any': {
    prompt: 'punya 75 tab browser terbuka di HP tanpa pernah ditutup',
  },
  'leave laundry sitting in a clean basket for an entire week': {
    prompt: 'meninggalkan cucian bersih di keranjang selama seminggu penuh',
  },
  'impulse-buy cute stationery they never actually write in': {
    prompt: 'kalap beli alat tulis lucu yang akhirnya nggak pernah dipakai',
  },
  'have their phone battery permanently stuck below 10%': {
    prompt: 'baterai HP-nya hampir selalu di bawah 10%',
  },
  'become a morning person for three days and immediately quit': {
    prompt: 'niat bangun pagi selama tiga hari lalu langsung menyerah',
  },

  // === LIFESTYLE (Who Said That) ===
  'What is a tiny daily habit you refuse to give up?': {
    prompt: 'Kebiasaan kecil harian apa yang nggak bakal kamu tinggalkan?',
    botSamples: [
      'Dengerin musik sambil siap-siap setiap pagi.',
      'Merapikan kasur dulu sebelum boleh cek HP.',
      'Selalu ada minuman dingin di sebelahku saat kerja.',
    ],
  },
  'What does your ideal lazy Sunday look like?': {
    prompt: 'Seperti apa hari Minggu mager versi idealmu?',
    botSamples: [
      'Bangun siang lalu pesan makanan sambil pakai piyama.',
      'Jalan kaki ke toko roti nyaman dan baca di dekat jendela.',
      'Nonton ulang serial favorit di bawah tiga selimut.',
    ],
  },
  'What is currently sitting in your online shopping cart?': {
    prompt: 'Apa yang sekarang lagi nongkrong di keranjang belanja onlinemu?',
    botSamples: [
      'Gelas keramik lucu yang sebenernya nggak butuh-butuh amat.',
      'Baju santai oversized dan lilin wangi.',
      'Organizer kabel meja dan gadget random.',
    ],
  },
  'What is your biggest pet peeve at home?': {
    prompt: 'Apa hal paling bikin kesel di rumah?',
    botSamples: [
      'Orang yang membiarkan lampu utama terang menyala pas malam.',
      'Kaus kaki basah karena kena lantai kamar mandi.',
      'Piring kotor direndam di wastafel sampai tiga hari.',
    ],
  },
  'What is the first thing you do when you get home after a long day?': {
    prompt: 'Hal pertama yang kamu lakukan begitu sampai rumah setelah hari melelahkan?',
    botSamples: [
      'Langsung ganti celana training paling lembut.',
      'Taruh tas di lantai lalu rebahan rata di kasur.',
      'Cuci muka dan putar playlist paling menenangkan.',
    ],
  },
  'What is one thing you always lose around the house?': {
    prompt: 'Satu benda yang selalu hilang di sekitar rumah?',
    botSamples: [
      'Lip balm—punya tujuh tapi nggak pernah ketemu satu pun.',
      'HP sendiri, padahal seringnya lagi aku pegang.',
      'Kotak earbuds pas banget lagi buru-buru mau pergi.',
    ],
  },
  'What alarm tone or wake-up routine do you rely on?': {
    prompt: 'Nada alarm atau rutinitas bangun pagi apa yang kamu andalkan?',
    botSamples: [
      'Tujuh alarm berjarak masing-masing dua menit.',
      'Nada harpa lembut yang sekarang malah bikin trauma.',
      'Cahaya matahari dari jendela plus rasa panik.',
    ],
  },
  'If you had an unexpected free afternoon with zero chores, what would you do?': {
    prompt: 'Kalau sore ini tiba-tiba bebas tugas tanpa kerjaan rumah, ngapain?',
    botSamples: [
      'Tidur siang dua jam penuh tanpa rasa bersalah.',
      'Jalan-jalan lihat etalase sambil pegang minuman dingin.',
      'Mulai proyek prakarya random yang baru selesai tahun depan.',
    ],
  },
  'What is on your bedside table right now?': {
    prompt: 'Apa saja yang ada di meja sebelah kasurmu sekarang?',
    botSamples: [
      'Botol minum, charger, dan tiga buku yang baru dibaca setengah.',
      'Hand cream, lip mask, dan lampu tidur mungil.',
      'Karet rambut, struk belanja, dan gelas kosong.',
    ],
  },
  'What household chore do you secretly enjoy?': {
    prompt: 'Pekerjaan rumah apa yang diam-diam malah kamu sukai?',
    botSamples: [
      'Merapikan laci dan menempel label di wadah.',
      'Nyedot debu karena garis di karpet kelihatan memuaskan.',
      'Melipat baju hangat yang baru keluar dari pengering.',
    ],
  },

  // === PERSONALITY (This or That) ===
  'How do you make big decisions?': {
    prompt: 'Gimana caramu ambil keputusan besar?',
    options: ['Ikut Firasat & Naluri', 'Bikin Daftar Plus Minus'],
  },
  'In a group chat, you are...': {
    prompt: 'Di grup chat, kamu tipe yang...',
    options: ['Kirim Meme & Voice Note', 'Pembaca Diam yang Kasih React'],
  },
  'Battery recharge mode?': {
    prompt: 'Cara mengisi ulang baterai sosial?',
    options: ['Waktu Tenang Sendirian', 'Ngobrol Dalam Bareng Teman'],
  },
  'When plans get canceled last minute?': {
    prompt: 'Kalau rencana batal mendadak di menit akhir?',
    options: ['Diam-diam Lega', 'Beneran Kecewa'],
  },
  'Compliment reaction?': {
    prompt: 'Reaksimu saat dipuji?',
    options: ['Bilang Makasih & Terima', 'Mengelak & Salah Tingkah'],
  },
  'Storytelling style?': {
    prompt: 'Gaya kamu saat bercerita?',
    options: ['Singkat & Langsung ke Inti', 'Versi Lengkap Plus Cerita Sampingan'],
  },
  'Gift giving style?': {
    prompt: 'Gaya kamu saat kasih kado?',
    options: ['Penuh Kenangan & Tulisan Tangan', 'Praktis & Pasti Kepakai'],
  },
  'Handling stress?': {
    prompt: 'Saat lagi stres berat?',
    options: ['Langsung Cerita & Curhat', 'Diproses Tenang Sendirian Dulu'],
  },
  'Rules & instructions?': {
    prompt: 'Soal aturan dan buku panduan?',
    options: ['Baca Panduan Lengkap Dulu', 'Coba-coba Sambil Jalan'],
  },
  'First impression vibe?': {
    prompt: 'Kesan pertama waktu baru ketemu orang?',
    options: ['Hangat & Langsung Akrab', 'Mengamati Dulu Sampai Nyaman'],
  },

  // === PERSONALITY (Same Brain) ===
  'Your role in a group project?': {
    prompt: 'Peranmu di kerja kelompok biasanya?',
    options: ['Perencana & Pengatur', 'Pencetus Ide Kreatif', 'Penyelamat Menit Terakhir'],
  },
  'How do you show someone you care?': {
    prompt: 'Caramu menunjukkan perhatian ke orang lain?',
    options: ['Ingat Detail Kecilnya', 'Kirim Meme Lucu', 'Luangkan Waktu Berkualitas'],
  },
  'What motivates you most?': {
    prompt: 'Apa yang paling memotivasimu?',
    options: ['Rasa Ingin Tahu & Belajar', 'Bikin Orang Terdekat Bangga', 'Ketenangan & Kenyamanan Diri'],
  },
  'When walking into a party, you go straight to...': {
    prompt: 'Begitu masuk ke acara pesta, kamu langsung menuju...',
    options: ['Meja Makanan & Camilan', 'Teman yang Paling Akrab', 'Hewan Peliharaan Tuan Rumah'],
  },
  'Your default text reply speed?': {
    prompt: 'Kecepatan balas chat normalmu?',
    options: ['Instan Dalam Hitungan Detik', 'Dalam Beberapa Jam', '3 Hari Kerja Kemudian'],
  },
  'Pick a communication superpower:': {
    prompt: 'Pilih kekuatan super komunikasi:',
    options: ['Selalu Tahu Harus Ngomong Apa', 'Langsung Baca Suasana Hati Orang', 'Ingat Semua Nama Orang'],
  },
  'How do you celebrate good news?': {
    prompt: 'Caramu merayakan kabar baik?',
    options: ['Telepon Sahabat Terdekat', 'Traktir Diri Sendiri Makan Enak', 'Senang Tenang di Dalam Hati'],
  },
  'What makes a conversation unforgettable?': {
    prompt: 'Apa yang bikin obrolan susah dilupakan?',
    options: ['Ketawa Sampai Sakit Perut', 'Deep Talk Jam 2 Pagi', 'Debat Seru Pertanyaan Andai-Andai'],
  },
  'Your biggest green flag in a friend?': {
    prompt: 'Green flag terbesar dalam diri seorang teman?',
    options: ['Nggak Pernah Menghakimi', 'Selalu Ada Saat Dibutuhkan', 'Pendengar yang Hebat'],
  },
  'When lost in a new place, you...': {
    prompt: 'Saat tersesat di tempat baru, kamu...',
    options: ['Cek Peta dengan Tenang', 'Tanya Warga Lokal Ramah', 'Tetap Jalan Penuh Percaya Diri'],
  },

  // === PERSONALITY (Most Likely) ===
  'get lost even with Google Maps open right in front of them': {
    prompt: 'nyasar padahal Google Maps udah terbuka tepat di depan mata',
  },
  'reply to a text message in their head and forget to actually send it': {
    prompt: 'balas chat dalam hati lalu lupa beneran mengetik dan mengirimnya',
  },
  'befriend every stray cat or dog they pass on the sidewalk': {
    prompt: 'berteman dengan semua kucing atau anjing yang lewat di jalan',
  },
  'laugh at their own joke before even reaching the punchline': {
    prompt: 'ketawa duluan sama jokes sendiri sebelum sampai di bagian lucu',
  },
  'apologize to an inanimate object after bumping into it': {
    prompt: 'minta maaf ke benda mati setelah nggak sengaja menabraknya',
  },
  'accidentally adopt the entire friend group as their personal therapist': {
    prompt: 'secara tak sengaja jadi tempat curhat seluruh geng',
  },
  'start a brand-new hobby every month with full starter gear': {
    prompt: 'mulai hobi baru tiap bulan lengkap dengan peralatan profesionalnya',
  },
  'remember an embarrassing moment from 6 years ago at 2 AM': {
    prompt: 'keingat kejadian memalukan 6 tahun lalu pas jam 2 pagi',
  },
  'turn a 2-minute story into a 25-minute cinematic saga': {
    prompt: 'mengubah cerita 2 menit jadi kisah epik berdurasi 25 menit',
  },
  'give the most thoughtful, weirdly accurate birthday gifts': {
    prompt: 'kasih kado ulang tahun paling perhatian dan tepat sasaran',
  },

  // === PERSONALITY (Who Said That) ===
  'What is your most irrational fear or tiny phobia?': {
    prompt: 'Apa ketakutan kecil atau fobia paling nggak masuk akalmu?',
    botSamples: [
      'Menelpon orang langsung daripada kirim pesan teks.',
      'Jalan melewati segerombolan remaja yang lagi tertawa.',
      'Kirim voice note lalu tidak sengaja kepencet keras di tempat umum.',
    ],
  },
  'What is a compliment you still remember years later?': {
    prompt: 'Pujian apa yang masih kamu ingat bahkan bertahun-tahun kemudian?',
    botSamples: [
      'Ada yang bilang suaraku kedengaran menenangkan banget.',
      'Teman bilang nongkrong bareng aku rasanya kayak hari Minggu santai.',
      'Seseorang memuji playlist laguku pas lagi road trip.',
    ],
  },
  'How can friends tell when your social battery has hit 0%?': {
    prompt: 'Gimana teman tahu kalau baterai sosialmu udah 0%?',
    botSamples: [
      'Aku mendadak diam total dan senyum sopan sambil melamun.',
      'Mulai balas satu kata sambil cari-cari hewan peliharaan terdekat.',
      'Tiba-tiba pamit bilang besok harus bangun pagi.',
    ],
  },
  'What hill will you happily die on?': {
    prompt: 'Pendapat apa yang bakal kamu pertahankan mati-matian?',
    botSamples: [
      'Voice note di atas 45 detik itu udah cocok jadi podcast.',
      'Versi buku hampir selalu lebih bagus daripada filmnya.',
      'Pulang lebih awal adalah bentuk self-care paling bijak.',
    ],
  },
  'What is your secret superpower in a friend group?': {
    prompt: 'Apa kekuatan super rahasiamu di dalam geng pertemanan?',
    botSamples: [
      'Hafal pesanan kopi dan makanan favorit semua teman.',
      'Nemu restoran enak dalam lima menit di mana saja.',
      'Kasih saran hidup paling masuk akal pas jam 1 pagi.',
    ],
  },
  'What instantly makes you trust someone?': {
    prompt: 'Hal apa yang langsung bikin kamu percaya sama seseorang?',
    botSamples: [
      'Kalau hewan peliharaan langsung nyaman mendekat ke dia.',
      'Saat dia ingat detail kecil yang aku ceritakan berminggu-minggu lalu.',
      'Saat dia ketawa dengar plesetan garingku.',
    ],
  },
  'What is your toxic trait when making plans?': {
    prompt: 'Apa kebiasaan jelekmu saat bikin janji ketemuan?',
    botSamples: [
      'Bilang "yuk ketemu kapan-kapan!" lalu menghilang sebulan.',
      'Setuju bikin rencana pas lagi semangat, nyesel sejam sebelumnya.',
      'Riset menu restoran dari tiga hari sebelumnya.',
    ],
  },
  'What topic could you give a 20-minute TED Talk on with zero prep?': {
    prompt: 'Topik apa yang bisa kamu bahas 20 menit non-stop tanpa persiapan?',
    botSamples: [
      'Kenapa film animasi punya soundtrack terbaik sepanjang masa.',
      'Psikologi memilih kursi paling strategis di sebuah kafe.',
      'Mengurutkan peringkat semua snack di minimarket.',
    ],
  },
  'What small gesture always brightens your day?': {
    prompt: 'Perhatian kecil apa yang selalu bikin harimu cerah?',
    botSamples: [
      'Teman kirim meme sambil bilang "ini ngingetin aku ke kamu."',
      'Dapat lampu hijau pas lagi telat di jalan.',
      'Seseorang bawain aku camilan tanpa aku minta.',
    ],
  },
  'If you had a personal warning label, what would it say?': {
    prompt: 'Kalau kamu punya stiker peringatan pribadi, tulisannya apa?',
    botSamples: [
      'Awas: Butuh camilan tiap tiga jam agar tetap ramah.',
      'Peringatan: Akan overthinking kalau dibalas tiga kata doang.',
      'Harap tangani dengan hati-hati sebelum jam 9 pagi.',
    ],
  },

  // === ENTERTAINMENT (This or That) ===
  'Series watching style?': {
    prompt: 'Gaya nonton serial favorit?',
    options: ['Maraton Satu Musim Sekaligus', 'Dinikmati Satu Episode Sehari'],
  },
  'Comfort rewatch choice?': {
    prompt: 'Pilihan tontonan ulang paling nyaman?',
    options: ['Sitkom yang Sudah Hafal', 'Film Animasi Bikin Hangat'],
  },
  'Music listening habit?': {
    prompt: 'Kebiasaan dengerin musik?',
    options: ['Satu Lagu Diputar 50 Kali', 'Playlist Baru Tiap Hari'],
  },
  'Movie genre pick?': {
    prompt: 'Pilihan genre film?',
    options: ['Misteri Penuh Teka-Teki', 'Komedi Romantis Hangat'],
  },
  'Co-op video game role?': {
    prompt: 'Peran di game bareng teman?',
    options: ['Penjelajah Garis Depan', 'Tim Support & Pengumpul Item'],
  },
  'Subtitles when watching?': {
    prompt: 'Soal subtitle saat nonton?',
    options: ['Selalu Nyala', 'Mati Kecuali Bahasa Asing'],
  },
  'Concert energy?': {
    prompt: 'Energi saat datang ke konser?',
    options: ['Barisan Depan Nyanyi Keras', 'Santai Menikmati dari Tribun'],
  },
  'Book vs. Screen adaptation?': {
    prompt: 'Adaptasi buku ke layar lebar?',
    options: ['Baca Bukunya Dulu', 'Tonton Filmnya Dulu'],
  },
  'Spoiler tolerance?': {
    prompt: 'Toleransi terhadap spoiler?',
    options: ['Anti Spoiler Sama Sekali', 'Kasih Tahu Endingnya Sekarang'],
  },
  'Karaoke go-to move?': {
    prompt: 'Andalan saat pegang mic karaoke?',
    options: ['Lagu Balada Penuh Drama', 'Lagu Pop Ceria Nostalgia'],
  },

  // === ENTERTAINMENT (Same Brain) ===
  'Ultimate comfort watch on a rainy day?': {
    prompt: 'Tontonan paling pas pas hari hujan?',
    options: ['Film Animasi Studio', 'Tayangan Ulang Sitkom', 'Kompetisi Masak & Kue'],
  },
  'Best soundtrack vibe for a road trip?': {
    prompt: 'Vibe musik terbaik buat perjalanan darat?',
    options: ['Hits Nostalgia 2000-an', 'Akustik Indie Santai', 'Pop Penuh Semangat'],
  },
  'Pick a game night favorite:': {
    prompt: 'Pilih game favorit malam kumpul:',
    options: ['Game Tebak-Tebakan Seru', 'Game Kartu Penuh Kejutan', 'Game Petualangan Co-op'],
  },
  'Movie plot twist you love most?': {
    prompt: 'Plot twist film paling kamu suka?',
    options: ['Dalang Rahasia Tak Terduga', 'Misteri Lingkaran Waktu', 'Reuni Mengharukan'],
  },
  'What pulls you into a show immediately?': {
    prompt: 'Apa yang langsung bikin kamu jatuh cinta sama serial?',
    options: ['Karakter Persahabatan Hangat', 'Visual & Seni Memukau', 'Teka-teki Penuh Kejutan'],
  },
  'Ideal live event night out?': {
    prompt: 'Acara live malam paling seru?',
    options: ['Konser Akustik Intim', 'Pertunjukan Stand-Up Comedy', 'Festival Malam Terbuka'],
  },
  'Your YouTube rabbit hole at 1 AM?': {
    prompt: 'Tontonan YouTube jam 1 pagi kamu biasanya?',
    options: ['Masak Miniatur & Prakarya', 'Video Esai Kupas Misteri', 'Kompilasi Hewan Lucu'],
  },
  'Pick a fictional world to live in:': {
    prompt: 'Pilih dunia fiksi untuk ditinggali:',
    options: ['Akademi Sihir Nyaman', 'Kota Pesisir yang Damai', 'Stasiun Luar Angkasa'],
  },
  'Best era of music?': {
    prompt: 'Era musik terbaik menurutmu?',
    options: ['Klasik 90-an', 'Nostalgia 2000-an', 'Indie & Pop Modern'],
  },
  'How do you discover new favorites?': {
    prompt: 'Gimana cara kamu nemu lagu atau film favorit baru?',
    options: ['Rekomendasi Teman', 'Kebetulan Muncul di Beranda', 'Playlist Sesuai Mood'],
  },

  // === ENTERTAINMENT (Most Likely) ===
  'cry at an animated movie faster than anyone else in the room': {
    prompt: 'menangis paling cepat saat nonton film animasi dibanding yang lain',
  },
  'guess the entire movie plot twist in the first 10 minutes': {
    prompt: 'menebak semua plot twist film di 10 menit pertama',
  },
  'listen to the exact same song 80 times in a single week': {
    prompt: 'memutar satu lagu yang sama 80 kali dalam seminggu',
  },
  'fall asleep 15 minutes into a movie they insisted on picking': {
    prompt: 'ketiduran 15 menit setelah memaksa semua orang nonton film pilihannya',
  },
  'quote obscure sitcom lines in everyday serious conversations': {
    prompt: 'mengutip dialog film komedi di tengah obrolan serius sehari-hari',
  },
  'spend an hour scrolling Netflix only to rewatch an old favorite': {
    prompt: 'scroll aplikasi film sejam penuh lalu berakhir nonton ulang film lama',
  },
  'take karaoke way too seriously like it is a world tour audition': {
    prompt: 'serius banget pas karaoke serasa lagi audisi tur dunia',
  },
  'accidentally spoil a show and immediately try to backtrack': {
    prompt: 'keceplosan spoiler lalu panik berusaha meralatnya',
  },
  'create ultra-specific playlists for hyper-specific moods': {
    prompt: 'bikin playlist super spesifik untuk suasana hati yang sangat detail',
  },
  'win a reality TV survival show purely through social charm': {
    prompt: 'menang acara survival TV murni karena jago bersosialisasi',
  },

  // === ENTERTAINMENT (Who Said That) ===
  'What movie or show have you rewatched an embarrassing number of times?': {
    prompt: 'Film atau serial apa yang sudah kamu tonton ulang berkali-kali?',
    botSamples: [
      'Spirited Away—selalu menenangkan hati setiap kali ditonton.',
      'The Office diputar terus sebagai suara latar pas beres-beres.',
      'Ratatouille, karena tikus jago masak adalah karya seni.',
    ],
  },
  'What is your ultimate go-to karaoke song?': {
    prompt: 'Lagu andalan wajib saat karaokean?',
    botSamples: [
      'I Want It That Way lengkap dengan koreografi boyband.',
      'Lagu balada Disney dramatis meski nada tingginya meleset.',
      'Lagu pop nostalgia dengan volume maksimal.',
    ],
  },
  'What fictional character do you relate to a little too much?': {
    prompt: 'Karakter fiksi mana yang rasanya mirip banget sama dirimu?',
    botSamples: [
      'Karakter lelah yang selalu pegang gelas kopi ukuran raksasa.',
      'Sahabat tokoh utama yang cuma pengen pulang dan tidur siang.',
      'Totoro yang tidur nyenyak di tengah hutan.',
    ],
  },
  'What song is guaranteed to make you turn the volume all the way up?': {
    prompt: 'Lagu apa yang pasti bikin kamu membesarkan volume sampai mentok?',
    botSamples: [
      'Lagu pop hits tahun 2000-an dari zaman sekolah dulu.',
      'Musik tema film epik yang bikin jalan kaki serasa adegan film.',
      'Indie pop ceria yang terasa kayak nyetir pas matahari terbenam.',
    ],
  },
  'What is a popular movie or show you still have not watched?': {
    prompt: 'Film atau serial populer apa yang sampai sekarang belum kamu tonton?',
    botSamples: [
      'Belum pernah nonton satu episode pun Game of Thrones.',
      'Belum nonton Star Wars dan sekarang sudah sungkan mau mulai.',
      'Ketinggalan era film superhero dan cuma manggut-manggut pas dibahas.',
    ],
  },
  'What kind of YouTube or TikTok videos dominate your algorithm?': {
    prompt: 'Jenis video apa yang menguasai berandamu sekarang?',
    botSamples: [
      'Masak dapur mini dan makeover kamar estetik.',
      'Anjing golden retriever atau kucing melakukan hal normal.',
      'Video esai dua jam membahas misteri acak.',
    ],
  },
  'If you could live inside any fictional universe, where are you moving?': {
    prompt: 'Kalau bisa tinggal di dunia fiksi mana saja, kamu mau pindah ke mana?',
    botSamples: [
      'Kota tepi laut damai dari film Studio Ghibli.',
      'Sekolah sihir nyaman dengan lilin melayang dan pesta makan enak.',
      'Pulau Animal Crossing di mana bayar cicilan nggak ada tenggat waktu.',
    ],
  },
  'What movie ending made you ugly cry?': {
    prompt: 'Ending film apa yang bikin kamu nangis sesenggukan?',
    botSamples: [
      'Coco—selalu berhasil bikin nangis tiap kali nonton.',
      'Toy Story 3 pas mereka berpegangan tangan.',
      'Up, bahkan baru sepuluh menit pertama filmnya mulai.',
    ],
  },
  'What game could you beat everyone in this room at?': {
    prompt: 'Game apa yang kira-kira kamu bisa menang lawan semua di sini?',
    botSamples: [
      'Mario Kart—awas kena cangkang merahku.',
      'Kartu Uno, murni lewat strategi kejam.',
      'Kuis tebak-tebakan fakta random budaya pop.',
    ],
  },
  'What is your favorite kind of plot twist?': {
    prompt: 'Jenis plot twist favoritmu dalam cerita?',
    botSamples: [
      'Saat tokoh paling kocak ternyata adalah dalang utamanya.',
      'Plot twist hangat di mana semua orang diam-diam membantu.',
      'Pengungkapan lingkaran waktu yang bikin seluruh cerita masuk akal.',
    ],
  },

  // === TRAVEL (This or That) ===
  'Dream getaway scenery?': {
    prompt: 'Pemandangan liburan impian?',
    options: ['Kabin Pegunungan Berkabut', 'Pantai Pesisir Cerah'],
  },
  'Trip planning style?': {
    prompt: 'Gaya menyusun rencana liburan?',
    options: ['Jadwal Rapi per Jam', 'Satu Titik di Peta & Mengalir'],
  },
  'Airplane seat pick?': {
    prompt: 'Pilihan kursi di pesawat?',
    options: ['Kursi Jendela buat Pemandangan', 'Kursi Lorong biar Bebas Jalan'],
  },
  'Packing philosophy?': {
    prompt: 'Filosofi packing koper?',
    options: ['Tas Kabin Ringkas Saja', 'Koper Besar Plus 5 Baju Cadangan'],
  },
  'Airport arrival time?': {
    prompt: 'Jam kedatangan di bandara?',
    options: ['3 Jam Lebih Awal Santai', 'Mepet Sambil Lari ke Gate'],
  },
  'Souvenir preference?': {
    prompt: 'Pilihan oleh-oleh liburan?',
    options: ['Kartu Pos, Magnet & Pernak-Pernik', 'Camilan Lokal & Biji Kopi'],
  },
  'City exploration mode?': {
    prompt: 'Cara menjelajah kota baru?',
    options: ['Jalan Kaki 20.000 Langkah', 'Kereta Pemandangan & Kafe Nyaman'],
  },
  'Accommodation vibe?': {
    prompt: 'Suasana penginapan pilihan?',
    options: ['Homestay Lokal Unik', 'Hotel Resor Lengkap'],
  },
  'Vacation mornings?': {
    prompt: 'Pagi hari saat sedang liburan?',
    options: ['Berangkat Subuh Kejar Matahari', 'Bangun Siang & Sarapan Santai'],
  },
  'Camera roll after a trip?': {
    prompt: 'Isi galeri HP sepulang liburan?',
    options: ['Pemandangan & Makanan Estetik', 'Selfie Candid & Video Kocak'],
  },

  // === TRAVEL (Same Brain) ===
  'Dream 4-day getaway destination?': {
    prompt: 'Destinasi liburan singkat 4 hari impian?',
    options: ['Kuliner & Jalanan Tokyo', 'Chalet Hangat Pegunungan Swiss', 'Pantai & Kafe di Bali'],
  },
  'Best mode of scenic travel?': {
    prompt: 'Transportasi dengan pemandangan terbaik?',
    options: ['Kereta Jendela Panorama', 'Road Trip Pesisir Jendela Terbuka', 'Kapal Feri di Air Biru'],
  },
  'First stop right after hotel check-in?': {
    prompt: 'Tujuan pertama begitu selesai check-in hotel?',
    options: ['Pasar Jajanan Lokal', 'Kafe Nyaman Terdekat', 'Spot Sunset Pemandangan'],
  },
  'What is always #1 in your suitcase?': {
    prompt: 'Barang nomor 1 yang selalu masuk koper?',
    options: ['Sneakers Jalan Nyaman', 'Hoodie Hangat Oversized', 'Kamera Instan / Film'],
  },
  'Ideal travel companion pace?': {
    prompt: 'Ritme jalan bareng teman liburan paling cocok?',
    options: ['Kunjungi Semua Ikon Wisata', 'Santai di Kafe & Lihat Suasana', 'Belok Spontan Tanpa Jadwal'],
  },
  'Best souvenir to bring back for friends?': {
    prompt: 'Oleh-oleh paling disukai untuk dibawa pulang ke teman?',
    options: ['Camilan Unik Lokal', 'Gantungan Kunci & Magnet Lucu', 'Kartu Pos dengan Catatan'],
  },
  'Pick a dream stay:': {
    prompt: 'Pilih penginapan impian:',
    options: ['Rumah Pohon di Hutan', 'Vila di Atas Air', 'Loteng Kota Bersejarah'],
  },
  'Favorite part of flying?': {
    prompt: 'Bagian paling seru saat naik pesawat?',
    options: ['Lihat Awan dari Jendela', 'Jajan & Cuci Mata di Bandara', 'Mendarat di Kota Baru'],
  },
  'Evening activity on vacation?': {
    prompt: 'Kegiatan malam hari saat liburan?',
    options: ['Jajan di Pasar Malam', 'Lihat Bintang Jauh dari Kota', 'Nongkrong di Musik Lokal'],
  },
  'Weather that makes a trip magical?': {
    prompt: 'Cuaca yang bikin liburan terasa magis?',
    options: ['Cerah Berangin Sejuk', 'Kabut Tipis Syahdu', 'Hangat Cahaya Senja'],
  },

  // === TRAVEL (Most Likely) ===
  'pack 14 outfits for a casual 2-day weekend trip': {
    prompt: 'bawa 14 pasang baju padahal perginya cuma akhir pekan 2 hari',
  },
  'arrive at the airport 4 hours early just to relax at the gate': {
    prompt: 'datang ke bandara 4 jam lebih awal cuma buat santai di ruang tunggu',
  },
  'forget their phone charger or toothbrush on every single trip': {
    prompt: 'selalu kelupaan bawa charger HP atau sikat gigi tiap liburan',
  },
  'make friends with locals despite not speaking the language': {
    prompt: 'langsung akrab sama warga lokal walau nggak bisa bahasanya',
  },
  'get hopelessly lost looking for a "hidden gem" cafe': {
    prompt: 'nyasar parah gara-gara nyari kafe "hidden gem"',
  },
  'fall asleep before the airplane even finishes taxiing on the runway': {
    prompt: 'udah ketiduran duluan bahkan sebelum pesawat selesai lepas landas',
  },
  'fill an entire extra suitcase purely with snacks and souvenirs': {
    prompt: 'mengisi satu koper tambahan penuh cuma buat camilan dan oleh-oleh',
  },
  'build a color-coded spreadsheet itinerary down to the minute': {
    prompt: 'bikin jadwal spreadsheet rapi berwarna sampai hitungan menit',
  },
  'miss a turn on a road trip because they were singing too loud': {
    prompt: 'kelewatan belokan pas road trip karena keasyikan nyanyi keras',
  },
  'move to another country spontaneously after one great vacation': {
    prompt: 'pengen pindah kota atau negara spontan setelah satu liburan seru',
  },

  // === TRAVEL (Who Said That) ===
  'What is #1 on your dream travel bucket list right now?': {
    prompt: 'Apa destinasi #1 di daftar impian liburanmu sekarang?',
    botSamples: [
      'Jajan keliling tiap minimarket di Tokyo.',
      'Naik kereta pemandangan menembus Pegunungan Alpen Swiss.',
      'Melihat Aurora langsung dari kabin kaca yang hangat.',
    ],
  },
  'What is the funniest or most chaotic thing that happened to you on a trip?': {
    prompt: 'Kejadian paling kocak atau kacau apa yang pernah menimpamu saat jalan-jalan?',
    botSamples: [
      'Yakin naik kereta yang salah lalu berakhir nyampe di pantai.',
      'Nggak bawa baju hangat untuk kota yang mendadak dingin banget.',
      'Pesan makan nunjuk gambar lalu yang datang lima piring penuh.',
    ],
  },
  'What item do you ALWAYS overpack?': {
    prompt: 'Barang apa yang SELALU kamu bawa kebanyakan pas packing?',
    botSamples: [
      'Kaus kaki dan baju ganti seakan kondisi darurat terjadi dua kali sehari.',
      'Empat buku padahal cuma baca tiga halaman di perjalanan.',
      'Lima setelan baju untuk liburan dua malam doang.',
    ],
  },
  'What is your favorite part of staying in a hotel?': {
    prompt: 'Bagian paling kamu suka saat menginap di hotel?',
    botSamples: [
      'Lompat ke kasur putih bersih dan empuk begitu masuk kamar.',
      'Membawa pulang sabun atau sampo mungil hotel.',
      'Sarapan prasmanan hotel dengan selai jar mini.',
    ],
  },
  'What is your airport ritual before boarding a flight?': {
    prompt: 'Apa ritualmu di bandara sebelum naik pesawat?',
    botSamples: [
      'Beli camilan bandara dan es kopi sebelum masuk gate.',
      'Cek papan gate tiga kali untuk memastikan nggak salah pintu.',
      'Download lima film lalu ketiduran sebelum lepas landas.',
    ],
  },
  'What souvenir do you always bring back from a new city?': {
    prompt: 'Oleh-oleh apa yang selalu kamu bawa pulang dari kota baru?',
    botSamples: [
      'Magnet kulkas lucu dan camilan khas daerahnya.',
      'Kartu pos yang aku tulis buat diriku sendiri.',
      'Tas kanvas (tote bag) dari toko buku atau kafe lokal.',
    ],
  },
  'Describe your ideal vacation morning:': {
    prompt: 'Ceritakan pagi hari liburan paling ideal versimu:',
    botSamples: [
      'Bangun pelan tanpa alarm lalu cari toko roti lokal terdekat.',
      'Jalan kaki pagi pas kota masih sepi dan tenang.',
      'Ngopi santai di balkon sambil lihat pemandangan.',
    ],
  },
  'What is a travel rule you never break?': {
    prompt: 'Aturan liburan apa yang nggak pernah kamu langgar?',
    botSamples: [
      'Selalu taruh power bank dan camilan di tas yang dibawa ke kabin.',
      'Sampai bandara minimal dua jam sebelum jadwal berangkat.',
      'Nggak pernah bikin jadwal sebelum jam 10 pagi pas liburan.',
    ],
  },
  'If you could teleport anywhere for dinner tonight, where are you going?': {
    prompt: 'Kalau bisa teleportasi ke mana saja buat makan malam ini, mau ke mana?',
    botSamples: [
      'Kedai ramen mungil di gang hujan kota Kyoto.',
      'Pasta segar di tepi laut Italia.',
      'Pasar malam di Taipei dengan jajanan tanpa akhir.',
    ],
  },
  'What kind of traveler are you when Google Maps gets confused?': {
    prompt: 'Kamu tipe traveler seperti apa kalau Google Maps mendadak bingung?',
    botSamples: [
      'Berputar di tempat sambil menatap titik biru di layar.',
      'Pura-pura bilang aku memang sengaja lewat jalan memutar.',
      'Langsung melipir masuk kafe terdekat buat mengatur strategi.',
    ],
  },

  // === RANDOM LITTLE THINGS (This or That) ===
  'Superpower pick?': {
    prompt: 'Pilih kekuatan super?',
    options: ['Teleportasi ke Mana Saja', 'Hentikan Waktu Buat Tidur'],
  },
  'Pen ink color?': {
    prompt: 'Warna tinta pulpen favorit?',
    options: ['Tinta Hitam Tajam', 'Tinta Biru Klasik'],
  },
  'Weather you secretly love?': {
    prompt: 'Cuaca yang diam-diam paling kamu suka?',
    options: ['Angin Sejuk Segar', 'Senja Hangat Keemasan'],
  },
  'Socks at home?': {
    prompt: 'Pakai kaus kaki di dalam rumah?',
    options: ['Selalu Pakai Kaus Kaki Hangat', 'Bebas Nyeker Tanpa Kaus Kaki'],
  },
  'Ice cream container?': {
    prompt: 'Wadah es krim pilihan?',
    options: ['Cone Waffle Renyah', 'Cup Rapi Pakai Sendok'],
  },
  'Time travel direction?': {
    prompt: 'Kalau bisa menjelajah waktu, mau ke?',
    options: ['Masa Depan Jauh', 'Masa Lalu yang Hangat'],
  },
  'Pet companion pick?': {
    prompt: 'Pilih teman hewan peliharaan?',
    options: ['Anjing Ceria & Setia', 'Kucing Mandiri & Menggemaskan'],
  },
  'Board game night?': {
    prompt: 'Malam main board game?',
    options: ['Teka-Teki Kerja Sama Ramah', 'Adu Strategi Kompetitif'],
  },
  'Toast level?': {
    prompt: 'Tingkat kematangan roti panggang?',
    options: ['Kuning Keemasan Hangat', 'Cokelat Garing Ekstra Renyah'],
  },
  'If you found a secret door at home?': {
    prompt: 'Kalau nemu pintu rahasia di rumah?',
    options: ['Langsung Buka Sekarang Juga', 'Telepon Teman Dulu Sebelum Lihat'],
  },

  // === RANDOM LITTLE THINGS (Same Brain) ===
  'Pick a tiny everyday superpower:': {
    prompt: 'Pilih kekuatan super kecil sehari-hari:',
    options: ['Selalu Dapat Parkir Paling Depan', 'Nggak Pernah Ketumpahan Minuman', 'Langsung Tidur Nyenyak 8 Jam'],
  },
  'Best color for a cozy notebook?': {
    prompt: 'Warna paling pas buat buku catatan estetik?',
    options: ['Hijau Sage', 'Kuning Mentega', 'Biru Langit'],
  },
  'Which animal has the best life?': {
    prompt: 'Hewan mana yang hidupnya paling enak?',
    options: ['Kucing Rumahan Dimanja', 'Anjing Golden di Pantai', 'Kapibara Berendam Air Hangat'],
  },
  'Most satisfying small sound?': {
    prompt: 'Suara kecil paling menenangkan?',
    options: ['Rintik Hujan di Jendela', 'Kayu Api Unggun Berderak', 'Halaman Buku Dibalik'],
  },
  'Pick a classic school supply:': {
    prompt: 'Pilih alat tulis klasik favorit:',
    options: ['Pulpen Gel Licin', 'Set Stabilo Pastel', 'Sticky Notes Mini'],
  },
  'Best shape for pasta?': {
    prompt: 'Bentuk pasta terbaik?',
    options: ['Pita Farfalle', 'Spiral Fusilli', 'Kerang Conchiglie'],
  },
  'If clouds had a flavor, what would it be?': {
    prompt: 'Kalau awan punya rasa, kira-kira rasanya apa?',
    options: ['Harum Manis / Gulali', 'Krim Kocok Vanila', 'Santan Kelapa Manis'],
  },
  'Pick a lucky charm object:': {
    prompt: 'Pilih benda jimat keberuntungan:',
    options: ['Batu Sungai Halus', 'Semanggi Berdaun Empat', 'Kunci Kuningan Antik'],
  },
  'Most elite sandwich cut?': {
    prompt: 'Potongan roti lapis paling elit?',
    options: ['Segitiga Diagonal', 'Potong Dua Lurus', 'Kotak Tanpa Kulit Roti'],
  },
  'What belongs in a time capsule?': {
    prompt: 'Benda yang wajib masuk kapsul waktu?',
    options: ['Foto Polaroid Bareng Teman', 'Surat Tulisan Tangan', 'Daftar Lagu Favorit'],
  },

  // === RANDOM LITTLE THINGS (Most Likely) ===
  'survive first in a zombie apocalypse purely by accident': {
    prompt: 'bertahan hidup paling lama di serangan zombi murni karena kebetulan',
  },
  'get scammed by a street magician and still tip them enthusiastically': {
    prompt: 'kena trik pesulap jalanan dan tetap kasih tip dengan antusias',
  },
  'talk to plants and swear they grow faster because of it': {
    prompt: 'ngajak ngobrol tanaman dan yakin tumbuhnya jadi lebih cepat',
  },
  'win a random radio contest they entered as a joke': {
    prompt: 'menang undian atau kuis acak yang diikutin cuma buat bercanda',
  },
  'have a oddly specific encyclopedic knowledge of useless trivia': {
    prompt: 'hafal pengetahuan super detail soal fakta unik yang nggak penting',
  },
  'trip over completely flat, empty ground': {
    prompt: 'tersandung di lantai yang benar-benar rata dan kosong',
  },
  'keep a rock or leaf because it had "good vibes"': {
    prompt: 'nyimpen batu atau daun lucu karena katanya "vibes-nya bagus"',
  },
  'get locked out of their house while taking out the trash': {
    prompt: 'kekunci di luar rumah sendiri pas cuma lagi buang sampah',
  },
  'accidentally join the wrong group tour and stay for an hour': {
    prompt: 'salah gabung rombongan tur orang lain dan ikut jalan selama sejam',
  },
  'become low-key internet famous for a wholesome 5-second clip': {
    prompt: 'mendadak viral secara positif gara-gara video lucu 5 detik',
  },

  // === RANDOM LITTLE THINGS (Who Said That) ===
  'If you could invent a useless superpower, what would it be?': {
    prompt: 'Kalau bisa bikin satu kekuatan super nggak berguna, apa itu?',
    botSamples: [
      'Selalu tahu persis detik microwave mencapai 0:01.',
      'Langsung meluruskan kabel earphone yang kusut.',
      'Bikin kucing liar mana pun langsung mau dielus.',
    ],
  },
  'What is the most random object currently within arm’s reach of you?': {
    prompt: 'Benda paling random apa yang sekarang ada di jangkauan tanganmu?',
    botSamples: [
      'Botol minum setengah penuh dan struk belanja nyasar.',
      'Boneka mungil atau bola pijat tangan.',
      'Tiga pulpen yang belum tentu masih ada tintanya.',
    ],
  },
  'If animals could talk, which one would be the rudest?': {
    prompt: 'Kalau hewan bisa bicara, hewan mana yang paling nyablak atau jutek?',
    botSamples: [
      'Kucing—sekarang aja udah suka menatap penuh penilaian tiap hari.',
      'Angsa, tanpa perlu diragukan lagi.',
      'Burung merpati yang nagih remah roti kayak nagih uang sewa.',
    ],
  },
  'What is a childhood belief you held for way too long?': {
    prompt: 'Kepercayaan masa kecil apa yang kelamaan kamu percayai?',
    botSamples: [
      'Kalau menelan biji semangka nanti tumbuh pohon di dalam perut.',
      'Bahwa bulan ikut jalan ngikutin mobil kita pulang.',
      'Bahwa orang dewasa beneran tahu apa yang mereka lakukan 100%.',
    ],
  },
  'If your life had a theme song whenever you walked into a room, what would it be?': {
    prompt: 'Kalau hidupmu punya lagu latar tiap kali masuk ruangan, lagunya apa?',
    botSamples: [
      'Musik santai Wii Shop Channel diputar berulang.',
      'Musik jazz lembut ala lift hotel.',
      'Suara drum trailer film dramatis tanpa alasan jelas.',
    ],
  },
  'What is a tiny everyday victory that feels unreasonably good?': {
    prompt: 'Kemenangan kecil sehari-hari apa yang rasanya puas banget?',
    botSamples: [
      'Colok kabel USB langsung pas di percobaan pertama.',
      'Melepas stiker sampai bersih tanpa ada yang robek.',
      'Nangkap barang jatuh sebelum sempat menyentuh lantai.',
    ],
  },
  'If you had to survive a zombie apocalypse using only items in your bedroom, what is your weapon?': {
    prompt: 'Kalau harus bertahan dari serangan zombi cuma pakai barang di kamar, senjatamu apa?',
    botSamples: [
      'Buku tebal hardcover dan botol minum logam.',
      'Lampu meja belajar plus modal lari cepat.',
      'Selimut tebal buat sembunyi sampai keadaannya aman.',
    ],
  },
  'What is the funniest thing you believed or did as a kid?': {
    prompt: 'Hal paling kocak apa yang pernah kamu lakukan atau percayai waktu kecil?',
    botSamples: [
      'Berusaha menyeimbangkan saklar lampu tepat di tengah-tengah.',
      'Pakai handuk jadi jubah dan merasa bisa lompat lebih tinggi.',
      'Mengoleksi batu mengkilap kayak lagi nemu harta karun.',
    ],
  },
  'If you could rename one color, which color and what is its new name?': {
    prompt: 'Kalau bisa ganti nama satu warna, warna apa dan mau dinamai apa?',
    botSamples: [
      'Warna krem beige harusnya resmi dinamai "Oat Milk."',
      'Hijau sage harusnya dinamai "Kodok Nyaman."',
      'Kuning cerah harusnya dinamai "Mentega Bahagia."',
    ],
  },
  'What belongs in the Hall of Fame of cozy things?': {
    prompt: 'Apa yang pantas masuk Hall of Fame hal-hal paling nyaman di dunia?',
    botSamples: [
      'Seprai kasur yang baru dicuci tepat setelah mandi hangat.',
      'Hujan mengetuk jendela saat kamu nggak ada jadwal ke mana-mana.',
      'Kaus kaki hangat yang baru diambil dari jemuran.',
    ],
  },
};

export function localizeQuestion(q: DeckQuestion | null, lang: AppLang): DeckQuestion | null {
  if (!q) return null;
  if (lang !== 'id') return q;

  const entry = PROMPT_TRANSLATIONS_ID[q.prompt];
  const packLabel = TRANSLATIONS.id.packs[q.packId] || q.packLabel;
  if (!entry) {
    return { ...q, packLabel };
  }

  return {
    ...q,
    packLabel,
    prompt: entry.prompt,
    options: entry.options && entry.options.length > 0 ? entry.options : q.options,
    botSamples: entry.botSamples && entry.botSamples.length > 0 ? entry.botSamples : q.botSamples,
  };
}
