# Library Construction

| Properti | Nama |
|--|--|
| Nama repositori | `10_Library_Construction` |
| Tugas Pendahuluan | `TP_10`|
| Tugas Mandiri | `TM_10` |

## 10.1 Pustaka

Pemahaman mengenai pustaka (_library_) seringkali bercampur dengan API (_Application Programming Interface_) karena [makna API telah melebar ke mana-mana](https://stackoverflow.com/a/3678689).

Pustaka, [pada umumnya](https://softwareengineering.stackexchange.com/a/362681), merujuk pada koleksi program komputer yang tidak berdiri sendiri sebagai aplikasi, tetapi ditujukan untuk perangkat lunak lain sebagai solusi (untuk memudahkan tugas tertentu yang diperlukan perangkat lunak).

Pustaka bisa saja memiliki ribuan baris kode, yang tentunya tidak membantu jika langsung dimasukkan ke dalam aplikasi yang memerlukannya (pemeliharaannya bisa jadi ribet). Karena itu, pustaka menyediakan API (ingat `export/import`? Cukup pakai fungsinya saja).

## 10.2 Membuat pustaka

Salah satu ciri umum dari pustaka adalah kodenya ditempatkan di direktori yang terpisah, tidak terhubung langsung dengan aplikasi utama.

Pertama, buatlah proyek Node.js baru. Direktori bebas ditaruh sesuai keinginan. `npm init -y` akan langsung membuat proyek tanpa basa-basi. Kita akan membuat pustaka untuk menentukan apakah data yang dimasukkan adalah string.

```txt
|   index.js
|   package.json
```

Mari kita tulis langsung pada `index.js`.

```javascript
export function adalahString(str) {
  return typeof str === 'string';
}
```

Jangan lupa untuk menambahkan properti `type` dan `main` (dengan nilai `index.js`) pada `package.json`.

```json
{
  "name": "adalah-string",
  "version": "1.0.0",
  "description": "",
  "license": "ISC",
  "author": "Adhiansyah Ancha",
  "type": "module",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  }
}
```

Kamu bisa menginstalnya secara lokal dengan perintah seperti kita menginstalnya, yaitu `npm install /adalah-string` dengan menyebutkan direktori tempat kita membuat pustakanya.

## 10.3 Pola ekspor impor modul

Sebelum ESM diperkenalkan pada 2015, pola ekspor impor modul JavaScript yang umum digunakan adalah CommonJS (CJS). Ini adalah sistem modul yang dikembangkan oleh Kevin Dangoor pada 2009. Berkat CJS, `npm` mulai digunakan secara luas dan mendorong adopsi sistem modul untuk pertama kalinya.

Sistem CJS bentuknya seperti di bawah ini.
```javascript
const add = require('random-functions-library');

const sum = add(1, 9);
```

Satu kelemahan terbesarnya adalah dia berjalan secara sinkron, yang merupakan kabar buruk bagi perangkat lunak JS yang ingin dijalankan di peramban web. ESM hadir menyelesaikan masalah ini.

Ini adalah ESM.
```javascript
import { add } from 'random-functions-library';

const sum = add(1, 9);
```

Agar ESM bisa dijalankan dalam peramban web, kita harus melakukan salah satu pengaturan, yaitu 1) tambahkan `"type": "module"` ke `package.json` atau 2) ganti format berkas menjadi `.mjs`.

Perlu diketahui bahwa menjalankan berkas JS yang menggunakan ESM, kita harus menggunakan _web server_ (artinya situs web harus dijalankan dari _server_) karena ESM diperiksa keamanannya oleh peramban web melalui CORS (_cross-origin resource sharing_).

Sebelum CJS pun dikenal, kode JavaScript bisa diimpor tanpa sistem modul dengan elemen HTML `<script>` dan ditaruh di bawah.

```html
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script> 
```

## 10.3 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Buatlah pustaka JavaScript yang menyediakan utilitas berupa dua fungsi yang menghitung jumlah huruf dan jumlah kata.

Kriteria:
1. Hanya alfabet A hingga Z yang dihitung (besar dan kecil)
2. Spasi tidak dihitung
3. Pustaka bisa diimpor

</details>

## 10.4 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Buatkan pustaka yang rapi!

Pada tugas ini buatlah sebuah proyek baru bernama `mtk-gampang`. Struktur proyeknya wajib diatur seperti di bawah ini.

```txt
|   index.js
|   package.json
\---lib
        pangkat.js
        bulat.js
        kuadrat.js
```

Setiap berkas `lib` hanya memiliki satu fungsi saja.

1. `pangkat.js` berisi fungsi `pangkat(x, y)` yang mengembalikan nilai akhir dari x pangkat y.
2. `bulat.js` berisi fungsi `bulat(x)` yang mengubah bentuk bilangan non-bulat menjadi bulat (mis. `-4.25` menjadi `-4`) .
3. `kuadrat.js` berisi fungsi `kuadrat(x)` yang mengembalikan nilai akar kuadrat 2 dari `x`.

Satu batasannya adalah fungsi-fungsi ini harus diakses dari `index.js` (sebagai nilai dari properti `main`), bukan dari `lib` masing-masing.

Jika sudah selesai, buatlah proyek baru lagi dan instal pustaka yang kamu buat secara lokal. Pada `index.js`-nya, gunakan kode ini untuk memastikan bahwa kamu berhasil melakukannya.

```javascript
import { kuadrat, pangkat, bulat } from "libr";

const narasi = `Seorang insinyur menetapkan luas panel ${bulat(kuadrat(12))} meter persegi, lalu menggunakan kapasitas penyimpanan sebesar ${pangkat(2, 10)} watt-jam. Ketika sensor mengirimkan data arus sisa yang berantakan seperti 85.95 ampere, ia kalibrasikan menjadi ${bulat(85.95)} agar sistem keamanan memutus aliran tepat pada angka bulat tanpa koma.`;

/**
 * Seorang insinyur menetapkan luas panel 3 meter persegi, lalu menggunakan kapasitas penyimpanan sebesar 1024 watt-jam. Ketika sensor mengirimkan data arus sisa yang berantakan seperti 85.95 ampere, ia kalibrasikan menjadi 85 agar sistem keamanan memutus aliran tepat pada angka bulat tanpa koma.
 * /

console.log(narasi);
```

</details>