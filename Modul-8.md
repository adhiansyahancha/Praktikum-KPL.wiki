# Runtime Configuration dan Internationalization

| Properti | Nama |
|--|--|
| Nama repositori | `08_Runtime_Configuration_dan_Internationalization` |
| Tugas Pendahuluan | `TP_08`|
| Tugas Mandiri | `TM_08` |

## 8.1 Runtime Configuration

_Runtime configuration_ adalah pengaturan-pengaturan yang kita buat di luar aplikasi untuk menentukan bagaimana aplikasi berinteraksi dengan lingkungannya (_runtime_). Tujuannya adalah agar lingkungannya tahu apa keperluan khusus aplikasi itu.

### 8.1.1 package.json

`package.json` adalah berkas penting dalam proyek Node.js yang memuat informasi dasar seperti isinya, strukturnya, dan dependensinya. Umumnya, isi berkasnya seperti ini:
```json
{
  "name": "praktik",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "author": "",
  "license": "ISC",
  "description": ""
}
```

Berkas ini harus memiliki dua properti yang diperlukan, yaitu `name` dan `version`. Selebihnya bisa ada atau tidak ada (opsional).

Beberapa properti pendukungnya adalah:

1. `author`: Properti ini menunjukkan siapa pengembang proyeknya. Nama akan ditampilkan jika berupa string atau objek (jika lebih dari satu).
2. `description`: Properti ini memberikan gambaran singkat tentang proyek.
3. `license`: Properti ini  menguraikan ketentuan lisensi rilis proyek.
4. `keyword`: Properti ini adalah serangkaian kata-kata yang membantu pengguna menemukan proyek dengan mudah. Selalu berbentuk larik.
5. `scripts`: Properti ini menyimpan perintah-perintah baris (baik yang bisa dikenal Node maupun Windows)
6. `main`: Properti ini menyimpan berkas JS apa yang menjadi "pintu masuk"-nya jika diimpor

### 8.1.2 process.env

`process.env` adalah objek global Node.js yang menyediakan akses ke variabel lingkungan dari proses yang dijalankan. Propertinya bisa kita atura sebanyak mungkin sesuai keperluan. Beberapa yang umum digunakan adalah:

1. `NODE_ENV`: Menunjukkan apakah aplikasi ada di tahap produksi atau pengembangan.
2. `PORT`: Menetapkan _port_ mana yang ingin digunakan.
3. `DATABASE_URL`: Menyimpan data untuk mengakses basis data internal.
4. `API_KEY`: Menyimpan kunci API.
5. `SECRET`: Menyimpan token atau kunci rahasia.

Contoh:
```javascript
const environment = process.env.NODE_ENV;
console.log(`Fase: ${environment}`);
```

Kamu jalankan dengan (Windows):
```cmd
set NODE_ENV=production && node index.js
```

Hasilnya:
```text
Fase: production
```

Umumnya kamu tidak menyimpan variabel dengan perintah seperti di atas. Simpanlah variabel dalam berkas bernama `.env` dan gunakan pustaka `dotenv` untuk memuatnya ke aplikasi.

## 8.2 Internationalization (i18n)

Internasionalisasi adalah proses menyesuaikan perangkat lunak agar bisa digunakan untuk berbagai bahasa dan wilayah.

### 8.2.1 Intl
`Intl` adalah objek bawaan JavaScript untuk internasionalisasi. Beberapa metode yang tersedia adalah:

| Fitur Inti | Deskripsi |
| :--- | :--- |
| **Intl.DateTimeFormat** | Memformat tanggal dan waktu sesuai dengan bahasa dan wilayah tertentu |
| **Intl.NumberFormat** | Memformat angka, termasuk mata uang, persen, dan satuan pengukuran. |
| **Intl.RelativeTimeFormat** | Memformat waktu relatif menjadi bahasa manusia (contoh: "besok", "3 menit yang lalu"). |
| **Intl.Collator** | Membandingkan dan mengurutkan string berdasarkan aturan tiap bahasa. |
| **Intl.DisplayNames** | Mengambil nama tampilan standar untuk bahasa, negara, dan mata uang. |
| **Intl.PluralRules** | Menentukan aturan bentuk jamak berdasarkan angka yang dimasukkan. |
| **Intl.Segmenter** | Membagi teks menjadi unit-unit bermakna seperti kata, kalimat, atau karakter. |
| **Intl.Locale** | Objek untuk memanipulasi dan mengidentifikasi rincian lokal (bahasa, kalender, sistem angka). |

Contoh:
```javascript
const angka = 19000000;

const formatter = new Intl.NumberFormat('id-ID', {
  notation: 'compact',
  compactDisplay: 'long'
});

console.log(formatter.format(angka)); 
// 19 juta
```


## 8.3 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Tampilkan tanggal sekarang dengan format seperti ini: 
```text
Sabtu, 18 April 2026
``` 

Nilai waktu tidak harus sama, asalkan formatnya benar dan bisa tampil di komputer terpisah pada waktu tertentu. Gunakan `Intl.DateTimeFormat` (bukan string manual).


</details>

## 8.4 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Waktunya menukar uang!

Pada tugas ini kamu akan membuat program yang menampilkan kurs rupiah (IDR) terhadap renminbi luar Tiongkok (CNH) dan euro (EUR). Gunakan [link API ini](https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/idr.json) untuk mengambil data.

Tantangan

1. Simpanlah URL API ke dalam `.env` sebagai `BASE_API`
2. Gunakan `Intl` untuk memformat nilai mata uang dan waktu kamu mengambil data kurs.
3. Hapus pesan promosi `dotenv`

   <img width="500" alt="image" src="https://github.com/user-attachments/assets/475e2015-233d-44d6-948e-979580769db9" />

Lalu pastikan outputnya tampak seperti di bawah ini.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/7929ae29-a1f7-46dd-8555-d804d80604a9" />

Ujilah dengan Rp25000, Rp50000, dan Rp100000.

</details>