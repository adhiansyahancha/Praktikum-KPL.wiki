# API Design dan Construction Using Swagger

| Properti | Nama |
|--|--|
| Nama repositori | `09_API_Design_dan_Construction_Using_Swagger` |
| Tugas Pendahuluan | `TP_09`|
| Tugas Mandiri | `TM_09` |

## 9.1 API

API bukanlah hanya REST, sebagaimana pustaka (_library_) bukanlah hanya NumPy/Pandas/Plotlib. Ia adalah _kata umum_ yang artinya luas sekali.

API adalah antarmuka yang memungkinkan perangkat lunak berinteraksi dan bertukar data dengan perangkat lunak tanpa menjalani hubungan langsung. Konsep API itu rentangnya bisa dari REST API, yang kamu tahu sebagai API untuk mengambil data JSON, sampai [Windows API](https://learn.microsoft.com/en-us/windows/win32/apiindex/windows-api-list).

Dan, REST bukanlah satu-satunya arsitektur API Web. Ada juga [SOAP](https://blog.postman.com/soap-api-definition/) dan [GraphQL](https://graphql.org/).

### 9.2 Membuat dan mendokumentasikan API

Dalam materi ini, kita akan praktik langsung membuat API sederhana dan mendokumentasikannya secara otomatis dengan OpenAPI Swagger.

#### 9.2.1 Membuat API

Pertama, kita buat proyeknya dulu dengan `npm install -y`. Perintah ini akan membuat `package.json` secara otomatis (karena `-y` akan mengiyakan semua permintaannya). Bebas taruh di direktori mana sesuai preferensi.

Kedua, instal pustaka-pustakan di bawah ini.
```cmd
npm install express swagger-jsdoc swagger-ui-express
```

Ini akan menginstal dua pustaka, yaitu Express JS (untuk _backend_ API kita) dan Swagger (untuk pendokumentasian secara otomatis).


Ketiga, buatlah `index.js` dan buatlah kodenya seperti ini. Ini adalah bentuk umum Express. Mari kita mulai dengan _endpoint_ `/`.

```javascript
const express = require('express');
const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    const landing = {
        "pesan": "Cek /docs untuk melihat rincian API"
    };

    if (menu) {
        res.json(menu);
    } else {
        res.status(404).json({ error: "Menu tidak ditemukan" });
    }
});

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});
```

Terakhir, jalankan apliaksi dengan perintah di bawah ini.
```cmd
node index.js
```

Akses dengan `localhost:3000` dan hasilnya akan tampak seperti di bawah ini.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/984690cd-9c71-4ae1-881f-26f09e3a6d38" />

#### 9.2.2 Mendokumentasikan API

Pertama, buatlah berkas bernama `swagger.js`. Ini akan menjadi berkas konfigurasi untuk mendokumentasikan API kita.

```javascript
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Menu Makanan',
      version: '1.0.0',
      description: 'Sebuah API sederhana tentang menu makanan yang kami sediakan',
    },
  },
  apis: ['index.js'],
};

const specs = swaggerJsdoc(options);

module.exports = {
  specs,
  swaggerUi,
};
```

Perhatikan baris ini:
```javascript
apis: ['index.js'],
```

Ini berarti konfigurasi OpenAPI akan membaca _endpoint_ beserta dokumentasinya di `index.js`. Kalau kita ingin rapi, kita bisa menyimpan _endpoint_ di beberapa berkas berbeda dan tinggal atur `apis` ingin mengindeks _endpoint_ apa saja.

Selanjutnya, di `index.js`, imporlah `swagger.js`. Kita akan tambahkan satu _endpoint_ lagi, yang berisi menu makanan.

```javascript
...
const { specs, swaggerUi } = require('./swagger.js');
...
const menuData = {
    bakmi: {
        "bakmi ayam spesial": 25000,
        "bakmi rica-rica": 28000,
        "bakmi komplit (bakso pangsit)": 35000
    },
    rames: {
        "nasi rames biasa": 15000,
        "nasi rames rendang": 25000,
        "nasi rames telur balado": 18000
    }
};

app.get('/menu/:category', (req, res) => {
    const category = req.params.category;
    const menu = menuData[category];

    if (menu) {
        res.json(menu);
    } else {
        res.status(404).json({ error: "Menu tidak ditemukan" });
    }
});
...
```

`:category` pada _endpoint_ artinya URL ini menerima input bebas dari pengguna asalkan tepat.

Agar OpenAPI bisa membuat dokumentasi otomatis, tambahkan komentar di atasnya.
```javascript
/**
 * @swagger
 * /menu/:category:
 *   get:
 *     summary: Menu-menu makanan yang tersedia
 *     responses:
 *       200:
 *         description: Menu berhasil ditampilkan
 *       404:
 *         description: Menu tidak ditemukan
 */
app.get('/menu/:category', (req, res) => {
    ...
}
```

Ketika kita buka _endpoint_ `GET /menu/bakmi`, munculnya akan seperti di bawah ini.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/70c322ec-59c9-42aa-9b33-b7645020c2d9" />

Ketika kita buka _endpoint_ `GET /docs`, muncul dokumentasi OpenAPI.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/ecf65d80-a361-4d2e-8840-eeb2f8adb35f" />

## 9.3 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Buatlah satu _endpoint_ lagi beserta dokumentasi OpenAPI-nya, yaitu `GET /menu` yang menampilkan daftar semua nama kategori menu yang ada.

Dokumentasi:

<img width="500" alt="image" src="https://github.com/user-attachments/assets/12107041-4c9e-4f1d-bd7f-564718542ed1" />

Hasil `GET`:

<img width="500" alt="image" src="https://github.com/user-attachments/assets/98a7cf9f-96a9-48c7-bc89-ad82f8293a0c" />

</details>

## 9.4 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Mari kita main tebak-tebakan angka acak!

Tugasmu adalah membuat API yang terdiri dari satu endpoint saja, yaitu `POST /`. Ketika kita melakkukan `POST`, formatnya adalah seperti di bawah ini.

```json
{
  "nama": "Hamid",
  "tebakan": 24
}
```

Jika tebakan benar.
```json
{
    "jawaban": "Benar sekali! Tebakannya adalah 24."
}
```

Jika tebakan terlalu tinggi.
```json
{
    "jawaban": "Tebakanmu terlalu tinggi!"
}
```

Jika tebakan terlalu rendah.
```json
{
    "jawaban": "Tebakanmu terlalu rendah!"
}
```

Beberapa aturan:
1. Angka acak yang dihasilkan harus tetap dan tidak boleh berubah setiap kali permintaan API dilakukan, tetapi boleh berubah setiap harinya atau dibuat tetap selamanya
2. Rentang harus di antara 1-100
3. Nama harus sensitif terhadap besar kecil huruf (mis. `hamid` dan `Hamid` akan menghasilkan angka acak yang berbeda)
4. Tidak menggunakan pustaka apapun, murni mengandalkan nama dan tebakan

Penjelasan untuk nomor 1: Jika namanya `Hamid`, ia akan diharapkan tetap pada nilai tebakan `24` mau kamu melakukan 100 kali permintaan. Tidak ada jawaban benar di sini (`Hamid` tidak harus `24`, bebas mau dibuat acak seperti apa yang penting harus tetap).

</details>