# GUI dengan HTML dan CSS

## 3.1 Pengenalan HTML dan CSS
HTML (_Hypertext Markup Language_) adalah [bahasa markah](https://stackoverflow.com/a/24093) (baca mengapa ia [bukan bahasa pemrograman](https://softwareengineering.stackexchange.com/a/28250)) yang digunakan untuk menyusun materi dan menampilkannya sebagai dokumen Web. Pertama kali dikembangkan oleh Tim Berners-Lee pada 1993, HTML merupakan salah satu inti teknologi [WWW](https://home.cern/science/computing/birth-web) bersama HTTP dan URI/URL. Sepanjang dekade 2000-an, versi HTML yang luas digunakan adalah [HTML 4.01](https://www.w3.org/TR/html401/) dan XHTML 1.0, tetapi hari ini kita menggunakan versi yang lebih modern, yaitu HTML5.

Secara historis, spesifikasi HTML menjadi konflik antara dua organisasi, yaitu [W3C](https://www.w3.org/about/) dan [WHATWG](https://whatwg.org/faq), yang masing-masing menetapkan spesifikasinya sendiri. WHATWG dibentuk pada 2004 sebagai tanggapan atas keputusan W3C untuk beralih fokus ke XHTML, sebuah penyusunan ulang HTML4 dengan XML. [Pada 2019](https://www.w3.org/2019/04/WHATWG-W3C-MOU.html), W3C dan WHATWG bersepakat bahwa W3C akan meninggalkan upayanya membuat spesifikasi sendiri dan mendukung penuh upaya WHATWG untuk memelihara spesifikasi HTML. Kini, WHATWG sepenuhnya mengelola dan memelihara spesifikasi.

CSS (_Cascading Style Sheets_) adalah bahasa pengayaan khususnya untuk memgindahkan tampilan dokumen Web (HTML). Pertama kali diusulkan oleh Håkon Wium Lie [pada 1994](https://www.w3.org/People/howcome/p/cascade.html), CSS sering digunakan untuk melengkapi HTML, meskipun juga bisa digunakan untuk [SVG](https://developer.mozilla.org/en-US/docs/Web/SVG). Veris terkininya adalah CSS3.

Spesifikasi CSS ditetapkan oleh W3C.

## 3.2 Pertanyaan Seputar HTML dan CSS
<details>
  <summary>Apakah ada program yang menerjemahkan HTML dan CSS menjadi berkas dieksekusi?</summary>
  
HTML dan CSS tidak dikompilasi layaknya bahasa pemrograman Java yang dikompilasi menjadi biner JAR yang siap diklik. HTML dan CSS dirender oleh teknologi yang bernama mesin peramban (_browser engine_). Peramban berbasis Chromium (Chrome, Edge, Opera, Brave) menggunakan mesin Blink. Peramban Firefox menggunakan Gecko/Quantum.

Jika kamu adalah orang yang penasaran banget untuk coba render HTML dan CSS, bisa kunjungi [Blink](https://chromium.googlesource.com/chromium/src/+/master/third_party/blink/) dan [Gecko](https://hg-edge.mozilla.org/mozilla-central/file).
</details>

<details>
  <summary>Apakah bisa membuat beberapa dokumen HTML yang ada bagian tertentu yang sama semua?</summary>
  
Tentu! Gunakan [mesin templat](https://stackoverflow.com/a/71724768) dan kamu yang mengatur bagian mana yang akan tetap di beberapa berkas HTML (misal _header_ atau _footer_).
</details>

<details>
  <summary>Saya pernah mencoba CSS, tetapi panjang sekali akhirnya. Apakah saya bisa menulis lebih ringkas?</summary>
  
Teknologi ini bernama _CSS preprocessor_. [Sass/SCSS](https://sass-lang.com/) adalah salah satu perangkat lunak yang luas digunakan untuk membuat penulisan CSS lebih tertata dan ringkas.
</details>

## 3.3 Membuat laman 
Mari kita membuat laman pengkonversi gaya penulisan teks. Tampilan di bawah ini merupakan contoh dari [aruljohn.com](https://aruljohn.com/textcase/).

<img width="600" alt="image" src="https://github.com/user-attachments/assets/a4e7ccdb-221b-43fb-9e8a-d4af45024b10" />

Pertama, kita akan memulai proyek baru di drektori berama `03_GUI_dengan_HTML_dan_CSS`. Di dalamnya, buatlah tiga berkas, yaitu `index.html`, `index.css`, dan `index.js`. Bukalah index.html

Berikut ini adalah kode umum untuk memulai HTML, disebut kode _boilerplate_.
```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Guthib</title>
</head>
<body>
    
</body>
</html>
```

Unit penyusun HTML disebut _elemen_ atau _tag_, dinotasikan dengan kurung siku. Hampir semua elemen itu memiliki pasangan pembuka dan penutup (ditandai dengan `</..>`) yang mengapit data/nilai, misalnya seperti `<title>Guthib</title>`. Namun, ada juga elemen HTML tidak memiliki pasangan, misalnya seperti `<br>` dan `<!DOCTYPE html>`. 

Menulis HTML sebaiknya bersusun atas deklarasi HTML (`<!DOCTYPE html>`) dan dokumen akar (`<html>`), yang berisi satu elemen metadata (`<head>`) dan satu elemen isi (`<body>`).

<details>
  <summary>💡 Tips</summary>
  
Agar tidak harus menulis ulang kode HTML _boilerplate_, kita bisa menggunakan [Emmet Abbreviation](https://docs.emmet.io/abbreviations/) yang didukung Visual Studi Code. Caranya dengan mengetikkan tanda seru (`!`) dan pilih yang tandanya satu saja. Debgan ini, kamu akan melihat kode HTML _boilerplate_ langsung jadi.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/3abe60c3-2a5f-49eb-ab15-c05f98842556" />
</details>

Selanjutnya, kita melihat elemen-elemen apa saja yang ada dalam gambar contoh di atas.

1. Elemen "Teks Case Converter" lebih besar dari elemen teks lainnya. Kita bisa menggunakan tag judul `<h1>`.
2. Elemen "This tools performs..." adalah gambaran dari apa yang dilakukan pengkonversi. Kita bisa menggunakan tag paragraf `<p>`.
3. Elemen "Enter Text" mungkin terlihat seperti teks biasa, tetapi ini adalah bagian dari form HTML yang ada di bawahnya. Kita bisa menggunakan tag `<label>`.
4. Elemen kotak kosong adalah tempat di mana kita menginputkan teks. Kita bisa menggunakan `<textarea>`.
5. Elemen "Number of Characters..." mirip dengan nomor 2. Kita bisa menggunakan `<p>`, tetapi karena angka-angka ini digunakan untuk menghitung secara langsung sesuai perubahan pada isi nomor 3, kita bisa menggunakan `<span>` pada setiap angka untuk memudahkan manipulasi.
6. Elemen "UPPERCASE" dan sejenisnya adalah tombol untuk melaksanakan tugas. Kita bisa menggunakan `<button>`. Agar lebih tertata rapi, kita bungkus beberapa `<button>` ke dalam sebuah `<div>`.

Tuliskan semuanya di `index.html`.
```html
...
<body>
    <h1>Pengkonversi Gaya Teks</h1>
    <p>Alat ini bisa mengubah teks menjadi huruf besar, huruf kecil, dan paragraf.</p>
    <label for="editor-kecil">Masukkan teks:</label>
    <textarea class="kotak-input" id="editor-kecil" rows="10" cols="60" placeholder="Kata-kata..."></textarea>
    <p>
        Huruf: <span id="hf">0</span>,
        huruf besar: <span id="hb">0</span>,
        huruf kecil: <span id="hk">0</span>
    </p>
    <div>
        <button id="huruf-besar">Besarkan</button>
        <button id="huruf-kecil">Kecilkan</button>
        <button id="huruf-paragraf">Paragrafkan</button>
    </div>
</body>
...
```

Kamu mungkin bertanya-tanya mengenai apa yang ada di isi elemen itu. Fitur-fitur ini bernama atribut HTML. Setiap elemen memiliki atribut khususnya sendiri, tetapi atribut yang bisa kita gunakan secara umum adalah `id`, `class`, dan [ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA).

Pada saat ini kita belum menambahkan CSS. Kita bisa menulisnya di `index.css`. Mari kita beri gaya untuk `<textarea>`. Karena elemennya diberi kelas berupa `kotak-input`, kita akan tulis untuk `.kotak-input` (_selector_), dengan tanda titik (`.`) di sini menunjukkan bahwa ia adalah kelas.

```css
.kotak-input {
    display: block;
    resize: none;
}
```

Ada dua properti yang kita terapkan di sini:
1. `display: block` akan membuat elemen menempati satu blok baris penuh daripada ditaruh di samping elemen lain.
2. `resize: none` akan mencegah ukuran elemen diubah-ubah oleh pengguna

Bagaimana kalau kita beri warna dan huruf tebal untuk angka-angkanya?

```css
.kotak-input {
    display: block;
    resize: none;
}

p > span {
    color: coral; /* atau juga bisa pakai kode hex-nya, #FF7F50 */
    font-weight: bold;
}
```

Seperti operasi matematika, [CSS memiliki preseden](https://specifishity.com/) untuk _selector_ apa yang lebih diindahkan dulu. Pada contoh di atas, _selector_ kelas lebih tinggi tingkatnya daripada _selector_ elemen HTML. Namun, `p > span` di sini tidak berarti bahwa kita menerapkan pengindahan pada `p` dan `span`, tetapi kita mengindahkan `span` yang merupakan anak langsung dari `p`.

Setelah selesai menulis, hubungkan CSS-nya ke HTML dengan `<link>` dan taruh di dalam `<head>`.

```html
<head>
    ...
    <link rel="stylesheet" href="./index.css">
</head>
```

Hasilnya akan seperti ini:

<img width="768" alt="image" src="https://github.com/user-attachments/assets/20fef33e-ecd7-4bce-882f-3aec572cc2e6" />

Untuk bermain-main lebih lanjut dengan HTML, kamu bisa cek dokumentasi di [Mozilla Developer Network](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements).

<details>
  <summary>💡 Tips</summary>
  
Jika kamu tidak ingin harus menyegarkan ulang laman HTML, kamu bisa menggunakan ekstensi [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer). Lihat tutorialnya di [sini](https://medium.com/udacoding/mengenal-teknologi-live-server-di-visual-studio-code-d918cbdf501f).
</details>

### 3.4 Manipulasi HTML dengan JavaScript
HTML pada dasarnya adalah kode sumber: Ia hanya menyajikan format dokumen yang tertata rapi. Agar HTML bisa dimanipulasi oleh JavaScript, peramban menyediakan sejenis API yang dikenal dengan [DOM](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API) (_Document Object Model_). Ini memungkinkan JavaScript mengambil data elemen HTML. DOM direpresentasikan sebagai struktur data pohon dengan `document` seabgai akarnya dan elemen-elemennya sebagai simpul-simpulnya.

Dengan DOM, kita bisa membuat HTML beraksi layakanya aplikasi desktop yang bisa diklik dan muncul hasilnya. Inilah yang dinamakan _event-driven programming_. Kode contoh di bawah ini memungkinkan elemen "Huruf" menghitung berapa banyak huruf yang ada di kotak input:
```javascript
const editorElement = document.getElementById("editor-kecil");
const charCountElement = document.getElementById("hf");

editorElement.addEventListener("input", (event) => {
    const textLength = event.target.value.length;
    charCountElement.textContent = textLength;
});
```

Logika umum DOM adalah:
1. Ambil data DOM sebuah elemen dengan `getElementById`
2. Tambahkan aksi aktif pada elemen dengan `addEventListener`

Menerapkan aksi untuk DOM biasanya melibatkan satu elemen unik, yang ditandai dengan atribut `id`.

## 3.5 Tugas Pendahuluan
<details>
  <summary>Buka untuk melihat</summary>
  
Buatlah tata letak laman yang kamu buat berada di tengah seperti di bawah ini, dan juga ubah font-nya dengan Inconsolata dari [Google Fonts](https://fonts.google.com).

<img width="768" alt="image" src="https://github.com/user-attachments/assets/7806afde-0808-4e5f-8d2b-ef4b63276a41" />

Format penamaan berkas TP-nya adalah `TP_03_GUI_dengan_HTML_dan_CSS.md`.

</details>

## 3.6 Tugas Mandiri
<details>
  <summary>Buka untuk melihat</summary>

Setelah kamu menyelesaikan tugas pendahuluan (bisa buka di atas), terapkanlah fungsi untuk (1) menghitung huruf kecil yang disediakan di `#hk`, (2) mengubah huruf kecil ke huruf besar ketika pengguna menekan tombol `#huruf-besar`, dan (3) mengubah huruf besar ke huruf kecil ketika pengguna menekan tombol `#huruf-kecil`.

Untuk nomor 2 dan 3, tampilkan hasilnya di dalam `editor-kecil`.

Kemudian, hapuslah fitur "Paragrafkan" dari alat.

Contoh uji kasus untuk hitung huruf kecil:
```txt
reverse one nine nine nine -> 22

reverse 1999 -> 7

Konstruksi KPL -> 9

You're already coding statecharts, they’re just implied. -> 46

eglassick@sanmiguelschools.org -> 28
```

Contoh uji kasus untuk "Besarkan" huruf:
```txt
Deskripsi program Pada function mulOfArray -> DESKRIPSI PROGRAM PADA FUNCTION MULOFARRAY

THE DEVIL WEARS PRADA 2 -> THE DEVIL WEARS PRADA 2

Write, test, and fix code quickly with GitHub Copilot -> WRITE, TEST, AND FIX CODE QUICKLY WITH GITHUB COPILOT
```

Contoh uji kasus untuk "Kecilkan" huruf:
```txt
Deskripsi program Pada function mulOfArray -> deskripsi program pada function mulofarray

THE DEVIL WEARS PRADA 2 -> the devil wears prada 2

Write, test, and fix code quickly with GitHub Copilot -> write, test, and fix code quickly with github copilot
```

NOTE: Asprak akan mereplikasi hasil tugas teman-teman apakah sesuai dengan harapan DAN apakah output, kode sumber, dan deskripsi sama sesuai.

</details>