# GUI dengan HTML dan CSS

## 3.1 Pengenalan HTML dan CSS
HTML (_Hypertext Markup Language_) adalah [bahasa markah](https://stackoverflow.com/a/24093) (baca mengapa ia [bukan bahasa pemrograman](https://softwareengineering.stackexchange.com/a/28250)) yang digunakan untuk menyusun materi dan menampilkannya sebagai dokumen Web. Pertama kali dikembangkan oleh Tim Berners-Lee pada 1993, HTML merupakan salah satu inti teknologi [WWW](https://home.cern/science/computing/birth-web) bersama HTTP dan URI/URL. Sepanjang dekade 2000-an, versi HTML yang luas digunakan adalah [HTML 4.01](https://www.w3.org/TR/html401/) dan XHTML 1.0, tetapi hari ini kita menggunakan versi yang lebih modern, yaitu HTML5.

Secara historis, spesifikasi HTML menjadi konflik antara dua organisasi, yaitu [W3C](https://www.w3.org/about/) dan [WHATWG](https://whatwg.org/faq), yang masing-masing menetapkan spesifikasinya sendiri. WHATWG dibentuk pada 2004 sebagai tanggapan atas keputusan W3C untuk beralih fokus ke XHTML, sebuah penyusunan ulang HTML4 dengan XML. [Pada 2019](https://www.w3.org/2019/04/WHATWG-W3C-MOU.html), W3C dan WHATWG bersepakat bahwa W3C akan meninggalkan upayanya membuat spesifikasi sendiri dan mendukung penuh upaya WHATWG untuk memelihara spesifikasi HTML. Kini, WHATWG sepenuhnya mengelola dan memelihara spesifikasi.

CSS adalah bahasa pengayaan khususnya untuk memgindahkan tampilan dokumen Web (HTML). Pertama kali diusulkan oleh Håkon Wium Lie [pada 1994](https://www.w3.org/People/howcome/p/cascade.html), CSS sering digunakan untuk melengkapi HTML, meskipun juga bisa digunakan untuk [SVG](https://developer.mozilla.org/en-US/docs/Web/SVG). Veris terkininya adalah CSS3.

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
Mari kita membuat laman pengkonversi penulisan huruf.

<img width="600" alt="image" src="https://github.com/user-attachments/assets/a4e7ccdb-221b-43fb-9e8a-d4af45024b10" />

Pertama, kita akan memulai proyek baru di drektori berama `03_GUI_dengan_HTML_dan_CSS`. Di dalamnya, buatlah tiga berkas, yaitu `index.html`, `index.css`, dan `index.js`. Bukalah index.html

Berikut ini adalah kode umum untuk memulai HTML, disebut kode _boilerplate_.
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
</body>
</html>
```

Unit penyusun HTML disebut _elemen_ atau _tag_, dinotasikan dengan kurung siku. Hampir semua elemen itu memiliki pasangan pembuka dan penutup (ditandai dengan `</..>`) yang mengapit data/nilai, misalnya seperti `<title>Guthib</title>`. Namun, ada juga elemen HTML tidak memiliki pasangan, misalnya seperti `<br>` dan `<!DOCTYPE html>`. 

Menulis HTML sebaiknya bersusun atas deklarasi HTML dan dokumen akar (yaitu `<html>`), yang berisi satu elemen metadata (`<head>`) dan elemen isi (`<body>`).

<details>
  <summary>💡 Tips</summary>
  
Agar tidak harus menulis ulang kode HTML _boilerplate_, kita bisa menggunakan Emmet Abbreviation yang didukung Visual Studi Code. Caranya dengan mengetikkan tanda seru (`!`) dan pilih yang tandanya satu saja. Debgan ini, kamu akan melihat kode HTML _boilerplate_ langsung jadi.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/3abe60c3-2a5f-49eb-ab15-c05f98842556" />
</details>

Selanjutnya, kita melihat elemen-elemen apa saja yang ada dalam gambar contoh di atas.
1. Elemen "Teks Case Converter" lebih besar dari elemen teks lainnya. Berarti kita bisa menggunakan

## 3.X Tugas Pendahuluan
<details>
  <summary>Buka untuk melihat</summary>
  
Akan segera mendatang!
</details>

## 3.X Tugas Mandiri
<details>
  <summary>Buka untuk melihat</summary>
  
Akan segera mendatang!

</details>