# Grammar-based Input Processing

| Properti | Nama |
|--|--|
| Nama repositori | `07_Grammar-Based_Input_Processing_Parsing` |
| Tugas Pendahuluan | `TP_07`|
| Tugas Mandiri | `TM_07` |

## 7.1 Penguraian

Penguraian (_parsing_) adalah proses mengubah teks menjadi struktur data berformat tertentu. Kegiatan penguraian seringkali identik dengan perpecahan atau pemisahan rangkaian teks dan membuat representasi yang menunjukkan hubungan atau arti dari pecahan-pecahan yang dilakukan.

Penguraian bahasa pemrograman dan bahasa markah (seperti HTML, XML) umumnya dilakukan dengan membuat struktur data pohon (disebut _abstract syntax tree_). Dalam pematerian ini, kita akan menerapkan penguraian pada JSON dan teks.

Ada [tiga cara praktis](https://tomassetti.me/parsing-in-javascript/) kalau kita ingin melakukan penguraian teks, yaitu:

- pakai pustaka pengurai yang mendukung bahasa JavaScript
- buat pengurai sendiri sesuai keperluan
- menggunakan alat khusus untuk membuat pengurai (seperti [ANTLR](https://www.antlr.org/))

## 7.2 Penguraian teks

JavaScript memiliki berbagai fitur untuk mendukung penguraian teks. Fitur bawaan yang umum digunakan adalah metode-metode dari objek `String`.

### 7.2.1 Metode pengambilan
| Metode | Kegunaan |
|-|-|
| `charAt(indeks)` | mengambil karakter dnegan indeks |
| `slice(mulai, akhir)` | mengambil potongan string berdasarkan indeks |
| `substring(mulai, akhir)` | mengambil potongan string, mirip `slice` |

Contoh penggunaannya ada di bawah berikut.
```javascript
const str = "KPL-08";

console.log(str.charAt(3)); // "-"
console.log(str.slice(3, 1)); // ""
console.log(str.substring(3, 1)); // "PL"
```

### 7.2.2 Metode pencarian
| Metode | Kegunaan |
|-|-|
| `indexOf(substring)` | mencari posisi indeks (pertama) dari substring yang dicari |
| `includes(substring)` | memastikan apakah substring yang dicari ada atau tidak |
| `startsWith(substring)` | memastikan apakah substring yang dicari ada di depan atau tidak |
| `endsWith(sbustring)` | memastikan apakah substring yang dicari ada di belakang atau tidak |
| `search(regex)` | mencari posisi indeks dari string yang ingin dicari menggunakan _regex_ |

Contoh penggunaannya ada di bawah berikut.
```javascript
const str = "KPL-08-08";

const kueri = "08";
const carian = str.indexOf(kueri);
const ada = str.includes("Uang"); // false
const mulai = str.starsWith("08"); // false
const akhir = str.endsWith("08"); // true
const cari = str.search(/-/g); // 3

console.log(`Posisi yang dicari ada dimulai dari ${carian}`);
// "Posisi yang dicari ada dimulai dari 4"
```

### 7.2.3 Metode pengubahan
| Metode | Kegunaan |
|-|-|
| `split(pemisah)` | membagi string menjadi larik berelemen berdasarkan pemisah |
| `trim()` | membersihkan spasi kosong di string (depan dan belakangnya) |
| `replace(str_lama, str_baru)` | mengganti substring lama dengan yang baru |
| `toLowerCase()` dan `toUpperCase()` | mengubah besar kecil huruf |

Contoh penggunaannya ada di bawah berikut.
```javascript
const str = " KPL-08-08 ";

const carian = str.split("-"); // [" KPL", "08", "08 "]
const bersih = str.trim(); // "KPL-08-08"
const kecil = str.toLowerCase(); // "kpl-08-08"
const besar = str.toUpperCase(); // "KPL-08-08"
```

### 7.2.4 Ekspresi reguler

Ekspresi reguler (_regular expression_, disingkat regex) adalah alat yang ampuh tetapi sulit dibaca yang memungkinkan kita memproses teks lebih mudah.

| Fitur | Kegunaan |
|---------|-------------|
| `/.../` | membuat ekspresi langsung |
| `.test()` | mengembalikan `true` jika cocok, kalau tidak `false` |
| `.exec()` | mengembalikan objek yang cocok |

| Fitur | Kegunaan |
|---------|-------------|
| `\d` | cocokkan dengan digit 0-9 |
| `\s` | cocokkan spasi, tab, baris baru, dll. |
| `[abc]` | cocokkan dengan karakter apa saja yang ada di kurung |
| `[a-z]` | cocokkan dengan rentang karakter di kurung |
| `*` | cocokkan 0 atau lebih karakter |
| `+` | cocokkan 1 atau lebih karakter |
| `?` | cocokkan jika karakter berpanjang 0 atau 1 |
| `^` | cocokkan dengan karakter di depan |
| `$` | cocokkan dengan karakter di belakang |
| `g` | cocokkan dengan seluruh string daripada hanya satu kali saja |
| `(...)` | tangkap kelompok yang ingin dicari |

Contoh penggunaannya ada di bawah berikut.
```javascript
const str = " KPL-08-08 ";
const kriteria = /-/g;

const coba = kriteria.test(str); // true
const rincian = kriteria.exec(str); // ["-", '-', index: 3, input: ... ]
```

## 7.3 Penguraian JSON

Format data JSON berasal dari struktur data objek JavaScript (demikianlah kepanjangan dari JSON, _JavaScript Object Notation_). Salah satu kegiatan umum tetapi tidak mudah diimplementasikan dalam pemrograman JavaScript adalah menyalin objek.

JavaScript menyediakan objek `JSON`, khususnya dua metode bernama `JSON.stringify()` dan `JSON.parse()` untuk menyalin objek.

```javascript
const obj = {
  "name": "Adeel Solangi",
  "language": "Sindhi",
  "id": "V59OF92YF627HFY0",
  "bio": "Donec lobortis eleifend condimentum. Cras dictum dolor lacinia lectus vehicula rutrum. Maecenas quis nisi nunc. Nam tristique feugiat est vitae mollis. Maecenas quis nisi nunc.",
  "version": 6.1
};

const obj2 = JSON.parse(JSON.stringify(obj));

console.log(JSON.stringify(obj) === JSON.stringify(obj2))
// true
```

## 7.4 Tugas Pendahuluan
<details>

  <summary>Buka untuk melihat</summary>

Buatlah fungsi yang mengubah deretan angka bertipe string menjadi larik angka.

```javascript
function toNumberArray(number) {
  // TODO
}

console.log(toNumberArray("1, 2")) // [1, 2]
console.log(toNumberArray(["1", "2"])) // [1, 2]
console.log(toNumberArray(" 11,55,33   ")) // [11, 55, 33]
console.log(toNumberArray(["0.2", "-11", "abc23"])) // [0.2, -11]
```

</details>

## 7.5 Tugas Mandiri
<details>

  <summary>Buka untuk melihat</summary>

  Uraikan robot!

  Tugas pada kesempatan kali ini adalah membuat fungsi yang menguraikan isi `robots.txt` menjadi POJO (_plain old JavaScript object_). Empat properti yang perlu diuraikan dijabarkan di bawah berikut.
  1. `User-agent` adalah nama robot perayapnya
  2. `Allow` adalah daftar halaman-halaman yang boleh dirayap
  3. `Disallow` adalah daftar halaman-halaman yang tidak boleh dirayap
  4. `Sitemap` adalah sebuah pranala yang menunjuk pada "denah" situs web (biasanya berformat XML)

  Kamu akan mengerjakannya di dalam sebuah fungsi bernama `parseRobots` di `index.js` dan. Buka [direktori 07 di sini](https://github.com/adhiansyahancha/Praktikum-KPL/tree/242093e7173cc7885bb362e9dbe0e01b50d59bdc/07_Grammar_Based_Text_Processing) untuk mengunduh berkas yang dimaksud, berkas-berikas `robots.txt` di dalam direktori `daftar`, dan berkas pengujiannya yaitu `test.js`.

  Jadi, strukturnya harus seperti ini:
  ```txt
  |   index.js
  |   structure.d.ts // Opsional mau ada atau tidak
  |   test.js
  \---daftar
          brave.txt
          kemenag.txt
          lazada.txt
          mikrotik.txt
          nikkei.txt
          openai.txt
  ```
  
  Agar kode yang kamu tulis di `index.js` bekerja atau tidak, jalankan `test.js`. Jika kamu membuat proyek Node (yang ada `package.json`), pastikan untuk membuat impor menjadi CommonJS dengan `type: commonjs`.

  Beberapa petunjuk:
  1. Manajemen _state_ akan membantu
  2. Nilai tambah jika kamu bisa mendeskripsikannya secara _code tracing_
  3. Tidak perlu program untuk membaca TXT, itu sudah dilakukan oleh `test.js`
  4. Hubungi asprak jika ada kendala atau kesalahan


</details>
