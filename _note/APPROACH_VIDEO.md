# Prompt siap salin: satu video SUPALOVE

## Integrasi website — inspeksi file terbaru

`src/assets/supalove_product_story.webm` (SHA-256 `6f5f908fe3c00a2f271715147259a64724c379aff1d92e9be37d8b15219cd5a1`, 1,060,666 byte) menggantikan sampel yang dideskripsikan di bawah. `ffprobe` bawaan proyek video melaporkan VP9 960×960, 30 fps, 480 frame, 16.000 s, satu track video tanpa audio, `alpha_mode=1`. Decode eksplisit `libvpx-vp9` ke RGBA menunjukkan alpha nyata: empat sudut transparan dan rentang alpha 0–255 pada frame objek. Frame diperiksa tiap 0.5 s dan dekat transisi; batas berikut **pengamatan visual**, bukan timing prompt draft:

| Waktu sekitar | Frame teramati | Bab HTML yang direncanakan |
| --- | --- | --- |
| 0–2.5 s | Botol polos; wipe mengecil sekitar 2.4 s; frame 2.5 s kosong | Clarify |
| 2.6–7.6 s | Bidang peach, panduan dan huruf logo mulai 3 s; logo lengkap sekitar 5.5–6.5 s; potong ke botol jadi 7 s; 7.6 s mulai overlay web | Build |
| 7.6–13.9 s | Landing concept jelas sekitar 8 s, transisi layout 10.4–10.7 s, product-detail stabil 11–13.6 s; 13.9 s web mulai keluar | Launch |
| 13.9–16 s | Botol kembali, layar memudar; botol stabil sekitar 14.2 s hingga frame terakhir 15.966 s | Evolve |

Poster `src/assets/supalove-product-story-poster.png` berasal dari frame terakhir 15.966 s yang didekode, 960×960 RGBA; bbox alpha `(312, 168, 648, 792)`, sudut transparan. Frame video dan poster dikomposit di atas `#fbfcee` dan `#242424`: latar luar benar-benar tembus, botol/label tetap terlihat. Pemeriksaan lanjutan pada 480 frame (17 Desember 2026) menemukan seluruh piksel dengan alpha > 0 dalam batas x [28, 931), y [148, 811). Garis transisi pada frame 67–74 menentukan batas pembesaran. Ulangi pengukuran jika video diganti. Website dalam video tetap konsep; detail layar mengandung bar placeholder dan tidak boleh dianggap screenshot situs live. Salinan prompt dan storyboard lama di bawah adalah arsip produksi, bukan batas timeline untuk integrasi ini.

Integrasi saat ini: `src/scripts/approach-progress.js` memetakan progress empat interval ke batas 0/2.6/7.6/13.9/16 s, akhir dibatasi ke frame 479/30. `ApproachProduct.astro` memuat poster transparan dan WebM tanpa autoplay/loop. Wadah tanpa bingkai memakai rasio 1,1 pada mode video dan 1:1 pada mode statis. Pembesaran hanya memotong margin transparan. `approach.js` membatasi pemutaran ke satu seek aktif dengan target terakhir. Setelah frame pertama siap, `.approach-product-stage.is-ready` menyembunyikan poster selama seek, termasuk saat transisi transparan sekitar 2,5 detik. Jika sumber gagal, codec tidak didukung, JS mati, reduced motion aktif, atau viewport kecil/pendek, poster dan keempat langkah HTML tampil. Copy bahasa Inggris menjelaskan dua botol berbeda dan website **konsep**, bukan situs terbit atau kisah produksi/hasil SUPALOVE oleh Mawken. Tidak ada CTA baru; ajakan tetap di HTML. Verifikasi Chromium saja; dukungan Firefox/WebKit belum terbukti.

Lampirkan `src/assets/plain bottle.png`, `src/assets/sticker supalove bottle.png`, dan `src/assets/supalove.png` sebagai tiga referensi **berbeda**. Salin hanya blok berikut. Bagian website digambarkan sebagai **konsep**, bukan situs yang sudah terbit. Nama file dalam prompt tidak otomatis melampirkan aset.

```text
Create ONE continuous, silent product-story video with four clearly readable phases in the SAME file. Target a 960 x 960 px square canvas, 30 fps, approximately 16 seconds. If the service cannot make a 16-second video or accept three references with separate roles, report the limit rather than dropping phases, blending references, or pretending the output meets the specification.

Reference roles, do not interchange them:
1. "plain bottle.png": an unlabeled, narrow glass bottle containing chocolate-colored liquid, with a black-and-white checkered cap. It represents a generic product before branding, NOT an earlier version of SUPALOVE.
2. "sticker supalove bottle.png": the supplied FLAT brand graphic, not a bottle. Preserve the visible composition: deep-blue SUPA above LOVE, a continuous green looping ribbon threading behind and between the letters, a peach field, and the Chocolate Almond Milk designation. The image itself is opaque; do not mistake its peach pixels for transparency. Do not copy its small price-like marking.
3. "supalove.png": the DIFFERENT finished SUPALOVE Chocolate Almond Milk bottle, with its own pale cap, shape, contents, and existing printed label. This is the only product shown after the identity transition and inside the website concept.

FRAMING AND CAMERA: Keep the visual story centered in the video frame at x=50%, y=50%. Every hero bottle stands upright on the vertical centerline, fully visible with clear top and bottom margins; target about 60-70% of frame height. Center the brand composition and the website mockup on the same frame centerline. Never shift the bottle left merely to make room for copy. The Approach website can position the VIDEO element separately; inside this video, the subject remains centered. Front-facing product-photography angle throughout, straight verticals, eye level near bottle label, natural telephoto perspective, locked camera. A gentle push-in of no more than about 3% is allowed, but do not orbit, spin, tilt, shake, show unseen sides, stretch the reference images, or change either bottle's proportions. Leave a modest transparent margin around the centered subject; headings and CTA are separate HTML outside the video.

BACKGROUND AND ALPHA: Intended deliverable is foreground artwork with a genuinely TRANSPARENT outer canvas (alpha channel = 0 outside bottle, brand shapes and website mockups). Do not render a cream, peach, white, gray, black, checkerboard, or green backdrop as part of the final image. Keep the product contents, printed label, peach label field, solid brand graphics, and website screen surfaces OPAQUE. Keep glass reflections and antialiased edges naturally semitransparent where appropriate; do not punch holes through the milk, label, or screens. No floor, horizon, scenery, drop shadow baked into a background, halo, or colored matte around glass. If native video alpha is unavailable, do not claim the render is transparent: output the best clearly separated foreground preview for later manual rotoscoping/compositing, with a matching clean background plate only if the service supports it. Alpha transparency must be tested on dark and light backgrounds and verified from the exported file, not inferred from this prompt.

0.0-2.5 s | PRODUCT WITHOUT BRAND: Center the plain bottle at x=480, y=480. Hold the full silhouette for about one second, then give the glass one controlled light sweep and a barely perceptible push-in. Preserve its checkered cap and chocolate-colored liquid. No label. Leave the question mark and headline to website HTML, not this video. Wipe the bottle away decisively; do not morph it into the other bottle.

2.5-7.5 s | DESIGN PROCESS, NOT A LOGO REVEAL SNAP: Center a floating peach rectangular label-artwork surface, with transparent space OUTSIDE its rectangular edge. Show a visual design sequence over roughly five seconds: (1) faint alignment guides and letter-position markers appear on the peach surface; (2) the exact deep-blue SUPA wordmark settles into its upper row; (3) LOVE settles into the lower row with deliberate spacing and alignment; (4) the green ribbon draws along the actual looping path visible in "sticker supalove bottle.png", passing around the two rows instead of becoming a generic squiggle; (5) the existing Chocolate Almond Milk designation is revealed in its actual position; (6) remove the guides, hold the completed artwork for at least one second. This is a composed graphic-design demonstration, not historical footage of the logo's creation. Use the supplied image as the source of truth for typography, shapes, layering and palette; avoid AI-typography changes and do not copy its price-like mark. If exact lettering cannot be maintained, do NOT synthesize new letters: animate the underlying guides/planes only, then composite exact artwork from the supplied PNG in post. Make a distinct editorial CUT to the DIFFERENT finished bottle in "supalove.png" and hold its front view for about 0.7 seconds. No label being placed on the plain bottle.

7.5-13.5 s | TWO DETAILED WEBSITE CONCEPT SCREENS WITH THE REAL PRODUCT IN EACH: Keep a single centered, front-facing screen mockup around 780 px wide and 560 px high on the 960 px canvas; its surface is opaque, the entire area OUTSIDE its edges is transparent. Do not use floating blue bars in place of design. First screen (roughly 7.5-10.4 s): brand landing-page concept with a narrow cream header carrying the supplied SUPA/LOVE mark, a peach hero section, a large accurate image of the finished bottle occupying the right half of the hero, the verified product name "Chocolate Almond Milk" on the left, and the green ribbon flowing behind the product-image region as a brand motif. Use real alignment, margins and hierarchy, not random placeholder stripes. Keep product label readable. Shift to a genuinely DIFFERENT second screen (roughly 10.4-13.5 s): product-detail concept with a cream header, a large product-image area on the left showing the SAME "supalove.png" bottle at approximately 55-65% of the screen height, and a right column showing the verified name "Chocolate Almond Milk", a small crop of the supplied identity graphic and neat spacing for product information. No invented description, ingredients, flavors, price, availability, reviews, payment method, cart, checkout or working purchase button. Hold each screen long enough to see the bottle and layout. These are proposed visual mockups, NOT screenshots of a launched website. If the video model cannot keep the logo, product label or name exact, render stable clean areas in their intended positions and replace them with crops from the supplied source images in post; never substitute gibberish text or colored skeleton bars. Place a visible "Website concept" disclosure beside the video in website HTML when this chapter plays.

13.5-16.0 s | RETURN AND FINAL HOLD: Let the concept screen slide or fold out in a simple editorial transition. Bring back the same finished "supalove.png" bottle, centered at x=480, y=480, upright and completely visible. Settle by 14.5 seconds, then hold a completely stable front view to the last frame for poster and scroll seek. Cooperation headline and CTA belong to website HTML, not to the video. No companion packaging, second bottle, new flavor or campaign result.

Keep transitions clean and readable, with stable beginning and ending frames. No audio, speech, subtitles, question mark, CTA, people, invented logo, fabricated product copy or performance claims. The only on-screen text allowed is exact source artwork and the verified product name in the conceptual web layouts; if the model cannot render them faithfully, leave clean spaces for source-image compositing, not fake glyphs or placeholder bars. Prioritize reference fidelity over dramatic motion. Deliver one file; state its actual resolution, duration, frame rate, codec and whether the exported file REALLY contains an alpha channel.
```

**Umpan balik dari file yang diperiksa:** `src/assets/supalove_product_story.webm` berformat WebM VP9, 960×960, 30 fps, 16 detik, 480 frame; sampel terdekode memperlihatkan alpha luar pada latar gelap dan terang. Masalah visual bukan karena ekstensi WebM: logo terlalu cepat menjadi komposisi jadi, sementara halaman website banyak memakai bar placeholder dan botol terlalu kecil. Prompt revisi memberi sekitar lima detik untuk desain logo dan enam detik untuk dua halaman berproduk nyata. Hasil baru belum dibuat/diuji; akurasi logo, alpha seluruh frame, browser dan seek masih harus diperiksa. Model video belum tentu menerima tiga referensi atau merender tulisan presisi; komposit dari aset sumber bila perlu. Penempatan elemen video di `#approach` tetap urusan CSS integrasi.

---

# Approach video — SUPALOVE (rencana; belum diproduksi)

## Tujuan dan batas

Visual kiri mengikuti scroll pada `#approach` untuk menjelaskan proses kerja Mawken: produk tanpa identitas, branding dan digital marketing, produk siap dikenal di pasar, lalu ajakan kerja sama. Botol polos dan botol SUPALOVE **memang dua botol berbeda**. Pergantian visual menandai tahapan proses, bukan perubahan fisik satu botol atau sejarah proyek SUPALOVE. Empat bagian video direncanakan sebagai pengganti visual ilustratif Three.js yang sekarang, **bukan** perubahan website dalam tahap ini. Teks utama, penjelasan, dan CTA tetap HTML; video tanpa audio dan tanpa tombol palsu. Pertahankan sticker “Our Approach”, grid desktop `1.2fr / 0.8fr`, anchor, dan section lainnya. Nama tahap HTML yang sekarang (`Clarify`, `Build`, `Launch`, `Evolve`) serta copy final perlu keputusan tersendiri: bagian terakhir yang diusulkan adalah ajakan kerja sama, bukan klaim tentang hasil setelah peluncuran. Jangan mengubah tahap website diam-diam.

## Storyboard awal (untuk persetujuan)

Usulan awal: **960×960, 30 fps, 480 frame / sekitar 16 detik**, tanpa audio. Pembagian dan hold di bawah ini baru draft; konfirmasi setelah preview dan uji seek. Frame 0–119: pembuka; 120–239: branding/kemasan; 240–359: website; 360–479: kembali ke produk dan ajakan. Hold awal pada 0–44, identitas pada 175–209, website penjualan pada 305–339, dan komposisi akhir pada 435–479. Gerak harus deterministik berdasarkan frame agar scroll maju/balik menghasilkan visual yang sama.

| Bagian | Visual yang direncanakan | Draft narasi HTML di kanan |
| --- | --- | --- |
| Produk / pertanyaan (0–119) | Botol polos berisi cairan cokelat dari `plain bottle.png`, satu tanda `?` di sampingnya; tanpa label. Botol ini contoh produk tanpa identitas, **bukan** SUPALOVE sebelum branding. | **Got a good product?** Let’s shape what comes next. |
| Identitas / kemasan (120–239) | Pergantian visual dari botol polos ke foto produk SUPALOVE yang berbeda. Elemen identitas tersusun sebagai interpretasi kerja branding; foto produk berlabel dan kemasan pendamping yang sudah ditentukan tampil sebagai contoh hasil. Jangan animasikan label seolah ditempel pada botol polos yang sama atau menyajikan urutan ini sebagai sejarah pembuatan logo SUPALOVE. | **Give it an identity of its own.** |
| Brand / penjualan (240–359) | Produk masuk ke rancangan website pengenalan SUPALOVE, lalu berganti ke rancangan halaman penjualan; materi digital marketing yang disetujui dapat menghubungkan keduanya. Jika tidak tersedia karya asli, tandai jelas sebagai **website/campaign concept**; jangan menampilkan checkout seolah dapat dipakai, mengarang harga/produk, atau mengklaim kampanye telah tayang. | **Bring it online. Make the next step clear.** |
| Kembali ke produk (360–479) | Website mundur; botol berlabel dan kemasan kembali menjadi fokus. Akhiri dengan komposisi yang bisa ditahan oleh scroll; ajakan kerja sama muncul di HTML, bukan dibakar ke video. | **What could we build around your product?** Draft CTA: **Bring us your product**, tujuan `#contact` bila disetujui. |

Benang merahnya proses dari contoh produk tanpa identitas ke contoh brand siap dikenal, bukan kontinuitas satu benda. Komposisi dan arah gerak boleh menghubungkan dua botol berbeda, tetapi pergantian visual harus terbaca. Hindari rotasi yang mengarang sisi/belakang botol yang tidak terlihat. Tidak ada angka penjualan, testimoni, feedback pelanggan, atau klaim Mawken mendesain identitas/website SUPALOVE tanpa bukti dan izin yang jelas.

## Aset, asal, izin, dan gerbang visual

| Kebutuhan | Yang tersedia dan diperiksa | Status / batas penggunaan |
| --- | --- | --- |
| Foto produk | `src/assets/supalove.png`, PNG RGBA 736×1317, SHA-256 `4228fca4ccffac0ba6bfa7f5d3341e5cac39d5d8bc22771eef1b36626bdfeec1`; foto depan botol berlabel SUPALOVE **Chocolate Almond Milk** dengan latar abu-abu. | Pengguna secara eksplisit memilih file ini untuk video dan kemudian menegaskan SUPALOVE adalah produknya; penggunaan foto produk dalam pekerjaan video ini disetujui. Kredit publik spesifik belum diminta. Alpha pada format PNG tidak membuktikan latar foto sudah transparan atau objek sudah terisolasi. Foto tidak menyediakan sisi belakang atau kondisi botol polos. Jangan ubah foto sumber. |
| Botol polos berisi susu almond | Pengguna menunjukkan `src/assets/plain bottle.png`, PNG RGBA 1024×1024, SHA-256 `b8bf379f9afc99aa1a7d53e1ea8d50b417012f5b6e704848b17809e6b07abc17`. Botol polos berisi cairan cokelat, dengan tutup kotak-kotak dan siluet lebih ramping daripada foto SUPALOVE berlabel. Cutout memiliki alpha, tetapi tepi harus diuji di atas latar terang/gelap. | Pengguna **menyetujui sebagai contoh botol pembuka yang berbeda dari SUPALOVE**, bukan bukti kondisi awal historisnya. Pergantian botol harus terbaca sebagai contoh tahapan proses, bukan pemasangan label ke botol yang sama. Pengguna menegaskan produk miliknya; asal/izin gambar pembuka sebagai aset tersendiri dan kredit publik khusus belum dijelaskan. Persetujuan visual pembuka sudah diberikan. Jangan mengubah file sumber. |
| Logo SUPALOVE dan artwork label | Pengguna memberi `src/assets/sticker bottle.jpeg`, JPEG 1248×832, SHA-256 `05c7b1ba45c1cd3d85fb2f6c924e652a77b225cd12a9f8930512aed1da39621e`. Terlihat logo SUPA/LOVE biru, pita hijau, judul Chocolate Almond Milk di bidang peach; tepi kiri dan kanan artwork terpotong. `_note/3d/supalove-label.png` tetap hanya crop eksperimen Blender, bukan sumber artwork. | JPEG baru adalah **referensi visual label yang diberikan pengguna**, bukan logo transparan terpisah atau file cetak label utuh. Pengguna menyetujui isolasi bagian logo yang terlihat dari JPEG untuk animasi konsep. Gunakan hanya bagian yang terbaca; jangan mengarang detail yang hilang di tepi, harga/teks kecil, atau klaim siap cetak. Logo transparan asli dan file desain utuh belum tersedia. |
| Referensi grafis SUPALOVE tambahan | Pengguna menambahkan `src/assets/sticker supalove bottle.png`, PNG RGB 2688×1512 tanpa alpha, SHA-256 `ff843925264373bfd8d5b48f7bacb28f092968353bde48c79859cd796358783e`. Menampilkan komposisi SUPA/LOVE, pita hijau, dan teks Chocolate Almond Milk lebih utuh dibanding JPEG sebelumnya; ini gambar datar, bukan foto botol, logo transparan, atau artwork cetak terverifikasi. | Gunakan sebagai referensi visual warna dan susunan grafis untuk prompt; jangan mengklaim file transparan, menyalin angka harga, atau meminta model menebak bagian yang tidak tersedia. Tidak menggantikan `supalove.png` sebagai referensi botol berlabel. |
| Kemasan pendamping | Jenis/bentuk dan visual final belum ditentukan atau ditemukan. | Minta aset atau pilihan kemasan spesifik serta persetujuan untuk ilustrasi konsep. Tidak boleh mengarang portofolio produk nyata. |
| Website pengenalan dan penjualan | Belum ditemukan screenshot, URL rujukan, atau aset resmi SUPALOVE di repo/proyek video. | Minta referensi/aset website; jika tidak ada, butuh persetujuan eksplisit untuk UI berlabel `website concept`, dengan informasi produk hanya dari sumber yang terverifikasi. Tidak mengarang toko/checkout berfungsi. |
| Model 3D dan fallback lama | `_note/3d/supalove-front.png`, `_note/3d/supalove-angle.png`, `public/models/supalove.glb`, dan `src/assets/supalove-fallback.png` berasal dari eksperimen Blender yang **ditolak** karena bentuk dan tepi label. | Tidak dipakai untuk video atau dianggap disetujui. |

Sebelum menyalin apa pun ke `/Users/iam/Documents/Coding/mawken-video/public/supalove/`, periksa aset asli tanpa mengubahnya, catat asal, izin penggunaan komersial, kredit/atribusi yang diminta, dan mana yang hanya konsep. Folder tersebut belum dibuat. Tidak mengunggah aset ke layanan luar. Lisensi Remotion dan kelayakan produksi komersial juga belum dikonfirmasi; smoke render bukan izin produksi.

### Pencarian internet untuk botol polos (riset saja)

Pencarian Wikimedia Commons API untuk `almond milk glass bottle`, `plain glass milk bottle`, dan variasi tanpa label menghasilkan dua kandidat visual yang dibuka untuk pemeriksaan. Tidak ada yang memenuhi syarat **botol polos SUPALOVE dengan siluet dan tutup sepadan, berisi cairan sewarna produk foto**, sehingga tidak dipilih sebagai aset produksi:

- [004-almondmilk.jpg](https://commons.wikimedia.org/wiki/File:004-almondmilk.jpg): foto botol terbuka berisi susu almond putih, disertai wadah dan butir almond, bukan botol SUPALOVE bertutup putih berisi susu cokelat. Commons mencantumkan Kjokkenutstyr, CC BY-SA 4.0; metadata meminta tautan kredit ke Kjokkenutstyr.net. Foto berlatarkan scene, bukan cutout transparan. Jika diadaptasi, perlu memenuhi atribusi, tautan lisensi, indikasi modifikasi, dan ketentuan ShareAlike untuk hasil adaptasi; hak penggunaan sebaiknya dikonfirmasi sebelum publikasi.
- [Milk bottle and two doughnuts.jpg](https://commons.wikimedia.org/wiki/File:Milk_bottle_and_two_doughnuts.jpg): botol susu putih dengan sedotan dan donat; deskripsi Commons hanya menyebut “Milk bottle and two doughnuts”, **tidak membuktikan isinya susu almond**. Commons mencantumkan www.Pixel.la Free Stock Photos dan CC0. Siluet/tutup dan konteks juga tidak cocok.

Pratinjau kedua kandidat diunduh **hanya ke `/tmp` untuk inspeksi**, bukan ke proyek video atau website; foto sumber SUPALOVE tidak diunggah. Lisensi/atribusi di atas berdasarkan metadata halaman Commons saat riset, bukan verifikasi seluruh rantai hak cipta. Kandidat dapat menjadi referensi pencahayaan/kaca saja; jangan mengganti produk SUPALOVE dengan stok foto atau mengklaim stok sebagai aset klien.

**Gerbang persetujuan:** pengguna telah memilih `src/assets/supalove.png` sebagai produk jadi dan menyetujui `src/assets/plain bottle.png` sebagai botol pembuka **ilustratif**. Belum ada persetujuan memakai stok dari pencarian internet atau merekonstruksi kemasan dan website. Pengguna menegaskan kepemilikan produk, menyetujui foto produk dalam video, dan memberikan `sticker bottle.jpeg` sebagai referensi label; asal gambar pembuka sebagai aset tersendiri belum dijelaskan. Pengguna mengizinkan isolasi bagian logo yang terlihat dari JPEG untuk animasi konsep; logo transparan/file label utuh belum tersedia. Jenis kemasan pendamping, referensi website, dan izin membuat visual konsep untuk bagian yang belum ada masih terbuka. Tanpa aset atau izin rekonstruksi ilustratif eksplisit untuk sisanya, berhenti; jangan membuat prototipe atau video penuh.

## Alternatif multi-shot untuk editor (opsional, bukan prompt utama)

Dokumen ini **naskah produksi, bukan video yang sudah dibuat atau persetujuan untuk mengunggah aset**. Video AI dipakai untuk gerak visual; editor menyusun cut, grafik asli, hold, poster, dan bila perlu masking. Botol polos dan SUPALOVE adalah **dua botol berbeda** yang mewakili tahapan proses umum. Jangan membuat klaim bahwa Mawken merancang label, website, atau kampanye SUPALOVE yang sudah terbit. Jangan unggah gambar pengguna ke layanan video tanpa keputusan pengguna tentang layanan dan ketentuan penggunaan asetnya. Logo yang boleh diisolasi ialah bagian yang terlihat dari `sticker bottle.jpeg`, bukan karya vektor baru yang ditebak dari gambar.

### Pengaturan dan urutan kerja

- Uji satu shot singkat per prompt; jika layanan mendukung, minta **1:1**, kira-kira **4 detik**, **30 fps**, tanpa suara, gerakan lambat dan kamera setinggi botol. Angka ini target editorial untuk draft 16 detik, bukan jaminan opsi Veo atau timing final. Ekspor resolusi tertinggi yang tersedia tanpa mengubah rasio; cek hasil sebelum mencoba shot berikutnya.
- Beri gambar rujukan **hanya** pada prompt yang menyebutnya. Jika layanan hanya menerima satu gambar, jalankan shot identitas dan shot botol berlabel secara terpisah. Jangan minta model mengubah botol polos menjadi botol SUPALOVE. Jangan pakai model Blender yang telah ditolak.
- Minta latar **warna rata dan konsisten**, tanpa tekstur, bayangan lantai yang lebar, refleksi mencolok, atau objek lain. Ini memudahkan masking tetapi **tidak menghasilkan alpha**. Kaca transparan dan tepi halus harus diperiksa manual di atas latar terang serta gelap. Jangan mengandalkan chroma key hijau untuk kaca. Jika masking gagal, pakai latar video yang serasi dengan section atau kembali ke cutout PNG dan animasi komposit.
- Bebaskan area di sekitar botol agar editor dapat menambah `?` atau tata letak. **Jangan meminta model membuat logo presisi, teks, UI bertulisan, tombol, atau CTA.** Tanda tanya, copy, CTA, dan penanda konsep ditambahkan di HTML saat integrasi; teks di video tidak diperlukan. Jangan menambahkan audio, produk baru, testimoni, angka, harga, atau klaim penjualan.
- Simpan hasil tiap shot sebagai file terpisah. Periksa bentuk tutup, siluet, tulisan pada label, jumlah botol, tepi kaca, latar, dan frame awal/akhir. Tolak generasi bila label berubah antar-frame, botol berputar memperlihatkan sisi yang tidak ada pada foto, atau dua botol dimorph menjadi satu.

### Shot 1. Produk tanpa identitas, 0–4 detik

**Input ke model:** `src/assets/plain bottle.png` saja. Referensi mencakup botol kaca ramping, tutup kotak-kotak, cairan cokelat, dan pandangan depan. **Tujuan:** menunjukkan contoh produk tanpa identitas; bukan SUPALOVE versi awal. Sisakan ruang untuk `?` yang dibuat editor/HTML. Hold pada awal dan akhir untuk kontrol scroll.

```text
Use the supplied image as the sole reference. Create one restrained, front-facing product shot of the exact plain glass bottle shown: its narrow silhouette, black-and-white checked cap, and chocolate-colored liquid. Keep the bottle upright and fully within frame, centered slightly to the left. The camera makes a subtle, slow push-in while a soft highlight moves across the glass. Keep the liquid still, preserve the cap pattern and bottle proportions, and end on a stable front view with space on the right for a question mark added in editing.

Use a single, evenly lit, flat background that can be masked later. No label, brand, typography, question mark, hands, additional products, dramatic reflections, camera orbit, rotation, invented bottle sides, music, sound effects, or speech. Do not turn this bottle into a different bottle.
```

**Periksa:** botol tetap polos; tutup tidak berubah pola; cairan tidak bergolak; ruang untuk `?` cukup; tidak ada tepi terpotong. Jika model menambah tulisan, ulangi atau gunakan PNG asli dengan animasi editor.

### Shot 2a. Elemen identitas, 4–6 detik

**Input ke model:** `src/assets/sticker bottle.jpeg` sebagai referensi **warna/komposisi saja**. Alternatif lebih aman: jangan kirim ke model; editor gerakkan crop bagian logo yang terlihat dari JPEG di atas bidang peach, biru tua, dan pita hijau. Izin pengguna mencakup isolasi logo terlihat untuk animasi konsep, bukan pengisian tepi desain yang terpotong.

```text
Use the supplied label image only as a reference for the visible palette and composition: peach field, deep-blue blocks and a green curved ribbon. Animate a small number of flat graphic planes gently arranging into a clear visual grouping. Keep the camera nearly front-facing, motion controlled and legible, and leave a clean final frame for an editorial cut to a different finished product photograph.

Do not generate or reconstruct any brand lettering, product claims, prices, cropped-off edges, new label artwork, packaging, bottle, or text. Do not imply that this sequence documents how the actual SUPALOVE logo was historically designed. No audio.
```

**Periksa:** bidang grafis dapat dipakai tanpa tulisan AI. Jika model membuat huruf/logo, buang output dan pakai crop yang disetujui di editor. **Cut editorial tegas** memisahkan shot ini dari botol SUPALOVE yang berbeda.

### Shot 2b. Contoh produk beridentitas, 6–8 detik

**Input ke model:** `src/assets/supalove.png` saja. **Tujuan:** tunjukkan contoh produk jadi setelah cut, bukan label yang ditempel pada botol shot 1. Jika model merusak tulisan, gunakan PNG statis dan animasikan posisi/skala di editor.

```text
Use the supplied photograph as the sole product reference. Show exactly one finished SUPALOVE Chocolate Almond Milk bottle, front-facing and upright, with the visible silhouette, plain light cap, existing label, and chocolate-colored contents preserved. Make only a restrained camera move and soft light shift. Start and finish on steady compositions suitable for an editorial cut. Keep the full bottle visible against an even, simple background.

This is a different example bottle from the plain bottle in the previous shot. Do not morph them or show a label being applied to that plain bottle. Do not alter, invent, complete or animate the small printed label text. No other product, box, new flavor, prices, marketing claims, new logo, spin, unseen side view, music, sound effects, or speech.
```

**Periksa:** bandingkan frame awal, tengah, dan akhir dengan PNG asli; semua huruf yang terlihat tetap stabil. Jika tidak stabil, pilih PNG statis. Jangan menyamakan perubahan bentuk botol lewat match morph.

### Shot 3. Kanal digital, 8–12 detik (belum boleh dijalankan)

**Status:** **draft tertahan** sampai pengguna menyetujui website/halaman penjualan sebagai **konsep ilustratif** atau memberi screenshot/aset nyata. Belum ada referensi website atau kampanye. Jangan membuat toko nyata, halaman checkout, kampanye terbit, testimoni, data, harga, atau produk tambahan. Render konsep digital terpisah dari botol; editor dapat menempatkan `supalove.png` asli di atas panel. Penanda `website concept`/`campaign concept` harus terlihat pada HTML saat komposisi ini muncul, bukan mengandalkan huruf AI di video.

```text
Create a visual study of two empty, front-facing editorial page layouts: first a brand-introduction composition, then a product-discovery composition. Use simple rectangular image areas and restrained spacing, with no text or interactive controls. Leave a clearly reserved product-image area so an editor can place an approved SUPALOVE bottle photograph later. Let the first layout slide into the second with a calm, readable transition, then settle on a stable frame. These are conceptual layouts, not captures of a functioning or published website.

No words, generated logos, product pictures, prices, checkout, shopping cart, buttons, customer reviews, campaign metrics, fake browser address, music, sound effects, or speech. Keep all screen panels opaque and the outer background flat for later compositing.
```

**Periksa:** panel mudah dibedakan sebagai dua tata letak; tidak menyerupai website aktif; tidak ada elemen UI palsu. Jika tidak ada persetujuan untuk konsep digital, **jangan jalankan prompt ini**; minta aset atau revisi storyboard.

### Shot 4. Kembali ke produk dan hold, 12–16 detik

**Input ke model:** `src/assets/supalove.png` saja. Shot ini bisa dibuat dari foto statis di editor tanpa generasi AI. **Tanpa kemasan pendamping** sampai jenis dan desainnya diberikan/disetujui. Ruang kosong menampung ajakan di HTML.

```text
Use the supplied SUPALOVE bottle photograph as the sole product reference. Show one upright, front-facing finished bottle on a simple, even background. Begin with the bottle slightly smaller in frame, then settle it calmly into a clear final composition with generous empty space beside it. Keep the entire bottle visible and hold the last composition without movement for at least the final second. Preserve the supplied cap, bottle proportions, visible label design and chocolate-colored contents.

No new packaging, second bottle, invented product, added lettering, price, logo recreation, rotation, view of unseen sides, fake website, marketing claims, music, sound effects, or speech. Do not add a call-to-action inside the video; website HTML will provide it.
```

**Periksa:** komposisi akhir stabil, label terbaca seperti sumber, tidak ada kemasan rekaan. Jika teks label rusak, gunakan foto asli dan gerak komposit.

### Penyuntingan dan serah-terima

1. Potong shot 1, 2a, 2b, 3, dan 4 pada transisi yang jelas. Durasi di atas hanya titik awal; review klip dulu sebelum mengunci rentang frame 0–479. Shot 3 tidak diproduksi tanpa persetujuan konsep atau aset nyata. Jangan menyisipkan kemasan pendamping yang belum ditentukan.
2. Isolasi logo yang **terlihat** dari JPEG hanya bila tepinya tidak mengarang detail; bila hasil isolasi buruk, gunakan komposisi warna tanpa logo. Posisikan `?`, empat judul/draf narasi, penanda konsep, dan CTA sebagai HTML saat integrasi website terpisah. Selaraskan tahap terakhir dengan `Evolve` setelah review copy; jangan ubah runtime website dalam paket handoff ini.
3. Target uji editor: kanvas 960×960, 30 fps, sekitar 16 detik, tanpa audio. Ekspor preview opaque untuk review gerak dahulu. Ekspor alpha WebM hanya setelah masking terbukti pada prototipe pendek dan seek maju-balik diuji; sertakan poster. Video dari model tidak menjamin alpha, determinisme seek, atau dukungan lintas-browser.
4. Serahkan file asli tiga gambar tanpa menimpanya, hasil tiap shot, keputusan cut, catatan generasi yang ditolak, dan daftar bagian yang **konsep**. Simpan sumber pengguna privat sesuai pilihan layanan; periksa syarat penggunaan layanan video sebelum mengunggah aset dan sebelum publikasi.

## Transparansi dan pengujian yang direncanakan

Latar **di luar** objek ditargetkan transparan agar video bisa diletakkan di atas Canvas Mawken. Transparansi bukan syarat agar video HTML bisa tampil; susu, label, permukaan website, dan efek kaca tetap terlihat/berwarna. Prioritaskan kejelasan siluet dan tepi kaca di atas latar Canvas serta latar gelap; kaca foto tidak otomatis punya alpha bersih. MP4 H.264 `SmokeTest` tidak membuktikan alpha. Kandidat web adalah WebM VP9 dengan alpha; dukungan browser terutama Safari/Firefox, ukuran file, decode dan kelancaran seek **belum diuji**. Buat prototipe pendek alpha dengan frame-seek maju/balik sebelum animasi penuh; ekspor poster transparan untuk loading, reduced motion, dan kegagalan video. Gunakan scroll native dan state reversibel; jangan menyuntik React/Remotion ke runtime website.

Pengerjaan Remotion dilakukan terpisah di `/Users/iam/Documents/Coding/mawken-video/`. Studio Remotion 4.0.549 `--ipv4` pernah terbukti bind `0.0.0.0`; jangan membukanya ke LAN untuk review. Browser Studio, alpha, seek, fallback, dan tampilan di website **belum diverifikasi**. Website tidak diintegrasikan pada rencana produksi video ini; integrasi dan verifikasi lintas-browser memerlukan pekerjaan berikutnya.
